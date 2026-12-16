import { expect, it } from 'vitest';
import { WORDS } from '../../data/opening/learning.js';
import { careers } from './guilds.js';
import { book, initial, order, passport, restore, stats, update } from './work.js';
const begin = (i) => update(initial, 'start', i);
function work(state, n = 1) {
  for (let i = 0; i < n; i++) {
    if (!stats(state).energy) state = update(state, 'rest');
    state = update(state, 'answer', order(state).right);
  }
  return state;
}
it('offers each trade a full rotation of distinct, authored labels', () => {
  expect(careers.length).toBeGreaterThanOrEqual(40);
  expect(new Set(careers.map((c) => c.title)).size).toBe(careers.length);
  careers.forEach((job, index) => {
    expect(new Set(job.specs).size).toBe(3);
    let state = update(begin(1), 'select', index);
    const rights = [];
    for (let i = 0; i < job.words.length; i++) {
      const { options, right } = order(state);
      expect(new Set(options.map((k) => WORDS[k]?.en)).size).toBe(4);
      expect(options.every((k) => WORDS[k]?.ar && WORDS[k]?.tr && WORDS[k]?.en)).toBe(true);
      expect(options).toContain(right);
      rights.push(right);
      state = work(state);
    }
    expect(rights).toEqual(job.words);
  });
});
it('saves progress per profession and gives no credit for mistakes', () => {
  let state = begin(0);
  const { right, options } = order(state);
  const wrong = options.find((k) => k !== right);
  for (let n = 0; n < 12; n++) state = update(state, 'answer', wrong);
  expect(stats(state).energy).toBe(0);
  expect(book(state).tokens).toBe(0);
  expect(update(state, 'answer', right)).toBe(state);
  state = work(state);
  const other = update(state, 'select', 2);
  expect(book(other).orders).toBe(0);
  expect(update(restore(JSON.stringify(other)), 'select', 0)).toEqual(state);
  expect(restore('broken')).toEqual(initial);
});
it('charges for gear, pays for large orders and respects skill caps', () => {
  let state = begin(1);
  expect(update(state, 'buy', 1)).toBe(state);
  state = update(work(state, 3), 'buy', 2);
  expect(book(state).tokens).toBe(2);
  expect(update(state, 'buy', 2)).toBe(state);
  state = work(state, 3);
  expect(book(state).tokens).toBe(18);
  state = work(state, 120);
  for (let i = 0; i < 12; i++) {
    for (let j = 0; j < 10; j++) state = update(state, 'train', i);
    expect(update(state, 'train', i)).toBe(state);
  }
  expect(stats(state)).toMatchObject({ spare: 0, level: 40, premium: 10 });
  expect(stats(update(state, 'respec')).spare).toBe(120);
});
it('shares rank 10 bonuses only in the same district', () => {
  const state = work(begin(2), 21);
  expect(passport(state)[0].bonus).toBe(1);
  expect(stats(update(state, 'select', 1)).district).toBe(1);
  expect(stats(update(state, 'select', 30)).district).toBe(0);
});
