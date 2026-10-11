import { LEARNER_VOICE_LIMITS as L, learnerVoiceMode, learnerVoiceValidateClip } from './learnerVoiceLimits.js';
// Web APIs are supplied lazily. Creating a session never requests permission or plays sound.
export function learnerVoiceController({ mode, id, model, audio, env, onChange = () => {}, onRecorded }) {
  learnerVoiceMode(mode);
  let alive = true, epoch = 0, take = null, player = null, url = null, clip = null, rejectPlayback = null;
  let state = { phase: 'idle', available: false, saved: false, note: 'Optional device practice. Nothing is scored or sent. Allow microphone use here, then press Record.' };
  const publish = change => { if (alive) { state = { ...state, ...change }; onChange({ ...state }); } };
  const releaseTracks = stream => stream?.getTracks().forEach(t => { t.onended = null; t.stop(); });
  const detach = session => {
    env.clearTimeout(session.timer); env.clearTimeout(session.stopTimer);
    session.recorder.ondataavailable = session.recorder.onstop = session.recorder.onerror = null;
    if (session.recorder.state !== 'inactive') { try { session.recorder.stop(); } catch { /* Tracks still close. */ } }
    releaseTracks(session.stream);
  };
  const cancelPlayback = () => {
    rejectPlayback?.(Error('Playback interrupted')); rejectPlayback = null;
    if (player) { player.onended = player.onerror = null; player.pause(); player = null; }
    if (url) { env.revokeURL(url); url = null; }
    audio.stop();
  };
  const interrupt = (note = 'Practice paused. Your previous clip is still available.') => {
    epoch++; if (take) { detach(take); take = null; } cancelPlayback();
    publish({ phase: clip ? 'ready' : 'idle', available: !!clip, note });
  };
  const failTake = (session, note) => {
    if (take !== session) return; epoch++; detach(session); take = null;
    publish({ phase: clip ? 'ready' : 'idle', available: !!clip, note });
  };
  const stop = () => {
    if (!take || state.phase !== 'recording') return false;
    const session = take; session.duration = Math.min(L.durationMs, Math.max(1, env.now() - session.started));
    env.clearTimeout(session.timer); publish({ phase: 'stopping', note: 'Finishing this device recording.' });
    session.stopTimer = env.setTimeout(() => failTake(session, 'Recording did not finish. Previous clip retained. Try again or continue.'), L.stopWaitMs);
    try { session.recorder.stop(); } catch { failTake(session, 'Recording stopped unexpectedly. Continue or try again.'); }
    return true;
  };
  return {
    snapshot: () => ({ ...state }),
    async record(consent) {
      if (!alive || !consent || ['requesting','recording','stopping'].includes(state.phase)) return false;
      cancelPlayback(); const token = ++epoch;
      publish({ phase: 'requesting', note: 'Waiting for your microphone permission. Cancel or continue at any time.' });
      let stream;
      try {
        stream = await env.getUserMedia({ audio: true });
        if (!alive || token !== epoch) { releaseTracks(stream); return false; }
        const recorder = env.createRecorder(stream), session = { recorder, stream, chunks: [], bytes: 0, started: env.now(), token };
        take = session;
        stream.getTracks().forEach(track => { track.onended = () => failTake(session, 'The microphone disconnected. Previous clip retained.'); });
        recorder.ondataavailable = e => {
          if (take !== session || token !== epoch || !e.data?.size) return;
          session.bytes += e.data.size;
          if (session.bytes > L.clipBytes) { failTake(session, 'This recording is too large. Try a shorter reply. Previous clip retained.'); return; }
          session.chunks.push(e.data);
        };
        recorder.onerror = () => failTake(session, 'Recording failed. Previous clip retained. Continue or try again.');
        recorder.onstop = async () => {
          if (take !== session || token !== epoch) return;
          // A spontaneous recorder stop is not the user's completed take.
          if (state.phase !== 'stopping') { failTake(session, 'Recording was interrupted. Try again or continue.'); return; }
          env.clearTimeout(session.timer); env.clearTimeout(session.stopTimer); releaseTracks(stream);
          try {
            const blob = env.blob(session.chunks, recorder.mimeType);
            const bytes = await blob.arrayBuffer();
            if (!alive || token !== epoch || take !== session) return;
            const next = learnerVoiceValidateClip({ mode, modelID: model.id, binding: model.binding, bytes,
              mime: blob.type, durationMs: session.duration, createdAt: env.wallNow(), evidence: 'unassessed-device-recording' }, mode, model);
            detach(session); take = null; clip = next;
            publish({ phase: 'ready', available: true, saved: false, note: 'Your clip lasts for this moment unless you choose Keep on this device. Speaking remains unassessed.' });
            if (mode === 'normal') onRecorded?.({ id, durationMs: next.durationMs, evidence: next.evidence });
          } catch { failTake(session, 'No usable recording was captured. Previous clip retained. Try again or continue.'); }
        };
        recorder.start(L.timesliceMs); publish({ phase: 'recording', note: 'Recording. Press Stop when you finish, up to 15 seconds.' });
        session.timer = env.setTimeout(stop, L.durationMs); return true;
      } catch (e) {
        releaseTracks(stream);
        if (!alive || token !== epoch) return false;
        if (take) { detach(take); take = null; }
        publish({ phase: clip ? 'ready' : 'idle', available: !!clip,
          note: e?.name === 'NotAllowedError' ? 'Microphone permission was declined. You can continue without recording or allow it in Firefox and retry.' : 'The microphone is unavailable. You can continue without recording.' });
        return false;
      }
    },
    stop,
    interrupt,
    async hearModel() {
      if (!alive || ['requesting','recording','stopping'].includes(state.phase)) return false;
      interrupt(); const token = epoch; publish({ phase: 'model', note: 'Playing the canonical model.' });
      try { await audio.play(model.id); if (!alive || token !== epoch) return false;
        publish({ phase: clip ? 'ready' : 'idle', note: 'Model finished. This practice does not grant heard or mastery evidence.' }); return true;
      } catch { if (token === epoch) publish({ phase: clip ? 'ready' : 'idle', note: 'The model could not finish. Try Hear again or continue.' }); return false; }
    },
    async replay() {
      if (!clip || !alive || ['requesting','recording','stopping'].includes(state.phase)) return false;
      interrupt(); const token = epoch;
      try {
        url = env.createURL(env.blob([clip.bytes], clip.mime)); player = env.createPlayer(url);
        const yours = player;
        publish({ phase: 'replaying', note: 'Replaying your clip. The same canonical model follows only after it ends.' });
        await new Promise((resolve, reject) => {
          rejectPlayback = reject;
          yours.onended = () => { rejectPlayback = null; yours.onended = yours.onerror = null; resolve(); };
          yours.onerror = () => reject(Error('Clip playback failed'));
          Promise.resolve(yours.play()).catch(reject);
        });
        if (!alive || token !== epoch) return false;
        cancelPlayback(); publish({ phase: 'model', note: 'Playing the same canonical model beside your clip.' });
        await audio.play(model.id);
        if (!alive || token !== epoch) return false;
        publish({ phase: 'ready', note: 'Replay finished. This is practice, with no pronunciation score.' }); return true;
      } catch { if (alive && token === epoch) { cancelPlayback(); publish({ phase: 'ready', note: 'Replay could not finish. Try again or continue.' }); } return false; }
    },
    getClip: () => clip,
    restore(row) { if (!alive || ['requesting','recording','stopping'].includes(state.phase)) return false;
      learnerVoiceValidateClip(row, mode, model); interrupt(); clip = row;
      publish({ phase: 'ready', available: true, saved: true, note: 'Loaded your unassessed device clip beside the exact canonical model.' }); return true; },
    markSaved(row) { if (alive && clip === row) publish({ saved: true, note: 'Kept only on this device, separately from game progress and backups.' }); },
    forget() { interrupt(); clip = null; publish({ phase: 'idle', available: false, saved: false, note: 'This practice clip was forgotten. Game progress is unchanged.' }); },
    dispose() { alive = false; interrupt(); clip = null; },
  };
}
