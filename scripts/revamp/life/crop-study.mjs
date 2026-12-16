import { sheet, pixels } from './pixels.mjs';
import { drawCrop } from './crop-sheet.mjs';
import { tools } from '../../../src/revamp/life/pixels.js';
import { seedBank } from '../../../src/revamp/life/catalog.js';
import { rowFor, extraCrop } from '../../../src/revamp/life/cropArt.js';
const output = process.argv[2];
if (!output) throw Error('Provide a temporary PNG path.');
const samples = [];
for (const values of [
  [
    ['Pumpkin', 4],
    ['Cucumber', 7],
    ['Green pepper', 9],
    ['Sweetcorn', 10],
    ['Potato', 14],
    ['Watermelon', 8],
  ],
  [
    ['Red grape', 17],
    ['Strawberry', 11],
    ['Fava bean', 7],
    ['Raspberry', 11],
    ['Mint', 5],
    ['Basmati rice', 0],
  ],
])
  for (const modern of [false, true])
    for (const [name, old] of values) {
      const seed = seedBank[name],
        g = pixels(),
        t = tools(g);
      t.box(2, 2, 44, 44, '#b96e42');
      for (let j = 0; j < 5; j++) t.r(4, 8 + j * 8, 40, 3, '#36192b3d');
      const row = modern ? rowFor(seed) : old;
      for (const y of [8, 26])
        for (const x of [7, 25])
          if (row != null) drawCrop(g, 80, row * 32, x, y);
          else extraCrop(t, seed, x + 8, y + 15, 5);
      samples.push(g);
    }
sheet(output, samples, 6, 4);
