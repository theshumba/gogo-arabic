// Compare authored manuscripts with the supplied planning data without mixing
// an estimate of listening time into a count of original written passages.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { books } from '../../../src/revamp/evenings/catalogue.js';
import { WELL } from '../../../src/revamp/evenings/serialLog.js';
import { well, pilot } from '../../../src/revamp/evenings/tales/well/index.js';
import { regions } from '../../../src/revamp/evenings/play.js';
import { eveningPlaces } from '../../../src/revamp/story/rooftops.js';
if (!process.argv[2]) throw Error('Pass the local 11-List-3-evenings.tsv file.');
const entries = readFileSync(process.argv[2], 'utf8')
  .trim()
  .split(/\r?\n/u)
  .slice(1)
  .map((line) => line.split('\t'));
const list = new Map(
  entries.map(([id, region, title, , units, kind]) => [
    id,
    { region, title, units: Number(units), kind },
  ])
);
assert.equal(list.size, entries.length, 'A source id occurs twice');
assert.equal(new Set(books.map((b) => b.id)).size, books.length, 'A story id occurs twice');
for (const { id, title, world } of books) {
  const expected = list.get(id);
  assert(expected, 'Missing id in the source list: ' + id);
  assert.equal(expected.title, title, id + ' title');
  assert.equal(expected.region, regions[world].name, id + ' region');
  assert.equal(expected.kind, eveningPlaces[id] ? 'find' : 'comes', id + ' invitation');
  assert.equal(expected.units, 1, id + ' single evening');
}
for (const [world, { name }] of Object.entries(regions)) {
  const stories = books.filter((b) => b.world === world);
  const lengths = stories.map((b) =>
    b.pages.reduce((sum, page) => sum + page.ar.trim().split(/\s+/u).length, 0)
  );
  const finds = stories.filter((b) => eveningPlaces[b.id]).length;
  console.log(
    name,
    stories.length + ' drafts,',
    finds + ' street finds,',
    Math.min(...lengths) + ' to ' + Math.max(...lengths) + ' Arabic words in the main reading.'
  );
}
const planned = entries.filter((row) => row[0].startsWith('EVE-')).length;
console.log(books.length + ' of ' + planned + ' single-evening drafts present.');

const serials = entries.filter((row) => row[0].startsWith('SER-'));
const length = (rows) => rows.reduce((n, row) => n + row.ar.trim().split(/\s+/u).length, 0);
const source = list.get(WELL);
assert.equal(source.title, 'The well with two owners');
assert.equal(source.region, 'Oasis');
assert.equal(source.kind, 'comes');
assert.equal(source.units, well.length);
const lengths = well.map((b) => length(b.pages));
const summaries = well.filter((b) => b.recap).map((b) => length(b.recap));
assert.deepEqual(summaries, [70, 70, 70, 70]);
assert(well.every((b) => b.questions.length === 9));
assert.equal(length(pilot.paragraphs), 1200);
console.log(
  '1 of ' +
    serials.length +
    ' planned serials in short form. ' +
    source.title +
    ' has ' +
    well.length +
    ' nights of ' +
    Math.min(...lengths) +
    ' to ' +
    Math.max(...lengths) +
    ' words, nine replies per night and four 70-word summaries.'
);
console.log(
  'Night 1 also has an extended reading of ' +
    length(pilot.paragraphs) +
    ' Arabic words. No judgement of language accuracy or listening time.'
);
