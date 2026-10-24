import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { WORLDS, worldOf, districtOf, reachedWorlds, districtDone, masterDone, worldById } from '../atlas.js';
import { BUILT_PLACES } from '../places.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { WORLDS as PLAY_WORLDS } from '../../../scripts/revamp/worlds.mjs';

const HARAKAT = /[\u064B-\u0652]/;
const opening = (facts) => ({ facts });

describe('the atlas', () => {
  it('has the eight worlds in story order, each with six districts', () => {
    expect(WORLDS.map((w) => w.id)).toEqual(['oasis', 'library', 'market', 'farm', 'camp', 'mountain', 'coast', 'palace']);
    expect(WORLDS.map((w) => w.en)).toEqual(['Oasis Village', 'Ancient Library', 'Desert Marketplace', 'Farmland', 'Bedouin Camp', 'Mountain Village', 'Coastal Port', 'Royal Palace']);
    for (const w of WORLDS) expect(w.districts).toHaveLength(6);
  });

  it('puts every built place in exactly one world and one district, and nothing else', () => {
    const listed = WORLDS.flatMap((w) => w.districts.flatMap((d) => d.places));
    expect(new Set(listed).size).toBe(listed.length);
    for (const id of BUILT_PLACES) {
      const homes = WORLDS.filter((w) => w.districts.some((d) => d.places.includes(id)));
      expect(homes.map((w) => w.id), id).toHaveLength(1);
      expect(worldOf(id)).toBe(homes[0]);
      expect(districtOf(id).places).toContain(id);
    }
    expect([...listed].sort()).toEqual([...BUILT_PLACES].sort());
    expect(worldOf('nowhere')).toBe(null);
    expect(districtOf(undefined)).toBe(null);
  });

  it('agrees with the play-through world lists', () => {
    for (const [id, play] of Object.entries(PLAY_WORLDS)) {
      const w = worldById(id);
      expect(w.districts.flatMap((d) => d.places).sort(), id).toEqual([...play.places].sort());
      expect(w.districts.map((d) => d.id)).toEqual(play.trials.slice(0, 6));
      expect(w.master.trial).toBe(play.trials[6]);
    }
  });

  it('uses the facts the store really sets for every district and master', () => {
    for (const w of WORLDS) {
      for (const d of w.districts) expect(NATIVE_TRIALS[d.id]?.fact, d.id).toBe(d.fact);
      expect(NATIVE_TRIALS[w.master.trial]?.fact, w.id).toBe(w.master.fact);
    }
  });

  it('writes every Arabic name with harakat, from the place labels where it can', () => {
    for (const w of WORLDS) {
      expect(w.ar).toMatch(HARAKAT);
      expect(w.master.whoAr).toMatch(HARAKAT);
      for (const d of w.districts) if (d.ar) expect(d.ar, d.id).toMatch(HARAKAT);
    }
    const labelOf = (id) => JSON.parse(fs.readFileSync(path.resolve('public/revamp/places', id, 'place.json'), 'utf8'));
    for (const w of WORLDS) {
      for (const d of w.districts.filter((x) => !['village', 'libraryEntrance'].includes(x.id))) {
        const main = labelOf(d.places[0]);
        expect([main.label, main.labelAr], d.id).toEqual([d.en, d.ar]);
      }
    }
  });
});

describe('reached worlds', () => {
  it('starts with the Oasis alone', () => {
    expect(reachedWorlds(opening({}), 'bedroom').map((w) => w.id)).toEqual(['oasis']);
    expect(reachedWorlds(undefined).map((w) => w.id)).toEqual(['oasis']);
  });

  it('reaches a world through its first Ready fact or the previous master', () => {
    expect(reachedWorlds(opening({ oasisMasterPassed: true })).map((w) => w.id)).toEqual(['oasis', 'library']);
    expect(reachedWorlds(opening({ libraryEntranceReady: true })).map((w) => w.id)).toEqual(['oasis', 'library']);
    const midway = { oasisMasterPassed: true, libraryMasterPassed: true, marketMasterPassed: true };
    expect(reachedWorlds(opening(midway)).map((w) => w.id)).toEqual(['oasis', 'library', 'market', 'farm']);
    expect(reachedWorlds(opening({ ...midway, campWelcomeReady: true })).map((w) => w.id)).toEqual(['oasis', 'library', 'market', 'farm', 'camp']);
    expect(reachedWorlds(opening({ coastalMasterPassed: true })).map((w) => w.id)).toEqual(['oasis', 'palace']);
  });

  it('counts the world the player is standing in', () => {
    expect(reachedWorlds(opening({}), 'library-court').map((w) => w.id)).toEqual(['oasis', 'library']);
    expect(reachedWorlds(opening({ oasisMasterPassed: true }), 'archive-hall').map((w) => w.id)).toEqual(['oasis', 'library']);
  });

  it('ticks a district when its trial is passed, and a world when its master is', () => {
    const oasis = worldById('oasis');
    expect(districtDone(opening({ roadOpen: true }), oasis.districts[0])).toBe(true);
    expect(districtDone(opening({}), oasis.districts[1])).toBe(false);
    expect(masterDone(opening({ royalMasterPassed: true }), worldById('palace'))).toBe(true);
  });
});
