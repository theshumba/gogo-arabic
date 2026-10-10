import { useEffect, useRef, useState } from 'react';
import { DAMASCUS_LINES, damascusConversation, damascusTurn } from '../../data/oasis/damascus.js';
import { damascusProfile, damascusCanWrite, damascusWordsTaught, damascusNeededWord } from '../../data/oasis/damascusLearning.js';
import { DAMASCUS_TALK_WORDS } from '../../data/oasis/damascusCurriculum.js';
import styles from './OpeningWorld.module.css';
// Playback resolves only at an actual end. A cancelled, stale or unmounted end cannot earn a model.
export default function DamascusExchange({ state, moment, opening, audio, command, demo, onLearn, actor }) {
  const [busy, setBusy] = useState(false), [error, setError] = useState(''), [text, setText] = useState('');
  const epoch = useRef(0), alive = useRef(true), locked = useRef(false), current = useRef(null);
  const context = `${moment.id}:${moment.map}:${opening.profile}:${state.variant}:${state.phase}:${state.turn}:${state.revision}`, profile = damascusProfile(opening), t = damascusTurn(state), c = damascusConversation(state);
  current.current = context;
  useEffect(() => { alive.current = true; locked.current = false; setBusy(false); return () => { alive.current = false; epoch.current++; audio?.stop?.(); }; }, [audio]);
  useEffect(() => { setText(''); }, [state.phase, state.turn]);
  const stamp = { revision: state.revision, turn: state.turn };
  const call = e => command({ ...e, ...stamp });
  async function play(line, type) {
    if (locked.current || !audio?.play) return;
    locked.current = true; setBusy(true); setError('');
    const token = epoch.current, captured = context, event = { type, line, ...stamp };
    try {
      await audio.play(line);
      if (alive.current && epoch.current === token && current.current === captured) {
        const accepted = command(event);
        if (accepted === false) setError('This exchange changed or you moved away. Hear the current model again.');
      }
    } catch (failure) { if (alive.current && epoch.current === token && current.current === captured) setError(failure.message || 'The model voice could not play.'); }
    finally { if (epoch.current === token) { locked.current = false; if (alive.current) setBusy(false); } }
  }
  if (!c || c.person !== moment.id) return null;
  const line = id => <span className={styles.arabic} lang="ar" dir="rtl">{DAMASCUS_LINES[id].ar}</span>;
  const choices = [...t.choices].sort((a, b) => state.turn % 2 ? b.localeCompare(a) : a.localeCompare(b));
  const ready = state.heard && state.models.length === t.choices.length;
  const next = damascusNeededWord(opening, DAMASCUS_TALK_WORDS[state.phase] || []);
  return <div data-damascus-profile={profile}>
    <p>{profile === 'beginner' ? 'Listen to the request, then hear both complete replies. Reading is optional.' : profile === 'letters' ? 'Hear the complete request and replies, then follow the joined Arabic words with meaning support.' : 'Hear both replies before choosing. Restore meaning support whenever you need it.'}</p>
    {!damascusWordsTaught(opening, DAMASCUS_TALK_WORDS[state.phase] || [], demo) ? <><p>Learn the next word in its practised mode, then return to this exchange.</p><button data-damascus-next-word={next} disabled={!onLearn} onClick={() => onLearn?.(next)}>Learn {next}</button></> : <>
      <button data-damascus-hear disabled={busy || !audio?.play} onClick={() => play(t.prompt, 'hear')}>Hear {actor}</button>
      {!audio?.play && <p>Model audio is not connected here. No heard evidence has been recorded.</p>}
      {state.heard && <>
        {profile !== 'beginner' && <p>{line(t.prompt)}</p>}
        <button data-damascus-support disabled={busy || state.supported} onClick={() => call({ type: 'support' })}>Show the meaning and reply models</button>
        {state.supported && <><p>{profile === 'beginner' && line(t.prompt)}{DAMASCUS_LINES[t.prompt].en}</p>{choices.map(id => <p key={id}>{line(id)}<br />{DAMASCUS_LINES[id].en}</p>)}</>}
        <div className={styles.choices}>{choices.map((id, i) => <button key={id} data-damascus-model={id} disabled={busy} onClick={() => play(id, 'model')}>Hear reply model {i + 1}</button>)}</div>
        <button data-damascus-clarify disabled={busy} onClick={() => play(t.prompt, 'clarify')}>{t.clarification ? 'Ask for clarification and hear the account again' : 'Ask to hear the request again'}</button>
        {ready && <>
          {damascusCanWrite(opening, state, demo) && <><label htmlFor="damascus-written-reply">Write the reply you have already practised.</label><textarea id="damascus-written-reply" className={styles.arabicReply} lang="ar" dir="rtl" maxLength={120} autoComplete="off" disabled={busy} value={text} onChange={e => setText(e.target.value)} /><button disabled={busy || !text.trim()} onClick={() => { const accepted = call({ type: 'reply', mode: 'written', text }); if (accepted === false) setError('Use a familiar practised reply, or restore the models.'); else setText(''); }}>Use my written reply</button></>}
          <div className={styles.choices}>{choices.map((id, i) => <button key={id} data-damascus-reply={id} disabled={busy || Boolean(t.clarification && !state.clarified)} onClick={() => { const accepted = call({ type: 'reply', selected: id }); if (accepted === true && id !== t.answer) setError('Hear the request and compare both models again.'); }}>{profile === 'beginner' && !state.supported ? `Use heard reply ${i + 1}` : <>{line(id)}{state.supported && <><br />{DAMASCUS_LINES[id].en}</>}</>}</button>)}</div>
        </>}
      </>}
    </>}
    {demo && <button data-damascus-skip disabled={busy} onClick={() => call({ type: 'skip', phase: state.phase })}>Continue this exchange for the demo</button>}
    <p role="status">{error}</p>
  </div>;
}
