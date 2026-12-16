import { sheet, pixels } from './pixels.mjs';
import {
  suiteOffset,
  suiteCount,
  suiteAt,
  suiteIndex,
  roomsOfWork,
  wings,
  suiteId,
} from '../../../src/revamp/life/suites.js';
import { drawPiece } from '../../../src/revamp/life/fittings.js';
import { designs, pieceName, patterns, finishes } from '../../../src/revamp/life/furnishings.js';
import { drawSuite } from '../../../src/revamp/life/suiteArt.js';
import { strict as assert } from 'node:assert';

const ink = new Map(),
  masks = new Set(),
  front = [],
  duplicates = [],
  clips = [];
const singles = [],
  singleMasks = new Set();
for (const design of designs) {
  for (const turn of design.rotates && process.argv.includes('--turns') ? [0, 1, 2, 3] : [0]) {
    const g = pixels();
    drawPiece(g, { item: pieceName(design.s, 0, 9), turn });
    if (g.clips) clips.push([design.shape, turn, g.clips]);
    if (turn === 0) {
      singles.push(g);
      singleMasks.add(g.fingerprint('outline'));
    }
  }
}
const draw = (spec, turn = 0) => {
  const g = pixels();
  drawSuite(g, spec, 0, 9, { turn });
  if (g.clips && clips.length < 12) clips.push([spec.shape, turn, g.clips]);
  return g;
};
for (let n = 0; n < suiteCount; n++) {
  const s = n + suiteOffset,
    design = suiteAt(s);
  assert.equal(suiteIndex(design.shape), s);
  const g = draw(design);
  if (process.argv.includes('--turns')) for (const turn of [1, 2, 3]) draw(design, turn);
  const key = g.fingerprint();
  if (ink.has(key) && duplicates.length < 10) duplicates.push([design.shape, ink.get(key)]);
  ink.set(key, design.shape);
  masks.add(g.fingerprint('outline'));
}
for (const f of roomsOfWork)
  for (const main of f.main) {
    const design = suiteAt(suiteId(f.id, main.id, main.id, (main.id * 5 + f.id) % 8));
    front.push(draw(design));
    for (const turn of [1, 2, 3]) draw(design, turn);
  }
const output = process.argv.slice(2).find((a) => !a.startsWith('--'));
if (output) {
  if (process.argv.includes('--singles')) sheet(output, singles, 12, 2);
  else sheet(output, front, 8, 3);
}
console.log({
  standalone: designs.length,
  standaloneMasks: singleMasks.size,
  centres: roomsOfWork.reduce((n, f) => n + f.main.length, 0),
  fittings: Object.values(wings).flat().length,
  finishOptions: finishes.length,
  inlayOptions: patterns.length,
  suites: suiteCount,
  atFixedFinish: ink.size,
  opaqueMasks: masks.size,
  duplicates,
  clips,
});
assert.equal(singleMasks.size, designs.length);
assert.equal(new Set([...singleMasks, ...masks]).size, designs.length + suiteCount);
assert.equal(ink.size, suiteCount);
assert.equal(masks.size, suiteCount);
assert.equal(clips.length, 0);
