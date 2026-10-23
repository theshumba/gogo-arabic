import { describe, it, expect } from 'vitest';
import { store } from '../../store/store.js';
import { setOpeningFact, setOpeningProfile, hearOpeningWord, teachOpeningWord, answerOpeningWord, startOpeningTrial, answerOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { MARKETPLACE_STORY } from '../story/marketplace.js';

const s = () => store.getState().opening;
const story = (type, place, key) => MARKETPLACE_STORY[place]?.[type]?.[key]?.(s()) ?? null;
let n = 0;
function pass(key, district = key) {
  const words = NATIVE_TRIALS[key].words, t0 = Date.now() - 3600_000;
  for (const id of words) {
    store.dispatch(hearOpeningWord({ id, at: t0 }));
    store.dispatch(teachOpeningWord({ id, modality: 'read', at: t0, context: 'test' }));
    store.dispatch(answerOpeningWord({ id, modality: 'read', correct: true, at: t0 + 60_000, token: `mk-${n++}`, context: 'test' }));
  }
  store.dispatch(leaveOpeningTrial());
  store.dispatch(startOpeningTrial({ at: Date.now(), token: `mkt-${n++}`, calm: true, words: [...words], district }));
  for (const id of words) store.dispatch(answerOpeningTrial({ id, correct: true, assisted: false, at: Date.now(), token: `mka-${n++}`, context: 'trial' }));
}
// runs facts; answers every question with its right option, found by trying each until one moves on
function play(steps) {
  for (const step of steps || []) {
    if (step.kind === 'run') step.run();
    if (step.kind === 'ask') {
      const right = step.options.find((o) => !(o.then?.() || []).some((x) => x.kind === 'ask' && x.en === step.en)) || step.options[0];
      play(right.then?.());
    }
  }
}
const ERRANDS = {
  marketArrival: ['market-arrival', 'qasim', [['weigh-house', 'iman'], ['order-desk', 'nawal'], ['market-arrival', 'usama']]],
  provisions: ['provision-square', 'rami', [['grocer', 'bashir'], ['grain-store', 'harun'], ['shared-kitchen', 'sanaa']]],
  makers: ['makers-court', 'nabil', [['pottery', 'salma'], ['metalwork', 'idris'], ['textile-room', 'huda']]],
  exchange: ['exchange-plaza', 'firas', [['shared-counter', 'hala'], ['account-room', 'mahir'], ['exchange-house', 'adnan']]],
  evening: ['evening-square', 'safwan', [['coffee-room', 'maysun'], ['story-room', 'razan'], ['evening-square', 'walid']]],
  council: ['council-court', 'sabir', [['council-room', 'fadila'], ['contract-room', 'rim'], ['warehouse', 'suhayl']]],
};

describe('the Desert Marketplace', () => {
  it('runs every errand in order and opens each trial', () => {
    store.dispatch(setOpeningProfile('reader'));
    for (const f of ['errand', 'bread', 'delivered']) store.dispatch(setOpeningFact(f));
    for (const k of ['village', 'groves', 'spring', 'souk', 'scholars', 'caravan', 'oasisMaster', 'libraryEntrance', 'binders', 'catalogue', 'script', 'observatory', 'archives', 'libraryMaster']) {
      for (const f of ['metKhadija', 'metRashid', 'stop_north', 'stop_east', 'stop_west', 'caravanSurveyed']) store.dispatch(setOpeningFact(f));
      for (const a of ['rememberLibraryEntrance', 'rememberBinders', 'rememberCatalogue', 'rememberScriptSchool', 'rememberObservatory', 'rememberArchives']) store.dispatch({ type: `opening/${a}` });
      pass(k, k === 'village' ? undefined : k);
    }
    expect(s().facts.libraryMasterPassed).toBe(true);
    for (const [trial, [place, teacher, steps]] of Object.entries(ERRANDS)) {
      // a step out of order does nothing
      const [lastPlace, lastWho] = steps[steps.length - 1];
      play(story('talk', place, teacher));
      play(story('talk', lastPlace, lastWho));
      expect(s().facts[`step:${trial}:3`], `${trial} skipped ahead`).toBeUndefined();
      for (const [p, who] of steps) play(story('talk', p, who));
      play(story('talk', place, teacher));
      expect(s().facts[`${trial}Ready`], `${trial} ready`).toBe(true);
      pass(trial);
      expect(s().facts[NATIVE_TRIALS[trial].fact]).toBe(true);
    }
    pass('marketMaster');
    expect(story('talk', 'contract-room', 'tahir')[0].en).toMatch(/third manuscript page/);
  });
});
