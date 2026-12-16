import { it, expect } from 'vitest';
import { initial, neighbours, visit, trade, serve, order, nextDay, prices, place } from './town.js';
it('gives 500 neighbours distinct names, birthdays and three daily locations', () => {
  expect(new Set(neighbours.map((n) => n.name)).size).toBe(500);
  expect(new Set(neighbours.map((n) => n.birthday)).size).toBe(28);
  for (const n of neighbours) expect(new Set([0, 1, 2].map((i) => place(n.id, 1, i))).size).toBe(3);
});
it('remembers a visit and accepts a favourite gift once each day', () => {
  let s = initial();
  s = visit(s);
  expect(visit(s)).toBe(s);
  s = visit(s, true);
  expect(s.friends[0].points).toBe(5);
  expect(s.inventory[0]).toBe(0);
  s = trade(s, 0, true);
  expect(visit(s, true)).toBe(s);
  s = visit(nextDay(s), true);
  expect(s.friends[0].points).toBe(7);
});
it('equally prices purchases and sales, prevents debt, rewards five orders and renews the stalls each day', () => {
  let s = initial();
  for (const i of prices.keys()) expect(trade(trade(s, i, true), i, false)).toEqual(s);
  s = { ...s, coins: 0 };
  expect(trade(s, 6, true)).toBe(s);
  expect(trade(s, 6, false)).toBe(s);
  for (let d = 0; d < 28; d++) {
    for (let i = 0; i < 5; i++) {
      expect(serve(s, (order(s) + 1) % 8)).toBe(s);
      s = serve(s, order(s));
    }
    expect(serve(s, order(s))).toBe(s);
    s = nextDay(s);
  }
  expect(s.stamps).toEqual([0, 1, 2, 3]);
  expect(s.coins).toBe(280);
});
import { cardDeck } from './town.js';
it('deals four pairs with one Arabic card each', () => {
  for (let day = 0; day < 28; day++) {
    const deck = cardDeck(day, day + 2);
    const half = (ar) =>
      deck
        .filter((c) => c.arabic === ar)
        .map((c) => c.index)
        .sort();
    expect(new Set(half(true)).size).toBe(4);
    expect(half(true)).toEqual(half(false));
  }
});
