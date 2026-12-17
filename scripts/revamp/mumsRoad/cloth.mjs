// Compare the kitchen on the day this story is told and its cloth close-up.
import { build } from 'esbuild';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { writeFileSync } from 'node:fs';
import { art, surface } from '../life/blockArt.mjs';
import { save, finish } from '../life/estateProof.mjs';
const out = process.env.GOGO_ESTATE_PROOF;
if (!out) throw Error('Use an empty local folder for the gallery');
const result = await build({
  stdin: {
    contents:
      "export * from './src/revamp/mumsRoad/kitchen.js';export * from './src/revamp/mumsRoad/cloth.js'",
    resolveDir: process.cwd(),
  },
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  define: { 'import.meta.env.BASE_URL': '"/"' },
});
const path = join(out, 'cloth.mjs');
writeFileSync(path, result.outputFiles[0].contents);
const { kitchen, seats, breakfast } = await import(pathToFileURL(path));
const old = surface(320, 224);
const before = kitchen(
  old,
  art.people,
  {
    world: 2,
    count: 12,
    stitches: Array.from({ length: 8 }, (_, i) => Array(6).fill(i <= 2 ? 2 : 0)),
    actor: seats[1],
    item: 'Cloth roll',
  },
  4
);
const offset = (things, x = 2) =>
  things.map((t) => ({ ...t, note: t.note ?? '', x: t.x + x / 16, y: t.y + 2 / 16 }));
for (const [name, track] of [
  ['well', [24, 23, 22, 21, 14]],
  ['bread', [9, 10, 11]],
  ['kitchen', [28, 21, 14, 7, 0, 1, 2, 3, 4, 5, 6]],
]) {
  const now = surface(320, 224);
  const after = breakfast(now, track);
  if (now.clips) throw Error('Outside cloth.');
  for (const [label, zoom] of [
    ['phone', 1],
    ['laptop', 2],
    ['monitor', 4],
  ]) {
    save(name + '-' + label + '-before', [old], 1, zoom, offset(before));
    save(name + '-' + label + '-after', [now], 1, zoom, offset(after));
  }
  save(name + '-compare', [old, now], 2, 2, [...offset(before), ...offset(after, 326)]);
}
finish();
