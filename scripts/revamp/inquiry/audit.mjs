// Totals describe the draft texts in the school. No word count becomes time.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lessons } from '../../../src/revamp/inquiry/catalogue.js';
import { limits } from '../../../src/revamp/inquiry/progress.js';
import { canonical } from '../../../src/revamp/study/text.js';
import { checkHarakat, checkMechanical } from '../check-arabic.mjs';
const index =
  process.argv[2] &&
  new Map(
    readFileSync(process.argv[2], 'utf8')
      .trim()
      .split(/\r?\n/)
      .slice(1)
      .map((x) => {
        const [id, , name] = x.split('\t');
        return [id, name];
      })
  );
const audio = JSON.parse(readFileSync('src/data/opening/elevenV4Audio.json', 'utf8'));
const registered = new Set(
  Object.values(audio.clips)
    .filter(
      (x) =>
        x.language === 'ar' &&
        ['Arabic narrator', 'Arabic teacher'].includes(x.speaker) &&
        !x.file.includes('0301d305338420231d8a7b55')
    )
    .map((x) => x.text)
);
const lines = [],
  reading = new Set(),
  writing = new Set(),
  spoken = new Set();
let short = 0,
  slips = 0;
const words = (arr) => [...arr].reduce((n, line) => n + canonical(line).split(' ').length, 0);
for (const l of lessons) {
  if (index) assert.equal(index.get(l.id), l.title, l.id);
  assert.equal(l.tasks.length, limits[l.id], l.id);
  assert.equal(new Set(l.options).size, 3, l.id);
  assert.equal(new Set(l.bins).size, l.bins.length, l.id);
  assert.equal(new Set(l.note.slice(3, 6)).size, 3, l.id);
  assert(
    l.ink.every((row) => row.length >= 3 && row.every((x) => x.trim())),
    l.id
  );
  const read = l.example
    .concat(l.sort)
    .map((r) => r[1])
    .concat(l.note[0]);
  const replies = l.ink.map((r) => r[1]);
  if (words(read) < 120 || words(replies) < 42) {
    console.log(l.id, 'read', words(read), 'write', words(replies));
    short++;
  }
  read.forEach((t) => reading.add(canonical(t)));
  replies.forEach((t) => writing.add(canonical(t)));
  for (const [n, ar, en] of [...l.sort, ...l.example]) {
    assert(l.bins[n] && ar && en, l.id);
  }
  slips += l.sort.length;
  l.sort.forEach(([, ar]) => {
    if (registered.has(ar)) spoken.add(ar);
  });
  for (const text of read.concat(l.ink.flatMap((r) => r.slice(1)))) lines.push({ text, id: l.id });
}
const faults = checkHarakat(lines);
const issues = Object.entries(faults).flatMap(([k, v]) =>
  v.map((r) => [k, r.id, r.word, r.faults])
);
for (const r of checkMechanical(lines)) issues.push([r.id, r.text, r.faults]);
for (const line of new Set(issues.map((a) => a.join(' ')))) console.log(line);
console.log({
  patterns: lessons.length,
  slips,
  matchedLines: spoken.size,
  distinctReadLines: reading.size,
  readWords: words(reading),
  distinctResponses: writing.size,
  writtenWords: words(writing),
  short,
  issues: issues.length,
});
if (issues.length || short) process.exitCode = 1;
