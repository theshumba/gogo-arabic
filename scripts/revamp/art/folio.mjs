import { resolve } from 'node:path';
import { printPlates } from './prints.mjs';
import { size, places } from '../../../src/revamp/art/folio/paper.js';
import { drawFolio } from '../../../src/revamp/art/folio/views.js';
const dir = resolve(process.argv[2] || '/tmp/gogo-world/folio');
printPlates(dir, process.argv.length > 3 ? process.argv.slice(3) : places, size, drawFolio);
