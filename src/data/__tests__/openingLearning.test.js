import { describe, it, expect } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import openingReducer, { hearOpeningWord, teachOpeningWord, answerOpeningWord, setOpeningFact, startOpeningTrial, answerOpeningTrial, recordOpeningExchange, recordOpeningVoice } from '../../store/slices/openingSlice.js';
import { DISTRICT, openingProgress, openingDueWords, nextOpeningLetter } from '../opening/learning.js';
import { createDemoGuard } from '../../store/demoGuard.js';
import { NATIVE_TRIALS } from '../oasis/districtTrials.js';
import { buildBackup, readBackup } from '../../services/saveManager.js';

const origin = 1700000000000;
function newStore(demo = false) { return configureStore({ reducer: { opening: openingReducer }, middleware: (defaults) => defaults().concat(createDemoGuard(demo)) }); }
function teach(store, id, modality = 'listen') {
  store.dispatch(hearOpeningWord({ id, at: origin })); store.dispatch(teachOpeningWord({ id, modality, at: origin + 1, context: 'bakery' }));
}
function answer(store, id, patch = {}) { store.dispatch(answerOpeningWord({ id, modality: 'listen', at: origin + 50000, correct: true, token: `${id}:${Math.random()}`, context: 'village', ...patch })); }
function prepared() {
  const store = newStore();
  for (const id of DISTRICT.words) { teach(store, id); answer(store, id); }
  store.dispatch(setOpeningFact('errand')); store.dispatch(setOpeningFact('bread')); store.dispatch(setOpeningFact('delivered'));
  return store;
}
describe('opening learning evidence', () => {
  it('keeps heard, taught and assisted practice apart from independent strength', () => {
    const store = newStore(); teach(store, 'khubz'); answer(store, 'khubz', { assisted: true });
    const word = store.getState().opening.words.khubz;
    expect(word.heardAt).toBe(origin); expect(word.taughtAt).toBe(origin + 1);
    expect(word.modalities.listen.assisted).toBe(1); expect(word.modalities.listen.card).toBeUndefined();
    expect(openingProgress(store.getState().opening, origin + 50000).strong).toBe(0);
  });
  it('refuses untaught words, untaught modalities and early recall as readiness', () => {
    const store = newStore(); answer(store, 'maa'); expect(store.getState().opening.words).toEqual({});
    teach(store, 'khubz'); answer(store, 'khubz', { modality: 'read' });
    expect(store.getState().opening.words.khubz.modalities.read).toBeUndefined();
    answer(store, 'khubz', { at: origin + 1000 });
    expect(openingProgress(store.getState().opening, origin + 1000).strong).toBe(0);
    expect(openingDueWords(store.getState().opening, origin + 46000)).toContain('khubz');
  });
  it('records delayed independent recall in another place without inventing transfer or spoken evidence', () => {
    const store = newStore(); teach(store, 'khubz'); answer(store, 'khubz');
    const word = store.getState().opening.words.khubz;
    expect(word.modalities.listen.delayedRecallAt).toBe(origin + 50000); expect(word.modalities.listen.contextRecallAt).toBe(origin + 50000);
    expect(word.modalities.listen.transferAt).toBeUndefined();
    expect(word.modalities.read).toBeUndefined(); expect(word.recordedAt).toBeUndefined();
    expect(openingProgress(store.getState().opening, origin + 50000).strong).toBe(1);
    expect(openingProgress(store.getState().opening, origin + 365 * 86400000).strong).toBe(0);
  });
  it('cannot turn recently revealed or repeatedly answered words into delayed recall', () => {
    const store = newStore(); teach(store, 'khubz'); answer(store, 'khubz', { assisted: true, at: origin + 50000 });
    answer(store, 'khubz', { at: origin + 51000 });
    expect(openingProgress(store.getState().opening, origin + 51000).strong).toBe(0);
    answer(store, 'khubz', { at: origin + 96001 });
    expect(openingProgress(store.getState().opening, origin + 96001).strong).toBe(1);
  });
  it('deduplicates answer tokens and removes strength after a failed independent recall', () => {
    const store = newStore(); teach(store, 'khubz'); answer(store, 'khubz', { token: 'once' });
    answer(store, 'khubz', { token: 'once' }); expect(store.getState().opening.words.khubz.modalities.listen.independent).toBe(1);
    answer(store, 'khubz', { token: 'wrong', at: origin + 60000, correct: false });
    expect(openingProgress(store.getState().opening, origin + 60000).strong).toBe(0);
  });
  it('requires all sixteen words, 97% strong and delivery for the normal trial', () => {
    const store = prepared(), opening = store.getState().opening;
    expect(openingProgress(opening, origin + 51000)).toMatchObject({ total: 16, taught: 16, strong: 16, ready: true });
    answer(store, 'khubz', { at: origin + 52000, correct: false });
    expect(openingProgress(store.getState().opening, origin + 52000).ready).toBe(false);
    store.dispatch(startOpeningTrial({ words: DISTRICT.words, token: 'refused', calm: true, at: origin + 53000 }));
    expect(store.getState().opening.trial).toBeNull();
  });
  it('opens the physical road once after a perfect trial, and survives save round-tripping mid-trial', () => {
    const store = prepared(); store.dispatch(startOpeningTrial({ words: DISTRICT.words, token: 'perfect', calm: true, at: origin + 51000 }));
    for (const [index, id] of DISTRICT.words.entries()) store.dispatch(answerOpeningTrial({ id, token: `trial:${id}`, correct: true, assisted: false, at: origin + 52000 + index }));
    expect(store.getState().opening.facts.roadOpen).toBe(true); expect(store.getState().opening.trialHistory).toHaveLength(1);
    store.dispatch(answerOpeningTrial({ id: DISTRICT.words[15], token: 'duplicate', correct: true, at: origin + 55000 }));
    expect(store.getState().opening.trialHistory).toHaveLength(1);
    expect(openingReducer(JSON.parse(JSON.stringify(store.getState().opening)), { type: 'rehydrated' }).trial.status).toBe('passed');
  });
  it('retains the first eight district passes when a ninth trial completes and the backup is restored', () => {
    const state = structuredClone(prepared().getState().opening);
    const previous = Object.keys(NATIVE_TRIALS).filter(id => id !== 'village').slice(0, 8).map((district, i) => ({ id: `earlier-pass-${i}`, district, status: 'passed', missed: [], completedAt: origin - 100 + i }));
    state.trialHistory = previous;
    let next = openingReducer(state, startOpeningTrial({ words: DISTRICT.words, token: 'ninth-pass', calm: true, at: origin + 51000 }));
    for (const [i, id] of DISTRICT.words.entries()) next = openingReducer(next, answerOpeningTrial({ id, correct: true, token: `ninth:${id}`, at: origin + 52000 + i }));
    expect(next.trialHistory).toHaveLength(9);
    expect(next.trialHistory.slice(0, 8)).toEqual(previous);
    expect(next.trialHistory.at(-1)).toMatchObject({ id: 'ninth-pass', district: 'village', status: 'passed' });
    expect(readBackup(buildBackup({ opening: next })).data.opening.trialHistory).toEqual(next.trialHistory);
  });
  it('keeps successful district evidence while limiting recent failed attempts', () => {
    const state = structuredClone(prepared().getState().opening);
    const previous = [{ id: 'original-pass', district: 'souk', status: 'passed', missed: [], completedAt: origin - 100 }];
    const failed = Array.from({ length: 12 }, (_, i) => ({ id: `old-failure-${i}`, district: 'village', status: 'not-yet', missed: [DISTRICT.words[0]], completedAt: origin - 90 + i }));
    state.trialHistory = [...previous, ...failed];
    let next = openingReducer(state, startOpeningTrial({ words: DISTRICT.words, token: 'new-failure', calm: true, at: origin + 51000 }));
    for (const [i, id] of DISTRICT.words.entries()) next = openingReducer(next, answerOpeningTrial({ id, correct: i !== 0, token: `failed:${id}`, at: origin + 52000 + i }));
    expect(next.trialHistory.filter(r => r.status === 'passed')).toEqual(previous);
    expect(next.trialHistory.filter(r => r.status === 'not-yet').map(r => r.id)).toEqual(['old-failure-5', 'old-failure-6', 'old-failure-7', 'old-failure-8', 'old-failure-9', 'old-failure-10', 'old-failure-11', 'new-failure']);
    expect(next.trialHistory).toHaveLength(9);
  });
  it('keeps each original district pass without accumulating unlimited successful retakes', () => {
    const state = structuredClone(prepared().getState().opening);
    const originals = Object.keys(NATIVE_TRIALS).map((district, i) => ({ id: `original-${district}`, district, status: 'passed', missed: [], completedAt: origin - 200 + i }));
    const retakes = Array.from({ length: 12 }, (_, i) => ({ id: `retake-${i}`, district: 'village', status: 'passed', missed: [], completedAt: origin - 90 + i }));
    state.trialHistory = [...originals, ...retakes];
    let next = openingReducer(state, startOpeningTrial({ words: DISTRICT.words, token: 'latest-retake', calm: true, at: origin + 51000 }));
    for (const [i, id] of DISTRICT.words.entries()) next = openingReducer(next, answerOpeningTrial({ id, correct: true, token: `retake:${id}`, at: origin + 52000 + i }));
    expect(next.trialHistory.filter(r => r.id.startsWith('original-'))).toEqual(originals);
    expect(next.trialHistory.filter(r => !r.id.startsWith('original-')).map(r => r.id)).toEqual(['retake-5', 'retake-6', 'retake-7', 'retake-8', 'retake-9', 'retake-10', 'retake-11', 'latest-retake']);
    expect(next.trialHistory.length).toBe(originals.length + 8);
  });
  it('does not pass a revealed trial answer or change the perfect-answer rule', () => {
    const store = prepared(); store.dispatch(startOpeningTrial({ words: DISTRICT.words, token: 'assisted', calm: true, at: origin + 51000 }));
    for (const [index, id] of DISTRICT.words.entries()) store.dispatch(answerOpeningTrial({ id, token: `trial:${id}`, correct: true, assisted: index === 0, at: origin + 52000 + index }));
    expect(store.getState().opening.trial.status).toBe('not-yet'); expect(store.getState().opening.facts.roadOpen).toBeUndefined();
  });
  it('expires a timed trial calmly and offers the remaining words for later recall', () => {
    const store = prepared(); store.dispatch(startOpeningTrial({ words: DISTRICT.words, token: 'timed', calm: false, at: origin + 51000 }));
    store.dispatch(answerOpeningTrial({ id: DISTRICT.words[0], at: origin + 400000 }));
    expect(store.getState().opening.trial.status).toBe('not-yet'); expect(store.getState().opening.trial.missed).toHaveLength(16);
    expect(openingProgress(store.getState().opening, origin + 400000).strong).toBe(0);
  });
  it('keeps recorded and selected exchanges unscored and blocks every normal opening action in demo', () => {
    const store = newStore(); teach(store, 'khubz'); store.dispatch(recordOpeningVoice({ id: 'khubz', at: origin + 20 }));
    store.dispatch(recordOpeningExchange({ id: 'wantBread', modality: 'recorded', at: origin + 30 }));
    expect(store.getState().opening.words.khubz.recordedAt).toBe(origin + 20);
    expect(store.getState().opening.exchanges.wantBread).toEqual({ recorded: origin + 30 });
    const demo = newStore(true), before = demo.getState(); teach(demo, 'khubz'); demo.dispatch(setOpeningFact('errand'));
    expect(demo.getState()).toEqual(before);
  });
  it('lights only one unknown letter outside the first spelled word', () => {
    const state = { profile: 'beginner', letters: {} };
    expect(nextOpeningLetter(state, 'bab')).toBeNull(); state.letters['ب'] = true;
    expect(nextOpeningLetter(state, 'bab')?.letter).toBe('ا');
  });
});
