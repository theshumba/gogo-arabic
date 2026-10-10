import { describe, it, expect, vi } from 'vitest';
import { baghdadDemoMoment } from '../baghdadDemo.js';
import { validateBaghdad, freshBaghdad } from '../baghdad.js';
import { baghdadCanWrite, baghdadWordsTaught, BAGHDAD_CONVERSATION_WORDS } from '../baghdadLearning.js';
import { baghdadAudioSources, baghdadAudioOverlay, createBaghdadDevelopmentAudio } from '../baghdadAudio.js';
const manifest = () => ({ clips: Object.fromEntries(Object.entries(baghdadAudioSources()).map(([id, line]) => [id, { ar: line.ar, en: line.en, file: id + '.wav', sha256: 'a'.repeat(64), nativeHumanRecording: false, review: 'pending-native-review' }])), nativeHumanRecording: false, releaseReady: false });
describe('Baghdad learning boundaries and private audio, no live acceptance', () => {
  it('requires words taught in the actual modality, and never creates their records', () => {
    const s = baghdadDemoMoment('correction'), o = { profile: 'beginner', words: Object.fromEntries(BAGHDAD_CONVERSATION_WORDS.correction.map(id => [id, { taughtAt: 1, modalities: { read: { taughtAt: 1 } } }])) }, before = JSON.stringify(o);
    expect(baghdadWordsTaught(o, s)).toBe(false); expect(baghdadCanWrite(o, s)).toBe(false); expect(JSON.stringify(o)).toBe(before);
    o.profile = 'letters'; expect(baghdadWordsTaught(o, s)).toBe(true); expect(baghdadCanWrite(o, s)).toBe(true);
    delete o.words.tarjama.modalities.read.taughtAt; expect(baghdadWordsTaught(o, s)).toBe(false); expect(baghdadCanWrite(o, s)).toBe(false);
  });
  it('upgrades the older owned supported-reading leaf without inventing heard/model/practice evidence', () => {
    const old = baghdadDemoMoment('request'); old.version = 1; old.supported = true;
    for (const id of ['heard', 'models', 'repetitions', 'practised']) delete old[id];
    const before = JSON.stringify(old), upgraded = validateBaghdad(old);
    expect(upgraded).toMatchObject({ version: 2, supported: true, heard: false, models: [], repetitions: 0, practised: [] }); expect(upgraded.work).toEqual(old.work); expect(JSON.stringify(old)).toBe(before);
  });
  it('rejects heard models without their prompt, unrelated models and invented speaking/raw text', () => {
    for (const mutate of [s => { s.models = ['bgLoan']; }, s => { s.heard = true; s.models = ['bgKeepOlder']; }, s => { s.practised = ['unknown']; }, s => { s.spoken = true; }, s => { s.repetitions = -1; }]) { const s = baghdadDemoMoment('request'); mutate(s); expect(() => validateBaghdad(s)).toThrow(); }
    expect(validateBaghdad()).toEqual(freshBaghdad());
  });
  it('adds only new private audio rows and preserves every older model object exactly', () => {
    const earlier = { sijill: { ar: 'سِجِلٌّ', file: 'old.wav', teacherJudgement: 'untouched', nested: { earlier: true } } }, before = JSON.stringify(earlier), rows = baghdadAudioOverlay(earlier, manifest());
    expect(rows.sijill).toBe(earlier.sijill); expect(JSON.stringify(earlier)).toBe(before); expect(Object.keys(rows)).toHaveLength(Object.keys(baghdadAudioSources()).length + 1);
    expect(() => baghdadAudioOverlay({ ...earlier, tarjama: earlier.sijill }, manifest())).toThrow('Do not replace');
    const mismatched = manifest(); mismatched.clips.bgLoan.ar = 'wrong'; expect(() => baghdadAudioOverlay(earlier, mismatched)).toThrow();
  });
  it('resolves playback only on actual end, never on the play promise alone', async () => {
    let created; const audio = createBaghdadDevelopmentAudio(manifest(), file => '/private-fixture/' + file, uri => (created = { uri, pause: vi.fn(), play: vi.fn(() => Promise.resolve()) }));
    const ended = vi.fn(), promise = audio.play('bgLoan').then(ended); await Promise.resolve(); expect(ended).not.toHaveBeenCalled(); created.onended(); await promise; expect(ended).toHaveBeenCalledOnce(); expect(created.uri).toBe('/private-fixture/bgLoan.wav');
  });
  for (const failure of ['play', 'media', 'stop']) it('rejects private playback on ' + failure, async () => {
    let created; const audio = createBaghdadDevelopmentAudio(manifest(), file => file, () => (created = { pause: vi.fn(), play: () => failure === 'play' ? Promise.reject(new Error('failed')) : Promise.resolve() }));
    const promise = audio.play('bgLoan'); const assertion = expect(promise).rejects.toThrow();
    if (failure === 'media') created.onerror(); if (failure === 'stop') audio.stop(); await assertion;
  });
});
