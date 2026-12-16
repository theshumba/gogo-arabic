import { resolve } from 'node:path';
import { printPlates } from '../art/prints.mjs';
import { bounds } from '../../../src/revamp/art/files/desk.js';
import { plates, drawMarket } from '../../../src/revamp/art/files/market.js';
const dir = resolve(process.argv[2] || '/tmp/gogo-world/market');
printPlates(dir, Object.keys(plates), bounds, drawMarket, 'The people at the counter');
console.log(Object.keys(plates).join(' '));
