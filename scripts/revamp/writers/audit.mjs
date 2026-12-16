// Local review of topic IDs, numbers of pages and draft Arabic. This does
// not import any part of the proposed writing into the game.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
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
assert.equal(works.length, catalogue.size);
assert.equal(ideas.length, [...source.keys()].filter((k) => k.startsWith('KIND-')).length);
assert.equal(jobs.length, [...source.keys()].filter((k) => k.startsWith('STEP-')).length);
let linked = 0;
const all = [],
  stats = {};
for (const w of works) {
  const item = source.get(w.id);
  assert(item, w.id);
  assert.equal(item.world, w.world, w.id);
  assert.equal(item.n, w.pages.length, w.id);
  stats[w.form] = (stats[w.form] || 0) + w.pages.length;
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
  additionalTasks: Object.keys(cuts).length,
  planned: [...source.values()].reduce((a, b) => a + b.n, 0),
  draftLines: all.length,
  different: new Set(all.map((q) => q.text)).size,
});
