import { it, expect } from 'vitest';
import { editions, opening } from './index.js';
import { wordGuide } from '../catalogue.js';
import { openVolume, titleById } from '../volumes.js';

it('keeps all twenty permanent Grade 6 keys and the four hidden books', () => {
  const keys = editions.map(([heading]) => heading.split('|')[0]);
  expect(keys).toEqual(
    Array.from({ length: 20 }, (_, i) => 'SHE-6-' + String(i + 1).padStart(2, '0'))
  );
  expect(keys.filter((id) => titleById.get(id).find)).toEqual(keys.slice(16));
});

it('distinguishes the clerk from his breath without guessing an unmarked word', async () => {
  const court = await openVolume(titleById.get('SHE-6-20'));
  const self = court.vocabulary.find((v) => v.say === 'nafsī');
  const breath = court.vocabulary.find((v) => v.say === 'nafasī');
  expect(wordGuide(court, self.ar).en).toBe('myself');
  expect(wordGuide(court, breath.ar).en).toBe('my breath');
  expect(wordGuide(court, self.ar.replace(/\p{M}/gu, ''))).toBeUndefined();
});

const seen = new Set();
for (const [heading] of editions) {
  const id = heading.split('|')[0];
  it(id + ' gives twenty distinct readings with two separate pieces of evidence', async () => {
    const book = await openVolume(titleById.get(id));
    expect(opening[id].length).toBeGreaterThan(20);
    expect(book.chapters.length).toBe(20);
    expect(book.vocabulary.length).toBeGreaterThanOrEqual(16);
    for (const entry of book.vocabulary)
      expect(
        book.pages.some((p) => p.pair?.words.some((w) => wordGuide(book, w) === entry)),
        entry.ar
      ).toBe(true);
    for (const chapter of book.chapters) {
      expect(chapter.lines.flatMap((l) => l.words).length, chapter.name).toBeGreaterThanOrEqual(
        200
      );
      const v = chapter.variant,
        c = chapter.check;
      expect(chapter.lines[v.at].ar).toContain(v.line.replace('…', v.answer));
      expect(chapter.lines[c.at]).toBeTruthy();
      for (const text of [v.ask, c.ask, ...chapter.lines.map((l) => l.ar)]) {
        expect(seen.has(text), text).toBe(false);
        seen.add(text);
      }
    }
  });
}
