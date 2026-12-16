import { beforeEach, describe, expect, it, vi } from 'vitest';
const fakes = vi.hoisted(() => ({
  line: vi.fn(),
  replacement: vi.fn(),
  speak: vi.fn(),
  stop: vi.fn(),
}));
vi.mock('../../services/elevenV4Audio.js', () => ({
  generatedLine: fakes.line,
  generatedReplacement: fakes.replacement,
}));
vi.mock('../../services/ttsService.js', () => ({
  speakArabic: fakes.speak,
  stopSpeech: fakes.stop,
}));
import { playPage, playWord, stopWord } from '../shell/sound.js';
let players;
beforeEach(() => {
  vi.clearAllMocks();
  players = [];
  fakes.line.mockReturnValue(null);
  fakes.replacement.mockReturnValue(null);
  globalThis.Audio = class {
    constructor(url) {
      this.url = url;
      this.play = vi.fn().mockResolvedValue();
      this.pause = vi.fn();
      players.push(this);
    }
  };
  stopWord();
});
describe('recorded voices in the rebuilt opening', () => {
  it('plays the character recording instead of the generic phrase recording', async () => {
    fakes.line.mockReturnValue({ file: 'assets/voices/v4/fatima.mp3' });
    await playPage({ who: 'Fatima', ar: 'السَّلَامُ عَلَيْكُمْ', sound: 'salam' });
    expect(fakes.line).toHaveBeenCalledWith('Fatima', 'ar', 'السَّلَامُ عَلَيْكُمْ');
    expect(players).toHaveLength(1);
    expect(players[0].url).toContain('voices/v4/fatima.mp3');
  });
  it('gives stage directions to the narrator while keeping the displayed character name', async () => {
    await playPage({ who: 'Fatima', voiceSpeaker: 'Narrator', en: 'Fatima lifts a loaf.' });
    expect(fakes.line).toHaveBeenCalledWith('Narrator', 'en', 'Fatima lifts a loaf.');
  });
  it('does not start another recording or browser speech after a stopped request fails', async () => {
    let reject;
    globalThis.Audio = class {
      constructor() {
        this.pause = vi.fn();
        this.play = () =>
          new Promise((_, no) => {
            reject = no;
          });
        players.push(this);
      }
    };
    fakes.line.mockReturnValue({ file: 'assets/voices/v4/kitab.mp3' });
    const pending = playWord('kitab', 'كِتَابٌ');
    stopWord();
    reject(new Error('old request failed'));
    await pending;
    expect(players).toHaveLength(1);
    expect(fakes.speak).not.toHaveBeenCalled();
  });
});

import { preference, underSpeech } from '../sound/mix.js';
import { speechInBackground } from '../shell/sound.js';
it('a quiet link does not overwrite the next ordinary visit', () => {
  const local = new Map();
  vi.stubGlobal('localStorage', {
    getItem: (k) => local.get(k),
    setItem: (k, v) => local.set(k, v),
  });
  try {
    const silent = preference('?v=4&quiet');
    expect(silent.quiet()).toBe(true);
    expect(preference('').quiet()).toBe(false);
    silent.set(false);
    expect(silent.quiet()).toBe(false);
    const normal = preference('');
    normal.set(true);
    expect(preference('').quiet()).toBe(true);
    expect(local.size).toBe(1);
  } finally {
    vi.unstubAllGlobals();
  }
});
it('a late end of one line cannot drown the next one out', async () => {
  fakes.line.mockReturnValue({ file: 'audio.mp3' });
  expect(underSpeech()).toBe(1);
  await playWord('k', 'خَلْفَ');
  expect(underSpeech()).toBeLessThan(0.2);
  await playWord('l', 'كِتَابٌ');
  players[0].onended();
  expect(underSpeech()).toBeLessThan(0.2);
  players[1].onended();
  expect(underSpeech()).toBe(1);
  await playWord('l', 'كِتَابٌ');
  speechInBackground(true);
  expect(underSpeech()).toBe(1);
  expect(players[2].pause).toHaveBeenCalled();
  expect(await playWord('l', 'كِتَابٌ')).toBe(false);
  expect(players).toHaveLength(3);
  speechInBackground(false);
});
