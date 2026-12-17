import { it, expect } from 'vitest';
import { editions, opening } from './index.js';
import { wordGuide } from '../catalogue.js';
import { openVolume, titleById } from '../volumes.js';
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
