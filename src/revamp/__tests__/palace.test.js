import { describe, it, expect } from 'vitest';
import { store } from '../../store/store.js';
import { setOpeningFact, setOpeningProfile, hearOpeningWord, teachOpeningWord, answerOpeningWord, startOpeningTrial, answerOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { PALACE_STORY } from '../story/palace.js';

const s = () => store.getState().opening;
const story = (type, place, key) => PALACE_STORY[place]?.[type]?.[key]?.(s()) ?? null;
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
  ['palace_arrival', 'palace-gate', 'shakir', [['talk', 'palace-gate', 'mundhir'], ['talk', 'palace-gate', 'lina'], ['talk', 'petition-register', 'ruwayda'], ['talk', 'library-office', 'saleh'], ['talk', 'garden-office', 'hiba']], 'palaceArrival'],
  ['palace_chancery', 'chancery-court', 'maha', [['talk', 'address-desk', 'raif'], ['talk', 'writing-room', 'jumana'], ['talk', 'collation-room', 'talal'], ['talk', 'chancery-court', 'marwa']], 'palaceChancery'],
  ['palace_gallery', 'gallery-court', 'husayn', [['talk', 'endings-room', 'rasha'], ['talk', 'comparison-room', 'anas'], ['talk', 'amendment-room', 'thurayya'], ['talk', 'gallery-court', 'rawan']], 'palaceGallery'],
  ['palace_gardens', 'palace-gardens', 'naima', [['talk', 'keeper-room', 'hazim'], ['talk', 'seed-room', 'nashwa'], ['look', 'palace-gardens', 'the water channels'], ['talk', 'palace-gardens', 'zuhair']], 'palaceGardens'],
  ['palace_council', 'consultation-court', 'nizar', [['talk', 'small-council', 'sadiqa'], ['talk', 'consultation-court', 'afaf'], ['look', 'consultation-court', 'the session notice'], ['talk', 'waiting-room', 'abeer']], 'palaceCouncil'],
  ['palace_audience', 'audience-court', 'rafid', [['talk', 'audience-hall', 'zakiyya'], ['talk', 'manuscript-room', 'ghassan'], ['talk', 'teachers-room', 'afnan'], ['talk', 'audience-court', 'hilal']], 'palaceAudience'],
];

describe('the Royal Palace', () => {
  it('runs every errand in order and opens each trial, then Rashida, then the whole manuscript', () => {
    store.dispatch(setOpeningProfile('reader'));
    for (const f of ['errand', 'bread', 'delivered']) store.dispatch(setOpeningFact(f));
    const before = ['village', 'groves', 'spring', 'souk', 'scholars', 'caravan', 'oasisMaster', 'libraryEntrance', 'binders', 'catalogue', 'script', 'observatory', 'archives', 'libraryMaster',
      'marketArrival', 'provisions', 'makers', 'exchange', 'evening', 'council', 'marketMaster',
      'farmVillage', 'canal', 'orchard', 'animalCare', 'farmWorkshops', 'harvest', 'farmlandMaster',
      'campWelcome', 'campHerds', 'campWeavers', 'campStories', 'campStars', 'campDeparture', 'campMaster',
      'mountainArrival', 'mountainHealer', 'mountainHearth', 'mountainWeather', 'mountainShelter', 'mountainPass', 'mountainMaster',
      'coastalArrival', 'coastalBoatyard', 'coastalTravel', 'coastalIslets', 'coastalDeliveries', 'coastalVoyage', 'coastalMaster'];
    const ready = { libraryEntrance: 'rememberLibraryEntrance', binders: 'rememberBinders', catalogue: 'rememberCatalogue', script: 'rememberScriptSchool', observatory: 'rememberObservatory', archives: 'rememberArchives',
      marketArrival: 'rememberMarketArrival', provisions: 'rememberProvisions', makers: 'rememberMakers', exchange: 'rememberExchange', evening: 'rememberEvening', council: 'rememberCouncil',
      farmVillage: 'rememberFarmVillage', canal: 'rememberCanal', orchard: 'rememberOrchard', animalCare: 'rememberAnimalCare', farmWorkshops: 'rememberFarmWorkshops', harvest: 'rememberHarvest',
      campWelcome: 'rememberBedouinWelcome', campHerds: 'rememberBedouinHerds', campWeavers: 'rememberBedouinWeavers', campStories: 'rememberBedouinStories', campStars: 'rememberBedouinStars', campDeparture: 'rememberBedouinDeparture',
      mountainArrival: 'rememberMountainArrival', mountainHealer: 'rememberMountainHealer', mountainHearth: 'rememberMountainHearth', mountainWeather: 'rememberMountainWeather', mountainShelter: 'rememberMountainShelter', mountainPass: 'rememberMountainPass', coastalArrival: 'rememberCoastalArrival', coastalBoatyard: 'rememberCoastalBoatyard' };
    for (const k of before) {
      for (const f of ['metKhadija', 'metRashid', 'stop_north', 'stop_east', 'stop_west', 'caravanSurveyed']) store.dispatch(setOpeningFact(f));
      for (const a of Object.values(ready)) store.dispatch({ type: `opening/${a}` });
      for (const d of ['coastalTravel', 'coastalIslets', 'coastalDeliveries', 'coastalVoyage']) store.dispatch({ type: 'opening/rememberCoastalPlayerIntegration', payload: d });
      pass(k, k === 'village' ? undefined : k);
    }
    expect(s().facts.coastalMasterPassed).toBe(true);
    for (const [trial, place, teacher, steps, readyAs] of ERRANDS) {
      play(story('talk', place, teacher));
      for (const [type, p, key] of steps) play(story(type, p, key));
      play(story('talk', place, teacher));
      expect(s().facts[`${readyAs}Ready`], `${trial} ready`).toBe(true);
      pass(trial);
      expect(s().facts[NATIVE_TRIALS[trial].fact], `${trial} passed`).toBe(true);
    }
    // the villagers teach the challenge's extra words, three at a time
    for (const [place, who] of [['palace-gate', 'faris'], ['petition-register', 'nuri'], ['chancery-court', 'wafiq'], ['writing-room', 'badia'], ['gallery-court', 'kinda'], ['comparison-room', 'muadh'], ['palace-gardens', 'wajdi'], ['palace-gardens', 'yasmin'], ['consultation-court', 'lama'], ['consultation-court', 'ghaydaa'], ['audience-court', 'hamid'], ['audience-court', 'sumayya']]) for (let k = 0; k < 5; k += 1) play(story('talk', place, who).map((x) => (x.kind === 'lesson' ? { kind: 'run', run: () => { store.dispatch(hearOpeningWord({ id: x.word, at: Date.now() - 7200_000 })); store.dispatch(teachOpeningWord({ id: x.word, modality: 'read', at: Date.now() - 7200_000, context: 'test' })); } } : x)));
    const untaught = NATIVE_TRIALS.palaceMaster.words.filter((id) => !s().words[id]?.taughtAt);
    expect(untaught, 'Rashida words nobody taught').toEqual([]);
    pass('palaceMaster');
    expect(s().facts.royalMasterPassed).toBe(true);
    expect(story('talk', 'palace-scholar-room', 'rashida')[0].en).toMatch(/eighth page/);
    expect(story('talk', 'manuscript-hall', 'sakina')[0].en).toMatch(/Eight pages/);
  }, 30000);
});
