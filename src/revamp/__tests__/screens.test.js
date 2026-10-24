import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { configureStore } from '@reduxjs/toolkit';
import openingReducer, { hearOpeningWord, setOpeningFact } from '../../store/slices/openingSlice.js';
import { freshOpeningLearning } from '../../data/opening/learning.js';
import { hasSave, wipeSave, readPlace, writePlace, wordOfTheDay, STARTER_WORD, PLACE_KEY, SEEN_KEY, LOOK_KEY, SOUND_KEY } from '../shell/save.js';
import { SETTINGS_KEY, writeSettings, reloadSettings, readSettings, cleanSettings, textTiming, trialOptions } from '../shell/settings.js';
import { PLAYER_LOOKS, readLook, writeLook, frameRect } from '../shell/looks.js';

const DAY = 24 * 60 * 60 * 1000;
const fresh = () => configureStore({ reducer: { opening: openingReducer } });

describe('title: new game wipes only the rebuilt game\'s own save', () => {
  beforeEach(() => localStorage.clear());

  it('clears the opening slice and the gogo-revamp keys, and keeps the settings and everything else', () => {
    const store = fresh();
    store.dispatch(hearOpeningWord({ id: 'kitab', at: 1000 }));
    store.dispatch(setOpeningFact('metMum'));
    writePlace('village-corner', { x: 4, y: 5, dir: 'up' });
    localStorage.setItem(SEEN_KEY, '1000');
    localStorage.setItem(LOOK_KEY, 'kufi');
    localStorage.setItem('gogo-revamp:journey-pinned', 'x');
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ largeText: true }));
    localStorage.setItem(SOUND_KEY, '1');
    localStorage.setItem('persist:gogo-arabic', '{"other":"game"}');
    expect(hasSave(store.getState().opening)).toBe(true);

    wipeSave(store.dispatch);

    expect(store.getState().opening).toEqual(freshOpeningLearning());
    for (const key of [PLACE_KEY, SEEN_KEY, LOOK_KEY, 'gogo-revamp:journey-pinned']) expect(localStorage.getItem(key)).toBe(null);
    expect(JSON.parse(localStorage.getItem(SETTINGS_KEY))).toEqual({ largeText: true });
    expect(localStorage.getItem(SOUND_KEY)).toBe('1');
    expect(localStorage.getItem('persist:gogo-arabic')).toBe('{"other":"game"}');
    expect(hasSave(store.getState().opening)).toBe(false);
    expect(readPlace(['bedroom', 'village-corner'], 'bedroom')).toEqual({ id: 'bedroom', position: null });
    expect(readLook().id).toBe('hijab');
  });

  it('counts a save once the player has been somewhere, heard a word or moved the story on', () => {
    const store = fresh();
    expect(hasSave(store.getState().opening)).toBe(false);
    writePlace('bedroom', null);
    expect(hasSave(store.getState().opening)).toBe(true);
    localStorage.clear();
    store.dispatch(setOpeningFact('metMum'));
    expect(hasSave(store.getState().opening)).toBe(true);
  });
});

describe('title: word of the day', () => {
  it('is the starter word on a fresh save, then one of the words met, the same all day', () => {
    expect(wordOfTheDay(freshOpeningLearning())).toEqual({ id: STARTER_WORD, met: false });
    const store = fresh();
    for (const id of ['kitab', 'sarir', 'nafidha']) store.dispatch(hearOpeningWord({ id, at: 1000 }));
    const o = store.getState().opening;
    const noon = new Date(2026, 9, 5, 12).getTime();
    const today = wordOfTheDay(o, noon);
    expect(today.met).toBe(true);
    expect(['kitab', 'sarir', 'nafidha']).toContain(today.id);
    expect(wordOfTheDay(o, noon + 6 * 60 * 60 * 1000).id).toBe(today.id);
    expect(wordOfTheDay(o, noon + DAY).id).not.toBe(today.id);
  });
});

describe('settings persist on this device', () => {
  beforeEach(() => { localStorage.clear(); reloadSettings(); });

  it('defaults to fast text and calm trials, and keeps what the player changes', () => {
    expect(readSettings()).toMatchObject({ textSpeed: 'fast', calmTrials: true, largeText: false });
    writeSettings({ textSpeed: 'slow', largeText: true, calmTrials: false, reducedMotion: true });
    expect(JSON.parse(localStorage.getItem(SETTINGS_KEY))).toEqual({ textSpeed: 'slow', largeText: true, calmTrials: false, reducedMotion: true });
    expect(reloadSettings()).toEqual({ textSpeed: 'slow', largeText: true, calmTrials: false, reducedMotion: true });
  });

  it('falls back to the default for anything damaged', () => {
    localStorage.setItem(SETTINGS_KEY, '{not json');
    expect(readSettings().textSpeed).toBe('fast');
    expect(cleanSettings({ textSpeed: 'warp', calmTrials: 'yes', largeText: 1 })).toMatchObject({ textSpeed: 'fast', calmTrials: true, largeText: false });
  });

  it('times text from the Platinum letter speeds, Arabic word by word', () => {
    expect(textTiming({ textSpeed: 'fast' })).toEqual({ letterMs: 1000 / 60, wordMs: 8000 / 60 });
    expect(textTiming({ textSpeed: 'slow' }).letterMs).toBe(8000 / 60);
  });

  it('puts the calm way first in a trial question only when calm trials are on', () => {
    const options = [{ key: 'go', label: 'Yes' }, { key: 'calm', label: 'Yes, with no timer' }, { key: 'later', label: 'Not yet' }];
    expect(trialOptions(options, true).map((o) => [o.key, o.label])).toEqual([['calm', 'Yes, with no timer'], ['go', 'Yes, with a timer'], ['later', 'Not yet']]);
    expect(trialOptions(options, false)).toBe(options);
    const reply = [{ key: 'o0', label: 'Bread' }];
    expect(trialOptions(reply, true)).toBe(reply);
  });
});

describe('create your character', () => {
  const atlas = JSON.parse(fs.readFileSync(path.resolve('public/assets/opening/placements.json'), 'utf8')).peopleRows;

  it('uses whole walking rows of the cast atlas that nobody in a rebuilt place wears', () => {
    const used = new Set();
    const root = path.resolve('public/revamp/places');
    for (const id of fs.readdirSync(root)) {
      const file = path.join(root, id, 'place.json');
      if (fs.existsSync(file)) JSON.parse(fs.readFileSync(file, 'utf8')).people.forEach((p) => used.add(p.row));
    }
    for (const look of PLAYER_LOOKS) {
      expect(atlas[look.row]).toBe(look.cast);
      expect(used.has(look.row)).toBe(false);
    }
    expect(new Set(PLAYER_LOOKS.map((l) => l.row)).size).toBe(PLAYER_LOOKS.length);
    expect(frameRect(212, 'up', 3)).toEqual({ x: (3 * 4 + 3) * 16, y: 212 * 24, w: 16, h: 24 });
  });

  it('remembers the chosen look and falls back to the original player', () => {
    localStorage.clear();
    expect(readLook().row).toBe(0);
    writeLook('ghutra');
    expect(readLook().row).toBe(212);
    localStorage.setItem(LOOK_KEY, 'cape');
    expect(readLook().id).toBe('hijab');
  });
});
