import { useEffect,useRef,useState } from 'react';
import { useDispatch,useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { WORDS } from '../../data/opening/learning.js';
import { DEPARTURE_LINES,DEPARTURE_TRIPS,DEPARTURE_WORDS,freshDeparture,departureTurn,departureReady,writtenDeparture } from '../../data/oasis/caravanDeparture.js';
import { departureCommand,answerDeparture } from '../../store/slices/oasisJourneySlice.js';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

export default function CaravanDepartureMoment({moment,audio,onClose,onWord}){
  const dispatch=useDispatch(),opening=useSelector(s=>s.opening),caravan=useSelector(s=>s.oasisJourney.caravan),d=caravan?.departure||freshDeparture();
  const [text,setText]=useState(''),[note,setNote]=useState(''),[busy,setBusy]=useState(false),[speech,setSpeech]=useState(null);
  const alive=useRef(true),locked=useRef(false),trip=DEPARTURE_TRIPS[d.round],spec=departureTurn(d.round,d.turn),ready=IS_DEMO||departureReady(opening,caravan);
  const command=(type,extra={})=>dispatch(departureCommand({type,...extra})),line=id=>DEPARTURE_LINES[id]||WORDS[id];
  useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
  useEffect(()=>{setText('');setNote('');setSpeech(null);},[d.round,d.turn]);
  const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
  const back=<button disabled={busy} onClick={onClose}>Back to the road</button>;
  const submit=async(selected,mode='selected')=>{
    if(mode==='written')selected=writtenDeparture(d.round,d.turn,text,WORDS);
    if(!selected){setNote('Try a practised reply, or restore the models.');return;}
    const send=()=>{dispatch(answerDeparture({turn:d.turn,selected,mode,text:mode==='written'?text:undefined,token:crypto.randomUUID(),at:Date.now()}));setText('');if(selected!==spec.answer)setNote('That reply does not fit this travel note. Restore the models or hear Rashid again.');};
    if(spec.repeat&&selected===spec.answer)await play(spec.repeat,()=>{command('replay');send();});else send();
  };
  if(speech)return <><h2>Practise the travel reply aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{line(speech).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
  const preset=IS_DEMO&&<label>Departure note <select aria-label="Departure note" disabled={busy} value={d.round} onChange={e=>command('preset',{round:Number(e.target.value)})}>{DEPARTURE_TRIPS.map((t,i)=><option key={t.id} value={i}>{t.title}</option>)}</select></label>;
  if(moment.departureView==='site')return <><h2>The agreed travel stop</h2>{preset}<p>{trip.title}</p>
    {moment.map!==trip.map?<p>This note leads to {trip.place}. Return there to remember its stop.</p>:d.phase==='visiting'?<><p>{trip.arrival}</p><button disabled={busy||!ready} onClick={()=>play(trip.weather,()=>command('visit-hear'))}>Hear the travel note again</button>{d.visitHeard&&<button disabled={busy} onClick={()=>command('visit')}>Remember this stop</button>}</>:d.phase==='arrived'||d.phase==='reported'?<p>This stop is remembered. {d.phase==='reported'?'Rashid keeps its report.':'Return to Rashid beside the camp route board.'}</p>:<p>Agree the departure plan with Rashid at the camp first.</p>}
    <DemoCheckActions checkId={`caravan:departure:${trip.id}:visit`} answer={`Remember ${trip.place}, then report to Rashid.`} onContinue={()=>command('skip',{id:'visit'})} onSkip={()=>command('skip',{id:'visit'})} />
    <p role="status">{note}</p>{back}</>;
  return <><h2>Rashid’s departure notes</h2>{preset}<p>{['idle','talking'].includes(d.phase)?'A traveller has sent a new route note. Plan the journey with Rashid.':trip.title}</p>{!['idle','talking'].includes(d.phase)&&<p>{trip.purpose}</p>}
    {!ready&&<><p>{caravan?.phase!=='reported'?'Report the three route markers to Rashid first.':'Learn the words for this exchange first.'}</p><div className={styles.choices}>{DEPARTURE_WORDS.filter(id=>!opening.words[id]?.taughtAt).map(id=><button key={id} disabled={busy} onClick={()=>onWord(id)}>Learn {WORDS[id].en}</button>)}</div></>}
    {d.phase==='idle'?<button disabled={!ready||busy} onClick={()=>command('start')}>Plan this departure</button>:d.phase==='talking'?<>
      <p>{spec.cue}</p><p>Turn {d.turn+1} of 6.</p><button disabled={!ready||busy} onClick={()=>play(spec.prompt,()=>command('hear',{turn:d.turn}))}>Hear Rashid</button>
      {d.supported&&<><p className={styles.arabic} lang="ar" dir="rtl">{line(spec.prompt).ar}</p><p>{line(spec.prompt).en}</p></>}
      {d.heard&&<>
        {(IS_DEMO||d.practised.includes(spec.frame))?<><label className={styles.replyLabel} htmlFor="departure-reply">Write the practised travel reply.</label><input id="departure-reply" className={styles.arabicReply} lang="ar" dir="rtl" maxLength={140} autoComplete="off" value={text} disabled={busy} onChange={e=>setText(e.target.value)} /><button disabled={busy||!text.trim()} onClick={()=>submit(null,'written')}>Use my written travel reply</button></>:<p>Hear the reply models for this new phrase. After practising it, you can write the same phrase frame on later trips.</p>}
        <button disabled={busy} onClick={()=>command('help')}>Show the meaning and reply models</button>
        <div className={styles.choices}>{spec.choices.map((id,i)=><button key={id} disabled={busy} onClick={()=>play(id,()=>command('model',{id}))}>Hear travel reply {i+1}</button>)}</div>
        {d.supported&&spec.choices.filter(id=>d.models.includes(id)).map(id=><p key={id}>{line(id).en}</p>)}
        {d.models.length===spec.choices.length&&<div className={styles.choices}>{spec.choices.map(id=><button key={id} data-departure-choice={id} disabled={busy} onClick={()=>submit(id)}><span lang="ar" dir="rtl">{line(id).ar}</span><br /><span>{line(id).en}</span></button>)}</div>}
        <button disabled={busy} onClick={()=>{command('help');setSpeech(spec.answer);}}>Practise saying this travel reply</button>
      </>}
    </>:d.phase==='visiting'?<p>The plan is on the board beside the cart. Visit {trip.place}, hear its travel note and remember the stop.</p>:d.phase==='arrived'?<button disabled={busy||!ready} onClick={()=>command('report')}>Report this travel stop to Rashid</button>:<><p>Rashid remembers {d.reports.length} of 3 travel reports.</p>{d.reports.length<3?<button disabled={busy||!ready} onClick={()=>command('next')}>Plan the next travel note</button>:<p>The northern water stop, eastern rope plan and western shelter are recorded. Nabil waits beside the northern standing stones.</p>}</>}
    <DemoCheckActions checkId={`caravan:departure:${trip.id}:talk`} answer={`Offer help, ask where, request the actual repeat, confirm the direction and need, then thank Rashid. Visit ${trip.place}.`} onContinue={()=>command('skip',{id:'talk'})} onSkip={()=>command('skip',{id:'talk'})} />
    <p role="status">{note}</p>{back}</>;
}
