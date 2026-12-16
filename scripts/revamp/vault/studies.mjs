// Native 16-pixel stills using the project's existing art sheets only.
// The PNG codec comes from Playwright. No browser process is involved.
import { PNG } from 'playwright-core/lib/utilsBundle';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { canalArt, chart, drawChart, landmarksFor } from '../../../src/revamp/vault/canalArt.js';
import { drawHeadworks, headSize, sceneThings } from '../../../src/revamp/vault/headArt.js';
import { court, points } from '../../../src/revamp/vault/headworks.js';
import { start } from '../../../src/revamp/vault/works.js';
const base = process.env.GOGO_HEADWORKS_PROOF || '/tmp/gogo-headworks-dec/studies';
mkdirSync(base, { recursive: true });
const people = PNG.sync.read(readFileSync('public/assets/opening/people.png'));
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

const dials = [
  [5],
  [0, 1, 0, 1],
  [3, 1],
  [4],
  [6, 1],
  [2, 3, 1, 0],
  [0, 1, 1, 0, 1],
  [4, 1],
  [4, 2, 1],
  [0, 1, 2, 3],
];
for (let i = 0; i < 10; i++) {
  const config = {
    course: i,
    variant: [0, 6, 0, 3][i] ?? i % 8,
    machine: 10 * i + i,
    size: [10, 20, 40][i % 3],
    duty: [0, 1, 2, 3],
  };
  const map = court(config, i % 3);
  const run = {
    config,
    phase: i % 3,
    turn: 3,
    pos: start,
    mark: points[i % 4].inner,
    dial: dials[i],
    warning: { show: i === 1, remaining: 3, cells: [...map.open].filter((p) => p % 4 === 1) },
  };
  const img = surface(...headSize);
  drawHeadworks({ getContext: () => img.ctx }, people, run, 0, 6);
  save('governor-' + (i + 1), img, 4, [0, 0], sceneThings(run));
  if (i < 4) save('proof-' + i, img, 2, [0, 0], sceneThings(run));
}
const art = Object.fromEntries(
  Object.entries(canalArt).map(([k, name]) => [
    k,
    PNG.sync.read(readFileSync('public/assets/opening/' + name + '.png')),
  ])
);
for (let week = 0; week < 4; week++) {
  const m = surface(...chart);
  drawChart(
    m.ctx,
    art,
    week,
    Array.from({ length: 7 }, (_, i) => i < week * 2),
    week * 2,
    4
  );
  save('fair-' + week, m, 4, [0, 0], landmarksFor(week));
  save('canal-' + week, m, 2, [0, 0], landmarksFor(week));
}
writeFileSync(path.join(base, 'things.json'), JSON.stringify({ screens }, null, 2));
