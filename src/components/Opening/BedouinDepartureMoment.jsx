import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
import {BEDOUIN_DEPARTURE_STUDIES,BEDOUIN_DEPARTURE_DISTRICT} from '../../data/oasis/bedouinDepartureCurriculum.js';
import {BEDOUIN_DEPARTURE_CAST} from '../../data/oasis/bedouinDeparturePlaces.js';
import {freshBedouinDeparture,bedouinDepartureConversation,bedouinDepartureTurn,bedouinDepartureLine,bedouinDepartureObjective,bedouinDepartureReadings,DEPARTURE_RETURNS} from '../../data/oasis/bedouinDeparture.js';
import {bedouinDepartureCanWrite,writtenBedouinDepartureReply} from '../../data/oasis/bedouinDepartureCommands.js';
import {bedouinDepartureCommand} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import BedouinScholarMoment from './BedouinScholarMoment.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';
const names=Object.fromEntries(BEDOUIN_DEPARTURE_CAST.map(([id,name])=>[id,name]));
export default function BedouinDepartureMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),s=useSelector(s=>s.oasisJourney.campDeparture||freshBedouinDeparture());
 const [scholar,setScholar]=useState(false),[order,setOrder]=useState('blue'),[word,setWord]=useState(null),[speech,setSpeech]=useState(null),[trial,setTrial]=useState(Boolean(moment.trial));
 const [note,setNote]=useState(''),[busy,setBusy]=useState(false),alive=useRef(true),locked=useRef(false),c=bedouinDepartureConversation(s),spec=bedouinDepartureTurn(s);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const call=(type,extra={})=>dispatch(bedouinDepartureCommand({type,...extra}));
 const exchange=(type,extra={})=>call(type,{...extra,id:c.id,turn:s.turn,revision:s.revision,...(type==='model'?{line:extra.id}:type==='replay'?{line:spec.repeat}:{})});
 const taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const needed=ids=>{const next=ids.find(id=>!taught([id]));return next&&<><p>Learn the next word, then return to this conversation.</p><button data-departure-next-word={next} disabled={busy} onClick={()=>setWord(next)}>Learn {WORDS[next].en}</button></>;};
 const skip=(id,answer)=><div data-departure-check={id}><DemoCheckActions checkId={`campDeparture:${id}`} answer={answer} onContinue={()=>call('skip',{id,order:s.order||order})} onSkip={()=>call('skip',{id,order:s.order||order})} /></div>;
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the departure story</button></>;
 const local=BEDOUIN_DEPARTURE_STUDIES[moment.study||moment.map],role=Object.keys(DEPARTURE_RETURNS).find(id=>DEPARTURE_RETURNS[id]===moment.id),objective=<p>{bedouinDepartureObjective(s)}</p>;
 if(scholar)return <BedouinScholarMoment moment={{...moment,activity:'camp-master',trial:false}} audio={audio} onClose={()=>setScholar(false)} />;
 if(word)return <NativeWord key={word} id={word} scope="campDeparture" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise this complete reply aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{bedouinDepartureLine(speech,WORDS).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(trial)return <DistrictTrial district="campDeparture" audio={audio} onClose={()=>setTrial(false)} />;
 if(c&&c.person===moment.id)return <><h2>A conversation with {names[moment.id]}</h2>{objective}
  {!taught(BEDOUIN_DEPARTURE_DISTRICT.words)?needed(BEDOUIN_DEPARTURE_DISTRICT.words):<ModelledExchange key={`${c.id}:${s.revision}:${s.turn}`} state={s} spec={spec} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={id=>bedouinDepartureLine(id,WORDS)} writtenReply={text=>writtenBedouinDepartureReply(s,text)} canWrite={bedouinDepartureCanWrite(opening,s,IS_DEMO)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-departure-reply" />}
  {skip(c.id,'Continue this exchange and carry the plan forward for the demo.')}{back}</>;
 const masterLink=<button onClick={()=>setScholar(true)}>Meet the Camp master scholar</button>;
 const r=bedouinDepartureReadings(s).find(r=>r.object===moment.id);
 if(s.reported&&r)return <><h2>The remembered {r.id} example</h2><p>{r.hint}</p>
  {!taught(r.words)?needed(r.words):<><div className={styles.choices}>{r.models.map((line,i)=><button key={line} disabled={busy} onClick={()=>play(line,()=>call('reading-model',{id:r.id,line}))}>Hear complete model {i+1}</button>)}</div>
   {s.readingModels[r.id]?.length===2&&r.models.map(line=><button key={line} disabled={busy} data-departure-reading={line} onClick={()=>{call('reading',{id:r.id,selected:line});setNote(line===r.answer?'This complete example matches the remembered work and plan.':'Hear both examples and compare them with the picture again.');}}><span lang="ar" dir="rtl">{bedouinDepartureLine(line,WORDS).ar}</span><br />{bedouinDepartureLine(line,WORDS).en}</button>)}<p>{s.readings.length} of 5 supported readings remembered.</p></>}
  {r.id==='destination'&&<>{!taught(['wijha','masafa'])?needed(['wijha','masafa']):<button data-departure-discover onClick={()=>{call('discover');setNote('The separate onward destination is remembered.');}}>Remember this destination picture</button>}</>}{r.id==='plan-page'&&masterLink}{skip('reading','Remember the five supported Departure examples.')}{study(r.words)}{back}</>;
 if(moment.activity==='camp-departure-study')return <><h2>The plan and loading words</h2><p>{local.why}</p>{objective}{study(local.words)}{back}</>;
 if(moment.activity==='camp-departure-rest')return <><h2>A place to rest</h2><button data-departure-rest onClick={()=>{call('rest');setNote('Your rest beside the shared work is saved.');}}>Rest on the supported bench</button>{objective}{back}</>;
 const expected={'find-companion':'muradcompanion',packing:s.work.phase==='await-report'?'muradcompanion':null,'find-store':'tamimstorekeeper','find-planner':'nuhaplanner','find-council':'sufyanscholar','find-listener':'hafsatraveller'}[s.phase];
 return <><h2>{names[moment.id]||'The shared plan'}</h2>{objective}
  {s.phase==='idle'&&moment.id==='azizacoordinator'&&<><label>Your bundle <select aria-label="Your bundle" value={order} onChange={e=>setOrder(e.target.value)}><option value="blue">Blue bundle</option><option value="green">Green bundle</option></select></label><button data-departure-start onClick={()=>call('start',{order})}>Agree the divided load</button></>}
  {expected===moment.id&&<button data-departure-meet={moment.id} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
  {s.phase==='ready-packing'&&moment.id==='muradcompanion'&&<button data-departure-packing onClick={()=>call('start-packing',{order:s.order})}>Begin shared loading</button>}
  {s.phase==='packing'&&moment.load===s.order&&moment.activity==='camp-departure-load'&&s.work.loads[s.order]==='source'&&<button data-departure-take={s.order} onClick={()=>call('take-bundle',{load:s.order})}>Take your {s.order} bundle</button>}
  {s.phase==='packing'&&moment.load===s.order&&moment.activity==='camp-departure-receive'&&s.work.loads[s.order]==='player'&&<button data-departure-load={s.order} onClick={()=>call('load-bundle',{load:s.order})}>Load your bundle on this receiving bench</button>}
  {s.phase==='packing'&&s.work.phase==='await-inspection'&&moment.activity==='camp-departure-inspect'&&<button data-departure-inspect onClick={()=>call('inspect-loading')}>Inspect both loaded bundles</button>}
  {s.phase==='packing'&&s.work.workerStage!=='ready'&&<p>Close this view to let Murad continue with his own bundle. Keep his working squares clear.</p>}
  {s.reported&&role&&<button data-departure-return={role} onClick={()=>{call('return',{id:role});setNote('Your shared work and revised plan are remembered.');}}>Visit {names[moment.id]} again</button>}
  {s.reported&&moment.id==='departure-destination-picture'&&<>{!taught(['wijha','masafa'])?needed(['wijha','masafa']):<button data-departure-discover onClick={()=>{call('discover');setNote('The separate onward destination is remembered.');}}>Remember this destination picture</button>}</>}
  {s.reported&&moment.id==='sufyanscholar'&&<><p>Choose a moment to keep beside the plan book.</p>{!taught(['rafiq','artah'])?needed(['rafiq','artah']):[['rest','artah'],['companionship','rafiq']].map(([id,line])=><button key={id} disabled={busy} data-departure-personal={id} aria-pressed={s.personal===id} onClick={()=>play(line,()=>call('personal',{id}))}>Hear and remember {id}</button>)}<p>{s.personal==='rest'?'Sufyan remembers your quiet rest.':s.personal==='companionship'?'Sufyan remembers your shared work with Murad.':'Your next remembered moment is yours to choose.'}</p></>}
  {moment.id==='azizacoordinator'&&<><button onClick={()=>setTrial(true)}>Try the Departure word trial</button>{skip('plan','Agree the divided load and council promise.')}{skip('road','Remember the revised evening report.')}</>}
  {moment.id==='muradcompanion'&&<>{skip('brief','Clarify the divided load.')}{skip('packing','Place both bundles safely and inspect their manifest.')}{skip('loading','Report who carried each bundle.')}</>}
  {moment.id==='tamimstorekeeper'&&skip('store','Carry the changed evening message onward.')}
  {moment.id==='nuhaplanner'&&skip('route','Keep the destination distinct from the checked ridge.')}
  {moment.id==='sufyanscholar'&&skip('council','Report the revised time while keeping the council promise.')}
  {moment.id==='hafsatraveller'&&skip('road','Retell the completed work and revised plan.')}
  {(moment.id==='sufyanscholar'||moment.id==='departure-master-folio-card')&&masterLink}{local&&study(local.words)}{back}</>;
}
