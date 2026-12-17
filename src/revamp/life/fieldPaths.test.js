import { expect, it } from 'vitest';
import { newFarm, normalizeFarm, step } from './farm.js';
import { fieldEffects, walks, today, tiles, nextTo, continuous } from './fieldMarks.js';
import {
  changeLine,
  sample,
  request,
  lineOk,
  bestNext,
  locationWords,
  reached,
} from './fieldPaths.js';
import { activeFields } from './seasonWork.js';
import { growth, plant, inspectBed, ready } from './gardens.js';
import { seedBank } from './catalog.js';

const sleep = (f) => step(f, { type: 'day' })[0];
function play(f, p, o = {}) {
  return step(f, { ...p, type: 'fieldPath', leaf: sample(p).correct, ...o })[0];
}
const reload = (f) => normalizeFarm(JSON.parse(JSON.stringify(f)));
it('lays reachable requests over the planted fields in every season and every weather', () => {
  let checks = 0;
  const f = newFarm();
  for (let day = 1; day <= 77; day++) {
    f.day = day;
    for (const place of activeFields)
      for (const kind of walks) {
        const p = request(f, place, kind);
        if (place === 'Pasture' && kind === 'bloom') {
          expect(p.supply).toBe('Hive');
          continue;
        }
        expect(p.path.length).toBeGreaterThan(1);
        expect(lineOk(p, p.path)).toBe(true);
        expect(reached(f, p, p.path)).toContain(p.end);
        expect(locationWords(p).at(-1)[2]).toBe(p.end);
        expect(p.limit).toBe(
          p.path.length +
            ((day % 11 === 5 && kind === 'water') || (day % 11 === 0 && kind === 'water') ? 0 : 2)
        );
        let walk = [p.start];
        for (let i = 0; i < 20 && walk.at(-1) !== p.end; i++) {
          const n = bestNext(p, walk);
          if (n == null) throw Error([day, place, kind, p.path, walk].join(' '));
          walk = changeLine(p, walk, n)[0];
        }
        expect(lineOk(p, walk)).toBe(true);
        checks++;
      }
  }
  expect(checks).toBe(847);
});
it('waters a bent route in a dry field, leaves the rest dry, then retires it', () => {
  const f = newFarm();
  f.day = 3;
  const a = plant('Orange'),
    b = plant('Lemon');
  a.wet = b.wet = false;
  f.Garden = { 0: { item: 'Irrigation' }, 6: a, 19: b };
  const p = request(f, 'Garden', 'water');
  const n = play(f, p);
  expect(n).not.toBe(f);
  const other = p.end === 6 ? 19 : 6;
  expect(growth(reload(n), p.end)).toMatchObject({ carried: true, irrigated: true, watered: true });
  expect(growth(n, other).watered).toBe(false);
  expect(play(n, p)).toBe(n);
  const morning = sleep(reload(n));
  expect(morning.Garden[p.end]).toMatchObject({ age: 1, wet: true });
  expect(morning.Garden[other]).toMatchObject({ age: 0, wet: false });
  expect(morning.fieldPaths).toBeUndefined();
  expect(growth(morning, p.end).carried).toBe(false);
  expect(sleep(morning).Garden[p.end].wet).toBe(false);
  expect(play(morning, p)).toBe(morning);
});
it('lets pollen travel only after a real flower, beyond the old one-step range', () => {
  const f = newFarm();
  f.Garden = {
    0: { item: 'Hive' },
    1: plant('Apple'),
    2: { item: 'Rose bed' },
    3: plant('Mint'),
    4: plant('Tomato'),
  };
  const p = request(f, 'Garden', 'bloom');
  expect(p.via).toBe(2);
  expect(p.end).not.toBe(1);
  const without = play(f, p, { path: [0, 5, 6, 7, 8, 3, ...(p.end === 4 ? [4] : [])] });
  expect(without).toBe(f);
  const n = reload(play(f, p));
  expect(growth(f, p.end).pollinated).toBe(false);
  expect(growth(n, p.end).pollinated).toBe(true);
  expect(growth(n, 1).gardenFlight).toBe(false);
  expect(growth(n, 2).gardenFlight).toBe(false);
  expect(sleep(n).Garden[p.end].pollinated).toBe(true);
  f.Garden[2].gathered = f.day;
  expect(request(f, 'Garden', 'bloom').supply).toBe('Garden flowers');
  expect(play(f, p)).toBe(f);
});
it('carries the crop bonus to the kitchen, but pays it just once', () => {
  const f = newFarm();
  f.Garden = {
    0: { item: 'Hive' },
    1: { item: 'Sunflowers' },
    4: plant('Tomato', seedBank.Tomato.days - 1),
  };
  const a = sleep(f),
    b = sleep(play(f, request(f, 'Garden', 'bloom')));
  expect(ready(a.Garden[4])).toBe(true);
  const harvest = (t) => step(t, { type: 'care', place: 'Garden', i: 4 })[0];
  const n = harvest(b);
  expect(n.crops.Tomato).toBe(harvest(a).crops.Tomato + 1);
  expect(harvest(n).crops.Tomato).toBe(n.crops.Tomato);
});
it('uses the actual warning from the field and checks leaf evidence before clearing it', () => {
  const f = newFarm();
  f.day = 5;
  f.Garden = { 4: plant('Apple'), 12: plant('Wheat') };
  const p = request(f, 'Garden', 'patrol'),
    s = sample(p);
  expect(new Set(s.choices.map((c) => c.n)).size).toBe(3);
  expect(p.end).toBe(4);
  expect(inspectBed(f, 'Garden', 4, 'Pests').pest).toBe(true);
  expect(play(f, p, { leaf: (s.correct + 1) % 3 })).toBe(f);
  const n = play(f, p);
  expect(inspectBed(n, 'Garden', 4, 'Pests').pest).toBe(false);
  expect(sleep(n).Garden[4].pest).toBe(false);
  expect(sleep(f).Garden[4].pest).toBe(true);
  f.Garden[4].pest = true;
  expect(play(f, p).Garden[4].pest).toBe(false);
  expect(f.Garden[4].pest).toBe(true);
});
it('cannot jump a row edge, edit a saved line, press ahead past the goal or reuse a walked square', () => {
  expect(nextTo(4)).toEqual([3, 9]);
  expect(nextTo(10)).toEqual([5, 11, 15]);
  const f = newFarm();
  const p = request(f, 'Garden', 'bloom');
  for (const path of [
    [4, 5],
    [10, 9],
    [-1, 0],
    [19, 20],
    ['1', 2],
    [0, 1, 0],
    [],
    undefined,
    new Array(3),
  ]) {
    expect(continuous(path)).toBe(false);
    expect(play(f, p, { path })).toBe(f);
  }
  expect(changeLine(p, p.path, p.start)[0]).toEqual([p.start]);
  expect(changeLine(p, p.path, p.end)[0]).toBe(p.path);
  const n = play(f, p),
    len = p.path.length;
  p.path.length = 0;
  expect(request(n, 'Garden', 'bloom').done).toHaveLength(len);
  expect(request(n, 'Town', 'water')).toBeNull();
  expect(step(n, { type: 'fieldPath', place: 'Home', kind: '__proto__' })[0]).toBe(n);
});
it('restores only short connected traces for this day, retaining old saves and emptied plots', () => {
  const f = newFarm();
  f.fieldPaths = {
    day: 1,
    Garden: {
      water: { path: [6, 7, 8] },
      bloom: { path: [0, 1, 2], at: 2 },
      patrol: { path: [0, 0] },
    },
    Town: { water: { path: [0, 1] } },
  };
  const n = reload(f);
  expect(n.fieldPaths).toEqual({ day: 1, Garden: { water: { path: [6, 7, 8], at: 0 } } });
  expect(fieldEffects(n, 'Town', 0).carried).toBe(false);
  f.day = 2;
  expect(today(reload(f), 'Garden')).toEqual({});
  f.Garden = {};
  for (const kind of walks) expect(request(f, 'Garden', kind).supply).toBe('Wheat');
  expect(reload(f).Garden).toEqual({});
});
it('keeps a valid request possible when the only three spots are squeezed into an edge', () => {
  for (const start of tiles)
    for (const via of tiles)
      for (const end of tiles) {
        if (start === via || start === end || via === end) continue;
        const f = {
          day: 1,
          Garden: { [start]: { item: 'Hive' }, [end]: plant('Peach'), [via]: { item: 'Rose bed' } },
        };
        const p = request(f, 'Garden', 'bloom');
        if (!p.path || !lineOk(p, p.path)) throw Error([start, via, end].join('/'));
      }
});
it('keeps the origin of a comb, limits one per day and leaves full hives intact', () => {
  for (const full of [true, false]) {
    const f = newFarm();
    f.Apiary = {
      0: { item: 'Hive', output: full ? 4 : 2, lots: { Clover: full ? 4 : 2 } },
      4: plant('Tomato'),
      2: { item: 'Lavender border' },
    };
    const p = request(f, 'Apiary', 'bloom');
    const n = reload(play(f, p));
    expect(n.Apiary[0].lots).toEqual(full ? { Clover: 4 } : { Clover: 2, Lavender: 1 });
    expect(play(n, p)).toBe(n);
    if (!full) {
      const h = step(n, { type: 'singleLot', i: 0, place: 'Apiary', name: 'Lavender' })[0];
      expect(h.blossoms.Lavender).toBe(1);
      expect(h.pickings[0].bloom).toBe('Lavender');
    }
  }
});
it('waters newly planted trees before a frame has been built without doubling the frame bonus', () => {
  const f = newFarm();
  f.Orchards = { 0: { item: 'Irrigation' }, 13: { item: 'Orchard', tree: 'Pear' } };
  const baseline = sleep(f).Orchards[13].output;
  const p = request(f, 'Orchards', 'water');
  expect(sleep(play(f, p)).Orchards[13].output).toBe(baseline + 1);
  f.Orchards[13].trellis = true;
  expect(sleep(play(f, p)).Orchards[13].output).toBe(baseline + 1);
});
