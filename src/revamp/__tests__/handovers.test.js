import { describe, it, expect } from 'vitest';
import { handovers, handover } from '../story/handovers.js';
import { WORLDS } from '../atlas.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { districtHint } from '../story/district.js';
import { nextMorning } from '../story/morning.js';
import '../story/opening.js';

describe('Arabic at the end of an errand', () => {
  it('has a different task in every district from the Marketplace to the Palace', () => {
    const districts = WORLDS.slice(2).flatMap((w) => w.districts);
    expect(districts.length).toBe(36);
    expect(new Set(Object.keys(handovers).map((id) => NATIVE_TRIALS[id].fact))).toEqual(
      new Set(districts.map((d) => d.fact))
    );
    for (const [trial, [, ...ids]] of Object.entries(handovers)) {
      const f = NATIVE_TRIALS[trial].fact;
      expect(districtHint(f, { facts: {} })).toMatch(/^Find /);
      expect(handover(trial, { facts: {}, words: {} }, {})).toEqual([]);
      const words = Object.fromEntries(ids.map((id) => [id, { taughtAt: 1 }]));
      const [{ step }] = handover(trial, { facts: {}, words }, {});
      expect(step.options.filter((o) => o.correct)).toHaveLength(1);
      expect(new Set(step.options.map((o) => o.ar)).size).toBe(3);
      for (const o of step.options) {
        expect(o.tr).toBeTruthy();
        expect(o.ar).toMatch(/[ً-ْ]/);
      }
    }
  });
  it('points back to the actual person after a save halfway through an errand', () => {
    const facts = {
      errand: true,
      bread: true,
      delivered: true,
      roadOpen: true,
      grovesPassed: true,
      springPassed: true,
      oasisMasterPassed: true,
      libraryMasterPassed: true,
    };
    expect(nextMorning({ facts })).toContain('Qasim');
    facts['step:marketArrival:0'] = true;
    expect(nextMorning({ facts })).toContain('Iman');
    facts['step:marketArrival:1'] = true;
    expect(nextMorning({ facts })).toContain('Nawal');
  });
});

import { WORLDS as journeys } from '../../../scripts/revamp/worlds.mjs';
import { MARKETPLACE_STORY } from '../story/marketplace.js';
import { FARMLAND_STORY } from '../story/farmland.js';
import { CAMP_STORY } from '../story/camp.js';
import { MOUNTAIN_STORY } from '../story/mountain.js';
import { COAST_STORY } from '../story/coast.js';
import { PALACE_STORY } from '../story/palace.js';

it('teaches every requested contrast during the actual errand before asking for it', () => {
  const story = {
    ...MARKETPLACE_STORY,
    ...FARMLAND_STORY,
    ...CAMP_STORY,
    ...MOUNTAIN_STORY,
    ...COAST_STORY,
    ...PALACE_STORY,
  };
  const missing = [];
  for (const [id, place, teacher, steps] of Object.values(journeys).flatMap((w) => w.errands)) {
    const o = { facts: { [NATIVE_TRIALS[id].gate]: true }, words: {} };
    function learn(list) {
      for (const s of list || []) {
        if (s.kind === 'lesson') o.words[s.word] = { taughtAt: 1 };
        if (s.kind === 'ask')
          for (const option of s.options) {
            const response = option.then?.();
            if (response?.some((s) => s.kind === 'run')) learn(response);
          }
      }
    }
    const teach = story[place].talk[teacher];
    learn(teach(o));
    o.facts['step:' + id + ':0'] = true;
    for (const [i, [kind, where, key]] of steps.entries()) {
      learn(story[where][kind][key](o));
      o.facts['step:' + id + ':' + (i + 1)] = true;
    }
    if (!teach(o).find((s) => s.step?.activity === 'handover.' + id))
      missing.push([id, handovers[id].slice(1).filter((key) => !o.words[key])]);
  }
  expect(missing).toEqual([]);
});
