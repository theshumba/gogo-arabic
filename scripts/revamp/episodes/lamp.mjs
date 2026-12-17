// Original street and its playable close-up. Paint one 16px pixel grid,
// then zoom complete images together. No browser or owner save.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';
import { inks } from '../../../src/revamp/life/pixels.js';
import { art, surface } from '../life/blockArt.mjs';
import { save, place, finish } from '../life/estateProof.mjs';

const out = process.env.GOGO_ESTATE_PROOF;
if (!out) throw Error('Set GOGO_ESTATE_PROOF to a local gallery folder');
const { PNG } = createRequire(import.meta.url)(
  '../../../node_modules/playwright-core/lib/utilsBundle.js'
);

const source = 'lamp';
const built = await build({
  entryPoints: ['src/revamp/episodes/art/' + source + '.js'],
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  define: { 'import.meta.env.BASE_URL': '"/"' },
});
const { paint } = await import(
  'data:text/javascript;base64,' + Buffer.from(built.outputFiles[0].contents).toString('base64')
);
function old({ place: room, object }) {
  const dir = 'public/revamp/places/' + room + '/';
  const read = (id) => PNG.sync.read(readFileSync(dir + id + '.png'));
  const plan = JSON.parse(readFileSync(dir + 'place.json'));
  const ground = read('ground'),
    objects = read('objects');
  const picture = surface(320, 192),
    before = [];
  const look = plan.looks.find((v) => v.name === object);
  const crop = (centre, n, span) =>
    n < span
      ? -Math.floor((span - n) / 2)
      : Math.max(0, Math.min(n - span, Math.floor(centre * 16 - span / 2)));
  const target = look?.squares?.[Math.floor(look.squares.length / 2)];
  const dx = -crop(target?.[0] ?? plan.start.x, ground.width, 320),
    dy = -crop(target?.[1] ?? plan.start.y, ground.height, 192);
  picture.fillStyle = inks.night;
  picture.fillRect(0, 0, 320, 192);
  const paste = (texture, name, kind, sx, sy, x, y, w, h) => {
    const u = Math.max(0, x),
      v = Math.max(0, y),
      width = Math.min(320, x + w) - u,
      height = Math.min(192, y + h) - v;
    if (width <= 0 || height <= 0) return;
    picture.drawImage(texture, sx + u - x, sy + v - y, width, height, u, v, width, height);
    before.push(place(name, kind, u, v, width, height));
  };
  paste(ground, room, 'ground', 0, 0, dx, dy, ground.width, ground.height);
  for (const {
    name,
    kind,
    frame: [sx, sy, w, h],
    x,
    y,
  } of plan.objects.sort((a, b) => a.depth - b.depth)) {
    paste(objects, name, kind, sx, sy, x + dx, y + dy, w, h);
  }
  for (const p of [...plan.people, { ...plan.start, row: 0, name: 'Traveller' }]) {
    paste(
      art.people,
      p.name,
      'person',
      ['down', 'left', 'right', 'up'].indexOf(p.dir) * 64,
      p.row * 24,
      dx + 16 * p.x,
      dy + 16 * p.y - 8,
      16,
      24
    );
  }
  return [picture, before];
}
const offset = (things, x = 2) => things.map((o) => ({ ...o, x: o.x + x / 16, y: o.y + 2 / 16 }));

const [room, before] = old({ place: 'downstairs', object: 'lamp' });
const rows = [
  [1, 0, 2, 0, 1, -1, 2],
  [2, -1, 1, -1, 2, 0, 0],
  [0, 1, 0, -1, 2, -1, -1],
  [0, 1, 0, 1, 1, 0, 1],
  [2, -1, 2, 0, -1, -1, -1],
  [2, 0, 2, -1, -1, -1, -1],
  [1, 1, 1, 0, 1, 1, 1],
  [-1, -1, -1, -1, -1, -1, -1],
];
const pairs = [
  ['Bread', 'Cup'],
  ['Basket', 'Thread'],
  ['Bridge', 'Well'],
  ['Book', 'Gate'],
  ['Ink', 'Peak'],
  ['Awning', 'Lamp'],
  ['Wheat', 'Tent'],
];
for (const [name, s] of [
  ['lamp', { rows }],
  ['cloth', { rows, world: 0, pairs, index: 2 }],
  ['stitched', { rows, world: 3, pairs, index: 3 }],
  ['all', { rows: rows.map(() => rows[3]), complete: true }],
  ...Array.from({ length: 4 }, (_, world) => [
    'patterns-' + (world + 1),
    {
      world,
      rows: rows.map(() => rows[3]),
      pairs: Array.from({ length: 7 }, (_, k) =>
        Array(2).fill(
          [
            'Palm',
            'Book',
            'Awning',
            'Wheat',
            'Tent',
            'Peak',
            'Sail',
            'Gate',
            'Cup',
            'Basket',
            'Bread',
            'Jar',
            'Lamp',
            'Roll',
            'Thread',
            'Ink',
            'Flower',
            'Tree',
            'Key',
            'Bridge',
            'Seal',
            'Sandals',
            'Moon',
            'Slate',
            'Box',
            'Window',
            'Bench',
            'Channel',
            'House',
            'Bowl',
            'Cushion',
            'Well',
            'Shelf',
          ].slice(8)[(k + 7 * world) % 25]
        )
      ),
    },
  ]),
]) {
  const now = surface(320, 192);
  let things;
  try {
    things = paint(now, art.people, { look: 0, at: 0, ...s }, 1);
  } catch (err) {
    throw Error(
      name +
        ' ' +
        err.message +
        ' ' +
        err.stack
          .split('\n')
          .slice(1, 4)
          .map((t) => t.slice(0, 35))
    );
  }
  if (now.clips) throw Error(name + ' clipped the frame');
  for (const [kind, zoom] of [
    ['phone', 1],
    ['laptop', 2],
    ['monitor', 4],
  ])
    save(name + '-' + kind, [room, now], 2, zoom, [...offset(before), ...offset(things, 326)]);
}
finish();
