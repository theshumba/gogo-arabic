import { describe, it, expect } from 'vitest';
import { store } from '../../store/store.js';
import { setOpeningFact, setOpeningProfile, hearOpeningWord, teachOpeningWord, answerOpeningWord, startOpeningTrial, answerOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { LIBRARY_STORY } from '../story/library.js';
import { BINDERS_STORY } from '../story/binders.js';
import { CATALOGUE_STORY } from '../story/catalogue.js';
import { SCRIPT_STORY } from '../story/script.js';
import { OBSERVATORY_STORY } from '../story/observatory.js';
import { ARCHIVES_STORY } from '../story/archives.js';

const STORY = { ...LIBRARY_STORY, ...BINDERS_STORY, ...CATALOGUE_STORY, ...SCRIPT_STORY, ...OBSERVATORY_STORY, ...ARCHIVES_STORY };
const s = () => store.getState().opening;
const story = (type, place, key) => STORY[place]?.[type]?.[key]?.(s()) ?? null;
let n = 0;
function passDistrict(key, district = key) {
  const words = NATIVE_TRIALS[key].words, t0 = Date.now() - 3600_000;
  for (const id of words) {
    store.dispatch(hearOpeningWord({ id, at: t0 }));
    store.dispatch(teachOpeningWord({ id, modality: 'read', at: t0, context: 'test' }));
    store.dispatch(answerOpeningWord({ id, modality: 'read', correct: true, at: t0 + 60_000, token: `lw-${n++}`, context: 'test' }));
  }
  store.dispatch(leaveOpeningTrial());
  store.dispatch(startOpeningTrial({ at: Date.now(), token: `lwt-${n++}`, calm: true, words: [...words], district }));
  for (const id of words) store.dispatch(answerOpeningTrial({ id, correct: true, assisted: false, at: Date.now(), token: `lwa-${n++}`, context: 'trial' }));
}
// run facts and store actions; answer each question with `pick(step)` or the first option
function play(steps, pick = () => null) {
  for (const step of steps || []) {
    if (step.kind === 'run') step.run();
    if (step.kind === 'ask') play((step.options.find((o) => o.key === pick(step)) || step.options[0]).then?.(), pick);
  }
}

describe('the Ancient Library world', () => {
  it('can be played from the entrance to Ilyas', () => {
    store.dispatch(setOpeningProfile('reader'));
    for (const f of ['errand', 'bread', 'delivered']) store.dispatch(setOpeningFact(f));
    passDistrict('village', undefined); passDistrict('groves');
    store.dispatch(setOpeningFact('metKhadija')); passDistrict('spring'); passDistrict('souk'); passDistrict('scholars');
    for (const f of ['metRashid', 'stop_north', 'stop_east', 'stop_west', 'caravanSurveyed']) store.dispatch(setOpeningFact(f));
    passDistrict('caravan'); passDistrict('oasisMaster');
    expect(s().facts.oasisMasterPassed).toBe(true);

    // entrance
    play(story('talk', 'library-court', 'huda'));
    for (const [v, room] of [['leen', 'welcome'], ['ruba', 'tea'], ['mazin', 'courier']]) play(story('talk', 'library-court', v), () => room);
    play(story('talk', 'library-welcome', 'leen-in')); play(story('talk', 'tea-room', 'ruba-in')); play(story('talk', 'courier-desk', 'mazin-in'));
    play(story('talk', 'library-court', 'huda'));
    expect(s().facts.libraryEntranceReady).toBe(true);
    passDistrict('libraryEntrance');

    // binders
    play(story('talk', 'binders-yard', 'rafiq'));
    play(story('talk', 'paper-store', 'nasma'));
    play(story('talk', 'drying-room', 'muna-in'));
    play(story('talk', 'binders-yard', 'farid'), (step) => (step.options.some((o) => o.key === 'what') ? 'what' : 'help'));
    expect(s().facts.boundBook).toBe(true);
    play(story('talk', 'binders-yard', 'rafiq'));
    expect(s().facts.bindersReady).toBe(true);
    passDistrict('binders');

    // catalogue
    play(story('talk', 'catalogue-hall', 'dima'));
    for (const k of ['a', 'b', 'c']) {
      play(story('talk', 'catalogue-hall', 'basil'), (step) => (/this one/.test(step.en) ? 'near' : 'far'));
      play(story('talk', 'catalogue-hall', `reader-${k}`));
    }
    play(story('talk', 'catalogue-hall', 'dima'));
    expect(s().facts.catalogueReady).toBe(true);
    passDistrict('catalogue');

    // script school
    play(story('talk', 'script-court', 'tasnim'));
    play(story('talk', 'letter-workshop', 'najwa-in'));
    play(story('talk', 'script-court', 'salim')); play(story('talk', 'script-court', 'wafa')); play(story('talk', 'script-class', 'pupil-in'));
    play(story('talk', 'vowel-room', 'yusra-in'));
    play(story('talk', 'script-court', 'tasnim'));
    expect(s().facts.scriptReady).toBe(true);
    passDistrict('script');

    // observatory
    play(story('talk', 'observatory-court', 'hani'));
    for (const id of ['sabahTime', 'masa', 'layl', 'nahar']) store.dispatch(hearOpeningWord({ id, at: Date.now() }));
    const answers = { 'the orange sky with the sun going down': 'masa', 'the pink sky with the sun just up': 'sabahTime', 'the dark sky with the moon': 'layl', 'the blue sky with the sun high': 'nahar' };
    play(story('talk', 'observatory-court', 'hani'), (step) => Object.entries(answers).find(([d]) => step.en.includes(d))?.[1]);
    expect(s().facts.observatoryReady).toBe(true);
    passDistrict('observatory');

    // archives
    play(story('talk', 'archive-gate', 'latif'));
    for (const look of ['conservation bench', 'accounts table', 'seal table', 'short records']) play(story('look', 'archive-hall', look), () => 'first');
    play(story('talk', 'archive-gate', 'latif'));
    expect(s().facts.archivesReady).toBe(true);
    passDistrict('archives');
    passDistrict('libraryMaster');
    expect(story('talk', 'archive-gate', 'ilyas')[0].en).toMatch(/second manuscript page/);
  });
});
