import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';
const line=(ar,en)=>({ar,en,source:'original fictional consignment exercise; docs/complete-game/caravan-market.md',review:'pending-native-review'});
export const MARKET_ARRIVAL_LINES={
 maWhose:line('لِمَنْ هٰذَا الطَّلَبُ؟','Whose request is this?'),maCount:line('كَمْ طَرْدًا فِي هٰذَا الطَّلَبِ؟','How many parcels are in this request?'),
 maWhere:line('أَيْنَ الْمُسْتَلِمُ؟','Where is the recipient?'),maConfirm:line('مَا الطَّلَبُ؟','What is the request?'),
 maUsama:line('هٰذَا الطَّلَبُ لِأُسَامَةَ.','This request is for Usama.'),maKamal:line('هٰذَا الطَّلَبُ لِكَمَالٍ.','This request is for Kamal.'),
 maThree:line('فِي هٰذَا الطَّلَبِ ثَلَاثَةُ طُرُودٍ.','There are three parcels in this request.'),maFive:line('فِي هٰذَا الطَّلَبِ خَمْسَةُ طُرُودٍ.','There are five parcels in this request.'),
 maHouse:line('الْمُسْتَلِمُ فِي الْبَيْتِ.','The recipient is in the house.'),maWarehouse:line('الْمُسْتَلِمُ فِي الْمُسْتَوْدَعِ.','The recipient is in the warehouse.'),
 maUsamaReport:line('هٰذَا الطَّلَبُ لِأُسَامَةَ. فِيهِ ثَلَاثَةُ طُرُودٍ.','This request is for Usama. It contains three parcels.'),
 maKamalReport:line('هٰذَا الطَّلَبُ لِكَمَالٍ. فِيهِ خَمْسَةُ طُرُودٍ.','This request is for Kamal. It contains five parcels.'),
 maThreeShort:line('ثَلَاثَةُ طُرُودٍ','three parcels'),maFiveShort:line('خَمْسَةُ طُرُودٍ','five parcels'),
 maTrader:line('هٰذَا تَاجِرٌ.','This is a trader.'),maCustomer:line('هٰذَا زَبُونٌ.','This is a customer.'),
 maBlue:line('هٰذَا طَرْدٌ أَزْرَقُ.','This is a blue parcel.'),maRed:line('هٰذَا طَرْدٌ أَحْمَرُ.','This is a red parcel.'),
};
export const MARKET_ORDERS=[
 {id:'usama',name:'Usama’s guest-house request',map:'marketcaravanserai',image:'order-usama',count:3,owner:'maUsama',owners:['maKamal','maUsama'],quantity:'maThree',quantities:['maThree','maFive'],place:'maHouse',places:['maWarehouse','maHouse'],report:'maUsamaReport',reports:['maUsamaReport','maKamalReport'],words:['talab','tard','mustalim','kam','num_3','num_5','bayt','mustawda','shukran']},
 {id:'kamal',name:'Kamal’s warehouse request',map:'markettraderhome',image:'order-kamal',count:5,owner:'maKamal',owners:['maKamal','maUsama'],quantity:'maFive',quantities:['maThree','maFive'],place:'maWarehouse',places:['maWarehouse','maHouse'],report:'maKamalReport',reports:['maUsamaReport','maKamalReport'],words:['talab','tard','mustalim','kam','num_3','num_5','bayt','mustawda','shukran']},
];
export const MARKET_READING=[
 {id:'three',words:['tard','num_3','num_5'],models:['maFiveShort','maThreeShort'],answer:'maThreeShort',hint:'Choose the short label for Usama’s three parcels. The number comes before the plural parcel word.'},
 {id:'five',words:['tard','num_3','num_5'],models:['maFiveShort','maThreeShort'],answer:'maFiveShort',hint:'Choose the short label for Kamal’s five parcels. The ending changes when the number joins the parcel word.'},
 {id:'customer',words:['tajir','zabun'],models:['maTrader','maCustomer'],answer:'maCustomer',hint:'Choose the line that describes a customer.'},
 {id:'warehouse',words:['mustalim','mustawda','bayt'],models:['maWarehouse','maHouse'],answer:'maWarehouse',hint:'Choose the line that places the recipient in the warehouse.'},
];
export const freshMarketArrival=()=>({phase:'idle',inspected:[],loaded:false,balanced:false,confirmed:[],turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],sorted:[],readings:[],readingModels:{},mark:null,discovery:false,returns:[],attempts:[]});
export const marketOrder=s=>MARKET_ORDERS[s.confirmed.length]||null;
export function marketArrivalTurn(s){const a=marketOrder(s);if(!a)return null;return [
 {prompt:'maWhose',answer:'dpRepeat',choices:['dpRepeat','shukran'],repeat:'maWhose',cue:'Ask Nawal to repeat the question. Listen to it again.'},
 {prompt:'maWhose',answer:a.owner,choices:a.owners,cue:'Name the person whose request you visited.'},
 {prompt:'maCount',answer:a.quantity,choices:a.quantities,cue:'Check the dots on this person’s request card.'},
 {prompt:'maWhere',answer:a.place,choices:a.places,cue:'Confirm where this recipient will receive the parcels.'},
 {prompt:'maConfirm',answer:a.report,choices:a.reports,cue:'Confirm the owner and quantity together using the models.'},
 {prompt:'maConfirm',answer:a.report,choices:[...a.reports].reverse(),cue:'Confirm the familiar request again. You can write before reopening current help.'},
 ][s.turn]||null;}
export const marketArrivalLine=(id,words)=>MARKET_ARRIVAL_LINES[id]||DEPARTURE_LINES[id]||words[id];
export const writtenMarketArrivalReply=(s,text,words)=>marketArrivalTurn(s)?.choices.find(id=>normalizeModelReply(marketArrivalLine(id,words)?.ar)===normalizeModelReply(text))||null;
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
const clear=s=>{s.turn=0;s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
export function applyMarketArrivalEvent(s,e,demo=false){
 if(!e)return;const a=marketOrder(s),spec=marketArrivalTurn(s);
 if(e.type==='start'&&s.phase==='idle')s.phase='weighing';
 if(e.type==='inspect'&&['weighing','talking'].includes(s.phase)&&MARKET_ORDERS.some(a=>a.id===e.id))add(s.inspected,e.id);
 if(e.type==='load'&&s.phase==='weighing'&&s.inspected.length===2)s.loaded=true;
 if(e.type==='balance'&&s.phase==='weighing'&&s.loaded&&e.selected===2){s.balanced=true;s.phase='talking';}
 if(s.phase==='talking'&&a&&spec&&s.inspected.includes(a.id)){
  if(e.type==='hear'&&e.id===a.id&&e.turn===s.turn)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;add(s.models,e.id);if(!demo)add(s.practised,e.id);}
  if(e.type==='replay'&&s.heard&&spec.repeat){s.replayed=true;s.repetitions=Math.min(30,s.repetitions+1);}
  if(e.type==='answer'&&e.id===a.id&&e.turn===s.turn&&s.heard&&spec.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==2||e.mode==='written'&&!demo&&!spec.choices.every(id=>s.practised.includes(id))||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===spec.answer;if(!demo)s.attempts=[...s.attempts,{id:a.id,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-consignment-request'}].slice(-60);
   if(correct){s.turn++;s.heard=false;s.models=[];s.supported=false;s.replayed=false;if(s.turn===6){s.confirmed.push(a.id);clear(s);if(s.confirmed.length===2)s.phase='sorting';}}else s.supported=true;
  }
 }
 const next=MARKET_ORDERS[s.sorted.length];
 if(e.type==='sort'&&s.phase==='sorting'&&next&&e.id===next.id&&e.count===next.count){s.sorted.push(next.id);if(s.sorted.length===2)s.phase='ready';}
 if(e.type==='dispatch'&&s.phase==='ready')s.phase='dispatched';
 if(e.type==='return'&&s.phase==='dispatched'&&MARKET_ORDERS.some(a=>a.id===e.id))add(s.returns,e.id);
 const r=MARKET_READING.find(r=>r.id===e.id);
 if(e.type==='reading-model'&&r&&r.models.includes(e.line)){s.readingModels[e.id]??=[];add(s.readingModels[e.id],e.line);}
 if(e.type==='reading'&&r&&s.readingModels[e.id]?.length===2&&e.selected===r.answer)add(s.readings,e.id);
 if(e.type==='mark'&&['red','blue'].includes(e.id))s.mark=e.id;
 if(e.type==='discover')s.discovery=true;
 if(e.type==='skip'&&demo){
  if(['weigh','talk','sort'].includes(e.id)&&!['ready','dispatched'].includes(s.phase)){
   s.inspected=['usama','kamal'];s.loaded=true;s.balanced=true;
   if(e.id==='weigh'&&['idle','weighing'].includes(s.phase))s.phase='talking';
   if(['talk','sort'].includes(e.id)){s.confirmed=['usama','kamal'];clear(s);s.phase='sorting';}
   if(e.id==='sort'){s.sorted=['usama','kamal'];s.phase='ready';}
  }
  if(e.id==='reading')s.readings=MARKET_READING.map(r=>r.id);
 }
}
export function validateMarketArrival(v){
 if(v===undefined)return freshMarketArrival();const fail=()=>{throw new Error('This Caravan Market record is invalid. Your current game has not changed.');};
 if(!v||!['idle','weighing','talking','sorting','ready','dispatched'].includes(v.phase)||!Number.isInteger(v.turn)||v.turn<0||v.turn>5||['loaded','balanced','heard','supported','replayed','discovery'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>30||v.mark!==null&&!['red','blue'].includes(v.mark))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||a.length>allowed.length||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const ids=['usama','kamal'],inspected=list(v.inspected,ids),confirmed=list(v.confirmed,ids),sorted=list(v.sorted,ids),readings=list(v.readings,MARKET_READING.map(r=>r.id)),returns=list(v.returns,ids);
 const spec=marketArrivalTurn({...v,confirmed}),models=list(v.models,spec?.choices||[]),choices=[...new Set(MARKET_ORDERS.flatMap(a=>[...a.owners,...a.quantities,...a.places,...a.reports])),'dpRepeat','shukran'],practised=list(v.practised,choices);
 const before=['idle','weighing'].includes(v.phase),after=['sorting','ready','dispatched'].includes(v.phase);
 if(confirmed.some((id,i)=>id!==ids[i]||!inspected.includes(id))||sorted.some((id,i)=>id!==ids[i])||v.phase==='idle'&&(inspected.length||v.loaded)||v.loaded&&inspected.length!==2||v.balanced&&!v.loaded||before&&(v.balanced||confirmed.length||v.turn||v.repetitions||practised.length)||!before&&!v.balanced||v.phase==='talking'&&confirmed.length===2||after&&confirmed.length!==2||v.phase!=='talking'&&(v.turn||v.heard||models.length||v.supported||v.replayed)||!after&&sorted.length||v.phase==='sorting'&&sorted.length===2||['ready','dispatched'].includes(v.phase)&&sorted.length!==2||returns.length&&v.phase!=='dispatched'||models.length&&!v.supported||v.supported&&!v.heard||v.heard&&!inspected.includes(marketOrder({...v,confirmed})?.id)||v.replayed&&(!spec?.repeat||!v.heard||!v.repetitions))fail();
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!MARKET_READING.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>[id,list(a,MARKET_READING.find(r=>r.id===id).models)]));
 if(!Array.isArray(v.attempts)||v.attempts.length>60||before&&v.attempts.length)fail();const tokens=new Set();
 const attempts=v.attempts.map(a=>{const index=ids.indexOf(a?.id),step=index<0?null:marketArrivalTurn({confirmed:ids.slice(0,index),turn:a.turn});if(!step||!Number.isInteger(a.turn)||index>confirmed.length||index===confirmed.length&&a.turn>v.turn||!step.choices.includes(a.selected)||!['selected','written'].includes(a.mode)||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();tokens.add(a.token);return {id:a.id,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-consignment-request'};});
 return {phase:v.phase,inspected,loaded:v.loaded,balanced:v.balanced,confirmed,turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,sorted,readings,readingModels,mark:v.mark,discovery:v.discovery,returns,attempts};
}
export function marketArrivalObjective(map,s=freshMarketArrival(),facts={}){
 if(!['marketarrival','marketcartroad','marketweighhouse','marketorderdesk','marketcaravanserai','markettraderhome'].includes(map))return null;
 if(s.phase==='idle')return 'Meet Qasim beside the sorting lanes.';
 if(s.phase==='weighing')return s.inspected.length<2?'Visit Usama and Kamal beyond the eastern cart road.':'Check the consignment on Iman’s scales in the weigh house.';
 if(s.phase==='talking')return 'Confirm both requests with Nawal at the order desk.';
 if(s.phase==='sorting')return 'Match the red and blue parcel groups at the yard sorting bench.';
 if(s.phase==='ready')return 'Ask Qasim to dispatch the two checked consignments.';
 if(facts.marketArrivalPassed)return map==='marketcartroad'?'The eastern road leads to the Provision Lanes. The west road returns to the Caravan Market.':'Your trial is remembered. Visit the customers, then follow the eastern cart road to the Provision Lanes.';
 return s.readings.length<4?'Study Nawal’s four short labels at the order desk.':'Meet Qasim for the Caravan Market word trial.';
}
