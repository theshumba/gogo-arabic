import { it, expect } from 'vitest';
import { titles } from './volumes.js';
import { findOnShelf } from './find.js';
import { canonical } from '../study/text.js';

it('puts every complete English or unmarked Arabic title ahead of partial matches on the first shelf', () => {
  const original = titles.map((t) => t.id);
  for (const t of titles) {
    for (const name of [t.title, canonical(t.ar, false)]) {
      const hits = findOnShelf(titles, name);
      const complete = hits.filter(
        (r) =>
          canonical(r.title.toLowerCase(), false) === canonical(name.toLowerCase(), false) ||
          canonical(r.ar, false) === canonical(name, false)
      );
      expect(complete, name).toContain(t);
      expect(hits.slice(0, complete.length), name).toEqual(complete);
    }
  }
  expect(titles.map((t) => t.id)).toEqual(original);
});
it('distinguishes The guest from The guest’s diary, even after paging, and honours filters and order', () => {
  const guest = titles.find((t) => t.id === 'SHE-7-07');
  const diary = titles.find((t) => t.id === 'SHE-4-10');
  expect(diary.title).toBe("The guest's diary");
  const samePrefix = titles.filter((t) => t.title.startsWith('The guest'));
  expect(findOnShelf(samePrefix, 'the guest')[0]).toBe(guest);
  expect(findOnShelf(samePrefix, 'the guest', 'Palace').map((t) => t.id)).toEqual(['CIR-01']);
  const titlesWithGuest = [
    ...Array.from({ length: 9 }, (_, i) => ({ ...diary, title: "The guest's diary " + i })),
    guest,
  ];
  expect(findOnShelf(titlesWithGuest, '  THE    GUEST! ')[0]).toBe(guest);
  expect(findOnShelf(titlesWithGuest, 'الـضيفة')[0]).toBe(guest);
  expect(findOnShelf(titlesWithGuest, 'the guest', null, diary.grade)).toHaveLength(9);
  expect(findOnShelf(titlesWithGuest, 'the guest', guest.place, 7)).toEqual([guest]);
  expect(findOnShelf(titlesWithGuest, '')).toEqual(titlesWithGuest);
  expect(findOnShelf(titlesWithGuest, 'gu')).toEqual(titlesWithGuest);
  expect(findOnShelf(titlesWithGuest, guest.reader)).toContain(guest);
  expect(findOnShelf(titlesWithGuest, 'not a book')).toEqual([]);
});
