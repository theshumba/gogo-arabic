import { it, expect } from 'vitest';
import {
  discrepancy,
  orderAt,
  orders,
  weigh,
  answerTo,
  hintFor,
  possibilities,
  isPairing,
} from './weigh.js';
import { counterSize, marketScale } from './goods.js';
it('allows each order to be proved from comparisons, including every different bag on replay', () => {
  for (const [n, base] of orders.entries()) {
    const outcomes = new Set();
    for (let i = 0; i < base.count * (base.unknown ? 2 : 1); i++) {
      const order = orderAt(n + i * orders.length);
      outcomes.add([order.odd, order.change].join('|'));
      expect(order.after).toBeTruthy();
      const attempts = [];
      expect(answerTo(order, attempts, order.odd, order.change)).toBe('unproved');
      for (let step = 0; step < 4; step++) {
        const candidates = possibilities(order, attempts);
        for (let id = 0; id < order.count; id++) {
          const possible = candidates.some((v) => v.odd === id);
          expect(!!discrepancy(order, attempts, id)).toBe(!possible);
        }
        const next = hintFor(order, attempts);
        if (candidates.length === 1) {
          expect(next).toEqual([]);
          break;
        }
        const plausible = { ...order, ...candidates.at(-1) };
        expect(hintFor(plausible, attempts)).toEqual(next);
        const move = weigh(order, next);
        expect(move).toBeTruthy();
        attempts.push(move);
        expect(possibilities(order, attempts).length).toBeLessThan(candidates.length);
      }
      const possible = Array.from({ length: order.count }, (_, i) => i).flatMap((i) => [
        [i, 1],
        [i, -1],
      ]);
      expect(possible.filter(([i, s]) => answerTo(order, attempts, i, s) === 'done')).toEqual([
        [order.odd, order.change],
      ]);
      expect(answerTo(order, attempts, order.odd, -order.change)).toBe('sign');
      expect(answerTo(order, attempts, (order.odd + 1) % order.count, order.change)).toBe('other');
    }
    expect(outcomes.size).toBe(base.count * (base.unknown ? 2 : 1));
  }
});
it('measures equal numbers on either side and rejects moving the same bag twice', () => {
  const order = orderAt(0);
  expect(weigh(order, [0, 1]).tip).toBe(0);
  expect(weigh(order, [0, 2]).tip).toBe(-1);
  expect(weigh(order, [2, 0]).tip).toBe(1);
  expect(weigh(orderAt(1), [0, 1]).tip).toBe(-1);
  const pairs = [
    [0, 1],
    [0, 1, 2, 3],
    [0, 1, 2, 3, 4, 5],
  ];
  for (const p of pairs) expect(isPairing(p, 9)).toBe(true);
  for (const x of [
    null,
    [],
    [0],
    [1, 1],
    [0, 2, 3],
    [2, -1],
    [0, 1.2],
    [8, 9],
    [0, 1, 2, 3, 4, 5, 6, 7],
  ])
    expect(weigh(orderAt(7), x)).toBe(null);
  const seven = orderAt(3);
  const p = weigh(seven, [0, 1]);
  expect(answerTo(seven, [p, p], 5, -1)).toBe('unproved');
  expect(answerTo(seven, [p], 5, 1)).toBe('sign');
  expect(answerTo(seven, [p], 0, 1)).toBe('other');
});
it('keeps all the bags on the bench or in a pan throughout the swing', () => {
  const [W, H] = counterSize;
  for (const j of [0, 1, 2, 3, 4, 5, 6])
    for (const tip of [-1.11, -1, -0.5, 0, 0.5, 1, 1.11]) {
      const pixels = new Uint8Array(W * H),
        marks = [];
      function plot(x, y, w, h, c) {
        if (x < 0 || x + w > W || y < 0 || y + h > H || !c) throw Error('pixel');
        for (let i = y; i < y + h; i++) pixels.fill(1, i * W + x, i * W + x + w);
      }
      marketScale(plot, 9, [3, 5, 4, 1, 8, 6].slice(0, j), tip, (t) => marks.push(t));
      expect(pixels.includes(0)).toBe(false);
      const labels = marks.filter((m) => m.label.startsWith('Bag ')).map((m) => m.label);
      expect(labels.length).toBe(9);
      expect(new Set(labels).size).toBe(9);
      for (const { x, y, width, height, label } of marks)
        expect(x >= 0 && y >= 0 && x + width <= W && y + height <= H, label).toBe(true);
    }
});
