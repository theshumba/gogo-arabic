import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ids } from '../../../src/revamp/hands/archive.js';
import { lessons } from '../../../src/revamp/hands/lessons.js';
import { solutions, spots } from '../../../src/revamp/hands/writing.js';
import { checkHarakat, checkMechanical, checkVerses, readQuran } from '../check-arabic.mjs';
const src = process.argv[2];
assert(src, 'Pass the private 11-List-1-story.tsv path');
const rows = readFileSync(src, 'utf8')
  .split(/\r?\n/u)
  .filter((s) => s.startsWith('HAN-'))
  .map((s) => s.split('\t'));
assert.deepEqual(
  rows.map(([id]) => id),
  ids
);
assert.deepEqual(
  lessons.map((l) => l.id),
  ids
);
import { questions } from '../../../src/revamp/hands/questions.js';
assert.equal(new Set(questions.map((row) => row[0])).size, 36);
const texts = new Map();
let slots = 0,
  hits = 0,
  notes = 0;
const found = new Set(),
  lines = new Set();
for (const l of lessons) {
  const { id } = l;
  for (const w of l.racks.flat()) {
    slots++;
    found.add(w.ar);
  }
  for (const i of [0, 1]) hits += solutions(l, i).length;
  for (const w of [...l.racks.flat(), ...l.copy, ...l.mail, l.listen]) texts.set(w.ar, id);
  for (const text of [l.listen.line, l.answer, questions[l.number - 1][0]]) texts.set(text, id);
  lines.add(l.listen.line);
  for (const w of [...l.copy, l.listen, l.send]) if (spots(l, w.ar).length) notes++;
}
const draft = Array.from(texts, ([text, id]) => ({ id, text }));
assert.deepEqual(checkMechanical(draft), []);
for (const [field, findings] of Object.entries(checkHarakat(draft)))
  assert.deepEqual(findings, [], field);
const soft = checkVerses(draft, readQuran());
if (soft.unreferenced.length) console.log('Review individually', soft.unreferenced);
console.log({
  lessons: ids.length,
  slots,
  words: found.size,
  hits,
  writes: 4 * ids.length,
  targetPresent: notes,
  dictations: lines.size,
  sentenceCues: lessons.filter((l) => l.listen.ar !== l.listen.line).length,
  draftRows: draft.length,
  soft: soft.unreferenced.length,
});
