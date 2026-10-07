import { describe, it, expect } from 'vitest';
import { freshGroves, freshOasisJourney, validateOasisJourney } from '../oasis/journey.js';
import { GROVE_NUMBERS, GROVE_DISTRICT } from '../oasis/groveCurriculum.js';
import { NATIVE_WORDS, nativeLetterFor } from '../oasis/roadCurriculum.js';
import { getOpeningMap } from '../opening/placements.js';
import { freshOpeningLearning, groveProgress, openingProgress } from '../opening/learning.js';
import reducer, { requestGroveRing, takeGroveRing, returnGroveRing, seeGroveSeedling, waterGroveRows, beginGroveCount, hearGroveCount, fillGroveBasket, checkGroveBasket, takeGroveBasket, deliverGroveBasket } from '../../store/slices/oasisJourneySlice.js';
import openingReducer, { hearOpeningWord, teachOpeningWord, answerOpeningWord, startOpeningTrial, answerOpeningTrial, recognizeOpeningLetter } from '../../store/slices/openingSlice.js';
import { buildBackup, readBackup } from '../../services/saveManager.js';

describe('Palm Groves story, learning and save boundaries', () => {
  it('adds old journey defaults and rejects impossible or duplicated quantity records', () => {
    const fresh = freshOasisJourney(), old = { version: 1, road: fresh.road };
    expect(validateOasisJourney(old)).toEqual(fresh);
    for (const h of [{ filled: 11 }, { carried: true }, { order: [1,1,2,3,4,5,6,7,8,9] }, { delivered: true, carried: true }]) {
      expect(() => validateOasisJourney({ ...fresh, groves: { ...fresh.groves, harvest: { ...fresh.groves.harvest, ...h } } })).toThrow(/Groves record is invalid/);
    }
    const a = { token: 'once', at: 1000, target: 1, selected: 1, supported: false, correct: true };
    expect(() => validateOasisJourney({ ...fresh, groves: { ...fresh.groves, attempts: [a,a] } })).toThrow(/Groves record is invalid/);
  });
  it('keeps a found ring before accepting, returns it once and projects it onto a real table', () => {
    let s = reducer(undefined, takeGroveRing()); s = reducer(s, requestGroveRing()); s = reducer(s, returnGroveRing());
    expect(reducer(s, returnGroveRing())).toEqual(s);
    expect(getOpeningMap('groveshelter', {}, null, undefined, s).sprites.some((p) => p.objectId === 'lost-ring')).toBe(false);
    const room = getOpeningMap('salmahome', {}, null, undefined, s), ring = room.sprites.find((p) => p.objectId === 'returned-ring');
    expect(room.supports.some((support) => support.id === ring.supportId)).toBe(true);
  });
  it('requires heard quantities, retains wrong baskets, deduplicates and stores a finite order once', () => {
    let s = reducer(undefined, seeGroveSeedling());
    s = { ...s, groves: { ...s.groves, reading: { ...s.groves.reading, talkStage: 4 } } };
    s = reducer(s, beginGroveCount([1,2,3,4,5,6,7,8,9,10])); expect(s.groves.harvest.order).toEqual([]);
    s = reducer(s, waterGroveRows()); s = reducer(s, beginGroveCount([1,2,3,4,5,6,7,8,9,10]));
    expect(reducer(s, fillGroveBasket(1))).toEqual(s);
    s = reducer(s, hearGroveCount(1)); s = reducer(s, checkGroveBasket({ token: 'wrong', at: 1000 }));
    expect(s.groves.harvest).toMatchObject({ index: 0, supported: true });
    expect(reducer(s, checkGroveBasket({ token: 'wrong', at: 1000 }))).toEqual(s);
    for (let target = 1; target <= 10; target++) {
      s = reducer(s, hearGroveCount(target)); for (let i = 0; i < target; i++) s = reducer(s, fillGroveBasket(1));
      s = reducer(s, checkGroveBasket({ token: `count-${target}`, at: 2000 + target }));
    }
    s = reducer(s, takeGroveBasket()); expect(s.groves.harvest.carried).toBe(true);
    expect(getOpeningMap('datestore', {}, null, undefined, s).sprites.some((p) => p.objectId === 'finished-basket')).toBe(false);
    s = reducer(s, deliverGroveBasket()); expect(reducer(s, takeGroveBasket())).toEqual(s); expect(reducer(s, deliverGroveBasket())).toEqual(s);
    expect(s.groves.attempts).toHaveLength(11);
    expect(getOpeningMap('datestore', {}, null, undefined, s).sprites.some((p) => p.objectId === 'finished-basket')).toBe(true);
    expect(readBackup(buildBackup({ player: { name: 'Groves', level: 1 }, oasisJourney: s })).data.oasisJourney).toEqual(s);
  });
  it('uses exactly one unknown letter and refuses a letter before its word is taught', () => {
    const known = { 'خ': true, 'ب': true, 'ز': true, 'ا': true, 'ت': true, 'ي': true, 'ن': true };
    expect(nativeLetterFor('nakhla', known)).toBeNull();
    for (const [id, letter] of [['nabta','ة'],['nakhla','ل'],['khatam','م'],['tamr','ر']]) {
      expect(nativeLetterFor(id, known)?.letter).toBe(letter);
      let s = { ...freshOpeningLearning(), profile: 'beginner', letters: { ...known }, facts: { roadOpen: true } };
      expect(openingReducer(s, recognizeOpeningLetter({ letter, correct: true })).letters[letter]).toBeUndefined();
      s = openingReducer(s, hearOpeningWord({ id, at: 1000 })); s = openingReducer(s, teachOpeningWord({ id, at: 1001, modality: 'listen', context: 'datefarm' }));
      s = openingReducer(s, recognizeOpeningLetter({ letter, correct: true })); expect(s.letters[letter]?.recognized).toBe(true); known[letter] = true;
    }
  });
  it('requires delayed independent recall for all twenty and passes only the Groves consequence', () => {
    let s = { ...freshOpeningLearning(), profile: 'reader', facts: { delivered: true, roadOpen: true } };
    for (const id of GROVE_DISTRICT.words) { s = openingReducer(s, hearOpeningWord({ id, at: 1000 })); s = openingReducer(s, teachOpeningWord({ id, at: 1001, modality: 'read', context: 'groves' })); }
    expect(groveProgress(s, 2000)).toMatchObject({ total: 20, taught: 20, strong: 0, ready: false });
    const refusal = openingReducer(s, startOpeningTrial({ district: 'groves', words: GROVE_DISTRICT.words, at: 2000, calm: true, token: 'too-soon' })); expect(refusal.trial).toBeNull();
    for (const id of GROVE_DISTRICT.words) s = openingReducer(s, answerOpeningWord({ id, at: 48000, modality: 'read', correct: true, token: `review-${id}`, context: 'elsewhere' }));
    expect(groveProgress(s, 48000).ready).toBe(true); expect(openingProgress(s, 48000).total).toBe(16);
    s = openingReducer(s, startOpeningTrial({ district: 'groves', words: GROVE_DISTRICT.words, at: 48001, calm: true, token: 'groves-trial' }));
    for (const id of GROVE_DISTRICT.words) s = openingReducer(s, answerOpeningTrial({ id, at: 49000, correct: true, assisted: false, token: `trial-${id}` }));
    expect(s.facts.grovesPassed).toBe(true); expect(s.trialHistory).toHaveLength(1); expect(s.words.num_1.modalities.read.lastKind).toBe('trial');
    expect(openingReducer(s, answerOpeningTrial({ id: 'num_10', at: 49001, correct: true, token: 'again' }))).toEqual(s);
  });
  it('keeps number pictures distinct and Omar in one current workplace', () => {
    expect(new Set(GROVE_NUMBERS.map((id) => NATIVE_WORDS[id].quantity)).size).toBe(10);
    for (const town of [{ deliveries: 0, channelRepaired: false, minute: 360 }, { deliveries: 1, channelRepaired: false, minute: 360 }, { deliveries: 1, channelRepaired: true, minute: 360 }]) {
      const maps = ['backlanes', 'grovechannel', 'datefarm'].map((id) => getOpeningMap(id, {}, { town: { ...town, stock: {}, bag: {}, phase: 'idle' } }));
      expect(maps.flatMap((map) => map.people).filter((p) => p.id === 'omar')).toHaveLength(1);
    }
    expect(freshGroves().harvest.delivered).toBe(false);
  });
});
