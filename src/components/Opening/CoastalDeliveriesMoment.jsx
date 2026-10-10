// Controlled native Deliveries story screen. Parent owns the actual scene, audio and learning interfaces.
import {useEffect,useRef,useState} from 'react';
import ModelledExchange from './ModelledExchange.jsx';
import {coastalDeliveriesConversation,coastalDeliveriesTurn,coastalDeliveriesLine,coastalDeliveriesObjective,coastalDeliveriesMeeting,coastalDeliveriesWorkTarget,coastalDeliveriesReadings,COASTAL_DELIVERIES_RETURNS} from '../../data/oasis/coastalDeliveries.js';
import {coastalDeliveriesCanWrite,writtenCoastalDeliveriesReply} from '../../data/oasis/coastalDeliveriesCommands.js';
import {COASTAL_DELIVERIES_CAST,coastalDeliveriesReturnContext} from '../../data/oasis/coastalDeliveriesPlaces.js';
import {COASTAL_DELIVERIES_WORDS,COASTAL_DELIVERIES_STUDIES,COASTAL_DELIVERIES_EARLIER_WORDS} from '../../data/oasis/coastalDeliveriesCurriculum.js';
import {COASTAL_DELIVERIES_WORK_STEPS} from '../../data/oasis/coastalDeliveriesWork.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
const names=Object.fromEntries(COASTAL_DELIVERIES_CAST.map(([id,name])=>[id,name])),bank={...COASTAL_DELIVERIES_EARLIER_WORDS,...COASTAL_DELIVERIES_WORDS};
const labels={'prepare-packet':'Prepare the one document packet','take-packet':'Take the supported packet','rest-at-relay':'Place the packet on the relay bench','repair-and-correct':'Replace the failed material and correct the destination','take-corrected-packet':'Take the corrected packet','deliver-corrected-packet':'Deliver the packet to this supported table'};
const workSkip={'prepare-packet':'prepare','take-packet':'pickup','rest-at-relay':'relay','repair-and-correct':'repair','take-corrected-packet':'pickup-corrected','deliver-corrected-packet':'deliver'};
export default function CoastalDeliveriesMoment({moment,state,opening,demo=false,audio,command,onStudyWord,onTrial,onSpeech,renderDemoCheck,onClose}){
 const[variant,setVariant]=useState('cord-relay'),[busy,setBusy]=useState(false),[note,setNote]=useState(''),alive=useRef(false),locked=useRef(false),s=state,c=coastalDeliveriesConversation(s),t=coastalDeliveriesTurn(s),meet=coastalDeliveriesMeeting(s),work=coastalDeliveriesWorkTarget(s),n=s.work.tasks.length,workId=COASTAL_DELIVERIES_WORK_STEPS[n],study=COASTAL_DELIVERIES_STUDIES[moment.study||moment.map],reading=coastalDeliveriesReadings(s).find(r=>r.object===moment.id&&r.map===moment.map),role=Object.keys(COASTAL_DELIVERIES_RETURNS).find(id=>COASTAL_DELIVERIES_RETURNS[id]===moment.id);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio?.stop?.();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{if(!audio?.play)throw Error('The exact model voice is not available.');await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const call=(type,extra={})=>command({type,...extra}),exchange=(type,extra={})=>call(type,{...extra,id:c.id,turn:s.turn,revision:s.revision,...(type==='model'?{line:extra.id}:type==='replay'?{line:t.repeat}:{})});
 const taught=ids=>demo||ids.every(id=>opening.words?.[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const needed=ids=>{const id=ids.find(id=>!taught([id]));return id&&<><p>Learn the next word, then return to this account.</p><button disabled={busy||!onStudyWord} data-coastal-deliveries-next-word={id} onClick={()=>onStudyWord(id)}>Learn {bank[id]?.en||id}</button></>;};
 const skip=id=>demo&&renderDemoCheck?.(id,()=>call('skip',{id,variant:s.variant||variant}),busy);
 return <><h2>{names[moment.id]||'The Deliveries route'}</h2><p>{coastalDeliveriesObjective(s)}</p>
  {s.phase==='idle'&&moment.id==='coastalDeliveriesAlya'&&<><label>Itinerary <select aria-label="Deliveries itinerary" value={variant} onChange={e=>setVariant(e.target.value)}><option value="cord-relay">A binding slips, then the packet goes home</option><option value="wrapper-relay">A wrapper gets wet, then the packet goes to the quay</option></select></label><button disabled={busy} onClick={()=>call('start',{variant})}>Ask about the delivery</button></>}
  {c?.person===moment.id&&(!taught(c.words)?needed(c.words):<ModelledExchange key={`${c.id}:${s.revision}:${s.turn}`} state={s} spec={t} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={coastalDeliveriesLine} canWrite={coastalDeliveriesCanWrite(opening,s,demo)} writtenReply={text=>writtenCoastalDeliveriesReply(s,text)} onSpeech={id=>onSpeech?.(id)} onNote={setNote} replyAttribute="data-coastal-deliveries-reply" />)}
  {c?.person===moment.id&&skip(c.id)}
  {meet?.[1]===moment.id&&<button disabled={busy} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
  {work&&moment.id===work.object&&moment.map===work.map&&(!taught(work.words)?needed(work.words):<>
   <button disabled={busy} onClick={()=>call('work',{id:workId,revision:s.revision,workRevision:n,...work.payload})}>{labels[workId]}</button>
   {skip(workSkip[workId])}</>)}
  {s.phase==='reported'&&reading&&<><p>{reading.hint}</p>{!taught(reading.words)?needed(reading.words):<>{reading.models.map((id,i)=><button key={id} disabled={busy} onClick={()=>play(id,()=>call('reading-model',{id:reading.id,line:id}))}>Hear reading model {i+1}</button>)}{s.readingModels[reading.id]?.length===2&&reading.models.map(id=><button key={id} disabled={busy} data-coastal-deliveries-reading={id} onClick={()=>{call('reading',{id:reading.id,selected:id});setNote(id===reading.answer?'This reading matches the supported account.':'Compare the original dispatch, inspected material and corrected outcome again.');}}><span lang="ar" dir="rtl">{coastalDeliveriesLine(id).ar}</span><br />{coastalDeliveriesLine(id).en}</button>)}</>}{skip('readings')}</>}
  {s.phase==='reported'&&role&&(()=>{const r=coastalDeliveriesReturnContext(role,s.variant);return <><p>{r.hint}</p>{!taught(r.words)?needed(r.words):<button disabled={busy} onClick={()=>play(r.line,()=>call('return',{id:role,line:r.line}))}>Hear {names[moment.id]} on this return</button>}</>;})()}
  {s.phase==='reported'&&moment.id==='coastalDeliveries-comparison-card'&&(!taught(['khutta','taghyir','wijha'])?needed(['khutta','taghyir','wijha']):<button disabled={busy} onClick={()=>call('discover')}>Compare the drawn map with the walked route</button>)}
  {s.phase==='reported'&&moment.id==='coastalDeliveriesHani'&&['ask-again','recount-route'].map(id=><button key={id} disabled={busy||!taught(['muhtawa','iada'])} onClick={()=>call('personal',{id})}>Remember my preference to {id==='ask-again'?'ask again':'recount the route'}</button>)}
  {moment.activity==='coastal-deliveries-rest'&&<button disabled={busy} onClick={()=>call('rest')}>Rest on the supported bench</button>}
  {moment.id==='coastalDeliveriesHani'&&<button disabled={busy||!onTrial} onClick={onTrial}>Try the Deliveries Office word trial</button>}
  {moment.activity==='coastal-deliveries-study'&&study&&<><p>{study.purpose}</p>{study.words.map(id=><button key={id} disabled={busy||!onStudyWord} data-coastal-deliveries-study-word={id} onClick={()=>onStudyWord(id)}>Learn {bank[id]?.en||id}</button>)}</>}
  <p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the route</button></>;
}
