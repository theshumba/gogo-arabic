import { it, expect } from 'vitest';
import { fresh } from '../field.js';
import { pasture, care, advance } from '../herd.js';
import { paddockIds } from '../companion.js';
import { updateCare } from '../wildlife.js';
import { staff, resumed, start, restInfo } from './league.js';
import {
  practiceMap,
  readLesson,
  openLesson,
  plan,
  closeLesson,
  call,
  rewind,
  success,
} from './school.js';
function roster(kind) {
  const daily = (p) => [0, 1, 2].reduce((q, i) => care(q, i), { ...p, prepared: true });
  const pen = daily(advance(daily(pasture())));
  return updateCare({ ...fresh(), pastures: { [kind]: pen } }, paddockIds[kind], (a) => a);
}
function pass(s, kind, term, day) {
  const sheet = practiceMap(kind, term);
  const before = openLesson(s, kind, 0, term, day);
  const route = plan(sheet, readLesson(before));
  let next = before;
  for (const pair of route) next = call(next, day, ...pair);
  const r = readLesson(JSON.parse(JSON.stringify(next)));
  expect(success(sheet, r)).toBe(true);
  expect(r.route).toHaveLength(sheet.best);
  return closeLesson(next);
}
it('gives all seven domestic species four navigable training routes, with no work for young animals', () => {
  for (let kind = 0; kind < 7; kind++) {
    let s = roster(kind);
    for (let term = 0; term < 4; term++) s = pass(s, kind, term, term);
    const partner = staff(s, kind, 0, 7);
    expect(partner.signals).toEqual([true, true, true, true]);
    expect(partner.capacity).toBeGreaterThan(staff(roster(kind), kind, 0, 7).capacity);
    expect(restInfo(resumed(start(s, 0, kind, kind, 0, 7))).cost).toBe(0);
    expect(s.pastures[kind].herd[0].trust).toBe(10);
  }
  const s = roster(0);
  s.pastures[0].herd[0].born = 1;
  expect(openLesson(s, 0, 0, 0, 1)).toBe(s);
});
it('permits review but limits new lessons per household day and lets mistakes be undone', () => {
  const s = roster(2);
  const first = pass(s, 2, 2, 3);
  expect(openLesson(first, 2, 0, 0, 3)).toBe(first);
  const review = pass(first, 2, 2, 3);
  expect(review.pastures[2].herd[0].trust).toBe(7);
  const next = openLesson(review, 2, 0, 0, 4);
  const step = plan(practiceMap(2, 0), readLesson(next))[0];
  const moved = call(next, 4, ...step);
  expect(rewind(moved)).toEqual(next);
});
