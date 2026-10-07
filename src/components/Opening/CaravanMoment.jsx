import CaravanDepartureMoment from './CaravanDepartureMoment.jsx';
import { DEPARTURE_TRIPS } from '../../data/oasis/caravanDeparture.js';
import { useEffect,useRef,useState } from 'react';
import { useDispatch,useSelector } from 'react-redux';
import { IS_DEMO } from '../../services/playMode.js';
import { WORDS } from '../../data/opening/learning.js';
import { CARAVAN_STUDY,CARAVAN_CLUES } from '../../data/oasis/caravanCurriculum.js';
import { CARAVAN_MARKERS,CARAVAN_DIRECTIONS,freshCaravan,caravanReady,writtenDirection } from '../../data/oasis/caravan.js';
import { caravanCommand,answerCaravan } from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';

export default function CaravanMoment({moment,audio,onClose}){
  const dispatch=useDispatch(),opening=useSelector(s=>s.opening),route=useSelector(s=>s.oasisJourney.caravan||freshCaravan());
  const [departure,setDeparture]=useState(moment.activity==='caravan-departure'?'talk':null),[word,setWord]=useState(null),[study,setStudy]=useState(moment.activity==='caravan-study'?moment.study:null),[trial,setTrial]=useState(Boolean(moment.trial)),[busy,setBusy]=useState(false),[text,setText]=useState(''),[note,setNote]=useState(''),[speech,setSpeech]=useState(null);
  const alive=useRef(true),locked=useRef(false),command=(type,id)=>dispatch(caravanCommand({type,id}));
  useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
  const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
  const back=<button disabled={busy} onClick={onClose}>Back to the road</button>;
  if(word||moment.activity==='caravan-word')return <NativeWord id={word||moment.word} map={moment.map} scope="caravan" audio={audio} onDone={()=>{}} onClose={()=>word?setWord(null):onClose()} />;
  if(departure)return <CaravanDepartureMoment moment={{...moment,departureView:departure}} audio={audio} onClose={onClose} onWord={setWord} />;
  const departureStop=(IS_DEMO||route.departure?.phase==='visiting'&&DEPARTURE_TRIPS[route.departure.round].map===moment.map)&&<button onClick={()=>setDeparture('site')}>Remember the departure stop</button>;
  if(trial)return <DistrictTrial district="caravan" audio={audio} onClose={onClose} />;
  if(speech)return <><h2>Practise the direction aloud, if you like</h2><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
  if(study)return <><h2>{CARAVAN_STUDY[study].title}</h2><div className={styles.choices}>{CARAVAN_STUDY[study].words.map(id=><button key={id} onClick={()=>setWord(id)}>{WORDS[id].en}</button>)}</div>{back}</>;
  if(moment.activity==='caravan-marker'){
    const spec=CARAVAN_MARKERS.find(m=>m.id===moment.marker),heard=route.heard.includes(spec.id),helped=route.helped.includes(spec.id),checked=route.checked.includes(spec.id),ready=IS_DEMO||caravanReady(opening,spec.words);
    const send=(selected,mode='selected')=>{if(mode==='written')selected=writtenDirection(text,WORDS);if(!selected){setNote('Try a familiar direction word, or restore the choices.');return;}if(IS_DEMO)command(selected===spec.answer?'skip':'help',spec.id);else dispatch(answerCaravan({id:spec.id,selected,mode,text:mode==='written'?text:undefined,token:crypto.randomUUID(),at:Date.now()}));setText('');setNote(selected===spec.answer?'':'That direction does not fit this landmark. Hear the clue again or use the choices.');};
    return <><h2>Route marker: {spec.title}</h2><p>{spec.cue}</p><div className={styles.choices}>{spec.words.filter(id=>!opening.words[id]?.taughtAt||IS_DEMO).map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>
      {route.phase==='idle'?<p>Ask Rashid to begin the route check beside the camp board.</p>:checked?<><p>This marker is checked. Rashid can read it on your return.</p><p className={styles.arabic} lang="ar" dir="rtl">{WORDS[spec.answer].ar}</p></>:<>
        <button disabled={busy||!ready} onClick={()=>play(`caravanClue${spec.id}`,()=>command('hear',spec.id))}>Hear the landmark clue</button>
        {heard&&<><label className={styles.replyLabel} htmlFor="caravan-direction">Write the familiar direction word.</label><input id="caravan-direction" className={styles.arabicReply} lang="ar" dir="rtl" autoComplete="off" disabled={busy} value={text} onChange={e=>setText(e.target.value)} /><button disabled={busy||!text.trim()} onClick={()=>send(null,'written')}>Use my written direction</button>
          <button disabled={busy} onClick={()=>command('help',spec.id)}>Show the meaning and choices</button>
          {helped&&<><p className={styles.arabic} lang="ar" dir="rtl">{CARAVAN_CLUES[spec.id].ar}</p><p>{CARAVAN_CLUES[spec.id].en}</p><div className={styles.choices}>{CARAVAN_DIRECTIONS.map(id=><button key={id} disabled={busy} lang="ar" dir="rtl" onClick={()=>send(id)}>{WORDS[id].ar}</button>)}</div></>}
          <button disabled={busy} onClick={()=>{command('help',spec.id);setSpeech(`caravanClue${spec.id}`);}}>Practise saying the location</button></>}
      </>}
      <DemoCheckActions checkId={`caravan:marker:${spec.id}`} answer={`${CARAVAN_CLUES[spec.id].ar} ${CARAVAN_CLUES[spec.id].en}`} onContinue={()=>{command('skip',spec.id);onClose();}} onSkip={()=>{command('skip',spec.id);onClose();}} />
      <p role="status">{note}</p>{back}</>;
  }
  if(moment.activity==='caravan-captain')return <><h2>Captain Rashid’s route board</h2><p>{route.phase==='reported'?'Rashid remembers the three checked landmarks. The route board now carries each mark.':'A road can look clear while its signs disagree. Check the traveller’s tent, the fort turn and the return stairs before reporting to Rashid.'}</p>
    {route.phase==='idle'&&<button onClick={()=>command('start')}>Begin the route check</button>}{route.phase==='checking'&&<p>{route.checked.length} of 3 markers checked. The other tables are in the camp, eastern dunes and fort cellar.</p>}{route.phase==='ready'&&<button onClick={()=>command('report')}>Tell Rashid the route is checked</button>}
    <button onClick={()=>setDeparture('talk')}>Plan a caravan departure</button><button onClick={()=>setStudy('dunewest')}>Study the road words</button><button onClick={()=>setTrial(true)}>Try the Caravan Road word trial</button>
    <DemoCheckActions checkId="caravan:route" answer="The tent is west, the fort is north, and the cellar return is south. Rashid’s board remembers the checked route." onContinue={()=>{command('skip','route');}} onSkip={()=>{command('skip','route');}} />{back}</>;
  if(moment.activity==='caravan-border')return <><h2>The standing-stone border</h2><p>The Ancient Library lies beyond these stones. Meet Nabil by the western desk for the Oasis scholar challenge. His first manuscript page opens the northern road to the Library entrance court.</p>{departureStop}<button onClick={()=>setStudy('libraryborder')}>Study the border directions</button>{back}</>;
  return <><h2>{moment.id==='amina'?'Amina at the camel pens':moment.id==='suhayb'?'Suhayb beside the dunes':moment.id==='safiya'?'Safiya in the traveller’s tent':'The caravan supplies'}</h2><p>{moment.id==='amina'?'Water and straw are ready on their stands. Leave the animals space, and return through the break in the southern fence.':moment.id==='suhayb'?'The fort path leaves these dunes to the north. My notes compare sun, wind, clouds and rain; they do not change the world’s weather.':moment.id==='safiya'?'The traveller’s tent has a place to rest, water and a spare coil of rope. Its route marker is on the table outside.':'The lamp rests on its table. The return stairs are south of the route-marker desk.'}</p>{departureStop}<button onClick={()=>setStudy(CARAVAN_STUDY[moment.map]?moment.map:'dunewest')}>Study these words</button>{back}</>;
}
