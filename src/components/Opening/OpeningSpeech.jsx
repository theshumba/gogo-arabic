import { useEffect, useRef, useState } from 'react';
import styles from './OpeningWorld.module.css';

export default function OpeningSpeech({ audio, id, onRecorded, onDone }) {
  const refs = useRef({ alive: false, stream: null, recorder: null, url: null, timer: null, player: null, request: 0 });
  const [recording, setRecording] = useState(false), [available, setAvailable] = useState(false), [note, setNote] = useState('Optional: say it, then replay yourself beside the model voice. There is no score.');
  useEffect(() => {
    const current = refs.current; current.alive = true;
    return () => {
      current.alive = false; current.request++; clearTimeout(current.timer);
      if (current.recorder) { current.recorder.onstop = null; current.recorder.ondataavailable = null; if (current.recorder.state === 'recording') current.recorder.stop(); }
      current.stream?.getTracks().forEach((track) => track.stop()); current.player?.pause();
      if (current.url) URL.revokeObjectURL(current.url); audio.stop();
    };
  }, [audio]);
  const record = async () => {
    const current = refs.current, request = ++current.request;
    try {
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) throw new Error();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!current.alive || request !== current.request) { stream.getTracks().forEach((track) => track.stop()); return; }
      audio.stop(); current.player?.pause(); current.stream = stream;
      const chunks = [], recorder = new MediaRecorder(stream), started = performance.now(); current.recorder = recorder;
      recorder.ondataavailable = (event) => { if (event.data.size) chunks.push(event.data); };
      recorder.onstop = () => {
        clearTimeout(current.timer); stream.getTracks().forEach((track) => track.stop()); current.stream = null;
        if (!current.alive) return;
        setRecording(false);
        const blob = new Blob(chunks, { type: recorder.mimeType });
        if (!blob.size) { setNote('No sound was captured. You can try again or continue.'); return; }
        if (current.url) URL.revokeObjectURL(current.url); current.url = URL.createObjectURL(blob);
        setAvailable(true); setNote('Your recording lasts for this moment and is never sent.');
        onRecorded?.({ id, durationMs: Math.round(performance.now() - started) });
      };
      recorder.onerror = () => { stream.getTracks().forEach((track) => track.stop()); if (current.alive) { setRecording(false); setNote('Recording stopped. You can still continue.'); } };
      recorder.start(); setRecording(true); setNote('Recording. Press Stop when you finish.');
      current.timer = setTimeout(() => { if (recorder.state === 'recording') recorder.stop(); }, 15000);
    } catch {
      if (!current.alive || request !== current.request) return;
      current.stream?.getTracks().forEach((track) => track.stop());
      if (current.alive) setNote('The microphone is unavailable. You can say it to yourself and continue.');
    }
  };
  const replay = async () => {
    const current = refs.current; audio.stop(); current.player?.pause();
    const yours = new Audio(current.url); current.player = yours;
    yours.onended = () => { if (current.alive) audio.play(id).catch(() => setNote('The model voice could not play.')); };
    try { await yours.play(); } catch { setNote('Your recording could not play. You can try again or continue.'); }
  };
  return <div className={styles.speech}>
    <p role="status">{note}</p>
    <button onClick={() => audio.play(id).catch(() => setNote('The model voice could not play.'))}>Hear the model voice</button>
    {recording ? <button onClick={() => refs.current.recorder?.stop()}>Stop recording</button> : <button onClick={record}>{available ? 'Record again' : 'Record my voice'}</button>}
    {available && <button onClick={replay}>Replay me, then the model</button>}
    <button onClick={onDone}>{recording ? 'Continue without this recording' : 'Continue'}</button>
  </div>;
}
