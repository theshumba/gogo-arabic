import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
import {MOUNTAIN_PASS_STUDIES} from '../../data/oasis/mountainPassCurriculum.js';
import {MOUNTAIN_PASS_CAST} from '../../data/oasis/mountainPassPlaces.js';
import {freshMountainPass,mountainPassConversation,mountainPassTurn,mountainPassObjective,mountainPassReadings,PASS_RETURNS,MOUNTAIN_PASS_LINES,MOUNTAIN_PASS_DEMO_SKIPS} from '../../data/oasis/mountainPass.js';
import {mountainPassCanWrite,writtenMountainPassReply} from '../../data/oasis/mountainPassCommands.js';
import {mountainPassReadiness} from '../../data/oasis/mountainPassReadiness.js';
import {mountainPassCommand,startMountainPassTrial} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';
const names=Object.fromEntries(MOUNTAIN_PASS_CAST.map(([id,name])=>[id,name]));
export default function MountainPassMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),normalOpening=useSelector(s=>s.opening),journey=useSelector(s=>s.oasisJourney),demo=useSelector(s=>s.demo),minute=useSelector(s=>s.time.totalGameMinutes),s=journey.mountainPass||freshMountainPass(),opening=IS_DEMO?{...normalOpening,...demo.opening,profile:demo.profile}:normalOpening;
 const [route,setRoute]=useState('shelter-first'),[word,setWord]=useState(null),[speech,setSpeech]=useState(null),[trial,setTrial]=useState(Boolean(moment.trial));
 const [note,setNote]=useState(''),[busy,setBusy]=useState(false),alive=useRef(true),locked=useRef(false),c=mountainPassConversation(s),spec=mountainPassTurn(s);
 const variant=s.variant||(Math.floor((minute||0)/60)%2?'wrong-need':'wrong-time');
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const call=(type,extra={})=>dispatch(mountainPassCommand({type,...extra}));
 const exchange=(type,extra={})=>call(type,{...extra,id:c.id,turn:s.turn,revision:s.revision,...(type==='model'?{line:extra.id}:type==='replay'?{line:spec.repeat}:{})});
 const taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} data-pass-study-word={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}{id==='miad'?', a time set for the meeting':id==='jadwal'?', several stops and times':''}</button>)}</div>;
 const needed=ids=>{const next=ids.find(id=>!taught([id]));return next&&<><p>Learn the next word, then return to this conversation.</p><button data-pass-next-word={next} disabled={busy} onClick={()=>setWord(next)}>Learn {WORDS[next].en}</button></>;};
 const skip=(id,answer)=><div data-pass-check={id}><DemoCheckActions key={id} checkId={`mountainPass:${id}`} answer={answer} onContinue={()=>call('skip',{id,variant,route:s.route||route})} onSkip={()=>call('skip',{id,variant,route:s.route||route})} /></div>;
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the Departure story</button></>;
 const local=MOUNTAIN_PASS_STUDIES[moment.study||moment.map],role=Object.keys(PASS_RETURNS).find(id=>PASS_RETURNS[id]===moment.id),objective=<p>{mountainPassObjective(s)}</p>;
 if(word)return <NativeWord key={word} id={word} scope="mountainPass" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise this complete reply aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{(MOUNTAIN_PASS_LINES[speech]||WORDS[speech]).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(trial)return <DistrictTrial district="mountainPass" eligible={mountainPassReadiness({opening:normalOpening,oasisJourney:journey}).ready} startTrialAction={startMountainPassTrial} audio={audio} onClose={()=>setTrial(false)} />;
 if(c&&c.person===moment.id)return <><h2>A conversation with {names[moment.id]}</h2>{objective}
  {!taught(c.words)?needed(c.words):<ModelledExchange key={`${c.id}:${s.revision}:${s.turn}`} state={s} spec={spec} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={id=>(MOUNTAIN_PASS_LINES[id]||WORDS[id])} writtenReply={text=>writtenMountainPassReply(s,text)} canWrite={mountainPassCanWrite(opening,s,IS_DEMO)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-pass-reply" />}
  {skip(c.id,'Keep the earlier account, three separate checks, retained retelling, correction and future condition.')}{back}</>;
 if(moment.activity==='pass-stop-check'&&s.phase==='check-'+moment.stop)return <><h2>Check the {moment.stop} rehearsal card</h2>{objective}<p>The conversation is complete. Check this supported card before continuing to the next stage.</p><button disabled={busy} data-pass-stop={moment.stop} onClick={()=>{call('check-stop',{stop:moment.stop});setNote('This stopping place has its own completed check.');}}>Check this {moment.stop} card</button>{skip('check-'+moment.stop,'Complete this actual supported stop check separately from arrival and dialogue.')}{back}</>;
 const r=mountainPassReadings(s).find(r=>r.object===moment.id);
 if(s.reported&&r)return <><h2>The remembered {r.id} account</h2><p>{r.hint}</p>
  {!taught(r.words)?needed(r.words):<><div className={styles.choices}>{r.models.map((line,i)=><button key={line} disabled={busy} onClick={()=>play(line,()=>call('reading-model',{id:r.id,line}))}>Hear complete model {i+1}</button>)}</div>
   {s.readingModels[r.id]?.length===2&&r.models.map(line=><button key={line} disabled={busy} data-pass-reading={line} onClick={()=>{call('reading',{id:r.id,selected:line});setNote(line===r.answer?'This example matches the retained account on this card.':'Hear both examples and compare them with the retained account again.');}}><span lang="ar" dir="rtl">{(MOUNTAIN_PASS_LINES[line]||WORDS[line]).ar}</span><br />{(MOUNTAIN_PASS_LINES[line]||WORDS[line]).en}</button>)}<p>{s.readings.length} of 4 supported accounts remembered.</p></>}{skip('reading','Remember the observations, separate needs, retained retelling and conditional future plan.')}{study(r.words)}{back}</>;
 if(moment.activity==='pass-study')return <><h2>The Departure words</h2><p>{local.purpose}</p>{objective}{study(local.words)}{back}</>;
 if(moment.activity==='pass-rest')return <><h2>A place to rest</h2>{s.phase==='idle'?objective:<button data-pass-rest onClick={()=>{call('rest');setNote('Your rest beside the route is remembered.');}}>Rest on the supported bench</button>}{back}</>;
 const next=s.phase.startsWith('find-')?mountainPassConversation({...s,phase:s.phase.slice(5)+'-talk'}):null;
 return <><h2>{names[moment.id]||'The departure account'}</h2>{objective}
  {s.phase==='idle'&&moment.id===PASS_RETURNS.coordinator&&<><label>Rehearsal order <select aria-label="Rehearsal order" value={route} onChange={e=>setRoute(e.target.value)}><option value="shelter-first">Shelter, station, then pass</option><option value="station-first">Station, shelter, then pass</option></select></label><button data-pass-start onClick={()=>call('start',{variant,route})}>Ask about the departure account</button></>}
  {next?.person===moment.id&&<button data-pass-meet={moment.id} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
  {['meeting','walking','onward','returning'].includes(s.phase)&&<p>Close this view to let Mariam walk with the same route book. Each rehearsal stop requires its own conversation and supported-card check.</p>}
  {s.reported&&role&&<button data-pass-return={role} onClick={()=>{call('return',{id:role});setNote('The three checks, retained retelling, correction and future condition are remembered.');}}>Visit {names[moment.id]} again</button>}
  {s.reported&&moment.id==='pass-council-earlier-card'&&<>{!taught(['tawaqqu','qarar'])?needed(['tawaqqu','qarar']):<button data-pass-discover onClick={()=>call('discover')}>Remember the earlier plan beside its revision</button>}</>}
  {s.reported&&[PASS_RETURNS.planner,PASS_RETURNS.attendant].includes(moment.id)&&<>{!taught(['haja','shart'])?needed(['haja','shart']):<button disabled={busy} data-pass-personal={moment.id===PASS_RETURNS.planner?'plan-memory':'rest-memory'} aria-pressed={s.personal===(moment.id===PASS_RETURNS.planner?'plan-memory':'rest-memory')} onClick={()=>play('shart',()=>call('personal',{id:moment.id===PASS_RETURNS.planner?'plan-memory':'rest-memory'}))}>{moment.id===PASS_RETURNS.planner?'Remember revising the plan together':'Remember the separate rest and storage needs'}</button>}</>}
  {moment.id===PASS_RETURNS.coordinator&&<button onClick={()=>setTrial(true)}>Try the Departure word trial</button>}
  {IS_DEMO&&<details><summary>Continue another Departure moment</summary>{MOUNTAIN_PASS_DEMO_SKIPS.map(id=><div key={id}>{skip(id,'Continue the authored departure account, preserving earlier facts and separate checks.')}</div>)}</details>}
  {local&&study(local.words)}{back}</>;
}
