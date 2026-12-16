import { expect, it } from 'vitest';
import {
  chart,
  scale,
  advance,
  start,
  fresh,
  resolve,
  plan,
  runners,
  engines,
  courses,
} from './match.js';
it('covers every pair, including reciprocal and neutral outcomes', () => {
  expect(chart.length).toBe(25);
  for (let i = 0; i < 24; i++)
    for (let j = 0; j < 24; j++) {
      expect([0.75, 1, 1.5]).toContain(scale(i, j));
      expect(Math.sign(scale(i, j) - 1)).toEqual(0 - Math.sign(scale(j, i) - 1));
    }
});
it('replays all runners through both opponents deterministically and awards only once', () => {
  expect(new Set(runners.map((r) => r.name)).size).toBe(200);
  expect(engines).toHaveLength(150);
  expect(courses).toHaveLength(100);
  for (const cap of runners) {
    let s = start({
      ...fresh(),
      runner: cap.id,
      course: cap.id % 100,
      engine: cap.id % 150,
      size: [3, 5, 10, 20, 40][cap.id % 5],
    });
    const stale = plan(s, 0);
    expect(advance(s)).toEqual(resolve(s, stale, plan(s, 1)));
    s = advance(s);
    expect(resolve(s, stale, plan(s, 1))).toBe(s);
    for (let j = 0; j < 18 && s.game.winner === null; j++) s = advance(s);
    expect(s.game.winner).not.toBeNull();
    expect(advance(s)).toBe(s);
  }
});
