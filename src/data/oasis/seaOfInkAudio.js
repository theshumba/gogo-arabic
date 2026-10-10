import { SEA_OF_INK_WORDS } from './seaOfInkCurriculum.js';
import { SEA_OF_INK_LINES } from './seaOfInkLines.js';
export const seaOfInkAudioSources = () => ({ ...SEA_OF_INK_WORDS, ...SEA_OF_INK_LINES });
export function seaOfInkAudioBinding(id, manifest) {
  const source = seaOfInkAudioSources()[id],
    clip = manifest?.clips?.[id];
  if (
    !source ||
    !clip ||
    clip.ar !== source.ar ||
    clip.en !== source.en ||
    clip.source !== source.source ||
    !clip.canonicalAudioId ||
    !clip.file ||
    !Number.isFinite(clip.seconds) ||
    clip.seconds <= 0 ||
    !/^[a-f0-9]{64}$/.test(clip.sha256) ||
    clip.nativeHumanRecording !== false ||
    clip.review !== 'pending-native-review'
  )
    return null;
  if (clip.generatedForSeaOfInk === true) {
    if (clip.canonicalAudioId !== id || clip.reusedFrom) return null;
  } else if (clip.generatedForSeaOfInk !== false || !clip.reusedFrom || !clip.reusedSource)
    return null;
  return {
    audioId: clip.canonicalAudioId,
    ar: source.ar,
    en: source.en,
    source: source.source,
    file: clip.file,
    sha256: clip.sha256,
    reusedSource: clip.reusedSource || null,
  };
}
export function seaOfInkAudioOverlay(earlier, manifest) {
  const sources = seaOfInkAudioSources(),
    overlay = { ...earlier },
    bindings = {};
  if (
    Object.keys(manifest?.clips || {})
      .sort()
      .join('|') !== Object.keys(sources).sort().join('|')
  )
    throw Error('Incomplete Sea of Ink audio');
  for (const id of Object.keys(sources)) {
    const b = seaOfInkAudioBinding(id, manifest),
      clip = manifest.clips[id];
    if (!b) throw Error('Invalid exact Sea of Ink media binding: ' + id);
    if (clip.generatedForSeaOfInk) {
      if (Object.hasOwn(overlay, id)) throw Error('Sea of Ink model ID collision: ' + id);
      overlay[id] = { ...clip };
    } else {
      const old = earlier[b.audioId];
      if (
        !old ||
        old.ar !== b.ar ||
        old.en !== b.en ||
        old.source !== b.reusedSource ||
        old.sha256 !== b.sha256
      )
        throw Error('Retained exact model differs: ' + id);
    }
    bindings[id] = b;
  }
  return { overlay, bindings };
}
export function seaOfInkBoundAudio(audio, manifest, registered) {
  return {
    play(id) {
      const b = seaOfInkAudioBinding(id, manifest),
        row = b && registered?.[b.audioId];
      if (
        !b ||
        !row ||
        row.ar !== b.ar ||
        row.en !== b.en ||
        row.sha256 !== b.sha256 ||
        typeof audio?.play !== 'function'
      )
        return Promise.reject(
          Error('The exact Sea of Ink model and current file hash are not registered.')
        );
      return audio.play(b.audioId);
    },
    stop() {
      audio?.stop?.();
    },
  };
}
