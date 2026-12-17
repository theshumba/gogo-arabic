import { it, expect } from 'vitest';
import { page, step } from './walk.js';
import { quotation, sceneState, targets } from './actions.js';
import { isEpisodes } from './archive.js';
import { books } from './stories/index.js';
const s = (n, route, stage = 0) => {
  const id = 'STO-OAS-' + n;
  return { v: 1, active: id, records: { [id]: { route, stage } } };
};
it('the loaf stays selectable when Fatima switches it away from the nearest hand', () => {
  const id = 'STO-OAS-1',
    scene = (flip) => sceneState(books[id], '00', 2, 0, flip);
  const before = targets(id, 2, scene(false)),
    after = targets(id, 2, scene(true));
  expect(before[0]).toEqual(after[1]);
  expect(before[0][0]).toBeGreaterThan(after[0][0]);
  expect(page(s(1, '000000010')).answers[0].effect).toContain('Hassan got the crust');
});
it('the wheat must be found before the last stone moves', () => {
  const room = s(3, '00000', 1);
  expect(step(room, 'talk', 0)).toBe(room);
  const low = step(room, 'item', 0);
  expect(page(low).action.ready).toBe(true);
  expect(step(low, 'item', 0)).toBe(low);
  const permission = step(low, 'talk', 0);
  expect(page(permission).action.ready).toBe(false);
  const high = step(permission, 'item', 0);
  expect(page(high).action.ready).toBe(true);
});
it('telling Maryam changes the actual quote to recognise, with the other two choices keeping the same price', () => {
  const a = '0000000000',
    b = '0000010000',
    c = '0000020000';
  expect(quotation(a)).toEqual(quotation(c));
  expect(quotation(a)).not.toEqual(quotation(b));
  const first = s(4, a),
    second = s(4, b);
  const old = page(first).action.next;
  expect(step(first, 'item', old)).not.toBe(first);
  expect(step(second, 'item', old)).toBe(second);
});
it('Hafsa follows the spoken direction, requiring a warning that fits it', () => {
  const initial = s(6, '00000');
  const pointed = step(initial, 'item', 1);
  expect(page(pointed).answers[0].effect).toContain('sand in her shoes');
  const spoken = step(pointed, 'talk', 0);
  expect(step(spoken, 'talk', 1)).toBe(spoken);
  expect(isEpisodes(step(spoken, 'talk', 2))).toBe(true);
  expect(isEpisodes(s(6, '0000001'))).toBe(false);
});
it('the class has a different answer for a person who left the room', () => {
  const seat = s(5, '00000');
  const away = s(5, '00002');
  expect(page(seat).answers[0].effect).not.toBe(page(away).answers[0].effect);
  expect(page(away).answers[0].effect).toContain('doorway');
});
