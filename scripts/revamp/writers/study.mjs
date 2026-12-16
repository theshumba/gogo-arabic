// Native artwork only. No browser, profile or owner save is opened.
import { build } from 'esbuild';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { writeFileSync } from 'node:fs';
import { art, surface } from '../life/blockArt.mjs';
import { save, finish } from '../life/estateProof.mjs';
const out = process.env.GOGO_ESTATE_PROOF;
if (!out) throw Error('Set GOGO_ESTATE_PROOF to an empty local review folder');
const result = await build({
  stdin: {
    contents:
      "export * from './src/revamp/careers/workshopArt.js'; export * from './src/revamp/writers/atelier.js'",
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
const { study, paintWorkshop, inspect, paintAtelier } = await import(pathToFileURL(path));
const old = surface(320, 224),
  prior = study(23);
paintWorkshop(old, art.people, prior, 4);
const offset = (things, x = 2, y = 2) =>
  things.map((t) => ({ ...t, x: t.x + x / 16, y: t.y + y / 16 }));
const before = inspect(prior);
for (const [world, form, target, page] of [
  ['Home', 'book', 3, 0],
  ['Coast', 'news', 1, 1],
  ['Oasis', 'visitor', 0, 0],
  ['Library', 'play', 2, 5],
  ['Camp', 'project', 3, 4],
  ['Mountain', 'play', 0, 3],
  ['Palace', 'project', 1, 8],
  ['Marketplace', 'project', 1, 4],
  ['Farmland', 'visitor', 3, 0],
]) {
  const now = surface(320, 224);
  const next = paintAtelier(now, art.people, { world, form, bound: page * 2, target, page }, 4);
  for (const [size, zoom] of [
    ['phone', 1],
    ['laptop', 2],
    ['monitor', 4],
  ]) {
    save(world + '-' + size + '-before', [old], 1, zoom, offset(before));
    save(world + '-' + size + '-after', [now], 1, zoom, offset(next));
  }
  save(world + '-compare', [old, now], 2, 2, [...offset(before), ...offset(next, 326)]);
}
finish();
