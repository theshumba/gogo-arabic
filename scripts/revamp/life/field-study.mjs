import { sheet, pixels } from './pixels.mjs';
import { landscape } from '../../../src/revamp/life/landscape.js';
import { newGrounds } from '../../../src/revamp/life/gardens.js';
import { tools } from '../../../src/revamp/life/pixels.js';
import { details, coverage } from '../../../src/revamp/life/farmArt.js';
const output = process.argv[2];
if (!output) throw Error('Provide a temporary PNG path.');
const farm = { ...newGrounds(), day: 1 };
const samples = [];
for (let v = 0; v < 3; v++) {
  for (const [i, [cell, state, view]] of [
    [{ item: 'Irrigation', axis: 'row' }, { row: true }, 'Water'],
    [{ item: 'Irrigation', axis: 'column' }, { column: true }, 'Water'],
    [{ item: 'Hive', output: 3 }, { nectar: 'Rose' }, 'Bees'],
    [{ item: 'Greenhouse' }, {}, 'Glass'],
    [{ item: 'Orchard', tree: 'Apple', trellis: true, output: 2 }, { column: true }, 'Bees'],
    [
      { crop: 'Tomato', age: 3, soil: 2, mulch: true, bonus: true },
      { row: true, protectedBed: true },
      'Glass',
    ],
  ].entries()) {
    const g = pixels(),
      t = tools(g);
    landscape(g, farm, 'Garden', {}, false, { classic: true })(cell, i, 48, 52);
    if (v) details(t, cell, state);
    if (v === 2) coverage(t, cell, view, { covered: true });
    samples.push(g);
  }
}
sheet(output, samples, 6, 4);
