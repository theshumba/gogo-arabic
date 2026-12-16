import { resolve } from 'node:path';
import { printPlates } from '../art/prints.mjs';
import { bounds } from '../../../src/revamp/art/files/desk.js';
import { plates, drawFarm } from '../../../src/revamp/art/files/farm.js';
const dir = resolve(process.argv[2] || '/tmp/gogo-world/farm');
printPlates(dir, Object.keys(plates), bounds, drawFarm, 'Over the hedge');
console.log(Object.keys(plates).join(' '));
