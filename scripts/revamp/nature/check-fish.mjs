// Supply the locally saved FDA Seafood List CSV. Reads only common names,
// binomials and the vertebrate marker, never a commercial label or category.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { SPECIES } from '../../../src/revamp/nature/catalogue.js';
const file = process.argv[2];
if (!file) throw Error('Pass the local Seafood List CSV file as an argument.');
const source = readFileSync(file);
function parse(line) {
  const row = [];
  let column = '',
    quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      if (quoted && line[i + 1] === '"') {
        column += '"';
        i++;
      } else quoted = !quoted;
    } else if (c === ',' && !quoted) {
      row.push(column.trim());
      column = '';
    } else column += c;
  }
  row.push(column.trim());
  return row;
}
const lines = source.toString('latin1').split(/\r?\n/);
const i = lines.findIndex((l) => l.includes('Scientific Name') && l.includes('Common Name'));
assert(i >= 0, 'Missing name columns');
const header = parse(lines[i]),
  keyA = header.indexOf('Scientific Name'),
  keyB = header.indexOf('Common Name');
const records = new Set(
  lines
    .slice(i + 1)
    .map(parse)
    .filter((r) => r[header.indexOf('Type')] === 'V')
    .map((r) => r[keyA] + '|' + r[keyB])
);
const names = new Set(),
  ids = new Set();
for (const [name, id] of SPECIES) {
  assert.match(id, /^[A-Z][a-z]+ [a-z]+$/);
  assert(records.has(id + '|' + name), id + ' has no matching vertebrate record for ' + name);
  assert(!names.has(name) && !ids.has(id), 'Repeated record ' + name);
  names.add(name);
  ids.add(id);
}
assert(ids.size >= 300);
console.log(ids.size + ' distinct scientific names and common names match the local Seafood List.');
console.log('Local CSV SHA-256', createHash('sha256').update(source).digest('hex'));
