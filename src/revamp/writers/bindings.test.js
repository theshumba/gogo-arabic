import { it, expect } from 'vitest';
import { initial, plainCopy, openTo, nextBook } from './studio.js';
import { homeShelf, pairPages, anthology, firstPages } from './bindings.js';
import { works } from './cases.js';
import { ideas } from './forms.js';

const books = works.filter((w) => w.form === 'book');
const v = {
  ...initial(),
  files: Object.fromEntries(
    books.map((w, j) => [w.id, { bound: w.pages.map((_, i) => [i % 2, j % 2]) }])
  ),
};
it('keeps completed, accessible books together and private paragraphs off other pages', () => {
  const allow = (w) => openTo(w, { facts: { errand: true, bindersPassed: true } });
  expect(homeShelf(v, allow)).toEqual(books);
  const notes = {
    'BOK-01/2': 'Private terms',
    'BOK-02/2': 'More private terms',
    'BOK-01/4': 'Different page',
  };
  const limited = (w) => openTo(w, { facts: { errand: true } });
  const out = anthology(v, notes, limited, 2);
  expect(out).toContain('Private terms');
  expect(out).not.toContain('Different page');
  expect(out).not.toContain('More private terms');
  expect(out).not.toContain(books[1].title);
  const s = { ...v, files: { ...v.files, 'BOK-02': { bound: [[1, 0]] } } };
  expect(homeShelf(s, allow)).not.toContain(books[1]);
  expect(anthology(s, notes, allow, 2)).not.toContain('More private terms');
  expect(nextBook(s, allow)).toBe(books[1]);
});
it('pairs every chosen last line against a different bound page without changing the save', () => {
  const before = JSON.stringify(v);
  for (const [i] of ideas.entries()) {
    for (const [j, w] of books.entries()) {
      const card = pairPages(v, books, i, j);
      expect(card.options[card.correct].book).toBe(w.id);
      expect(card.first).toBe(w.pages[i].parts[0][i % 2]);
      expect(card.last).toBe(w.pages[i].parts[1][j % 2]);
      expect(card.last.ar).not.toBe(card.options[1 - card.correct].last.ar);
    }
  }
  expect(JSON.stringify(v)).toBe(before);
});
it('prints the beginning first in a reading copy without disturbing a personal paragraph', () => {
  const note = { 'BOK-01/7': 'First memory' };
  const current = plainCopy(v, note, true, true);
  expect(current.indexOf('First memory')).toBeGreaterThan(0);
  expect(current.indexOf('First memory')).toBeLessThan(current.indexOf(books[0].pages[0].title));
  expect([...firstPages(true)].sort()).toEqual(firstPages(false));
});
