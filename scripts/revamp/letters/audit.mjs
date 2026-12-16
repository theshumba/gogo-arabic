// Offline content audit. Counts authored branches once, separately from
// the short inbox. Never include the headings or grammar notes as passages.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { writers } from '../../../src/revamp/letters/threads.js';

let total = 0,
  turns = 0,
  read = 0,
  replies = 0,
  notes = 0,
  words = 0,
  long = 0;
const terms = new Set(),
  lines = new Map();
for (const w of writers.filter((w) => w.stories.length)) {
  const text = readFileSync(
    new URL('../../../src/revamp/letters/mail/' + w.code + '.js', import.meta.url),
    'utf8'
  );
  const raw = text
    .slice(text.indexOf('`') + 1, text.lastIndexOf('`'))
    .trim()
    .split(/\n\s*\n/u);
  let length = 0,
    count = 0;
  const seen = (s) => {
    const repeat = lines.get(s.ar) || 0;
    lines.set(s.ar, repeat + 1);
    const seq = s.ar.split(/\s+/u);
    if (seq.some((k) => !/[\u064b-\u0652]/u.test(k)))
      throw Error(
        'Review vowel marks in ' +
          w.name +
          ' ' +
          seq.filter((k) => !/[\u064b-\u0652]/u.test(k)).join(' ')
      );
    for (const k of seq) terms.add(k.replace(/\p{P}/gu, ''));
    return seq.length;
  };
  for (const [i, s] of w.stories.entries()) {
    const rows = raw[i].split('\n');
    assert.deepEqual(
      rows.slice(0, 6).map((r) => r.split('|').length),
      [4, 6, 6, 6, 6, 4],
      s.id
    );
    assert.deepEqual(
      rows.slice(1, 5).map((r) => r.split('~').length),
      [1, 3, 3, 3],
      s.id
    );
    assert(
      rows.slice(6).every((r) => r.startsWith('+') && r.split('|').length === 2),
      s.id
    );
    const incoming = s.turns.flatMap((t) => t.lines).concat(s.ending);
    const options = s.turns.flatMap((t) => t.options);
    total++;
    turns += s.turns.length;
    read += incoming.length;
    replies += options.length;
    for (const l of [...incoming, ...options]) length += seen(l);
    for (const extra of s.bonus) {
      const n = seen(extra);
      count++;
      long += n;
      length += n;
    }
  }
  words += length;
  notes += count;
  console.log(
    w.name,
    w.stories.length,
    'stories',
    count,
    'enclosures',
    length,
    'written Arabic words'
  );
}
console.log({
  total,
  turns,
  incomingAndEndings: read,
  replyChoices: replies,
  notes,
  words,
  enclosureWords: long,
  distinctVocalisedWords: terms.size,
});
if (process.argv.includes('--repeated')) console.log([...lines.entries()].filter(([, n]) => n > 1));
