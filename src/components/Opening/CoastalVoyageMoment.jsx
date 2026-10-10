// Controlled native Voyage story screen. Parent owns the actual scene, audio and learning interfaces.
import {useEffect,useRef,useState} from 'react';
import ModelledExchange from './ModelledExchange.jsx';
import {coastalVoyageConversation,coastalVoyageTurn,coastalVoyageLine,coastalVoyageObjective,coastalVoyageMeeting,coastalVoyageWorkTarget,coastalVoyageReadings,COASTAL_VOYAGE_RETURNS} from '../../data/oasis/coastalVoyage.js';
import {coastalVoyageCanWrite,writtenCoastalVoyageReply} from '../../data/oasis/coastalVoyageCommands.js';
import {COASTAL_VOYAGE_CAST,coastalVoyageReturnContext} from '../../data/oasis/coastalVoyagePlaces.js';
import {COASTAL_VOYAGE_WORDS,COASTAL_VOYAGE_STUDIES,COASTAL_VOYAGE_EARLIER_WORDS} from '../../data/oasis/coastalVoyageCurriculum.js';
import {COASTAL_VOYAGE_WORK_STEPS} from '../../data/oasis/coastalVoyageWork.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
const names=Object.fromEntries(COASTAL_VOYAGE_CAST.map(([id,name])=>[id,name])),bank={...COASTAL_VOYAGE_EARLIER_WORDS,...COASTAL_VOYAGE_WORDS};
const labels={'set-earlier-board':'Retain the earlier plan on this support','take-journey-strip':'Take the one itinerary strip','check-first-stop':'Stamp this actually visited first stop','check-second-stop':'Stamp this actually visited second stop','mount-journey-account':'Mount the observed account beside its earlier plan','confirm-road-arrival':'Confirm actual arrival on the palace road'};
const workSkip={'set-earlier-board':'prepare','take-journey-strip':'pickup','check-first-stop':'relay','check-second-stop':'repair','mount-journey-account':'pickup-corrected','confirm-road-arrival':'deliver'};
export default function CoastalVoyageMoment({moment,state,opening,demo=false,audio,command,onStudyWord,onTrial,onSpeech,renderDemoCheck,onClose}){
 const[variant,setVariant]=useState('office-first'),[busy,setBusy]=useState(false),[note,setNote]=useState(''),alive=useRef(false),locked=useRef(false),s=state,c=coastalVoyageConversation(s),t=coastalVoyageTurn(s),meet=coastalVoyageMeeting(s),work=coastalVoyageWorkTarget(s),n=s.work.tasks.length,workId=COASTAL_VOYAGE_WORK_STEPS[n],study=COASTAL_VOYAGE_STUDIES[moment.study||moment.map],reading=coastalVoyageReadings(s).find(r=>r.object===moment.id&&r.map===moment.map),role=Object.keys(COASTAL_VOYAGE_RETURNS).find(id=>COASTAL_VOYAGE_RETURNS[id]===moment.id);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio?.stop?.();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{if(!audio?.play)throw Error('The exact model voice is not available.');await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const call=(type,extra={})=>command({type,...extra}),exchange=(type,extra={})=>call(type,{...extra,id:c.id,turn:s.turn,revision:s.revision,...(type==='model'?{line:extra.id}:type==='replay'?{line:t.repeat}:{})});
 const taught=ids=>demo||ids.every(id=>opening.words?.[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const needed=ids=>{const id=ids.find(id=>!taught([id]));return id&&<><p>Learn the next word, then return to this account.</p><button disabled={busy||!onStudyWord} data-coastal-voyage-next-word={id} onClick={()=>onStudyWord(id)}>Learn {bank[id]?.en||id}</button></>;};
 const skip=id=>demo&&renderDemoCheck?.(id,()=>call('skip',{id,variant:s.variant||variant}),busy);
 return <><h2>{names[moment.id]||'The Voyage route'}</h2><p>{coastalVoyageObjective(s)}</p>
  {s.phase==='idle'&&moment.id==='coastalVoyageZaki'&&<><label>Itinerary <select aria-label="Voyage itinerary" value={variant} onChange={e=>setVariant(e.target.value)}><option value="office-first">Office first, then the captain’s cabin</option><option value="cabin-first">Captain’s cabin first, then the office</option></select></label><button disabled={busy} onClick={()=>call('start',{variant})}>Ask about the observed journey</button></>}
  {c?.person===moment.id&&(!taught(c.words)?needed(c.words):<ModelledExchange key={`${c.id}:${s.revision}:${s.turn}`} state={s} spec={t} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={coastalVoyageLine} canWrite={coastalVoyageCanWrite(opening,s,demo)} writtenReply={text=>writtenCoastalVoyageReply(s,text)} onSpeech={id=>onSpeech?.(id)} onNote={setNote} replyAttribute="data-coastal-voyage-reply" />)}
  {c?.person===moment.id&&skip(c.id)}
  {meet?.[1]===moment.id&&<button disabled={busy} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
  {work&&moment.id===work.object&&moment.map===work.map&&(!taught(work.words)?needed(work.words):<>
   <button disabled={busy} onClick={()=>call('work',{id:workId,revision:s.revision,workRevision:n,...work.payload})}>{labels[workId]}</button>
   {skip(workSkip[workId])}</>)}
  {s.phase==='remembered'&&reading&&<><p>{reading.hint}</p>{!taught(reading.words)?needed(reading.words):<>{reading.models.map((id,i)=><button key={id} disabled={busy} onClick={()=>play(id,()=>call('reading-model',{id:reading.id,line:id}))}>Hear reading model {i+1}</button>)}{s.readingModels[reading.id]?.length===2&&reading.models.map(id=><button key={id} disabled={busy} data-coastal-voyage-reading={id} onClick={()=>{call('reading',{id:reading.id,selected:id});setNote(id===reading.answer?'This reading matches the supported account.':'Compare the earlier plan, observed stop order and next arrangement.');}}><span lang="ar" dir="rtl">{coastalVoyageLine(id).ar}</span><br />{coastalVoyageLine(id).en}</button>)}</>}{skip('readings')}</>}
  {s.phase==='remembered'&&role&&(()=>{const r=coastalVoyageReturnContext(role,s.variant);return <><p>{r.hint}</p>{!taught(r.words)?needed(r.words):<button disabled={busy} onClick={()=>play(r.line,()=>call('return',{id:role,line:r.line}))}>Hear {names[moment.id]} on this return</button>}</>;})()}
  {s.phase==='remembered'&&moment.id==='coastalVoyage-comparison-card'&&(!taught(['khutta','taghyir','wijha'])?needed(['khutta','taghyir','wijha']):<button disabled={busy} onClick={()=>call('discover')}>Compare the earlier plan with the observed stops</button>)}
  {s.phase==='remembered'&&moment.id==='coastalVoyageSafiya'&&['ask-again','recount-route'].map(id=><button key={id} disabled={busy||!taught(['mada','safar'])} onClick={()=>call('personal',{id})}>Remember my preference to {id==='ask-again'?'ask again':'recount the route'}</button>)}
  {moment.activity==='coastal-voyage-rest'&&<button disabled={busy} onClick={()=>call('rest')}>Rest on the supported bench</button>}
  {moment.id==='coastalVoyageSafiya'&&<button disabled={busy||!onTrial} onClick={onTrial}>Try the Voyage word trial</button>}
  {moment.activity==='coastal-voyage-study'&&study&&<><p>{study.purpose}</p>{study.words.map(id=><button key={id} disabled={busy||!onStudyWord} data-coastal-voyage-study-word={id} onClick={()=>onStudyWord(id)}>Learn {bank[id]?.en||id}</button>)}</>}
  <p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the route</button></>;
}
