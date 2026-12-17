import { it, expect } from 'vitest';
import { titles, openVolume, titleById } from './volumes.js';
import { promptFor } from './casebook.js';
import * as sixth from './sixth/index.js';
import * as seventh from './seventh/index.js';

it('finds each title by its permanent name when more books reach the shelf', () => {
  expect(titleById.size).toBe(titles.length);
  for (const t of titles) expect(titleById.get(t.id)).toBe(t);
});
it('keeps the evidence prompt, count, and chapter order with each upper shelf book', async () => {
  const clues = new Set();
  for (const [grade, shelf] of [
    [6, sixth],
    [7, seventh],
  ]) {
    const group = titles.filter((t) => t.grade === grade);
    expect(group.length).toBe(shelf.editions.length);
    expect(Object.keys(shelf.opening).sort()).toEqual(group.map((t) => t.id).sort());
    for (const t of group) {
      expect(t.load).toBeInstanceOf(Function);
      const book = await openVolume(t);
      const cue = promptFor(book);
      expect(cue, t.id).toBe(shelf.opening[t.id]);
      expect(cue?.trim().length, t.id).toBeGreaterThan(0);
      expect(clues.has(cue), t.id).toBe(false);
      clues.add(cue);
      expect(book.chapters).toHaveLength(grade === 6 ? 20 : 28);
    }
  }
});
