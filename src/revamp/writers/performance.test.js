import { it, expect } from 'vitest';
import { works, catalogue } from './cases.js';
import { roleName, roleSlot } from './proofs.js';
import { answers, progress, runningOrder, spoken, cueId } from './performance.js';
import { openTo, plainCopy } from './studio.js';

const show = (n) => catalogue.get('PLA-' + n);
const plays = works.filter((w) => w.form === 'play');
it('assigns all 320 cues to a stable player and a part, with no spurious extra voices', () => {
  expect(plays).toHaveLength(8);
  for (const book of plays) {
    expect(book.pages.length).toBe(20);
    expect(openTo(book, { facts: { errand: true, boundManuscript: true } })).toBe(true);
    if (book.world !== 'Oasis') expect(openTo(book, { facts: { errand: true } })).toBe(false);
    for (let no = 1; no <= 20; no++) {
      expect([0, 1].map((k) => roleSlot(book, no, k)).sort()).toEqual([0, 1]);
      expect(spoken(book, no, 0)).not.toBe(spoken(book, no, 1));
    }
  }
  expect(roleName(show(3), 3, 1)).toBe('The tailor');
  expect(roleName(show(4), 4, 1)).toBe('Hanan');
  expect(roleName(show(5), 8, 1)).toContain('camel');
  expect(roleName(show(5), 9, 1)).toBe('The first girl');
  expect(roleName(show(5), 10, 1)).toBe('The second girl');
  expect(roleName(show(5), 20, 0)).toBe('The storyteller');
  expect(roleName(show(8), 16, 0)).toBe('Ruwayda');
  const coast = show(7);
  expect(coast.pages.map((_, j) => roleName(coast, j + 1, 0))).toEqual(
    coast.pages.map((p) => p.person)
  );
  expect(new Set(coast.cast.flat()).size).toBe(8);
});
it('keeps the two closing scenes of each ending together and never assumes a skipped line was performed', () => {
  const shared = runningOrder(show(6), null),
    snow = runningOrder(show(6), 0),
    flour = runningOrder(show(6), 1);
  expect(shared.length).toBe(16);
  expect(snow).toEqual([...shared, 17, 18]);
  expect(flour).toEqual([...shared, 19, 20]);
  const seen = new Set(snow.flatMap((no) => [cueId(no, 0), cueId(no, 1)]));
  expect(progress(snow, seen, -1)).toEqual({ complete: 18, missed: -1 });
  expect(progress(flour, seen, 39)).toEqual({ complete: 16, missed: 32 });
  expect(progress(snow, new Set([34]), 35)).toEqual({ complete: 1, missed: 0 });
});
it('exports the rehearsed script including directions, private notes and both audience cues', () => {
  const book = show(6),
    bound = book.pages.map(() => [1, 0]);
  const s = { v: 1, mode: 'read', cursor: 19, work: book.id, files: { [book.id]: { bound } } };
  const notes = { 'PLA-6/19': 'One plate outside' };
  const copy = plainCopy(s, notes);
  expect(copy).toContain('One plate outside');
  for (const answer of answers) expect(copy).toContain(answer.ar);
  for (const [i, p] of book.pages.entries()) {
    for (const j of [0, 1]) {
      const picked = p.parts[j][1 - j];
      expect(copy).toContain(
        spoken(book, i + 1, j) + '\n' + picked.ar + '\n[' + picked.response + ']'
      );
      expect(copy).not.toContain(p.parts[j][j].ar);
    }
  }
  expect(JSON.stringify(s)).not.toContain(notes['PLA-6/19']);
});
