import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { docket, readMatter } from '../../../src/revamp/inquiry/docket.js';
import { longLimits } from '../../../src/revamp/inquiry/progress.js';
import { canonical } from '../../../src/revamp/study/text.js';
import { checkHarakat, checkMechanical } from '../check-arabic.mjs';

const rows = process.argv[2]
  ? readFileSync(process.argv[2], 'utf8')
      .trim()
      .split(/\r?\n/)
      .map((s) => s.split('\t'))
  : [];
const wordCount = (ar) => canonical(ar).split(/\s+/).length;
const lines = [],
  readings = new Set(),
  replies = new Set(),
  faults = [];
const totals = { files: docket.length, sittings: 0, read: 0, questions: 0, written: 0, notes: 0 };
assert.deepEqual(docket.map((c) => c.id).sort(), Object.keys(longLimits).sort());
for (const { id, title, world } of docket) {
  const card = await readMatter(id);
  if (rows.length) {
    const row = rows.find((r) => r[0] === id);
    assert.equal(row[1], world, id);
    if (id !== 'HRG-05') assert.equal(row[2].replaceAll("'", '’'), title.replaceAll("'", '’'), id);
    assert.equal(+row[4], card.parts.length, id);
  }
  for (const part of card.parts) {
    let read = 0,
      write = 0;
    for (const s of part.sources) {
      for (const ar of [s.echo, ...s.pages.map((p) => p.ar)]) {
        lines.push({ text: ar, id });
        const key = canonical(ar);
        if (!readings.has(key)) {
          read += wordCount(ar);
          readings.add(key);
        } else faults.push(id + ' uses the same account twice ' + key);
      }
      for (const t of s.ink) {
        lines.push({ text: t.ar, id }, ...t.extras.map((text) => ({ text, id })));
        const key = canonical(t.ar);
        if (!replies.has(key)) {
          write += wordCount(t.ar);
          replies.add(key);
        } else faults.push(id + ' repeats a written line ' + key);
      }
      totals.questions += s.pages.length;
      totals.notes += s.ink.length;
    }
    if (read < (card.court ? 560 : 700) || write < (card.court ? 105 : 70))
      faults.push([id, part.name, read, write].join(' · '));
    totals.sittings++;
    totals.read += read;
    totals.written += write;
    for (const w of part.ways) lines.push({ text: w.ar, id });
  }
}
const issues = Object.entries(checkHarakat(lines)).flatMap(([k, v]) =>
  v.map((r) => [k, r.id, r.word, r.faults].join(' '))
);
for (const r of checkMechanical(lines)) issues.push([r.id, r.text, r.faults].join(' '));
for (const f of new Set(faults.concat(issues))) console.log(f);
console.log(totals);
if (issues.length + faults.length) process.exitCode = 1;
