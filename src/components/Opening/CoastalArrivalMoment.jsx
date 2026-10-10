// Unregistered screen. Parent owns the source/save command, actual audio and teaching callbacks.
import {useEffect,useRef,useState} from 'react';
import ModelledExchange from './ModelledExchange.jsx';
import styles from './OpeningWorld.module.css';
import {coastalArrivalConversation,coastalArrivalTurn,coastalArrivalLine,coastalArrivalObjective,coastalArrivalReadings,COASTAL_ARRIVAL_RETURNS} from '../../data/oasis/coastalArrival.js';
import {coastalArrivalCanWrite,writtenCoastalArrivalReply} from '../../data/oasis/coastalArrivalCommands.js';
import {COASTAL_ARRIVAL_CAST} from '../../data/oasis/coastalArrivalPlaces.js';
import {COASTAL_ARRIVAL_WORDS,COASTAL_ARRIVAL_STUDIES} from '../../data/oasis/coastalArrivalCurriculum.js';
import {WORDS,wordModality} from '../../data/opening/learning.js';
const names=Object.fromEntries(COASTAL_ARRIVAL_CAST.map(([id,name])=>[id,name]));
const bank={...WORDS,...COASTAL_ARRIVAL_WORDS};
export default function CoastalArrivalMoment({moment,state,opening,demo=false,audio,command,onStudyWord,onTrial,onSpeech,renderDemoCheck,onClose}){
 const [variant,setVariant]=useState('warehouse-first'),[busy,setBusy]=useState(false),[note,setNote]=useState('');
 const alive=useRef(false),locked=useRef(false),s=state,c=coastalArrivalConversation(s),t=coastalArrivalTurn(s);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio?.stop?.();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{if(!audio?.play)throw new Error('This model’s voice is not available.');await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const call=(type,extra={})=>command({type,...extra});
 const exchange=(type,extra={})=>call(type,{...extra,id:c.id,turn:s.turn,revision:s.revision,...(type==='model'?{line:extra.id}:type==='replay'?{line:t.repeat}:{})});
 const taught=ids=>demo||ids.every(id=>opening.words?.[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const needed=ids=>{const next=ids.find(id=>!taught([id]));return next&&<><p>Learn the next word, then return to this conversation.</p><button disabled={busy||!onStudyWord} data-coastal-next-word={next} onClick={()=>onStudyWord(next)}>Learn {bank[next]?.en||next}</button></>;};
 const study=COASTAL_ARRIVAL_STUDIES[moment.study||moment.map],r=coastalArrivalReadings(s).find(x=>x.object===moment.id),role=Object.keys(COASTAL_ARRIVAL_RETURNS).find(k=>COASTAL_ARRIVAL_RETURNS[k]===moment.id);
 const nextPerson={'find-sailor':'quayadilsailor','find-keeper':'quaybasmakeeper','find-clerk':'quayfadilclerk','find-recipient':s.current==='court'?'quaysalwatraveller':'quaybasmakeeper','find-mentor':'quayaminmentor','find-coordinator':'quayhudacoordinator'}[s.phase];
 const skip=(id)=>demo&&(renderDemoCheck?renderDemoCheck(id,()=>call('skip',{id,variant:s.variant||variant}),busy):<button disabled={busy} data-coastal-skip={id} onClick={()=>call('skip',{id,variant:s.variant||variant})}>Continue the {id} story in demo</button>);
 return <><h2>{names[moment.id]||'The Arrival Quay account'}</h2><p>{coastalArrivalObjective(s)}</p>
  {c?.person===moment.id&&(!taught(c.words)?needed(c.words):<ModelledExchange key={`${c.id}:${s.revision}:${s.turn}`} state={s} spec={t} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={coastalArrivalLine} writtenReply={text=>writtenCoastalArrivalReply(s,text)} canWrite={coastalArrivalCanWrite(opening,s,demo)} onSpeech={id=>onSpeech?onSpeech(id):setNote('Practise the complete reply aloud, if you like.')} onNote={setNote} replyAttribute="data-coastal-reply" />)}
  {c?.person===moment.id&&skip(c.id)}
  {s.phase==='idle'&&moment.id==='quayhudacoordinator'&&<><label>Arrival account <select aria-label="Arrival account" value={variant} onChange={e=>setVariant(e.target.value)}><option value="warehouse-first">Morning arrival, storehouse first</option><option value="court-first">Evening arrival, travellers’ court first</option></select></label><button disabled={busy} onClick={()=>call('start',{variant})}>Ask about the arrival</button></>}
  {nextPerson===moment.id&&<button disabled={busy} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
  {s.phase==='check-manifest'&&moment.id==='quay-original-manifest-card'&&(!taught(['sunduq','sijill','makhzan','musafir'])?needed(['sunduq','sijill','makhzan','musafir']):<><p>The original record shows two crates for the {s.original==='warehouse'?'storehouse':'travellers’ court'}.</p><button disabled={busy} onClick={()=>call('check-manifest',{count:2,destination:s.original})}>Check the two crates and original destination</button>{skip('manifest-check')}</>)}
  {['first-work','second-work'].includes(s.phase)&&['quay-cargo-rack','quay-crate-one','quay-crate-two'].includes(moment.id)&&!s.work.held&&(!taught(['sunduq','shihna','ahmil'])?needed(['sunduq','shihna','ahmil']):<button disabled={busy} onClick={()=>call('take-crate',{id:s.phase==='first-work'?'one':'two'})}>Collect the {s.phase==='first-work'?'first':'second'} labelled crate</button>)}
  {s.work.held&&['quay-warehouse-delivery','quay-court-delivery'].includes(moment.id)&&(!taught(['sunduq','taslim','makhzan','musafir'])?needed(['sunduq','taslim','makhzan','musafir']):<button disabled={busy} onClick={()=>call('deliver-crate',{id:s.work.held,destination:moment.id==='quay-warehouse-delivery'?'warehouse':'court'})}>Place the carried crate on this delivery bench</button>)}
  {['first-work','second-work'].includes(s.phase)&&skip(s.phase==='first-work'?'first-delivery':'second-delivery')}
  {s.phase==='reported'&&r&&<><p>{r.hint}</p>{!taught(r.words)?needed(r.words):<>{r.models.map((id,i)=><button key={id} disabled={busy} onClick={()=>play(id,()=>call('reading-model',{id:r.id,line:id}))}>Hear reading model {i+1}</button>)}{s.readingModels[r.id]?.length===2&&r.models.map(id=><button key={id} disabled={busy} data-coastal-reading={id} onClick={()=>{call('reading',{id:r.id,selected:id});setNote(id===r.answer?'This reading matches the supported account.':'Compare both models with the actual account again.');}}><span lang="ar" dir="rtl">{coastalArrivalLine(id).ar}</span><br />{coastalArrivalLine(id).en}</button>)}</>}<p>{s.readings.length} of 4 accounts remembered.</p>{skip('reading')}</>}
  {s.phase==='reported'&&role&&<button disabled={busy} onClick={()=>call('return',{id:role})}>Visit {names[moment.id]} again</button>}
  {s.phase==='reported'&&moment.id==='quay-lookout-coast-card'&&(!taught(['sahil','jazira'])?needed(['sahil','jazira']):<button disabled={busy} onClick={()=>call('discover')}>Remember the coast and island comparison</button>)}
  {s.phase==='reported'&&moment.id==='quayaminmentor'&&['listen','recount'].map(id=><button key={id} disabled={busy||!taught(['rihla','sijill'])} onClick={()=>call('personal',{id})}>Remember my preference to {id}</button>)}
  {moment.activity==='coastal-arrival-rest'&&<button disabled={busy} onClick={()=>call('rest')}>Rest on the supported bench</button>}
  {moment.id==='quayaminmentor'&&<button disabled={busy||!onTrial} onClick={onTrial}>Try the Arrival Quay word trial</button>}
  {moment.activity==='coastal-arrival-study'&&study&&<><p>{study.purpose}</p>{study.words.map(id=><button key={id} data-coastal-study-word={id} disabled={busy||!onStudyWord} onClick={()=>onStudyWord(id)}>Learn {bank[id]?.en||id}</button>)}</>}
  <p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the quay</button></>;
}
