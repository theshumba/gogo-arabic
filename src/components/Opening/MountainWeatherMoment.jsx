import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
import {MOUNTAIN_WEATHER_STUDIES} from '../../data/oasis/mountainWeatherCurriculum.js';
import {MOUNTAIN_WEATHER_CAST} from '../../data/oasis/mountainWeatherPlaces.js';
import {freshMountainWeather,mountainWeatherConversation,mountainWeatherTurn,mountainWeatherObjective,mountainWeatherReadings,WEATHER_RETURNS,MOUNTAIN_WEATHER_LINES} from '../../data/oasis/mountainWeather.js';
import {mountainWeatherCanWrite,writtenMountainWeatherReply} from '../../data/oasis/mountainWeatherCommands.js';
import {mountainWeatherReadiness} from '../../data/oasis/mountainWeatherReadiness.js';
import {mountainWeatherCommand,startMountainWeatherTrial} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';
const names=Object.fromEntries(MOUNTAIN_WEATHER_CAST.map(([id,name])=>[id,name]));
export default function MountainWeatherMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),normalOpening=useSelector(s=>s.opening),journey=useSelector(s=>s.oasisJourney),demo=useSelector(s=>s.demo),minute=useSelector(s=>s.time.totalGameMinutes),s=journey.mountainWeather||freshMountainWeather(),opening=IS_DEMO?{...normalOpening,...demo.opening,profile:demo.profile}:normalOpening;
 const [order,setOrder]=useState('messenger-first'),[word,setWord]=useState(null),[speech,setSpeech]=useState(null),[trial,setTrial]=useState(Boolean(moment.trial));
 const [note,setNote]=useState(''),[busy,setBusy]=useState(false),alive=useRef(true),locked=useRef(false),c=mountainWeatherConversation(s),spec=mountainWeatherTurn(s);
 // Both fictional observation variants can occur; the started variant is saved.
 const variant=s.variant||(Math.floor((minute||0)/60)%2?'west-wet':'east-wet');
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const call=(type,extra={})=>dispatch(mountainWeatherCommand({type,...extra}));
 const exchange=(type,extra={})=>call(type,{...extra,id:c.id,turn:s.turn,revision:s.revision,...(type==='model'?{line:extra.id}:type==='replay'?{line:spec.repeat}:{})});
 const taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const needed=ids=>{const next=ids.find(id=>!taught([id]));return next&&<><p>Learn the next word, then return to this conversation.</p><button data-weather-next-word={next} disabled={busy} onClick={()=>setWord(next)}>Learn {WORDS[next].en}</button></>;};
 const skip=(id,answer)=><div data-weather-check={id}><DemoCheckActions key={id} checkId={`mountainWeather:${id}`} answer={answer} onContinue={()=>call('skip',{id,variant,order:s.order||order})} onSkip={()=>call('skip',{id,variant,order:s.order||order})} /></div>;
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the Weather story</button></>;
 const local=MOUNTAIN_WEATHER_STUDIES[moment.study||moment.map],role=Object.keys(WEATHER_RETURNS).find(id=>WEATHER_RETURNS[id]===moment.id),objective=<p>{mountainWeatherObjective(s)}</p>;
 if(word)return <NativeWord key={word} id={word} scope="mountainWeather" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise this complete reply aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{(MOUNTAIN_WEATHER_LINES[speech]||WORDS[speech]).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(trial)return <DistrictTrial district="mountainWeather" eligible={mountainWeatherReadiness({opening:normalOpening,oasisJourney:journey}).ready} startTrialAction={startMountainWeatherTrial} audio={audio} onClose={()=>setTrial(false)} />;
 if(c&&c.person===moment.id)return <><h2>A conversation with {names[moment.id]}</h2>{objective}
  {!taught(c.words)?needed(c.words):<ModelledExchange key={`${c.id}:${s.revision}:${s.turn}`} state={s} spec={spec} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={id=>(MOUNTAIN_WEATHER_LINES[id]||WORDS[id])} writtenReply={text=>writtenMountainWeatherReply(s,text)} canWrite={mountainWeatherCanWrite(opening,s,IS_DEMO)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-weather-reply" />}
  {skip(c.id,'Retain the old expectation, compare both stations and continue with the covered route.')}{back}</>;
 const r=mountainWeatherReadings(s).find(r=>r.object===moment.id);
 if(s.reported&&r)return <><h2>The remembered {r.id} example</h2><p>{r.hint}</p>
  {!taught(r.words)?needed(r.words):<><div className={styles.choices}>{r.models.map((line,i)=><button key={line} disabled={busy} onClick={()=>play(line,()=>call('reading-model',{id:r.id,line}))}>Hear complete model {i+1}</button>)}</div>
   {s.readingModels[r.id]?.length===2&&r.models.map(line=><button key={line} disabled={busy} data-weather-reading={line} onClick={()=>{call('reading',{id:r.id,selected:line});setNote(line===r.answer?'This example matches the retained account or observation.':'Hear both examples and compare them with this place again.');}}><span lang="ar" dir="rtl">{(MOUNTAIN_WEATHER_LINES[line]||WORDS[line]).ar}</span><br />{(MOUNTAIN_WEATHER_LINES[line]||WORDS[line]).en}</button>)}<p>{s.readings.length} of 4 supported readings remembered.</p></>}{r.id==='initial-account'&&taught(['tawaqqu','rasd'])&&<button data-weather-discover onClick={()=>call('discover')}>Remember the older expectation</button>}{skip('reading','Remember the older account, fresh note, revised route and meeting time.')}{study(r.words)}{back}</>;
 if(moment.activity==='weather-study')return <><h2>The Weather words</h2><p>{local.purpose}</p>{objective}{study(local.words)}{back}</>;
 if(moment.activity==='weather-rest')return <><h2>A place to rest</h2>{s.phase==='idle'?objective:<button data-weather-rest onClick={()=>{call('rest');setNote('Your rest beside the ridge is remembered.');}}>Rest on the supported bench</button>}{back}</>;
 const next=s.phase.startsWith('find-')?mountainWeatherConversation({...s,phase:s.phase.slice(5)+'-talk'}):null;
 return <><h2>{names[moment.id]||'The weather observations'}</h2>{objective}
  {s.phase==='idle'&&moment.id==='weathernadircoordinator'&&<><label>Work order <select aria-label="Work order" value={order} onChange={e=>setOrder(e.target.value)}><option value="messenger-first">Speak to the messenger first</option><option value="observer-first">Speak to the observer first</option></select></label><button data-weather-start onClick={()=>call('start',{variant,order})}>Ask about the older expectation</button></>}
  {next?.person===moment.id&&<button data-weather-meet={moment.id} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
  {s.phase==='working'&&<p>Close this view to let Lamia read the vessels, Aziz write both observations and Bushra deliver the notes. The messenger waits if a note is not written yet.</p>}
  {s.reported&&role&&<button data-weather-return={role} onClick={()=>{call('return',{id:role});setNote('The observations, older expectation and covered-route agreement are remembered.');}}>Visit {names[moment.id]} again</button>}
  {s.reported&&moment.id==='weather-record-old-card'&&<>{!taught(['tawaqqu','rasd'])?needed(['tawaqqu','rasd']):<button data-weather-discover onClick={()=>{call('discover');setNote('The older expectation is remembered beside its correction.');}}>Remember the older expectation</button>}</>}
  {s.reported&&moment.id==='weatherhusamvisitor'&&<>{!taught(['himaya','malja'])?needed(['himaya','malja']):[['record-memory','himaya','Remember the corrected account'],['shelter-memory','malja','Remember the sheltered meeting']].map(([id,line,label])=><button key={id} disabled={busy} data-weather-personal={id} aria-pressed={s.personal===id} onClick={()=>play(line,()=>call('personal',{id}))}>{label}</button>)}</>}
  {moment.id==='weathernadircoordinator'&&<button onClick={()=>setTrial(true)}>Try the Weather word trial</button>}
  {IS_DEMO&&<>{skip('work-ready','Read and return two vessels, produce and deliver both notes.')}{skip('report','Remember the delivered observations, retained expectation and agreed route.')}</>}
  {local&&study(local.words)}{back}</>;
}
