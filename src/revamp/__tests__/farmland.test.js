import { describe, it, expect } from 'vitest';
import { store } from '../../store/store.js';
import { setOpeningFact, setOpeningProfile, hearOpeningWord, teachOpeningWord, answerOpeningWord, startOpeningTrial, answerOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { FARMLAND_STORY } from '../story/farmland.js';

const s = () => store.getState().opening;
const story = (type, place, key) => FARMLAND_STORY[place]?.[type]?.[key]?.(s()) ?? null;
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
  ['farmVillage', 'farm-square', 'naim', [['talk', 'farm-square', 'hajar'], ['talk', 'tool-shed', 'zubayr'], ['talk', 'farm-kitchen', 'samah']]],
  ['canal', 'canal-junction', 'hamid', [['talk', 'sluice-house', 'lubna'], ['talk', 'sluice-house', 'lubna'], ['talk', 'canal-junction', 'hanan']]],
  ['orchard', 'sorting-yard', 'salih', [['talk', 'sorting-yard', 'dalia'], ['talk', 'sorting-yard', 'fouad'], ['talk', 'preserving-kitchen', 'asma']]],
  ['animalCare', 'keepers-yard', 'yahya', [['look', 'keepers-yard', 'trough'], ['look', 'keepers-yard', 'pasture gate'], ['talk', 'keepers-yard', 'dawud']]],
  ['farmWorkshops', 'workshop-court', 'sadiq', [['talk', 'workshop-court', 'marwan'], ['talk', 'joinery', 'imran'], ['talk', 'workshop-court', 'sadiq2']]],
  ['harvest', 'harvest-green', 'fathi', [['talk', 'harvest-green', 'bushra'], ['talk', 'harvest-green', 'hamza'], ['talk', 'harvest-kitchen', 'maimuna']]],
];

describe('the Farmland', () => {
  it('runs every errand in order and opens each trial, then Akram', () => {
    store.dispatch(setOpeningProfile('reader'));
    for (const f of ['errand', 'bread', 'delivered']) store.dispatch(setOpeningFact(f));
    const before = ['village', 'groves', 'spring', 'souk', 'scholars', 'caravan', 'oasisMaster', 'libraryEntrance', 'binders', 'catalogue', 'script', 'observatory', 'archives', 'libraryMaster',
      'marketArrival', 'provisions', 'makers', 'exchange', 'evening', 'council', 'marketMaster'];
    const ready = { libraryEntrance: 'rememberLibraryEntrance', binders: 'rememberBinders', catalogue: 'rememberCatalogue', script: 'rememberScriptSchool', observatory: 'rememberObservatory', archives: 'rememberArchives',
      marketArrival: 'rememberMarketArrival', provisions: 'rememberProvisions', makers: 'rememberMakers', exchange: 'rememberExchange', evening: 'rememberEvening', council: 'rememberCouncil' };
    for (const k of before) {
      for (const f of ['metKhadija', 'metRashid', 'stop_north', 'stop_east', 'stop_west', 'caravanSurveyed']) store.dispatch(setOpeningFact(f));
      for (const a of Object.values(ready)) store.dispatch({ type: `opening/${a}` });
      pass(k, k === 'village' ? undefined : k);
    }
    expect(s().facts.marketMasterPassed).toBe(true);
    for (const [trial, place, teacher, steps] of ERRANDS) {
      play(story('talk', place, teacher));
      for (const [type, p, key] of steps) play(story(type, p, key));
      play(story('talk', place, teacher));
      expect(s().facts[`${trial}Ready`], `${trial} ready`).toBe(true);
      pass(trial);
      expect(s().facts[NATIVE_TRIALS[trial].fact], `${trial} passed`).toBe(true);
    }
    pass('farmlandMaster');
    expect(story('talk', 'seed-library', 'akram')[0].en).toMatch(/fourth manuscript page/);
  });
});
