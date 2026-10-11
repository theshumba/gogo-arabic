export const LEARNER_VOICE_LIMITS = Object.freeze({ durationMs: 15000, clipBytes: 2 * 1024 * 1024,
  savedBytes: 8 * 1024 * 1024, savedClips: 24, timesliceMs: 250, stopWaitMs: 2000 });
export function learnerVoiceMode(mode) {
  if (!['normal', 'demo'].includes(mode)) throw Error('Unknown voice practice mode');
  return mode;
}
export function learnerVoiceBytes(bytes) {
  try { return Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, 'byteLength').get.call(bytes); }
  catch { return -1; }
}
export function learnerVoiceValidateClip(clip, mode, model) {
  learnerVoiceMode(mode);
  if (!clip || clip.mode !== mode || clip.modelID !== model.id || clip.binding !== model.binding ||
    learnerVoiceBytes(clip.bytes) <= 0 || learnerVoiceBytes(clip.bytes) > LEARNER_VOICE_LIMITS.clipBytes ||
    !Number.isFinite(clip.durationMs) || clip.durationMs <= 0 || clip.durationMs > LEARNER_VOICE_LIMITS.durationMs ||
    !Number.isFinite(clip.createdAt) || clip.createdAt <= 0 ||
    !/^audio\/(webm|ogg|mp4|wav)(;codecs=[a-zA-Z0-9., -]+)?$/.test(clip.mime || '') ||
    clip.evidence !== 'unassessed-device-recording') throw Error('Invalid or mismatched learner clip');
  return clip;
}
