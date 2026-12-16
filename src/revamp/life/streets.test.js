import { it, expect } from 'vitest';
import { WORDS } from '../../data/opening/learning.js';
import { normalizeFarm, newFarm, step } from './farm.js';
import {
  atBlock,
  blocks,
  front,
  mapSize,
  stopsFor,
  walkingField,
  streetAreas,
  landmarks,
  canal,
  plotH,
} from './streetMap.js';
import {
  outsideKit,
  parcelAt,
  homeWord,
  jobAt,
  gardenAt,
  labelsFor,
  work,
  kitPiece,
} from './streetWork.js';
import { cameraFor, paving, promenade } from './streetWalk.js';
import { pieceName, findPiece } from './furnishings.js';
import { orderId } from './joinery.js';
import { joinHousehold, updateHousehold, decodeHousehold } from '../household/ledger.js';
import { visit } from '../town/town.js';
import { quarter } from './streetArt.js';

const operate = (f, type, i = 0, rest = {}) => step(f, { type, place: 'Village', i, ...rest })[0];
const toDay = (f) => operate(f, 'day');
const atStop = (f, type, name) => operate(f, type, 0, { ...parcelAt(f).stop, name });

it('reaches each door from every other when all plots are built and walks on the timber crossing', () => {
  const f = newFarm(),
    failures = [];
  for (const area of streetAreas) {
    const { w, cols, rows } = mapSize(area);
    for (let i = 0; i < cols * rows; i++)
      f[area][i] = { item: landmarks[(i + 3) % landmarks.length], side: i % 2 };
    const clear = walkingField(f, area),
      plots = blocks(f, area);
    let crossings = 0;
    for (const a of plots)
      for (const b of plots) {
        const begin = front(area, a.i, a.cell),
          to = front(area, b.i, b.cell);
        const steps = paving(begin, to, clear, w);
        if (!steps || atBlock(area, to) !== b.i) failures.push([a.i, b.i]);
        for (const s of steps || []) {
          if (!clear(s)) failures.push([s, 'blocked']);
          if (s.x === canal) {
            crossings++;
            if (![112, 128].includes(s.y % plotH)) failures.push([s, 'water']);
          }
        }
      }
    expect(crossings).toBeGreaterThan(0);
  }
  expect(failures).toEqual([]);
});
it('steps at the same pace by hand and on a route, cancels and resumes with no motion', () => {
  const f = newFarm(),
    rover = promenade(f, 'Village', 0);
  const start = rover.current();
  rover.step('right', false);
  const steps = [0, 1, 2, 3, 4].map(() => rover.tick(55));
  expect(steps.at(-1).x).toBe(start.x + 16);
  expect(steps[0].x).toBeGreaterThan(start.x);
  expect(steps[0].x).toBeLessThan(start.x + 16);
  expect(rover.route(10)).toBe(true);
  rover.tick(30);
  rover.stop();
  expect(rover.active()).toBe(false);
  expect(rover.route(10)).toBe(true);
  expect(rover.tick(1, true).arrived).toBe(10);
  expect(rover.current()).toMatchObject(front('Village', 10, f.Village[10]));
  const map = quarter(f, 'Village');
  const v = cameraFor(map, rover.current(), true, true);
  expect(v.y + v.h).toBeLessThanOrEqual(map.h);
  expect(v.x + v.w).toBeLessThanOrEqual(map.w);
});

it('links every site with existing Arabic, a reachable loan request and one daily return', () => {
  const first = newFarm();
  first.Town = Object.fromEntries(landmarks.map((item, i) => [i, { item }]));
  for (const i of landmarks.keys()) {
    const name = landmarks[i];
    const j = jobAt(first, 'Town', i);
    expect(work[name]).toBeTruthy();
    expect(j.source).toBeTruthy();
    const labels = labelsFor(j.word, first.day + i);
    expect(new Set(labels).size).toBe(3);
    for (const id of [homeWord(name), ...labels]) {
      expect(WORDS[id]?.ar, id).toBeTruthy();
      expect(WORDS[id]?.tr, id).toBeTruthy();
      expect(WORDS[id]?.en, id).toBeTruthy();
    }
    const going = operate(first, 'beginRound', i, { place: 'Town' });
    expect(atStop(going, 'collectParcel', 'incorrect')).toBe(going);
    const back = atStop(going, 'collectParcel', j.word);
    expect(parcelAt(back).collected).toBe(true);
    const paid = atStop(back, 'deliver');
    expect(paid.roundBook[name]).toMatchObject({ day: 1, visits: 1 });
    expect(parcelAt(paid)).toBeNull();
    expect(operate(paid, 'beginRound', i, { place: 'Town' })).toBe(paid);
    expect(operate(paid, 'deliver', i, { place: 'Town' })).toBe(paid);
    expect(jobAt(toDay(paid), 'Town', i).done).toBe(false);
  }
});
it('keeps the address when a shop moves, restores a parcel, and returns abandoned loans', () => {
  const going = operate(newFarm(), 'beginRound', 0);
  expect(parcelAt(going).dest).toBe('Bakery');
  const moved = operate(going, 'move', 8, { from: 0 });
  expect(parcelAt(moved).origin.i).toBe(8);
  const shifted = operate(moved, 'move', 9, { from: 1 });
  expect(parcelAt(shifted).stop.i).toBe(9);
  const loaded = normalizeFarm(
    JSON.parse(JSON.stringify(atStop(shifted, 'collectParcel', 'khubz')))
  );
  expect(parcelAt(loaded).stop.i).toBe(8);
  expect(operate(loaded, 'clear', 8).parcel).toBeUndefined();
  expect(toDay(loaded).parcel).toBeUndefined();
  expect(operate(loaded, 'dropRound').parcel).toBeUndefined();
  expect(operate(loaded, 'deliver', 0)).toBe(loaded);
});

it('saves a planted border, changes with the season and blocks repeats of a harvest', () => {
  const f = newFarm();
  expect(operate(f, 'preparePatch')).toBe(f);
  const wet = operate(f, 'tendBorder');
  const planted = operate(wet, 'preparePatch');
  expect(operate(planted, 'frontage', 0, { key: 'border', value: 3 })).toBe(planted);
  const rested = normalizeFarm(toDay(planted));
  expect(gardenAt(rested, 'Village', 0)).toMatchObject({
    ready: true,
    wet: true,
    inSeason: true,
    count: 3,
  });
  const picked = operate(rested, 'pickBorder');
  expect(picked.materials.Petals).toBe(rested.materials.Petals + 3);
  expect(operate(picked, 'pickBorder')).toBe(picked);
  expect(gardenAt({ ...rested, day: 8 }, 'Village', 0).inSeason).toBe(false);
  const mint = operate(picked, 'frontage', 0, { key: 'border', value: 3 });
  expect(gardenAt(mint, 'Village', 0).reward).toBe('Mint');
  expect(quarter(mint, 'Village').weather).toBe('Rain');
});

it('returns loaded furniture safely on clearing a plot and preserves the old rooms', () => {
  const f = newFarm(),
    name = pieceName(orderId(24, 3, 4), 2, 3);
  const room = operate(f, 'put', 2, { place: 'Home', name });
  const full = operate(room, 'fitMaterial', 2, { place: 'Home', name: 'Timber', amount: 2 });
  const packed = operate(full, 'pack', 2, { place: 'Home' });
  const porch = operate(packed, 'porch', 0, { packed: 0 });
  const turned = operate(operate(porch, 'spin'), 'porchLight');
  expect(turned.Village[0].porch).toMatchObject({
    item: name,
    turn: 1,
    off: true,
    locker: { Timber: 2 },
  });
  const modified = operate(turned, 'rebuild', 0, { name: 'Laundry' });
  const restored = normalizeFarm(JSON.parse(JSON.stringify(modified)));
  expect(restored.Village[0].porch).toEqual(turned.Village[0].porch);
  const cleared = operate(restored, 'clear');
  expect(cleared.packed).toEqual([turned.Village[0].porch]);
  expect(cleared.Home).toEqual(f.Home);
  expect(
    normalizeFarm({ ...f, Village: { 0: { item: 'House', porch: { item: 'unknown' } } } })
      .Village[0]
  ).toEqual({ item: 'House' });
  for (const n of outsideKit) expect(findPiece(kitPiece(n))).toBeTruthy();
});

it('supports every existing neighbour, reserving one place per person across the two streets', () => {
  const first = newFarm();
  const one = operate(first, 'adopt', 0, { value: 499 });
  expect(operate(one, 'adopt', 0, { place: 'Town', value: 499 })).toBe(one);
  const second = operate(one, 'adopt', 1, { value: 217 });
  const all = streetAreas.flatMap((a) => stopsFor(second, a)).filter((b) => b.host);
  expect(new Set(all.map((b) => b.host.id)).size).toBe(all.length);
  expect(stopsFor(toDay(second), 'Village')[0].host.id).toBe(499);
  expect(stopsFor(toDay(second), 'Village')[2].host.id).not.toBe(
    stopsFor(second, 'Village')[2].host.id
  );
  const initial = joinHousehold();
  const changed = updateHousehold(initial, 'farm', second);
  const visitOne = updateHousehold(changed, 'town', visit({ ...changed.town, id: 499 }));
  const loaded = decodeHousehold(JSON.parse(JSON.stringify(visitOne)));
  expect(loaded.town.friends[499].points).toBe(1);
  expect(loaded.farm.Village[0].resident).toBe(499);
  expect(loaded.farm.coins).toBe(loaded.town.coins);
});

it('changes the return story for repeat visits, keeping the selected parcel consistent', () => {
  const first = newFarm();
  first.Town = Object.fromEntries(landmarks.map((item, i) => [i, { item }]));
  const seen = new Set();
  for (const i of landmarks.keys()) {
    let farm = first;
    const voices = [];
    for (let d = 0; d < 3; d++) {
      const job = jobAt(farm, 'Town', i);
      expect(job.source).toBeTruthy();
      expect(job.variant).toBe(d);
      expect(WORDS[job.word]?.en).toBeTruthy();
      expect(WORDS[job.word]?.ar).toBeTruthy();
      expect(WORDS[job.word]?.tr).toBeTruthy();
      voices.push(job.word);
      seen.add(job.request);
      const loaded = normalizeFarm(operate(farm, 'beginRound', i, { place: 'Town' }));
      expect(parcelAt(loaded).variant).toBe(d);
      const back = atStop(loaded, 'collectParcel', job.word);
      const paid = atStop(back, 'deliver');
      expect(jobAt(paid, 'Town', i).note).toBe(job.note);
      farm = toDay(paid);
    }
    expect(new Set(voices).size).toBe(3);
  }
  expect(seen.size).toBe(60);
});
