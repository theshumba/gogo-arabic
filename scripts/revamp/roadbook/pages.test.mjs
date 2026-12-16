import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sink } from './pages.mjs';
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
