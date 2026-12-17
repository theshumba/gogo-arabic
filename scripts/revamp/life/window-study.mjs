import assert from 'node:assert/strict';
import { checkHarakat, checkMechanical } from '../check-arabic.mjs';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { pixels, sheet } from './pixels.mjs';
import { recipes } from '../../../src/revamp/life/catalog.js';
import { drawTable } from '../../../src/revamp/life/mealPixels.js';
import { drawWindow, kitchenSize } from '../../../src/revamp/life/windowArt.js';
import {
  makeService,
  readService,
  nextMove,
  instruction,
} from '../../../src/revamp/life/windowCook.js';

const folder = process.argv[2];
if (!folder) throw Error('Pass a study folder');
mkdirSync(folder, { recursive: true });
const textSet = new Set();
for (const recipe of recipes)
  for (const task of makeService(recipe).plan) {
    textSet.add(task.ar);
    textSet.add(instruction(task, task.start).ar);
    if (task.kind === 'place') textSet.add(instruction(task, 1).ar);
  }
const lines = Array.from(textSet).map((text, id) => ({ text, id }));
console.log(lines.length + ' cooking lines');
assert.deepEqual(Object.values(checkHarakat(lines)).flat(), []);
assert.deepEqual(checkMechanical(lines), []);
const seen = new Set(),
  finished = [];
for (const method of [
  'Soup',
  'Bread',
  'Pie',
  'Rice',
  'Tea',
  'Frozen',
  'Cooler',
  'Pasta',
  'Pancake',
  'Juice',
  'Chutney',
  'Salad',
  'Cake',
  'Roast',
  'Porridge',
  'Grill',
  'Roll',
]) {
  const recipe =
    recipes.find((r) => r.source === 'House' && r.method === method) ||
    recipes.find((r) => r.method === method);
  const board = makeService(recipe);
  if (method === 'Soup') {
    const p = pixels(128, 86);
    drawTable(p, recipe, 2);
    sheet(join(folder, 'previous.png'), [p], 1, 3);
  }
  const moves = [];
  for (;;) {
    const s = readService(board, moves);
    const p = pixels(...kitchenSize);
    drawWindow(p, board, s, 2);
    if (p.clips) throw Error('Outside frame ' + recipe.name + ' ' + s.step);
    if (s.done) {
      finished.push(p);
      break;
    }
    const kind = s.task.kind;
    if (!seen.has(kind) && (s.begin < moves.length || kind === 'slice')) {
      seen.add(kind);
      sheet(join(folder, kind + '.png'), [p], 1, 3);
    }
    moves.push(nextMove(s.task, s.value));
  }
}
sheet(join(folder, 'plates.png'), finished.slice(0, 12), 3, 2);
console.log(Array.from(seen).join(' '));
