import { it, expect } from 'vitest';
import { WORDS } from '../../data/opening/learning.js';
import { initial, nextDay } from '../town/town.js';
import { notebook, collect, review } from './slips.js';
import { placeWords } from './shifts.js';

it('reviews guided slips earliest and never counts repeated attempts on the same day as new visits', () => {
  let t = initial();
  const record = (word, correct = true, assisted = false) => {
    t = collect(t, word, { correct, assisted });
  };
  record('maa');
  record('maa');
  record('malja', false);
  record('malja', true, true);
  expect(notebook(t).word).toBe('malja');
  expect(t.keepers.slips.maa.visits).toBe(1);
  expect(t.keepers.slips.maa.level).toBe(1);
  const wrong = notebook(t).options.find((k) => k !== 'malja');
  t = review(t, wrong);
  t = review(t, 'malja');
  expect(t.keepers.slips.malja.level).toBe(0);
  expect(t.keepers.slips.malja.mistakes).toBe(2);
  expect(notebook(t).due.length).toBe(0);
  t = nextDay(t);
  expect(notebook(t).due.length).toBe(2);
  t = review(t, 'malja');
  t = review(t, 'maa');
  expect(t.keepers.slips.maa.level).toBe(2);
  expect(t.keepers.slips.maa.due).toBe(t.day + 3);
  expect(t.coins).toBe(initial().coins);
});
it('offers three different meanings on every collected card', () => {
  for (const key of new Set(Object.values(placeWords).flat())) {
    const { options } = notebook(collect(initial(), key, { correct: true, assisted: true }));
    expect(new Set(options.map((k) => WORDS[k].en)).size).toBe(3);
    expect(new Set(options.map((k) => WORDS[k].ar)).size).toBe(3);
  }
});
