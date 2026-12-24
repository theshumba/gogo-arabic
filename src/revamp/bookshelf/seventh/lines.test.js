import { it, expect } from 'vitest';
import { strings, hands, sourceOf, route, closest, sources } from './lines.js';
import { checkHarakat, checkMechanical } from '../../../../scripts/revamp/check-arabic.mjs';

it('keeps forty distinct copyists’ slips behind four workshop copies', () => {
  expect(strings.map((s) => s.length)).toEqual([10, 10, 10, 10]);
  expect(strings.map((s) => s[0].name)).toEqual(['Lubna', 'Sulayman', 'Nuha', 'Abu Hind']);
  for (const k of ['name', 'ar', 'en']) expect(new Set(hands.map((h) => h[k])).size).toBe(40);
  const lines = [...hands, ...sources.replies].map((p, id) => ({ text: p.ar, id }));
  expect([...Object.values(checkHarakat(lines)).flat(), ...checkMechanical(lines)]).toEqual([]);
  expect(route(4)).toEqual(['Ghanim', 'Lubna', 'Rabab']);
  expect(route(9)).toEqual(['Ghanim', 'Lubna', 'Marwan']);
  expect(route(24)).toEqual(['Ghanim', 'Nuha', 'Ruqayya']);
  expect(route(34)).toEqual(['Ghanim', 'Abu Hind', 'Salim']);
  expect(sourceOf(30)).toBe(-1);
  for (const n of [-1, 40, '0', null, 1.5]) {
    expect(closest(n, 0)).toBe(null);
    expect(route(n)).toEqual([]);
  }
});
it('gives a single consistent answer for every pair of different books in either order', () => {
  const swap = { first: 'second', second: 'first', siblings: 'siblings', more: 'more' };
  const count = { first: 0, second: 0, siblings: 0, more: 0 };
  for (let a = 0; a < 40; a++)
    for (let b = 0; b < 40; b++) {
      const k = closest(a, b);
      if (a === b) {
        expect(k).toBe(null);
        continue;
      }
      expect(closest(b, a)).toBe(swap[k]);
      const s = route(a),
        t = route(b);
      expect(k).toBe(
        s.at(-1) === t.at(-2)
          ? 'first'
          : s.at(-2) === t.at(-1)
            ? 'second'
            : s.at(-2) === t.at(-2)
              ? 'siblings'
              : 'more'
      );
      count[k]++;
    }
  expect(count).toEqual({ first: 36, second: 36, siblings: 300, more: 1188 });
  expect(new Set(sources.visits.map((v) => closest(...v)))).toEqual(
    new Set(sources.replies.map((r) => r.kind))
  );
  expect(sources.hints.length).toBe(sources.visits.length);
});
