import { describe, it, expect } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import { freshOpeningLearning, nextOpeningLetter, openingProgress, openingDueWords, DISTRICT } from '../opening/learning.js';
import { getOpeningMap, openingBlocked } from '../opening/placements.js';
import { roadTransition } from '../oasis/roadPlaces.js';
import { nativeLetterFor } from '../oasis/roadCurriculum.js';
import { freshOasisJourney, validateOasisJourney } from '../oasis/journey.js';
import openingReducer, { hearOpeningWord, teachOpeningWord, recognizeOpeningLetter, answerOpeningWord } from '../../store/slices/openingSlice.js';
import journeyReducer, { introduceRoadRun, landRoadStep, findRoadStraw, skipDemoRoad, resetDemoRoad } from '../../store/slices/oasisJourneySlice.js';
import { createDemoGuard } from '../../store/demoGuard.js';
import { buildBackup, readBackup } from '../../services/saveManager.js';

describe('approved first road', () => {
  it('connects both gated village branches through the planned grove-path and supports straw above sand', () => {
    const map = getOpeningMap('northroad');
    expect(map.mapId).toBe('oasis_village:palm_groves:grove-path');
    for (const [place, id] of [['village', 'exit'], ['backlanes', 'groves-path']]) {
      const gate = getOpeningMap(place).interactions.find((item) => item.id === id);
      expect(gate.gate).toBe('roadOpen'); expect(gate.warp.to).toBe('northroad');
    }
    const straw = map.sprites.find((item) => item.objectId === 'gate-straw');
    expect(straw.supportId).toBe('feed-stand');
    expect(openingBlocked(map, 12, 18)).toBe(true);
    expect(roadTransition(map, { x: 12, y: 17 }, 'down')).toEqual({ x: 12, y: 19, kind: 'jump' });
    expect(openingBlocked(map, 12, 19)).toBe(false);
    expect(roadTransition(map, { x: 12, y: 19 }, 'up')).toBeNull();
    expect(openingBlocked(map, 9, 18)).toBe(false);
  });
  it('offers only the one missing letter, with no earlier letters silently granted', () => {
    const opening = freshOpeningLearning(); opening.profile = 'beginner'; opening.facts.roadOpen = true;
    expect(nextOpeningLetter(opening, 'tibn')).toBeNull();
    opening.letters['ت'] = true; expect(nextOpeningLetter(opening, 'tibn')).toBeNull();
    opening.letters['ب'] = true; expect(nextOpeningLetter(opening, 'tibn')).toBeNull();
    opening.words.tibn = { taughtAt: 1000 }; expect(nextOpeningLetter(opening, 'tibn')?.letter).toBe('ن');
    expect(nativeLetterFor('tibn', {})).toBeNull();
    opening.facts.roadOpen = false; expect(nextOpeningLetter(opening, 'tibn')).toBeNull();
  });
  it('requires the taught straw and gate before recording nun and reviews straw outside the unchanged sixteen-word trial', () => {
    const opening = freshOpeningLearning(); opening.profile = 'beginner'; opening.letters = { 'ت': true, 'ب': true };
    const store = configureStore({ reducer: { opening: openingReducer }, preloadedState: { opening } });
    const recognize = () => store.dispatch(recognizeOpeningLetter({ letter: 'ن', correct: true }));
    recognize(); expect(store.getState().opening.letters['ن']).toBeUndefined();
    store.dispatch(hearOpeningWord({ id: 'tibn', at: 1000 })); store.dispatch(teachOpeningWord({ id: 'tibn', modality: 'listen', at: 1001, context: 'northroad' }));
    recognize(); expect(store.getState().opening.letters['ن']).toBeUndefined();
    const gated = { ...store.getState().opening, facts: { roadOpen: true } };
    const next = openingReducer(gated, recognizeOpeningLetter({ letter: 'ن', correct: true }));
    expect(next.letters).toEqual({ 'ت': true, 'ب': true, 'ن': { recognized: true } });
    expect(openingDueWords(next, 47000)).toContain('tibn');
    const recalled = openingReducer(next, answerOpeningWord({ id: 'tibn', modality: 'listen', correct: true, at: 48000, token: 'straw-review', context: 'groveentry' }));
    expect(recalled.words.tibn.modalities.listen.delayedRecallAt).toBe(48000);
    expect(openingProgress(recalled, 48000)).toMatchObject({ total: 16, taught: 0, strong: 0, ready: false });
    expect(DISTRICT.words).not.toContain('tibn');
  });
  it('records real road movement without learning, ignores other worlds and refuses demo bypasses in normal play', () => {
    let state = journeyReducer(undefined, introduceRoadRun());
    state = journeyReducer(state, landRoadStep({ map: 'village', running: true, kind: 'step' }));
    expect(state.road.runSteps).toBe(0);
    for (let index = 0; index < 9; index++) state = journeyReducer(state, landRoadStep({ map: 'northroad', running: true, kind: 'step' }));
    state = journeyReducer(state, landRoadStep({ map: 'northroad', kind: 'jump' }));
    expect(state.road).toMatchObject({ runSteps: 6, ledgeCrossed: true });
    expect(journeyReducer(state, skipDemoRoad('straw'))).toEqual(state);
    expect(journeyReducer(state, resetDemoRoad())).toEqual(state);
    const store = configureStore({ reducer: { opening: openingReducer, oasisJourney: journeyReducer }, middleware: (defaults) => defaults().concat(createDemoGuard(true)) });
    const before = store.getState().opening; store.dispatch(findRoadStraw()); store.dispatch(hearOpeningWord({ id: 'tibn', at: 1000 }));
    expect(store.getState().opening).toEqual(before); expect(store.getState().oasisJourney.road.strawFound).toBe(true);
  });
  it('round-trips partial road work and rejects malformed progress before loading', () => {
    const oasisJourney = freshOasisJourney(); oasisJourney.road.introduced = true; oasisJourney.road.runSteps = 2;
    const state = { player: { name: 'Road learner', level: 1 }, oasisJourney };
    expect(readBackup(buildBackup(state)).data.oasisJourney).toEqual(oasisJourney);
    for (const patch of [{ runSteps: 7 }, { runSteps: 2, introduced: false }, { ledgeCrossed: 'yes' }]) expect(() => validateOasisJourney({ ...oasisJourney, road: { ...oasisJourney.road, ...patch } })).toThrow(/journey record is invalid/);
    expect(validateOasisJourney({ ...oasisJourney, fakeMastery: true }).fakeMastery).toBeUndefined();
  });
});
