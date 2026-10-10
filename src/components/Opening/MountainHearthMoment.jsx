import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
import {MOUNTAIN_HEARTH_STUDIES} from '../../data/oasis/mountainHearthCurriculum.js';
import {MOUNTAIN_HEARTH_CAST} from '../../data/oasis/mountainHearthPlaces.js';
import {freshMountainHearth,mountainHearthConversation,mountainHearthTurn,mountainHearthObjective,mountainHearthReadings,HEARTH_RETURNS,MOUNTAIN_HEARTH_LINES} from '../../data/oasis/mountainHearth.js';
import {mountainHearthCanWrite,writtenMountainHearthReply} from '../../data/oasis/mountainHearthCommands.js';
import {mountainHearthReadiness} from '../../data/oasis/mountainHearthReadiness.js';
import {mountainHearthCommand,startMountainHearthTrial} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';
const names=Object.fromEntries(MOUNTAIN_HEARTH_CAST.map(([id,name])=>[id,name]));
export default function MountainHearthMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),s=useSelector(s=>s.oasisJourney.mountainHearth||freshMountainHearth()),campaign=useSelector(s=>s.oasisJourney.campaign),court=useSelector(s=>s.oasisJourney.mountainHealer);
 const [order,setOrder]=useState('cook-first'),[word,setWord]=useState(null),[speech,setSpeech]=useState(null),[trial,setTrial]=useState(Boolean(moment.trial));
 const [note,setNote]=useState(''),[busy,setBusy]=useState(false),alive=useRef(true),locked=useRef(false),c=mountainHearthConversation(s),spec=mountainHearthTurn(s);
 // The initial household wish varies with the earlier Court route.
 const variant=s.variant||(court?.variant==='inside'?'breakfast':'lunch');
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const call=(type,extra={})=>dispatch(mountainHearthCommand({type,...extra}));
 const exchange=(type,extra={})=>call(type,{...extra,id:c.id,turn:s.turn,revision:s.revision,...(type==='model'?{line:extra.id}:type==='replay'?{line:spec.repeat}:{})});
 const taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const needed=ids=>{const next=ids.find(id=>!taught([id]));return next&&<><p>Learn the next word, then return to this conversation.</p><button data-hearth-next-word={next} disabled={busy} onClick={()=>setWord(next)}>Learn {WORDS[next].en}</button></>;};
 const skip=(id,answer)=><div data-hearth-check={id}><DemoCheckActions key={id} checkId={`mountainHearth:${id}`} answer={answer} onContinue={()=>call('skip',{id,variant,order:s.order||order})} onSkip={()=>call('skip',{id,variant,order:s.order||order})} /></div>;
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the Hearth story</button></>;
 const local=MOUNTAIN_HEARTH_STUDIES[moment.study||moment.map],role=Object.keys(HEARTH_RETURNS).find(id=>HEARTH_RETURNS[id]===moment.id),objective=<p>{mountainHearthObjective(s)}</p>;
 if(word)return <NativeWord key={word} id={word} scope="mountainHearth" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise this complete reply aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{(MOUNTAIN_HEARTH_LINES[speech]||WORDS[speech]).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(trial)return <DistrictTrial district="mountainHearth" eligible={mountainHearthReadiness({opening,oasisJourney:{mountainHearth:s,campaign}}).ready} startTrialAction={startMountainHearthTrial} audio={audio} onClose={()=>setTrial(false)} />;
 if(c&&c.person===moment.id)return <><h2>A conversation with {names[moment.id]}</h2>{objective}
  {!taught(c.words)?needed(c.words):<ModelledExchange key={`${c.id}:${s.revision}:${s.turn}`} state={s} spec={spec} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={id=>(MOUNTAIN_HEARTH_LINES[id]||WORDS[id])} writtenReply={text=>writtenMountainHearthReply(s,text)} canWrite={mountainHearthCanWrite(opening,s,IS_DEMO)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-hearth-reply" />}
  {skip(c.id,'Remember the household wishes and continue with the agreed supper and rest.')}{back}</>;
 const r=mountainHearthReadings(s).find(r=>r.object===moment.id);
 if(s.reported&&r)return <><h2>The remembered {r.id} example</h2><p>{r.hint}</p>
  {!taught(r.words)?needed(r.words):<><div className={styles.choices}>{r.models.map((line,i)=><button key={line} disabled={busy} onClick={()=>play(line,()=>call('reading-model',{id:r.id,line}))}>Hear complete model {i+1}</button>)}</div>
   {s.readingModels[r.id]?.length===2&&r.models.map(line=><button key={line} disabled={busy} data-hearth-reading={line} onClick={()=>{call('reading',{id:r.id,selected:line});setNote(line===r.answer?'This example matches the actual request or pictured object.':'Hear both examples and compare them with this place again.');}}><span lang="ar" dir="rtl">{(MOUNTAIN_HEARTH_LINES[line]||WORDS[line]).ar}</span><br />{(MOUNTAIN_HEARTH_LINES[line]||WORDS[line]).en}</button>)}<p>{s.readings.length} of 4 supported readings remembered.</p></>}{r.id==='terrace-account'&&taught(['diyafa','waqt'])&&<button data-hearth-discover onClick={()=>call('discover')}>Remember the older evening meal</button>}{skip('reading','Remember the four Hearth meal and stock accounts.')}{study(r.words)}{back}</>;
 if(moment.activity==='hearth-study')return <><h2>The Hearth words</h2><p>{local.purpose}</p>{objective}{study(local.words)}{back}</>;
 if(moment.activity==='hearth-rest')return <><h2>A place to rest</h2>{s.phase==='idle'?objective:<button data-hearth-rest onClick={()=>{call('rest');setNote('Your rest in the household courtyard is saved.');}}>Rest on the supported bench</button>}{back}</>;
 const next=s.phase.startsWith('find-')?mountainHearthConversation({...s,phase:s.phase.slice(5)+'-talk'}):null;
 return <><h2>{names[moment.id]||'The shared kitchen'}</h2>{objective}
  {s.phase==='idle'&&moment.id==='hearthnaylaorganiser'&&<><label>Work order <select aria-label="Work order" value={order} onChange={e=>setOrder(e.target.value)}><option value="cook-first">Speak to the cook first</option><option value="baker-first">Speak to the baker first</option></select></label><button data-hearth-start onClick={()=>call('start',{variant,order})}>Ask about tomorrow’s shared meal</button></>}
  {next?.person===moment.id&&<button data-hearth-meet={moment.id} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
  {s.phase==='working'&&<p>Close this view to let Harun cook and Rashid bake. The four portions, bread and unused stock will be remembered.</p>}
  {s.reported&&role&&<button data-hearth-return={role} onClick={()=>{call('return',{id:role});setNote('The shared supper, unused supplies and two rest requests are remembered.');}}>Visit {names[moment.id]} again</button>}
  {s.reported&&moment.id==='hearth-terrace-remembered-card'&&<>{!taught(['diyafa','waqt'])?needed(['diyafa','waqt']):<button data-hearth-discover onClick={()=>{call('discover');setNote('The older evening meal account is remembered, separate from tomorrow’s plan.');}}>Remember the older evening meal</button>}</>}
  {s.reported&&moment.id==='hearthlubnaneighbour'&&<>{!taught(['amal','raha'])?needed(['amal','raha']):[['meal-memory','amal','Remember the shared meal'],['rest-memory','raha','Remember the quiet morning']].map(([id,line,label])=><button key={id} disabled={busy} data-hearth-personal={id} aria-pressed={s.personal===id} onClick={()=>play(line,()=>call('personal',{id}))}>{label}</button>)}</>}
  {moment.id==='hearthnaylaorganiser'&&<button onClick={()=>setTrial(true)}>Try the Hearth word trial</button>}
  {IS_DEMO&&<>{skip('meal-ready','Finish one measured meal and bread batch, serving four places.')}{skip('report','Remember the supper, unused stock and preserved rest.')}</>}
  {local&&study(local.words)}{back}</>;
}
