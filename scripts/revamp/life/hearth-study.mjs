import { pixels, sheet } from './pixels.mjs';
import { recipes } from '../../../src/revamp/life/catalog.js';
import { drawTable } from '../../../src/revamp/life/mealPixels.js';
import { drawStove } from '../../../src/revamp/life/hearthArt.js';
import { stationFor, nextKnobs, replayKnobs } from '../../../src/revamp/life/hearth.js';

const path = process.argv[2];
if (!path) throw Error('Pass a proof .png path');
const rows = ['Bread', 'Pie', 'Tea', 'Coffee', 'Juice', 'Cooler'].map(
  (method) =>
    recipes.find((r) => r.method === method && r.source === 'House') ||
    recipes.find((r) => r.method === method)
);
const images = [];
for (const recipe of rows) {
  const p = pixels(128, 86);
  drawTable(p, recipe, 2);
  images.push(p);
  const station = stationFor(recipe),
    moves = nextKnobs(station);
  for (const n of [Math.ceil(moves.length / 2), moves.length]) {
    const proof = pixels(128, 86);
    drawStove(proof, recipe, replayKnobs(station, moves.slice(0, n)));
    if (proof.clips) throw Error('Clipping at ' + recipe.name);
    images.push(proof);
  }
}
sheet(path, images, 3, 2);
console.log(rows.map((r) => r.name));
