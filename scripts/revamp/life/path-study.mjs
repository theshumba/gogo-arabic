import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { surface, art } from './blockArt.mjs';
import { save, place, finish } from './estateProof.mjs';
import { newFarm } from '../../../src/revamp/life/farm.js';
import { workingField } from '../../../src/revamp/life/workingField.js';
import assert from 'node:assert/strict';
import { checkHarakat, checkMechanical } from '../check-arabic.mjs';
import { request, bedName, sample, locationWords } from '../../../src/revamp/life/fieldPaths.js';
import { pathArt, leafStudy } from '../../../src/revamp/life/pathArt.js';
if (!process.env.GOGO_ESTATE_PROOF) throw Error('Choose a proof folder.');
const { PNG } = createRequire(import.meta.url)(
  '../../../node_modules/playwright-core/lib/utilsBundle.js'
);
art.crops = PNG.sync.read(
  readFileSync(new URL('../../../public/assets/kenmi/base/crops/crops.png', import.meta.url))
);
for (const [area, kind, day] of [
  ['Garden', 'water', 1],
  ['Orchards', 'water', 10],
  ['Garden', 'bloom', 1],
  ['Apiary', 'bloom', 2],
  ['Pasture', 'patrol', 3],
  ['Garden', 'patrol', 5],
]) {
  const f = { ...newFarm(), day },
    p = request(f, area, kind);
  for (const mode of ['before', 'clue', 'after']) {
    const scene = surface(240, 208),
      things = [];
    for (let i = 0; i < 20; i++) {
      const x = (i % 5) * 48,
        y = Math.floor(i / 5) * 52,
        cell = f[area][i];
      const tile = surface(48, 52);
      workingField(tile, f, area, art, true)(cell, i, 48, 52);
      for (let k = 0; k < 52; k++) {
        const start = k * 48 * 4;
        scene.sheet.set(tile.sheet.subarray(start, start + 48 * 4), 4 * ((y + k) * 240 + x));
      }
      if (cell) things.push(place(bedName(cell), 'plot', x + 3, y + 4, 42, 40));
    }
    if (mode !== 'before') {
      const line = mode === 'clue' ? [p.start] : p.path;
      pathArt(scene, f, p, line, mode === 'clue' ? (p.via ?? p.end) : null, 5);
      for (const i of line)
        things.push(place(kind, 'verge', (i % 5) * 48 + 18, Math.floor(i / 5) * 52 + 38, 12, 10));
    }
    save([area, kind, mode].join('-'), [scene], 1, 3, things);
  }
}
const leaves = [0, 1, 2].map((n) => {
  const g = surface(76, 50);
  leafStudy(g, n);
  return g;
});
save(
  'leaves',
  leaves,
  3,
  4,
  [0, 1, 2].map((n) => place('Specimen ' + n, 'leaf', n * 76 + 9, 6, 53, 36))
);
finish();
const lines = new Set();
for (let i = 0; i < 20; i++) {
  for (const kind of ['bloom', 'water', 'patrol']) {
    const p = { day: 1, start: 1, end: i, via: (i + 1) % 20, kind };
    for (const [ar] of locationWords(p)) lines.add(ar);
    if (kind === 'patrol') lines.add(sample(p).ar);
  }
}
assert.equal(lines.size, 83);
const text = Array.from(lines, (v, k) => ({ id: 'farm-' + k, text: v }));
const issues = [...Object.values(checkHarakat(text)).flat(), ...checkMechanical(text)];
assert.deepEqual(issues, []);
console.log('83 finished route and leaf clues.');
