import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';
const line=(ar,en)=>({ar,en,source:'original fictional daily-routine exchange; docs/complete-game/farm-village-next-addition.md',review:'pending-native-review'});
export const FARM_VILLAGE_LINES={
 fvFirst:line('مَا الْخُطْوَةُ الْأُولَى؟','What is the first step?'),fvNext:line('مَاذَا تَعْمَلُ بَعْدَ ذَلِكَ؟','What do you do after that?'),fvWhere:line('أَيْنَ تَعْمَلُ؟','Where do you work?'),fvCount:line('كَمْ سَلَّةً تَحْمِلُ؟','How many baskets do you carry?'),
 fvWash:line('أَغْسِلُ السَّلَّةَ.','I wash the basket.'),fvSow:line('أَزْرَعُ فِي الْحَقْلِ.','I sow in the field.'),fvCollect:line('أَجْمَعُ الْجَزَرَ.','I collect the carrots.'),fvCarry:line('أَحْمِلُ السَّلَّةَ.','I carry the basket.'),fvRest:line('أَرْتَاحُ فِي الْبَيْتِ.','I rest at home.'),
 fvField:line('أَعْمَلُ فِي الْحَقْلِ.','I work in the field.'),fvKitchen:line('أَعْمَلُ فِي الْمَطْبَخِ.','I work in the kitchen.'),
 fvOne:line('أَحْمِلُ سَلَّةً وَاحِدَةً.','I carry one basket.'),fvTwo:line('أَحْمِلُ سَلَّتَيْنِ.','I carry two baskets.'),
 fvGrowerPlan:line('أَغْسِلُ السَّلَّةَ، ثُمَّ أَزْرَعُ فِي الْحَقْلِ.','I wash the basket, then I sow in the field.'),fvCookPlan:line('أَجْمَعُ الْجَزَرَ، ثُمَّ أَحْمِلُ السَّلَّةَ إِلَى الْمَطْبَخِ.','I collect the carrots, then I carry the basket to the kitchen.'),
 fvMorning:line('أَعْمَلُ فِي الصَّبَاحِ.','I work in the morning.'),fvEvening:line('أَرْتَاحُ فِي الْمَسَاءِ.','I rest in the evening.'),fvBegin:line('أَبْدَأُ بِغَسْلِ السَّلَّةِ.','I begin by washing the basket.'),
};
export const FARM_VILLAGE_ORDERS=[
 {id:'grower',person:'Naim',map:'farmsquare',first:'fvWash',firstChoices:['fvCollect','fvWash'],where:'fvField',next:'fvSow',nextChoices:['fvRest','fvSow'],plan:'fvGrowerPlan'},
 {id:'cook',person:'Samah',map:'farmkitchen',first:'fvCollect',firstChoices:['fvCollect','fvWash'],where:'fvKitchen',next:'fvCarry',nextChoices:['fvCarry','fvSow'],plan:'fvCookPlan'},
];
export const FARM_VILLAGE_TALK_WORDS=['aamal','abda','aghsil','azra','ajma','ahmil','artah','haql','salla','jazar','num_2','tartib','khutwa'];
export const FARM_VILLAGE_READING=[
 {id:'washing',models:['fvCollect','fvWash'],answer:'fvWash',words:['aghsil','ajma','salla'],hint:'Choose the action at the shed’s basket basin.'},
 {id:'sowing',models:['fvSow','fvRest'],answer:'fvSow',words:['azra','artah','haql'],hint:'Choose the action that changes the prepared seed beds.'},
 {id:'carrying',models:['fvOne','fvTwo'],answer:'fvTwo',words:['ahmil','num_2','salla'],hint:'Choose the two-basket quantity for the kitchen.'},
 {id:'evening',models:['fvMorning','fvEvening'],answer:'fvEvening',words:['aamal','artah','sabahTime','masa'],hint:'Choose the evening routine on Rahma’s card.'},
];
export const freshFarmVillage=()=>({phase:'idle',inspected:[],confirmed:[],turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],washed:false,sown:[],harvested:[],carried:false,stocked:false,prepared:false,readings:[],readingModels:{},returns:[],personal:null,discovery:false,attempts:[]});
export const farmVillageOrder=s=>FARM_VILLAGE_ORDERS[s.confirmed.length]||null;
export function farmVillageTurn(s){const order=farmVillageOrder(s);if(!order)return null;return [
 {prompt:'fvFirst',answer:order.first,choices:order.firstChoices,cue:order.id==='grower'?'Begin with the two dirty baskets you inspected at the shed.':'The mature carrots are separate from the newly sown beds. Begin with those ready portions.'},
 {prompt:'fvWhere',answer:order.where,choices:['fvKitchen','fvField'],cue:order.id==='grower'?'Naim’s prepared beds are in Field Lane.':'Samah’s preparation counter is in the village kitchen.'},
 {prompt:order.plan,answer:'dpRepeat',choices:['shukran','dpRepeat'],repeat:order.plan,cue:'Ask for the actual plan again, and hear it repeat.'},
 {prompt:'fvNext',answer:order.next,choices:order.nextChoices,cue:order.id==='grower'?'After washing, use the two prepared beds.':'After collecting both mature portions, carry them to the preparation counter.'},
 {prompt:'fvCount',answer:'fvTwo',choices:['fvTwo','fvOne'],cue:'There are two baskets in this finite routine.'},
 {prompt:'fvFirst',answer:order.plan,choices:['fvGrowerPlan','fvCookPlan'],cue:'Put this person’s first action and next action into one familiar plan.'},
 {prompt:'fvFirst',answer:order.plan,choices:['fvCookPlan','fvGrowerPlan'],cue:'Confirm the same practised routine. You can write before reopening current help.'},
 ][s.turn]||null;}
export const farmVillageLine=(id,words)=>FARM_VILLAGE_LINES[id]||DEPARTURE_LINES[id]||words[id];
export const writtenFarmVillageReply=(s,text,words)=>farmVillageTurn(s)?.choices.find(id=>normalizeModelReply(farmVillageLine(id,words)?.ar)===normalizeModelReply(text))||null;
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
const clear=s=>{s.turn=0;s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
export const farmVillageSeedStock=s=>2-s.sown.length;
export const farmVillageMatureStock=s=>2-s.harvested.length;
export const farmVillageEmptyBaskets=s=>s.washed?2-s.harvested.length:0;
export const farmVillageOutput=s=>s.carried||s.stocked?0:s.harvested.length;
export function applyFarmVillageEvent(s,e,demo=false){
 if(!e)return;
 if(e.type==='start'&&s.phase==='idle')s.phase='inspecting';
 if(e.type==='inspect'&&s.phase==='inspecting'&&['wash','seeds','prepared','mature'].includes(e.id)){add(s.inspected,e.id);if(s.inspected.length===4)s.phase='talking';}
 const order=farmVillageOrder(s),spec=farmVillageTurn(s);
 if(s.phase==='talking'&&order&&spec){
  if(e.type==='hear'&&e.id===order.id&&e.turn===s.turn)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;add(s.models,e.id);if(!demo)add(s.practised,e.id);}
  if(e.type==='replay'&&s.heard&&spec.repeat){s.replayed=true;s.repetitions=Math.min(30,s.repetitions+1);}
  if(e.type==='answer'&&e.id===order.id&&e.turn===s.turn&&s.heard&&spec.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==2||e.mode==='written'&&!demo&&!spec.choices.every(id=>s.practised.includes(id))||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===spec.answer;if(!demo)s.attempts=[...s.attempts,{id:order.id,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-daily-routine'}].slice(-60);
   if(correct){s.turn++;s.heard=false;s.models=[];s.supported=false;s.replayed=false;if(s.turn===7){s.confirmed.push(order.id);clear(s);s.phase=order.id==='grower'?'growing':'gathering';}}else s.supported=true;
  }
 }
 if(e.type==='wash'&&s.phase==='growing'&&e.count===2)s.washed=true;
 if(e.type==='sow'&&s.phase==='growing'&&s.washed&&['north','south'].includes(e.id)&&e.count===1){add(s.sown,e.id);if(s.sown.length===2)s.phase='talking';}
 if(e.type==='harvest'&&s.phase==='gathering'&&['north','south'].includes(e.id)&&e.count===1)add(s.harvested,e.id);
 if(e.type==='load'&&s.phase==='gathering'&&s.harvested.length===2&&e.count===2){s.carried=true;s.phase='carrying';}
 if(e.type==='stock'&&s.phase==='carrying'&&e.count===2&&e.destination==='kitchen'){s.carried=false;s.stocked=true;s.phase='stocked';}
 if(e.type==='prepare'&&s.phase==='stocked'){s.prepared=true;s.phase='prepared';}
 if(e.type==='report'&&s.phase==='prepared')s.phase='reported';
 if(e.type==='return'&&['prepared','reported'].includes(s.phase)&&['grower','shed','field','kitchen'].includes(e.id))add(s.returns,e.id);
 const r=FARM_VILLAGE_READING.find(r=>r.id===e.id);
 if(e.type==='reading-model'&&r&&r.models.includes(e.line)){s.readingModels[e.id]??=[];add(s.readingModels[e.id],e.line);}
 if(e.type==='reading'&&r&&s.readingModels[e.id]?.length===2&&e.selected===r.answer)add(s.readings,e.id);
 if(e.type==='personal'&&['morning','evening'].includes(e.id))s.personal=e.id;
 if(e.type==='discover')s.discovery=true;
 if(e.type==='skip'&&demo){
  if(e.id==='inspect'&&['idle','inspecting'].includes(s.phase)){s.inspected=['wash','seeds','prepared','mature'];s.phase='talking';clear(s);}
  if(e.id==='grower'&&!s.confirmed.includes('grower')){s.inspected=['wash','seeds','prepared','mature'];s.confirmed=['grower'];s.phase='growing';clear(s);}
  if(e.id==='sow'&&!s.confirmed.includes('cook')){s.inspected=['wash','seeds','prepared','mature'];s.confirmed=['grower'];s.washed=true;s.sown=['north','south'];s.phase='talking';clear(s);}
  if(e.id==='cook'&&!s.confirmed.includes('cook')){s.inspected=['wash','seeds','prepared','mature'];s.confirmed=['grower','cook'];s.washed=true;s.sown=['north','south'];s.phase='gathering';clear(s);}
  if(e.id==='work'&&!['prepared','reported'].includes(s.phase)){s.inspected=['wash','seeds','prepared','mature'];s.confirmed=['grower','cook'];s.washed=true;s.sown=['north','south'];s.harvested=['north','south'];s.carried=false;s.stocked=true;s.prepared=true;s.phase='prepared';clear(s);}
  if(e.id==='reading')s.readings=FARM_VILLAGE_READING.map(r=>r.id);
 }
}
export function validateFarmVillage(v){
 if(v===undefined)return freshFarmVillage();const fail=()=>{throw new Error('This Farm Village record is invalid. Your current game has not changed.');};
 const phases=['idle','inspecting','talking','growing','gathering','carrying','stocked','prepared','reported'];
 if(!v||!phases.includes(v.phase)||!Number.isInteger(v.turn)||v.turn<0||v.turn>6||['heard','supported','replayed','washed','carried','stocked','prepared','discovery'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>30||v.personal!==null&&!['morning','evening'].includes(v.personal))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||a.length>allowed.length||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const inspected=list(v.inspected,['wash','seeds','prepared','mature']),confirmed=list(v.confirmed,['grower','cook']),sown=list(v.sown,['north','south']),harvested=list(v.harvested,['north','south']),returns=list(v.returns,['grower','shed','field','kitchen']),readings=list(v.readings,FARM_VILLAGE_READING.map(r=>r.id));
 const spec=farmVillageTurn(v),models=list(v.models,spec?.choices||[]),choices=[...new Set(FARM_VILLAGE_ORDERS.flatMap(o=>[...o.firstChoices,o.where,...o.nextChoices,o.plan])),'fvOne','fvTwo','fvKitchen','fvField','dpRepeat','shukran'],practised=list(v.practised,choices);
 const before=['idle','inspecting'].includes(v.phase),after=['gathering','carrying','stocked','prepared','reported'].includes(v.phase);
 if(confirmed.some((id,i)=>id!==['grower','cook'][i])||v.phase==='idle'&&inspected.length||v.phase==='inspecting'&&inspected.length===4||before&&(confirmed.length||v.turn||v.repetitions||practised.length||v.washed||sown.length||harvested.length)||!before&&inspected.length!==4||v.phase==='talking'&&confirmed.length===2||v.phase==='growing'&&(confirmed.length!==1||sown.length===2)||after&&confirmed.length!==2||v.phase==='talking'&&confirmed.length===1&&(!v.washed||sown.length!==2)||sown.length&&!v.washed||v.washed&&!confirmed.length||!after&&harvested.length||after&&(!v.washed||sown.length!==2)||v.phase!=='talking'&&(v.turn||v.heard||models.length||v.supported||v.replayed)||models.length&&!v.supported||v.supported&&!v.heard||v.replayed&&(!spec?.repeat||!v.heard||!v.repetitions)||v.carried!==(v.phase==='carrying')||['carrying','stocked','prepared','reported'].includes(v.phase)&&harvested.length!==2||v.stocked!==['stocked','prepared','reported'].includes(v.phase)||v.prepared!==['prepared','reported'].includes(v.phase)||returns.length&&!v.prepared)fail();
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!FARM_VILLAGE_READING.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>[id,list(a,FARM_VILLAGE_READING.find(r=>r.id===id).models)]));
 if(!Array.isArray(v.attempts)||v.attempts.length>60||before&&v.attempts.length)fail();const tokens=new Set();
 const attempts=v.attempts.map(a=>{const index=['grower','cook'].indexOf(a?.id),step=index<0?null:farmVillageTurn({confirmed:['grower','cook'].slice(0,index),turn:a.turn});if(!step||!Number.isInteger(a.turn)||index>confirmed.length||index===confirmed.length&&a.turn>v.turn||!step.choices.includes(a.selected)||!['selected','written'].includes(a.mode)||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();tokens.add(a.token);return {id:a.id,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-daily-routine'};});
 return {phase:v.phase,inspected,confirmed,turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,washed:v.washed,sown,harvested,carried:v.carried,stocked:v.stocked,prepared:v.prepared,readings,readingModels,returns,personal:v.personal,discovery:v.discovery,attempts};
}
export function farmVillageObjective(map,s=freshFarmVillage(),facts={}){
 if(!['farmsquare','fieldlane','farmhouse','farmkitchen','toolshed','farmneighbour'].includes(map))return null;
 if(s.phase==='idle')return 'Meet Naim beside the routine desk in Farm Square.';
 if(s.phase==='inspecting')return 'Inspect the basket basin and seed supply in the shed, then both kinds of crop bed in Field Lane.';
 if(s.phase==='talking')return s.confirmed.length?'Samah waits in the village kitchen to explain the mature-crop routine.':'Agree Naim’s first action and next action at the square desk.';
 if(s.phase==='growing')return !s.washed?'Wash the two baskets at the shed’s supported basin.':'Sow one seed portion in each prepared Field Lane bed. The mature crop stays separate.';
 if(s.phase==='gathering')return s.harvested.length<2?'Collect one basket portion from each already mature task bed.':'Load the two baskets from the field’s packing platform.';
 if(s.phase==='carrying')return 'Carry the two baskets to Samah’s kitchen preparation counter.';
 if(s.phase==='stocked')return 'Ask Samah to prepare the shared meal from the two delivered portions.';
 if(s.phase==='prepared')return 'Report the completed routine to Naim in Farm Square.';
 if(facts.farmVillagePassed)return 'The routine and word trial are remembered. Field Lane’s eastern path now leads to Canal Junction. Revisit the beds, kitchen and neighbours, or return to the Marketplace.';
 return s.readings.length<4?'Compare Ashraf’s four supported routine examples in the neighbour’s home.':'Meet Naim for the Farm Village word trial.';
}
