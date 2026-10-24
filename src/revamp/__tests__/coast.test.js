import { describe, it, expect } from 'vitest';
import { store } from '../../store/store.js';
import { setOpeningFact, setOpeningProfile, hearOpeningWord, teachOpeningWord, answerOpeningWord, startOpeningTrial, answerOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { COAST_STORY } from '../story/coast.js';

const s = () => store.getState().opening;
const story = (type, place, key) => COAST_STORY[place]?.[type]?.[key]?.(s()) ?? null;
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
  ['coastalArrival', 'harbour-quay', 'amin', [['talk', 'harbour-quay', 'adil'], ['talk', 'quay-store', 'basma'], ['talk', 'harbour-quay', 'salwa'], ['talk', 'record-room', 'fadil'], ['talk', 'harbour-quay', 'huda']]],
  ['coastalBoatyard', 'boatyard', 'marwan', [['talk', 'boatyard', 'ruqayya'], ['talk', 'timber-shop', 'bilal'], ['talk', 'sail-loft', 'dana'], ['talk', 'boatyard', 'yasir']]],
  ['coastalTravel', 'travel-lane', 'bashir', [['talk', 'travel-office', 'nawal'], ['talk', 'travel-lane', 'samir'], ['talk', 'logbook-room', 'luay'], ['talk', 'hind-home', 'hind']]],
  ['coastalIslets', 'islets', 'qasim', [['talk', 'islets', 'mays'], ['talk', 'islets', 'rafiq'], ['look', 'islets', 'the landmark'], ['talk', 'islets', 'nadia']]],
  ['coastalDeliveries', 'delivery-quay', 'hani', [['talk', 'delivery-quay', 'alya'], ['talk', 'delivery-quay', 'taha'], ['talk', 'repair-shed', 'suhaila'], ['talk', 'dispatch-office', 'nisrin']]],
  ['coastalVoyage', 'departure-quay', 'safiya', [['talk', 'departure-quay', 'zaki'], ['talk', 'departure-office', 'amira'], ['talk', 'departure-quay', 'bassam'], ['look', 'departure-quay', 'the palace road marker']]],
];

describe('the Coastal Port', () => {
  it('runs every errand in order and opens each trial, then Maryam', () => {
    store.dispatch(setOpeningProfile('reader'));
    for (const f of ['errand', 'bread', 'delivered']) store.dispatch(setOpeningFact(f));
    const before = ['village', 'groves', 'spring', 'souk', 'scholars', 'caravan', 'oasisMaster', 'libraryEntrance', 'binders', 'catalogue', 'script', 'observatory', 'archives', 'libraryMaster',
      'marketArrival', 'provisions', 'makers', 'exchange', 'evening', 'council', 'marketMaster',
      'farmVillage', 'canal', 'orchard', 'animalCare', 'farmWorkshops', 'harvest', 'farmlandMaster',
      'campWelcome', 'campHerds', 'campWeavers', 'campStories', 'campStars', 'campDeparture', 'campMaster',
      'mountainArrival', 'mountainHealer', 'mountainHearth', 'mountainWeather', 'mountainShelter', 'mountainPass', 'mountainMaster'];
    const ready = { libraryEntrance: 'rememberLibraryEntrance', binders: 'rememberBinders', catalogue: 'rememberCatalogue', script: 'rememberScriptSchool', observatory: 'rememberObservatory', archives: 'rememberArchives',
      marketArrival: 'rememberMarketArrival', provisions: 'rememberProvisions', makers: 'rememberMakers', exchange: 'rememberExchange', evening: 'rememberEvening', council: 'rememberCouncil',
      farmVillage: 'rememberFarmVillage', canal: 'rememberCanal', orchard: 'rememberOrchard', animalCare: 'rememberAnimalCare', farmWorkshops: 'rememberFarmWorkshops', harvest: 'rememberHarvest',
      campWelcome: 'rememberBedouinWelcome', campHerds: 'rememberBedouinHerds', campWeavers: 'rememberBedouinWeavers', campStories: 'rememberBedouinStories', campStars: 'rememberBedouinStars', campDeparture: 'rememberBedouinDeparture',
      mountainArrival: 'rememberMountainArrival', mountainHealer: 'rememberMountainHealer', mountainHearth: 'rememberMountainHearth', mountainWeather: 'rememberMountainWeather', mountainShelter: 'rememberMountainShelter', mountainPass: 'rememberMountainPass' };
    for (const k of before) {
      for (const f of ['metKhadija', 'metRashid', 'stop_north', 'stop_east', 'stop_west', 'caravanSurveyed']) store.dispatch(setOpeningFact(f));
      for (const a of Object.values(ready)) store.dispatch({ type: `opening/${a}` });
      pass(k, k === 'village' ? undefined : k);
    }
    expect(s().facts.mountainMasterPassed).toBe(true);
    for (const [trial, place, teacher, steps] of ERRANDS) {
      play(story('talk', place, teacher));
      for (const [type, p, key] of steps) play(story(type, p, key));
      play(story('talk', place, teacher));
      expect(s().facts[`${trial}Ready`], `${trial} ready`).toBe(true);
      pass(trial);
      expect(s().facts[NATIVE_TRIALS[trial].fact], `${trial} passed`).toBe(true);
    }
    // the villagers teach the challenge's extra words, three at a time
    for (const [place, who] of [['harbour-quay', 'jamil'], ['harbour-quay', 'rima'], ['boatyard', 'nasir'], ['boatyard', 'yunus'], ['travel-lane', 'ghada']]) for (let k = 0; k < 5; k += 1) play(story('talk', place, who).map((x) => (x.kind === 'lesson' ? { kind: 'run', run: () => { store.dispatch(hearOpeningWord({ id: x.word, at: Date.now() - 7200_000 })); store.dispatch(teachOpeningWord({ id: x.word, modality: 'read', at: Date.now() - 7200_000, context: 'test' })); } } : x)));
    const untaught = NATIVE_TRIALS.coastalMaster.words.filter((id) => !s().words[id]?.taughtAt);
    expect(untaught, 'Maryam words nobody taught').toEqual([]);
    pass('coastalMaster');
    expect(story('talk', 'coastal-scholar-room', 'maryam')[0].en).toMatch(/seventh manuscript page/);
  }, 30000);
});
