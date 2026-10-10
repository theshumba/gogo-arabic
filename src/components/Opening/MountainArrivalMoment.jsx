import {mountainArrivalReadiness} from '../../data/oasis/mountainArrivalReadiness.js';
import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
import {MOUNTAIN_ARRIVAL_STUDIES} from '../../data/oasis/mountainArrivalCurriculum.js';
import {MOUNTAIN_ARRIVAL_CAST} from '../../data/oasis/mountainArrivalPlaces.js';
import {freshMountainArrival,mountainArrivalConversation,mountainArrivalTurn,mountainArrivalLine,mountainArrivalObjective,mountainArrivalReadings,ARRIVAL_RETURNS} from '../../data/oasis/mountainArrival.js';
import {mountainArrivalCanWrite,writtenMountainArrivalReply} from '../../data/oasis/mountainArrivalCommands.js';
import {mountainArrivalCommand,startMountainArrivalTrial} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';
const names=Object.fromEntries(MOUNTAIN_ARRIVAL_CAST.map(([id,name])=>[id,name]));
export default function MountainArrivalMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),s=useSelector(s=>s.oasisJourney.mountainArrival||freshMountainArrival()),campaign=useSelector(s=>s.oasisJourney.campaign);
 const [situation,setSituation]=useState('heat'),[word,setWord]=useState(null),[speech,setSpeech]=useState(null),[trial,setTrial]=useState(Boolean(moment.trial));
 const [note,setNote]=useState(''),[busy,setBusy]=useState(false),alive=useRef(true),locked=useRef(false),c=mountainArrivalConversation(s),spec=mountainArrivalTurn(s);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const call=(type,extra={})=>dispatch(mountainArrivalCommand({type,...extra}));
 const exchange=(type,extra={})=>call(type,{...extra,id:c.id,turn:s.turn,revision:s.revision,...(type==='model'?{line:extra.id}:type==='replay'?{line:spec.repeat}:{})});
 const taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const needed=ids=>{const next=ids.find(id=>!taught([id]));return next&&<><p>Learn the next word, then return to this conversation.</p><button data-arrival-next-word={next} disabled={busy} onClick={()=>setWord(next)}>Learn {WORDS[next].en}</button></>;};
 const skip=(id,answer)=><div data-arrival-check={id}><DemoCheckActions key={id} checkId={`mountainArrival:${id}`} answer={answer} onContinue={()=>call('skip',{id,situation:s.situation||situation})} onSkip={()=>call('skip',{id,situation:s.situation||situation})} /></div>;
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the arrival story</button></>;
 const local=MOUNTAIN_ARRIVAL_STUDIES[moment.study||moment.map],role=Object.keys(ARRIVAL_RETURNS).find(id=>ARRIVAL_RETURNS[id]===moment.id),objective=<p>{mountainArrivalObjective(s)}</p>;
 if(word)return <NativeWord key={word} id={word} scope="mountainArrival" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise this complete reply aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{mountainArrivalLine(speech,WORDS).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(trial)return <DistrictTrial district="mountainArrival" eligible={mountainArrivalReadiness({opening,oasisJourney:{mountainArrival:s,campaign}}).ready} startTrialAction={startMountainArrivalTrial} audio={audio} onClose={()=>setTrial(false)} />;
 if(c&&c.person===moment.id)return <><h2>A conversation with {names[moment.id]}</h2>{objective}
  {!taught(c.words)?needed(c.words):<ModelledExchange key={`${c.id}:${s.revision}:${s.turn}`} state={s} spec={spec} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={id=>mountainArrivalLine(id,WORDS)} writtenReply={text=>writtenMountainArrivalReply(s,text)} canWrite={mountainArrivalCanWrite(opening,s,IS_DEMO)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-arrival-reply" />}
  {skip(c.id,'Continue this exchange and keep the requested resting place and account.')}{back}</>;
 const r=mountainArrivalReadings(s).find(r=>r.object===moment.id);
 if(s.reported&&r)return <><h2>The remembered {r.id} example</h2><p>{r.hint}</p>
  {!taught(r.words)?needed(r.words):<><div className={styles.choices}>{r.models.map((line,i)=><button key={line} disabled={busy} onClick={()=>play(line,()=>call('reading-model',{id:r.id,line}))}>Hear complete model {i+1}</button>)}</div>
   {s.readingModels[r.id]?.length===2&&r.models.map(line=><button key={line} disabled={busy} data-arrival-reading={line} onClick={()=>{call('reading',{id:r.id,selected:line});setNote(line===r.answer?'This example matches the pictured place or observation.':'Hear both examples and compare them with the picture again.');}}><span lang="ar" dir="rtl">{mountainArrivalLine(line,WORDS).ar}</span><br />{mountainArrivalLine(line,WORDS).en}</button>)}<p>{s.readings.length} of 4 supported readings remembered.</p></>}{skip('reading','Remember the four supported Arrival examples.')}{study(moment.activity==='ridge-arrival-study'?[...r.words,...local.words]:r.words)}{back}</>;
 if(moment.activity==='ridge-arrival-study')return <><h2>The body, help and weather words</h2><p>{local.purpose}</p>{objective}{study(local.words)}{back}</>;
 if(moment.activity==='ridge-arrival-rest')return <><h2>A place to rest</h2><button data-arrival-rest onClick={()=>{call('rest');setNote('Your rest beside the arrival path is saved.');}}>Rest on the supported bench</button>{objective}{back}</>;
 const expected={'find-guest':'ridgekamaltraveller',escort:s.work.phase==='await-rest'?'ridgekamaltraveller':null,'find-watch':'ridgelatifawatcher','find-guide':'ridgemahirteacher','find-coordinator':'ridgezaynacoordinator'}[s.phase];
 return <><h2>{names[moment.id]||'The arrival path'}</h2>{objective}
  {s.phase==='idle'&&moment.id==='ridgezaynacoordinator'&&<><label>Arrival weather <select aria-label="Arrival weather" value={situation} onChange={e=>setSituation(e.target.value)}><option value="heat">Heat and wind</option><option value="cold">Cold and fog</option></select></label><button data-arrival-start onClick={()=>call('start',{situation})}>Ask how to help the traveller</button></>}
  {expected===moment.id&&<button data-arrival-meet={moment.id} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
  {['escort','returning'].includes(s.phase)&&<p>{s.phase==='escort'?'Close this view and stay near Kamal as you walk together.':'Close this view to let Kamal return, then visit Latifa at the lookout.'}</p>}
  {s.reported&&role&&<button data-arrival-return={role} onClick={()=>{call('return',{id:role});setNote('Your help, requested resting place and observed weather are remembered.');}}>Visit {names[moment.id]} again</button>}
  {s.reported&&moment.id==='ridge-lookout-snow-card'&&<>{!taught(['dabab','thalj'])?needed(['dabab','thalj']):<button data-arrival-discover onClick={()=>{call('discover');setNote('The separate snow comparison is remembered.');}}>Remember the snow comparison</button>}</>}
  {s.reported&&moment.id==='ridgerubaguide'&&<>{!taught(['raha','musaada'])?needed(['raha','musaada']):[['rest','raha'],['companionship','musaada']].map(([id,line])=><button key={id} disabled={busy} data-arrival-personal={id} aria-pressed={s.personal===id} onClick={()=>play(line,()=>call('personal',{id}))}>Hear and remember {id}</button>)}</>}
  {moment.id==='ridgemahirteacher'&&<button onClick={()=>setTrial(true)}>Try the Arrival word trial</button>}
  {moment.id==='ridgezaynacoordinator'&&<>{skip('welcome','Find Kamal and ask what help he wants.')}{skip('report','Remember the actual requested rest and future plan.')}</>}
  {moment.id==='ridgekamaltraveller'&&<>{skip('request','Hear the requested resting place.')}{skip('clarification','Clarify the same request.')}{skip('plan','Agree the next step.')}{skip('escort','Arrive beside the requested resting place.')}{skip('rest','Confirm the rest.')}{skip('account','Hear the resting account.')}{skip('returning','Let Kamal return to the terrace.')}</>}
  {moment.id==='ridgelatifawatcher'&&skip('weather','Remember the observed weather.')}{moment.id==='ridgemahirteacher'&&skip('guide','Relay the need and observation.')}{local&&study(local.words)}{back}</>;
}
