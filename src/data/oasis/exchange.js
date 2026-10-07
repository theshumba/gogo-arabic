import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';
import {PROVISIONS_LINES} from './provisions.js';
const line=(ar,en)=>({ar,en,source:'original fictional bill correction; docs/complete-game/exchange.md',review:'pending-native-review'});
export const EXCHANGE_LINES={
 eState:line('هَلِ الْحِسَابُ صَحِيحٌ؟','Is the account correct?'),
 eCheck:line('مَاذَا تُرَاجِعُ؟','What are you reviewing?'),eReview:line('أُرَاجِعُ الْفَاتُورَةَ.','I review the bill.'),ePay:line('أَدْفَعُ الْحِسَابَ.','I pay the account.'),
 eError:line('فِي الْفَاتُورَةِ خَطَأٌ.','There is an error in the bill.'),eCorrect:line('الْحِسَابُ صَحِيحٌ.','The account is correct.'),
 eQuantity:line('كَمْ قِطْعَةً؟','How many pieces?'),eThree:line('ثَلَاثُ قِطَعٍ.','Three pieces.'),eFour:line('أَرْبَعُ قِطَعٍ.','Four pieces.'),
 eTotal:line('كَمِ الْمَجْمُوعُ؟','What is the total?'),eTwelve:line('الْمَجْمُوعُ اِثْنَا عَشَرَ دِرْهَمًا.','The total is twelve dirhams.'),eSixteen:line('الْمَجْمُوعُ سِتَّةَ عَشَرَ دِرْهَمًا.','The total is sixteen dirhams.'),
 eCalculate:line('أَحْسُبُ الْمَجْمُوعَ.','I calculate the total.'),eAmend:line('أُصَحِّحُ الْفَاتُورَةَ.','I correct the bill.'),
 eTender:line('كَمْ تَدْفَعُ؟','How much are you paying?'),eTwenty:line('أَدْفَعُ عِشْرِينَ دِرْهَمًا.','I pay twenty dirhams.'),ePaySixteen:line('أَدْفَعُ سِتَّةَ عَشَرَ دِرْهَمًا.','I pay sixteen dirhams.'),
 eChange:line('كَمِ الْبَاقِي؟','What is the remainder?'),eEight:line('الْبَاقِي ثَمَانِيَةُ دَرَاهِمَ.','The remainder is eight dirhams.'),eChangeFour:line('الْبَاقِي أَرْبَعَةُ دَرَاهِمَ.','The remainder is four dirhams.'),
};
export const EXCHANGE_ORDERS=[
 {id:'bill',map:'accountroom',actor:'Mahir',words:['adfa','uraji','fatura','hisab','khata','sahih','qita','num_3','num_4','majmu','num_12','num_16','dirham']},
 {id:'payment',map:'sharedcounter',actor:'Hala',words:['khata','sahih','fatura','adfa','hisab','majmu','num_12','num_16','num_20','baqin','num_8','num_4','dirham']},
];
export const EXCHANGE_READING=[
 {id:'review',words:['uraji','adfa','fatura','hisab'],models:['eReview','ePay'],answer:'eReview',hint:'Compare the original order with its copied bill.'},
 {id:'calculate',words:['ahsub','usahhih','majmu','fatura'],models:['eAmend','eCalculate'],answer:'eCalculate',hint:'Calculate three pieces at four dirhams each.'},
 {id:'correct',words:['usahhih','ahsub','fatura','majmu'],models:['eAmend','eCalculate'],answer:'eAmend',hint:'Correct the copied quantity and amount on the bill.'},
 {id:'pay',words:['adfa','uraji','hisab','fatura'],models:['eReview','ePay'],answer:'ePay',hint:'Pay the corrected account at the shared counter.'},
];
export const EXCHANGE_BILL={quantity:3,price:4,copiedQuantity:4,wrongTotal:16,total:12,tender:20,change:8};
const ids=EXCHANGE_ORDERS.map(a=>a.id);
export const freshExchange=()=>({phase:'idle',inspected:[],confirmed:[],turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],corrected:false,paid:false,readings:[],readingModels:{},personal:null,discovery:false,returns:[],attempts:[]});
export const exchangeOrder=s=>EXCHANGE_ORDERS[s.confirmed.length]||null;
export function exchangeTurn(s){const a=exchangeOrder(s);if(!a)return null;return (a.id==='bill'?[
 {prompt:'eCheck',answer:'eReview',choices:['eReview','ePay'],cue:'Explain what you are reviewing before paying.'},
 {prompt:'eState',answer:'eError',choices:['eCorrect','eError'],cue:'The original order has three pieces; the copied bill charges four. Explain the problem.'},
 {prompt:'eQuantity',answer:'eThree',choices:['eThree','eFour'],cue:'Give the original quantity, not the copied quantity.'},
 {prompt:'eTotal',answer:'dpRepeat',choices:['shukran','dpRepeat'],repeat:'eTotal',cue:'Ask for the total question again and hear it repeat.'},
 {prompt:'eTotal',answer:'eTwelve',choices:['eSixteen','eTwelve'],cue:'Three pieces at four dirhams each, explain the corrected total.'},
 {prompt:'eTotal',answer:'eTwelve',choices:['eTwelve','eSixteen'],cue:'Confirm the familiar corrected amount again, before reopening current help if you like.'},
 ]:[
 {prompt:'eTotal',answer:'eTwelve',choices:['eTwelve','eSixteen'],cue:'Keep the corrected total with this payment.'},
 {prompt:'eTender',answer:'eTwenty',choices:['ePaySixteen','eTwenty'],cue:'The customer’s tray holds twenty dirhams. Say the amount tendered.'},
 {prompt:'eChange',answer:'dpRepeat',choices:['dpRepeat','shukran'],repeat:'eChange',cue:'Ask for the change question again and hear it repeat.'},
 {prompt:'eChange',answer:'eEight',choices:['eEight','eChangeFour'],cue:'Twenty paid minus twelve owed: explain the eight dirhams due back.'},
 {prompt:'eState',answer:'eCorrect',choices:['eError','eCorrect'],cue:'Confirm that the corrected account now matches the order.'},
 {prompt:'eChange',answer:'eEight',choices:['eChangeFour','eEight'],cue:'Confirm the familiar change amount again, before reopening help if you like.'},
 ])[s.turn]||null;}
export const exchangeLine=(id,words)=>EXCHANGE_LINES[id]||PROVISIONS_LINES[id]||DEPARTURE_LINES[id]||words[id];
export const writtenExchangeReply=(s,text,words)=>exchangeTurn(s)?.choices.find(id=>normalizeModelReply(exchangeLine(id,words)?.ar)===normalizeModelReply(text))||null;
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
const clear=s=>{s.turn=0;s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
export function applyExchangeEvent(s,e,demo=false){
 if(!e)return;
 if(e.type==='start'&&s.phase==='idle')s.phase='inspecting';
 if(e.type==='inspect'&&s.phase==='inspecting'&&['order','bill'].includes(e.id)){add(s.inspected,e.id);if(s.inspected.length===2)s.phase='talking';}
 const a=exchangeOrder(s),spec=exchangeTurn(s);
 if(s.phase==='talking'&&a&&spec&&(a.id==='bill'||s.corrected)){
  if(e.type==='hear'&&e.id===a.id&&e.turn===s.turn)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;add(s.models,e.id);if(!demo)add(s.practised,e.id);}
  if(e.type==='replay'&&s.heard&&spec.repeat){s.replayed=true;s.repetitions=Math.min(20,s.repetitions+1);}
  if(e.type==='answer'&&e.id===a.id&&e.turn===s.turn&&s.heard&&spec.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==2||e.mode==='written'&&!demo&&!spec.choices.every(id=>s.practised.includes(id))||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(a=>a.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===spec.answer;if(!demo)s.attempts=[...s.attempts,{id:a.id,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-bill-correction'}].slice(-60);
   if(correct){s.turn++;s.heard=false;s.models=[];s.supported=false;s.replayed=false;if(s.turn===6){s.confirmed.push(a.id);clear(s);s.phase=a.id==='bill'?'correcting':'paying';}}else s.supported=true;
  }
 }
 if(e.type==='correct'&&s.phase==='correcting'&&e.quantity===3&&e.total===12){s.corrected=true;s.phase='talking';}
 if(e.type==='pay'&&s.phase==='paying'&&e.tender===20&&e.change===8){s.paid=true;s.phase='ready';}
 if(e.type==='report'&&s.phase==='ready')s.phase='reported';
 if(e.type==='return'&&s.phase==='reported'&&['court','bill','payment','order'].includes(e.id))add(s.returns,e.id);
 const r=EXCHANGE_READING.find(r=>r.id===e.id);
 if(e.type==='reading-model'&&r&&r.models.includes(e.line)){s.readingModels[e.id]??=[];add(s.readingModels[e.id],e.line);}
 if(e.type==='reading'&&r&&s.readingModels[e.id]?.length===2&&e.selected===r.answer)add(s.readings,e.id);
 if(e.type==='personal'&&['green','blue'].includes(e.id))s.personal=e.id;
 if(e.type==='discover')s.discovery=true;
 if(e.type==='skip'&&demo){
  if(e.id==='inspect'&&['idle','inspecting'].includes(s.phase)){s.inspected=['order','bill'];s.phase='talking';}
  if(['bill','payment'].includes(e.id)&&!['ready','reported'].includes(s.phase)&&(e.id!=='bill'||!s.corrected)){
   s.inspected=['order','bill'];s.confirmed=e.id==='bill'?['bill']:ids.slice();s.corrected=true;clear(s);s.phase=e.id==='bill'?'talking':'ready';if(e.id==='payment')s.paid=true;
  }
  if(e.id==='reading')s.readings=EXCHANGE_READING.map(r=>r.id);
 }
}
export function validateExchange(v){
 if(v===undefined)return freshExchange();const fail=()=>{throw new Error('This Exchange record is invalid. Your current game has not changed.');};
 if(!v||!['idle','inspecting','talking','correcting','paying','ready','reported'].includes(v.phase)||!Number.isInteger(v.turn)||v.turn<0||v.turn>5||['heard','supported','replayed','corrected','paid','discovery'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>20||v.personal!==null&&!['green','blue'].includes(v.personal))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||a.length>allowed.length||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const inspected=list(v.inspected,['order','bill']),confirmed=list(v.confirmed,ids),readings=list(v.readings,EXCHANGE_READING.map(r=>r.id)),returns=list(v.returns,['court','bill','payment','order']);
 const spec=exchangeTurn({...v,confirmed}),models=list(v.models,spec?.choices||[]),choices=[...new Set(Array.from({length:2},(_,i)=>Array.from({length:6},(_,turn)=>exchangeTurn({confirmed:ids.slice(0,i),turn}).choices)).flat(2))],practised=list(v.practised,choices);
 const before=['idle','inspecting'].includes(v.phase),done=['ready','reported'].includes(v.phase);
 if(confirmed.some((id,i)=>id!==ids[i])||before&&(confirmed.length||v.corrected||v.paid||v.turn||v.repetitions||practised.length)||v.phase==='idle'&&inspected.length||v.phase==='inspecting'&&inspected.length===2||!before&&inspected.length!==2||v.phase==='talking'&&confirmed.length>1||v.phase==='correcting'&&(confirmed.length!==1||v.corrected)||v.phase==='paying'&&(confirmed.length!==2||!v.corrected||v.paid)||done&&(!v.paid||!v.corrected||confirmed.length!==2)||v.corrected&&!confirmed.includes('bill')||v.paid&&!done||v.phase==='talking'&&confirmed.length===1&&!v.corrected||v.phase!=='talking'&&(v.turn||v.heard||models.length||v.supported||v.replayed)||returns.length&&v.phase!=='reported'||models.length&&!v.supported||v.supported&&!v.heard||v.replayed&&(!spec?.repeat||!v.heard||!v.repetitions))fail();
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!EXCHANGE_READING.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>[id,list(a,EXCHANGE_READING.find(r=>r.id===id).models)]));
 if(!Array.isArray(v.attempts)||v.attempts.length>60||before&&v.attempts.length)fail();const tokens=new Set();
 const attempts=v.attempts.map(a=>{const index=ids.indexOf(a?.id),step=index<0?null:exchangeTurn({confirmed:ids.slice(0,index),turn:a.turn});if(!step||!Number.isInteger(a.turn)||index>confirmed.length||index===confirmed.length&&a.turn>v.turn||!step.choices.includes(a.selected)||!['selected','written'].includes(a.mode)||a.correct!==(a.selected===step.answer)||typeof a.supported!=='boolean'||a.mode==='selected'&&!a.supported||typeof a.token!=='string'||!a.token||a.token.length>160||tokens.has(a.token)||!Number.isFinite(a.at)||a.at<=0)fail();tokens.add(a.token);return {id:a.id,turn:a.turn,selected:a.selected,mode:a.mode,correct:a.correct,supported:a.supported,token:a.token,at:a.at,task:'familiar-bill-correction'};});
 return {phase:v.phase,inspected,confirmed,turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,corrected:v.corrected,paid:v.paid,readings,readingModels,personal:v.personal,discovery:v.discovery,returns,attempts};
}
export function exchangeObjective(map,s=freshExchange(),facts={}){
 if(!['exchangeplaza','ledgerlane','exchangehouse','accountroom','sharedcounter','accountanthome'].includes(map))return null;
 if(s.phase==='idle')return 'Meet Firas at the account desk in Exchange Plaza.';
 if(s.phase==='inspecting')return 'Compare the original order in the exchange house and its copied bill in the account room.';
 if(s.phase==='talking')return s.confirmed.length?'Explain the corrected payment and change to Hala at the shared counter.':'Explain the mistaken quantity and total to Mahir in the account room.';
 if(s.phase==='correcting')return 'Correct the copied quantity and total at Mahir’s ledger.';
 if(s.phase==='paying')return 'Place twenty in the payment tray and return the agreed eight at Hala’s counter.';
 if(s.phase==='ready')return 'Report the corrected receipt to Firas in Exchange Plaza.';
 if(facts.exchangePassed)return 'The account and trial are remembered. Revisit the traders or return to Craft Streets.';
 return s.readings.length<4?'Compare the four working-verb examples in Ledger Lane.':'Meet Firas in Exchange Plaza for the Exchange word trial.';
}
