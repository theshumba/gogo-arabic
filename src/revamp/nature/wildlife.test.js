import { letter, deliver } from './stewardship.js';
import { it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { WORDS } from '../../data/opening/learning.js';
import { wildlifeAssets, atlas } from './assets.js';
import { maps, distance, pathTo, start, features } from './grounds.js';
import { wildSprites } from './trailArt.js';
import {
  fresh,
  loadField,
  storageKey,
  encounter,
  land,
  track,
  restore,
  displayFish,
  nextTide,
  gear,
  sweep,
} from './field.js';
import { getTrailBonuses, loadTrailBonuses, companions, paddockIds, traits } from './companion.js';
import {
  entries,
  wildlife,
  trace,
  nextTrack,
  prepareRelease,
  invite,
  finishVisit,
  animalId,
  selectTrail,
  selectSite,
  zone,
  changeZone,
  walk,
  environment,
  keep,
  gates,
  checkGate,
  startLap,
  cleanBank,
  plant,
  compost,
  waterGarden,
  harvest,
  tide,
  takeAlong,
  practiceCare,
  saddle,
  awardRank,
  travelNeeds,
} from './wildlife.js';
import { photograph, snapshot, pin, photoLimit } from './album.js';
import { insectRecords, followBug, bugPicture } from './insects.js';
import { pieces, rotate } from './rubbings.js';
import { cups, enterCup, cupWins } from './contests.js';
import { selectedTank, inspectExhibits, moveDisplay, certify } from './aquarium.js';
import { pasture, care, pair, advance, trainAdult, breeds, mentor, wordFor } from './herd.js';
const tend = (p) => [0, 1, 2].reduce((g, i) => care(g, i), { ...p, prepared: true });
function visit(s, id) {
  s = selectTrail(s, id);
  expect(animalId(s)).toBe(id);
  const data = wildlife[id];
  for (const signal of data.route) {
    expect(nextTrack(s)).toBe(signal);
    s = trace(s, signal)[0];
  }
  if (data.report) {
    expect(zone(s).step).toBe('report');
    s = trace(s, 'keeper')[0];
    expect(zone(s).step).toBe('recover');
    expect(prepareRelease(s)).toBe(s);
    s = prepareRelease(restore(s));
  }
  expect(invite(s, 'wrong')).toBe(s);
  expect(finishVisit(s)).toBe(s);
  s = invite(s, data.invite);
  expect(snapshot(s, 0).guest).toBe(id);
  return finishVisit(s);
}
it('uses local licensed files, actual vocabulary and a walkable incoming route at all stations', () => {
  expect(wildlifeAssets.every((file) => existsSync('public/' + file))).toBe(true);
  expect(new Set(maps.flatMap((m) => m.guests))).toEqual(new Set(entries));
  for (const entry of entries) {
    expect(WORDS[wildlife[entry].word]).toBeTruthy();
    expect(atlas[wildSprites[entry]]).toBeTruthy();
    for (const cue of wildlife[entry].route) expect(WORDS[features[cue][1]]).toBeTruthy();
  }
  for (const m of maps) {
    expect(m.solids.has(start)).toBe(false);
    for (const goal of [...Object.values(m.items), ...m.homes, ...m.garden]) {
      const path = pathTo(m, start, goal);
      expect(path).not.toBeNull();
      let pos = start;
      for (const next of path) {
        expect(m.solids.has(next)).toBe(false);
        expect(distance(next, pos)).toBe(1);
        pos = next;
      }
      if (!m.water.includes(goal)) expect(distance(pos, goal)).toBe(1);
    }
  }
});
it('records twelve visitors, protects wild guests and keeps seven real companions', () => {
  let s = fresh();
  for (const id of entries) {
    s = visit(s, id);
    expect(s.reserve.book[id].rescued).toBe(!!wildlife[id].report);
    expect(finishVisit(s)).toBe(s);
    if (!companions[id]) expect(takeAlong(s, id)).toBe(s);
    else expect(getTrailBonuses(takeAlong(s, id)).id).toBe(id);
  }
  expect(Object.keys(s.reserve.book)).toHaveLength(12);
  expect(Object.keys(s.reserve.helpers)).toHaveLength(4);
  expect(awardRank(s).scores[3]).toBe(4);
  expect(s.care).toHaveLength(3);
  expect(s.tended).toHaveLength(6);
});
it('keeps a pending report while visitors change and stages only safe releases', () => {
  let s = selectTrail(fresh(), 'frog');
  for (const cue of [...wildlife.frog.route, 'keeper']) s = trace(s, cue)[0];
  s = selectTrail(selectTrail(s, 'duck'), 'frog');
  expect(zone(s).step).toBe('recover');
  s = changeZone(restore(s), { pressure: 8 });
  expect(prepareRelease(s)).toBe(s);
  expect(zone(prepareRelease(cleanBank(cleanBank(s)))).step).toBe('invite');
});
it('takes only legal steps and all four markers before recording a personal best', () => {
  for (let site = 0; site < 6; site++) {
    const m = maps[site];
    let s = startLap(selectSite(fresh(), site));
    expect(walk(s, m.items.tree, start)).toBe(s);
    expect(checkGate(s, 'sign')).toBe(s);
    for (const id of gates) {
      for (const next of pathTo(m, zone(s).position, m.items[id]))
        s = walk(s, next, zone(s).position);
      s = checkGate(s, id);
      expect(checkGate(s, id)).toBe(s);
    }
    expect(zone(s).lap).toBeNull();
    expect(s.reserve.runs[site]).toBeGreaterThanOrEqual(s.reserve.lastLap.par);
  }
});
it('grows only watered beds, recognises mixed blooms, and rewards compost without duplication', () => {
  let s = fresh();
  for (let i = 0; i < 4; i++) s = plant(s, i, i);
  s = tide(s);
  expect(zone(s).plots[0][1]).toBe(0);
  s = tide(waterGarden(s));
  s = tide(s, { rain: true });
  expect(environment(s).mix).toBe(4);
  expect(s.reserve.gardenAwards).toEqual([0]);
  expect(compost(s, 0)).toBe(s);
  s = harvest(s, 0);
  expect(harvest(s, 0)).toBe(s);
  s = compost(compost(plant(s, 0, 0), 0), 0);
  expect(s.reserve.gardenAwards).toEqual([0]);
  for (let i = 0; i < 8; i++) s = tide(s, { outing: true });
  expect(environment(s).water).toBe(0);
  expect(environment(cleanBank(s)).water).toBe(2);
  expect(environment(selectSite(s, 1)).water).toBe(4);
});
it('persists all regional cups, refuses a station switch and records staggered misses', () => {
  let s = fresh();
  for (let i = 0; i < cups.length; i++) {
    s = enterCup(s, i);
    expect(track(s, 25)).toBe(s);
    expect(followBug(s, 0)).toBe(s);
    expect(selectSite(s, (s.site + 1) % 6)).toBe(s);
    for (const type of cups[i].events) {
      const r = encounter(s);
      expect(r.bug).toBe(type === 'b');
      for (let t = 0; t < 6000; t += 200) expect(sweep(t, r)).toBeGreaterThanOrEqual(0);
      s = land(s, r, r.centre)[0];
      s = loadField({ getItem: () => JSON.stringify(s) });
    }
    expect(s.reserve.cup).toBeNull();
    expect(s.reserve.lastCup.won).toBe(true);
  }
  expect(cupWins(s)).toBe(6);
  s = enterCup(s, 0);
  for (let i = 0; i < 3; i++) s = land(s, encounter(s), 0)[0];
  expect(s.reserve.lastCup.won).toBe(false);
  expect(s.reserve.cups[0]).toBe(300);
});
it('follows each of the 40 insects and correctly links every picture', () => {
  let s = fresh();
  expect(new Set(insectRecords.map(([name]) => name)).size).toBe(40);
  insectRecords.forEach((_, i) => {
    s = followBug(s, i);
    const r = encounter(s, true);
    expect(r.id).toBe(i);
    expect(atlas[bugPicture(i)]).toBeTruthy();
    s = land(s, r, r.centre)[0];
    expect(s.reserve.bugLog[i].best).toBe(100);
  });
  expect(s.bugs).toHaveLength(40);
});
it('changes measured marks with bait, water and tide and keeps the best on a repeat', () => {
  let s = track(fresh(), 0);
  let r = encounter(s);
  expect(r.bonus).toBe(8);
  s = land(s, r, r.centre)[0];
  const best = s.guide[0].best;
  r = encounter(track(s, 0));
  expect(r.prime).toBe(false);
  s = land(s, r, r.centre + 2)[0];
  expect(s.guide[0].best).toBe(best);
  let corn = track(fresh(), 6);
  expect(encounter(corn).bonus).toBeGreaterThanOrEqual(6);
  const peas = track(corn, 3);
  expect(encounter(peas).speed).toBeLessThan(encounter(corn).speed);
  expect(encounter(nextTide(peas)).tolerance).toBeGreaterThan(encounter(peas).tolerance);
});
it('keeps three exhibits independent, credits a lineup once and can display a fish on two shelves', () => {
  let s = fresh();
  for (let i = 0; i < 6; i++) {
    s = track(s, i * 50);
    const r = encounter(s);
    s = land(s, r, r.centre)[0];
  }
  expect(inspectExhibits(s, gear)[0].ready).toBe(true);
  s = certify(s, 0, gear);
  expect(certify(s, 0, gear)).toBe(s);
  s = moveDisplay(s, 0, 1);
  expect(selectedTank(s)[0]).toBe(50);
  for (const tankIndex of [1, 2]) {
    s = keep(s, { tankIndex });
    expect(selectedTank(s)).toEqual([]);
    s = displayFish(s, 50);
  }
  expect(s.reserve.tanks).toEqual([[50], [50]]);
  expect(s.tank).toHaveLength(6);
});
it('stores compact pinned snapshots and stops at a fully pinned roll', () => {
  let s = visit(fresh(), 'frog');
  const view = snapshot(s, 0);
  for (let i = 1; i <= photoLimit; i++) s = pin(photograph(s, view, i), i);
  expect(photograph(s, view, 64)).toBe(s);
  s = photograph(pin(s, 7), view, 65);
  expect(s.reserve.photos).toHaveLength(photoLimit);
  expect(s.reserve.photos.some((p) => p.serial === 7)).toBe(false);
  expect(s.reserve.photos[0].guest).toBe('frog');
  expect(JSON.stringify(s.reserve.photos).length).toBeLessThan(25000);
});
it('turns and mounts each excavated rubbing once', () => {
  let s = fresh();
  expect(rotate(s, 1, 2)).toBe(s);
  for (let id = 0; id < 6; id++) {
    s = { ...s, excavated: [...s.excavated, id] };
    for (const [i, t] of pieces(s, id).entries()) for (let n = t; n < 4; n++) s = rotate(s, id, i);
    expect(rotate(s, id, 0)).toBe(s);
  }
  expect(s.reserve.rubbings).toHaveLength(6);
});
it('preserves the v1 guide and reads bonuses safely from old, missing and corrupt storage', () => {
  const { reserve, ...old } = fresh();
  expect(reserve.zones).toEqual({});
  old.guide[42] = { count: 2, best: 66, trophy: true };
  old.tended[2] = 3;
  old.friend = 1;
  old.care[1].bond = 4;
  const storage = { getItem: (key) => (key === storageKey ? JSON.stringify(old) : null) };
  expect(loadField(storage)).toMatchObject(old);
  expect(loadTrailBonuses(storage).mount).toBe(true);
  expect(loadTrailBonuses({ getItem: () => '{' }).mount).toBe(false);
  expect(getTrailBonuses({})).toEqual(getTrailBonuses(null));
  expect(getTrailBonuses({ friend: 1, care: [null, { bond: 4, needs: [6, 0, 0] }] }).mount).toBe(
    false
  );
});
it('gives all seven domestic groups the same care, nurture, resting and assignment rules', () => {
  let s = fresh();
  for (const [kind, id] of paddockIds.entries()) {
    expect(breeds[kind].adult.toLowerCase()).toBe(id);
    s = visit(s, id);
    let p = tend(pasture());
    s = { ...s, pastures: { ...s.pastures, [kind]: p } };
    expect(trainAdult(s, kind, 0)).toBe(s);
    s = mentor(s, kind, wordFor(p, kind));
    expect(s.pastures[kind].taught).toBe(true);
    p = tend(advance(p));
    s = { ...s, pastures: { ...s.pastures, [kind]: p } };
    for (let i = 0; i < 4; i++) {
      s = trainAdult(s, kind, i);
      expect(getTrailBonuses(s).id).toBe(id);
      expect(getTrailBonuses(s).trait).toBe(traits[i]);
    }
    expect(travelNeeds({ ...s, turn: 1 }).care).toEqual(s.care);
    p = pair(tend(advance(p)), 0, 3);
    s = { ...s, pastures: { ...s.pastures, [kind]: p } };
    expect(getTrailBonuses(s).trait).toBeNull();
    p = advance(tend(advance(p)));
    expect(p.herd[4].variant).toBe(true);
    expect(p.herd[4].coat).toBe(2);
  }
  const mount = takeAlong(s, 'camel');
  expect(saddle(mount).reserve.ride).toBe(true);
  expect(saddle(takeAlong(mount, 'duck')).reserve.ride).toBe(false);
  expect(getTrailBonuses(practiceCare(visit(fresh(), 'chicken'), 'chicken')).id).toBeNull();
});

it('lets players finish all six keeper letters and protects the signed banks between visits', () => {
  let s = fresh();
  for (const [i, m] of maps.entries()) {
    s = selectSite(s, i);
    expect(WORDS[letter(s).word]).toBeTruthy();
    expect(letter(s).ready).toBe(false);
    expect(deliver(s)).toBe(s);
    for (const id of m.guests) s = visit(s, id);
    expect(letter(s).ready).toBe(false);
    switch (i) {
      case 0:
        s = restore(restore(s));
        s = photograph(s, snapshot(s, 0), 1);
        break;
      case 1:
      case 4:
      case 5:
        if (i === 1) {
          for (let j = 0; j < 3; j++) {
            const r = encounter(s, true);
            s = land(s, r, r.centre)[0];
          }
        } else if (i === 4) {
          const r = encounter(s);
          s = restore(restore(cleanBank(land(s, r, r.centre)[0])));
        } else {
          s = enterCup(s, i);
          for (let n = 0; n < cups[i].events.length; n++) {
            const r = encounter(s);
            s = land(s, r, r.centre)[0];
          }
        }
        for (let n = 0; n < 4; n++) s = plant(s, n, n);
        s = nextTide(waterGarden(nextTide(waterGarden(s))));
        if (i === 5) s = harvest(harvest(s, 0), 1);
        break;
      case 2:
        s = startLap(s);
        for (const id of gates) {
          for (const dest of pathTo(m, zone(s).position, m.items[id]))
            s = walk(s, dest, zone(s).position);
          s = checkGate(s, id);
        }
        s = practiceCare(nextTide(practiceCare(s, 'camel')), 'camel');
        break;
      case 3:
        for (let n = 0; n < 5; n++) {
          s = track(s, 150 + n);
          const r = encounter(s);
          s = land(s, r, r.centre)[0];
        }
        break;
    }
    expect(letter(s).ready).toBe(true);
    s = deliver(s);
    expect(deliver(s)).toBe(s);
    expect(snapshot(s, 0).signed).toBeTruthy();
    expect(letter(s).total).toBe(i + 1);
    s = loadField({ getItem: () => JSON.stringify(s) });
    const before = zone(s).pressure;
    s = tide(tide(s, { outing: true }), { outing: true });
    expect(zone(s).pressure).toBe(before + 1);
  }
});
