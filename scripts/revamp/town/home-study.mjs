// Off-screen 16px pixel studies. Use the installed PNG codec without opening a browser.
import { PNG } from 'playwright-core/lib/utilsBundle';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { initial, neighbours } from '../../../src/revamp/town/town.js';
import { sprites, drawParlour } from '../../../src/revamp/town/panorama.js';
import { roomFor } from '../../../src/revamp/town/roomGrid.js';
import { drawWorkroom } from '../../../src/revamp/town/workroomArt.js';
const base = process.env.GOGO_TOWN_PROOF || '/tmp/houseproof/room-studies';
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

for (const [j, job] of [...new Set(neighbours.map((n) => n.job))].entries()) {
  const host = neighbours.find((n) => n.job === job && n.lane === j * 2 + (j % 2));
  const s = { ...initial(), id: host.id, period: j % 3, day: j * 3 };
  if (j % 2) s.friends[host.id] = { points: 8, studio: { served: s.day, choice: j % 2 } };
  const room = roomFor(s);
  const frame = surface(320, 192);
  drawWorkroom(frame.ctx, art[6], s, { room, frame: 12, selected: 'host' });
  const things = room.nodes.map((o) => ({
    name: o.title,
    kind: o.key,
    x: o.x,
    y: o.y + 1 - o.drawHeight,
    w: o.w,
    h: o.drawHeight,
  }));
  things.push({ name: 'Player', kind: 'hero', x: 9, y: 9.5, w: 1, h: 1.5 });
  const key = job.toLowerCase().replace(' ', '-');
  save(key, frame, 4, [0, 0], things);
  const old = surface(256, 144);
  drawParlour(old.ctx, art, s, s.id);
  const pair = surface(576, 192);
  pair.ctx.fillStyle = '#272439';
  pair.ctx.fillRect(0, 0, 576, 192);
  pair.ctx.drawImage(old.png, 0, 24);
  pair.ctx.drawImage(frame.png, 256, 0);
  save(
    key + '-comparison',
    pair,
    2,
    [0, 0],
    [
      { name: 'Old parlour', kind: 'previous', x: 0, y: 1.5, w: 16, h: 9 },
      ...things.map((o) => ({ ...o, x: o.x + 16 })),
    ]
  );
}
writeFileSync(path.join(base, 'things.json'), JSON.stringify({ screens }, null, 2));
