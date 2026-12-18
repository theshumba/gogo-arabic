import { it, expect } from 'vitest';
import { trips, rounds, checkRound } from './rounds.js';

it('requires a different order each time, with one solution and a clue for every other order', () => {
  const orders = ['012', '021', '102', '120', '201', '210'];
  const answers = rounds.map((round, i) => {
    expect(trips[round.trip].slice().sort()).toEqual([0, 1, 2]);
    const results = orders.map((o) => checkRound(round, Array.from(o, Number)));
    expect(results.filter((s) => !s)).toHaveLength(1);
    expect(results).toEqual(expect.arrayContaining(round.hints));
    for (const bad of [[], [1, 2], [2, 2, 1], [4, 2, 0]])
      expect(checkRound(round, bad)).toBeTruthy();
    const order = orders[results.indexOf('')];
    expect(order).toBe(['120', '021', '012', '210', '102', '201'][i]);
    return order;
  });
  expect(answers.sort()).toEqual(orders);
});
