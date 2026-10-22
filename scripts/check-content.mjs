import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateCatalogue } from '../src/content/schema.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const folder = path.join(root, 'src/content');
const worlds = [];
for (const entry of await fs.readdir(folder, { withFileTypes: true })) {
  if (entry.isDirectory() && existsSync(path.join(folder, entry.name, 'world.json'))) {
    worlds.push(JSON.parse(await fs.readFile(path.join(folder, entry.name, 'world.json'), 'utf8')));
  }
}
worlds.sort((a, b) => a.order - b.order);
const errors = validateCatalogue(worlds, { fileExists: name => existsSync(path.join(root, name)) });
const counts = {};
for (const error of errors) counts[error.code] = (counts[error.code] || 0) + 1;
for (const error of process.argv.includes('--all') ? errors : errors.slice(0, 20)) {
  console.error(`${error.code}: ${error.location}: ${error.message}`);
}
console.log(`${worlds.length} worlds, ${worlds.reduce((n, w) => n + w.places.length, 0)} places. ${errors.length} content errors.`);
if (errors.length) console.log(counts);
if (errors.length > 20 && !process.argv.includes('--all')) console.log('Use npm run content:check -- --all to list every error.');
process.exitCode = errors.length ? 1 : 0;
