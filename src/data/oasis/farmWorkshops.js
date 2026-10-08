import {freshFarmWorkshopsMakers,validateFarmWorkshopsMakers} from './farmWorkshopsWork.js';
import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';

export const FARM_WORKSHOPS_LINES={
  "fwWhatCarry": {
    "ar": "مَاذَا تَحْمِلِينَ؟",
    "en": "What do you carry?",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwCarryWheat": {
    "ar": "أَحْمِلُ كِيسًا مِنَ الْقَمْحِ.",
    "en": "I carry a bag of wheat.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwCarryBoards": {
    "ar": "أَحْمِلُ لَوْحَيْنِ مِنَ الْخَشَبِ.",
    "en": "I carry two wooden planks.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwSource": {
    "ar": "مِنْ أَيْنَ تَأْخُذِينَ هَذَا؟",
    "en": "Where do you get this from?",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwFromStore": {
    "ar": "مِنَ الْمَخْزَنِ.",
    "en": "From the store.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwFromJoinery": {
    "ar": "مِنْ عِنْدِ النَّجَّارِ.",
    "en": "From the carpenter’s place.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwFirst": {
    "ar": "مَاذَا تَفْعَلِينَ أَوَّلًا؟",
    "en": "What do you do first?",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwMillFirst": {
    "ar": "أَوَّلًا أَحْمِلُ الْقَمْحَ إِلَى الْمَطْحَنَةِ.",
    "en": "First I carry the wheat to the mill.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwJoinFirst": {
    "ar": "أَوَّلًا أَحْمِلُ اللَّوْحَيْنِ إِلَى النَّجَّارِ.",
    "en": "First I carry the two planks to the carpenter.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwThen": {
    "ar": "مَاذَا يَحْدُثُ بَعْدَ ذَلِكَ؟",
    "en": "What happens after that?",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwMillWork": {
    "ar": "ثُمَّ يَطْحَنُ الطَّحَّانُ الْقَمْحَ.",
    "en": "Then the miller grinds the wheat.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwJoinWork": {
    "ar": "ثُمَّ يُجَهِّزُ النَّجَّارُ الصِّينِيَّةَ.",
    "en": "Then the carpenter prepares the tray.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwDestination": {
    "ar": "إِلَى أَيْنَ تَحْمِلِينَ مَا هُوَ جَاهِزٌ؟",
    "en": "Where do you carry what is ready?",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwFlourDestination": {
    "ar": "أَخِيرًا أَحْمِلُ الدَّقِيقَ إِلَى السَّاحَةِ.",
    "en": "Finally I carry the flour to the courtyard.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwTrayDestination": {
    "ar": "أَخِيرًا أَحْمِلُ الصِّينِيَّةَ إِلَى مَخْزَنِ الْبُذُورِ.",
    "en": "Finally I carry the tray to the seed store.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwConfirm": {
    "ar": "مَاذَا تَفْعَلِينَ أَوَّلًا؟",
    "en": "What do you do first?",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwIGrind": {
    "ar": "أَطْحَنُ الْقَمْحَ.",
    "en": "I grind the wheat.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwIPrepare": {
    "ar": "أُجَهِّزُ الصِّينِيَّةَ.",
    "en": "I prepare the tray.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwFlourReady": {
    "ar": "الدَّقِيقُ جَاهِزٌ.",
    "en": "The flour is ready.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwTrayReady": {
    "ar": "الصِّينِيَّةُ جَاهِزَةٌ.",
    "en": "The tray is ready.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwBeforeWheat": {
    "ar": "أَحْمِلُ الْقَمْحَ قَبْلَ الطَّحْنِ.",
    "en": "I carry the wheat before milling.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwAfterFlour": {
    "ar": "أَحْمِلُ الدَّقِيقَ بَعْدَ الطَّحْنِ.",
    "en": "I carry the flour after milling.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwBeforeBoards": {
    "ar": "أَحْمِلُ اللَّوْحَيْنِ قَبْلَ الْعَمَلِ.",
    "en": "I carry the two planks before the work.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwAfterTray": {
    "ar": "أَحْمِلُ الصِّينِيَّةَ بَعْدَ الْعَمَلِ.",
    "en": "I carry the tray after the work.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwCardMill": {
    "ar": "أَخْتَارُ الطَّحْنَ.",
    "en": "I choose milling.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  },
  "fwCardJoinery": {
    "ar": "أَخْتَارُ عَمَلَ النَّجَّارِ.",
    "en": "I choose the carpenter’s work.",
    "source": "original fictional workshop coordination; no operating, woodworking or food-processing instructions",
    "review": "pending-native-review"
  }
};

export const FARM_WORKSHOPS_CASES=[
 {id:'mill',input:'wheat-parcel',initial:2,quantity:1,source:'workshopseedstore',site:'farmmill',output:'flour-parcel',destination:'workshopcourt',material:'fwCarryWheat',origin:'fwFromStore',first:'fwMillFirst',next:'fwMillWork',recipient:'fwFlourDestination',result:'fwFlourReady',cue:'One bag of wheat goes from the seed store to the mill. The finished flour goes to the courtyard.'},
 {id:'joinery',input:'plank',initial:4,quantity:2,source:'farmjoinery',site:'farmjoinery',output:'empty-seed-tray',destination:'workshopseedstore',material:'fwCarryBoards',origin:'fwFromJoinery',first:'fwJoinFirst',next:'fwJoinWork',recipient:'fwTrayDestination',result:'fwTrayReady',cue:'Two planks go from the joinery rack to its bench. The finished empty tray goes to the seed store.'},
];
export const FARM_WORKSHOPS_INSPECTIONS=[
 {id:'wheat-stock',map:'workshopseedstore'}, {id:'plank-rack',map:'farmjoinery'},
 {id:'mill-table',map:'farmmill'}, {id:'joinery-bench',map:'farmjoinery'},
 {id:'flour-receiving-table',map:'workshopcourt'}, {id:'tray-receiving-table',map:'workshopseedstore'},
];
export const FARM_WORKSHOPS_TALK_WORDS=['qamh','mathana','tahhan','najjar','lawh','siniyya','akhiran','khashab','kis','ahmil','awwalan','thumma','taslim'];
export const FARM_WORKSHOPS_READING=[
 {id:'mill-before',models:['fwBeforeWheat','fwAfterFlour'],answer:'fwBeforeWheat',words:['qamh','daqiq','ahmil','qabl','baad'],hint:'Before the miller works, the input is wheat. Choose the complete before-work example.'},
 {id:'mill-after',models:['fwBeforeWheat','fwAfterFlour'],answer:'fwAfterFlour',words:['qamh','daqiq','ahmil','qabl','baad'],hint:'After the miller works, the output is flour. Choose the complete after-work example.'},
 {id:'joinery-before',models:['fwBeforeBoards','fwAfterTray'],answer:'fwBeforeBoards',words:['lawh','siniyya','ahmil','qabl','baad'],hint:'Before the carpenter works, carry the two planks. Choose the complete before-work example.'},
 {id:'joinery-after',models:['fwBeforeBoards','fwAfterTray'],answer:'fwAfterTray',words:['lawh','siniyya','ahmil','qabl','baad'],hint:'After the carpenter works, carry the empty tray. Choose the complete after-work example.'},
];
const IDS=FARM_WORKSHOPS_CASES.map(c=>c.id);
const STAGES=['confirmed','reserved','collected','placed','produced','outputCollected','delivered','reports'];
const RETURNS=['miller','joiner','store','court'];
export const freshFarmWorkshops=()=>({phase:'idle',makers:freshFarmWorkshopsMakers(),productionMinute:{mill:null,joinery:null},inspected:[],...Object.fromEntries(STAGES.map(k=>[k,[]])),progress:{mill:0,joinery:0},turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],reported:false,readings:[],readingModels:{},returns:[],personal:null,discovery:false,attempts:[]});
export const farmWorkshopsCase=s=>FARM_WORKSHOPS_CASES[s.reports.length]||null;
export function farmWorkshopsTurn(s){
 const c=farmWorkshopsCase(s);if(!c)return null;
 return [
  {prompt:'fwWhatCarry',answer:c.material,choices:['fwCarryWheat','fwCarryBoards'],cue:c.cue},
  {prompt:'fwSource',answer:c.origin,choices:['fwFromStore','fwFromJoinery'],cue:c.cue},
  {prompt:'fwFirst',answer:c.first,choices:['fwMillFirst','fwJoinFirst'],cue:c.cue},
  {prompt:c.first,answer:'dpRepeat',choices:['shukran','dpRepeat'],repeat:c.first,cue:'Ask to hear the actual first instruction again.'},
  {prompt:'fwThen',answer:c.next,choices:['fwMillWork','fwJoinWork'],cue:'Match the maker’s work to this input.'},
  {prompt:'fwDestination',answer:c.recipient,choices:['fwFlourDestination','fwTrayDestination'],cue:c.cue},
  {prompt:'fwConfirm',answer:c.first,choices:['fwMillFirst','fwJoinFirst'],cue:'Use the first instruction practised earlier, before current answer help if you can.'},
 ][s.turn]||null;
}
export const farmWorkshopsLine=(id,words)=>FARM_WORKSHOPS_LINES[id]||DEPARTURE_LINES[id]||words?.[id];
export const writtenFarmWorkshopsReply=(s,text,words)=>farmWorkshopsTurn(s)?.choices.find(id=>normalizeModelReply(farmWorkshopsLine(id,words)?.ar)===normalizeModelReply(text))||null;
// Availability, source stock, station output and held cargo are derived, never separately mutable counters.
export function farmWorkshopsStock(s,id){
 const c=FARM_WORKSHOPS_CASES.find(c=>c.id===id);if(!c)return null;
 return {available:c.initial-(s.reserved.includes(id)?c.quantity:0),atSource:c.initial-(s.collected.includes(id)?c.quantity:0),reserved:s.reserved.includes(id)&&!s.collected.includes(id)?c.quantity:0,atStation:s.placed.includes(id)&&!s.produced.includes(id)?c.quantity:0,consumed:s.produced.includes(id)?c.quantity:0};
}
export const farmWorkshopsOutput=(s,id)=>s.produced.includes(id)&&!s.outputCollected.includes(id)?{id,item:FARM_WORKSHOPS_CASES.find(c=>c.id===id).output,quantity:1}:null;
export function farmWorkshopsCargo(s=freshFarmWorkshops()){
 const c=farmWorkshopsCase(s);if(!c)return null;
 return s.phase==='input-carrying'?{id:c.id,item:c.input,quantity:c.quantity}:s.phase==='output-carrying'?{id:c.id,item:c.output,quantity:1}:null;
}
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
const clearTurn=s=>{s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
const clear=s=>{s.turn=0;clearTurn(s);};
export function applyFarmWorkshopsEvent(s,e,demo=false){
 if(!e)return;
 if(e.type==='maker-position'&&IDS.includes(e.id)){s.makers??=freshFarmWorkshopsMakers();s.makers[e.id]={map:e.map,x:e.x,y:e.y,dir:e.dir};}
 if(e.type==='start'&&s.phase==='idle')s.phase='inspecting';
 if(e.type==='inspect'&&s.phase==='inspecting'&&FARM_WORKSHOPS_INSPECTIONS.some(i=>i.id===e.id&&i.map===e.map)){
  add(s.inspected,e.id);if(s.inspected.length===6)s.phase='talking';
 }
 const c=farmWorkshopsCase(s),spec=farmWorkshopsTurn(s);
 if(s.phase==='talking'&&c&&spec){
  if(e.type==='hear'&&e.id===c.id&&e.turn===s.turn)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;add(s.models,e.id);if(!demo)add(s.practised,e.id);}
  if(e.type==='replay'&&s.heard&&spec.repeat){s.replayed=true;s.repetitions=Math.min(30,s.repetitions+1);}
  if(e.type==='answer'&&e.id===c.id&&e.turn===s.turn&&s.heard&&spec.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==2||e.mode==='written'&&!demo&&!spec.choices.every(id=>s.practised.includes(id))||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===spec.answer;
   if(!demo)s.attempts=[...s.attempts,{id:c.id,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-workshop-sequencing'}].slice(-60);
   if(correct){s.turn++;clearTurn(s);if(s.turn===7){add(s.confirmed,c.id);clear(s);s.phase='reserving';}}else s.supported=true;
  }
 }
 if(c&&e.id===c.id){
  if(e.type==='reserve'&&s.phase==='reserving'&&e.map===c.source&&e.input===c.input&&e.quantity===c.quantity&&farmWorkshopsStock(s,c.id).available>=c.quantity){add(s.reserved,c.id);s.phase='input-ready';}
  if(e.type==='collect-input'&&s.phase==='input-ready'&&e.map===c.source&&e.input===c.input&&e.quantity===c.quantity){add(s.collected,c.id);s.phase='input-carrying';}
  if(e.type==='place-input'&&s.phase==='input-carrying'&&e.map===c.site&&e.input===c.input&&e.quantity===c.quantity){add(s.placed,c.id);s.productionMinute??={mill:null,joinery:null};s.productionMinute[c.id]=Number.isSafeInteger(e.minute)&&e.minute>=0?e.minute:null;s.phase='producing';}
  if(e.type==='production-clock'&&s.phase==='producing'&&Number.isSafeInteger(e.minute)&&e.minute>=0){s.productionMinute??={mill:null,joinery:null};const last=s.productionMinute[c.id];if(last===null||e.minute<last)s.productionMinute[c.id]=e.minute;}
  // Timed runtime work uses the shared world minute. Earlier construction recipes remain explicitly untimed.
  if(e.type==='produce'&&s.phase==='producing'&&e.map===c.site&&e.step===s.progress[c.id]+1&&e.step<=3){
   const last=s.productionMinute?.[c.id]??null;
   if(last!==null&&(!Number.isSafeInteger(e.minute)||e.minute<=last))return;
   if(Number.isSafeInteger(e.minute)&&e.minute>=0){s.productionMinute??={mill:null,joinery:null};s.productionMinute[c.id]=e.minute;}
   s.progress[c.id]=e.step;if(e.step===3){add(s.produced,c.id);s.phase='output-ready';}
  }
  if(e.type==='collect-output'&&s.phase==='output-ready'&&e.map===c.site&&e.output===c.output&&e.quantity===1){add(s.outputCollected,c.id);s.phase='output-carrying';}
  if(e.type==='deliver'&&s.phase==='output-carrying'&&e.map===c.destination&&e.output===c.output&&e.quantity===1){add(s.delivered,c.id);s.phase='returning';}
  if(e.type==='report'&&s.phase==='returning'&&e.map==='workshopcourt'){add(s.reports,c.id);clear(s);s.phase=s.reports.length===2?'reported':'talking';s.reported=s.phase==='reported';}
 }
 if(e.type==='return'&&s.reports.length&&RETURNS.includes(e.id))add(s.returns,e.id);
 const r=FARM_WORKSHOPS_READING.find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.reported&&r&&r.models.includes(e.line)){s.readingModels[e.id]??=[];add(s.readingModels[e.id],e.line);}
 if(e.type==='reading'&&s.reported&&r&&s.readingModels[e.id]?.length===2&&e.selected===r.answer)add(s.readings,e.id);
 if(e.type==='personal'&&IDS.includes(e.id))s.personal=e.id;
 if(e.type==='discover')s.discovery=true;
 if(e.type==='skip'&&demo){
  const inspected=()=>{s.inspected=FARM_WORKSHOPS_INSPECTIONS.map(i=>i.id);clear(s);};
  if(e.id==='inspect'&&['idle','inspecting'].includes(s.phase)){inspected();s.phase='talking';}
  if(e.id==='mill-plan'&&!s.confirmed.includes('mill')){inspected();s.confirmed=['mill'];s.phase='reserving';}
  if(e.id==='mill'&&!s.reports.includes('mill')){inspected();for(const k of STAGES)s[k]=['mill'];s.progress.mill=3;s.phase='talking';}
  if(e.id==='joinery-plan'&&!s.confirmed.includes('joinery')){applyFarmWorkshopsEvent(s,{type:'skip',id:'mill'},true);inspected();s.confirmed=['mill','joinery'];s.phase='reserving';}
  if(e.id==='work'&&!s.reported){inspected();for(const k of STAGES)s[k]=[...IDS];s.progress={mill:3,joinery:3};s.phase='reported';s.reported=true;}
  if(e.id==='reading')s.readings=FARM_WORKSHOPS_READING.map(r=>r.id);
 }
}

export function validateFarmWorkshops(v){
 if(v===undefined)return freshFarmWorkshops();
 const fail=()=>{throw new Error('This Farm Workshops record is invalid. Your current game has not changed.');};
 const phases=['idle','inspecting','talking','reserving','input-ready','input-carrying','producing','output-ready','output-carrying','returning','reported'];
 if(!v||!phases.includes(v.phase)||['heard','supported','replayed','reported','discovery'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.turn)||v.turn<0||v.turn>6||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>30||![null,...IDS].includes(v.personal))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const prefix=a=>{const r=list(a,IDS);if(r.some((id,i)=>id!==IDS[i]))fail();return r;};
 const ordered=Object.fromEntries(STAGES.map(k=>[k,prefix(v[k])]));
 const n=ordered.reports.length,before=['idle','inspecting'].includes(v.phase);
 const inspected=list(v.inspected,FARM_WORKSHOPS_INSPECTIONS.map(i=>i.id));
 if(before&&(Object.values(ordered).some(a=>a.length)||v.turn||v.repetitions)||v.phase==='idle'&&inspected.length||v.phase==='inspecting'&&inspected.length===6||!before&&inspected.length!==6||v.reported!==(v.phase==='reported')||!before&&v.phase!=='reported'&&n>=2)fail();
 const filled=phases.indexOf(v.phase)-3;
 const expected=before?STAGES.map(()=>0):v.phase==='talking'?STAGES.map(()=>n):v.phase==='reported'?STAGES.map(()=>2):STAGES.map((_,i)=>n+(i<=filled?1:0));
 if(STAGES.some((k,i)=>ordered[k].length!==expected[i]))fail();
 if(!v.progress||typeof v.progress!=='object'||Array.isArray(v.progress)||Object.keys(v.progress).some(id=>!IDS.includes(id)))fail();
 const progress=Object.fromEntries(IDS.map(id=>{
  const p=v.progress[id];if(!Number.isInteger(p)||p<0||p>3||ordered.produced.includes(id)&&p!==3||!ordered.placed.includes(id)&&p!==0||ordered.placed.includes(id)&&!ordered.produced.includes(id)&&p>=3)fail();return [id,p];
 }));
 const clock=v.productionMinute??{mill:null,joinery:null};
 if(!clock||typeof clock!=='object'||Array.isArray(clock)||Object.keys(clock).sort().join(',')!=='joinery,mill')fail();
 const productionMinute=Object.fromEntries(IDS.map(id=>{const minute=clock[id];if(minute!==null&&(!Number.isSafeInteger(minute)||minute<0||!ordered.placed.includes(id)))fail();return [id,minute];}));
 const choices=[...new Set(IDS.flatMap((_,i)=>Array.from({length:7},(_,turn)=>farmWorkshopsTurn({reports:IDS.slice(0,i),turn}).choices).flat()))];
 const spec=farmWorkshopsTurn(v),models=list(v.models,spec?.choices||[]),practised=list(v.practised,choices);
 if(before&&practised.length||v.phase!=='talking'&&(v.turn||v.heard||models.length||v.supported||v.replayed)||models.length&&!v.supported||v.supported&&!v.heard||v.replayed&&(!spec?.repeat||!v.heard||!v.repetitions))fail();
 const readings=list(v.readings,FARM_WORKSHOPS_READING.map(r=>r.id)),returns=list(v.returns,RETURNS);
 if(returns.length&&!n)fail();
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!FARM_WORKSHOPS_READING.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>[id,list(a,FARM_WORKSHOPS_READING.find(r=>r.id===id).models)]));
 if(Object.keys(readingModels).length&&!v.reported)fail();
 if(!Array.isArray(v.attempts)||v.attempts.length>60||before&&v.attempts.length)fail();
 const tokens=new Set(),attempts=v.attempts.map(a=>{
  const i=IDS.indexOf(a?.id),step=i<0?null:farmWorkshopsTurn({reports:IDS.slice(0,i),turn:a.turn});
  if(!step||!Number.isInteger(a.turn)||i>n||i===n&&v.phase==='talking'&&a.turn>v.turn||!step.choices.includes(a.selected)||!['selected','written'].includes(a.mode)||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();
  tokens.add(a.token);return {id:a.id,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-workshop-sequencing'};
 });
 return {phase:v.phase,makers:validateFarmWorkshopsMakers(v.makers),productionMinute,inspected,...ordered,progress,turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,reported:v.reported,readings,readingModels,returns,personal:v.personal,discovery:v.discovery,attempts};
}
export function farmWorkshopsObjective(map,s=freshFarmWorkshops(),facts={}){
 if(!['workshopcourt','millroute','farmmill','farmjoinery','workshopseedstore','apprenticehome'].includes(map))return null;
 if(facts.farmWorkshopsPassed)return 'Both finished orders are remembered. Follow the lower eastern court road to Harvest, or revisit the makers or the apprentice’s home.';
 const c=farmWorkshopsCase(s);
 const actions={idle:'Meet the workshop coordinator in the court for two different production orders.',inspecting:'Inspect the wheat stock, plank rack, two work surfaces and both receiving tables.',talking:'Agree the material, source, sequence and destination with the coordinator.',reserving:'Reserve the agreed input at its actual source.', 'input-ready':'Collect the reserved input from its supported source.', 'input-carrying':'Carry the input to the agreed maker’s work surface.',producing:'The maker works with the placed input. The finished output stays separate.', 'output-ready':'Collect the finished output from the maker’s work surface.', 'output-carrying':'Carry the finished output to its agreed receiving table.',returning:'Report the delivered output to the coordinator in the court.'};
 return actions[s.phase]||(s.readings.length<4?'Compare the four complete before/after examples in the apprentice’s home.':'Meet the coordinator for the Workshop word trial.');
}
