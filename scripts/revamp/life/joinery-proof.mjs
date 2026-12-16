// Audit shape independently of colour, inlay and all saved states. A
// silhouette is a binary mask of occupied pixels excluding cast shadows.
import { strict as assert } from 'node:assert';
import { pixels } from './pixels.mjs';
import { drawOrder } from '../../../src/revamp/life/joineryArt.js';
import {
  joineryOffset,
  joineryCount,
  orderAt,
  orderIndex,
} from '../../../src/revamp/life/joinery.js';
import { designs, pieceName } from '../../../src/revamp/life/furnishings.js';
import { suiteOffset, suiteCount } from '../../../src/revamp/life/suites.js';
import { drawPiece } from '../../../src/revamp/life/fittings.js';
const thorough = process.argv.includes('--all');
const masks = new Map(),
  duplicates = [],
  clipped = [],
  titles = new Set(),
  stencils = [];
for (let i = 0; i < designs.length + (thorough ? suiteCount : 0); i++) {
  const unit = pixels(),
    s = i < designs.length ? i : i - designs.length + suiteOffset;
  drawPiece(unit, { item: pieceName(s, 0, 9) });
  masks.set(unit.fingerprint('outline'), 'Legacy ' + s);
}
const before = masks.size;
const popcount = (n) => {
  n -= (n >>> 1) & 0x55555555;
  n = (n & 0x33333333) + ((n >>> 2) & 0x33333333);
  return (((n + (n >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
};
for (let i = 0; i < joineryCount; i++) {
  const spec = orderAt(joineryOffset + i);
  assert.equal(orderIndex(spec.shape), spec.s);
  titles.add(spec.shape);
  for (const turn of thorough ? [0, 1, 2, 3] : [0]) {
    const unit = pixels();
    drawOrder(unit, spec, 0, 9, { turn });
    if (unit.clips) clipped.push([spec.shape, turn, unit.clips]);
    if (thorough) {
      const extra = pixels();
      drawOrder(extra, spec, 4, 2, {
        turn,
        open: true,
        locker: { Reed: 5 },
        decor: ['Teapot', 'Candle', 'Lantern'],
      });
      if (extra.clips) clipped.push([spec.shape, turn, extra.clips, 'open']);
    }
    if (turn) continue;
    const key = unit.fingerprint('outline');
    if (masks.has(key)) duplicates.push([masks.get(key), spec.shape]);
    masks.set(key, spec.shape);
    const mask = new Uint32Array(72);
    for (let j = 0; j < 2304; j++) if (unit.sheet[j * 4 + 3] === 255) mask[j >> 5] |= 1 << (j & 31);
    stencils.push(mask);
  }
}
const distances = [];
for (const i of stencils.keys()) {
  const a = stencils[i];
  let min = 10000,
    best;
  for (let j = thorough ? 0 : Math.floor(i / 144) * 144; j < i; j++) {
    const b = stencils[j];
    let n = 0;
    for (let k = 0; k < 72 && n < min; k++) n += popcount(a[k] ^ b[k]);
    if (n < min) {
      min = n;
      best = j;
    }
  }
  if (best != null) distances.push([min, i, best]);
}
distances.sort((a, b) => a[0] - b[0]);
const seen = new Set();
const closest = distances
  .filter(([, i, j]) => {
    const key = Math.floor(i / 12) + ',' + Math.floor(j / 12);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  })
  .slice(0, 8)
  .map(([n, i, j]) => [n, orderAt(joineryOffset + i).shape, orderAt(joineryOffset + j).shape]);
console.log({
  joineryCount,
  titles: titles.size,
  standalone: masks.size - before,
  existing: before,
  duplicates: duplicates.length,
  clips: clipped.length,
  low: distances[0][0],
  p10: distances[Math.floor(distances.length * 0.1)][0],
  median: distances[Math.floor(distances.length * 0.5)][0],
});
console.table(closest);
if (duplicates.length || clipped.length) console.log(duplicates.slice(0, 5), clipped.slice(0, 5));
assert.equal(clipped.length, 0);
assert.equal(titles.size, joineryCount);
assert.equal(masks.size - before, joineryCount);
