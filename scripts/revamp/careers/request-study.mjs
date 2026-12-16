// Native room and correspondence desk comparison. The actors and renderer
// are exactly those loaded by the workshop, on an offline PNG surface.
import { build } from 'esbuild';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { writeFileSync } from 'node:fs';
import { paintSlip } from '../../../src/revamp/careers/requestArt.js';
import { roomPlan } from '../../../src/revamp/careers/shops.js';
import { art, surface } from '../life/blockArt.mjs';
import { save, finish } from '../life/estateProof.mjs';
const out = process.env.GOGO_ESTATE_PROOF;
if (!out) throw Error('Set GOGO_ESTATE_PROOF to a temporary review folder.');
const result = await build({
  entryPoints: ['src/revamp/careers/workshopArt.js'],
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  define: { 'import.meta.env.BASE_URL': '"/"' },
});
const path = join(out, 'native.mjs');
writeFileSync(path, result.outputFiles[0].contents);
const { study, paintWorkshop, inspect } = await import(pathToFileURL(path));
function offset(list, x = 2, y = 2) {
  return list.map((t) => ({ ...t, x: t.x + x / 16, y: t.y + y / 16 }));
}
const gallery = surface(320, 228);
const notes = [];
for (const [k, kind] of [
  'loaf',
  'jar',
  'cloth',
  'leaf',
  'net',
  'bench',
  'book',
  'road',
  'cart',
  'wax',
  'letter',
].entries()) {
  const v = { kind, stage: 1, branch: k % 2 };
  notes.push(...paintSlip(gallery, v, 160 * (k % 2), 38 * Math.floor(k / 2)));
}
notes.push(...paintSlip(gallery, { kind: 'letter', stage: 3, branch: 0 }, 160, 190));
save('samples', [gallery], 1, 3, offset(notes));
for (const [id, kind, stage, goal] of [
  [0, 'loaf', 1, 2],
  [21, 'book', 0, 1],
  [15, 'jar', 1, 7],
  [32, 'road', 2, 5],
]) {
  const run = { ...study(id, id % 3), goal, position: roomPlan(id, id % 3).stations[0].target };
  const old = surface(320, 224),
    now = surface(320, 224);
  paintWorkshop(old, art.people, run, 3);

  const things = inspect(run);
  const request = { kind, stage, branch: id % 2 };
  const next = [...things, ...paintWorkshop(now, art.people, { ...run, request }, 3)];
  for (const [device, zoom] of [
    ['phone', 1],
    ['laptop', 2],
    ['monitor', 4],
  ]) {
    save(kind + '-' + device + '-before', [old], 1, zoom, offset(things));
    save(kind + '-' + device + '-after', [now], 1, zoom, offset(next));
  }
  save(kind + '-compare', [old, now], 2, 2, [...offset(things), ...offset(next, 326)]);
}
finish();
