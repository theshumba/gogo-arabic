// Off-screen 16px pixel studies. Use the installed PNG codec without opening a browser.
import { PNG } from 'playwright-core/lib/utilsBundle';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { initial, neighbours } from '../../../src/revamp/town/town.js';
import { sprites, drawParlour } from '../../../src/revamp/town/panorama.js';
import {
  dimensions,
  drawPorch,
  thingsAt,
  placeCards,
} from '../../../src/revamp/town/table/porch.js';

import { authors, together } from '../../../src/revamp/town/table/subjects.js';
import { drawAlbum, thingsOnPage } from '../../../src/revamp/town/table/album.js';
const base = process.env.GOGO_TOWN_PROOF || '/tmp/gogo-town-dec/table';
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

for (let j = 0; j < 8; j++) {
  const id = [0, 23, 47, 128, 166, 219, 267, 423][j];
  const host = neighbours[id],
    s = { ...initial(), id, day: j * 7, period: [0, 1, 2, 2, 1, 2, 0, 0][j] };
  let o = placeCards(s, id, j % 2 ? id + 2 : undefined);
  while (o.square !== j % 4) {
    s.day++;
    o = placeCards(s, id, j % 2 ? id + 2 : undefined);
  }
  const before = surface(256, 144);
  drawParlour(before.ctx, art, s, host.id);
  save('before-' + j, before, 4, [0, 0], []);
  const after = surface(...dimensions);
  drawPorch(after.ctx, art[6], o, { selected: j % 3, book: true, bonds: j % 5 }, 5);
  save('after-' + j, after, 4, [0, 0], thingsAt(o));
  save('small-' + j, after, 2, [0, 0], thingsAt(o));
}
for (const [i, team] of authors.entries()) {
  const a = team[0],
    b = together(a.id)[0];
  const photo = surface(...dimensions);
  drawAlbum(photo.ctx, art[6], a, b, 1, true);
  save('book-' + i, photo, 4, [0, 0], thingsOnPage(a, b));
  save('little-' + i, photo, 2, [0, 0], thingsOnPage(a, b));
}
writeFileSync(path.join(base, 'things.json'), JSON.stringify({ screens }, null, 2));
