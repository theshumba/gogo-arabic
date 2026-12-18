import { expect, it } from 'vitest';
import { readings, unfold, insertPages, hasReading, lengthsFor } from './long.js';
import { targetWords, wordGuide, clues } from './catalogue.js';
import { titleById, openVolume } from './volumes.js';
import { chapterKey, isLongMarks, keepLong, longKey, readLongMarks, maxLine } from './longMarks.js';
import { checkHarakat, checkMechanical } from '../../../scripts/revamp/check-arabic.mjs';

it('places each new page between old pages without moving original ribbons or evidence', async () => {
  expect(readings.size).toBeGreaterThan(0);
  const added = new Set();
  const totals = new Map();
  for (const key of readings.keys()) {
    const [id, n] = key.split('/'),
      i = Number(n) - 1;
    const t = await openVolume(titleById.get(id)),
      base = t.chapters[i];
    expect(hasReading(t, i)).toBe(true);
    const first = base.start,
      old = base.lines.slice(),
      proof = base.lines[base.check.at];
    const ext = await unfold(t, i);
    totals.set(id, (totals.get(id) || 0) + ext.added);
    const { chapter, extras, terms, volume } = ext;
    expect(ext.total, key).toBeGreaterThanOrEqual(targetWords[t.grade]);
    expect(ext.added + base.lines.reduce((a, l) => a + l.words.length, 0)).toBe(ext.total);
    expect(chapter.lines.filter((l) => !extras.includes(l))).toEqual(old);
    expect(t.pages[first].pair).toBe(old[0]);
    expect(base.lines[base.check.at]).toBe(proof);
    expect(extras).toContain(chapter.lines[chapter.check.at]);
    expect(clues(chapter, key).map((c) => c.i)).toContain(chapter.check.at);
    const arabic = [
      ...extras.map((e) => e.ar),
      chapter.check.answer.ar,
      chapter.check.miss.ar,
      ...terms.map((v) => v.ar),
    ].map((text) => ({ text, id: key }));
    const faults = [...Object.values(checkHarakat(arabic)).flat(), ...checkMechanical(arabic)];
    expect(
      faults.map((f) => [f.word || f.text, f.faults]),
      key
    ).toEqual([]);
    for (const line of extras) {
      expect(added.has(line.ar), key).toBe(false);
      added.add(line.ar);
    }
    for (const term of terms)
      expect(wordGuide(volume, term.ar)?.en, key + ' ' + term.ar).toBe(term.en);
  }
  for (const [id, n] of totals) {
    const t = titleById.get(id);
    expect(lengthsFor(t).added, id).toBe(n);
    expect(lengthsFor(t).words, id).toBe(
      t.wordCount.toLocaleString('en-GB') + ' or ' + (t.wordCount + n).toLocaleString('en-GB')
    );
  }
});
it('announces two complete readings only when every chapter is available', () => {
  for (const id of ['SHE-6-01', 'CIR-01']) {
    const t = titleById.get(id);
    expect(lengthsFor(t)).toMatchObject({ both: true, label: 'Two lengths' });
  }
  const base = titleById.get('SHE-1-01');
  expect(lengthsFor(base)).toMatchObject({ both: false, count: 0, added: 0, label: '' });
});
it('does not replace a missing passage or a chapter with invalid evidence', async () => {
  const t = await openVolume(titleById.get('SHE-4-05'));
  const { default: text } = await readings.get('SHE-4-05/1')();
  for (const s of [
    text.replace(':1', ':51'),
    text.replace('|13|', '|85|'),
    text.replace('!What', '?What'),
    text.replace('~Three', 'Three'),
  ])
    expect(() => insertPages(t, 0, s)).toThrow();
  await expect(unfold(t, 9)).rejects.toThrow();
});
it('keeps the furthest long page separately, merges other ribbons and refuses stale or corrupt data', () => {
  const map = new Map(),
    storage = { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, v) };
  const a = 'SHE-6-01',
    b = 'SHE-4-05';
  const empty = readLongMarks(storage);
  expect(isLongMarks(empty)).toBe(true);
  const one = keepLong(empty, a, 0, 6, storage);
  expect(one.pages[chapterKey(a, 0)]).toBe(6);
  expect(keepLong(empty, a, 0, 9, storage)).toBeNull();
  const two = keepLong(empty, b, 1, 3, storage);
  expect(two.pages).toEqual({ 'SHE-6-01/1': 6, 'SHE-4-05/2': 3 });
  expect(keepLong(two, b, 1, 1, storage)).toEqual(two);
  expect(readLongMarks(storage)).toEqual(two);
  for (const bad of [-2, 0.1, maxLine + 1, '2', true])
    expect(keepLong(two, b, 1, bad, storage)).toBeNull();
  for (const [id, index] of [
    [a, 20],
    [b, -1],
    ['CIR-01', 5],
    ['SHE-8-10', 1],
  ])
    expect(keepLong(two, id, index, 2, storage)).toBeNull();
  map.set(longKey, 'bad');
  expect(readLongMarks(storage)).toEqual(empty);
  expect(keepLong(empty, b, 1, 1, storage)).toBeNull();
  expect(map.get(longKey)).toBe('bad');
});
