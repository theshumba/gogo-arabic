import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';

const line=(ar,en)=>({ar,en,source:'original fictional fruit sorting exchange; no food safety or preservation claim',review:'pending-native-review'});
export const ORCHARD_LINES={
 ohNeedApples:line('أُرِيدُ التُّفَّاحَ النَّاضِجَ الصُّلْبَ.','I want ripe, firm apples.'),
 ohNeedGrapes:line('أُرِيدُ الْعِنَبَ الطَّرِيَّ الْحُلْوَ.','I want soft, sweet grapes.'),
 ohChooseApples:line('أَخْتَارُ التُّفَّاحَ النَّاضِجَ الصُّلْبَ.','I choose ripe, firm apples.'),
 ohChooseGrapes:line('أَخْتَارُ الْعِنَبَ الطَّرِيَّ الْحُلْوَ.','I choose soft, sweet grapes.'),
 ohWhy:line('لِمَاذَا تَخْتَارِينَ هَذَا؟','Why do you choose this?'),
 ohFirmReason:line('لِأَنَّهُ نَاضِجٌ وَصُلْبٌ.','Because it is ripe and firm.'),
 ohSoftReason:line('لِأَنَّهُ طَرِيٌّ وَحُلْوٌ.','Because it is soft and sweet.'),
 ohAmount:line('مَا الْعَدَدُ؟','What is the number?'),
 ohTwo:line('اِثْنَانِ.','Two.'),
 ohThree:line('ثَلَاثَةٌ.','Three.'),
 ohWhere:line('إِلَى أَيْنَ تَحْمِلِينَ هَذَا؟','Where do you carry this?'),
 ohStore:line('إِلَى الْمَخْزَنِ.','To the store.'),
 ohKitchen:line('إِلَى الْمَطْبَخِ.','To the kitchen.'),
 ohSort:line('مَاذَا تَفْرِزِينَ؟','What do you sort?'),
 ohSortApples:line('أَفْرِزُ التُّفَّاحَ النَّاضِجَ الصُّلْبَ.','I sort ripe, firm apples.'),
 ohSortGrapes:line('أَفْرِزُ الْعِنَبَ الطَّرِيَّ الْحُلْوَ.','I sort soft, sweet grapes.'),
 ohConfirm:line('مَاذَا تَخْتَارِينَ؟','What do you choose?'),
 ohCompareApples:line('هَذَا التُّفَّاحُ كَبِيرٌ.','These apples are big.'),
 ohBigApples:line('أَخْتَارُ التُّفَّاحَ الْكَبِيرَ.','I choose the big apples.'),
 ohSmallApples:line('أَخْتَارُ التُّفَّاحَ الصَّغِيرَ.','I choose the small apples.'),
 ohCompareTaste:line('هَذَا الْعِنَبُ حُلْوٌ.','These grapes are sweet.'),
 ohSweetGrapes:line('أَخْتَارُ الْعِنَبَ الْحُلْوَ.','I choose the sweet grapes.'),
 ohSourPoms:line('أَخْتَارُ الرُّمَّانَ الْحَامِضَ.','I choose the sour pomegranates.'),
 ohCardApple:line('أَخْتَارُ التُّفَّاحَ.','I choose apples.'),
 ohCardGrape:line('أَخْتَارُ الْعِنَبَ.','I choose grapes.'),
};

// Stocks count filled baskets, not individual units of collective fruit nouns.
export const ORCHARD_LOTS=[
 {id:'firm-apples',fruit:'tuffah',qualities:['nadij','sulb','kabir','color_red'],stock:3},
 {id:'soft-apples',fruit:'tuffah',qualities:['nadij','tari','saghir','color_green'],stock:2},
 {id:'sweet-grapes',fruit:'inab',qualities:['nadij','tari','hulw'],stock:4},
 {id:'sour-pomegranates',fruit:'rumman',qualities:['nadij','sulb','hamidTaste'],stock:2},
];
export const ORCHARD_ORDERS=[
 {id:'store',lot:'firm-apples',quantity:2,destination:'fruitstore',request:'ohNeedApples',choice:'ohChooseApples',reason:'ohFirmReason',number:'ohTwo',place:'ohStore',sorting:'ohSortApples',cue:'The store display needs two baskets of ripe, firm apples.'},
 {id:'kitchen',lot:'sweet-grapes',quantity:3,destination:'preservingkitchen',request:'ohNeedGrapes',choice:'ohChooseGrapes',reason:'ohSoftReason',number:'ohThree',place:'ohKitchen',sorting:'ohSortGrapes',cue:'The shared fruit bowl needs three baskets of soft, sweet grapes.'},
];
export const ORCHARD_INSPECTIONS=[...ORCHARD_LOTS.map(l=>l.id),'store-bench','kitchen-bench'];
export const ORCHARD_TALK_WORDS=['tuffah','inab','nadij','sulb','tari','hulw','akhtar','afriz','salla','num_2','num_3'];
export const ORCHARD_READING=[
 {id:'size',prompt:'ohCompareApples',models:['ohBigApples','ohSmallApples'],answer:'ohBigApples',words:['tuffah','kabir','saghir','akhtar'],hint:'The displayed apples are big. Match that size in the complete reply.'},
 {id:'taste',prompt:'ohCompareTaste',models:['ohSweetGrapes','ohSourPoms'],answer:'ohSweetGrapes',words:['inab','rumman','hulw','hamidTaste','akhtar'],hint:'The displayed grapes are sweet. Compare fruit and taste together.'},
 {id:'firm',prompt:'ohNeedApples',models:['ohFirmReason','ohSoftReason'],answer:'ohFirmReason',words:['nadij','sulb','tari','hulw'],hint:'This request is for ripe, firm apples. Give the matching reason.'},
 {id:'soft',prompt:'ohNeedGrapes',models:['ohSortApples','ohSortGrapes'],answer:'ohSortGrapes',words:['tuffah','inab','tari','hulw','afriz'],hint:'This request is for soft, sweet grapes. Match what you sort.'},
];
export const freshOrchard=()=>({phase:'idle',inspected:[],confirmed:[],turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],allocations:[],carried:null,delivered:[],reports:[],reported:false,readings:[],readingModels:{},returns:[],personal:null,discovery:false,attempts:[]});
export const orchardOrder=s=>ORCHARD_ORDERS[s.reports.length]||null;
export function orchardTurn(s){
 const o=orchardOrder(s);if(!o)return null;
 return [
  {prompt:o.request,answer:o.choice,choices:['ohChooseApples','ohChooseGrapes'],cue:o.cue},
  {prompt:'ohWhy',answer:o.reason,choices:['ohFirmReason','ohSoftReason'],cue:'Explain the qualities needed for this request.'},
  {prompt:'ohAmount',answer:o.number,choices:['ohTwo','ohThree'],cue:o.cue},
  {prompt:o.request,answer:'dpRepeat',choices:['shukran','dpRepeat'],repeat:o.request,cue:'Ask to hear the actual request again.'},
  {prompt:'ohWhere',answer:o.place,choices:['ohStore','ohKitchen'],cue:o.cue},
  {prompt:'ohSort',answer:o.sorting,choices:['ohSortApples','ohSortGrapes'],cue:'Name the fruit and qualities you will sort.'},
  {prompt:'ohConfirm',answer:o.choice,choices:['ohChooseApples','ohChooseGrapes'],cue:'Use the choice practised earlier, before current answer help if you can.'},
 ][s.turn]||null;
}
export const orchardLine=(id,words)=>ORCHARD_LINES[id]||DEPARTURE_LINES[id]||words?.[id];
export const writtenOrchardReply=(s,text,words)=>orchardTurn(s)?.choices.find(id=>normalizeModelReply(orchardLine(id,words)?.ar)===normalizeModelReply(text))||null;
export const orchardAvailable=(s,lot)=>Math.max(0,(ORCHARD_LOTS.find(l=>l.id===lot)?.stock||0)-s.allocations.filter(a=>a.lot===lot).reduce((n,a)=>n+a.quantity,0));
export const orchardPacked=s=>s.phase==='packed'?s.allocations.at(-1):null;
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
const clearTurn=s=>{s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
const clear=s=>{s.turn=0;clearTurn(s);};
export function applyOrchardEvent(s,e,demo=false){
 if(!e)return;
 if(e.type==='start'&&s.phase==='idle')s.phase='inspecting';
 if(e.type==='inspect'&&s.phase==='inspecting'&&ORCHARD_INSPECTIONS.includes(e.id)){
  add(s.inspected,e.id);if(s.inspected.length===6)s.phase='talking';
 }
 const o=orchardOrder(s),spec=orchardTurn(s);
 if(s.phase==='talking'&&o&&spec){
  if(e.type==='hear'&&e.id===o.id&&e.turn===s.turn)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;add(s.models,e.id);if(!demo)add(s.practised,e.id);}
  if(e.type==='replay'&&s.heard&&spec.repeat){s.replayed=true;s.repetitions=Math.min(30,s.repetitions+1);}
  if(e.type==='answer'&&e.id===o.id&&e.turn===s.turn&&s.heard&&spec.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==2||e.mode==='written'&&!demo&&!spec.choices.every(id=>s.practised.includes(id))||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===spec.answer;
   if(!demo)s.attempts=[...s.attempts,{id:o.id,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-fruit-selection-and-sorting'}].slice(-60);
   if(correct){s.turn++;clearTurn(s);if(s.turn===7){add(s.confirmed,o.id);clear(s);s.phase='sorting';}}else s.supported=true;
  }
 }
 if(e.type==='allocate'&&s.phase==='sorting'&&e.id===o.id&&e.lot===o.lot&&e.quantity===o.quantity&&orchardAvailable(s,e.lot)>=e.quantity){
  s.allocations.push({id:o.id,lot:o.lot,quantity:o.quantity});s.phase='packed';
 }
 if(e.type==='load'&&s.phase==='packed'&&e.id===o.id){s.carried={...orchardPacked(s)};s.phase='carrying';}
 if(e.type==='deliver'&&s.phase==='carrying'&&s.carried?.id===o.id&&e.id===o.id&&e.destination===o.destination){add(s.delivered,o.id);s.carried=null;s.phase='returning';}
 if(e.type==='report'&&s.phase==='returning'&&e.id===o.id){add(s.reports,o.id);clear(s);s.phase=s.reports.length===2?'reported':'talking';s.reported=s.phase==='reported';}
 if(e.type==='return'&&s.delivered.length&&['sorter','store','kitchen','path'].includes(e.id))add(s.returns,e.id);
 const r=ORCHARD_READING.find(r=>r.id===e.id);
 if(e.type==='reading-model'&&r&&r.models.includes(e.line)){s.readingModels[e.id]??=[];add(s.readingModels[e.id],e.line);}
 if(e.type==='reading'&&r&&s.readingModels[e.id]?.length===2&&e.selected===r.answer)add(s.readings,e.id);
 if(e.type==='personal'&&['apples','grapes'].includes(e.id))s.personal=e.id;
 if(e.type==='discover')s.discovery=true;
 if(e.type==='skip'&&demo){
  if(e.id==='inspect'&&['idle','inspecting'].includes(s.phase)){s.inspected=[...ORCHARD_INSPECTIONS];s.phase='talking';clear(s);}
  if(e.id==='store-plan'&&!s.confirmed.includes('store')){s.inspected=[...ORCHARD_INSPECTIONS];s.confirmed=['store'];s.phase='sorting';clear(s);}
  if(e.id==='store'&&!s.reports.includes('store')){s.inspected=[...ORCHARD_INSPECTIONS];s.confirmed=['store'];s.allocations=[{id:'store',lot:'firm-apples',quantity:2}];s.carried=null;s.delivered=['store'];s.reports=['store'];s.phase='talking';clear(s);}
  if(e.id==='kitchen-plan'&&!s.confirmed.includes('kitchen')){applyOrchardEvent(s,{type:'skip',id:'store'},true);s.confirmed=['store','kitchen'];s.phase='sorting';clear(s);}
  if(e.id==='work'&&!s.reported){s.inspected=[...ORCHARD_INSPECTIONS];s.confirmed=['store','kitchen'];s.allocations=ORCHARD_ORDERS.map(({id,lot,quantity})=>({id,lot,quantity}));s.carried=null;s.delivered=['store','kitchen'];s.reports=['store','kitchen'];s.phase='reported';s.reported=true;clear(s);}
  if(e.id==='reading')s.readings=ORCHARD_READING.map(r=>r.id);
 }
}

export function validateOrchard(v){
 if(v===undefined)return freshOrchard();
 const fail=()=>{throw new Error('This Orchard work record is invalid. Your current game has not changed.');};
 const phases=['idle','inspecting','talking','sorting','packed','carrying','returning','reported'];
 if(!v||!phases.includes(v.phase)||['heard','supported','replayed','reported','discovery'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.turn)||v.turn<0||v.turn>6||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>30||![null,'apples','grapes'].includes(v.personal))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const ids=ORCHARD_ORDERS.map(o=>o.id);
 const prefix=a=>{const result=list(a,ids);if(result.some((id,i)=>id!==ids[i]))fail();return result;};
 const inspected=list(v.inspected,ORCHARD_INSPECTIONS),confirmed=prefix(v.confirmed),delivered=prefix(v.delivered),reports=prefix(v.reports);
 const choices=[...new Set(ORCHARD_ORDERS.flatMap((o,i)=>Array.from({length:7},(_,turn)=>orchardTurn({reports:ids.slice(0,i),turn}).choices).flat()))];
 const practised=list(v.practised,choices),spec=orchardTurn(v),models=list(v.models,spec?.choices||[]);
 const before=['idle','inspecting'].includes(v.phase);
 if(before&&(confirmed.length||delivered.length||reports.length||v.turn||v.repetitions||practised.length)||v.phase==='idle'&&inspected.length||v.phase==='inspecting'&&inspected.length===6||!before&&inspected.length!==6||v.reported!==(v.phase==='reported')||v.phase!=='talking'&&(v.turn||v.heard||models.length||v.supported||v.replayed)||models.length&&!v.supported||v.supported&&!v.heard||v.replayed&&(!spec?.repeat||!v.heard||!v.repetitions))fail();
 if(!Array.isArray(v.allocations)||v.allocations.length>2)fail();
 const allocations=v.allocations.map((a,i)=>{const o=ORCHARD_ORDERS[i];if(!a||a.id!==o.id||a.lot!==o.lot||a.quantity!==o.quantity)fail();return {id:a.id,lot:a.lot,quantity:a.quantity};});
 const n=reports.length,c=confirmed.length,a=allocations.length,d=delivered.length;
 if(before&&(c||a||d||n)||n>d||d>a||a>c)fail();
 if(v.phase==='talking'&&(n>=2||c!==n||a!==n||d!==n))fail();
 if(v.phase==='sorting'&&(n>=2||c!==n+1||a!==n||d!==n))fail();
 if(['packed','carrying'].includes(v.phase)&&(n>=2||c!==n+1||a!==n+1||d!==n))fail();
 if(v.phase==='returning'&&(n>=2||c!==n+1||a!==n+1||d!==n+1))fail();
 if(v.phase==='reported'&&(n!==2||c!==2||a!==2||d!==2))fail();
 const expected=v.phase==='carrying'?allocations.at(-1):null;
 if(expected?(!v.carried||v.carried.id!==expected.id||v.carried.lot!==expected.lot||v.carried.quantity!==expected.quantity):v.carried!==null)fail();
 const readings=list(v.readings,ORCHARD_READING.map(r=>r.id)),returns=list(v.returns,['sorter','store','kitchen','path']);
 if(returns.length&&!d)fail();
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!ORCHARD_READING.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>[id,list(a,ORCHARD_READING.find(r=>r.id===id).models)]));
 if(!Array.isArray(v.attempts)||v.attempts.length>60||before&&v.attempts.length)fail();
 const tokens=new Set(),attempts=v.attempts.map(a=>{
  const index=ids.indexOf(a?.id),step=index<0?null:orchardTurn({reports:ids.slice(0,index),turn:a.turn});
  if(!step||!Number.isInteger(a.turn)||index>n||index===c&&a.turn>v.turn||!step.choices.includes(a.selected)||!['selected','written'].includes(a.mode)||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();
  tokens.add(a.token);return {id:a.id,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-fruit-selection-and-sorting'};
 });
 return {phase:v.phase,inspected,confirmed,turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,allocations,carried:expected?{...expected}:null,delivered,reports,reported:v.reported,readings,readingModels,returns,personal:v.personal,discovery:v.discovery,attempts};
}
export function orchardObjective(map,s=freshOrchard(),facts={}){
 if(!['orchardgate','fruitpath','sortingyard','fruitstore','preservingkitchen','orchardhome'].includes(map))return null;
 if(facts.orchardPassed)return 'The two sorted batches are remembered. Follow the lower eastern fruit-path branch to the keeper’s yard, or return to Salih.';
 if(s.phase==='idle')return 'Meet Salih at the sorting yard for two different fruit requests.';
 if(s.phase==='inspecting')return 'Inspect the four fruit batches and both destination benches.';
 if(s.phase==='talking')return 'Hear Salih’s current request and compare the fruit, qualities, number and destination.';
 if(s.phase==='sorting')return 'Choose the matching batch and reserve the agreed number of baskets at its bench.';
 if(s.phase==='packed')return 'Collect the reserved basket batch from the packing bench.';
 if(s.phase==='carrying')return 'Carry this batch to the agreed receiving bench. The other destination cannot consume it.';
 if(s.phase==='returning')return 'Report the delivered batch to Salih at the sorting yard.';
 return s.readings.length<4?'Compare Dalia’s four complete fruit-selection examples in the orchard home.':'Meet Salih for the Orchard word trial.';
}
