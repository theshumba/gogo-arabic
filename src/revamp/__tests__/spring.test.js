import { describe, it, expect } from 'vitest';
import { store } from '../../store/store.js';
import { setOpeningFact, setOpeningProfile, hearOpeningWord, teachOpeningWord, answerOpeningWord, startOpeningTrial, answerOpeningTrial, leaveOpeningTrial } from '../../store/slices/openingSlice.js';
import { DISTRICT } from '../../data/opening/learning.js';
import { GROVE_DISTRICT } from '../../data/oasis/groveCurriculum.js';
import { storyFor } from '../story/opening.js';
import { springTeaching } from '../story/spring.js';

const s = () => store.getState().opening;
// Play a story moment the way the first answer of every question leads: run its facts, follow its choices.
function play(steps) {
  for (const step of steps || []) {
    if (step.kind === 'run') step.run();
    if (step.kind === 'ask') play(step.options[0].then?.());
  }
}
// Learn every word of a district an hour ago, then pass its trial now.
function passDistrict(words, district) {
  const t0 = Date.now() - 3600_000;
  for (const id of words) {
    store.dispatch(hearOpeningWord({ id, at: t0 }));
    store.dispatch(teachOpeningWord({ id, modality: 'read', at: t0, context: 'test' }));
    store.dispatch(answerOpeningWord({ id, modality: 'read', correct: true, at: t0 + 60_000, token: `${district}-${id}`, context: 'test' }));
  }
  store.dispatch(leaveOpeningTrial());
  store.dispatch(startOpeningTrial({ at: Date.now(), token: `trial-${district}`, calm: true, words: [...words], district }));
  for (const id of words) store.dispatch(answerOpeningTrial({ id, correct: true, assisted: false, at: Date.now(), token: `t-${district}-${id}`, context: 'trial' }));
}

describe('the Spring', () => {
  it('opens after the Groves; Khadija asks for help, the outlet behind the falls is cleared, colours follow', () => {
    store.dispatch(setOpeningProfile('reader'));
    for (const f of ['errand', 'bread', 'delivered']) store.dispatch(setOpeningFact(f));
    store.dispatch(setOpeningFact('metKhadija'));
    expect(s().facts.metKhadija).toBeUndefined();

    passDistrict(DISTRICT.words, undefined);
    expect(s().facts.roadOpen).toBe(true);
    passDistrict(GROVE_DISTRICT.words, 'groves');
    expect(s().facts.grovesPassed).toBe(true);

    // the cave outlet does nothing useful until Khadija has asked
    expect(storyFor('look', 'spring-cave', 'blue outlet').some((x) => x.kind === 'run')).toBe(false);
    const hello = storyFor('talk', 'spring', 'khadija');
    expect(hello[0].ar).toBeTruthy();
    play(hello);
    expect(s().facts.metKhadija).toBe(true);

    play(storyFor('look', 'spring-cave', 'blue outlet'));
    expect(s().facts.springFlowing).toBe(true);
    expect(storyFor('look', 'spring-cave', 'blue outlet')).toBeNull();

    // nothing found yet except what the trials taught: Khadija starts on the colours
    store.dispatch(hearOpeningWord({ id: 'samaka', at: Date.now() }));
    expect(springTeaching(s()).teach).toEqual(['samaka']);
    store.dispatch(teachOpeningWord({ id: 'samaka', modality: 'read', at: Date.now(), context: 'test' }));
    const colours = storyFor('talk', 'spring', 'khadija').filter((x) => x.kind === 'lesson').map((x) => x.word);
    expect(colours).toEqual(['color_red', 'color_blue', 'color_green']);
  });
});
