import {useEffect,useRef,useState} from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {IS_DEMO} from '../../services/playMode.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
import {MOUNTAIN_SHELTER_STUDIES} from '../../data/oasis/mountainShelterCurriculum.js';
import {MOUNTAIN_SHELTER_CAST} from '../../data/oasis/mountainShelterPlaces.js';
import {freshMountainShelter,mountainShelterConversation,mountainShelterTurn,mountainShelterObjective,mountainShelterReadings,mountainShelterInspections,SHELTER_RETURNS,MOUNTAIN_SHELTER_LINES} from '../../data/oasis/mountainShelter.js';
import {mountainShelterCanWrite,writtenMountainShelterReply} from '../../data/oasis/mountainShelterCommands.js';
import {mountainShelterReadiness} from '../../data/oasis/mountainShelterReadiness.js';
import {mountainShelterCommand,startMountainShelterTrial} from '../../store/slices/oasisJourneySlice.js';
import NativeWord from './NativeWord.jsx';
import DistrictTrial from './DistrictTrial.jsx';
import ModelledExchange from './ModelledExchange.jsx';
import OpeningSpeech from './OpeningSpeech.jsx';
import DemoCheckActions from '../Demo/DemoCheckActions.jsx';
import styles from './OpeningWorld.module.css';
const names=Object.fromEntries(MOUNTAIN_SHELTER_CAST.map(([id,name])=>[id,name]));
export default function MountainShelterMoment({moment,audio,onClose}){
 const dispatch=useDispatch(),normalOpening=useSelector(s=>s.opening),journey=useSelector(s=>s.oasisJourney),demo=useSelector(s=>s.demo),minute=useSelector(s=>s.time.totalGameMinutes),s=journey.mountainShelter||freshMountainShelter(),opening=IS_DEMO?{...normalOpening,...demo.opening,profile:demo.profile}:normalOpening;
 const [order,setOrder]=useState('cloth-first'),[word,setWord]=useState(null),[speech,setSpeech]=useState(null),[trial,setTrial]=useState(Boolean(moment.trial));
 const [note,setNote]=useState(''),[busy,setBusy]=useState(false),alive=useRef(true),locked=useRef(false),c=mountainShelterConversation(s),spec=mountainShelterTurn(s);
 // The two different requests are saved independently of each visitor’s waiting place.
 const variant=s.variant||(Math.floor((minute||0)/60)%2?'rana-quiet':'sami-quiet');
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio.stop();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const call=(type,extra={})=>dispatch(mountainShelterCommand({type,...extra}));
 const exchange=(type,extra={})=>call(type,{...extra,id:c.id,turn:s.turn,revision:s.revision,...(type==='model'?{line:extra.id}:type==='replay'?{line:spec.repeat}:{})});
 const taught=ids=>IS_DEMO||ids.every(id=>opening.words[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const study=ids=><div className={styles.choices}>{[...new Set(ids)].map(id=><button key={id} disabled={busy} onClick={()=>setWord(id)}>Learn {WORDS[id].en}</button>)}</div>;
 const needed=ids=>{const next=ids.find(id=>!taught([id]));return next&&<><p>Learn the next word, then return to this conversation.</p><button data-shelter-next-word={next} disabled={busy} onClick={()=>setWord(next)}>Learn {WORDS[next].en}</button></>;};
 const skip=(id,answer)=><div data-shelter-check={id}><DemoCheckActions key={id} checkId={`mountainShelter:${id}`} answer={answer} onContinue={()=>call('skip',{id,variant,order:s.order||order})} onSkip={()=>call('skip',{id,variant,order:s.order||order})} /></div>;
 const back=<><p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the Shelter story</button></>;
 const local=MOUNTAIN_SHELTER_STUDIES[moment.study||moment.map],role=Object.keys(SHELTER_RETURNS).find(id=>SHELTER_RETURNS[id]===moment.id),objective=<p>{mountainShelterObjective(s)}</p>;
 if(word)return <NativeWord key={word} id={word} scope="mountainShelter" map={moment.map} audio={audio} onClose={()=>setWord(null)} />;
 if(speech)return <><h2>Practise this complete reply aloud, if you like</h2><p className={styles.arabic} lang="ar" dir="rtl">{(MOUNTAIN_SHELTER_LINES[speech]||WORDS[speech]).ar}</p><OpeningSpeech id={speech} audio={audio} onDone={()=>setSpeech(null)} /></>;
 if(trial)return <DistrictTrial district="mountainShelter" eligible={mountainShelterReadiness({opening:normalOpening,oasisJourney:journey}).ready} startTrialAction={startMountainShelterTrial} audio={audio} onClose={()=>setTrial(false)} />;
 if(c&&c.person===moment.id)return <><h2>A conversation with {names[moment.id]}</h2>{objective}
  {!taught(c.words)?needed(c.words):<ModelledExchange key={`${c.id}:${s.revision}:${s.turn}`} state={s} spec={spec} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={id=>(MOUNTAIN_SHELTER_LINES[id]||WORDS[id])} writtenReply={text=>writtenMountainShelterReply(s,text)} canWrite={mountainShelterCanWrite(opening,s,IS_DEMO)} onSpeech={setSpeech} onNote={setNote} replyAttribute="data-shelter-reply" />}
  {skip(c.id,'Keep both requests, inspect both places and retain the older assignment beside the correction.')}{back}</>;
 const inspection=mountainShelterInspections().find(r=>r.object===moment.id);
 if(inspection&&s.phase==='inspect-'+inspection.id)return <><h2>Inspect the {inspection.id==='quiet'?'quiet rest bay':'dry stopping bay'}</h2><p>{inspection.hint}</p>
  {!taught(inspection.words)?needed(inspection.words):<><div className={styles.choices}>{inspection.models.map((line,i)=><button key={line} disabled={busy} onClick={()=>play(line,()=>call('inspection-model',{id:inspection.id,line}))}>Hear complete inspection model {i+1}</button>)}</div>
  {s.inspectionModels[inspection.id]?.length===2&&inspection.models.map(line=><button key={line} disabled={busy} data-shelter-inspection={line} onClick={()=>{call('inspection',{id:inspection.id,selected:line});setNote(line===inspection.answer?'This place has its own completed inspection.':'Compare this finished place with both complete models again.');}}><span lang="ar" dir="rtl">{MOUNTAIN_SHELTER_LINES[line].ar}</span><br />{MOUNTAIN_SHELTER_LINES[line].en}</button>)}</>}{skip('inspect-'+inspection.id,'Inspect this actual bay separately, retaining the other place’s own check.')}{back}</>;
 const r=mountainShelterReadings(s).find(r=>r.object===moment.id);
 if(s.reported&&r)return <><h2>The remembered {r.id} example</h2><p>{r.hint}</p>
  {!taught(r.words)?needed(r.words):<><div className={styles.choices}>{r.models.map((line,i)=><button key={line} disabled={busy} onClick={()=>play(line,()=>call('reading-model',{id:r.id,line}))}>Hear complete model {i+1}</button>)}</div>
   {s.readingModels[r.id]?.length===2&&r.models.map(line=><button key={line} disabled={busy} data-shelter-reading={line} onClick={()=>{call('reading',{id:r.id,selected:line});setNote(line===r.answer?'This example matches the stated request, retained assignment, remaining stock or promise.':'Hear both examples and compare them with this place again.');}}><span lang="ar" dir="rtl">{(MOUNTAIN_SHELTER_LINES[line]||WORDS[line]).ar}</span><br />{(MOUNTAIN_SHELTER_LINES[line]||WORDS[line]).en}</button>)}<p>{s.readings.length} of 4 supported readings remembered.</p></>}{r.id==='older-assignment'&&taught(['haja','shart'])&&<button data-shelter-discover onClick={()=>call('discover')}>Remember the older assignment</button>}{skip('reading','Remember both requests, remaining stock, older assignment and tomorrow’s promise.')}{study(r.words)}{back}</>;
 if(moment.activity==='shelter-study')return <><h2>The Shelter words</h2><p>{local.purpose}</p>{objective}{study(local.words)}{back}</>;
 if(moment.activity==='shelter-rest')return <><h2>A place to rest</h2>{s.phase==='idle'?objective:<button data-shelter-rest onClick={()=>{call('rest');setNote('Your rest beside the workshop is remembered.');}}>Rest on the supported bench</button>}{back}</>;
 const next=s.phase.startsWith('find-')?mountainShelterConversation({...s,phase:s.phase.slice(5)+'-talk'}):null;
 return <><h2>{names[moment.id]||'The shelter work'}</h2>{objective}
  {s.phase==='idle'&&moment.id==='shelterbasimcoordinator'&&<><label>Work order <select aria-label="Work order" value={order} onChange={e=>setOrder(e.target.value)}><option value="cloth-first">Speak to the clothmaker first</option><option value="carpentry-first">Speak to the carpenter first</option></select></label><button data-shelter-start onClick={()=>call('start',{variant,order})}>Ask about the two requests</button></>}
  {next?.person===moment.id&&<button data-shelter-meet={moment.id} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
  {s.phase==='working'&&<p>Close this view to let Rahat and Imad finish and install the curtain, cover, bench and shelf. Each visitor’s conditions and each bay’s own inspection follow the work.</p>}
  {s.reported&&role&&<button data-shelter-return={role} onClick={()=>{call('return',{id:role});setNote('Both inspected places, remaining materials and tomorrow’s promise are remembered.');}}>Visit {names[moment.id]} again</button>}
  {s.reported&&['sheltersamirestvisitor','shelterranastopvisitor'].includes(moment.id)&&<>{!taught(['raha','waad'])?needed(['raha','waad']):<button disabled={busy} data-shelter-personal={moment.id==='sheltersamirestvisitor'?'work-memory':'quiet-memory'} aria-pressed={s.personal===(moment.id==='sheltersamirestvisitor'?'work-memory':'quiet-memory')} onClick={()=>play(moment.id==='sheltersamirestvisitor'?'waad':'raha',()=>call('personal',{id:moment.id==='sheltersamirestvisitor'?'work-memory':'quiet-memory'}))}>{moment.id==='sheltersamirestvisitor'?'Remember the shared work and promise':'Remember the quiet rest and return'}</button>}</>}
  {moment.id==='shelterbasimcoordinator'&&<button onClick={()=>setTrial(true)}>Try the Shelter word trial</button>}
  {IS_DEMO&&<>{skip('work-ready','Finish and install both jobs from the allocated finite materials.')}{skip('report','Remember both inspected places, retained assignment and future promise.')}</>}
  {local&&study(local.words)}{back}</>;
}
