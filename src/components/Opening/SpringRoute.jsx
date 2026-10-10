import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { freshSpringRoute, SPRING_ROUTE_LINES, SPRING_ROUTE_TALK, SPRING_OUTLETS, SPRING_ROUTE_WORDS, springRouteReady } from '../../data/oasis/springRoute.js';
import { WORDS } from '../../data/opening/learning.js';
import { beginSpringRoute, hearSpringRoute, hearSpringReply, supportSpringRoute, checkSpringRoute, observeSpringOutlet, recordSpringReply, skipDemoSpringRoute } from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import {modelledReplyChoices} from '../../data/opening/modelledReplyChoices.js';
import styles from './OpeningWorld.module.css';

export default function SpringRoute({ moment, audio, onClose }) {
  const dispatch = useDispatch(), route = useSelector((s) => s.oasisJourney.spring?.route || freshSpringRoute()), opening = useSelector((s) => s.opening), profile = useSelector((s) => IS_DEMO ? s.demo.profile : s.opening.profile);
  const [word,setWord] = useState(null), [speech,setSpeech] = useState(null), [busy,setBusy] = useState(false), [note,setNote] = useState('');
  const alive = useRef(true), locked = useRef(false);
  useEffect(() => { alive.current = true; return () => { alive.current = false; audio.stop(); }; },[audio]);
  const play = async (ids, done) => {
    if (locked.current) return; locked.current = true; setBusy(true); setNote('');
    try { for (const id of [].concat(ids)) await audio.play(id); if (alive.current) done?.(); }
    catch (e) { if (alive.current) setNote(e.message); }
    finally { locked.current = false; if (alive.current) setBusy(false); }
  };
  const answer = (kind,id,selected) => dispatch(checkSpringRoute({ kind,id,selected,token:crypto.randomUUID(),at:Date.now() }));
  const skip = (kind) => { dispatch(skipDemoSpringRoute(kind)); onClose(); };
  const help = route.supported || profile !== 'beginner';
  const caption = (id) => <><p className={styles.arabic} lang="ar" dir="rtl">{(SPRING_ROUTE_LINES[id] || WORDS[id]).ar}</p><p>{(SPRING_ROUTE_LINES[id] || WORDS[id]).en}</p></>;
  const missing = SPRING_ROUTE_WORDS.filter((id) => !opening.words[id]?.taughtAt);
  const learn = !IS_DEMO && missing.length > 0 && <><p>Learn the whole words before comparing the outlets.</p><div className={styles.choices}>{missing.map((id) => <button key={id} onClick={() => setWord(id)}>Learn {WORDS[id].en}</button>)}</div></>;
  if (word) return <NativeWord key={word} id={word} scope="spring" map={moment.map} audio={audio} onClose={() => setWord(null)} />;
  if (speech) return <><h2>A reply to Khadija</h2>{caption(speech)}<OpeningSpeech key={speech} id={speech} audio={audio} onRecorded={() => dispatch(recordSpringReply({ id:speech,at:Date.now() }))} onDone={() => setSpeech(null)} /></>;
  const outlet = SPRING_OUTLETS.find((o) => o.id === moment.outlet);
  if (outlet) return <><h2>The {outlet.colour} outlet</h2><p>{SPRING_ROUTE_LINES[outlet.description].en} A painted plate is fixed to the water gate.</p>
    <button disabled={busy} onClick={() => play([outlet.description,outlet.word],() => dispatch(observeSpringOutlet(outlet.id)))}>Hear this place and colour</button>
    {help && <>{caption(outlet.description)}{caption(outlet.word)}</>}
    <button onClick={() => dispatch(supportSpringRoute())}>Show the place and colour</button>
    {route.phase === 'idle' || route.phase === 'talking' ? <p>Meet Khadija beside the western Spring table to hear which route she needs.</p> : route.phase === 'searching' ? <>{learn}<p>{route.surveyed.length} of 3 outlets compared. Hear each outlet’s place and colour.</p>
      {!IS_DEMO && <button disabled={busy || !springRouteReady(opening) || route.surveyed.length !== 3} onClick={() => { answer('outlet','source',outlet.id); setNote(outlet.id === 'cave' ? 'The gate opens. Water now reaches the reed-bank planting bed. Return to Khadija.' : 'That gate stays closed. Khadija described blue, behind the waterfall.'); }}>Open this route</button>}
      </> : <p>{outlet.id === 'cave' ? 'This gate is open. Water is flowing to the reed-bank planting bed.' : 'This outlet stays closed. The blue route behind the waterfall supplies the planting bed.'}</p>}
    <DemoCheckActions checkId={`spring:route:${outlet.id}`} answer={outlet.id === 'cave' ? 'Blue, behind the waterfall. Opening this source supplies the reed-bank bed.' : `${SPRING_ROUTE_LINES[outlet.description].en} ${outlet.colour}. This is a comparison stop.`} onContinue={() => skip(`survey:${outlet.id}`)} onSkip={() => skip(`survey:${outlet.id}`)} onCompleteTrial={outlet.id === 'cave' ? () => skip('open') : undefined} completeLabel="Open this source for the demo" />
    <p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the Spring</button></>;
  if (moment.activity === 'spring-route-garden') return <><h2>The reed-bank planting bed</h2><p>{['opened','returned'].includes(route.phase) ? 'Water flows from the pool into the planting bed. The seedlings stand in watered soil.' : 'The bed is dry. Its channel meets the reed pool, but the source behind the falls is closed. Khadija is waiting beside the Spring table.'}</p><button onClick={onClose}>Back to the Spring</button></>;
  if (route.phase === 'idle') return <><h2>Khadija’s missing water route</h2><p>The reed-bank planting bed is dry. Three outlets have painted plates, but only one feeds its channel.</p><button onClick={() => dispatch(beginSpringRoute())}>Hear what happened</button><DemoCheckActions checkId="spring:route:talk" answer="Offer help, ask where to look, ask Khadija to repeat, then confirm blue." onContinue={() => skip('talk')} onSkip={() => skip('talk')} /><button onClick={onClose}>Back to the Spring</button></>;
  if (route.phase === 'talking') {
    const turn = SPRING_ROUTE_TALK[route.talkIndex],choices=modelledReplyChoices(turn.choices,'spring-route',{turn:route.talkIndex});
    return <><h2>Talking with Khadija</h2><p>Turn {route.talkIndex + 1} of 4. {turn.purpose}</p>
      <button disabled={busy} onClick={() => play(turn.prompt,() => dispatch(hearSpringRoute(route.talkIndex)))}>Hear Khadija</button>{help && caption(turn.prompt)}<button onClick={() => dispatch(supportSpringRoute())}>Show Khadija’s words and meaning</button>
      <p>Hear both complete reply models, then choose. These replies are supported practice.</p>
      <div className={styles.choices}>{choices.map((id) => <div key={id}>
        <button disabled={busy} onClick={() => play(id,() => dispatch(hearSpringReply(id)))}>Hear reply: {(SPRING_ROUTE_LINES[id] || WORDS[id]).en}</button>
        {route.repliesHeard.includes(id) && caption(id)}
        {!IS_DEMO && <button disabled={busy || !route.heard || route.repliesHeard.length !== 2} onClick={() => {
          if (id !== turn.answer) { answer('talk',String(route.talkIndex),id); setNote('Try the reply that continues this conversation. You can hear both models again.'); return; }
          const complete = () => { answer('talk',String(route.talkIndex),id); if (SPRING_ROUTE_LINES[id]) setSpeech(id); };
          if (turn.repeat) play(turn.repeat,complete); else complete();
        }}>Choose reply: {(SPRING_ROUTE_LINES[id] || WORDS[id]).en}</button>}
      </div>)}</div>
      <DemoCheckActions checkId="spring:route:talk" answer="Offer help, ask where to look, ask Khadija to repeat, then confirm blue." onContinue={() => skip('talk')} onSkip={() => skip('talk')} />
      <p role="status">{note}</p><button disabled={busy} onClick={onClose}>Pause this conversation</button></>;
  }
  if (route.phase === 'searching') return <><h2>Compare the water routes</h2><p>Khadija described blue, behind the waterfall. Compare the outlet below the stones, the outlet above the pool and the outlet in the inner cave. Each has a place and a colour to hear.</p>{learn}<p>{route.surveyed.length} of 3 outlets compared.</p><button disabled={busy} onClick={() => play(['springRouteBehind','springRouteBlue'])}>Hear the route again</button><button onClick={onClose}>Go to the outlets</button><p role="status">{note}</p></>;
  if (route.phase === 'opened') return <><h2>Report to Khadija</h2><p>The reed-bank bed now has water. Tell Khadija where you found its source.</p><button disabled={busy} onClick={() => play('springRouteReport',() => dispatch(hearSpringRoute('report')))}>Hear Khadija’s question</button>{help && caption('springRouteReport')}
    <div className={styles.choices}>{['khalf','fawq'].map((id) => <div key={id}><button disabled={busy} onClick={() => play(id)}>Hear report: {WORDS[id].en}</button>{caption(id)}{!IS_DEMO && <button disabled={busy || !route.reportHeard || !opening.words[id]?.taughtAt} onClick={() => { answer('report','place',id); if (id !== 'khalf') setNote('The source was behind the waterfall. Try the place you found.'); }}>Report: {WORDS[id].en}</button>}</div>)}</div>
    <DemoCheckActions checkId="spring:route:report" answer="خَلْفَ: behind. The blue outlet behind the waterfall supplies the bed." onContinue={() => skip('report')} onSkip={() => skip('report')} /><p role="status">{note}</p><button onClick={onClose}>Report later</button></>;
  return <><h2>Khadija remembers the route</h2><p>You found the blue outlet behind the waterfall. Water reaches her reed-bank planting bed, and she remembers your report. The two other outlets remain closed.</p><button onClick={onClose}>Back to the Spring</button></>;
}
