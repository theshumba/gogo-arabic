const sessions = new Set();
export function learnerVoiceRegister(session) { sessions.add(session); return () => sessions.delete(session); }
export function learnerVoiceSuspendAll() { for (const session of sessions) session.interrupt('Practice stopped for pause or save recovery. No unfinished take was kept.'); }
export function learnerVoiceBrowserEnv() {
  return {
    getUserMedia: constraints => {
      if (!globalThis.navigator?.mediaDevices?.getUserMedia) throw Error('Microphone unavailable');
      return navigator.mediaDevices.getUserMedia(constraints);
    },
    createRecorder: stream => new globalThis.MediaRecorder(stream),
    createPlayer: url => new globalThis.Audio(url),
    blob: (parts, type) => new globalThis.Blob(parts, { type }),
    createURL: blob => URL.createObjectURL(blob), revokeURL: url => URL.revokeObjectURL(url),
    now: () => performance.now(), wallNow: () => Date.now(),
    setTimeout: (fn, ms) => globalThis.setTimeout(fn, ms), clearTimeout: timer => globalThis.clearTimeout(timer),
  };
}
export function learnerVoiceLifecycle(session, { document, window }) {
  const pause = () => session.interrupt('Practice paused. Start a new take when you return. Previous clip retained.');
  const hidden = () => { if (document.visibilityState === 'hidden') pause(); };
  document.addEventListener('visibilitychange', hidden);
  window.addEventListener('pagehide', pause); window.addEventListener('blur', pause);
  window.addEventListener('learnerVoice:suspend', pause);
  const unregister = learnerVoiceRegister(session);
  return () => {
    unregister(); document.removeEventListener('visibilitychange', hidden);
    window.removeEventListener('pagehide', pause); window.removeEventListener('blur', pause);
    window.removeEventListener('learnerVoice:suspend', pause); session.dispose();
  };
}
