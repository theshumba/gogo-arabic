import { describe, it, expect, vi } from 'vitest';
vi.mock('../../data/opening/elevenV4Audio.json', () => ({ default: {
  clips: { mum: { file: 'assets/voices/v4/mum.mp3', modelId: 'eleven_v4' }, word: { file: 'assets/voices/v4/word.mp3' } },
  lookups: { '["Mum","ar","صَبَاحُ الْخَيْرِ"]': 'mum' },
  replacements: { 'public/assets/opening/audio/kitab.m4a': 'word' },
} }));
import { generatedLine, generatedReplacement } from '../elevenV4Audio.js';

describe('v4 audio selection', () => {
  it('keeps the speaker and language attached to the line', () => {
    expect(generatedLine('Mum', 'ar', 'صَبَاحُ الْخَيْرِ').file).toContain('mum.mp3');
    expect(generatedLine('Fatima', 'ar', 'صَبَاحُ الْخَيْرِ')).toBeNull();
    expect(generatedLine('Mum', 'en', 'صَبَاحُ الْخَيْرِ')).toBeNull();
  });
  it('only replaces files with a completed generated recording', () => {
    expect(generatedReplacement('public/assets/opening/audio/kitab.m4a').file).toContain('word.mp3');
    expect(generatedReplacement('public/assets/opening/audio/unknown.wav')).toBeNull();
  });
});
