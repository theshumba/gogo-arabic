// Replay one path on one save, without artificial durations. This demonstrates
// task capacity, not learner speed or progression through the parent story.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { canonical } from '../../../src/revamp/study/text.js';
import { books, unlocked } from '../../../src/revamp/reading/catalogue.js';
import { act, restoreLog, mainCount, pageAt, record } from '../../../src/revamp/reading/log.js';
import { trayFor, orderForLetter } from '../../../src/revamp/reading/compose.js';
import { noteFor } from '../../../src/revamp/reading/correspondents.js';
import { targetSeconds } from '../../../src/revamp/shell/active.js';
const dir = process.argv[2];
if (dir) {
  const [, ...rows] = readFileSync(join(dir, '11-List-2-cases.tsv'), 'utf8')
    .trimEnd()
    .split(/\r?\n/);
  const cases = new Map(
    rows
      .filter((r) => r.startsWith('CAS-'))
      .map((s) => s.split('\t'))
      .map((r) => [r[0], r])
  );
  const used = books.filter((b) => b.source?.startsWith('CAS-'));
  for (const b of used) {
    const row = cases.get(b.source);
    assert(row, b.source);
    assert.equal(b.letters.length, Number(row[4]));
    const list = row[3]
      .split('Fits ')
      .at(-1)
      .split(/\s+/u)
      .map((x) => x.replace(/[^A-J]/gu, ''))
      .join('');
    assert.equal(b.letters.map((l) => l.twist).join(''), list, b.title);
  }
  assert.equal(new Set(used.map((b) => b.source)).size, used.length);
  console.log('Adapted from the cases table', used.length, 'of', cases.size);
}
for (const route of ['direct', 'explorer', 'quiet']) {
  let log = restoreLog();
  const evidence = new Set(),
    written = new Set(),
    seen = new Set();
  let clues = 0;
  const sideNotes = new Set();
  for (const b of books) {
    const facts = { errand: true, boundManuscript: true, heardMumRoad: true, delivered: true };
    assert(unlocked(b, facts), 'Endgame route cannot reach ' + b.title);
    if (route === 'explorer') {
      // Only the version sent on this save, never both halves of a choice.
      const lead = noteFor(b.id, log, facts);
      if (lead) {
        assert.equal(lead.order.filter((x) => x === lead.answer).length, 1);
        assert.equal(log.files[lead.from].chosen, lead.answer);
        const line = canonical(lead.line.ar);
        if (!seen.has(line)) sideNotes.add(line);
        seen.add(line);
      }
    }
    function go(kind, value) {
      const before = log;
      log = act(log, b.id, pageAt(log, b).f.turn, kind, value);
      assert.notEqual(log, before, b.id + ' blocked ' + kind);
    }
    function complete(l) {
      assert.equal(pageAt(log, b).phase, 'read');
      assert.equal(orderForLetter(l).filter((i) => i === 0).length, 1);
      l.lines.forEach((r, i) => {
        go('open', i);
        const key = canonical(r.ar);
        if (!seen.has(key)) evidence.add(key);
        seen.add(key);
      });
      assert.equal(pageAt(log, b).phase, 'ask');
      go('reply', 0);
      clues++;
      go('draft');
      const answer = canonical(l.report.ar);
      if (route === 'quiet') {
        const tray = trayFor(l);
        for (const word of answer.split(' ')) {
          const i = tray.indexOf(word);
          assert(i >= 0, 'No ' + word + ' for ' + l.title);
          tray.splice(i, 1);
        }
        go('tray');
        go('send', { mode: 'tray', answer });
      } else
        go('send', { mode: 'type', answer: l.distinction ? answer : canonical(answer, false) });
      if (!seen.has(answer)) written.add(answer);
      seen.add(answer);
      go('next');
    }
    for (const l of b.letters.slice(0, mainCount(b))) complete(l);
    go('choose', 0);
    if (route === 'explorer' && b.find != null) complete(b.letters[b.find]);
    log = restoreLog(JSON.stringify(log));
  }
  const s = record(log);
  assert.equal(s.read + s.write, 0);
  assert.equal(s.cases, books.length);
  assert.equal(s.sent, clues);
  const words = (set) => [...set].reduce((t, s) => t + s.split(' ').length, 0);
  console.log(route, {
    playableCases: s.cases,
    solvedClues: clues,
    replyTasks: s.sent,
    additionalVisitorNotes: sideNotes.size,
    distinctEvidence: evidence.size,
    distinctAdditionalReports: written.size,
    evidenceWords: words(evidence),
    additionalReportWords: words(written),
    saveChars: JSON.stringify(log).length,
    learnerTimedSeconds: 0,
    unverifiedSeconds: targetSeconds,
  });
}
