import { beforeEach, describe, expect, it, vi } from 'vitest';
const fakes = vi.hoisted(() => ({ line: vi.fn(), replacement: vi.fn(), speak: vi.fn(), stop: vi.fn() }));
vi.mock('../../services/elevenV4Audio.js', () => ({ generatedLine: fakes.line, generatedReplacement: fakes.replacement }));
vi.mock('../../services/ttsService.js', () => ({ speakArabic: fakes.speak, stopSpeech: fakes.stop }));
import { playPage, playWord, stopWord } from '../shell/sound.js';
let players;
beforeEach(() => {
  vi.clearAllMocks();
  players = [];
  fakes.line.mockReturnValue(null); fakes.replacement.mockReturnValue(null);
  globalThis.Audio = class {
    constructor(url) { this.url = url; this.play = vi.fn().mockResolvedValue(); this.pause = vi.fn(); players.push(this); }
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
    globalThis.Audio = class { constructor() { this.pause = vi.fn(); this.play = () => new Promise((_, no) => { reject = no; }); players.push(this); } };
    fakes.line.mockReturnValue({file:'assets/voices/v4/kitab.mp3'});
    const pending = playWord('kitab', 'كِتَابٌ');
    stopWord(); reject(new Error('old request failed'));
    await pending;
    expect(players).toHaveLength(1);
    expect(fakes.speak).not.toHaveBeenCalled();
  });
});
