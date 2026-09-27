import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { saveToSlot, loadSlot, buildBackup, readBackup, SAVE_VERSION } from '../saveManager.js';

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
