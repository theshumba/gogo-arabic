import { drawPiece } from '../../../src/revamp/life/fittings.js';
import { pieceName, designByShape } from '../../../src/revamp/life/furnishings.js';
import { drawSuite } from '../../../src/revamp/life/suiteArt.js';
import { suiteAt, suiteId } from '../../../src/revamp/life/suites.js';
import { sheet, pixels } from './pixels.mjs';

const output = process.argv.slice(2).find((a) => !a.startsWith('--'));
if (!output) throw Error('Choose an output PNG path for the comparison.');
const samples = [];
for (const [family, classic] of ['Bed', 'Couch', 'Dining table', 'Desk'].entries()) {
  const old = pixels();
  drawPiece(old, { item: pieceName(designByShape[classic].s, 0, 9) });
  samples.push(old);
  for (const [m, l, r] of [
    [0, 0, 0],
    [2, 2, 3],
    [3, 4, 1],
    [6, 6, 4],
    [7, 3, 7],
  ]) {
    const g = pixels();
    drawSuite(g, suiteAt(suiteId(family, m, l, r)), 0, 9);
    samples.push(g);
  }
}
sheet(output, samples, 6, 4);
