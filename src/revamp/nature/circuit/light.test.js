import { it, expect } from 'vitest';
import { WORDS } from '../../../data/opening/learning.js';
import { blankZone } from '../wildlife.js';
import { fresh, encounter, track } from '../field.js';
import { SPECIES } from '../catalogue.js';
import { selectedTank, setTank } from '../aquarium.js';
import { gear, surveyZone } from '../beds.js';
import {
  opening,
  focus,
  undo,
  print,
  activeLens,
  lensHint,
  caption,
  glassSummary,
  projected,
} from './light.js';
import { lensCount } from './lensBenefit.js';
const restore = (s) => JSON.parse(JSON.stringify(s));
const record = {
  count: 3,
  best: 92,
  last: { weather: 'shams', tide: 'Rising', rig: 1, score: 85 },
};
function snapshot(s, i) {
  return setTank({ ...s, guide: { ...s.guide, [i]: record } }, [i]);
}
function solve(s, slot = 0) {
  let next = opening(s, slot),
    lens = activeLens(next);
  const expected = lens.sheet.shortest;
  for (let n = 0; n < 40 && !lens.ready; n++) {
    const hint = lensHint(lens);
    expect(hint).toBeTruthy();
    next = focus(next, hint.dir, hint.brake);
    lens = activeLens(next);
  }
  expect(lens.state.moves).toBe(expected);
  expect(lens.ready).toBe(true);
  const clue = caption(lens);
  expect(WORDS[clue.label]?.ar).toBeTruthy();
  expect(print(next, 'nonsense')).toBe(next);
  return print(next, clue.label);
}
it('practice has no trophy or conservation reward and no change to catches', () => {
  const s = fresh(),
    p = solve(s);
  expect(projected(p).practice).toBe(true);
  expect(glassSummary(p, 0).done).toHaveLength(0);
  expect(p.guide).toEqual(s.guide);
  expect(p.reserve.zones).toEqual({});
});
it('every real survey can appear behind each of the three windows at any tide', () => {
  for (let i = 0; i < SPECIES.length; i++) {
    const s = snapshot(fresh(), i);
    for (let j = 0; j < 3; j++) {
      s.reserve.tankIndex = j;
      const lens = activeLens(opening(setTank(s, [i]), 0));
      expect(lens.sheet.shortest).toBeGreaterThan(0);
      expect(lens.sheet.sparks).toHaveLength(j === 1 ? 3 : 2);
      expect(lens.profile.fish).toBe(i);
    }
  }
}, 30000);
it('undo and restoration preserve the moving estuary and free guide', () => {
  const s = fresh();
  s.reserve.tankIndex = 2;
  const before = opening(snapshot(s, 18), 0);
  const l = activeLens(before),
    hint = lensHint(l);
  const moved = focus(before, hint.dir, hint.brake);
  expect(activeLens(restore(moved))).toEqual(activeLens(moved));
  expect(undo(moved)).toEqual(before);
  expect(
    activeLens({ ...s, reserve: { ...s.reserve, circuit: { glass: { session: { tank: -1 } } } } })
  ).toBeNull();
  const win = solve(s);
  expect(activeLens(win)).toBeNull();
});
it('frames unique subjects, calms pressure once, grows the gallery and changes fishing', () => {
  const s = fresh();
  s.reserve.zones[0] = { ...blankZone(), pressure: 6 };
  const ids = SPECIES.map((a, n) => n).filter((i) => gear(i).site === 0 && surveyZone(i) === 0);
  const one = solve(snapshot(s, ids[0]));
  expect(one.reserve.zones[0].pressure).toBe(5);
  expect(solve(one).reserve.zones[0].pressure).toBe(5);
  const two = solve(snapshot(one, ids[1])),
    three = solve(snapshot(two, ids[2]));
  expect(lensCount(three, ids[3])).toBe(3);
  expect(lensCount(three, 1)).toBe(0);
  expect(glassSummary(three, 0).best).toBe(3);
  expect(selectedTank(three)).toEqual([ids[2]]);
  const w = track(three, ids[3]);
  expect(encounter(w).tolerance).toBe(
    encounter({ ...w, reserve: { ...w.reserve, circuit: null } }).tolerance + 1
  );
});
