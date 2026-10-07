import { describe, it, expect } from 'vitest';
import { importOpeningExperiment, availableOpeningExperiments } from '../opening/import.js';
import { DISTRICT, openingProgress } from '../opening/learning.js';
import openingReducer, { startOpening, importOriginalOpening, restoreBeforeOpeningImport } from '../../store/slices/openingSlice.js';
import { createDemoGuard } from '../../store/demoGuard.js';
import { configureStore } from '@reduxjs/toolkit';

const at = 1700000000000;
const original = () => ({ space: 'bedroom', x: 7, y: 3, dir: 'down', level: 'new', carrying: null, flags: {}, words: {}, letters: {}, how: {}, strong: {}, due: {}, npcPos: {} });
const decode = (data) => importOpeningExperiment(JSON.stringify(data), 'v1-pixel', at);
describe('explicit original opening import', () => {
  it('copies learned words and original modalities without creating FSRS, delayed recall or speaking evidence', () => {
    const save = original(); save.words = { khubz: 'learned', maa: 'heard' }; save.how.khubz = 'listen'; save.strong.khubz = true; save.due.khubz = at / 1000;
    save.letters['خ'] = 'learned';
    const result = decode(save);
    expect(result.words.khubz.primary).toBe('listen'); expect(result.words.maa.taughtAt).toBeUndefined();
    expect(result.words.khubz.modalities.listen).toMatchObject({ independent: 0, dueAt: at + 45000 });
    expect(result.words.khubz.modalities.listen.card).toBeUndefined(); expect(result.exchanges).toEqual({});
    expect(result.letters['خ']).toMatchObject({ recognized: true, assessed: false, source: 'original-opening' });
    expect(openingProgress(result, at).strong).toBe(0);
  });
  it('preserves a completed original story as imported progress without inventing a new trial result', () => {
    const save = original(); save.flags = { metMum: true, gotErrand: true, hasBread: true, gaveBread: true, tariqOpen: true };
    for (const id of DISTRICT.words) { save.words[id] = 'learned'; save.how[id] = 'read'; save.strong[id] = true; }
    save.level = 'reads'; const result = decode(save);
    expect(result.facts.roadOpen).toBe(true); expect(result.imported.originalRoadOpen).toBe(true);
    expect(result.trial).toBeNull(); expect(result.trialHistory).toEqual([]); expect(openingProgress(result, at).ready).toBe(false);
  });
  it('rejects malformed coordinates, content, future formats and inconsistent bread or road consequences', () => {
    for (const patch of [{ space: 'unknown' }, { x: -1 }, { x: 1.2 }, { words: { invented: 'learned' } }, { how: { khubz: 'spoken' } },
      { flags: { hasBread: true } }, { flags: { tariqOpen: true } }, { carrying: 'bread' }, { level: 'expert' }, { letters: { 'خ': true } }]) {
      expect(() => decode({ ...original(), ...patch })).toThrow(/valid original opening save/);
    }
    expect(() => decode({ format: 'other-save', data: original() })).toThrow();
    expect(() => importOpeningExperiment('{}', '__proto__', at)).toThrow();
  });
  it('recovers a valid blocked position onto the map start, and accepts tagged files from another address', () => {
    const save = original(); save.x = 0; save.y = 0;
    const result = importOpeningExperiment(JSON.stringify({ format: 'gogo-opening-experiment', variant: 'v2-hd2d', data: save }), undefined, at);
    expect(result.position).toEqual({ x: 7, y: 3, dir: 'down' }); expect(result.imported.safeArrivalChanged).toBe(true);
  });
  it('keeps only one recoverable previous opening, and leaves demo saves untouched', () => {
    let state = openingReducer(undefined, startOpening()); const before = state;
    state = openingReducer(state, importOriginalOpening({ text: JSON.stringify(original()), variant: 'v1-pixel', at }));
    expect(state.importBackup).toEqual(before); expect(openingReducer(state, restoreBeforeOpeningImport())).toEqual(before);
    const store = configureStore({ reducer: { opening: openingReducer }, middleware: (defaults) => defaults().concat(createDemoGuard(true)) });
    const demoBefore = store.getState(); store.dispatch(importOriginalOpening({ text: JSON.stringify(original()), variant: 'v1-pixel', at }));
    expect(store.getState()).toEqual(demoBefore);
  });
  it('reads all five source keys without writing or resetting any of them', () => {
    const calls = [], storage = { getItem(key) { calls.push(key); return key.endsWith('v1-pixel') ? JSON.stringify(original()) : null; } };
    expect(availableOpeningExperiments(storage)).toHaveLength(1); expect(calls).toHaveLength(5);
    expect(calls.every((key) => key.startsWith('gogo-five-learning-'))).toBe(true);
  });
  it('refuses a new road word forged into an original four-place save', () => {
    const value = original(); value.words.tibn = 'learned';
    expect(() => importOpeningExperiment(JSON.stringify(value), 'v1-pixel', at)).toThrow();
  });
  it('does not prevent entry when browser storage access is denied', () => {
    expect(availableOpeningExperiments({ getItem() { throw new Error('Storage denied'); } })).toEqual([]);
  });
});
