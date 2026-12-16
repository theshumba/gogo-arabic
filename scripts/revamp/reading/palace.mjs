import { resolve } from 'node:path';
import { printPlates } from '../art/prints.mjs';
import { bounds } from '../../../src/revamp/art/files/desk.js';
import { plates, drawPalace } from '../../../src/revamp/art/files/palace.js';
const dir = resolve(process.argv[2] || '/tmp/gogo-world/palace');
printPlates(
  dir,
  Object.keys(plates),
  bounds,
  drawPalace,
  'At the Palace, twenty letters and their clues'
);
console.log(Object.keys(plates).join(' '));
