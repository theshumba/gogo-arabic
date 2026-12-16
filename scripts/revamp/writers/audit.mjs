// Local review of topic IDs, numbers of pages and draft Arabic. This does
// not import any part of the proposed writing into the game.
import assert from 'node:assert/strict';
import { answers as audience } from '../../../src/revamp/writers/performance.js';
import { requests } from '../../../src/revamp/writers/returnNotes.js';
import { eveningSlips } from '../../../src/revamp/writers/memorySlips.js';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';
import { proofs } from '../../../src/revamp/writers/proofs.js';
import { WORDS } from '../../../src/data/opening/learning.js';
import { cuts } from '../../../src/revamp/writers/cuts.js';
import { works, catalogue } from '../../../src/revamp/writers/cases.js';
import { sentences, tokens, ideas, jobs } from '../../../src/revamp/writers/forms.js';
import { checkHarakat, checkMechanical } from '../check-arabic.mjs';
const path = process.argv[2];
assert(path, 'Pass a local path to List 8');
const [, ...rows] = readFileSync(path, 'utf8').trimEnd().split(/\r?\n/u);
const source = new Map(
  rows.map((row) => {
    const [id, world, , , n] = row.split('\t');
    return [id, { world, n: Number(n) }];
  })
);
assert.equal(source.size, 220);
const story = readFileSync(join(dirname(path), '11-List-1-story.tsv'), 'utf8')
  .split(/\r?\n/u)
  .filter((row) => row.startsWith('MUM-'))
  .map((row) => row.split('\t').slice(0, 2));
assert.equal(story.length, 48);
assert.deepEqual(
  eveningSlips.map((r) => [r.id, r.world]),
  story
);
assert.equal(works.length, catalogue.size);
assert.equal(
  works.length,
  [...source.keys()].filter((id) => !id.startsWith('KIND-') && !id.startsWith('STEP-')).length
);
assert.equal(ideas.length, [...source.keys()].filter((k) => k.startsWith('KIND-')).length);
assert.equal(jobs.length, [...source.keys()].filter((k) => k.startsWith('STEP-')).length);
let linked = 0,
  liveProofs = 0;
const all = audience.map((item) => ({ id: 'PLA-6/audience', text: item.ar })),
  stats = {};
for (const w of works) {
  const item = source.get(w.id);
  assert(item, w.id);
  assert.equal(item.world, w.world, w.id);
  assert.equal(item.n, w.pages.length, w.id);
  stats[w.form] = (stats[w.form] || 0) + w.pages.length;
  if (w.form === 'project') {
    const r = requests[w.id];
    assert(r, w.id);
    assert.equal(r.rows.length, 2);
    for (const [page] of [...r.options, r.from]) assert(w.finalPages.includes(page + 1), w.id);
    for (const item of r.rows) {
      assert(
        r.options[item.answer] &&
          item.clue &&
          item.reaction &&
          item.question.ar &&
          item.question.tr &&
          item.question.en,
        w.id
      );
      all.push({ id: w.id, text: item.question.ar });
    }
  }
  if (w.form === 'project' && w.id !== 'PRO-01') {
    assert.equal(w.finalPages[0], 18);
    assert.equal(w.finalPages.at(-1), 17);
    assert(!w.finalPages.includes(7));
    for (const a of [0, 1])
      for (const b of [0, 1]) {
        const page = proofs(
          w,
          w.pages[18],
          w.pages.map(() => [a, b]),
          18
        );
        assert(page.cut.sample);
        assert.equal(new Set(page.cut.rows.map((r) => r.ar)).size, 4);
      }
    liveProofs++;
  }
  for (const [i, p] of w.pages.entries()) {
    const id = w.id + '/' + i;
    if (p.cut) {
      linked++;
      assert.equal(new Set(p.cut.order).size, p.cut.order.length);
      assert.equal(p.cut.steps.length, p.cut.order.length);
      assert(p.cut.order.every((n) => p.cut.rows[n]));
      for (const r of p.cut.rows) all.push({ id, text: r.ar });
    }
    if (w.form === 'visitor') {
      assert.equal(p.answers?.length, 2, id);
      assert.notEqual(p.answers[0].ar, p.answers[1].ar, id);
      for (const answer of p.answers) {
        assert(answer.en && answer.tr && answer.ar && answer.person, id);
        all.push({ id, text: answer.ar });
      }
    }
    assert(WORDS[p.word], id + ' ' + p.word);
    assert(p.proof.length > 0 && p.proof.every((q) => q < tokens(p.witness.ar).length), id);
    assert(
      p.recall === undefined || (Number.isInteger(p.recall) && p.recall >= 0 && p.recall < i),
      id
    );
    assert.equal(new Set(sentences(p).map((l) => l.ar)).size, 5, id);
    for (const l of sentences(p)) {
      assert(l.ar && l.tr && l.en, id);
      if (l !== p.witness) assert(l.response && tokens(l.ar).length >= 2, id);
      all.push({ id, text: l.ar });
    }
  }
}
assert.equal(linked, Object.keys(cuts).length, 'Unattached editing task');
assert.deepEqual(checkMechanical(all), []);
assert.deepEqual(Object.values(checkHarakat(all)).flat(), []);
console.log({
  subjects: works.length,
  steps: stats,
  available: Object.values(stats).reduce((x, y) => x + y, 0),
  additionalTasks: Object.keys(cuts).length + liveProofs,
  liveProofs,
  readerQuestions: Object.keys(requests).length * 2,
  eveningSlips: eveningSlips.length,
  planned: [...source.values()].reduce((a, b) => a + b.n, 0),
  draftLines: all.length,
  different: new Set(all.map((q) => q.text)).size,
});
