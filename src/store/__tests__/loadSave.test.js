import { describe, it, expect } from 'vitest';
import { combineReducers } from '@reduxjs/toolkit';
import { withLoadSave, loadSave } from '../loadSave.js';

const player = (state = { name: 'New', level: 1 }, action) => (action.type === 'player/level' ? { ...state, level: state.level + 1 } : state);
const vocabulary = (state = { fsrsCards: {}, _persist: { version: 11, rehydrated: true } }) => state;
const ui = (state = { dialogueOpen: false }) => state;

const reducer = withLoadSave(combineReducers({ player, vocabulary, ui }));

describe('withLoadSave', () => {
  it('replaces saved slices with the loaded save', () => {
    const state = reducer(undefined, { type: '@@init' });
    const next = reducer(state, loadSave({ player: { name: 'Yusuf', level: 7 }, vocabulary: { fsrsCards: { kitab: { due: 1 } } } }));
    expect(next.player).toEqual({ name: 'Yusuf', level: 7 });
    expect(next.vocabulary.fsrsCards).toEqual({ kitab: { due: 1 } });
  });

  it('keeps the live persist bookkeeping of nested slices', () => {
    const state = reducer(undefined, { type: '@@init' });
    const next = reducer(state, loadSave({ vocabulary: { fsrsCards: {}, _persist: { version: 1, rehydrated: false } } }));
    expect(next.vocabulary._persist).toEqual({ version: 11, rehydrated: true });
  });

  it('leaves slices that are not in the save untouched and ignores unknown keys', () => {
    const state = reducer(undefined, { type: '@@init' });
    const next = reducer(state, loadSave({ player: { name: 'A', level: 2 }, unknownSlice: { x: 1 } }));
    expect(next.ui).toBe(state.ui);
    expect(next.unknownSlice).toBeUndefined();
  });

  it('passes every other action straight through', () => {
    const state = reducer(undefined, { type: '@@init' });
    expect(reducer(state, { type: 'player/level' }).player.level).toBe(2);
  });
});
