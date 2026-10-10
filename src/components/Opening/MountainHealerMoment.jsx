import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
import {MOUNTAIN_HEALER_STUDIES} from '../../data/oasis/mountainHealerCurriculum.js';
import {MOUNTAIN_HEALER_CAST} from '../../data/oasis/mountainHealerPlaces.js';
import {freshMountainHealer,mountainHealerConversation,mountainHealerTurn,mountainHealerLine,mountainHealerObjective,mountainHealerReadings,HEALER_RETURNS} from '../../data/oasis/mountainHealer.js';
import {mountainHealerCanWrite,writtenMountainHealerReply} from '../../data/oasis/mountainHealerCommands.js';
import {mountainHealerReadiness} from '../../data/oasis/mountainHealerReadiness.js';
import {mountainHealerCommand,startMountainHealerTrial} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';
const names=Object.fromEntries(MOUNTAIN_HEALER_CAST.map(([id,name])=>[id,name]));
export default function MountainHealerMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),s=useSelector(s=>s.oasisJourney.mountainHealer||freshMountainHealer()),campaign=useSelector(s=>s.oasisJourney.campaign),arrival=useSelector(s=>s.oasisJourney.mountainArrival);
 const [order,setOrder]=useState('chair-first'),[word,setWord]=useState(null),[speech,setSpeech]=useState(null),[trial,setTrial]=useState(Boolean(moment.trial));
 const [note,setNote]=useState(''),[busy,setBusy]=useState(false),alive=useRef(true),locked=useRef(false),c=mountainHealerConversation(s),spec=mountainHealerTurn(s);
 // The two authored requests follow the weather branch already played at Arrival.
 const variant=s.variant||(arrival?.situation==='cold'?'inside':'shade');
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const call=(type,extra={})=>dispatch(mountainHealerCommand({type,...extra}));
 const exchange=(type,extra={})=>call(type,{...extra,id:c.id,turn:s.turn,revision:s.revision,...(type==='model'?{line:extra.id}:type==='replay'?{line:spec.repeat}:{})});
 const taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const needed=ids=>{const next=ids.find(id=>!taught([id]));return next&&<><p>Learn the next word, then return to this conversation.</p><button data-healer-next-word={next} disabled={busy} onClick={()=>setWord(next)}>Learn {WORDS[next].en}</button></>;};
 const skip=(id,answer)=><div data-healer-check={id}><DemoCheckActions key={id} checkId={`mountainHealer:${id}`} answer={answer} onContinue={()=>call('skip',{id,variant,order:s.order||order})} onSkip={()=>call('skip',{id,variant,order:s.order||order})} /></div>;
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the Court story</button></>;
 const local=MOUNTAIN_HEALER_STUDIES[moment.study||moment.map],role=Object.keys(HEALER_RETURNS).find(id=>HEALER_RETURNS[id]===moment.id),objective=<p>{mountainHealerObjective(s)}</p>;
 if(word)return <NativeWord key={word} id={word} scope="mountainHealer" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise this complete reply aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{mountainHealerLine(speech,WORDS).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(trial)return <DistrictTrial district="mountainHealer" eligible={mountainHealerReadiness({opening,oasisJourney:{mountainHealer:s,campaign}}).ready} startTrialAction={startMountainHealerTrial} audio={audio} onClose={()=>setTrial(false)} />;
 if(c&&c.person===moment.id)return <><h2>A conversation with {names[moment.id]}</h2>{objective}
  {!taught(c.words)?needed(c.words):<ModelledExchange key={`${c.id}:${s.revision}:${s.turn}`} state={s} spec={spec} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={id=>mountainHealerLine(id,WORDS)} writtenReply={text=>writtenMountainHealerReply(s,text)} canWrite={mountainHealerCanWrite(opening,s,IS_DEMO)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-healer-reply" />}
  {skip(c.id,'Remember this request and continue with its actual waiting place or family recipient.')}{back}</>;
 const r=mountainHealerReadings(s).find(r=>r.object===moment.id);
 if(s.reported&&r)return <><h2>The remembered {r.id} example</h2><p>{r.hint}</p>
  {!taught(r.words)?needed(r.words):<><div className={styles.choices}>{r.models.map((line,i)=><button key={line} disabled={busy} onClick={()=>play(line,()=>call('reading-model',{id:r.id,line}))}>Hear complete model {i+1}</button>)}</div>
   {s.readingModels[r.id]?.length===2&&r.models.map(line=><button key={line} disabled={busy} data-healer-reading={line} onClick={()=>{call('reading',{id:r.id,selected:line});setNote(line===r.answer?'This example matches the actual request or pictured object.':'Hear both examples and compare them with this place again.');}}><span lang="ar" dir="rtl">{mountainHealerLine(line,WORDS).ar}</span><br />{mountainHealerLine(line,WORDS).en}</button>)}<p>{s.readings.length} of 4 supported readings remembered.</p></>}{skip('reading','Remember the four supported Court readings.')}{study(r.words)}{back}</>;
 if(moment.activity==='healer-study')return <><h2>The Court words</h2><p>{local.purpose}</p>{objective}{study(local.words)}{back}</>;
 if(moment.activity==='healer-rest')return <><h2>A place to rest</h2>{s.phase==='idle'?objective:<button data-healer-rest onClick={()=>{call('rest');setNote('Your rest beside the waiting court is saved.');}}>Rest on the supported bench</button>}{back}</>;
 const expected={'find-quiet':'courtbadrvisitor','find-family':'courtruqayyavisitor','find-steward':'courtsihamsteward','find-healer':'courtanwarhealer','find-plan':'courtsihamsteward','find-relative':'courtmunaaccompanier','find-help':'courtbadrvisitor','find-report':'courtsihamsteward'}[s.phase];
 return <><h2>{names[moment.id]||'The waiting court'}</h2>{objective}
  {s.phase==='idle'&&moment.id==='courtsihamsteward'&&<><label>Help order <select aria-label="Help order" value={order} onChange={e=>setOrder(e.target.value)}><option value="chair-first">Prepare the waiting place first</option><option value="message-first">Relay the family message first</option></select></label><button data-healer-start onClick={()=>call('start',{variant,order})}>Ask how to help both visitors</button></>}
  {expected===moment.id&&<button data-healer-meet={moment.id} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
  {['helping','waiting'].includes(s.phase)&&<p>Close this view to let Siham, Badr and Muna continue their agreed tasks.</p>}
  {s.reported&&role&&<button data-healer-return={role} onClick={()=>{call('return',{id:role});setNote('The revised waiting place and Ruqayya’s message to Muna are remembered.');}}>Visit {names[moment.id]} again</button>}
  {s.reported&&moment.id==='healer-spring-pool'&&<>{!taught(['maa','nazafa'])?needed(['maa','nazafa']):<button data-healer-discover onClick={()=>{call('discover');setNote('The washing place beside the contained spring is remembered.');}}>Remember the spring washing place</button>}</>}
  {s.reported&&moment.id==='courtsamargardener'&&<>{!taught(['nabta','inaya'])?needed(['nabta','inaya']):[['names','nabta','Remember the plant names'],['remembered-visit','inaya','Remember this garden visit']].map(([id,line,label])=><button key={id} disabled={busy} data-healer-personal={id} aria-pressed={s.personal===id} onClick={()=>play(line,()=>call('personal',{id}))}>{label}</button>)}</>}
  {moment.id==='courtanwarhealer'&&<button onClick={()=>setTrial(true)}>Try the Court word trial</button>}
  {IS_DEMO&&<>{skip('prepared','Prepare the revised waiting place with the one towel.')}{skip('help-ready','Let Muna join Ruqayya and Badr reach the prepared place.')}{skip('report','Remember the agreed help and family arrival.')}</>}
  {local&&study(local.words)}{back}</>;
}
