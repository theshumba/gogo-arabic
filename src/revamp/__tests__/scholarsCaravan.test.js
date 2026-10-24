import { describe, it, expect } from 'vitest';
import { store } from '../../store/store.js';
import { setOpeningFact, setOpeningProfile, hearOpeningWord, teachOpeningWord, answerOpeningWord, startOpeningTrial, answerOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { NATIVE_TRIALS } from '../../data/oasis/districtTrials.js';
import { storyFor } from '../story/opening.js';

const s = () => store.getState().opening;
let n = 0;
function passDistrict(key, district = key) {
  const words = NATIVE_TRIALS[key].words, t0 = Date.now() - 3600_000;
  for (const id of words) {
    store.dispatch(hearOpeningWord({ id, at: t0 }));
    store.dispatch(teachOpeningWord({ id, modality: 'read', at: t0, context: 'test' }));
    store.dispatch(answerOpeningWord({ id, modality: 'read', correct: true, at: t0 + 60_000, token: `sc-${n++}`, context: 'test' }));
  }
  store.dispatch(leaveOpeningTrial());
  store.dispatch(startOpeningTrial({ at: Date.now(), token: `trial-${n++}`, calm: true, words: [...words], district }));
  for (const id of words) store.dispatch(answerOpeningTrial({ id, correct: true, assisted: false, at: Date.now(), token: `t-${n++}`, context: 'trial' }));
}
// run facts; answer each question with the option named by `pick`, or the first one
function play(steps, pick = () => null) {
  for (const step of steps || []) {
    if (step.kind === 'run') step.run();
    if (step.kind === 'ask') play((step.options.find((o) => o.key === pick(step)) || step.options[0]).then?.(), pick);
  }
}

describe("the Scholars' Quarter and the Caravan Road", () => {
  it('runs from the catalogue through the three stops to Nabil', () => {
    store.dispatch(setOpeningProfile('reader'));
    for (const f of ['errand', 'bread', 'delivered']) store.dispatch(setOpeningFact(f));
    passDistrict('village', undefined);
    passDistrict('groves');
    store.dispatch(setOpeningFact('metKhadija'));
    passDistrict('spring');
    passDistrict('souk');
    expect(s().facts.soukPassed).toBe(true);

    play(storyFor('talk', 'scholars', 'ibrahim'));
    expect(s().facts.metIbrahim).toBe(true);
    for (let i = 0; i < 3; i += 1) {
      play(storyFor('look', 'library', 'catalogue desk'), (step) => step.en.includes('book') ? 'kitab' : step.en.includes('pen') ? 'qalam' : 'dhahab');
    }
    expect(s().facts.label_kitab && s().facts.label_qalam && s().facts.label_dhahab).toBe(true);
    const after = storyFor('talk', 'scholars', 'ibrahim');
    expect(after.filter((x) => x.ar).length).toBe(3);                 // the three verified verses
    play(after);
    expect(s().facts.catalogueDone).toBe(true);
    passDistrict('scholars');
    expect(s().facts.scholarsPassed).toBe(true);

    play(storyFor('talk', 'caravan-road', 'rashid'), () => 'help');
    expect(s().facts.metRashid).toBe(true);
    play(storyFor('look', 'caravan-road', 'standing stone'));
    play(storyFor('talk', 'caravan-road', 'suhayb'));
    play(storyFor('talk', 'caravan-road', 'safiya'));
    expect(s().facts.stop_west).toBe(true);
    play(storyFor('talk', 'caravan-road', 'rashid'));
    expect(s().facts.caravanSurveyed).toBe(true);
    passDistrict('caravan');
    expect(s().facts.caravanPassed).toBe(true);
    passDistrict('oasisMaster');
    expect(s().facts.oasisMasterPassed).toBe(true);
    // Passed outside his challenge, so the page arrives first, then Nabil speaks.
    expect(storyFor('talk', 'caravan-road', 'nabil').map((x) => x.kind)).toEqual(['pageEarned', 'line']);
    expect(storyFor('talk', 'caravan-road', 'nabil').find((x) => x.kind === 'line').en).toMatch(/page is yours/);

    // the Ancient Library entrance: Huda, three visitors, their rooms
    play(storyFor('talk', 'library-court', 'huda'));
    expect(s().facts.metHuda).toBe(true);
    const rooms = { leen: 'welcome', ruba: 'tea', mazin: 'courier' };
    for (const v of ['leen', 'ruba', 'mazin']) {
      play(storyFor('talk', 'library-court', v), () => rooms[v]);
      expect(s().facts[`sent_${v}`]).toBe(true);
    }
    play(storyFor('talk', 'library-welcome', 'leen-in'));
    play(storyFor('talk', 'tea-room', 'ruba-in'));
    play(storyFor('talk', 'courier-desk', 'mazin-in'));
    play(storyFor('talk', 'library-court', 'huda'));
    expect(s().facts.libraryEntranceReady).toBe(true);
    passDistrict('libraryEntrance');
    expect(s().facts.libraryEntrancePassed).toBe(true);
  });
});
