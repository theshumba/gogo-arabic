import { it, expect } from 'vitest';
import { editions, opening } from './index.js';
import { sufficient, wordGuide } from '../catalogue.js';
import { openVolume, titleById } from '../volumes.js';

for (const [heading] of editions) {
  const id = heading.split('|')[0];
  it(
    id + ' has twenty-eight distinct sittings, a working glossary and two ways to end',
    async () => {
      const book = await openVolume(titleById.get(id));
      expect(opening[id].length).toBeGreaterThan(20);
      expect(book.chapters).toHaveLength(28);
      const seen = new Set(),
        terms = new Set();
      for (const chapter of book.chapters) {
        const words = chapter.lines.flatMap((l) => l.words);
        expect(words.length, chapter.name).toBeGreaterThanOrEqual(175);
        for (const w of words) terms.add(wordGuide(book, w));
        const v = chapter.variant,
          c = chapter.check;
        expect(chapter.lines[v.at].ar).toContain(v.line.replace('…', v.answer));
        expect(chapter.lines[c.at]).toBeTruthy();
        expect(c.at).not.toBe(v.at);
        expect(c.answer.ar).not.toBe(c.miss.ar);
        for (const item of [
          chapter.name,
          v.ask,
          c.ask,
          ...chapter.lines.flatMap((l) => [l.ar, l.en]),
        ]) {
          expect(seen.has(item), item).toBe(false);
          seen.add(item);
        }
      }
      expect(book.vocabulary.length).toBeGreaterThanOrEqual(28);
      for (const entry of book.vocabulary) expect(terms.has(entry), entry.ar).toBe(true);
      for (const option of [book.yes, book.no])
        expect(sufficient(option.model.ar, book).enough).toBe(true);
      expect(book.yes.model.ar).not.toBe(book.no.model.ar);
    }
  );
}
