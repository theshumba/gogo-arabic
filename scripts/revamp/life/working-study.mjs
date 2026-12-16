// Local native proof, one 16px person against a 48px bed. No browser.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { surface, art } from './blockArt.mjs';
import { save, place, finish } from './estateProof.mjs';
import { newFarm } from '../../../src/revamp/life/farm.js';
import { seedBank } from '../../../src/revamp/life/catalog.js';
import { workingField } from '../../../src/revamp/life/workingField.js';
import { landscape } from '../../../src/revamp/life/landscape.js';
if (!process.env.GOGO_ESTATE_PROOF) throw Error('Choose a proof folder.');
const { PNG } = createRequire(import.meta.url)(
  '../../../node_modules/playwright-core/lib/utilsBundle.js'
);
art.crops = PNG.sync.read(
  readFileSync(new URL('../../../public/assets/kenmi/base/crops/crops.png', import.meta.url))
);
function draw(f, area, old = false) {
  const g = surface(240, 208),
    things = [];
  for (let i = 0; i < 20; i++) {
    const x = (i % 5) * 48,
      y = Math.floor(i / 5) * 52,
      cell = f[area][i];
    const tile = surface(48, 52);
    const plot = old
      ? landscape(tile, f, area, art, true, { previous: true })
      : workingField(tile, f, area, art, true);
    plot(cell, i, 48, 52);
    for (let row = 0; row < 52; row++) {
      const start = row * 48 * 4;
      g.sheet.set(tile.sheet.subarray(start, start + 48 * 4), 4 * ((y + row) * 240 + x));
    }
    if (cell) things.push(place(cell.crop || cell.tree || cell.item, 'plot', x + 3, y + 4, 42, 40));
  }
  const person = area === 'Pasture' ? 7 : area === 'Garden' ? 12 : area === 'Orchards' ? 9 : 8;
  const x = (person % 5) * 48 + 16,
    y = Math.floor(person / 5) * 52 + 26;
  if (!f[area][person]) {
    g.drawImage(art.people, 0, 0, 16, 24, x, y, 16, 24);
    things.push(place('Gardener', 'person', x, y, 16, 24));
  }
  return { g, things };
}
const start = newFarm();
const ripe = { ...newFarm(), day: 12 };
for (const [j, b] of Object.entries(ripe.Orchards)) {
  if (b.item === 'Orchard') b.output = 1 + (+j % 5);
  if (b.crop) b.age = seedBank[b.crop].days;
}
ripe.Orchards[8].axis = 'column';
ripe.Orchards[1].trellis = true;
for (const [j, b] of Object.entries(ripe.Pasture)) {
  if (['Cow', 'Hen', 'Sheep'].includes(b.item))
    Object.assign(b, { output: 3, brushed: ripe.day, fed: true });
  if (b.item === 'Pasture grass' && +j === 6) b.rested = ripe.day;
}
for (const [j, b] of Object.entries(ripe.Apiary)) {
  if (b.item === 'Hive') b.output = 1 + (+j % 4);
  if (+j === 5) b.gathered = ripe.day;
}
const tests = [start, ripe];
for (const [n, f] of tests.entries()) {
  for (const area of ['Orchards', 'Apiary', 'Pasture', 'Garden']) {
    const id = (n ? 'summer-' : 'spring-') + area.toLowerCase();
    const { g, things } = draw(f, area),
      before = draw(f, area, true);
    const right = things.map((v) => ({ ...v, x: v.x + 15 }));
    save(id + '-compare', [before.g, g], 2, 3, [...before.things, ...right]);
    for (const size of ['phone', 'laptop', 'desktop']) {
      // The full board remains visible at every viewport size.
      save(id + '-' + size, [g], 1, 1, things);
      save(id + '-' + size + '-4x', [g], 1, 4, things);
    }
  }
}
const seasons = [1, 9, 17, 22].map((day) => draw({ ...start, day }, 'Orchards'));
save(
  'seasons',
  seasons.map((v) => v.g),
  2,
  2,
  seasons.flatMap((v, i) =>
    v.things.map((d) => ({ ...d, x: d.x + (i % 2) * 15, y: d.y + Math.floor(i / 2) * 13 }))
  )
);
const named = newFarm();
const labels = [
  'Tomato',
  'Yellow tomato',
  'Beefsteak tomato',
  'Cherry tomato',
  'San Marzano tomato',
  'Broccoli',
  'Purple cauliflower',
  'Cauliflower',
  'Kohlrabi',
  'Kale',
  'Black rice',
  'Mint',
  'Sage',
  'Red cabbage',
  'Purple basil',
  'Carrot',
  'Beetroot',
  'Red pepper',
  'White aubergine',
  'Garlic',
];
named.Garden = Object.fromEntries(
  labels.map((crop, i) => [i, { crop, age: seedBank[crop].days, soil: 1 + (i % 3), wet: true }])
);
const harvest = draw(named, 'Garden');
save('harvest', [harvest.g], 1, 4, harvest.things);
finish();
