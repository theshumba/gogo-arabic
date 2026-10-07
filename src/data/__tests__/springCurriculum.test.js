import { describe, it, expect } from 'vitest';
import { SPRING_DISTRICT, SPRING_STUDY, SPRING_LETTERS, SPRING_WORDS } from '../oasis/springCurriculum.js';
import { NATIVE_WORDS, nativeLetterFor } from '../oasis/roadCurriculum.js';
import { freshOpeningLearning, springProgress, groveProgress } from '../opening/learning.js';
import { freshOasisJourney } from '../oasis/journey.js';
import { getOpeningMap, openingBlocked } from '../opening/placements.js';
import opening, { hearOpeningWord, teachOpeningWord, answerOpeningWord, recognizeOpeningLetter, startOpeningTrial, answerOpeningTrial } from '../../store/slices/openingSlice.js';
import demo, { setDemoOpeningFact, completeDemoCheck, resetDemoSpringChecks } from '../../store/slices/demoSlice.js';
import { buildBackup, readBackup } from '../../services/saveManager.js';

const teach = (s, id, modality = 'read') => opening(opening(s, hearOpeningWord({ id, at: 1000 })), teachOpeningWord({ id, at: 1001, modality, context: 'spring' }));
function ready() {
  let s = { ...freshOpeningLearning(), profile: 'reader', facts: { delivered: true, roadOpen: true } };
  for (const id of SPRING_DISTRICT.words) s = teach(s, id);
  for (const id of SPRING_DISTRICT.words) s = opening(s, answerOpeningWord({ id, modality: 'read', correct: true, at: 48000, token: `review:${id}` }));
  return s;
}
const begin = (s, extra = {}) => opening(s, startOpeningTrial({ district: 'spring', words: SPRING_DISTRICT.words, token: 'spring:trial', at: 48001, calm: true, ...extra }));
describe('Spring curriculum and district trial boundaries', () => {
  it('has twenty unique teachable words, twelve authored additions and the seven approved letter steps', () => {
    expect(SPRING_DISTRICT.words).toHaveLength(20); expect(new Set(SPRING_DISTRICT.words).size).toBe(20);
    expect(Object.keys(SPRING_WORDS)).toHaveLength(12); expect(SPRING_LETTERS.map((s) => s.letter)).toEqual(['ء','ج','ح','ق','و','ف','ك']);
    for (const id of SPRING_DISTRICT.words) expect(NATIVE_WORDS[id]?.ar).toBeTruthy();
    expect(new Set(Object.values(SPRING_STUDY).flatMap((group) => group.words))).toEqual(new Set(SPRING_DISTRICT.words));
  });
  it('allows a whole word and one eligible ha when Spring comes before the Groves, then revisits all seven', () => {
    const first = Object.fromEntries(['خ','ب','ز','ا','ت','ي'].map((letter) => [letter,true]));
    expect(nativeLetterFor('maa', first)).toBeNull(); expect(nativeLetterFor('jamal', first)).toBeNull(); expect(nativeLetterFor('taht', first)?.letter).toBe('ح');
    let s = teach({ ...freshOpeningLearning(), profile: 'beginner', letters: first, facts: { roadOpen: true } }, 'maa', 'listen');
    expect(opening(s, recognizeOpeningLetter({ letter: 'ء', correct: true })).letters['ء']).toBeUndefined();
    s = teach(s, 'taht', 'listen'); s = opening(s, recognizeOpeningLetter({ letter: 'ح', correct: true })); expect(s.letters['ح'].recognized).toBe(true);
    const known = { ...first, ...Object.fromEntries(['ن','ة','ل','م','ر'].map((letter) => [letter,true])) };
    for (const step of SPRING_LETTERS) {
      expect(nativeLetterFor(step.word, known)?.letter).toBe(step.letter);
      let state = { ...freshOpeningLearning(), profile: 'beginner', letters: { ...known } };
      expect(opening(state, recognizeOpeningLetter({ letter: step.letter, correct: true }))).toEqual(state);
      state = teach(state, step.word, 'listen'); state = opening(state, recognizeOpeningLetter({ letter: step.letter, correct: true }));
      expect(state.letters[step.letter].recognized).toBe(true); known[step.letter] = true;
    }
  });
  it('retains delayed independent recall, road access and exact taught-word trial gates', () => {
    let s = { ...freshOpeningLearning(), profile: 'reader', facts: { delivered: true, roadOpen: true } };
    for (const id of SPRING_DISTRICT.words) s = teach(s, id);
    expect(springProgress(s, 2000)).toMatchObject({ total: 20, taught: 20, strong: 0, ready: false }); expect(begin(s).trial).toBeNull();
    s = ready(); expect(springProgress(s, 48000).ready).toBe(true); expect(groveProgress(s, 48000).ready).toBe(false);
    expect(begin({ ...s, facts: { delivered: true } }).trial).toBeNull();
    expect(begin(s, { words: [...SPRING_DISTRICT.words.slice(1), 'khubz'] }).trial).toBeNull();
    expect(begin(s, { district: 'unbuilt' }).trial).toBeNull();
  });
  it('restores a calm trial, passes only the Spring fact and cannot reward twice', () => {
    let s = begin(ready()); expect(s.trial.deadline).toBeNull();
    const exported = readBackup(buildBackup({ player: { name: 'Spring', level: 1 }, opening: s, oasisJourney: freshOasisJourney() }));
    s = exported.data.opening; expect(s.trial).toMatchObject({ district: 'spring', status: 'active', index: 0 });
    for (const id of SPRING_DISTRICT.words) s = opening(s, answerOpeningTrial({ id, at: 49000, correct: true, assisted: false, token: `trial:${id}` }));
    expect(s.facts).toEqual({ delivered: true, roadOpen: true, springPassed: true }); expect(s.trialHistory).toHaveLength(1);
    expect(opening(s, answerOpeningTrial({ id: 'birka', at: 49001, correct: true, token: 'repeat' }))).toEqual(s);
  });
  it('requires a perfect trial and ends a timed trial without granting completion', () => {
    let s = begin(ready());
    for (const [i,id] of SPRING_DISTRICT.words.entries()) s = opening(s, answerOpeningTrial({ id, at: 49000, correct: i !== 3, assisted: false, token: `wrong:${id}` }));
    expect(s.trial.status).toBe('not-yet'); expect(s.facts.springPassed).toBeUndefined(); expect(s.trial.missed).toEqual([SPRING_DISTRICT.words[3]]);
    s = begin(ready(), { calm: false }); const deadline = s.trial.deadline;
    s = opening(s, answerOpeningTrial({ id: s.trial.words[0], at: deadline + 1 }));
    expect(s.trial.status).toBe('not-yet'); expect(s.trial.missed).toHaveLength(20); expect(springProgress(s, deadline + 1).strong).toBe(0);
  });
  it('resets only Spring demo checks and completion, leaving other district facts', () => {
    let s = demo(undefined, setDemoOpeningFact('springPassed')); s = demo(s, setDemoOpeningFact('grovesPassed')); s = demo(s, completeDemoCheck('spring:trial')); s = demo(s, completeDemoCheck('groves:word:tamr'));
    const reset = demo(s, resetDemoSpringChecks()); expect(reset.opening.facts).toEqual({ grovesPassed: true }); expect(Object.keys(reset.completedChecks)).toEqual(['groves:word:tamr']);
  });
  it('puts every colour sample and study book on its actual support, off the routes and water', () => {
    for (const mapId of ['springpool','reedbanks','waterfallledge']) {
      const map = getOpeningMap(mapId);
      for (const sprite of map.sprites.filter((item) => item.objectId.startsWith('cloth:') || ['bank-notes','moon-notes','colour-notes'].includes(item.objectId))) {
        const support = map.supports.find((item) => item.id === sprite.supportId);
        expect(support).toBeTruthy(); expect(sprite.x).toBeGreaterThanOrEqual(support.x); expect(sprite.x + sprite.width).toBeLessThanOrEqual(support.x + support.width);
      }
      expect(openingBlocked(map, map.start.x, map.start.y)).toBe(false);
    }
  });
});
