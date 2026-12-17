import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { countDrafts, sink } from './pages.mjs';
import { canonical } from '../../../src/revamp/study/text.js';

test('count a sentence on one shelf only, including a reply, a different case ending or a line later read aloud', () => {
  const { group, rows } = sink(canonical);
  const a = group('one'),
    b = group('two');
  a.read({ ar: 'هٰذَا بَابٌ. مَنْ هُنَاكَ؟' });
  a.model('مَنْ هُنَاكَ؟ قَدْ جَاءَ عُمَرُ.');
  b.read('قَدْ جَاءَ عُمَرُ! هَذَا بَابَ.');
  b.read('هٰذَا بَابٌ. أَيْنَ الْمِفْتَاحُ؟');
  assert.deepEqual(rows(), [
    ['one', 4, 3],
    ['two', 2, 0],
  ]);
  assert.throws(() => a.read('English captions'));
  assert.throws(() => group('one'));
});
test('the postscripts add only one compatible exchange for each story', async () => {
  const { mail } = await import('../../../src/revamp/episodes/lamp.js');
  const root = fileURLToPath(new URL('../../../', import.meta.url));
  const lines = [],
    bench = [];
  const sample = await countDrafts(root, (name, s, n) => {
    if (name === 'By the lamp') lines.push([s, n]);
    if (name === 'The green thread') bench.push([s, n]);
  });
  const chosen = [...mail.values()].flatMap((t) => [
    t.echoes[0][0],
    t.question[0],
    t.options[0].offer[0],
    t.options[0].after[0],
  ]);
  assert.deepEqual(
    lines,
    chosen.map((s) => [s, 0])
  );
  const { lettersByCase } = await import('../../../src/revamp/inquiry/greenThread.js');
  assert.equal(bench.length, 48);
  assert.deepEqual(
    bench,
    Object.values(lettersByCase).map(([first]) => [first.ar, 0])
  );
  assert.equal(chosen.length, 56 * 4);
  const [, count, model] = sample.find(([key]) => key === 'By the lamp');
  assert(count > 0);
  assert.equal(model, 0);
});
