import { resolve } from 'node:path';
import { printPlates } from '../art/prints.mjs';
import { bounds } from '../../../src/revamp/art/files/desk.js';
import { plates, drawMountain } from '../../../src/revamp/art/files/mountain.js';
const dir = resolve(process.argv[2] || '/tmp/gogo-world/mountain');
printPlates(dir, Object.keys(plates), bounds, drawMountain, 'Mountain Village');
console.log(Object.keys(plates).join(' '));
