// Unregistered native moment. Parent supplies actual voice, teaching, trial and atomic command callbacks.
import {useEffect,useRef,useState} from 'react';
import ModelledExchange from './ModelledExchange.jsx';
import {coastalBoatyardConversation,coastalBoatyardTurn,coastalBoatyardLine,coastalBoatyardObjective,coastalBoatyardReadings,COASTAL_BOATYARD_RETURNS} from '../../data/oasis/coastalBoatyard.js';
import {coastalBoatyardCanWrite,writtenCoastalBoatyardReply} from '../../data/oasis/coastalBoatyardCommands.js';
import {COASTAL_BOATYARD_CAST,COASTAL_BOATYARD_WORK_TARGETS} from '../../data/oasis/coastalBoatyardPlaces.js';
import {COASTAL_BOATYARD_WORK_STEPS,coastalBoatyardPatchUnits} from '../../data/oasis/coastalBoatyardWork.js';
import {COASTAL_BOATYARD_WORDS,COASTAL_BOATYARD_STUDIES} from '../../data/oasis/coastalBoatyardCurriculum.js';
import {NATIVE_WORDS} from '../../data/oasis/roadCurriculum.js';
import {COASTAL_ARRIVAL_WORDS} from '../../data/oasis/coastalArrivalWords.js';
import {wordModality} from '../../data/opening/learning.js';
const names=Object.fromEntries(COASTAL_BOATYARD_CAST.map(([id,name])=>[id,name])),bank={...NATIVE_WORDS,...COASTAL_ARRIVAL_WORDS,...COASTAL_BOATYARD_WORDS};
export default function CoastalBoatyardMoment({moment,state:s,opening,demo=false,audio,command,onStudyWord,onTrial,onSpeech,renderDemoCheck,onClose}){
 const[variant,setVariant]=useState('two-piece'),[busy,setBusy]=useState(false),[note,setNote]=useState('');const alive=useRef(false),locked=useRef(false),c=coastalBoatyardConversation(s),t=coastalBoatyardTurn(s);
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;audio?.stop?.();};},[audio]);
 const play=async(id,done)=>{if(locked.current)return;locked.current=true;setBusy(true);setNote('');try{if(!audio?.play)throw Error('This model’s voice is not available.');await audio.play(id);if(alive.current)done?.();}catch(e){if(alive.current)setNote(e.message);}finally{locked.current=false;if(alive.current)setBusy(false);}};
 const call=(type,extra={})=>command({type,...extra});
 const exchange=(type,extra={})=>call(type,{...extra,id:c.id,turn:s.turn,revision:s.revision,...(type==='model'?{line:extra.id}:type==='replay'?{line:t.repeat}:{})});
 const taught=ids=>demo||ids.every(id=>opening.words?.[id]?.taughtAt&&opening.words[id].modalities?.[wordModality(opening,id)]?.taughtAt);
 const needed=ids=>{const next=ids.find(id=>!taught([id]));return next&&<><p>Learn the next word, then return to this work.</p><button disabled={busy||!onStudyWord} data-boatyard-next-word={next} onClick={()=>onStudyWord(next)}>Learn {bank[next]?.en||next}</button></>;};
 const study=COASTAL_BOATYARD_STUDIES[moment.study||moment.map],reading=coastalBoatyardReadings(s).find(r=>r.object===moment.id),role=Object.keys(COASTAL_BOATYARD_RETURNS).find(k=>COASTAL_BOATYARD_RETURNS[k]===moment.id),n=s.work.tasks.length,workId=COASTAL_BOATYARD_WORK_STEPS[n],target=COASTAL_BOATYARD_WORK_TARGETS[workId];
 const nextPerson={'find-carpenter':'coastalBoatyardBilal','find-inspector':'coastalBoatyardRuqayya','find-sailmaker':'coastalBoatyardDana','find-clerk':'coastalBoatyardYasir','find-final-inspector':'coastalBoatyardRuqayya','find-mentor':'coastalBoatyardMarwan','find-coordinator':'coastalBoatyardSawsan'}[s.phase];
 const skip=id=>demo&&(renderDemoCheck?renderDemoCheck(id,()=>call('skip',{id,variant:s.variant||variant}),busy):<button disabled={busy} onClick={()=>call('skip',{id,variant:s.variant||variant})}>Continue the {id} story in demo</button>);
 const checks={
 'check-original':{id:'coastalBoatyard-original-card',type:'check-original',words:['sijill','qumash'],data:{amount:1},label:'Check the unchanged one-piece estimate',skip:'original'},
 'inspect-hull':{id:'coastalBoatyard-hull-check-card',type:'hull-check',words:['qarib','lawh','watad','sham'],label:'Check the actual hull repair separately',skip:'hull-check'},
 'measure-sail':{id:'coastalBoatyard-measurement-card',type:'measure-sail',words:['qiyas','qumash','shiraa'],data:{amount:coastalBoatyardPatchUnits(s.variant)},label:'Measure the actual cloth amount',skip:'measure'},
 'confirm-revised':{id:'coastalBoatyard-record-current-card',type:'revise-account',words:['sijill','tasheeh','qiyas'],label:'Check the revised amount and keep the old account',skip:'revision'},
 'inspect-sail':{id:'coastalBoatyard-sail-check-card',type:'sail-check',words:['shiraa','qumash','qiyas'],data:{remnant:3-coastalBoatyardPatchUnits(s.variant)},label:'Check the mounted sail and remaining cloth',skip:'sail-check'},
 },check=checks[s.phase];
 return <><h2>{names[moment.id]||'The boatyard work account'}</h2><p>{coastalBoatyardObjective(s)}</p>
 {c?.person===moment.id&&(!taught(c.words)?needed(c.words):<ModelledExchange key={`${c.id}:${s.revision}:${s.turn}`} state={s} spec={t} order={c} actor={names[moment.id]} busy={busy} play={play} command={exchange} lineOf={coastalBoatyardLine} writtenReply={text=>writtenCoastalBoatyardReply(s,text)} canWrite={coastalBoatyardCanWrite(opening,s,demo)} onSpeech={id=>onSpeech?onSpeech(id):setNote('Rehearse the complete reply aloud. This source screen does not assess speaking.')} onNote={setNote} replyAttribute="data-boatyard-reply" />)}
 {c?.person===moment.id&&skip(c.id)}
 {s.phase==='idle'&&moment.id==='coastalBoatyardSawsan'&&<><label>Sail inspection <select aria-label="Sail inspection" value={variant} onChange={e=>setVariant(e.target.value)}><option value="two-piece">Two-piece measured patch</option><option value="three-piece">Three-piece measured patch</option></select></label><button disabled={busy} onClick={()=>call('start',{variant})}>Ask what needs repair</button></>}
 {nextPerson===moment.id&&<button disabled={busy} onClick={()=>call('meet',{person:moment.id})}>Speak to {names[moment.id]}</button>}
 {check?.id===moment.id&&(!taught(check.words)?needed(check.words):<><button disabled={busy} onClick={()=>call(check.type,{...check.data,revision:s.revision})}>{check.label}</button>{skip(check.skip)}</>)}
 {['hull-work','sail-work','attach-sail'].includes(s.phase)&&target?.object===moment.id&&(!taught(n<4?['lawh','watad','sham','qarib']:['qumash','khayt','shiraa','qiyas'])?needed(n<4?['lawh','watad','sham','qarib']:['qumash','khayt','shiraa','qiyas']):<button disabled={busy} data-boatyard-work={workId} onClick={()=>call('work',{id:workId,workRevision:n,...(n===4?{amount:coastalBoatyardPatchUnits(s.variant)}:{})})}>{['Collect the finite hull kit','Fit the held plank','Install the two held wooden pegs','Seal the repaired seam','Cut the measured cloth and retain any remnant','Stitch the held patch with the one spool','Mount the stitched patch on the sail'][n]}</button>)}
 {['hull-work','sail-work','attach-sail'].includes(s.phase)&&skip(s.phase==='hull-work'?'hull-work':s.phase==='sail-work'?'sail-work':'mount')}
 {s.phase==='reported'&&reading&&<><p>{reading.hint}</p>{!taught(reading.words)?needed(reading.words):<>{reading.models.map((id,i)=><button key={id} disabled={busy} onClick={()=>play(id,()=>call('reading-model',{id:reading.id,line:id}))}>Hear work account model {i+1}</button>)}{s.readingModels[reading.id]?.length===2&&reading.models.map(id=><button key={id} disabled={busy} data-boatyard-reading={id} onClick={()=>{call('reading',{id:reading.id,selected:id});setNote(id===reading.answer?'This reading matches the retained work.':'Compare both models with the actual work again.');}}><span lang="ar" dir="rtl">{coastalBoatyardLine(id).ar}</span><br/>{coastalBoatyardLine(id).en}</button>)}</>}<p>{s.readings.length} of 4 accounts remembered.</p>{skip('readings')}</>}
 {s.phase==='reported'&&role&&<button disabled={busy} onClick={()=>call('return',{id:role})}>Visit {names[moment.id]} again</button>}
 {s.phase==='reported'&&moment.id==='coastalBoatyard-launch-samples-card'&&(!taught(['qitran','dihan','tilaa'])?needed(['qitran','dihan','tilaa']):<button disabled={busy} onClick={()=>call('discover')}>Compare the supported coating samples</button>)}
 {s.phase==='reported'&&moment.id==='coastalBoatyardMarwan'&&['careful-check','repair-account'].map(id=><button key={id} disabled={busy||!taught(['siyana','sijill'])} onClick={()=>call('personal',{id})}>Remember my interest in {id==='careful-check'?'careful checking':'repair accounts'}</button>)}
 {moment.activity==='coastal-boatyard-rest'&&<button disabled={busy} onClick={()=>call('rest')}>Rest on the supported bench</button>}
 {moment.id==='coastalBoatyardMarwan'&&<button disabled={busy||!onTrial} onClick={onTrial}>Try the boatyard word trial</button>}
 {moment.activity==='coastal-boatyard-study'&&study&&<><p>{study.purpose}</p>{study.words.map(id=><button key={id} disabled={busy||!onStudyWord} onClick={()=>onStudyWord(id)}>Learn {bank[id]?.en||id}</button>)}</>}
 <p role="status">{note}</p><button disabled={busy} onClick={onClose}>Back to the boatyard</button></>;
}
