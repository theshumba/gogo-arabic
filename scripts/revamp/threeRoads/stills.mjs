// Original street and its playable close-up. Paint one 16px pixel grid,
// then zoom complete images together. No browser or owner save.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { inks } from '../../../src/revamp/life/pixels.js';
import { art, surface } from '../life/blockArt.mjs';
import { save, place, finish } from '../life/estateProof.mjs';
import { episodes } from '../../../src/revamp/threeRoads/sites.js';
const out = process.env.GOGO_ESTATE_PROOF;
if (!out) throw Error('Set GOGO_ESTATE_PROOF to a local gallery folder');
const { PNG } = createRequire(import.meta.url)(
  '../../../node_modules/playwright-core/lib/utilsBundle.js'
);
const path = join(out, 'scene.mjs');
const road = Number(process.env.GOGO_ROAD || 0);
const source = ['bread', 'circle', 'mailbag'][road];
const built = await build({
  entryPoints: ['src/revamp/threeRoads/' + source + '.js'],
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  define: { 'import.meta.env.BASE_URL': '"/"' },
});
writeFileSync(path, built.outputFiles[0].contents);
const paint = (await import(pathToFileURL(path)))[['longLoaf', 'secondCircle', 'mailbag'][road]];
function old({ place: room, object }) {
  const dir = 'public/revamp/places/' + room + '/';
  const read = (id) => PNG.sync.read(readFileSync(dir + id + '.png'));
  const plan = JSON.parse(readFileSync(dir + 'place.json'));
  const ground = read('ground'),
    objects = read('objects');
  const picture = surface(320, 224),
    before = [];
  const look = plan.looks.find((v) => v.name === object);
  const crop = (centre, n, span) =>
    n < span
      ? -Math.floor((span - n) / 2)
      : Math.max(0, Math.min(n - span, Math.floor(centre * 16 - span / 2)));
  const target = look?.squares?.[Math.floor(look.squares.length / 2)];
  const dx = -crop(target?.[0] ?? plan.start.x, ground.width, 320),
    dy = -crop(target?.[1] ?? plan.start.y, ground.height, 224);
  picture.fillStyle = inks.night;
  picture.fillRect(0, 0, 320, 224);
  const paste = (texture, name, kind, sx, sy, x, y, w, h) => {
    const u = Math.max(0, x),
      v = Math.max(0, y),
      width = Math.min(320, x + w) - u,
      height = Math.min(224, y + h) - v;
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
for (const e of episodes.filter((e) => e.road === road)) {
  const [room, before] = old(e);
  const now = surface(320, 224);
  const current = [1, 0, 3, 2, 4, 5][e.index];
  const after = paint(now, art.people, { index: e.index, current, done: current }, 4);
  if (now.clips) throw Error(e.id + ' draws outside bounds');
  for (const [title, zoom] of [
    ['phone', 1],
    ['laptop', 2],
    ['monitor', 4],
  ]) {
    save(e.id + '-' + title + '-before', [room], 1, zoom, offset(before));
    save(e.id + '-' + title + '-after', [now], 1, zoom, offset(after));
  }
  save(e.id + '-study', [room, now], 2, 2, [...offset(before), ...offset(after, 326)]);
  gallery.push({ now, after });
}
save(
  source,
  gallery.map((g) => g.now),
  2,
  2,
  gallery.flatMap(({ after }, i) =>
    offset(after, 2 + 324 * (i % 2)).map((o) => ({ ...o, y: o.y + (228 * Math.floor(i / 2)) / 16 }))
  )
);
finish();
