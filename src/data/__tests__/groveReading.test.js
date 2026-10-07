import { describe, it, expect } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import { freshOasisJourney, validateOasisJourney } from '../oasis/journey.js';
import { freshGroveReading, GROVE_ARTICLES, GROVE_TALK, groveReadingReady } from '../oasis/groveReading.js';
import { freshOpeningLearning } from '../opening/learning.js';
import { NATIVE_LETTERS as LETTERS } from '../oasis/roadCurriculum.js';
import { getOpeningMap } from '../opening/placements.js';
import opening from '../../store/slices/openingSlice.js';
import oasisJourney, { hearGroveArticle, hearGroveTalk, checkGroveStudy, answerGroveStudy, beginGroveCount, repeatGroveQuantity, recordGroveReply } from '../../store/slices/oasisJourneySlice.js';
import { buildBackup, readBackup } from '../../services/saveManager.js';

const readyOpening = () => ({ ...freshOpeningLearning(), profile: 'reader', words: Object.fromEntries(['bayt','khatam','khubz','nakhla','tamr','raml'].map((id) => [id, { taughtAt: 1000, modalities: {}, primary: 'read' }])) });
const makeStore = (openingState = readyOpening(), journey = freshOasisJourney()) => configureStore({ reducer: { opening, oasisJourney }, preloadedState: { opening: openingState, oasisJourney: journey } });
const attempt = (kind, id, selected, token = `${kind}-${id}-${selected}`) => ({ kind, id, selected, token, at: 2000, supported: false });
describe('Groves reading, conversation and older saves', () => {
  it('adds an empty study to old Groves records and strictly validates new records', () => {
    const old = freshOasisJourney(); delete old.groves.reading;
    const copy = validateOasisJourney(old); expect(copy.groves.reading).toEqual(freshGroveReading());
    for (const invalid of [{ articleIndex: 4 }, { labels: ['nakhla','nakhla'] }, { articleHeard: ['bogus'] }, { talkStage: 4, talkHeard: true }, { recorded: { assessment: 1000 } }, { repetitions: 21 }]) {
      expect(() => validateOasisJourney({ ...old, groves: { ...old.groves, reading: { ...freshGroveReading(), ...invalid } } })).toThrow(/reading record is invalid/);
    }
    const a = { ...attempt('article','bayt','definite'), correct: true, supported: true };
    expect(() => validateOasisJourney({ ...old, groves: { ...old.groves, reading: { ...freshGroveReading(), attempts: [a,a] } } })).toThrow(/reading record is invalid/);
  });
  it('requires taught words and all their familiar shapes without awarding letters', () => {
    const learner = { ...readyOpening(), profile: 'beginner', letters: {} };
    expect(groveReadingReady(learner, ['khatam'], 'ال')).toBe(false);
    const store = makeStore(learner); store.dispatch(hearGroveArticle({ id: 'bayt', form: 'noun' })); store.dispatch(hearGroveArticle({ id: 'bayt', form: 'definite' }));
    store.dispatch(checkGroveStudy(attempt('article','bayt','definite'))); expect(store.getState().oasisJourney.groves.reading.articleIndex).toBe(0);
    const withShapes = { ...learner, letters: Object.fromEntries(LETTERS.map((item) => [item.letter, { recognized: true }])) };
    expect(groveReadingReady(withShapes, ['bayt','khatam','khubz'], 'ال')).toBe(true);
    expect(groveReadingReady({ ...learner, words: {} }, ['bayt'])).toBe(false);
  });
  it('retains heard forms over backup, rejects unplayed answers and keeps study out of FSRS', () => {
    const store = makeStore(), before = structuredClone(store.getState().opening);
    store.dispatch(checkGroveStudy(attempt('article','bayt','definite'))); expect(store.getState().oasisJourney.groves.reading.attempts).toEqual([]);
    store.dispatch(hearGroveArticle({ id: 'bayt', form: 'noun' }));
    let journey = readBackup(buildBackup({ player: { name: 'Reader', level: 1 }, oasisJourney: store.getState().oasisJourney })).data.oasisJourney;
    expect(journey.groves.reading.articleHeard).toEqual(['noun']);
    store.dispatch(hearGroveArticle({ id: 'bayt', form: 'definite' })); store.dispatch(checkGroveStudy(attempt('article','bayt','noun')));
    expect(store.getState().oasisJourney.groves.reading).toMatchObject({ articleIndex: 0, articleSupported: true });
    for (const item of GROVE_ARTICLES) {
      store.dispatch(hearGroveArticle({ id: item.id, form: 'noun' })); store.dispatch(hearGroveArticle({ id: item.id, form: 'definite' })); store.dispatch(checkGroveStudy(attempt('article',item.id,'definite')));
    }
    store.dispatch(checkGroveStudy(attempt('article','khubz','definite','duplicate')));
    expect(store.getState().oasisJourney.groves.reading).toMatchObject({ articleIndex: 3, articleHeard: [], attempts: expect.any(Array) });
    expect(store.getState().oasisJourney.groves.reading.attempts).toHaveLength(4); expect(store.getState().opening).toEqual(before);
  });
  it('records selected turns separately, gates a fresh order and repeats its current quantity', () => {
    const store = makeStore(), order = [1,2,3,4,5,6,7,8,9,10];
    store.dispatch({ type: 'oasisJourney/waterGroveRows' }); store.dispatch(beginGroveCount(order)); expect(store.getState().oasisJourney.groves.harvest.order).toEqual([]);
    store.dispatch(answerGroveStudy(attempt('talk','0','yes'))); expect(store.getState().oasisJourney.groves.reading.talkStage).toBe(0);
    for (let i = 0; i < 4; i++) { store.dispatch(hearGroveTalk(i)); store.dispatch(checkGroveStudy(attempt('talk',String(i),GROVE_TALK[i].answer))); }
    store.dispatch(beginGroveCount(order)); expect(store.getState().oasisJourney.groves.harvest.order).toEqual(order);
    store.dispatch(repeatGroveQuantity(1)); expect(store.getState().oasisJourney.groves.reading.repetitions).toBe(0);
    store.dispatch({ type: 'oasisJourney/hearGroveCount', payload: 1 }); store.dispatch(repeatGroveQuantity(2)); store.dispatch(repeatGroveQuantity(1));
    expect(store.getState().oasisJourney.groves).toMatchObject({ reading: { talkStage: 4, repetitions: 1, recorded: {} }, harvest: { index: 0, supported: true } });
    store.dispatch(recordGroveReply({ id: 'repeat', at: 2500 })); expect(store.getState().oasisJourney.groves.reading.recorded).toEqual({ repeat: 2500 });
    expect(store.getState().opening).toEqual(readyOpening());
  });
  it('keeps labels idempotent in their actual places, without changing word records', () => {
    const store = makeStore(); store.dispatch(checkGroveStudy(attempt('label','nakhla','tamr'))); store.dispatch(checkGroveStudy(attempt('label','nakhla','nakhla'))); store.dispatch(checkGroveStudy(attempt('label','nakhla','nakhla','again')));
    expect(store.getState().oasisJourney.groves.reading.labels).toEqual(['nakhla']); expect(store.getState().oasisJourney.groves.reading.attempts).toHaveLength(2);
    const farm = getOpeningMap('datefarm'); expect(farm.interactions.filter((p) => p.activity === 'grove-label').map((p) => p.word).sort()).toEqual(['nakhla','raml','tamr']);
    const hut = getOpeningMap('farmerhut'), board = hut.interactions.find((p) => p.id === 'article-board'); expect(board.wall).toBe(true); expect(hut.collision.some((p) => p.x === 6 && p.y === 2)).toBe(false);
    expect(readBackup(buildBackup({ player: { name: 'Labels', level: 1 }, oasisJourney: store.getState().oasisJourney })).data.oasisJourney).toEqual(store.getState().oasisJourney);
  });
});
