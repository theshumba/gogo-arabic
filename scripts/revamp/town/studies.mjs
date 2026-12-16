// Off-screen 16px pixel studies. Use the installed PNG codec without opening a browser.
import { PNG } from 'playwright-core/lib/utilsBundle';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { initial, neighbours } from '../../../src/revamp/town/town.js';
import { sprites, drawLane, camera, drawParlour } from '../../../src/revamp/town/panorama.js';
import { townMap, entry, xy, tile } from '../../../src/revamp/town/lane.js';
const base = process.env.GOGO_TOWN_PROOF || '/tmp/gogo-town-dec/studies';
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
for (const [name, lane, day, period, w, h, zoom, works] of [
  ['bread', 4, 2, 0, 30, 17, 2, 0],
  ['indigo', 13, 3, 2, 30, 17, 2, 0],
  ['jasmine', 14, 11, 1, 30, 17, 2, 0],
  ['paper', 20, 10, 1, 30, 17, 2, 0],
  ['salt', 23, 21, 1, 30, 17, 2, 0],
  ['mint', 16, 9, 2, 30, 17, 2, 0],
  ['acacia', 0, 0, 0, 30, 17, 2, 0],
  ['winter', 12, 23, 2, 22, 13, 3, 0],
  ['square', 14, 7, 1, 22, 13, 3, 20],
  ['overview', 3, 10, 0, 80, 44, 1, 5],
]) {
  const s = { ...initial(), id: lane * 20, day, period };
  for (let i = 0; i < works; i++)
    s.friends[s.id + i] = { points: 7, project: { choice: i % 2, started: 0, finished: day } };
  const map = townMap(s),
    position = works ? tile(39, 21) : entry(s),
    selected = works ? map.project : map.byKey['person' + s.id];
  const c = camera(position, w, h);
  const frame = surface(w * 16, h * 16);
  drawLane(frame.ctx, art, { s, map, camera: c, position, selected });
  const things = [
    ...map.objects.map((o) => ({
      name: o.type === 'person' ? neighbours[o.id].name : o.key,
      kind: o.type,
      x: o.x,
      y: o.y - o.h + 1,
      w: o.w,
      h: o.h,
    })),
    { name: 'Player', kind: 'walker', x: xy(position)[0], y: xy(position)[1], w: 1, h: 1 },
  ];
  save(name, frame, zoom, [c.x * 16, c.y * 16], things);
}
const frame = surface(256, 144);
drawParlour(frame.ctx, art, initial(), 0);
save(
  'parlour',
  frame,
  3,
  [0, 0],
  [
    { name: 'Guest', kind: 'player', x: 8.875, y: 4.375, w: 1, h: 1.5 },
    { name: 'Host', kind: 'resident', x: 6, y: 4.3, w: 1, h: 1.5 },
  ]
);
writeFileSync(path.join(base, 'things.json'), JSON.stringify({ screens }, null, 2));
