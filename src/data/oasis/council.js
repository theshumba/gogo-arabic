import {normalizeModelReply} from '../opening/modelReply.js';
import {DEPARTURE_LINES} from './caravanDeparture.js';
const line=(ar,en)=>({ar,en,source:'original fictional delivery negotiation; docs/complete-game/trade-council.md',review:'pending-native-review'});
export const COUNCIL_LINES={
 cNeed:line('مَاذَا تُرِيدُ؟','What do you want?'),
 cRiceFour:line('أُرِيدُ أَرْبَعَةَ أَكْيَاسٍ مِنَ الرُّزِّ.','I want four bags of rice.'),
 cRiceTwo:line('أُرِيدُ كِيسَيْنِ مِنَ الرُّزِّ.','I want two bags of rice.'),
 cWhere:line('أَيْنَ التَّسْلِيمُ؟','Where is the delivery?'),
 cKitchen:line('فِي الْمَطْبَخِ.','In the kitchen.'),
 cCourt:line('فِي السَّاحَةِ.','In the courtyard.'),
 cCondition:line('مَا الشَّرْطُ؟','What is the condition?'),
 cTime:line('مَا الْوَقْتُ؟','What is the time?'),
 cMorning:line('صَبَاحًا.','In the morning.'),
 cEvening:line('مَسَاءً.','In the evening.'),
 cOffer:line('مَا الْعَرْضُ؟','What is the offer?'),
 cTransport:line('كَيْفَ النَّقْلُ؟','How is the transport?'),
 cTwoTrips:line('فِي رِحْلَتَيْنِ.','In two trips.'),
 cOneTrip:line('فِي رِحْلَةٍ وَاحِدَةٍ.','In one trip.'),
 cAgree:line('هَلْ هَذَا الْعَرْضُ مُنَاسِبٌ؟','Is this offer suitable?'),
 cRecord:line('مَا فِي الْوَثِيقَةِ؟','What is in the document?'),
 cFirstTerms:line('أَرْبَعَةُ أَكْيَاسٍ مِنَ الرُّزِّ إِلَى الْمَطْبَخِ صَبَاحًا فِي رِحْلَتَيْنِ.','Four bags of rice to the kitchen in the morning, in two trips.'),
 cFirstOverload:line('أَرْبَعَةُ أَكْيَاسٍ مِنَ الرُّزِّ إِلَى الْمَطْبَخِ صَبَاحًا فِي رِحْلَةٍ وَاحِدَةٍ.','Four bags of rice to the kitchen in the morning, in one trip.'),
 cFirstWrongPlace:line('أَرْبَعَةُ أَكْيَاسٍ مِنَ الرُّزِّ إِلَى السَّاحَةِ صَبَاحًا فِي رِحْلَتَيْنِ.','Four bags of rice to the courtyard in the morning, in two trips.'),
 cSecondTerms:line('كِيسَانِ مِنَ الرُّزِّ إِلَى السَّاحَةِ مَسَاءً فِي رِحْلَةٍ وَاحِدَةٍ.','Two bags of rice to the courtyard in the evening, in one trip.'),
 cSecondTooMuch:line('أَرْبَعَةُ أَكْيَاسٍ مِنَ الرُّزِّ إِلَى السَّاحَةِ مَسَاءً فِي رِحْلَتَيْنِ.','Four bags of rice to the courtyard in the evening, in two trips.'),
 cSecondWrongTime:line('كِيسَانِ مِنَ الرُّزِّ إِلَى السَّاحَةِ صَبَاحًا فِي رِحْلَةٍ وَاحِدَةٍ.','Two bags of rice to the courtyard in the morning, in one trip.'),
 cAccept:line('هَذَا الْعَرْضُ مُنَاسِبٌ.','This offer is suitable.'),
 cRefuse:line('هَذَا الْعَرْضُ غَيْرُ مُنَاسِبٍ.','This offer is unsuitable.'),
};
export const COUNCIL_STOCK={ruzz:6,adas:4};
export const COUNCIL_CART_CAPACITY=2;
export const COUNCIL_TALK_WORDS=['ittifaq','shart','ardOffer','qubul','rafd','naql','humula','araba','waqt','miqdar','muwafaqa','sharik','ruzz','adas','kis','matbakh','saha','munasib','mawjud','badil','num_2','num_4','rihla','sabahTime','masa','wathiqa'];
export const COUNCIL_ORDERS=[
 {id:'kitchen',actor:'Fadila',map:'councilroom',quantity:4,destination:'provisionkitchen',time:'morning',trips:2,proposal:'cFirstTerms',alternatives:['cFirstOverload','cFirstWrongPlace']},
 {id:'court',actor:'Basira',map:'councilroom',quantity:2,destination:'inncourt',time:'evening',trips:1,proposal:'cSecondTerms',alternatives:['cSecondTooMuch','cSecondWrongTime']},
];
export const COUNCIL_PROPOSALS={
 cFirstTerms:{order:'kitchen',goods:'ruzz',quantity:4,destination:'provisionkitchen',time:'morning',trips:2},
 cFirstOverload:{order:'kitchen',goods:'ruzz',quantity:4,destination:'provisionkitchen',time:'morning',trips:1},
 cFirstWrongPlace:{order:'kitchen',goods:'ruzz',quantity:4,destination:'inncourt',time:'morning',trips:2},
 cSecondTerms:{order:'court',goods:'ruzz',quantity:2,destination:'inncourt',time:'evening',trips:1},
 cSecondTooMuch:{order:'court',goods:'ruzz',quantity:4,destination:'inncourt',time:'evening',trips:2},
 cSecondWrongTime:{order:'court',goods:'ruzz',quantity:2,destination:'inncourt',time:'morning',trips:1},
};
export const COUNCIL_READING=[
 {id:'condition',words:['shart','naql','araba','num_2','num_4','rihla'],models:['cFirstOverload','cFirstTerms'],answer:'cFirstTerms',hint:'The two-bag cart needs two trips for the first four-bag agreement.'},
 {id:'remaining',words:['ardOffer','miqdar','ruzz','kis','saha','num_2','num_4'],models:['cSecondTerms','cSecondTooMuch'],answer:'cSecondTerms',hint:'After the first agreement, only two rice bags remain available.'},
 {id:'time',words:['waqt','sabahTime','masa','saha'],models:['cSecondWrongTime','cSecondTerms'],answer:'cSecondTerms',hint:'The later recipient agrees an evening delivery, not a morning delivery.'},
 {id:'consent',words:['qubul','rafd','ardOffer','munasib'],models:['cAccept','cRefuse'],answer:'cAccept',hint:'Accept an offer only after its amount, destination and transport meet both parties’ conditions.'},
];
export const freshCouncil=()=>({phase:'idle',inspected:[],agreements:[],turn:0,heard:false,models:[],supported:false,replayed:false,repetitions:0,practised:[],readings:[],readingModels:{},personal:null,discovery:false,returns:[],attempts:[]});
const add=(a,id)=>{if(!a.includes(id))a.push(id);};
const clear=s=>{s.turn=0;s.heard=false;s.models=[];s.supported=false;s.replayed=false;};
const finished=a=>a.sent===COUNCIL_PROPOSALS[a.proposal].quantity;
export const councilOrder=s=>COUNCIL_ORDERS[s.agreements.filter(finished).length]||null;
export const councilAgreement=s=>s.agreements.find(a=>!finished(a))||null;
export const councilAvailable=(s,goods='ruzz')=>(COUNCIL_STOCK[goods]??0)-s.agreements.reduce((n,a)=>n+(COUNCIL_PROPOSALS[a.proposal].goods===goods?a.loaded:0),0);
export const councilCargo=s=>{const a=councilAgreement(s);return a?a.loaded-a.sent:0;};
export function councilSuitable(s,id){
 const p=COUNCIL_PROPOSALS[id],o=councilOrder(s);
 return Boolean(p&&o&&p.order===o.id&&p.quantity===o.quantity&&p.destination===o.destination&&p.time===o.time&&p.trips===o.trips&&p.quantity<=councilAvailable(s,p.goods)&&p.quantity<=p.trips*COUNCIL_CART_CAPACITY);
}
export function councilSpeaker(s){
 const o=councilOrder(s),a=councilAgreement(s);if(!o)return null;
 if(s.phase==='recording')return {...o,map:'contractroom',actor:'Rim',step:'record'};
 if(s.phase==='confirming'&&a?.confirmed.includes('buyer'))return {...o,map:'traderoad',actor:'Mazhar',step:'carrier'};
 return {...o,step:s.phase==='confirming'?'buyer':'talk'};
}
export function councilTurn(s){
 const o=councilOrder(s);if(!o)return null;
 const first=o.id==='kitchen',choices=first?['cFirstOverload','cFirstTerms']:['cSecondTerms','cSecondTooMuch'];
 if(['confirming','recording'].includes(s.phase))return {prompt:s.phase==='recording'?'cRecord':'cAgree',answer:o.proposal,choices,cue:'Confirm the same complete amount, destination, time and number of trips.'};
 if(s.phase!=='talking')return null;
 return [
  {prompt:'cNeed',answer:'cRiceFour',choices:first?['cRiceTwo','cRiceFour']:['cRiceFour','cRiceTwo'],cue:first?'The kitchen requests four rice bags.':'The court initially requests four rice bags, but the first agreement leaves only two.'},
  {prompt:'cWhere',answer:first?'cKitchen':'cCourt',choices:first?['cCourt','cKitchen']:['cKitchen','cCourt'],cue:'Ask where this recipient needs the delivery.'},
  {prompt:'cCondition',answer:'dpRepeat',choices:['dpRepeat','shukran'],repeat:'cCondition',cue:'Ask to hear the condition question again.'},
  {prompt:'cTime',answer:first?'cMorning':'cEvening',choices:first?['cEvening','cMorning']:['cMorning','cEvening'],cue:first?'This recipient needs the morning delivery.':'This recipient needs the evening delivery.'},
  {prompt:'cOffer',answer:o.proposal,choices,cue:first?'Offer four bags in two trips, within the cart’s capacity.':'Negotiate two bags, the actual remaining rice, in one evening trip.'},
  {prompt:'cTransport',answer:first?'cTwoTrips':'cOneTrip',choices:first?['cOneTrip','cTwoTrips']:['cTwoTrips','cOneTrip'],cue:'The cart carries at most two rice bags on each trip.'},
  {prompt:'cOffer',answer:o.proposal,choices,cue:'Write the familiar complete offer before restoring the current models.'},
 ][s.turn]||null;
}
export const councilLine=(id,words)=>COUNCIL_LINES[id]||DEPARTURE_LINES[id]||words[id];
export const writtenCouncilReply=(s,text,words)=>councilTurn(s)?.choices.find(id=>normalizeModelReply(councilLine(id,words)?.ar)===normalizeModelReply(text))||null;
export function applyCouncilEvent(s,e,demo=false){
 if(!e)return;
 if(e.type==='start'&&s.phase==='idle')s.phase='inspecting';
 if(e.type==='inspect'&&s.phase==='inspecting'&&['stock','cart'].includes(e.id)){add(s.inspected,e.id);if(s.inspected.length===2)s.phase='talking';}
 const o=councilOrder(s),a=councilAgreement(s),spec=councilTurn(s),speaker=councilSpeaker(s);
 if(spec){
  if(e.type==='hear'&&e.id===o.id&&e.turn===s.turn)s.heard=true;
  if(e.type==='help'&&s.heard)s.supported=true;
  if(e.type==='model'&&s.heard&&spec.choices.includes(e.id)){s.supported=true;add(s.models,e.id);if(!demo)add(s.practised,e.id);}
  if(e.type==='replay'&&s.heard&&spec.repeat){s.replayed=true;s.repetitions=Math.min(20,s.repetitions+1);}
  if(e.type==='answer'&&e.id===o.id&&e.turn===s.turn&&s.heard&&spec.choices.includes(e.selected)&&['selected','written'].includes(e.mode)){
   if(e.mode==='selected'&&s.models.length!==spec.choices.length||e.mode==='written'&&!demo&&!spec.choices.every(id=>s.practised.includes(id))||spec.repeat&&e.selected===spec.answer&&!s.replayed)return;
   if(typeof e.token!=='string'||!e.token||e.token.length>160||s.attempts.some(x=>x.token===e.token)||!Number.isFinite(e.at)||e.at<=0)return;
   const correct=e.selected===spec.answer;
   if(!demo)s.attempts=[...s.attempts,{id:o.id,step:speaker.step,turn:s.turn,selected:e.selected,mode:e.mode,correct,supported:e.mode==='selected'||s.supported,token:e.token,at:e.at,task:'familiar-delivery-negotiation'}].slice(-80);
   if(!correct){s.supported=true;return;}
   if(s.phase==='talking'){s.turn++;s.heard=false;s.models=[];s.supported=false;s.replayed=false;if(s.turn===7){clear(s);s.phase='proposing';}}
   else if(s.phase==='confirming'){add(a.confirmed,speaker.step);clear(s);if(a.confirmed.length===2)s.phase='recording';}
   else {a.recorded=true;clear(s);s.phase='loading';}
  }
 }
 if(e.type==='propose'&&s.phase==='proposing'&&councilSuitable(s,e.id)){
  s.agreements.push({id:o.id,proposal:e.id,confirmed:[],recorded:false,loaded:0,sent:0});clear(s);s.phase='confirming';
 }
 if(e.type==='load'&&s.phase==='loading'&&e.goods==='ruzz'&&e.amount===COUNCIL_CART_CAPACITY&&a?.recorded&&a.confirmed.length===2&&councilAvailable(s)>=e.amount&&a.loaded+e.amount<=COUNCIL_PROPOSALS[a.proposal].quantity){a.loaded+=e.amount;s.phase='sending';}
 if(e.type==='send'&&s.phase==='sending'&&e.id===o.id&&a?.recorded&&councilCargo(s)===COUNCIL_CART_CAPACITY){a.sent=a.loaded;clear(s);s.phase=finished(a)?s.agreements.length===2?'ready':'talking':'loading';}
 if(e.type==='report'&&s.phase==='ready')s.phase='reported';
 if(e.type==='return'&&s.phase==='reported'&&['council','warehouse','kitchen','court'].includes(e.id))add(s.returns,e.id);
 const r=COUNCIL_READING.find(x=>x.id===e.id);
 if(e.type==='reading-model'&&r&&r.models.includes(e.line)){s.readingModels[e.id]??=[];add(s.readingModels[e.id],e.line);}
 if(e.type==='reading'&&r&&s.readingModels[e.id]?.length===2&&e.selected===r.answer)add(s.readings,e.id);
 if(e.type==='personal'&&['green','blue'].includes(e.id))s.personal=e.id;
 if(e.type==='discover')s.discovery=true;
 if(e.type==='skip'&&demo){
  if(e.id==='inspect'&&['idle','inspecting'].includes(s.phase)){s.inspected=['stock','cart'];s.phase='talking';}
  const n=e.id==='first'?1:e.id==='second'?2:0;
  if(n&&s.agreements.filter(finished).length<n){
   s.inspected=['stock','cart'];s.agreements=COUNCIL_ORDERS.slice(0,n).map(o=>({id:o.id,proposal:o.proposal,confirmed:['buyer','carrier'],recorded:true,loaded:o.quantity,sent:o.quantity}));clear(s);s.phase=n===2?'ready':'talking';
  }
  if(e.id==='reading')s.readings=COUNCIL_READING.map(x=>x.id);
 }
}
export function validateCouncil(v){
 if(v===undefined)return freshCouncil();
 const fail=()=>{throw new Error('This Trade Council record is invalid. Your current game has not changed.');};
 const phases=['idle','inspecting','talking','proposing','confirming','recording','loading','sending','ready','reported'];
 if(!v||!phases.includes(v.phase)||!Number.isInteger(v.turn)||v.turn<0||v.turn>6||['heard','supported','replayed','discovery'].some(k=>typeof v[k]!=='boolean')||!Number.isInteger(v.repetitions)||v.repetitions<0||v.repetitions>20||v.personal!==null&&!['green','blue'].includes(v.personal))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||a.length>allowed.length||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const inspected=list(v.inspected,['stock','cart']),readings=list(v.readings,COUNCIL_READING.map(r=>r.id)),returns=list(v.returns,['council','warehouse','kitchen','court']);
 if(!Array.isArray(v.agreements)||v.agreements.length>2)fail();
 const agreements=v.agreements.map((a,i)=>{
  const o=COUNCIL_ORDERS[i];
  if(!a||a.id!==o.id||a.proposal!==o.proposal||typeof a.recorded!=='boolean'||!Number.isInteger(a.loaded)||!Number.isInteger(a.sent)||a.sent<0||a.loaded<a.sent||a.loaded>o.quantity||a.loaded%2||a.sent%2||a.loaded-a.sent>2)fail();
  const confirmed=list(a.confirmed,['buyer','carrier']);
  if(confirmed.some((id,i)=>id!==['buyer','carrier'][i])||a.recorded&&confirmed.length!==2||a.loaded&&!a.recorded||i&&v.agreements[i-1].sent!==COUNCIL_ORDERS[i-1].quantity)fail();
  return {id:a.id,proposal:a.proposal,confirmed,recorded:a.recorded,loaded:a.loaded,sent:a.sent};
 });
 const s={...v,agreements},a=councilAgreement(s),n=agreements.filter(finished).length,before=['idle','inspecting'].includes(v.phase),done=['ready','reported'].includes(v.phase),active=['confirming','recording','loading','sending'].includes(v.phase);
 if(before&&(agreements.length||v.turn||v.repetitions)||v.phase==='idle'&&inspected.length||v.phase==='inspecting'&&inspected.length===2||!before&&inspected.length!==2||!before&&!done&&n>1||done&&(n!==2||a)||active&&(!a||agreements.length!==n+1)||['talking','proposing'].includes(v.phase)&&agreements.length!==n||returns.length&&v.phase!=='reported')fail();
 if(v.phase==='confirming'&&(a.confirmed.length>1||a.recorded||a.loaded)||v.phase==='recording'&&(a.confirmed.length!==2||a.recorded||a.loaded)||v.phase==='loading'&&(!a.recorded||a.loaded!==a.sent)||v.phase==='sending'&&(!a.recorded||a.loaded-a.sent!==2))fail();
 const spec=councilTurn(s),models=list(v.models,spec?.choices||[]),allChoices=[...new Set(COUNCIL_ORDERS.flatMap((o,i)=>Array.from({length:7},(_,turn)=>councilTurn({phase:'talking',agreements:COUNCIL_ORDERS.slice(0,i).map(p=>({proposal:p.proposal,sent:p.quantity})),turn}).choices).flat()))],practised=list(v.practised,allChoices);
 if(!spec&&(v.turn||v.heard||models.length||v.supported||v.replayed)||v.phase!=='talking'&&v.turn||models.length&&!v.supported||v.supported&&!v.heard||v.replayed&&(!spec?.repeat||!v.heard||!v.repetitions)||before&&practised.length)fail();
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!COUNCIL_READING.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,rows])=>[id,list(rows,COUNCIL_READING.find(r=>r.id===id).models)]));
 if(!Array.isArray(v.attempts)||v.attempts.length>80||before&&v.attempts.length)fail();
 const tokens=new Set(),attempts=v.attempts.map(x=>{
  const i=COUNCIL_ORDERS.findIndex(o=>o.id===x?.id),step=x?.step;
  if(i<0||!['talk','buyer','carrier','record'].includes(step)||!Number.isInteger(x.turn)||x.turn<0||x.turn>6||step!=='talk'&&x.turn||i>n)fail();
  const past=COUNCIL_ORDERS.slice(0,i).map(o=>({proposal:o.proposal,sent:o.quantity})),phase=step==='talk'?'talking':step==='record'?'recording':'confirming',t=councilTurn({phase,agreements:past,turn:x.turn});
  const currentStep=councilSpeaker(s)?.step,rank={talk:0,buyer:1,carrier:2,record:3};
  if(i===n&&(step==='talk'&&v.phase==='talking'&&x.turn>v.turn||rank[step]>rank[currentStep]&&['talking','confirming','recording'].includes(v.phase)||step!=='talk'&&v.phase==='proposing'))fail();
  if(!t.choices.includes(x.selected)||!['selected','written'].includes(x.mode)||x.correct!==(x.selected===t.answer)||typeof x.supported!=='boolean'||x.mode==='selected'&&!x.supported||typeof x.token!=='string'||!x.token||x.token.length>160||tokens.has(x.token)||!Number.isFinite(x.at)||x.at<=0)fail();
  tokens.add(x.token);return {id:x.id,step:x.step,turn:x.turn,selected:x.selected,mode:x.mode,correct:x.correct,supported:x.supported,token:x.token,at:x.at,task:'familiar-delivery-negotiation'};
 });
 return {phase:v.phase,inspected,agreements,turn:v.turn,heard:v.heard,models,supported:v.supported,replayed:v.replayed,repetitions:v.repetitions,practised,readings,readingModels,personal:v.personal,discovery:v.discovery,returns,attempts};
}
export function councilObjective(map,s=freshCouncil(),facts={},campaign={}){
 if(!['councilcourt','traderoad','councilroom','contractroom','warehouse','farmlandroad'].includes(map))return null;
 if(s.phase==='idle')return 'Meet the council keeper beside the two delivery requests.';
 if(s.phase==='inspecting')return 'Inspect the warehouse’s actual rice stock and the two-bag cart capacity.';
 if(s.phase==='talking')return 'Hear '+councilOrder(s).actor+' in the council room and negotiate complete workable terms.';
 if(s.phase==='proposing')return 'Choose a complete offer in the council room that meets both parties’ conditions.';
 if(s.phase==='confirming')return 'Confirm the same complete terms with '+councilSpeaker(s).actor+' '+(councilSpeaker(s).step==='buyer'?'in the council room.':'beside the cart on Trade Road.');
 if(s.phase==='recording')return 'Write the familiar agreed terms at Rim’s document desk in the contract room.';
 if(s.phase==='loading')return 'Load the next two rice bags from the actual warehouse stock.';
 if(s.phase==='sending')return 'Return to the carrier on Trade Road and dispatch the loaded two-bag trip.';
 if(s.phase==='ready')return 'Report both fulfilled agreements to the council keeper.';
 return facts.councilPassed?(campaign.pages?.includes('desert_marketplace')?'The Marketplace page is yours. Revisit the traders, both recipients or your Council record.':facts.marketMasterPassed?'Collect the third manuscript page from Tahir’s folio in the Contract room.':'Meet Tahir beside the northern folio desk in the Contract room for the Marketplace scholar challenge.'):s.readings.length<4?'Compare the four supported agreement examples in the contract room.':'Meet the council keeper for the Trade Council word trial.';
}
