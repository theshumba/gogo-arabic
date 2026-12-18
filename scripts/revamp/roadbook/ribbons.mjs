// Measure the longest playable path through each chapter once. A long
// chapter weaves pages into its shorter version. It cannot be added twice.
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import { titles, openVolume } from '../../../src/revamp/bookshelf/volumes.js';
import { hasReading, unfold } from '../../../src/revamp/bookshelf/long.js';
import { targetWords, sittingCounts } from '../../../src/revamp/bookshelf/catalogue.js';

export async function measureShelf(state) {
  const output = [];
  for (const grade of [1, 2, 3, 4, 5, 6, 7, 0]) {
    const count = grade === 0 ? 24 : 20;
    const open = grade === 0 ? state.work[3] : grade < 5 ? 20 : state.work[grade - 5];
    const key = grade === 0 ? 'CIR-' : 'SHE-' + grade + '-';
    const per = sittingCounts[grade],
      target = targetWords[grade];
    let gap = 0,
      added = 0,
      ready = 0,
      extended = 0;
    const sizes = [];
    for (let n = 1; n <= count; n++) {
      if (n > open) {
        sizes.push(-1);
        gap += per * target;
        continue;
      }
      const id = key + String(n).padStart(2, '0');
      const t = await openVolume(titles.find((x) => x.id === id));
      assert(t && t.chapters.length === per, id);
      let chapters = 0;
      for (const ch of t.chapters) {
        let words = ch.lines.reduce((sum, l) => sum + l.words.length, 0);
        if (hasReading(t, ch.index)) {
          const entry = await unfold(t, ch.index);
          assert.equal(words + entry.added, entry.total);
          words = entry.total;
          added += entry.added;
          extended++;
        }
        if (words >= target) {
          chapters++;
          ready++;
        } else gap += target - words;
      }
      sizes.push(chapters);
    }
    output.push({ grade, per, target, ready, sizes, gap, added, extended });
  }
  assert.equal(
    output.reduce((s, r) => s + r.sizes.filter((x) => x >= 0).length, 0),
    state.writing[4][2]
  );
  return output;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const state = JSON.parse(readFileSync(new URL('progress.json', import.meta.url), 'utf8'));
  console.log(JSON.stringify(await measureShelf(state)));
}
