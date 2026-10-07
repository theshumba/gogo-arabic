import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';
import {SCRIPT_LINES} from './scriptSchool.js';
const line=(ar,en)=>({ar,en,source:'original fusha recorded-view exchange; docs/complete-game/library-observatory.md',review:'pending-native-review'});
export const OBSERVATORY_LINES={
 obWhat:line('مَا هٰذَا؟','What is this?'),
 obStar:line('هٰذَا نَجْمٌ.','This is a star.'),obMoon:line('هٰذَا قَمَرٌ.','This is a moon.'),
 obCloud:line('هٰذَا سَحَابٌ.','This is cloud.'),obRain:line('هٰذَا مَطَرٌ.','This is rain.'),obLamp:line('هٰذَا مِصْبَاحٌ.','This is a lamp.'),
 obClearStar:line('نَجْمٌ وَاضِحٌ','a clear star'),obClearMoon:line('قَمَرٌ وَاضِحٌ','a clear moon'),
 obBigCloud:line('سَحَابٌ كَبِيرٌ','a big cloud'),obSmallCloud:line('سَحَابٌ صَغِيرٌ','a small cloud'),
 obSmallLamp:line('مِصْبَاحٌ صَغِيرٌ','a small lamp'),obBigLamp:line('مِصْبَاحٌ كَبِيرٌ','a big lamp'),
 obClearDrawing:line('رَسْمٌ وَاضِحٌ','a clear drawing'),obBeautifulSky:line('سَمَاءٌ جَمِيلَةٌ','a beautiful sky'),
};
// These are authored drawings from three separate observations, not live astronomical measurements.
export const OBSERVATIONS=[
 {id:'star',name:'The clear-sky drawing',image:'view-star',cue:'A single star is drawn above the horizon. No moon is drawn here.',answer:'obStar',choices:['obMoon','obStar'],description:'obClearStar',descriptions:['obClearStar','obClearMoon'],words:['najm','qamar','wadih'],claim:'obStar',observed:true,reason:'The star is in this drawing. The drawing alone does not tell us its name or distance.'},
 {id:'cloud',name:'The cloud drawing',image:'view-cloud',cue:'A large cloud covers this drawing. It has no raindrops.',answer:'obCloud',choices:['obCloud','obRain'],description:'obBigCloud',descriptions:['obSmallCloud','obBigCloud'],words:['sahab','matar','kabir','saghir'],claim:'obRain',observed:false,reason:'Cloud is shown; rain is not. A cloud drawing alone cannot prove that rain fell or will fall.'},
 {id:'lamp',name:'The courtyard-light drawing',image:'view-lamp',cue:'A small lamp hangs from a visible bracket. The bright point belongs to that lamp.',answer:'obLamp',choices:['obStar','obLamp'],description:'obSmallLamp',descriptions:['obSmallLamp','obBigLamp'],words:['misbah','najm','kabir','saghir'],claim:'obStar',observed:false,reason:'The bracket and lamp explain this light. Calling it a star would misread the drawing.'},
];
export const OBSERVATORY_MARKS=[
 {id:'line',words:['masa','samaa'],answer:'samaa',hint:'Sky and evening end in hamza on the line. Find sky after hearing both complete words.'},
 {id:'waw',words:['sual','jawab'],answer:'sual',hint:'Question has hamza on a wāw-shaped seat: ؤ. Answer has no hamza. The seat is not an extra wāw sound.'},
 {id:'ya',words:['maa','bir'],answer:'bir',hint:'Well has hamza on a dotless yā-shaped seat: ئ. Water ends in hamza on the line.'},
 {id:'alif',words:['ard','daw'],answer:'ard',hint:'Earth begins with hamza above alif: أ. Light ends in hamza on the line. Read each whole word.'},
];
export const OBSERVATORY_PERSONAL=[{id:'drawing',line:'obClearDrawing',words:['rasm','wadih']},{id:'sky',line:'obBeautifulSky',words:['samaa','jamil']}];
export const observationOf=s=>OBSERVATIONS[s.confirmed.length]||null;
export function observatoryTurn(s){const o=observationOf(s);if(!o)return null;return [
 {prompt:'obWhat',answer:'dpRepeat',choices:['dpRepeat','shukran'],repeat:'obWhat',cue:'Ask Munir to repeat the question. It will actually play again.'},
 {prompt:'obWhat',answer:o.answer,choices:o.choices,cue:'Identify the thing shown in this recorded view.'},
 {prompt:'scDescribe',answer:o.description,choices:o.descriptions,cue:'Give the description that matches the drawing.'},
 {prompt:'scDescribe',answer:o.description,choices:[...o.descriptions].reverse(),cue:'Confirm the familiar description for the record. You can write before opening current help.'},
 ][s.turn]||null;}
export const observatoryLine=(id,words)=>OBSERVATORY_LINES[id]||SCRIPT_LINES[id]||DEPARTURE_LINES[id]||words[id];
export const writtenObservatoryReply=(s,text,words)=>observatoryTurn(s)?.choices.find(id=>normalizeModelReply(observatoryLine(id,words)?.ar)===normalizeModelReply(text))||null;
export const freshObservatory=()=>({phase:'idle',uncovered:false,aligned:false,seen:[],confirmed:[],turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],recordModels:[],checked:[],marks:[],markModels:{},personal:null,discovery:false,returns:[],attempts:[]});
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
const clear=s=>{s.turn=0;s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
export function applyObservatoryEvent(s,e,demo=false){
 if(!e)return;const o=observationOf(s),spec=observatoryTurn(s);
 if(e.type==='start'&&s.phase==='idle')s.phase='preparing';
 if(e.type==='uncover'&&s.phase==='preparing')s.uncovered=true;
 if(e.type==='align'&&s.phase==='preparing'&&s.uncovered&&e.selected==='centred'){s.aligned=true;s.phase='looking';}
 if(e.type==='see'&&s.aligned&&OBSERVATIONS.some(o=>o.id===e.id))add(s.seen,e.id);
 if(s.phase==='looking'&&o&&spec&&s.seen.includes(o.id)){
  if(e.type==='hear'&&e.id===o.id&&e.turn===s.turn)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;add(s.models,e.id);if(!demo)add(s.practised,e.id);}
  if(e.type==='replay'&&s.heard&&spec.repeat){s.replayed=true;s.repetitions=Math.min(30,s.repetitions+1);}
  if(e.type==='answer'&&e.id===o.id&&e.turn===s.turn&&s.heard&&spec.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==2||e.mode==='written'&&!demo&&!spec.choices.every(id=>s.practised.includes(id))||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===spec.answer;
   if(!demo)s.attempts=[...s.attempts,{id:o.id,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-recorded-view'}].slice(-60);
   if(correct){s.turn++;s.heard=false;s.models=[];s.supported=false;s.replayed=false;if(s.turn===4){s.confirmed.push(o.id);clear(s);if(s.confirmed.length===3)s.phase='checking';}}else s.supported=true;
  }
 }
 const record=OBSERVATIONS.find(o=>o.id===e.id);
 if(e.type==='record-model'&&s.phase==='checking'&&record)add(s.recordModels,e.id);
 if(e.type==='check'&&s.phase==='checking'&&record&&s.recordModels.includes(e.id)&&e.observed===record.observed){add(s.checked,e.id);if(s.checked.length===3)s.phase='ready';}
 if(e.type==='publish'&&s.phase==='ready')s.phase='reported';
 if(e.type==='return'&&s.phase==='reported'&&['roof','records'].includes(e.id))add(s.returns,e.id);
 const mark=OBSERVATORY_MARKS.find(m=>m.id===e.id);
 if(e.type==='mark-model'&&mark&&mark.words.includes(e.word)){s.markModels[e.id]??=[];add(s.markModels[e.id],e.word);}
 if(e.type==='mark'&&mark&&s.markModels[e.id]?.length===2&&e.selected===mark.answer)add(s.marks,e.id);
 if(e.type==='personal'&&OBSERVATORY_PERSONAL.some(p=>p.id===e.id))s.personal=e.id;
 if(e.type==='discover')s.discovery=true;
 if(e.type==='skip'&&demo){
  if(['prepare','talk','records'].includes(e.id)&&!['ready','reported'].includes(s.phase)){
   s.uncovered=true;s.aligned=true;
   if(e.id==='prepare'&&['idle','preparing'].includes(s.phase))s.phase='looking';
   if(['talk','records'].includes(e.id)){s.seen=OBSERVATIONS.map(o=>o.id);s.confirmed=[...s.seen];clear(s);s.phase='checking';}
   if(e.id==='records'){s.checked=[...s.seen];s.phase='ready';}
  }
  if(e.id==='marks')s.marks=OBSERVATORY_MARKS.map(m=>m.id);
 }
}
export function validateObservatory(v){
 if(v===undefined)return freshObservatory();
 const fail=()=>{throw new Error('This Observatory record is invalid. Your current game has not changed.');};
 if(!v||!['idle','preparing','looking','checking','ready','reported'].includes(v.phase)||!Number.isInteger(v.turn)||v.turn<0||v.turn>3||['uncovered','aligned','heard','supported','replayed','discovery'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>30||v.personal!==null&&!OBSERVATORY_PERSONAL.some(p=>p.id===v.personal))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||a.length>allowed.length||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const ids=OBSERVATIONS.map(o=>o.id),seen=list(v.seen,ids),confirmed=list(v.confirmed,ids),checked=list(v.checked,ids),recordModels=list(v.recordModels,ids),marks=list(v.marks,OBSERVATORY_MARKS.map(m=>m.id)),returns=list(v.returns,['roof','records']);
 const spec=observatoryTurn({...v,confirmed}),models=list(v.models,spec?.choices||[]),practised=list(v.practised,['dpRepeat','shukran',...OBSERVATIONS.flatMap(o=>[...o.choices,...o.descriptions])]);
 const before=['idle','preparing'].includes(v.phase),after=['checking','ready','reported'].includes(v.phase);
 if(confirmed.some((id,i)=>id!==ids[i]||!seen.includes(id))||checked.some(id=>!confirmed.includes(id))||v.aligned&&!v.uncovered||v.phase==='idle'&&v.uncovered||before&&(v.aligned||seen.length||confirmed.length||v.turn||v.repetitions||practised.length)||!before&&!v.aligned||v.phase==='looking'&&confirmed.length===3||after&&confirmed.length!==3||v.phase!=='looking'&&(v.turn||v.heard||models.length||v.supported||v.replayed)||!after&&(checked.length||recordModels.length)||v.phase==='checking'&&checked.length===3||['ready','reported'].includes(v.phase)&&checked.length!==3||returns.length&&v.phase!=='reported'||models.length&&!v.supported||v.supported&&!v.heard||v.heard&&!seen.includes(observationOf({...v,confirmed})?.id)||v.replayed&&(!spec?.repeat||!v.heard||!v.repetitions))fail();
 if(!v.markModels||typeof v.markModels!=='object'||Array.isArray(v.markModels)||Object.keys(v.markModels).some(id=>!OBSERVATORY_MARKS.some(m=>m.id===id)))fail();
 const markModels=Object.fromEntries(Object.entries(v.markModels).map(([id,a])=>[id,list(a,OBSERVATORY_MARKS.find(m=>m.id===id).words)]));
 if(!Array.isArray(v.attempts)||v.attempts.length>60||before&&v.attempts.length)fail();const tokens=new Set();
 const attempts=v.attempts.map(a=>{const index=ids.indexOf(a?.id),step=index<0?null:observatoryTurn({confirmed:ids.slice(0,index),turn:a.turn});if(!step||!Number.isInteger(a.turn)||index>confirmed.length||index===confirmed.length&&a.turn>v.turn||!step.choices.includes(a.selected)||!['selected','written'].includes(a.mode)||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();tokens.add(a.token);return {id:a.id,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-recorded-view'};});
 return {phase:v.phase,uncovered:v.uncovered,aligned:v.aligned,seen,confirmed,turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,recordModels,checked,marks,markModels,personal:v.personal,discovery:v.discovery,returns,attempts};
}
export function observatoryObjective(map,s=freshObservatory()){
 if(!['observatorycourt','roofstairs','observationroof','observationrecords','instrumentworkshop','readerlodging'].includes(map))return null;
 if(map==='readerlodging')return 'Choose a drawing for the lodging desk. Return whenever you want to change it.';
 if(s.phase==='idle')return 'Meet Hani beside the observation display in the court.';
 if(s.phase==='preparing')return 'Uncover and align the comparison frame in the instrument workshop.';
 if(s.phase==='looking')return `Inspect ${observationOf(s).name.toLowerCase()} on the roof, then speak with Munir beside the central table.`;
 if(s.phase==='checking')return 'Compare the three claims with the drawings at Sawsan’s record desk.';
 if(s.phase==='ready')return 'Publish the checked observations at the court display.';
 if(map==='observationroof')return 'Revisit Munir, then take the stairs to Ferial’s hamza notes.';
 if(map==='observationrecords')return 'Revisit Sawsan’s checked records, then return to the court.';
 if(map==='roofstairs')return 'Study Ferial’s four hamza examples, then return to Hani.';
 return s.marks.length===4?'Meet Hani for the Observatory word trial.':'Study Ferial’s four hamza examples in the stair hall.';
}
