// Language coverage, using only the published text modules. Never open
// a player profile or infer active reading time from this audit.
import assert from 'node:assert/strict';
import { countDrafts } from '../roadbook/pages.mjs';
import { folded, trayOf, beads } from '../../../src/revamp/study/slips/paper.js';
import { gloss } from '../../../src/revamp/study/slips/words.js';
import { resolve } from 'node:path';
const groups = new Map();
const checked = new Map();
const details = new Map();
const source = resolve(process.argv[2] || '.');
await countDrafts(source, (where, text, model) => {
  if (model) return;
  if (!groups.has(where))
    groups.set(where, { passages: 0, parts: 0, words: 0, senses: 0, memory: 0 });
  const record = groups.get(where);
  record.passages++;
  const groupsHere = folded(text);
  assert(groupsHere.length, where + ' has no readable text');
  assert.equal(groupsHere.flat().join(' '), text.trim().replace(/\s+/gu, ' '));
  for (const phrase of groupsHere) {
    record.parts++;
    const tray = trayOf(phrase);
    if (tray) {
      assert.deepEqual([...tray.slots].sort(), [...tray.tray].sort());
      assert.notDeepEqual(tray.slots, tray.tray);
      record.memory++;
    }
    for (const word of phrase) {
      if (!checked.has(word)) checked.set(word, [beads(word), gloss(word)]);
      const [letters, sense] = checked.get(word);
      for (const letter of letters) assert.ok(letter.name, word);
      if (!letters.length) continue;
      record.words++;
      if (sense) record.senses++;
      else details.set(word, (details.get(word) || 0) + 1);
    }
  }
});
console.table(Object.fromEntries(groups));
if (process.argv.includes('--missing'))
  console.log(
    [...details]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 90)
      .map((row) => row[0])
      .join(' ')
  );
