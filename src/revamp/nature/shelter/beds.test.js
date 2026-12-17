import { describe, expect, it } from 'vitest';
import { fresh, loadField } from '../field.js';
import { advance, care, pair, pasture, canRest, reason } from '../herd.js';
import { staff } from '../circuit/league.js';
import { attach } from '../calendar.js';
import { loft, nextVisit, manage, homePicture } from './beds.js';
import { roundSeason, pedigree, preference, planBeds, recordOf, tomorrowBonus } from './habits.js';
const process = (p, kind, type, id) => manage(p, kind, { type, id });
const visit = (p, kind, n) => {
  let state = process(p, kind, 'focus', n),
    v;
  for (let j = 0; j < 9; j++) {
    v = nextVisit(state, kind, n);
    if (v.step === 'rest') return state;
    const id =
      v.step === 'move'
        ? v.details.seat
        : v.step === 'fit'
          ? v.details.feature
          : v.step === 'care'
            ? v.task
            : null;
    let old = state;
    state = process(state, kind, v.step, id);
    if (state === old) throw Error([kind, p.day, n, v.step, id, 'stuck'].join(' '));
  }
  throw Error('More than eight moves for one animal');
};
const reload = (p, kind) =>
  loadField({ getItem: () => JSON.stringify({ ...fresh(), pastures: { [kind]: p } }) }).pastures[
    kind
  ];
const settled = (p, kind = 0) => p.herd.reduceRight((q, a) => visit(q, kind, a.id), p);
const morning = (p) => advance({ ...p, prepared: true });
const outdoor = (p) => [0, 1, 2].reduce((s, k) => care(s, k), p);
describe('evenings at home', () => {
  it('makes a place for every resident through four seasons and three generations in every home', () => {
    let variation = false;
    for (let k = 0; k < 7; k++) {
      let p = { ...pasture(), houseDay: 0 };
      for (let day = 0; day < 30; day++) {
        p = { ...p, houseDay: day };
        const plan = planBeds(p, k);
        expect(new Set(plan).size).toBe(p.herd.length);
        expect(plan.every((id) => id >= 0 && id < 8)).toBe(true);
        for (const a of p.herd) {
          if (p.day - a.born < 3) expect(plan[a.id] + 4).toBe(plan[a.parents[0]]);
          const q = pedigree(p, k);
          const info = q[a.id];
          variation ||= info.variation;
          a.parents.forEach((parent, i) => expect(q[parent].marks).toContain(info.raw[i]));
          expect(info.marks).toContain(info.shows);
          expect(info.variation).toBe(info.raw[1] !== info.marks[1]);
        }
        p = settled(p, k);
        const image = homePicture(p, k);
        expect(image.items.filter(Boolean)).toHaveLength(p.herd.length);
        expect(image.items.filter(Boolean).every((i) => i.fed && i.bed && i.rested)).toBe(true);
        for (let a of p.herd) {
          expect(nextVisit(p, k, a.id).step).toBe('rest');
          expect(recordOf(p, a).count).toBe(day - Math.max(0, a.born) + 1);
        }
        p = { ...reload(p, k), prepared: true };
        const parents = new Map([
          [0, [0, 3]],
          [2, [1, 2]],
          [7, [4, 5]],
          [9, [0, 2]],
        ]).get(day);
        if (parents) {
          expect(reason(p, ...parents)).toBe('');
          p = pair(p, ...parents);
        }
        expect(canRest(p)).toBe(true);
        p = morning(p);
        expect(tomorrowBonus(p, p.herd[0])).toBe(day >= 21 ? 2 : 1);
      }
      expect(p.herd).toHaveLength(8);
      expect(p.herd[6].family).toHaveLength(7);
      expect(recordOf(p, p.herd[6]).kept & 1).toBe(1);
      expect(recordOf(p, p.herd[0]).seasons).toBe(15);
      expect(p.herd.every((a) => a.trust <= 30)).toBe(true);
    }
    if (!variation) {
      for (let i = 0; i < 100; i++) {
        let q = { ...pasture(), day: i };
        q = advance({ ...outdoor(q), prepared: true, expecting: { parents: [1, 2], due: i + 1 } });
        variation ||= pedigree(q, 1)[4].variation;
      }
    }
    expect(variation).toBe(true);
  });
  it('retains a free arrangement after day changes, even for a birth and a missing fitting', () => {
    let p = { ...pasture(), houseDay: 6 };
    p = process(p, 2, 'style', 3);
    p = process(p, 2, 'light', 2);
    p = process(p, 2, 'move', 6);
    p = process(p, 2, 'fabric', 1);
    p = process(p, 2, 'fit', 3);
    p = pair({ ...outdoor(p), prepared: true }, 0, 2);
    p = morning(morning(outdoor(morning(p))));
    expect(p.herd).toHaveLength(5);
    const q = loft(reload(p, 2), 2);
    expect(q.order).toEqual([4, 1, 2, 3, null, null, 0, null]);
    expect(q.fabric[6]).toBe(1);
    expect(q.furnishing[6]).toBe(3);
    expect([q.style, q.light]).toEqual([3, 2]);
    p = {
      ...p,
      loft: { ...p.loft, order: [0, 0, -1, 8, 2, 1, 1], furnishing: [-1, 3, 99, null], light: 77 },
    };
    expect(loft(p, 2).order).toEqual([0, 3, 4, null, 2, 1, null, null]);
    expect(loft(p, 2).light).toBe(1);
    expect(loft(p, 2).furnishing.slice(0, 4)).toEqual([null, 3, null, null]);
    expect(canRest({ ...settled(p, 2), prepared: true })).toBe(true);
  });
  it('keeps already settled animals in place when a week changes in town between visits', () => {
    let p = visit(attach(pasture(), 6), 0, 2);
    const before = planBeds(p, 0);
    p = attach(p, 9);
    expect(p.day).toBe(0);
    expect(roundSeason(p)).toBe(0);
    expect(planBeds(p, 0)).toEqual(before);
    expect(preference(p, 0, p.herd[2]).seat).toBe(before[2]);
    expect(process(p, 0, 'move', 0)).toBe(p);
    expect(process(p, 0, 'fit', 1)).toBe(p);
    let q = process(p, 0, 'focus', 1);
    expect(process(q, 0, 'move', before[2])).toBe(q);
    expect(process(q, 0, 'care', 1)).toBe(q);
    expect(process(q, 0, 'tuck', 1)).toBe(q);
    expect(process(q, 0, 'care', -1)).toBe(q);
    expect(process(q, 0, 'move', 99)).toBe(q);
    q = settled(q);
    expect(attach({ ...q, prepared: true }, 10).day).toBe(1);
  });
  it('pays the league benefit once for the next care day and never offers it to visitors or idle saves', () => {
    let p = settled(pasture());
    const a = p.herd[0];
    expect(tomorrowBonus(p, a)).toBe(0);
    expect(visit(p, 0, 0)).toEqual(p);
    p = outdoor(morning(p));
    const s = { ...fresh(), pastures: { 0: p } };
    const base = staff(s, 0, 0, 4);
    p.herd[0] = { ...p.herd[0], nights: null };
    expect(staff(s, 0, 0, 4).capacity + 1).toBe(base.capacity);
    expect(staff(s, 0, -1, 4).local).toBe(true);
    const later = morning(p);
    expect(tomorrowBonus(later, later.herd[1])).toBe(0);
  });
});
