// Controlled native Travel story screen. Parent owns the actual scene, audio and learning interfaces.
import {useEffect,useRef,useState} from 'react';
import ModelledExchange from './ModelledExchange.jsx';
import {coastalTravelConversation,coastalTravelTurn,coastalTravelLine,coastalTravelObjective,coastalTravelMeeting,coastalTravelWorkTarget,coastalTravelReadings,COASTAL_TRAVEL_RETURNS} from '../../data/oasis/coastalTravel.js';
import {coastalTravelCanWrite,writtenCoastalTravelReply} from '../../data/oasis/coastalTravelCommands.js';
import {COASTAL_TRAVEL_CAST} from '../../data/oasis/coastalTravelPlaces.js';
import {COASTAL_TRAVEL_WORDS,COASTAL_TRAVEL_STUDIES} from '../../data/oasis/coastalTravelCurriculum.js';
import {COASTAL_TRAVEL_WORK_STEPS} from '../../data/oasis/coastalTravelWork.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
const names=Object.fromEntries(COASTAL_TRAVEL_CAST.map(([id,name])=>[id,name])),bank={...WORDS,...COASTAL_TRAVEL_WORDS};
const labels={'record-original':'Retain the original route and appointment','choose-first-turn':'Set the first route marker','visit-first-stop':'Confirm arrival at the first stop','post-correction':'Post the correction beside the original plan','choose-revised-turn':'Set the revised route marker','visit-revised-stop':'Confirm arrival at the revised stop'};
const workSkip={'record-original':'original','choose-first-turn':'first-turn','visit-first-stop':'first-stop','post-correction':'correction','choose-revised-turn':'revised-turn','visit-revised-stop':'final-stop'};
export default function CoastalTravelMoment({moment,state,opening,demo=false,audio,command,onStudyWord,onTrial,onSpeech,renderDemoCheck,onClose}){
 const[variant,setVariant]=useState('court-first'),[busy,setBusy]=useState(false),[note,setNote]=useState(''),alive=useRef(false),locked=useRef(false),s=state,c=coastalTravelConversation(s),t=coastalTravelTurn(s),meet=coastalTravelMeeting(s),work=coastalTravelWorkTarget(s),n=s.work.tasks.length,workId=COASTAL_TRAVEL_WORK_STEPS[n],study=COASTAL_TRAVEL_STUDIES[moment.study||moment.map],reading=coastalTravelReadings(s).find(r=>r.object===moment.id&&r.map===moment.map),role=Object.keys(COASTAL_TRAVEL_RETURNS).find(id=>COASTAL_TRAVEL_RETURNS[id]===moment.id);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio?.stop?.();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{if(!audio?.play)throw Error('The exact model voice is not available.');await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const call=(type,extra={})=>command({type,...extra}),exchange=(type,extra={})=>call(type,{...extra,id:c.id,turn:s.turn,revision:s.revision,...(type==='model'?{line:extra.id}:type==='replay'?{line:t.repeat}:{})});
 const taught=ids=>demo||ids.every(id=>opening.words?.[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const needed=ids=>{const id=ids.find(id=>!taught([id]));return id&&<><p>Learn the next word, then return to this account.</p><button disabled={busy||!onStudyWord} data-coastal-travel-next-word={id} onClick={()=>onStudyWord(id)}>Learn {bank[id]?.en||id}</button></>;};
 const skip=id=>demo&&renderDemoCheck?.(id,()=>call('skip',{id,variant:s.variant||variant}),busy);
 return <><h2>{names[moment.id]||'The Travel itinerary'}</h2><p>{coastalTravelObjective(s)}</p>
  {s.phase==='idle'&&moment.id==='coastalTravelNawal'&&<><label>Itinerary <select aria-label="Travel itinerary" value={variant} onChange={e=>setVariant(e.target.value)}><option value="court-first">Court first, then the old home appointment</option><option value="home-first">Home first, then the old court appointment</option></select></label><button disabled={busy} onClick={()=>call('start',{variant})}>Ask about the itinerary</button></>}
  {c?.person===moment.id&&(!taught(c.words)?needed(c.words):<ModelledExchange key={`${c.id}:${s.revision}:${s.turn}`} state={s} spec={t} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={coastalTravelLine} canWrite={coastalTravelCanWrite(opening,s,demo)} writtenReply={text=>writtenCoastalTravelReply(s,text)} onSpeech={id=>onSpeech?.(id)} onNote={setNote} replyAttribute="data-coastal-travel-reply" />)}
  {c?.person===moment.id&&skip(c.id)}
  {meet?.[1]===moment.id&&<button disabled={busy} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
  {work&&moment.id===work.object&&moment.map===work.map&&(!taught(work.words)?needed(work.words):<>
   {['choose-first-turn','choose-revised-turn'].includes(workId)?['left','right','straight'].map(direction=><button key={direction} disabled={busy} data-coastal-travel-turn={direction} onClick={()=>{const valid=direction===work.payload.direction;call('work',{id:workId,revision:s.revision,workRevision:n,direction});setNote(valid?'The marker matches the supported itinerary.':'Compare the named destination with the guide’s route again.');}}>Choose the {direction} route</button>):<button disabled={busy} onClick={()=>call('work',{id:workId,revision:s.revision,workRevision:n,...work.payload})}>{labels[workId]}</button>}
   {skip(workSkip[workId])}</>)}
  {s.phase==='reported'&&reading&&<><p>{reading.hint}</p>{!taught(reading.words)?needed(reading.words):<>{reading.models.map((id,i)=><button key={id} disabled={busy} onClick={()=>play(id,()=>call('reading-model',{id:reading.id,line:id}))}>Hear reading model {i+1}</button>)}{s.readingModels[reading.id]?.length===2&&reading.models.map(id=><button key={id} disabled={busy} data-coastal-travel-reading={id} onClick={()=>{call('reading',{id:reading.id,selected:id});setNote(id===reading.answer?'This reading matches the supported account.':'Compare the remembered event, old plan and corrected account again.');}}><span lang="ar" dir="rtl">{coastalTravelLine(id).ar}</span><br />{coastalTravelLine(id).en}</button>)}</>}{skip('readings')}</>}
  {s.phase==='reported'&&role&&<button disabled={busy} onClick={()=>call('return',{id:role})}>Visit {names[moment.id]} again</button>}
  {s.phase==='reported'&&moment.id==='coastalTravel-comparison-card'&&(!taught(['dalil','kharita','iqtirah'])?needed(['dalil','kharita','iqtirah']):<button disabled={busy} onClick={()=>call('discover')}>Compare the drawn map with the walked route</button>)}
  {s.phase==='reported'&&moment.id==='coastalTravelBashir'&&['ask-again','recount-route'].map(id=><button key={id} disabled={busy||!taught(['istifsar','tasalsul'])} onClick={()=>call('personal',{id})}>Remember my preference to {id==='ask-again'?'ask again':'recount the route'}</button>)}
  {moment.activity==='coastal-travel-rest'&&<button disabled={busy} onClick={()=>call('rest')}>Rest on the supported bench</button>}
  {moment.id==='coastalTravelBashir'&&<button disabled={busy||!onTrial} onClick={onTrial}>Try the Travel Office word trial</button>}
  {moment.activity==='coastal-travel-study'&&study&&<><p>{study.purpose}</p>{study.words.map(id=><button key={id} disabled={busy||!onStudyWord} data-coastal-travel-study-word={id} onClick={()=>onStudyWord(id)}>Learn {bank[id]?.en||id}</button>)}</>}
  <p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the route</button></>;
}
