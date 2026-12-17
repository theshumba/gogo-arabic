// Original street and its playable close-up. Paint one 16px pixel grid,
// then zoom complete images together. No browser or owner save.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';
import { inks } from '../../../src/revamp/life/pixels.js';
import { art, surface } from '../life/blockArt.mjs';
import { save, place, finish } from '../life/estateProof.mjs';
import { locations } from '../../../src/revamp/episodes/locations.js';
const out = process.env.GOGO_ESTATE_PROOF;
if (!out) throw Error('Set GOGO_ESTATE_PROOF to a local gallery folder');
const { PNG } = createRequire(import.meta.url)(
  '../../../node_modules/playwright-core/lib/utilsBundle.js'
);

const chapter = Number(process.env.GOGO_STORY || 0);
const source = ['oasis', 'library', 'market', 'farm', 'camp', 'mountain', 'coast', 'palace'][
  chapter
];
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
const gallery = [];
for (const e of locations.filter((s) => s.chapter === chapter)) {
  const [room, before] = old(e);
  const now = surface(320, 192);
  const after = paint(now, art.people, { id: e.id, i: e.i, at: 5, look: 0 }, 4);
  if (now.clips) throw Error(e.id + ' drew outside the play area');
  for (const [kind, zoom] of [
    ['phone', 1],
    ['laptop', 2],
    ['monitor', 4],
  ]) {
    save(e.id + '-' + kind, [room, now], 2, zoom, [...offset(before), ...offset(after, 326)]);
  }
  gallery.push({ now, after });
  const palaceViews = {
    'STO-PAL-1': [['received', { stamp: true, nods: 3 }]],
    'STO-PAL-2': [['three', { sent: 7, replies: true }]],
    'STO-PAL-3': [['sign', { towels: 12, notice: true, above: 1 }]],
    'STO-PAL-4': [['oven', { found: true, trail: true }]],
    'STO-PAL-5': [['together', { split: false, joined: true }]],
    'STO-PAL-6': [['first', { items: 1 }]],
    'MAS-PAL': [
      ['arrival', { loaf: true, paper: true, cart: false }],
      ['rashida', { window: true }],
      ['sakina', { hall: true, eighth: true }],
    ],
  };
  for (const [name, s] of palaceViews[e.id] ?? []) {
    const v = surface(320, 192);
    const nowItems = paint(v, art.people, { id: e.id, i: e.i, at: 10, look: 0, ...s }, 5);
    if (v.clips) throw Error('scene clipping ' + e.id);
    for (const [kind, zoom] of [
      ['phone', 1],
      ['laptop', 2],
      ['monitor', 4],
    ])
      save(e.id + '-' + name + '-' + kind, [room, v], 2, zoom, [
        ...offset(before),
        ...offset(nowItems, 326),
      ]);
  }
  const coastViews = {
    'STO-CST-1': [['dusk', { late: true, here: true, glow: 2 }]],
    'STO-CST-2': [['mended', { seams: 4, timber: true }]],
    'STO-CST-3': [['evening', { late: true, far: true }]],
    'STO-CST-4': [['tide', { high: true }]],
    'STO-CST-5': [
      ['pail', { jar: 2, covered: false, fill: true }],
      ['salt', { jar: 4 }],
    ],
    'STO-CST-6': [['aboard', { aboard: true, late: true }]],
    'MAS-CST': [['laid', { items: 7, write: true }]],
  };
  for (const [name, s] of coastViews[e.id] ?? []) {
    const v = surface(320, 192);
    const nowItems = paint(v, art.people, { id: e.id, i: e.i, at: 10, look: 0, ...s }, 5);
    if (v.clips) throw Error('scene clipping ' + e.id);
    for (const [kind, zoom] of [
      ['phone', 1],
      ['laptop', 2],
      ['monitor', 4],
    ])
      save(e.id + '-' + name + '-' + kind, [room, v], 2, zoom, [
        ...offset(before),
        ...offset(nowItems, 326),
      ]);
  }
  const mountainViews = {
    'STO-MTN-5': [['closed', { open: false, warm: true }]],
    'STO-MTN-6': [['gone', { left: 3, high: false }]],
    'MAS-MTN': [['home', { arrived: 3, lights: 5, step: 5 }]],
  };
  for (const [name, s] of mountainViews[e.id] ?? []) {
    const v = surface(320, 192);
    const nowItems = paint(v, art.people, { id: e.id, i: e.i, at: 10, look: 0, ...s }, 5);
    if (v.clips) throw Error('scene clipping ' + e.id);
    for (const [kind, zoom] of [
      ['phone', 1],
      ['laptop', 2],
      ['monitor', 4],
    ])
      save(e.id + '-' + name + '-' + kind, [room, v], 2, zoom, [
        ...offset(before),
        ...offset(nowItems, 326),
      ]);
  }
  const poses = {
    'STO-CMP-4': [['storm', { rain: true }]],
    'STO-CMP-6': [['gone', { empty: true, gift: 1, late: true }]],
    'MAS-CMP': [['stove', { stove: true, room: true }]],
  };
  for (const [name, s] of poses[e.id] ?? []) {
    const v = surface(320, 192);
    const nowItems = paint(v, art.people, { id: e.id, i: e.i, at: 10, look: 0, ...s }, 5);
    if (v.clips) throw Error('scene clipping ' + e.id);
    for (const [kind, zoom] of [
      ['phone', 1],
      ['laptop', 2],
      ['monitor', 4],
    ])
      save(e.id + '-' + name + '-' + kind, [room, v], 2, zoom, [
        ...offset(before),
        ...offset(nowItems, 326),
      ]);
  }
  if (e.id === 'MAS-FRM') {
    const earlier = [
      [62, 0],
      [83, 0],
      [104, 0],
      [125, 0],
      [146, -8],
      [167, -8],
      [188, 0],
      [209, 0],
      [230, 0],
    ];
    const next = [
      [230, 0],
      [188, 0],
      [146, 8],
      [104, 0],
      [62, 0],
    ];
    for (const [name, s] of [
      ['closed', { closed: true, count: 3 }],
      ['return', { other: next, row: earlier, count: 10, worker: 35 }],
    ]) {
      const g = surface(320, 192);
      const list = paint(g, art.people, { id: e.id, i: e.i, at: 8, look: 0, ...s }, 4);
      if (g.clips) throw Error('field clipping');
      for (const [kind, zoom] of [
        ['phone', 1],
        ['laptop', 2],
        ['monitor', 4],
      ])
        save(e.id + '-' + name + '-' + kind, [room, g], 2, zoom, [
          ...offset(before),
          ...offset(list, 326),
        ]);
    }
  }
}
save(
  source,
  gallery.map((g) => g.now),
  2,
  2,
  gallery.flatMap(({ after }, i) =>
    offset(after, 2 + 324 * (i % 2)).map((o) => ({ ...o, y: o.y + (196 * Math.floor(i / 2)) / 16 }))
  )
);
finish();
