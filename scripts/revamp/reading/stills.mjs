import { resolve } from 'node:path';
import { printPlates } from '../art/prints.mjs';
import { bounds } from '../../../src/revamp/art/files/desk.js';
import { plates, drawEvidence } from '../../../src/revamp/art/files/oasis.js';
const dir = resolve(process.argv[2] || '/tmp/gogo-world/evidence');
printPlates(
  dir,
  process.argv.length > 3 ? process.argv.slice(3) : Object.keys(plates),
  bounds,
  drawEvidence,
  'On the desk'
);
