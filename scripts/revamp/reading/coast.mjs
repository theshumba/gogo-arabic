import { resolve } from 'node:path';
import { printPlates } from '../art/prints.mjs';
import { bounds } from '../../../src/revamp/art/files/desk.js';
import { plates, drawCoast } from '../../../src/revamp/art/files/coast.js';
const dir = resolve(process.argv[2] || '/tmp/gogo-world/coast');
printPlates(dir, Object.keys(plates), bounds, drawCoast, 'Coastal Port');
console.log(Object.keys(plates).join(' '));
