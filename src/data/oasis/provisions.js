import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';
const line=(ar,en)=>({ar,en,source:'original fictional stock-substitution exercise; docs/complete-game/provision-lanes.md',review:'pending-native-review'});
export const PROVISIONS_LINES={
 prWant:line('مَا الطَّلَبُ؟','What is the request?'),prCount:line('كَمْ كِيسًا فِي الطَّلَبِ؟','How many bags are in the request?'),
 prRice:line('أُرِيدُ الرُّزَّ.','I would like rice.'),prOnions:line('أُرِيدُ الْبَصَلَ.','I would like onions.'),
 prNoRice:line('لَيْسَ عِنْدِي رُزٌّ. عِنْدِي عَدَسٌ.','I do not have rice. I have lentils.'),prNoOnions:line('لَيْسَ عِنْدِي بَصَلٌ. عِنْدِي بَطَاطِسُ.','I do not have onions. I have potatoes.'),
 prHaveLentils:line('الْعَدَسُ مَوْجُودٌ.','Lentils are available.'),prHaveRice:line('الرُّزُّ مَوْجُودٌ.','Rice is available.'),
 prHavePotatoes:line('الْبَطَاطِسُ مَوْجُودَةٌ.','Potatoes are available.'),prHaveOnions:line('الْبَصَلُ مَوْجُودٌ.','Onions are available.'),
 prOfferLentils:line('هَلِ الْعَدَسُ هُوَ الْبَدِيلُ؟','Are lentils the alternative?'),prOfferPotatoes:line('هَلِ الْبَطَاطِسُ هِيَ الْبَدِيلُ؟','Are potatoes the alternative?'),
 prYesLentils:line('نَعَمْ، أُرِيدُ الْعَدَسَ.','Yes, I would like lentils.'),prYesPotatoes:line('نَعَمْ، أُرِيدُ الْبَطَاطِسَ.','Yes, I would like potatoes.'),
 prTwo:line('أُرِيدُ كِيسَيْنِ.','I would like two bags.'),prFour:line('أُرِيدُ أَرْبَعَةَ أَكْيَاسٍ.','I would like four bags.'),
 prLentilOrder:line('أُرِيدُ كِيسَيْنِ مِنَ الْعَدَسِ.','I would like two bags of lentils.'),prPotatoOrder:line('أُرِيدُ أَرْبَعَةَ أَكْيَاسٍ مِنَ الْبَطَاطِسِ.','I would like four bags of potatoes.'),
};
export const PROVISION_ORDERS=[
 {id:'lentils',map:'provisiongrain',unavailable:'ruzz',available:'adas',stock:3,count:2,image:'stock-grain',request:'prRice',requests:['prRice','prOnions'],shortage:'prNoRice',offer:'prOfferLentils',availability:'prHaveLentils',availabilities:['prHaveRice','prHaveLentils'],accept:'prYesLentils',accepts:['prYesLentils','prYesPotatoes'],quantity:'prTwo',quantities:['prTwo','prFour'],report:'prLentilOrder',reports:['prLentilOrder','prPotatoOrder'],words:['ruzz','adas','kis','badil','mawjud','num_2','num_4']},
 {id:'potatoes',map:'provisiongrocer',unavailable:'basal',available:'batatis',stock:6,count:4,image:'stock-grocer',request:'prOnions',requests:['prRice','prOnions'],shortage:'prNoOnions',offer:'prOfferPotatoes',availability:'prHavePotatoes',availabilities:['prHaveOnions','prHavePotatoes'],accept:'prYesPotatoes',accepts:['prYesLentils','prYesPotatoes'],quantity:'prFour',quantities:['prTwo','prFour'],report:'prPotatoOrder',reports:['prLentilOrder','prPotatoOrder'],words:['basal','batatis','kis','badil','mawjud','num_2','num_4']},
];
export const PROVISION_READING=[
 {id:'two',words:['kis','num_2','num_4'],models:['prFour','prTwo'],answer:'prTwo',hint:'Choose the request for two bags. The complete request changes the bag ending.'},
 {id:'four',words:['kis','num_2','num_4'],models:['prFour','prTwo'],answer:'prFour',hint:'Choose the request for four bags. The bag word becomes plural after this number.'},
 {id:'lentils',words:['ruzz','adas','mawjud'],models:['prHaveLentils','prHaveRice'],answer:'prHaveLentils',hint:'Choose the availability label that matches the grain store.'},
 {id:'potatoes',words:['basal','batatis','mawjud'],models:['prHaveOnions','prHavePotatoes'],answer:'prHavePotatoes',hint:'Choose the availability label that matches the grocer’s stock.'},
];
export const freshProvisions=()=>({phase:'idle',inspected:[],confirmed:[],turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],reserved:[],readings:[],readingModels:{},personal:null,discovery:false,returns:[],attempts:[]});
export const provisionOrder=s=>PROVISION_ORDERS[s.confirmed.length]||null;
export function provisionTurn(s){const a=provisionOrder(s);if(!a)return null;return [
 {prompt:'prWant',answer:a.request,choices:a.requests,cue:'Begin with the food on Rami’s original kitchen list.'},
 {prompt:a.shortage,answer:a.availability,choices:a.availabilities,cue:'The requested food is missing. Check the alternative you saw in this shop.'},
 {prompt:a.offer,answer:'dpRepeat',choices:['shukran','dpRepeat'],repeat:a.offer,cue:'Ask for the alternative question again. Hear the actual question repeat.'},
 {prompt:a.offer,answer:a.accept,choices:a.accepts,cue:'Rami has agreed to this alternative for the kitchen. Confirm that food.'},
 {prompt:'prCount',answer:a.quantity,choices:a.quantities,cue:'Use the quantity on the kitchen plan, keeping some stock at the shop.'},
 {prompt:'prWant',answer:a.report,choices:a.reports,cue:'Put the alternative and its quantity into one complete request.'},
 {prompt:'prWant',answer:a.report,choices:[...a.reports].reverse(),cue:'Confirm the familiar request again. You can write before reopening current help.'},
 ][s.turn]||null;}
export const provisionLine=(id,words)=>PROVISIONS_LINES[id]||DEPARTURE_LINES[id]||words[id];
export const writtenProvisionReply=(s,text,words)=>provisionTurn(s)?.choices.find(id=>normalizeModelReply(provisionLine(id,words)?.ar)===normalizeModelReply(text))||null;
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
const clear=s=>{s.turn=0;s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
export const provisionStock=(s,id)=>{const a=PROVISION_ORDERS.find(a=>a.id===id);return a?a.stock-(s.reserved.includes(id)?a.count:0):null;};
export function applyProvisionEvent(s,e,demo=false){
 if(!e)return;
 if(e.type==='start'&&s.phase==='idle')s.phase='inspecting';
 if(e.type==='inspect'&&['inspecting','talking'].includes(s.phase)&&PROVISION_ORDERS.some(a=>a.id===e.id)){add(s.inspected,e.id);if(s.inspected.length===2)s.phase='talking';}
 const a=provisionOrder(s),spec=provisionTurn(s);
 if(s.phase==='talking'&&a&&spec&&s.inspected.includes(a.id)){
  if(e.type==='hear'&&e.id===a.id&&e.turn===s.turn)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;add(s.models,e.id);if(!demo)add(s.practised,e.id);}
  if(e.type==='replay'&&s.heard&&spec.repeat){s.replayed=true;s.repetitions=Math.min(30,s.repetitions+1);}
  if(e.type==='answer'&&e.id===a.id&&e.turn===s.turn&&s.heard&&spec.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==2||e.mode==='written'&&!demo&&!spec.choices.every(id=>s.practised.includes(id))||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===spec.answer;if(!demo)s.attempts=[...s.attempts,{id:a.id,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-stock-alternative'}].slice(-60);
   if(correct){s.turn++;s.heard=false;s.models=[];s.supported=false;s.replayed=false;if(s.turn===7){s.confirmed.push(a.id);clear(s);if(s.confirmed.length===2)s.phase='reserving';}}else s.supported=true;
  }
 }
 const order=PROVISION_ORDERS.find(a=>a.id===e.id);
 if(e.type==='reserve'&&s.phase==='reserving'&&order&&s.confirmed.includes(e.id)&&e.item===order.available&&e.count===order.count){add(s.reserved,e.id);if(s.reserved.length===2)s.phase='ready';}
 if(e.type==='stock'&&s.phase==='ready')s.phase='stocked';
 if(e.type==='return'&&s.phase==='stocked'&&['lentils','potatoes','kitchen','bread'].includes(e.id))add(s.returns,e.id);
 const r=PROVISION_READING.find(r=>r.id===e.id);
 if(e.type==='reading-model'&&r&&r.models.includes(e.line)){s.readingModels[e.id]??=[];add(s.readingModels[e.id],e.line);}
 if(e.type==='reading'&&r&&s.readingModels[e.id]?.length===2&&e.selected===r.answer)add(s.readings,e.id);
 if(e.type==='personal'&&['adas','batatis'].includes(e.id))s.personal=e.id;
 if(e.type==='discover')s.discovery=true;
 if(e.type==='skip'&&demo){
  if(['inspect','talk','reserve'].includes(e.id)&&!['ready','stocked'].includes(s.phase)){
   s.inspected=['lentils','potatoes'];
   if(e.id==='inspect'&&['idle','inspecting'].includes(s.phase))s.phase='talking';
   if(['talk','reserve'].includes(e.id)){s.confirmed=['lentils','potatoes'];clear(s);s.phase='reserving';}
   if(e.id==='reserve'){s.reserved=['lentils','potatoes'];s.phase='ready';}
  }
  if(e.id==='reading')s.readings=PROVISION_READING.map(r=>r.id);
 }
}
export function validateProvisions(v){
 if(v===undefined)return freshProvisions();const fail=()=>{throw new Error('This Provision Lanes record is invalid. Your current game has not changed.');};
 if(!v||!['idle','inspecting','talking','reserving','ready','stocked'].includes(v.phase)||!Number.isInteger(v.turn)||v.turn<0||v.turn>6||['heard','supported','replayed','discovery'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>30||v.personal!==null&&!['adas','batatis'].includes(v.personal))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||a.length>allowed.length||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const ids=['lentils','potatoes'],inspected=list(v.inspected,ids),confirmed=list(v.confirmed,ids),reserved=list(v.reserved,ids),readings=list(v.readings,PROVISION_READING.map(r=>r.id)),returns=list(v.returns,[...ids,'kitchen','bread']);
 const spec=provisionTurn({...v,confirmed}),models=list(v.models,spec?.choices||[]),choices=[...new Set(PROVISION_ORDERS.flatMap(a=>[...a.requests,...a.availabilities,...a.accepts,...a.quantities,...a.reports])),'dpRepeat','shukran'],practised=list(v.practised,choices);
 const before=['idle','inspecting'].includes(v.phase),after=['reserving','ready','stocked'].includes(v.phase);
 if(confirmed.some((id,i)=>id!==ids[i]||!inspected.includes(id))||v.phase==='idle'&&inspected.length||v.phase==='inspecting'&&inspected.length===2||before&&(confirmed.length||v.turn||v.repetitions||practised.length)||!before&&inspected.length!==2||v.phase==='talking'&&confirmed.length===2||after&&confirmed.length!==2||v.phase!=='talking'&&(v.turn||v.heard||models.length||v.supported||v.replayed)||!after&&reserved.length||v.phase==='reserving'&&reserved.length===2||['ready','stocked'].includes(v.phase)&&reserved.length!==2||returns.length&&v.phase!=='stocked'||models.length&&!v.supported||v.supported&&!v.heard||v.replayed&&(!spec?.repeat||!v.heard||!v.repetitions))fail();
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!PROVISION_READING.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>[id,list(a,PROVISION_READING.find(r=>r.id===id).models)]));
 if(!Array.isArray(v.attempts)||v.attempts.length>60||before&&v.attempts.length)fail();const tokens=new Set();
 const attempts=v.attempts.map(a=>{const index=ids.indexOf(a?.id),step=index<0?null:provisionTurn({confirmed:ids.slice(0,index),turn:a.turn});if(!step||!Number.isInteger(a.turn)||index>confirmed.length||index===confirmed.length&&a.turn>v.turn||!step.choices.includes(a.selected)||!['selected','written'].includes(a.mode)||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();tokens.add(a.token);return {id:a.id,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-stock-alternative'};});
 return {phase:v.phase,inspected,confirmed,turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,reserved,readings,readingModels,personal:v.personal,discovery:v.discovery,returns,attempts};
}
export function provisionsObjective(map,s=freshProvisions(),facts={}){
 if(!['provisionsquare','provisionbread','provisiongrocer','provisiongrain','provisionkitchen','provisionhome'].includes(map))return null;
 if(s.phase==='idle')return 'Meet Rami beside the kitchen plan in the produce square.';
 if(s.phase==='inspecting')return 'Inspect the grain store and grocer’s actual stock.';
 if(s.phase==='talking')return 'Agree on both available alternatives with Rami at the plan bench.';
 if(s.phase==='reserving')return 'Reserve two lentil bags and four potato bags at their shops.';
 if(s.phase==='ready')return 'Confirm the restock with Sanaa in the shared kitchen.';
 if(facts.provisionsPassed)return 'The kitchen plan and trial are remembered. Visit the people or return to the Caravan Market.';
 return s.readings.length<4?'Compare the four short requests and stock labels in the grain store.':'Meet Rami for the Provision Lanes word trial.';
}
