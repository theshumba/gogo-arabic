// Native 16-pixel stills using the project's existing art sheets only.
// The PNG codec comes from Playwright. No browser process is involved.
import { PNG } from 'playwright-core/lib/utilsBundle';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { drawHeadworks, headSize, sceneThings } from '../../../src/revamp/vault/headArt.js';
import { court, points } from '../../../src/revamp/vault/headworks.js';
import { start } from '../../../src/revamp/vault/works.js';
const base = process.env.GOGO_UNDERWAYS_PROOF || '/tmp/gogo-underways';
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

import { drawUnderways, placements } from '../../../src/revamp/vault/underways/paint.js';
import { plant, solve, solved } from '../../../src/revamp/vault/underways/plant.js';
import { deck } from '../../../src/revamp/vault/underways/floor.js';
const all = surface(864, 1360),
  objects = [],
  examples = [];
for (let i = 0; i < 10; i++) {
  const config = {
    course: i,
    machine: i,
    variant: 0,
    duty: [0, 1, 2, 3],
    size: [10, 20, 40][i % 3],
  };
  const old = {
    config,
    phase: i % 3,
    pos: start,
    turn: 3,
    mark: points[i % 4].inner,
    dial: [1, 2, 3, 0],
    warning: { show: false, cells: [...court(config, i % 3).open] },
  };
  const frame = 9;
  const original = surface(...headSize);
  drawHeadworks({ getContext: () => original.ctx }, people, old, 0, frame);
  for (let phase = 0; phase < 3; phase++) {
    const p = plant(i, phase, i),
      b = { config, phase, spans: 0 },
      m = deck(b);
    const a = solve(p, p.initial);
    const dial = a
      .slice(0, Math.floor(a.length * 0.5))
      .reduce((v, j) => p.step(v, j, p), p.initial);
    const r = {
      ...b,
      pos: m.start,
      dial,
      marker: m.consoles[solve(p, dial)[0]],
      teams: [100, 70, 90, 30].map((work) => ({ work })),
    };
    const screen = surface(...headSize);
    drawUnderways({ getContext: () => screen.ctx }, people, r, 0, frame);
    const meta = placements(r, frame),
      x = (i % 2) * 432,
      y = Math.floor(i / 2) * 272;
    if (phase === i % 3) {
      examples.push(screen.png);
      objects.push(...meta.map((o) => ({ ...o, x: o.x + x / 16, y: o.y + y / 16 })));
      all.ctx.drawImage(screen.png, x, y);
      const pair = surface(864, 272);
      pair.ctx.drawImage(original.png, 0, 0);
      pair.ctx.drawImage(screen.png, 432, 0);
      save(
        'pair-' + i,
        pair,
        2,
        [0, 0],
        [...sceneThings(old), ...meta.map((o) => ({ ...o, x: o.x + 27 }))]
      );
    }
    save('house-' + i + '-' + phase, screen, 4, [0, 0], meta);
  }
}
save('all', all, 1, [0, 0], objects);
import { drawFerry, ferryThings } from '../../../src/revamp/vault/underways/ferryArt.js';
import { waterway } from '../../../src/revamp/vault/underways/channels.js';
const launch = surface(864, 1360),
  rescues = [];
for (let i = 0; i < 10; i++) {
  const config = { course: i, machine: i, variant: 0, size: 10, duty: [0, 1, 2, 3] },
    phase = i % 2;
  const c = waterway(config, phase);
  const r = {
    config,
    phase,
    ferry: { pos: c.launch, previous: c.launch, load: null, landed: [], open: false },
  };
  const s = surface(...headSize),
    x = (i % 2) * 432,
    y = Math.floor(i / 2) * 272;
  drawFerry({ getContext: () => s.ctx }, people, r, 0, 4);
  const data = ferryThings(r);
  rescues.push(...data.map((item) => ({ ...item, x: item.x + x / 16, y: item.y + y / 16 })));
  launch.ctx.drawImage(s.png, x, y);
  save('ferry-' + i, s, 4, [0, 0], data);
  const pair = surface(864, 272);
  pair.ctx.drawImage(examples[i], 0, 0);
  pair.ctx.drawImage(s.png, 432, 0);
  save(
    'rescue-' + i,
    pair,
    2,
    [0, 0],
    [
      ...screens['house-' + i + '-' + (i % 3) + '.png'].things,
      ...data.map((item) => ({ ...item, x: item.x + 27 })),
    ]
  );
}
save('channels', launch, 1, [0, 0], rescues);
writeFileSync(path.join(base, 'things.json'), JSON.stringify({ screens }, null, 2));
// Optional audit of the actual initial states. A different target or
// station arrangement is a variation, not another authored mechanism.
if (process.argv.includes('--audit')) {
  let count = 0;
  for (let machine = 0; machine < 160; machine++)
    for (let course = 0; course < 120; course++)
      for (let phase = 0; phase < 3; phase++) {
        const spec = plant(machine, phase, course);
        const route = solve(spec, spec.initial);
        if (
          !route?.length ||
          !solved(
            spec,
            route.reduce((a, n) => spec.step(a, n, spec), spec.initial)
          )
        )
          throw Error('No route through ' + [machine, course, phase].join('/'));
        count++;
      }
  console.log(count + ' initial settings reached their targets.');
}
