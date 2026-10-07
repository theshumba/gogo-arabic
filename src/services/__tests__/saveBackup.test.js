import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { saveToSlot, loadSlot, buildBackup, readBackup, SAVE_VERSION } from '../saveManager.js';
import { freshOpeningLearning, DISTRICT } from '../../data/opening/learning.js';
import { freshOasisLife, townAtMinute } from '../../data/oasis/life.js';
import { freshVillageLife } from '../../data/oasis/villageLife.js';

const storage = {};
beforeEach(() => {
  Object.keys(storage).forEach((k) => delete storage[k]);
  vi.stubGlobal('localStorage', {
    getItem: (k) => storage[k] ?? null,
    setItem: (k, v) => { storage[k] = v; },
    removeItem: (k) => { delete storage[k]; },
  });
});
afterEach(() => vi.unstubAllGlobals());

const bigState = () => {
  const fsrsCards = {};
  for (let i = 0; i < 6000; i++) fsrsCards[`word_${i}`] = { due: i, stability: 2.5, difficulty: 5, note: 'كِتَابٌ جَمِيلٌ' };
  return { player: { name: 'يوسف', level: 3, currentZone: 'oasis_village' }, vocabulary: { fsrsCards }, stats: { totalPlayTime: 10 }, ui: { open: true } };
};

describe('saves with a large real-sized state', () => {
  it('saves and loads thousands of words with Arabic text without crashing', async () => {
    const state = bigState();
    await saveToSlot(1, { getState: () => state });
    const loaded = loadSlot(1);
    expect(Object.keys(loaded.data.vocabulary.fsrsCards)).toHaveLength(6000);
    expect(loaded.data.player.name).toBe('يوسف');
    expect(loaded.data.vocabulary.fsrsCards.word_5999.note).toBe('كِتَابٌ جَمِيلٌ');
  });
});

describe('backup files', () => {
  it('keeps partial village work in a backup and rejects impossible completion', () => {
    const villageLife = freshVillageLife();
    villageLife.stock.placed = ['jarra']; villageLife.host.stage = 2;
    const state = { ...bigState(), villageLife };
    expect(readBackup(buildBackup(state)).data.villageLife).toEqual(villageLife);
    expect(() => readBackup(buildBackup({ ...state, villageLife: { ...villageLife, host: { ...villageLife.host, complete: true } } }))).toThrow(/village visit record is invalid/);
  });
  it('round-trips connected work, actor positions and one recoverable import, rejecting malformed work before a load', () => {
    const oasisLife = { ...freshOasisLife(), town: townAtMinute(360), workers: { yasmin: { x: 17, y: 11, dir: 'up' } }, importBackup: freshOasisLife() };
    const state = { ...bigState(), oasisLife };
    expect(readBackup(buildBackup(state)).data.oasisLife).toEqual(oasisLife);
    const invalid = { ...oasisLife, town: { ...oasisLife.town, stock: { water: 0, flour: 2, bread: 999 } } };
    expect(() => readBackup(buildBackup({ ...state, oasisLife: invalid }))).toThrow(/workyard save is invalid/);
    expect(() => readBackup(buildBackup({ ...state, oasisLife: { ...oasisLife, workers: { yasmin: { x: 17, y: 9, dir: 'up' } } } }))).toThrow(/workyard save is invalid/);
  });
  it('round-trips normal opening progress, active trial and one import recovery snapshot', () => {
    const opening = freshOpeningLearning(); opening.started = true; opening.profile = 'reader';
    opening.trial = { id: 'trial', status: 'active', index: 3, words: DISTRICT.words, missed: [], startedAt: 1700000000000, deadline: null };
    opening.importBackup = freshOpeningLearning();
    const state = { ...bigState(), opening };
    expect(readBackup(buildBackup(state)).data.opening).toEqual(opening);
  });
  it('round-trips the game through a backup file and drops transient slices', () => {
    const text = buildBackup(bigState());
    const save = readBackup(text);
    expect(save.version).toBe(SAVE_VERSION);
    expect(save.playerName).toBe('يوسف');
    expect(Object.keys(save.data.vocabulary.fsrsCards)).toHaveLength(6000);
    expect(save.data.ui).toBeUndefined();
  });

  it('rejects files that are not Gogo Arabic saves', () => {
    expect(() => readBackup('{"hello":1}')).toThrow(/not a Gogo Arabic save/);
    expect(() => readBackup('not json')).toThrow(/not a Gogo Arabic save/);
  });
});
