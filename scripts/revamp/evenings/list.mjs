// Compare authored manuscripts with the supplied planning data without mixing
// an estimate of listening time into a count of original written passages.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { books } from '../../../src/revamp/evenings/catalogue.js';
import {
  WELL,
  CARAVAN,
  SLATE,
  DOORS,
  HOURS,
  DOORSTEP,
  DAY,
  VILLAGE,
  READERS,
  GATE,
  RECEIPTS,
  COUNTER,
  PLEDGE,
  KILN,
  INN,
  BARTER,
  RIVER,
  STABLE,
  HARVEST,
  MILL,
  FLOWERS,
  FENCE,
  CROSSING,
  NAMES,
  SADDLE,
  COUSIN,
  DRIFTS,
  EMBERS,
  MIST,
  WINTERS,
  GUIDE,
  APPRENTICE,
  PROMISE,
  SOUP,
  HELM,
  SHORE,
  DIVER,
  VOYAGES,
  WITNESS,
  ISLAND,
  MURAL,
  DEPUTY,
  ARBOUR,
  COURTESY,
  TONGUES,
  RESERVED,
  LETTERS,
  CARTS,
} from '../../../src/revamp/evenings/serialLog.js';
import { serials } from '../../../src/revamp/evenings/tales/serials.js';
import { pilot } from '../../../src/revamp/evenings/tales/well/index.js';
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

const plannedSerials = entries.filter((row) => row[0].startsWith('SER-')).length;
const published = [...books.map((b) => b.id), ...Object.keys(serials)];
assert.deepEqual(published.sort(), [...list.keys()].sort(), 'List 3 membership');
const length = (rows) => rows.reduce((n, row) => n + row.ar.trim().split(/\s+/u).length, 0);
const titles = {
  [DAY]: 'The missing day',
  [VILLAGE]: 'A dictionary of my village',
  [READERS]: 'The book that its readers wrote',
  [GATE]: 'The argument with the camels in it',
  [RECEIPTS]: 'The honest thief',
  [COUNTER]: 'Forty days a shopkeeper',
  [PLEDGE]: 'The weight of a word',
  [KILN]: "The potter's three daughters",
  [INN]: 'The inn at the crossroads',
  [BARTER]: 'The night market',
  [RIVER]: 'The year the river moved',
  [STABLE]: 'The donkey who inherited a farm',
  [HARVEST]: 'Seven bad harvests',
  [MILL]: "The miller's silence",
  [FLOWERS]: 'The girl who talked to bees',
  [FENCE]: 'The fence',
  [CROSSING]: 'The long way to the sea',
  [NAMES]: 'The guest with no name',
  [SADDLE]: 'The blue camel',
  [COUSIN]: "Yusra's cousin and the wolf",
  [DRIFTS]: 'The map in the sand',
  [EMBERS]: 'The fire that was never put out',
  [MIST]: 'The village above the cloud',
  [WINTERS]: 'Three winters',
  [GUIDE]: 'The last guide',
  [APPRENTICE]: 'The apprentice who listened',
  [PROMISE]: 'The bridge that was promised',
  [SOUP]: 'The soup house',
  [HELM]: 'The ship with no captain',
  [SHORE]: 'Letters from the far shore',
  [DIVER]: "The diver's notebook",
  [VOYAGES]: 'The eleven voyages of Zaki',
  [WITNESS]: 'Who moved the lamp?',
  [ISLAND]: 'The island of lost property',
  [MURAL]: 'The door that was drawn on a wall',
  [DEPUTY]: 'Mistaken for somebody important',
  [ARBOUR]: 'The garden with a plan',
  [COURTESY]: 'Two old friends and a chair',
  [TONGUES]: 'The interpreter',
  [RESERVED]: 'The empty chair',
  [LETTERS]: "The astronomer's neighbour",
  [CARTS]: 'The library that moved house',
  [DOORSTEP]: 'Dates on the doorstep',
  [HOURS]: 'The man who was always on time',
  [SLATE]: 'The boy who sold questions',
  [DOORS]: "The seven doors of Husna's aunt",
  [WELL]: 'The well with two owners',
  [CARAVAN]: 'The caravan that went home',
};
console.log(
  Object.keys(serials).length + ' of ' + plannedSerials + ' planned serials in short form.'
);
for (const [id, nights] of Object.entries(serials)) {
  const source = list.get(id);
  assert.equal(source.title, titles[id]);
  assert.equal(source.region, regions[id.split('-')[1]].name);
  assert.equal(
    source.kind,
    [DOORSTEP, GATE, BARTER, FENCE, EMBERS, SOUP, ISLAND, RESERVED].includes(id) ? 'find' : 'comes'
  );
  assert.equal(source.units, nights.length);
  const lengths = nights.map((b) => length(b.pages));
  assert.deepEqual(
    nights.filter((b) => b.recap).map((b) => length(b.recap)),
    [70, 70, 70, 70]
  );
  assert(nights.every((b) => b.questions.length === 9));
  console.log(
    source.title +
      ' has ' +
      nights.length +
      ' nights of ' +
      Math.min(...lengths) +
      ' to ' +
      Math.max(...lengths) +
      ' words, nine replies per night and four 70-word summaries.'
  );
}
const allNights = Object.values(serials).flat();
const bodyIds = new Set(
  allNights.map((night) =>
    night.pages
      .map((page) => page.ar)
      .join(' ')
      .normalize('NFC')
      .replace(/[\p{M}\p{P}\sـ]/gu, '')
  )
);
assert.equal(bodyIds.size, allNights.length, 'Two nights have the same unvowelled story.');
console.log(
  allNights.length +
    ' serial nights, ' +
    allNights.reduce((n, b) => n + length(b.pages), 0) +
    ' Arabic words in their short readings, ' +
    allNights.filter((b) => b.recap).length +
    ' recaps counted separately.'
);
assert.equal(length(pilot.paragraphs), 1200);
console.log(
  'The first night of the well story also has an extended reading of ' +
    length(pilot.paragraphs) +
    ' Arabic words. No judgement of language accuracy or listening time.'
);
