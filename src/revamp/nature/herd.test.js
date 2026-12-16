import { it, expect } from 'vitest';
import { fresh, loadField, storageKey } from './field.js';
import { pasture, care, pair, reason, advance, seasonOf, stage, mood } from './herd.js';
const tend = (p) => [0, 1, 2].reduce((g, i) => care(g, i), { ...p, prepared: true });
const pass = (p) => advance(tend(p));
it('accepts existing saves and persists livestock without disturbing early field data', () => {
  const old = {
    ...fresh(),
    tended: [2, 1, 1, 0, 0, 4],
    tank: [1],
    guide: { 1: { count: 2, trophy: true, best: 50 } },
  };
  localStorage.setItem(storageKey, JSON.stringify(old));
  const loaded = loadField();
  expect(loaded).toEqual(old);
  const next = { ...loaded, pastures: { 0: pass(pair(tend(pasture()), 0, 3)) } };
  localStorage.setItem(storageKey, JSON.stringify(next));
  expect(loadField()).toEqual(next);
});
it('keeps care required, prevents extra trust and ages only a ready group', () => {
  const p = pasture();
  expect(mood(p.herd[0])).toBe('Hungry');
  expect(advance(p)).toBe(p);
  expect(pair(p, 0, 3)).toBe(p);
  const ready = tend(p);
  expect(tend(ready)).toEqual(ready);
  expect(ready.herd[0].trust).toBe(3);
  expect(mood(ready.herd[0])).toBe('Settled');
  expect(seasonOf(pass(pass(pass(ready))))).toBe(1);
});
it('requires unrelated, rested adults and permits a new generation from separate lines', () => {
  const started = pair(tend(pasture()), 0, 3);
  expect(pair(started, 1, 2)).toBe(started);
  const born = pass(pass(started));
  expect(born.herd.length).toBe(5);
  const young = born.herd[4];
  expect(young.parents).toEqual([0, 3]);
  expect([born.herd[0].coat, born.herd[3].coat]).toContain(young.coat);
  expect([born.herd[0].trait, born.herd[3].trait]).toContain(young.trait);
  expect(reason(tend(born), 0, 3)).toMatch(/rest/);
  expect(reason(tend(born), 4, 3)).toMatch(/family/);
  expect(reason(tend(born), 4, 2)).toMatch(/adults/);
  const second = pass(pass(pair(tend(born), 1, 2)));
  const ready = tend(pass(pass(pass(second))));
  expect(stage(ready, ready.herd[5])).toBe('Adult');
  expect(reason(ready, 4, 5)).toBe('');
  const third = pass(pass(pair(ready, 4, 5)));
  expect(third.herd[6].family).toHaveLength(7);
  expect(reason(tend(third), 6, 2)).toMatch(/family/);
});
it('never reserves more places than the paddock can hold', () => {
  let p = pasture();
  for (let i = 0; i < 4; i++) {
    p = pass(pass(pair(tend(p), 0, 3)));
    p = pass(pass(pass(p)));
  }
  expect(p.herd).toHaveLength(8);
  expect(reason(tend(p), 1, 2)).toMatch(/space/);
});
import { mentor, wordFor } from './herd.js';
it('awards one sanctuary bond per care day for helping with the right Arabic word', () => {
  const p = tend(pasture());
  const field = { ...fresh(), pastures: { 1: p } };
  expect(mentor(field, 1, 'wrong')).toBe(field);
  const done = mentor(field, 1, wordFor(p, 1));
  expect(done.care[1].bond).toBe(1);
  expect(mentor(done, 1, wordFor(p, 1))).toBe(done);
  expect(advance(done.pastures[1]).taught).toBeFalsy();
});
