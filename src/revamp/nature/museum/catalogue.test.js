import { describe, it, expect } from 'vitest';
import { display, records, where, saveRoom, museumTotals, walk } from './catalogue.js';
import { challenge, labels, cards } from './visitors.js';
import { plan, outings } from './tours.js';
import { pressPlot, beforeGate } from './plants.js';
import {
  fresh,
  loadField,
  track,
  excavate,
  encounter,
  land,
  sandCandidates,
  sandClues,
} from '../field.js';
import { SPECIES } from '../catalogue.js';
import { followBug, insects } from '../insects.js';
import { rotate, pieces } from '../rubbings.js';
import { selectSite, plant, waterGarden, harvest, compost, tide } from '../wildlife.js';
import { newFarm, normalizeFarm, step } from '../../life/farm.js';
import { wildNodes } from '../../life/gardens.js';
import { checkHarakat, checkMechanical } from '../../../../scripts/revamp/check-arabic.mjs';
const reload = (s) => loadField({ getItem: () => JSON.stringify(s) });
function dig(s) {
  for (let j = 0; j < 6; j++) {
    for (let n = 0; s.excavated.length === j && n < 16; n++) {
      const possible = sandCandidates(s);
      const tile = n === 0 ? 0 : possible.at(-1);
      const next = excavate(s, tile)[0];
      expect(next).not.toBe(s);
      if (next.excavated.length === s.excavated.length) {
        const distance = sandClues(next)[tile];
        expect(distance).toBeGreaterThan(0);
        expect(sandCandidates(next).length).toBeLessThan(possible.length);
        expect(excavate(next, tile)[0]).toBe(next);
      }
      s = reload(next);
    }
    expect(s.excavated.at(-1)).toEqual(j);
    for (let k = 0; k < 4; k++) for (let i = 0; i < 3 && pieces(s, j)[k]; i++) s = rotate(s, j, k);
    expect(s.reserve.rubbings.at(-1)).toBe(j);
  }
  return s;
}
function gather() {
  let farm = newFarm();
  for (let n = 0; n < 4; n++) {
    if (n) for (let j = 0; j < 7; j++) farm = step(farm, { type: 'day' })[0];
    for (let i = 0; i < 6; i++) {
      const key = pressPlot(farm, i);
      const name = wildNodes[farm.Wilds[key].item].foods[n];
      const previous = farm.crops[name] || 0;
      const act = { type: 'forage', place: 'Wilds', i: key };
      const next = step(farm, act)[0];
      expect(next.pressed[i * 4 + n]).toBe(farm.day);
      expect(next.crops[name]).toBe(previous + 2);
      expect(step(next, act)[0]).toBe(next);
      expect(farm.pressed?.[i * 4 + n]).toBeUndefined();
      farm = normalizeFarm(next);
    }
  }
  return farm;
}
function shore(s, site) {
  let next = selectSite(s, site);
  for (let j = 0; j < 4; j++) {
    const ready = tide(waterGarden(compost(plant(next, 0, j), 0)));
    next = harvest(ready, 0);
  }
  return next;
}
function record(s, bug) {
  const round = encounter(s, bug);
  return land(s, round, round.centre)[0];
}
describe('Six windows', () => {
  it('keeps clues in a drawer on reload and rejects impossible moves and damaged turns', () => {
    const s = fresh();
    expect(sandClues(s)).toEqual({});
    for (const k of ['4', null, undefined, -1, 16, 0.2]) expect(excavate(s, k)[0]).toBe(s);
    const half = excavate(s, 0)[0];
    expect(sandClues(reload(half))).toEqual({ 0: 2 });
    expect(sandCandidates(half)).toEqual([2, 5, 8]);
    const broken = reload({
      ...s,
      excavated: [0, 3, 0, 7],
      bugs: [1, 2, 1, 111, -1],
      dig: [null, 444, 14, 0, 0],
      reserve: { ...s.reserve, turns: { 0: [1, 2, 3, 9] }, rubbings: [3, 8] },
    });
    expect(broken).toMatchObject({
      excavated: [0],
      bugs: [1, 2],
      dig: [0],
      reserve: { turns: {}, rubbings: [] },
    });
    const filled = dig(s);
    expect(excavate(filled, 5)[0]).toBe(filled);
    expect(reload(filled)).toEqual(filled);
  });
  it('keeps 24 seasonal impressions in the normal pantry with safe old records', () => {
    const farm = gather();
    expect(Object.keys(farm.pressed)).toHaveLength(24);
    expect(museumTotals(fresh(), farm).prints).toBe(24);
    expect(museumTotals(fresh(), { ...farm, pressed: undefined }).prints).toBe(0);
    for (let site = 0; site < 6; site++) expect(beforeGate('press-' + site)).toBe(site);
    for (let n of ['home', null, 'press-6', 'press-00', 'press-5string', 0, {}])
      expect(beforeGate(n)).toBeNull();
    const bad = normalizeFarm({
      ...farm,
      pressed: { 0: 99, 1: null, 3: 1, 4: 2, '08': 1, 500: 1 },
    });
    expect(bad.pressed).toEqual({ 4: 2 });
  });
  it('uses each field record once and supports two saved school visits in each room', () => {
    let s = dig(fresh());
    const farm = gather();
    for (let id = 0; id < SPECIES.length; id++) s = record(track(s, id), false);
    for (let id = 0; id < insects.length; id++) s = record(followBug(s, id), true);
    for (let i = 0; i < 6; i++) s = shore(s, i);
    const complete = museumTotals(s, farm);
    expect(complete.rooms.flatMap((r) => r.sources[1])).toHaveLength(360);
    expect(complete.rooms.flatMap((r) => r.sources[2])).toHaveLength(40);
    expect(complete.rooms.flatMap((r) => r.sources[4].filter((v) => v.id < 4))).toHaveLength(24);
    const old = JSON.stringify(farm);
    for (let site = 0; site < 6; site++) {
      const act = (cmd) => (s = saveRoom(s, farm, site, cmd));
      const view = () => display(s, farm, site);
      act({ type: 'enter' });
      expect(where(s)).toBe(site);
      const initial = view();
      for (const list of initial.sources) {
        for (const item of list) {
          const { id, kind } = item;
          const { picks } = challenge(site, kind, id);
          expect(new Set(picks).size).toBe(3);
          expect(picks).toContain(kind);
          expect(
            saveRoom(s, farm, site, { type: 'attach', kind, id, answer: (kind + 1) % 5 })
          ).toBe(s);
          act({ type: 'attach', kind, id, answer: kind });
          expect(view().labels[kind]).toEqual(item);
        }
      }
      act({ type: 'swap', kind: 4, slot: 0 });
      const original = view().room.order;
      for (let id = 0; id < 2; id++) {
        act({ type: 'invite', id });
        expect(view().guest).toEqual(plan(site, id));
        expect(saveRoom(s, farm, site, { type: 'store', kind: 0 })).toBe(s);
        for (let n = 0; n < 5; n++) {
          const { cases } = view();
          const hint = walk(site, id, cases);
          if (!hint) break;
          expect(saveRoom(s, farm, site, { type: 'welcome', id })).toBe(s);
          act({ type: 'swap', kind: cases[hint.from], slot: hint.to });
          if (n === 0) {
            const page = view();
            s = reload(s);
            expect(view()).toEqual(page);
          }
        }
        expect(view().cases).toEqual(plan(site, id).order);
        act({ type: 'welcome', id });
        expect(view().room.order).toEqual(original);
        expect(saveRoom(s, farm, site, { type: 'welcome', id })).toBe(s);
      }
    }
    expect(museumTotals(reload(s), farm)).toMatchObject({ cases: 30, prints: 24, tickets: 12 });
    expect(JSON.stringify(farm)).toEqual(old);
  }, 20000);
  it('cannot borrow from other rooms, missing specimens or altered records', () => {
    const farm = newFarm(),
      s = record(fresh(), false);
    const item = records(s, farm, 0)[1][0];
    expect(saveRoom(s, farm, 1, { ...item, type: 'attach', answer: 1 })).toBe(s);
    for (const cmd of [
      null,
      { type: 'swap', kind: 9, slot: 0 },
      { type: 'invite', id: 0 },
      { type: 'lamp', id: 3 },
      { type: 'welcome', id: 0 },
    ])
      expect(saveRoom(s, farm, 1, cmd)).toBe(s);
    const wrong = reload({
      ...s,
      reserve: {
        ...s.reserve,
        halls: {
          site: 63,
          rooms: {
            0: {
              light: -1,
              order: [1, 1, 2, 3, 4],
              focus: 7,
              shown: [0, -1, 3, null, 4],
              tickets: ['x', 2],
              visit: 0,
            },
          },
        },
      },
    });
    expect(display(wrong, farm).room).toEqual(display(fresh(), farm).room);
  });
  it('keeps the twelve visits distinct and marked for draft reading', () => {
    const pages = outings.flat();
    expect(new Set(pages.map((v) => v[1].join(''))).size).toBe(12);
    const lines = [...cards.flat().map((a) => a[0]), ...labels, ...pages.map((v) => v[3])].map(
      (text, id) => ({ text, id })
    );
    expect(new Set(lines.map((v) => v.text)).size).toBe(47);
    expect(checkMechanical(lines)).toEqual([]);
    expect(Object.values(checkHarakat(lines)).flat()).toEqual([]);
  });
});
