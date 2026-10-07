import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';
import {PROVISIONS_LINES} from './provisions.js';
const line=(ar,en)=>({ar,en,source:'original fictional repair specification; docs/complete-game/craft-streets.md',review:'pending-native-review'});
export const MAKERS_LINES={
 mPiece:line('مَا الْقِطْعَةُ؟','What is the piece?'),mMaterial:line('مَا الْمَادَّةُ؟','What is the material?'),
 mHandleBroken:line('الْمِقْبَضُ مَكْسُورٌ.','The handle is broken.'),mNailBroken:line('الْمِسْمَارُ مَكْسُورٌ.','The nail is broken.'),mClothHole:line('فِي الْقُمَاشِ ثُقْبٌ.','There is a hole in the cloth.'),
 mHandle:line('أُرِيدُ مِقْبَضًا.','I would like a handle.'),mNail:line('أُرِيدُ مِسْمَارًا.','I would like a nail.'),mPatch:line('أُرِيدُ رُقْعَةً.','I would like a patch.'),
 mClay:line('الْمَادَّةُ طِينٌ.','The material is clay.'),mIron:line('الْمَادَّةُ حَدِيدٌ.','The material is iron.'),mCloth:line('الْمَادَّةُ قُمَاشٌ.','The material is cloth.'),
 mClayHandle:line('أُرِيدُ مِقْبَضًا مِنَ الطِّينِ.','I would like a handle of clay.'),mIronNail:line('أُرِيدُ مِسْمَارًا مِنَ الْحَدِيدِ.','I would like a nail of iron.'),mClothPatch:line('أُرِيدُ رُقْعَةً مِنَ الْقُمَاشِ.','I would like a patch of cloth.'),
};
export const MAKER_JOBS=[
 {id:'pottery',map:'makerspottery',actor:'Salma',part:'miqbad',material:'tin',supplies:['tin'],defect:'mHandleBroken',defects:['mHandleBroken','mNailBroken'],piece:'mHandle',pieces:['mHandle','mNail'],substance:'mClay',substances:['mClay','mIron'],request:'mClayHandle',requests:['mClayHandle','mIronNail'],words:['miqbad','maksur','tin','qita','madda','jarra','shaqq','mismar','hadid']},
 {id:'metal',map:'makersmetal',actor:'Idris',part:'mismar',material:'hadid',supplies:['mitraqa'],defect:'mNailBroken',defects:['mHandleBroken','mNailBroken'],piece:'mNail',pieces:['mHandle','mNail'],substance:'mIron',substances:['mClay','mIron'],request:'mIronNail',requests:['mClayHandle','mIronNail'],words:['mismar','maksur','hadid','qita','madda','mitraqa','khashab','sunduq','miqbad','tin']},
 {id:'textiles',map:'makerstextiles',actor:'Huda',part:'ruqaa',material:'qumash',supplies:['ibra','khayt'],defect:'mClothHole',defects:['mClothHole','mHandleBroken'],piece:'mPatch',pieces:['mPatch','mHandle'],substance:'mCloth',substances:['mCloth','mClay'],request:'mClothPatch',requests:['mClothPatch','mClayHandle'],words:['ruqaa','thuqb','qumash','ibra','khayt','qita','madda','miqbad','maksur','tin']},
];
export const MAKER_READING=[
 {id:'piece',words:['qita','miqbad','mismar'],models:['mNail','mHandle'],answer:'mHandle',hint:'The piece question asks for the missing handle.'},
 {id:'material',words:['madda','tin','hadid'],models:['mClay','mIron'],answer:'mIron',hint:'The material question asks for iron for the nail.'},
 {id:'hole',words:['qumash','thuqb','maksur','miqbad'],models:['mHandleBroken','mClothHole'],answer:'mClothHole',hint:'Describe the hole visible in the cloth.'},
 {id:'request',words:['ruqaa','qumash','miqbad','tin'],models:['mClothPatch','mClayHandle'],answer:'mClothPatch',hint:'Combine the patch and its cloth material in the familiar request.'},
];
export const MAKER_WORK_MINUTES=3;
const ids=MAKER_JOBS.map(a=>a.id);
export const freshMakers=()=>({phase:'idle',inspected:[],confirmed:[],turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],jobs:Object.fromEntries(ids.map(id=>[id,{phase:'idle',startedMinute:null}])),readings:[],readingModels:{},personal:null,discovery:false,returns:[],attempts:[]});
export const makerOrder=s=>MAKER_JOBS[s.confirmed.length]||null;
export function makerTurn(s){const a=makerOrder(s);if(!a)return null;return [
 {prompt:'prWant',answer:a.defect,choices:a.defects,cue:'Describe the defect you inspected at this maker’s bench.'},
 {prompt:'mPiece',answer:a.piece,choices:a.pieces,cue:'Specify the piece that this repair needs.'},
 {prompt:'mMaterial',answer:'dpRepeat',choices:['shukran','dpRepeat'],repeat:'mMaterial',cue:'Ask for the material question again. Hear the actual question repeat.'},
 {prompt:'mMaterial',answer:a.substance,choices:a.substances,cue:'Specify the material on this repair card.'},
 {prompt:'prWant',answer:a.request,choices:a.requests,cue:'Combine the part and material in one complete request.'},
 {prompt:'prWant',answer:a.request,choices:[...a.requests].reverse(),cue:'Confirm the familiar request again. You can write before reopening current help.'},
 ][s.turn]||null;}
export const makerLine=(id,words)=>MAKERS_LINES[id]||PROVISIONS_LINES[id]||DEPARTURE_LINES[id]||words[id];
export const writtenMakerReply=(s,text,words)=>makerTurn(s)?.choices.find(id=>normalizeModelReply(makerLine(id,words)?.ar)===normalizeModelReply(text))||null;
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
const clear=s=>{s.turn=0;s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
export const makerWorkDue=(s,minute)=>Number.isSafeInteger(minute)&&minute>=0&&ids.some(id=>s.jobs[id].phase==='working'&&minute-s.jobs[id].startedMinute>=MAKER_WORK_MINUTES);
export function applyMakerEvent(s,e,demo=false){
 if(!e)return;
 if(e.type==='start'&&s.phase==='idle')s.phase='inspecting';
 if(e.type==='inspect'&&['inspecting','talking'].includes(s.phase)&&ids.includes(e.id)){add(s.inspected,e.id);if(s.inspected.length===3)s.phase='talking';}
 const a=makerOrder(s),spec=makerTurn(s);
 if(s.phase==='talking'&&a&&spec&&s.inspected.includes(a.id)){
  if(e.type==='hear'&&e.id===a.id&&e.turn===s.turn)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;add(s.models,e.id);if(!demo)add(s.practised,e.id);}
  if(e.type==='replay'&&s.heard&&spec.repeat){s.replayed=true;s.repetitions=Math.min(30,s.repetitions+1);}
  if(e.type==='answer'&&e.id===a.id&&e.turn===s.turn&&s.heard&&spec.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==2||e.mode==='written'&&!demo&&!spec.choices.every(id=>s.practised.includes(id))||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===spec.answer;if(!demo)s.attempts=[...s.attempts,{id:a.id,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-repair-specification'}].slice(-90);
   if(correct){s.turn++;s.heard=false;s.models=[];s.supported=false;s.replayed=false;if(s.turn===6){s.confirmed.push(a.id);clear(s);if(s.confirmed.length===3)s.phase='working';}}else s.supported=true;
  }
 }
 const job=MAKER_JOBS.find(a=>a.id===e.id);
 if(e.type==='work'&&s.phase==='working'&&job&&s.jobs[e.id].phase==='idle'&&e.part===job.part&&e.material===job.material&&Array.isArray(e.supplies)&&e.supplies.length===job.supplies.length&&job.supplies.every(id=>e.supplies.includes(id))&&Number.isSafeInteger(e.minute)&&e.minute>=0)s.jobs[e.id]={phase:'working',startedMinute:e.minute};
 if(e.type==='tick'&&s.phase==='working'&&Number.isSafeInteger(e.minute)&&e.minute>=0){for(const id of ids){const j=s.jobs[id];if(j.phase==='working'&&e.minute-j.startedMinute>=MAKER_WORK_MINUTES)j.phase='done';}if(ids.every(id=>s.jobs[id].phase==='done'))s.phase='ready';}
 if(e.type==='report'&&s.phase==='ready')s.phase='reported';
 if(e.type==='return'&&s.phase==='reported'&&[...ids,'court'].includes(e.id))add(s.returns,e.id);
 const r=MAKER_READING.find(r=>r.id===e.id);
 if(e.type==='reading-model'&&r&&r.models.includes(e.line)){s.readingModels[e.id]??=[];add(s.readingModels[e.id],e.line);}
 if(e.type==='reading'&&r&&s.readingModels[e.id]?.length===2&&e.selected===r.answer)add(s.readings,e.id);
 if(e.type==='personal'&&['tin','qumash'].includes(e.id))s.personal=e.id;
 if(e.type==='discover')s.discovery=true;
 if(e.type==='skip'&&demo){
  if(['inspect','talk','work'].includes(e.id)&&!['ready','reported'].includes(s.phase)){
   s.inspected=[...ids];
   if(e.id==='inspect'&&['idle','inspecting'].includes(s.phase))s.phase='talking';
   if(['talk','work'].includes(e.id)){s.confirmed=[...ids];clear(s);s.phase='working';}
   if(e.id==='work'){s.jobs=Object.fromEntries(ids.map(id=>[id,{phase:'done',startedMinute:null}]));s.phase='ready';}
  }
  if(e.id==='reading')s.readings=MAKER_READING.map(r=>r.id);
 }
}
export function validateMakers(v){
 if(v===undefined)return freshMakers();const fail=()=>{throw new Error('This Craft Streets record is invalid. Your current game has not changed.');};
 if(!v||!['idle','inspecting','talking','working','ready','reported'].includes(v.phase)||!Number.isInteger(v.turn)||v.turn<0||v.turn>5||['heard','supported','replayed','discovery'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>30||v.personal!==null&&!['tin','qumash'].includes(v.personal))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||a.length>allowed.length||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const inspected=list(v.inspected,ids),confirmed=list(v.confirmed,ids),readings=list(v.readings,MAKER_READING.map(r=>r.id)),returns=list(v.returns,[...ids,'court']);
 const spec=makerTurn({...v,confirmed}),models=list(v.models,spec?.choices||[]),choices=[...new Set(MAKER_JOBS.flatMap(a=>[...a.defects,...a.pieces,...a.substances,...a.requests])),'dpRepeat','shukran'],practised=list(v.practised,choices);
 const before=['idle','inspecting'].includes(v.phase),after=['working','ready','reported'].includes(v.phase);
 if(confirmed.some((id,i)=>id!==ids[i]||!inspected.includes(id))||v.phase==='idle'&&inspected.length||v.phase==='inspecting'&&inspected.length===3||before&&(confirmed.length||v.turn||v.repetitions||practised.length)||!before&&inspected.length!==3||v.phase==='talking'&&confirmed.length===3||after&&confirmed.length!==3||v.phase!=='talking'&&(v.turn||v.heard||models.length||v.supported||v.replayed)||returns.length&&v.phase!=='reported'||models.length&&!v.supported||v.supported&&!v.heard||v.replayed&&(!spec?.repeat||!v.heard||!v.repetitions))fail();
 if(!v.jobs||typeof v.jobs!=='object'||Array.isArray(v.jobs)||Object.keys(v.jobs).length!==3||Object.keys(v.jobs).some(id=>!ids.includes(id)))fail();
 const jobs=Object.fromEntries(ids.map(id=>{const j=v.jobs[id];if(!j||!['idle','working','done'].includes(j.phase)||j.startedMinute!==null&&(!Number.isSafeInteger(j.startedMinute)||j.startedMinute<0)||j.phase==='idle'&&j.startedMinute!==null||j.phase==='working'&&j.startedMinute===null||!after&&j.phase!=='idle'||['ready','reported'].includes(v.phase)&&j.phase!=='done')fail();return[id,{phase:j.phase,startedMinute:j.startedMinute}];}));
 if(v.phase==='working'&&ids.every(id=>jobs[id].phase==='done'))fail();
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!MAKER_READING.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>[id,list(a,MAKER_READING.find(r=>r.id===id).models)]));
 if(!Array.isArray(v.attempts)||v.attempts.length>90||before&&v.attempts.length)fail();const tokens=new Set();
 const attempts=v.attempts.map(a=>{const index=ids.indexOf(a?.id),step=index<0?null:makerTurn({confirmed:ids.slice(0,index),turn:a.turn});if(!step||!Number.isInteger(a.turn)||index>confirmed.length||index===confirmed.length&&a.turn>v.turn||!step.choices.includes(a.selected)||!['selected','written'].includes(a.mode)||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();tokens.add(a.token);return {id:a.id,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-repair-specification'};});
 return {phase:v.phase,inspected,confirmed,turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,jobs,readings,readingModels,personal:v.personal,discovery:v.discovery,returns,attempts};
}
export function makersObjective(map,s=freshMakers(),facts={}){
 if(!['makerscourt','craftlane','makerspottery','makersmetal','makerstextiles','makershome'].includes(map))return null;
 if(s.phase==='idle')return 'Meet Nabil beside the repair queue in Makers’ Court.';
 if(s.phase==='inspecting')return 'Inspect the three defects at the pottery, metalwork and textile benches.';
 if(s.phase==='talking')return 'Specify each repair’s part and material with Nabil at the court bench.';
 if(s.phase==='working')return 'Choose the agreed supplies at each maker’s bench, then see their work finish while you explore.';
 if(s.phase==='ready')return 'Confirm the three repaired practice pieces with Nabil in the court.';
 if(facts.makersPassed)return 'The repairs and trial are remembered. Visit the makers, continue east through Workshop lane to the Exchange, or return to the Provision Lanes.';
 return s.readings.length<4?'Compare the four question and request examples in the workshop lane.':'Meet Nabil for the Craft Streets word trial.';
}
