import { it, expect } from 'vitest';
import { canonical } from '../study/text.js';
import { readMatter, docket } from './docket.js';
import { excerpts } from './excerpts.js';

it('uses three distinct extracts with the same number of words, in the original voice', async () => {
  let pages = 0;
  const position = [0, 0, 0],
    byLength = [0, 0, 0];
  for (const { id } of docket) {
    const book = await readMatter(id);
    for (const part of book.parts)
      for (const speaker of part.sources)
        for (const { ar, labels, prompt } of speaker.pages) {
          const at = id + ' ' + prompt;
          pages++;
          const bare = labels.map((l) => canonical(l, false));
          expect(new Set(bare).size, at).toBe(3);
          expect(new Set(bare.map((x) => x.split(' ').length)).size, at).toBe(1);
          const cuts = labels
            .map((text) => ({ at: ar.indexOf(text), text }))
            .sort((a, b) => a.at - b.at);
          let previous = 0;
          for (const { at: start, text } of cuts) {
            expect(start, at).toBeGreaterThanOrEqual(previous);
            previous = start + text.length;
          }
          position[cuts.findIndex((c) => c.text === labels[0])]++;
          // Ties have equal chances. Count guesses, never attribute them to a player.
          const lengths = bare.map((x) => x.length);
          const sorted = lengths.slice().sort((a, b) => a - b);
          const tied = lengths.filter((l) => l === lengths[0]).length;
          sorted.forEach((n, i) => {
            if (n === lengths[0]) byLength[i] += 1 / tied;
          });
        }
  }
  expect(Math.max(...position, ...byLength)).toBeLessThan(pages * 0.4);
});

it('keeps hand-selected alternatives and has a literal fallback for short quotations', () => {
  for (const labels of [
    ['the first', 'the second', 'the last'],
    ['two words', 'one', 'last'],
  ]) {
    expect(excerpts(labels.join(', '), labels)).toEqual(labels);
  }
});
