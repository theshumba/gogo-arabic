import { it, expect } from 'vitest';
import { checkHarakat, checkMechanical } from '../../../../scripts/revamp/check-arabic.mjs';
import { customers, slip, serve, stations } from './hatch.js';
import { exhibit } from '../models.js';
const tickets = Array.from({ length: 27 }, (_, i) => [
  Math.floor(i / 9),
  Math.floor(i / 3) % 3,
  i % 3,
]);
it('has one possible order per guest and gives a first useful correction on every other ticket', () => {
  expect(customers).toHaveLength(6);
  const expected = ['201', '022', '110', '102', '211', '020'];
  for (const [i, c] of customers.entries()) {
    const winners = [];
    for (const rows of tickets) {
      const { at, feedback } = serve(c, rows);
      expect(at).toBe(rows.findIndex((n, j) => String(n) !== expected[i][j]));
      expect(feedback).toBeTruthy();
      if (at === -1) {
        winners.push(rows.join(''));
        expect(feedback).toBe(c.after);
      }
    }
    expect(winners).toEqual([expected[i]]);
  }
  expect(serve(customers[0], [2, -1, 1]).at).toBe(1);
});
it('makes 27 different complete tickets in both languages from three illustrated stations', () => {
  for (const s of stations) expect(s.items).toHaveLength(exhibit('INQ-08', s.part).moves.length);
  for (const property of ['ar', 'en']) {
    const scripts = tickets.map((selection) =>
      slip(selection)
        .map((r) => r[property])
        .join('\n')
    );
    expect(new Set(scripts).size).toBe(27);
  }
  for (const invalid of [null, {}, [], [1, 2], [1, 2, -1], [2, 3, 1], [0, 0, 0, 1], [1, null, 1]])
    expect(slip(invalid)).toBeNull();
  const words = [
    ...customers,
    ...slip([0, 0, 0]).slice(0, 1),
    ...stations.flatMap((s) => s.items),
  ].map(({ ar }, id) => ({ text: ar, id }));
  expect([...Object.values(checkHarakat(words)).flat(), ...checkMechanical(words)]).toEqual([]);
});
