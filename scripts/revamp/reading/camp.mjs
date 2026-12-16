import { resolve } from 'node:path';
import { printPlates } from '../art/prints.mjs';
import { bounds } from '../../../src/revamp/art/files/desk.js';
import { plates, drawCamp } from '../../../src/revamp/art/files/camp.js';
const dir = resolve(process.argv[2] || '/tmp/gogo-world/camp');
printPlates(dir, Object.keys(plates), bounds, drawCamp, 'Beyond the tent door');
console.log(Object.keys(plates).join(' '));
