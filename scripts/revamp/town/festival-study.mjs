// Off-screen 16px pixel studies. Use the installed PNG codec without opening a browser.
import { PNG } from 'playwright-core/lib/utilsBundle';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { initial, neighbours } from '../../../src/revamp/town/town.js';
import { sprites, drawLane, camera } from '../../../src/revamp/town/panorama.js';
import { townMap, xy, path as route, entry } from '../../../src/revamp/town/lane.js';
import { festivalEntry, eventFor } from '../../../src/revamp/town/festival.js';
import { fairCanopy } from '../../../src/revamp/town/fairArt.js';
const base = process.env.GOGO_TOWN_PROOF || '/tmp/houseproof/fair-studies';
mkdirSync(base, { recursive: true });
const art = sprites.map((name) =>
  PNG.sync.read(readFileSync('public/assets/opening/' + name + '.png'))
);
const screens = {};
function surface(width, height) {
  const png = new PNG({ width, height }),
    tones = new Map();
  let ink;
  function write(x, y, rgba, j = 0) {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const i = 4 * (y * width + x),
      a = (rgba[j + 3] / 255) * ctx.globalAlpha;
    for (let c = 0; c < 3; c++)
      png.data[i + c] = Math.round(a * rgba[j + c] + (1 - a) * png.data[i + c]);
    png.data[i + 3] = 255;
  }
  const ctx = {
    globalAlpha: 1,
    stack: [],
    save() {
      this.stack.push([this.globalAlpha, ink]);
    },
    restore() {
      [this.globalAlpha, ink] = this.stack.pop();
    },
    set fillStyle(v) {
      if (!v) throw Error('Missing tone');
      if (!tones.has(v)) tones.set(v, Buffer.from(v.slice(1) + 'ff', 'hex'));
      ink = tones.get(v);
    },
    fillRect(x, y, w, h) {
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) write(x + i, y + j, ink);
    },
    drawImage(img, ...args) {
      const [sx, sy, w, h, x, y] =
        args.length === 2 ? [0, 0, img.width, img.height, ...args] : args;
      for (let b = 0; b < h; b++)
        for (let a = 0; a < w; a++)
          write(x + a, y + b, img.data, ((b + sy) * img.width + sx + a) * 4);
    },
  };
  return { png, ctx };
}
function save(name, frame, zoom, camera, things) {
  const { width: w, height: h, data } = frame.png;
  const scaled = new PNG({ width: w * zoom, height: h * zoom });
  for (let y = 0; y < h * zoom; y++)
    for (let x = 0; x < w * zoom; x++) {
      const from = (Math.floor(y / zoom) * w + Math.floor(x / zoom)) * 4;
      data.copy(scaled.data, 4 * (y * w * zoom + x), from, from + 4);
    }
  writeFileSync(path.join(base, name + '.png'), PNG.sync.write(scaled));
  screens[name + '.png'] = { label: name, squarePx: 16, zoom, camera, things };
}

for (const day of [0, 3, 7, 13, 14, 17, 21, 23, 24, 27]) {
  const s = festivalEntry({ ...initial(), day }),
    event = eventFor(day),
    map = townMap(s),
    site = map.byKey[event.key];
  const position = route(map, entry(s), site).at(-1) ?? entry(s);
  const c = camera(position, 24, 14),
    width = c.w * 16,
    height = c.h * 16;
  const frame = surface(width, height);
  drawLane(frame.ctx, art, { s, map, camera: c, position, selected: site });
  const pair = surface(width * 2, height);
  pair.ctx.drawImage(frame.png, 0, 0);
  fairCanopy(frame.ctx, s, map, c, 12);
  pair.ctx.drawImage(frame.png, width, 0);
  const things = map.objects.map((o) => ({
    name: o.type === 'person' ? neighbours[o.id].name : o.key,
    kind: o.type,
    x: o.x,
    y: o.y - o.h + 1,
    w: o.w,
    h: o.h,
  }));
  things.push({
    name: 'Player',
    kind: 'walker',
    x: xy(position)[0],
    y: xy(position)[1],
    w: 1,
    h: 1.5,
  });
  save('day-' + day, frame, 4, [c.x * 16, c.y * 16], things);
  save(
    'day-' + day + '-study',
    pair,
    2,
    [c.x * 16, c.y * 16],
    [...things, ...things.map((t) => ({ ...t, x: t.x + c.w }))]
  );
}
writeFileSync(path.join(base, 'things.json'), JSON.stringify({ screens }, null, 2));
