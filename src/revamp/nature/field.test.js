import { it, expect } from 'vitest';
import { SPECIES } from './species.js';
import {
  fresh,
  track,
  encounter,
  land,
  restore,
  activeFriend,
  careFor,
  insects,
  displayFish,
  excavate,
  fossils,
  sweep,
  conditions,
} from './field.js';
it('lets players find every species with a precise, repeatable cast', () => {
  expect(SPECIES).toHaveLength(300);
  for (const k of [0, 1]) expect(new Set(SPECIES.map((row) => row[k])).size).toBe(300);
  let s = fresh();
  for (let i = 0; i < 300; i++) {
    s = track(s, i);
    const r = encounter(s);
    expect(r.id).toBe(i);
    expect(sweep((r.centre * 20) / r.speed, r)).toBe(r.centre);
    s = land(s, r, r.centre)[0];
    expect(s.guide[i].trophy).toBe(true);
  }
  expect(Object.keys(s.guide)).toHaveLength(300);
  expect(s.tank).toHaveLength(6);
  expect(displayFish(s, 220).tank).toEqual([1, 2, 3, 4, 5, 220]);
  expect(displayFish(s, 0).tank).toHaveLength(5);
});
it('changes conditions on a missed lift, retains the target and limits care to needs', () => {
  let s = track(fresh(), 222);
  const r = encounter(s);
  expect(careFor(s, 0)).toBe(s);
  let missed = land(s, r, r.centre + r.tolerance + 1)[0];
  expect(conditions(missed)).not.toEqual(conditions(s));
  expect(missed.target).toBe(222);
  expect(missed.guide).toEqual({});
  const fed = careFor(missed, 0);
  expect(activeFriend(fed)).toBe(true);
  expect(encounter(fed).tolerance).toBe(encounter(missed).tolerance + 5);
  let sheep = { ...fed, friend: 2 };
  sheep = careFor(land(sheep, encounter(sheep), 0)[0], 0);
  expect(restore(sheep).tended[sheep.site]).toBe(2);
  expect(restore(restore(restore(sheep))).tended[sheep.site]).toBe(4);
});
it('allows all insects to be released and fossils found without duplicate records', () => {
  let s = fresh();
  for (let site = 0; site < 6; site++) {
    s = { ...s, site };
    for (let i = 0; i < 10; i++) {
      const r = encounter(s, true);
      s = land(s, r, r.centre)[0];
    }
  }
  expect(s.bugs.length).toBe(insects.length);
  for (let i = 0; i < fossils.length; i++) for (let j = 0; j < 16; j++) s = excavate(s, j)[0];
  expect(s.excavated.length).toBe(fossils.length);
});
it('counts three casts including a miss, keeps the record and leaves free fishing untouched', () => {
  let s = { ...fresh(), contest: [] };
  const r = encounter(s);
  s = land(s, r, 0)[0];
  expect(s.contest).toEqual([0]);
  for (let i = 0; i < 4; i++) {
    const cast = encounter(s);
    s = land(s, cast, cast.centre)[0];
  }
  expect(s.contest).toEqual([0, 100, 100]);
  expect(s.records[0]).toBe(200);
  expect(track(s, 151).contest).toBeNull();
});
