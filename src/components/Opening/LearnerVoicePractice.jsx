import { useEffect, useRef, useState } from 'react';
import { learnerVoiceController } from '../../services/learnerVoiceController.js';
import { learnerVoiceBrowserEnv, learnerVoiceLifecycle } from '../../services/learnerVoiceBoundary.js';
import styles from './OpeningWorld.module.css';
export default function LearnerVoicePractice({ mode, id, model, audio, storage, env, onRecorded, onDone, paused = false }) {
  const controller = useRef(null), callbacks = useRef({ onRecorded, onDone });
  callbacks.current = { onRecorded, onDone };
  const [state,setState] = useState({ phase: 'idle', available: false, saved: false, note: 'Optional device practice. Nothing is scored or sent.' });
  const [consent,setConsent] = useState(false), [fault,setFault] = useState(''), [saving,setSaving] = useState(false);
  useEffect(() => {
    const c = learnerVoiceController({ mode, id, model, audio, env: env || learnerVoiceBrowserEnv(), onChange: setState,
      onRecorded: data => callbacks.current.onRecorded?.(data) });
    controller.current = c; setState(c.snapshot());
    const cleanup = learnerVoiceLifecycle(c, { document, window });
    return () => { cleanup(); controller.current = null; };
  }, [mode, id, model, audio, env]);
  useEffect(() => { if (paused) controller.current?.interrupt(); }, [paused]);
  const capture = ['requesting','recording','stopping'].includes(state.phase);
  const working = ['replaying','model'].includes(state.phase);
  async function keep() {
    const c = controller.current, row = c?.getClip(); if (!row || !storage || saving) return;
    setSaving(true); setFault('');
    try { await storage.keep(row); if (controller.current === c) c.markSaved(row); }
    catch(e) { if (controller.current === c) setFault(e.message); }
    finally { if (controller.current === c) setSaving(false); }
  }
  async function load() {
    const c = controller.current; if (!c || !storage || capture) return;
    setSaving(true); setFault('');
    try { const row = await storage.read(model.id);
      if (controller.current === c) { if (row) c.restore(row); else setFault('No clip has been kept for this exact model in this mode.'); }
    } catch(e) { if (controller.current === c) setFault(e.message); }
    finally { if (controller.current === c) setSaving(false); }
  }
  async function forget() {
    const c = controller.current; if (!c || saving) return;
    c.interrupt(); setSaving(true); setFault('');
    try { if (storage) await storage.forget(model.id); if (controller.current === c) c.forget(); }
    catch(e) { if (controller.current === c) setFault(e.message); }
    finally { if (controller.current === c) setSaving(false); }
  }
  return <div className={styles.speech} aria-label="Optional voice practice">
    <p role="status">{fault || state.note}</p>
    <p>The model is the existing teaching clip. Your voice stays on this device. Recordings, replay and kept clips do not assess speaking or strengthen words.</p>
    <button disabled={capture || paused} onClick={() => controller.current?.hearModel()}>Hear the model voice</button>
    <label><input type="checkbox" checked={consent} onChange={e => { setConsent(e.target.checked); if (!e.target.checked) controller.current?.interrupt(); }}/>Allow microphone use for this practice</label>
    {state.phase === 'recording' ? <button onClick={() => controller.current?.stop()}>Stop recording</button> :
      <button disabled={!consent || capture || paused || saving} onClick={() => { setFault(''); controller.current?.record(consent); }}>{state.available ? 'Record again' : 'Record my voice'}</button>}
    {(capture || working) && <button onClick={() => controller.current?.interrupt()}>Cancel this practice</button>}
    {state.available && <>
      <button disabled={capture || paused} onClick={() => controller.current?.replay()}>Replay me, then the model</button>
      {storage && <button disabled={capture || saving || state.saved} onClick={keep}>Keep on this device</button>}
      <button disabled={capture || saving} onClick={forget}>Forget this practice clip</button>
    </>}
    {storage && <button disabled={capture || saving || paused} onClick={load}>Load my kept clip for this model</button>}
    <button onClick={() => { controller.current?.interrupt(); callbacks.current.onDone?.(); }}>Continue</button>
  </div>;
}
