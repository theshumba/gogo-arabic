// Old still uses the current writer's memory slip room. The proposed new room
// holds Mum and the player at the kitchen table with the original opening cast.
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
      "export * from './src/revamp/writers/atelier.js';export * from './src/revamp/mumsRoad/kitchen.js'",
    resolveDir: process.cwd(),
  },
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  define: { 'import.meta.env.BASE_URL': '"/"' },
});
const path = join(out, 'gallery.mjs');
writeFileSync(path, result.outputFiles[0].contents);
const { paintAtelier, kitchen, seats } = await import(pathToFileURL(path));
const prior = surface(320, 224);
const before = paintAtelier(
  prior,
  art.people,
  { world: 'Home', form: 'project', target: 1, page: 15, bound: 20 },
  4
);
const offset = (things, x = 2) => things.map((t) => ({ ...t, x: t.x + x / 16, y: t.y + 2 / 16 }));
for (const [name, world, visit, count] of [
  ['first', 0, 1, 1],
  ['shelf', 3, 2, 8],
  ['letter', 6, 3, 12],
]) {
  const now = surface(320, 224);
  const stitches = Array.from({ length: 8 }, (_, i) =>
    Array.from({ length: 6 }, (_, j) => (i < world ? 2 : i === world && j === 0 ? 1 : 0))
  );
  const after = kitchen(now, art.people, { world, count, stitches, actor: seats[visit] }, 4);
  if (now.clips) throw Error('An item extends beyond the kitchen.');
  for (const [label, zoom] of [
    ['phone', 1],
    ['laptop', 2],
    ['monitor', 4],
  ]) {
    save(name + '-' + label + '-before', [prior], 1, zoom, offset(before));
    save(name + '-' + label + '-after', [now], 1, zoom, offset(after));
  }
  save(name + '-compare', [prior, now], 2, 2, [...offset(before), ...offset(after, 326)]);
}
finish();
