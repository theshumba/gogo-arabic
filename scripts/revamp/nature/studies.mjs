// Native 16-pixel stills using the project's existing art sheets only.
// The PNG codec comes from Playwright. No browser process is involved.
import { PNG } from 'playwright-core/lib/utilsBundle';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { atlas } from '../../../src/revamp/nature/assets.js';
import { yards, xy, start } from '../../../src/revamp/nature/yards.js';
import {
  yardSize,
  roomSize,
  renderYard,
  renderShelter,
} from '../../../src/revamp/nature/scenery.js';
const base = process.env.GOGO_YARD_PROOF || '/tmp/gogo-keeper-dec/studies';
mkdirSync(base, { recursive: true });
const art = Object.fromEntries(
  Object.entries(atlas).map(([name, url]) => [name, PNG.sync.read(readFileSync('public/' + url))])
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

for (const [i, id] of Object.keys(yards).entries()) {
  const scene = {
    id,
    level: Math.max(1, i % 4),
    season: i % 4,
    period: i % 3,
    position: start,
    frame: 0,
  };
  const image = surface(...yardSize);
  renderYard(image.ctx, art, scene);
  const objects = yards[id].cover.map((o) => ({
    name: o.id,
    kind: 'fixture',
    x: o.x,
    y: o.y - o.h + 1,
    w: o.w,
    h: o.h,
  }));
  objects.push({
    name: 'Visitor',
    kind: 'player',
    x: xy(start)[0],
    y: xy(start)[1] - 0.5,
    w: 1,
    h: 1.5,
  });
  save(id, image, 3, [0, 0], objects);
  const room = surface(...roomSize);
  renderShelter(room.ctx, art, { ...scene, complete: ['home', 'wash', 'food'] });
  save(
    id + '-room',
    room,
    3,
    [0, 0],
    [
      { name: 'Keeper', kind: 'person', x: 7.5, y: 8.2, w: 1, h: 1.5 },
      { name: 'Player', kind: 'person', x: 11.2, y: 8.2, w: 1, h: 1.5 },
      { name: id, kind: 'animal', x: 9, y: 4.73, w: 2, h: 2 },
      { name: 'Work table', kind: 'table', x: 0.45, y: 8, w: 4.25, h: 1.2 },
      { name: 'Notices', kind: 'table', x: 15, y: 8, w: 4.25, h: 1.2 },
    ]
  );
}
writeFileSync(path.join(base, 'things.json'), JSON.stringify({ screens }, null, 2));
