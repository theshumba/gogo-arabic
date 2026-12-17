import { it, expect } from 'vitest';
import { at, stops, covers, layouts, pier, frame } from './spans.js';
import {
  progress,
  observe,
  question,
  countFinished,
  patrol,
  safePath,
  list,
  ready,
} from './patrol.js';
import { teams } from './benefit.js';
import { notes } from './notes.js';
import { fresh, storageKey, loadField, restore } from '../field.js';
import {
  zone,
  selectTrail,
  entries,
  trace,
  environment,
  plant,
  waterGarden,
  changeZone,
  finishVisit,
  invite,
  prepareRelease,
  wildlife,
  tide,
  cleanBank,
  animalId,
  isDomestic,
  homeOf,
} from '../wildlife.js';
function approve(state) {
  const id = animalId(state),
    n = notes[id];
  let s = state;
  for (let i = 0; i < 2; i++) {
    const [k] = n.signs[i];
    expect(observe(s, 'sign', (k + 1) % 6)).toBe(s);
    s = observe(s, 'sign', k);
    expect(progress(s).marks).toEqual(n.signs.slice(0, i + 1).map(([idx]) => idx));
  }
  expect(observe(s, 'report', (n.answer + 2) % 3)).toBe(s);
  s = observe(s, 'report', n.answer);
  expect(observe(s, 'submit')).toBe(s);
  expect(observe(s, 'work', 0)).toBe(s);
  const { rec } = progress(s);
  expect(rec.step).toBe(3);
  let changes = 0;
  for (const i of stops(safePath(n))) {
    const next = observe(s, 'move', i);
    changes += Number(next !== s);
    s = next;
  }
  expect(changes).toBeGreaterThanOrEqual(2);
  expect(question(n, patrol(s).bits)).toBe(-1);
  return observe(s, 'submit');
}
function enter(s) {
  const id = animalId(s),
    profile = wildlife[id];
  for (const item of profile.route) [s] = trace(s, item);
  if (profile.report) {
    expect(zone(s).step).toBe('report');
    [s] = trace(s, 'keeper');
    s = prepareRelease(s);
  }
  return finishVisit(invite(s, profile.invite));
}
function saved(s) {
  return loadField({ getItem: (key) => (key === storageKey ? JSON.stringify(s) : null) });
}
it('gives each of the twelve real animals one possible crossing without any overlap', () => {
  expect(list).toEqual(entries);
  expect(new Set(Object.values(notes).map((x) => x.title)).size).toBe(12);
  let police = 0;
  for (const id of list) {
    const n = notes[id],
      site = homeOf(id);
    const marks = n.signs.map(([k]) => k);
    expect(new Set(layouts[site]).size).toBe(6);
    expect(new Set([...marks, n.stop[0]].map((k) => k % 3)).size).toBe(3);
    let answers = [];
    for (let bits = 0; bits < 8; bits++) if (question(n, bits) === -1) answers.push(bits);
    expect(answers).toEqual([safePath(n)]);
    expect(covers(answers[0], n.stop[0])).toBe(true);
    marks.forEach((k) => expect(covers(answers[0], k)).toBe(false));
    for (const [slot, ar, en] of [...n.signs, n.stop]) {
      expect(ar.split(/\s+/g).filter((w) => !/[\u064b-\u0652]/.test(w))).toEqual([]);
      expect(en.toLowerCase()).toContain(at(site, slot).toLowerCase());
      const [x, y] = pier(site, slot);
      expect(x > 23 && x < frame[0] - 23 && y > 40 && y < frame[1] - 19).toBeTruthy();
    }
    expect(n.testimony).toHaveLength(3);
    for (const [ar] of n.testimony)
      expect(ar.split(/\s+/g).filter((w) => !/[\u064b-\u0652]/.test(w))).toEqual([]);
    if (wildlife[id].report) police++;
  }
  expect(police).toBe(4);
});
it('opens all twelve crossings on one old save after their trails, including every rescue and mixed garden', () => {
  let s = fresh();
  for (const id of list) {
    s = selectTrail(s, id);
    const before = structuredClone(s);
    let next = approve(s);
    expect(s).toEqual(before);
    s = saved(next);
    expect(progress(s).step).toBe(4);
    expect(observe(s, 'work', 1)).toBe(s);
    s = restore(restore(s));
    if (environment(s).mix === 0) {
      s = plant(plant(s, 0, 0), 1, 1);
      s = tide(waterGarden(s));
      s = tide(waterGarden(s));
    }
    s = enter(s);
    expect(ready(s).every((x) => x.done)).toBe(true);
    s = changeZone(s, { pressure: 8 });
    expect(observe(s, 'work', 0)).toBe(s);
    s = cleanBank(cleanBank(s));
    s = saved(observe(s, 'work', Number(isDomestic(id))));
    expect(progress(s).step).toBe(5);
    expect(progress(s).later).toBe(false);
    if (!isDomestic(id)) expect(s.reserve.helpers[id]).toBeUndefined();
    const other = selectTrail(s, list[(list.indexOf(id) + 2) % list.length]);
    expect(progress(selectTrail(tide(other), id)).later).toBe(false);
    s = tide(s);
    expect(progress(s).later).toBe(true);
  }
  expect(countFinished(s)).toBe(12);
});
it('reduces disturbance and waters planted beds on the fourth outing only at the covered shore', () => {
  let s = approve(fresh());
  s = enter(restore(s));
  s = observe(s, 'work', 0);
  expect(teams(s)).toEqual([1, 0]);
  s = selectTrail(s, 'frog');
  s = plant(restore(s), 0, 0);
  for (let i = 0; i < 2; i++) s = tide(waterGarden(s));
  s = enter(approve(s));
  s = observe(s, 'work', 1);
  expect(teams(s)).toEqual([1, 1]);
  s = plant(s, 1, 2);
  for (let j = 0; j < 4; j++) s = tide(s, { outing: true });
  expect(zone(s).pressure).toBe(3);
  expect(zone(s).plots[1]).toEqual([2, 1, false]);
  s = observe(s, 'work', 0);
  expect(teams(s)).toEqual([2, 0]);
  for (let j = 0; j < 2; j++) s = tide(s, { outing: true });
  expect(zone(s).pressure).toBe(4);
  expect(zone(s).plots[1]).toEqual([2, 1, false]);
  expect(teams(selectTrail(s, 'goose'))).toEqual([0, 0]);
});
it('keeps progress separate on either trail and blocks malformed records or an active race', () => {
  const a = observe(fresh(), 'sign', 0);
  const b = selectTrail(a, 'frog');
  expect(patrol(b).step).toBe(0);
  expect(patrol(selectTrail(b, 'duck'))).toBeDefined();
  expect(patrol(selectTrail(b, 'duck')).step).toBe(1);
  const s = changeZone(a, { lap: { steps: 1 } });
  expect(observe(s, 'sign', 4)).toBe(s);
  const broken = structuredClone(a);
  broken.reserve.crossings.duck = { step: 5, bits: 13, shift: 7 };
  expect(patrol(broken).step).toBe(3);
  expect(teams(broken)).toEqual([0, 0]);
});
