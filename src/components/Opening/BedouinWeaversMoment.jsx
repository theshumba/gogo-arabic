import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
import {BEDOUIN_WEAVERS_STUDY,BEDOUIN_WEAVERS_DISTRICT} from '../../data/oasis/bedouinWeaversCurriculum.js';
import {BEDOUIN_WEAVERS_CAST} from '../../data/oasis/bedouinWeaversPlaces.js';
import {freshBedouinWeavers,bedouinWeaversConversation,bedouinWeaversTurn,bedouinWeaversLine,writtenBedouinWeaversReply,bedouinWeaversObjective,bedouinWeaversRequest,bedouinWeaversReadings,WEAVERS_RETURNS} from '../../data/oasis/bedouinWeavers.js';
import {bedouinWeaversCanWrite} from '../../data/oasis/bedouinWeaversCommands.js';
import {bedouinWeaversCommand} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';
const names=Object.fromEntries(BEDOUIN_WEAVERS_CAST.map(([id,name])=>[id,name]));
export default function BedouinWeaversMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),opening=useSelector(s=>s.opening),s=useSelector(s=>s.oasisJourney.campWeavers||freshBedouinWeavers());
 const facts=useSelector(s=>IS_DEMO?s.demo.opening.facts:s.opening.facts);
 const [word,setWord]=useState(null),[speech,setSpeech]=useState(null),[trial,setTrial]=useState(Boolean(moment.trial)),[note,setNote]=useState(''),[busy,setBusy]=useState(false);
 const alive=useRef(true),locked=useRef(false),c=bedouinWeaversConversation(s),spec=bedouinWeaversTurn(s);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const call=(type,extra={})=>dispatch(bedouinWeaversCommand({type,...extra}));
 // The closure retains this request revision and turn while its audio plays.
 const exchange=(type,extra={})=>call(type,{...extra,id:c.id,turn:s.turn,revision:s.revision,...(type==='model'?{line:extra.id}:type==='replay'?{line:spec.repeat}:{})});
 const taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const needed=ids=>{const next=ids.find(id=>!taught([id]));return next&&<><p>Learn the next word, then return to this conversation.</p><button data-weavers-next-word={next} disabled={busy} onClick={()=>setWord(next)}>Learn {WORDS[next].en}</button></>;};
 const skip=(id,answer)=><div data-weavers-check={id}><DemoCheckActions checkId={`campWeavers:${id}`} answer={answer} onContinue={()=>call('skip',{id})} onSkip={()=>call('skip',{id})} /></div>;
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the cloth route</button></>;
 const local=BEDOUIN_WEAVERS_STUDY[moment.study||moment.map],role=Object.keys(WEAVERS_RETURNS).find(id=>WEAVERS_RETURNS[id]===moment.id);
 const objective=<p>{bedouinWeaversObjective(moment.map,s,facts)}</p>;
 const request=s.variant&&<p data-weavers-request>{bedouinWeaversRequest(s).brief}</p>;
 const change=s.variant&&s.work.phase==='idle'&&moment.id==='munimcoordinator'&&<button data-weavers-change disabled={busy} onClick={()=>call('change-order',{variant:s.variant==='stripes'?'checks':'stripes',revision:s.revision})}>Ask for the other cloth request</button>;
 if(word)return <NativeWord key={word} id={word} scope="campWeavers" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise this complete reply aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{bedouinWeaversLine(speech,WORDS).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(trial)return <DistrictTrial district="campWeavers" audio={audio} onClose={()=>setTrial(false)} />;
 if(c&&c.person===moment.id)return <><h2>A conversation with {names[moment.id]}</h2>{request}{objective}{!taught(BEDOUIN_WEAVERS_DISTRICT.words)?needed(BEDOUIN_WEAVERS_DISTRICT.words):<ModelledExchange key={`${c.id}:${s.revision}:${s.turn}`} state={s} spec={spec} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={id=>bedouinWeaversLine(id,WORDS)} writtenReply={text=>writtenBedouinWeaversReply(s,text,WORDS)} canWrite={bedouinWeaversCanWrite(opening,s,IS_DEMO)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-weavers-reply" />}{change}{skip(c.id,'Continue this cloth description and agreement for the demo.')}{back}</>;
 const r=bedouinWeaversReadings(s).find(r=>r.object===moment.id);
 if(s.reported&&r)return <><h2>The {r.id} samples</h2>{request}<p>{r.hint}</p>{!taught(r.words)?needed(r.words):<><div className={styles.choices}>{r.models.map((line,i)=><button key={line} disabled={busy} onClick={()=>play(line,()=>call('reading-model',{id:r.id,line}))}>Hear complete model {i+1}</button>)}</div>{s.readingModels[r.id]?.length===2&&r.models.map(line=><button key={line} disabled={busy} data-weavers-reading={line} onClick={()=>{call('reading',{id:r.id,selected:line});setNote(line===r.answer?'This complete example matches the agreed cloth.':'Hear both complete examples and compare them again.');}}><span lang="ar" dir="rtl">{bedouinWeaversLine(line,WORDS).ar}</span><br />{bedouinWeaversLine(line,WORDS).en}</button>)}<p>{s.readings.length} of 5 familiar comparisons remembered.</p></>}{skip('reading','Remember the five supported cloth comparisons.')}{study(r.words)}{back}</>;
 if(moment.activity==='camp-weavers-study')return <><h2>The cloth words</h2><p>{local.why}</p>{objective}{study(local.words)}{back}</>;
 if(moment.activity==='camp-weavers-rest')return <><h2>A shaded place to rest</h2><button onClick={()=>{call('rest');setNote('Your rest beside the cloth route is remembered.');}}>Rest on the supported bench</button>{objective}{back}</>;
 const expected={'find-pattern':'rabiapatternkeeper','find-thread':'jalalthreadkeeper','find-dyer':'sundusdyer','find-weaver':'haniyaweaver',working:s.work.phase==='return-report'?'munimcoordinator':null}[s.phase];
 return <><h2>{names[moment.id]||'The cloth request'}</h2>{request}{objective}
  {s.phase==='idle'&&moment.id==='munimcoordinator'&&<button data-weavers-start onClick={()=>call('start',{variant:Math.random()<.5?'stripes':'checks'})}>Ask which cloth is needed</button>}
  {expected===moment.id&&<button data-weavers-meet={moment.id} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
  {s.phase==='work-ready'&&moment.id==='haniyaweaver'&&<button data-weavers-production onClick={()=>call('start-production')}>Ask Haniya to make the agreed cloth</button>}
  {s.phase==='working'&&s.work.phase==='await-inspection'&&moment.id==='weavers-drying-frame'&&<button data-weavers-inspect onClick={()=>call('inspect-cloth')}>Inspect the dry cloth</button>}
  {s.phase==='working'&&<p>Close this view to let Haniya continue. Keep the doorways and her working squares clear.</p>}
  {s.reported&&role&&<button data-weavers-return={role} onClick={()=>{call('return',{id:role});setNote('Your help with the agreed cloth is remembered.');}}>Visit {names[moment.id]} again</button>}
  {moment.id==='weavers-memory-record'&&s.reported&&<button onClick={()=>{call('discover');setNote('The finished cloth request is remembered.');}}>Remember the finished request</button>}
  {moment.id==='humaydhost'&&<><p>Keep a familiar reply for your return.</p>{!taught(['naaim','khashin','qumash'])?needed(['naaim','khashin','qumash']):[['smooth','cwSmooth','smooth cloth'],['rough','cwRough','rough cloth']].map(([id,line,title])=><button key={id} disabled={busy} aria-pressed={s.personal===id} onClick={()=>play(line,()=>call('personal',{id}))}>Hear and choose {title}</button>)}</>}
  {moment.id==='munimcoordinator'&&<><button onClick={()=>setTrial(true)}>Try the Weavers word trial</button>{skip('order','Remember the described cloth request.')}{skip('work','Place the finished cloth on its court display.')}{skip('report','Remember the finished request’s report.')}</>}
  {moment.id==='haniyaweaver'&&skip('work','Place the finished cloth on its court display.')}
  {change}{local&&study(local.words)}{back}</>;
}
