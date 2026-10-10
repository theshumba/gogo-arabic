import { BAGHDAD_WORDS } from './baghdadCurriculum.js';
import { BAGHDAD_LINES } from './baghdadLines.js';
export const baghdadAudioSources = () => ({ ...BAGHDAD_WORDS, ...BAGHDAD_LINES });
// An overlay is proposed only. Existing manifests/words retain their own exact records and bytes.
export function baghdadAudioOverlay(earlier, privateManifest) {
  if (!earlier || !privateManifest?.clips || privateManifest.nativeHumanRecording !== false || privateManifest.releaseReady !== false) throw new Error('Baghdad needs an explicitly unreviewed private development manifest.');
  const sources = baghdadAudioSources(), additions = {};
  for (const [id, line] of Object.entries(sources)) {
    if (Object.hasOwn(earlier, id)) throw new Error('Do not replace an existing Arabic model: ' + id);
    const clip = privateManifest.clips[id];
    if (!clip || clip.ar !== line.ar || clip.en !== line.en || clip.review !== 'pending-native-review' || clip.nativeHumanRecording !== false || !/^[a-f0-9]{64}$/.test(clip.sha256)) throw new Error('Private Baghdad model evidence differs from its exact source: ' + id);
    additions[id] = { ...clip };
  }
  return { ...earlier, ...additions };
}
// Local file playback, no voice service or network generation. The caller supplies a private URI.
export function createBaghdadDevelopmentAudio(manifest, fileURI, makeAudio = uri => new Audio(uri)) {
  let current = null, cancel = null;
  const stop = () => { const finish = cancel; current?.pause(); finish?.(new Error('Playback stopped.')); current = null; cancel = null; };
  return { stop, play(id) {
    stop();
    const row = manifest?.clips?.[id];
    if (!row || row.nativeHumanRecording !== false || row.review !== 'pending-native-review') return Promise.reject(new Error('This private development model is not available.'));
    return new Promise((resolve, reject) => {
      const audio = makeAudio(fileURI(row.file)); current = audio; let finished = false;
      const finish = failure => { if (finished) return; finished = true; audio.onended = null; audio.onerror = null; if (current === audio) { current = null; cancel = null; } if (failure) reject(failure); else resolve(); };
      cancel = finish; audio.onended = () => finish(); audio.onerror = () => finish(new Error('The private model voice could not play.'));
      try { Promise.resolve(audio.play()).catch(() => finish(new Error('The private model voice could not play. Try Hear again.'))); } catch { finish(new Error('The private model voice could not play.')); }
    });
  } };
}
