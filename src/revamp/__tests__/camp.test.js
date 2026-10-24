import { describe, it, expect } from 'vitest';
import { store } from '../../store/store.js';
import { setOpeningFact, setOpeningProfile, hearOpeningWord, teachOpeningWord, answerOpeningWord, startOpeningTrial, answerOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { CAMP_STORY } from '../story/camp.js';

const s = () => store.getState().opening;
const story = (type, place, key) => CAMP_STORY[place]?.[type]?.[key]?.(s()) ?? null;
let n = 0;
function pass(key, district = key) {
  const words = NATIVE_TRIALS[key].words, t0 = Date.now() - 3600_000;
  for (const id of words) {
    store.dispatch(hearOpeningWord({ id, at: t0 }));
    store.dispatch(teachOpeningWord({ id, modality: 'read', at: t0, context: 'test' }));
    store.dispatch(answerOpeningWord({ id, modality: 'read', correct: true, at: t0 + 60_000, token: `fm-${n++}`, context: 'test' }));
  }
  store.dispatch(leaveOpeningTrial());
  store.dispatch(startOpeningTrial({ at: Date.now(), token: `fmt-${n++}`, calm: true, words: [...words], district }));
  for (const id of words) store.dispatch(answerOpeningTrial({ id, correct: true, assisted: false, at: Date.now(), token: `fma-${n++}`, context: 'trial' }));
}
function play(steps) {
  for (const step of steps || []) {
    if (step.kind === 'run') step.run();
    if (step.kind === 'ask') {
      const right = step.options.find((o) => !(o.then?.() || []).some((x) => x.kind === 'ask' && x.en === step.en)) || step.options[0];
      play(right.then?.());
    }
  }
}
const ERRANDS = [
  ['campWelcome', 'camp-arrival', 'sahm', [['talk', 'camp-arrival', 'rania'], ['talk', 'maker-tent', 'qudama'], ['talk', 'camp-arrival', 'rania2']]],
  ['campHerds', 'herd-gate', 'rafi', [['talk', 'herd-gate', 'sahla'], ['talk', 'supply-tent', 'anis'], ['look', 'herd-gate', 'triangle group']]],
  ['campWeavers', 'weavers-court', 'munim', [['talk', 'loom-tent', 'haniya'], ['talk', 'dye-tent', 'sundus'], ['look', 'weavers-court', 'finished cloth']]],
  ['campStories', 'story-circle', 'husam', [['talk', 'story-circle', 'yusra'], ['talk', 'story-circle', 'arwa'], ['talk', 'record-tent', 'burhan']]],
  ['campStars', 'watch-ground', 'nafisa', [['look', 'watch-ground', 'first stop'], ['look', 'watch-ground', 'second stop'], ['look', 'watch-ground', 'third stop'], ['talk', 'chart-tent', 'siham']]],
  ['campDeparture', 'departure-circle', 'aziza', [['look', 'departure-circle', 'bundles'], ['talk', 'departure-circle', 'murad'], ['talk', 'council-tent', 'nuha'], ['talk', 'departure-circle', 'hafsa']]],
];

describe('the Bedouin Camp', () => {
  it('runs every errand in order and opens each trial, then Sufyan', () => {
    store.dispatch(setOpeningProfile('reader'));
    for (const f of ['errand', 'bread', 'delivered']) store.dispatch(setOpeningFact(f));
    const before = ['village', 'groves', 'spring', 'souk', 'scholars', 'caravan', 'oasisMaster', 'libraryEntrance', 'binders', 'catalogue', 'script', 'observatory', 'archives', 'libraryMaster',
      'marketArrival', 'provisions', 'makers', 'exchange', 'evening', 'council', 'marketMaster',
      'farmVillage', 'canal', 'orchard', 'animalCare', 'farmWorkshops', 'harvest', 'farmlandMaster'];
    const ready = { libraryEntrance: 'rememberLibraryEntrance', binders: 'rememberBinders', catalogue: 'rememberCatalogue', script: 'rememberScriptSchool', observatory: 'rememberObservatory', archives: 'rememberArchives',
      marketArrival: 'rememberMarketArrival', provisions: 'rememberProvisions', makers: 'rememberMakers', exchange: 'rememberExchange', evening: 'rememberEvening', council: 'rememberCouncil',
      farmVillage: 'rememberFarmVillage', canal: 'rememberCanal', orchard: 'rememberOrchard', animalCare: 'rememberAnimalCare', farmWorkshops: 'rememberFarmWorkshops', harvest: 'rememberHarvest' };
    for (const k of before) {
      for (const f of ['metKhadija', 'metRashid', 'stop_north', 'stop_east', 'stop_west', 'caravanSurveyed']) store.dispatch(setOpeningFact(f));
      for (const a of Object.values(ready)) store.dispatch({ type: `opening/${a}` });
      pass(k, k === 'village' ? undefined : k);
    }
    expect(s().facts.farmlandMasterPassed).toBe(true);
    for (const [trial, place, teacher, steps] of ERRANDS) {
      play(story('talk', place, teacher));
      for (const [type, p, key] of steps) play(story(type, p, key));
      play(story('talk', place, teacher));
      expect(s().facts[`${trial}Ready`], `${trial} ready`).toBe(true);
      pass(trial);
      expect(s().facts[NATIVE_TRIALS[trial].fact], `${trial} passed`).toBe(true);
    }
    pass('campMaster');
    expect(story('talk', 'council-tent', 'sufyan')[0].en).toMatch(/fifth manuscript page/);
  }, 30000);
});
