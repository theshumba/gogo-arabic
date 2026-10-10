import {freshNativeDialogue,clearNativeDialogue,applyNativeDialogue,validateNativeDialogue,uniqueNativeId as add} from './boundedNativeDialogue.js';
import {freshCoastalArrivalWork,validateCoastalArrivalWork,applyCoastalArrivalWorkEvent,coastalArrivalInitial,coastalArrivalRevised,COASTAL_ARRIVAL_VARIANTS} from './coastalArrivalWork.js';
import {COASTAL_ARRIVAL_LINES} from './coastalArrivalLines.js';
export {COASTAL_ARRIVAL_LINES,coastalArrivalLine} from './coastalArrivalLines.js';
export {COASTAL_ARRIVAL_RETURNS} from './coastalArrivalPlaces.js';
import {COASTAL_ARRIVAL_RETURNS} from './coastalArrivalPlaces.js';
export const COASTAL_ARRIVAL_PHASES=['idle','welcome-talk','find-sailor','arrival-talk','find-keeper','manifest-talk','clarify-talk','check-manifest','first-work','find-clerk','change-talk','correction-talk','second-work','find-recipient','receipt-talk','find-mentor','account-talk','find-coordinator','report-talk','reported'];
const task='retain-arrival-old-manifest-two-real-deliveries-and-correction';
const rank=s=>COASTAL_ARRIVAL_PHASES.indexOf(s.phase);
const phase=(s,p)=>{s.phase=p;s.revision=COASTAL_ARRIVAL_PHASES.indexOf(p);s.turn=0;clearNativeDialogue(s);};
export const freshCoastalArrival=()=>({version:1,phase:'idle',variant:null,revision:0,...freshNativeDialogue(),original:null,current:null,arrival:null,retainedOld:false,readingModels:{},readings:[],returns:[],rested:false,discovery:false,personal:null,demoSkips:[],work:freshCoastalArrivalWork()});
const turn=(prompt,answer,other,extra={})=>({prompt,answer,choices:[answer,other],...extra});
export const COASTAL_ARRIVAL_TALK_WORDS={welcome:['mina','bawwaba','bahhar','wusul'],arrival:['rasif','safina','bahhar','sunduq','sabahTime','masa','wusul'],manifest:['shihna','makhzan','sunduq','musafir','sijill'],clarification:['sunduq','makhzan','musafir'],change:['sunduq','makhzan','sijill','tasheeh'],correction:['sunduq','sijill','tasheeh'],receipt:['sunduq','makhzan','musafir'],account:['safina','wusul','sunduq','sijill','tasheeh','rihla','qabl','baad'],report:['wusul','sunduq','tasheeh','rihla','qabl','baad']};
const talks={welcome:'welcome-talk',arrival:'arrival-talk',manifest:'manifest-talk',clarification:'clarify-talk',change:'change-talk',correction:'correction-talk',receipt:'receipt-talk',account:'account-talk',report:'report-talk'};
export const coastalArrivalRecipient=s=>coastalArrivalRevised(s.variant)==='court'?{map:'sailorrest',person:'quaysalwatraveller'}:{map:'quaywarehouse',person:'quaybasmakeeper'};
export function coastalArrivalConversation(s){
 if(!COASTAL_ARRIVAL_VARIANTS.includes(s.variant))return null;
 const warehouse=s.original==='warehouse',first=warehouse?'caDeliveredFirstWarehouse':'caDeliveredFirstCourt',firstWrong=warehouse?'caDeliveredFirstCourt':'caDeliveredFirstWarehouse',second=warehouse?'caDeliveredSecondCourt':'caDeliveredSecondWarehouse',secondWrong=warehouse?'caDeliveredSecondWarehouse':'caDeliveredSecondCourt',old=warehouse?'caBothWarehouse':'caBothCourt',wrongOld=warehouse?'caBothCourt':'caBothWarehouse',updated=warehouse?'caSecondToCourt':'caSecondToWarehouse',wrongUpdated=warehouse?'caSecondToWarehouse':'caSecondToCourt',arrived=warehouse?'caShipMorning':'caShipEvening',wrongTime=warehouse?'caShipEvening':'caShipMorning';
 const spec=(id,map,person,turns,brief)=>({id,map,person,turns,words:COASTAL_ARRIVAL_TALK_WORDS[id],brief});
 if(s.phase==='welcome-talk')return spec('welcome','harbourarrival','quayhudacoordinator',[turn('caWhereSailor','caAtQuay','caAtLookout'),turn('caWhatFirst','caAskArrival','caChooseBeforeAsk')],'Huda asks you to hear what actually arrived before helping with the shipment.');
 if(s.phase==='arrival-talk')return spec('arrival','arrivalquay','quayadilsailor',[turn('caWhenShip',arrived,wrongTime),turn('caHowMany','caTwoUnloaded','caOneUnloaded'),turn('caWhereRecord','caAskKeeper','caMoveWithoutRecord')],'Adil recounts yesterday’s ship arrival and the two unloaded crates. Ask where the shipment record is kept.');
 if(s.phase==='manifest-talk')return spec('manifest','quaywarehouse','quaybasmakeeper',[turn('caWhereCrates',old,wrongOld),turn('caWhichFirst','caFirstCrate','caSecondCrate')],'Basma’s original manifest sends both labelled crates to the same place. Agree to carry the first one first.');
 if(s.phase==='clarify-talk')return spec('clarification','quaywarehouse','quaybasmakeeper',[turn(old,'caRepeatFemale','caUnderstood',{repeat:old}),turn('caWhereCrates',old,wrongOld)],'Ask Basma to repeat, then confirm the original destination before checking the supported manifest.');
 if(s.phase==='change-talk')return spec('change','receiptroom','quayfadilclerk',[turn('caWhatChanged',updated,'caChangeFirst'),turn('caWhatKeep','caKeepBoth','caDiscardOld')],'After the first delivery, Fadil changes only the second crate’s destination. Keep the earlier record beside its correction.');
 if(s.phase==='correction-talk')return spec('correction','receiptroom','quayfadilclerk',[turn(updated,'caRepeatMale','caUnderstood',{repeat:updated}),turn('caWhichChanged','caOnlySecond','caBothChanged'),turn('caWhatChanged',updated,wrongUpdated)],'Clarify the change and distinguish the new second destination from the unchanged first delivery.');
 if(s.phase==='receipt-talk')return spec('receipt',coastalArrivalRecipient(s).map,coastalArrivalRecipient(s).person,[turn('caWhereSecond',second,secondWrong),turn('caWhatHappened','caTwoDelivered','caNoneDelivered')],'The actual second recipient confirms the delivered crate. Recount what you did, rather than repeating the old plan.');
 if(s.phase==='account-talk')return spec('account','harbourlookout','quayaminmentor',[turn('caWhenShip',arrived,wrongTime),turn('caWhereFirst',first,firstWrong,{familiarWrite:true}),turn('caWhereSecond',second,secondWrong,{familiarWrite:true}),turn('caNextJourney','caCheckBefore','caCheckAfter')],'Tell Amin when the ship arrived, where each crate went and what you will check before a future journey.');
 if(s.phase==='report-talk')return spec('report','harbourarrival','quayhudacoordinator',[turn('caWhatAccount','caReportActual','caReportOldOnly'),turn('caWhatHappened','caTwoDelivered','caNoneDelivered',{familiarWrite:true}),turn('caWhatKeep','caKeepBoth','caDiscardOld'),turn('caNextJourney','caCheckBefore','caCheckAfter')],'Return to Huda with the actual arrival, both deliveries and retained correction. No future sailing is claimed.');
 return null;
}
export const coastalArrivalTurn=s=>coastalArrivalConversation(s)?.turns[s.turn]||null;
export function coastalArrivalReadings(s){const warehouse=s.original==='warehouse';return [
 {id:'arrival',map:'harbourarrival',object:'quay-entrance-account-card',models:['caShipMorning','caShipEvening'],answer:warehouse?'caShipMorning':'caShipEvening',words:['safina','sabahTime','masa','wusul'],hint:'The retained arrival account shows yesterday’s observed time, not a future schedule.'},
 {id:'first-delivery',map:warehouse?'quaywarehouse':'sailorrest',object:warehouse?'quay-warehouse-record-card':'quay-court-receipt-card',models:['caDeliveredFirstWarehouse','caDeliveredFirstCourt'],answer:warehouse?'caDeliveredFirstWarehouse':'caDeliveredFirstCourt',words:['sunduq','makhzan','musafir'],hint:'Compare the first labelled crate with its completed delivery record.'},
 {id:'correction',map:'receiptroom',object:'quay-record-current-card',models:['caSecondToCourt','caSecondToWarehouse'],answer:warehouse?'caSecondToCourt':'caSecondToWarehouse',words:['sunduq','sijill','tasheeh','makhzan'],hint:'The old manifest remains beside this revised second-crate account.'},
 {id:'second-delivery',map:warehouse?'sailorrest':'quaywarehouse',object:warehouse?'quay-court-receipt-card':'quay-warehouse-record-card',models:['caDeliveredSecondCourt','caDeliveredSecondWarehouse'],answer:warehouse?'caDeliveredSecondCourt':'caDeliveredSecondWarehouse',words:['sunduq','makhzan','musafir'],hint:'Use the actual second recipient’s receipt, not the first destination.'},
];}
export function coastalArrivalObjective(s){const c=coastalArrivalConversation(s);if(c)return c.brief;return {
 idle:'Speak to Huda at the harbour entrance.','find-sailor':'Meet Adil beside the two labelled crates on the quay.','find-keeper':'Ask Basma in the storehouse for the original shipment manifest.','check-manifest':'Read the supported original manifest on the quay and check the two crates and their destination.','first-work':s.work.held?'Carry the first crate to its original destination and place it on the delivery bench.':'Collect only the first labelled crate from the quay rack.','find-clerk':'Meet Fadil in the record room after the first delivery.','second-work':s.work.held?'Carry the second crate to its revised destination and place it on the delivery bench.':'Return to the quay for the second crate, using the confirmed correction.','find-recipient':'Speak to the person at the second crate’s actual destination.','find-mentor':'Tell Amin at the harbour lookout what happened.','find-coordinator':'Return to Huda with the arrival and corrected delivery account.',reported:s.readings.length<4?'Return to the four supported arrival, delivery and correction readings.':'The account is remembered. Revisit the six people and practise the Arrival Quay words before Amin’s trial.',
 }[s.phase]||'Return to the harbour account.';}
const specFor=(variant,id)=>{const s=freshCoastalArrival();s.variant=variant;s.original=coastalArrivalInitial(variant);s.current=coastalArrivalRevised(variant);s.phase=talks[id];return coastalArrivalConversation(s);};
export function validateCoastalArrival(v,{demo=false}={}){
 if(v===undefined)return freshCoastalArrival();
 const fail=()=>{throw new Error('Invalid Coastal Arrival save. Your current game has not changed.');};
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).sort().join(',')!==Object.keys(freshCoastalArrival()).sort().join(',')||v.version!==1||!COASTAL_ARRIVAL_PHASES.includes(v.phase)||v.revision!==rank(v)||['retainedOld','rested','discovery'].some(k=>typeof v[k]!=='boolean')||![null,'listen','recount'].includes(v.personal))fail();
 const r=rank(v),work=validateCoastalArrivalWork(v.work);
 if(r===0?v.variant!==null||v.original!==null||v.current!==null||v.arrival!==null:!COASTAL_ARRIVAL_VARIANTS.includes(v.variant)||v.original!==coastalArrivalInitial(v.variant)||v.current!==(r>=11?coastalArrivalRevised(v.variant):coastalArrivalInitial(v.variant))||v.arrival!==(v.variant==='warehouse-first'?'morning':'evening'))fail();
 if(work.variant!==v.variant||work.checked!==(r>=8)||work.revised!==(r>=11)||work.correctionConfirmed!==(r>=12)||work.reported!==(r===19)||v.retainedOld!==(r>=12))fail();
 const n=work.tasks.length;if(r<8&&n||r===8&&n>1||r>=9&&r<12&&n!==2||r===12&&![2,3].includes(n)||r>=13&&n!==4)fail();
 const c=coastalArrivalConversation(v),choices=[...new Set(COASTAL_ARRIVAL_VARIANTS.flatMap(variant=>Object.keys(talks).flatMap(id=>specFor(variant,id).turns.flatMap(t=>t.choices))))];
 const dialogue=validateNativeDialogue(v,c,{demo,fail,allChoices:choices,task,specForAttempt:a=>specFor(a?.variant,a?.id),attemptAllowed:a=>a.variant===v.variant&&a.revision===COASTAL_ARRIVAL_PHASES.indexOf(talks[a.id])&&a.revision<=v.revision&&(a.revision<v.revision||a.id===c?.id&&(a.turn<v.turn||a.turn===v.turn&&!a.correct))});
 const list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(x=>!allowed.includes(x)))fail();return [...a];};
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels))fail();
 const specs=coastalArrivalReadings(v),readings=list(v.readings,specs.map(x=>x.id)),returns=list(v.returns,Object.keys(COASTAL_ARRIVAL_RETURNS));
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,a])=>{const spec=specs.find(x=>x.id===id);if(!spec)fail();return [id,list(a,spec.models)];}));
 const demoSkips=list(v.demoSkips,COASTAL_ARRIVAL_DEMO_SKIPS);
 if(!demo&&demoSkips.length||r===0&&(dialogue.practised.length||dialogue.attempts.length||dialogue.repetitions)||r<19&&(readings.length||returns.length||Object.keys(readingModels).length||v.discovery||v.personal!==null)||readings.some(id=>readingModels[id]?.length!==2))fail();
 return {...v,...dialogue,work,readingModels,readings,returns,demoSkips};
}
function finish(s,id){
 if(id==='welcome')phase(s,'find-sailor');if(id==='arrival')phase(s,'find-keeper');if(id==='manifest')phase(s,'clarify-talk');if(id==='clarification')phase(s,'check-manifest');
 if(id==='change'){if(!applyCoastalArrivalWorkEvent(s.work,{type:'revise-manifest',destination:coastalArrivalRevised(s.variant)}))throw new Error('The first actual delivery must precede a revised manifest.');s.current=coastalArrivalRevised(s.variant);phase(s,'correction-talk');}
 if(id==='correction'){applyCoastalArrivalWorkEvent(s.work,{type:'confirm-correction'});s.retainedOld=true;phase(s,'second-work');}
 if(id==='receipt')phase(s,'find-mentor');if(id==='account')phase(s,'find-coordinator');
 if(id==='report'){if(!applyCoastalArrivalWorkEvent(s.work,{type:'report'}))throw new Error('Both actual deliveries must precede the report.');phase(s,'reported');}
}
const meetFor=s=>({'find-sailor':['arrival-talk','quayadilsailor'],'find-keeper':['manifest-talk','quaybasmakeeper'],'find-clerk':['change-talk','quayfadilclerk'],'find-recipient':['receipt-talk',coastalArrivalRecipient(s).person],'find-mentor':['account-talk','quayaminmentor'],'find-coordinator':['report-talk','quayhudacoordinator']}[s.phase]);
export function applyCoastalArrivalEvent(s,e,{demo=false}={}){
 if(!e)return false;
 if(e.type==='skip')return demo?applyDemoSkip(s,e):false;
 if(e.type==='start'&&s.phase==='idle'&&COASTAL_ARRIVAL_VARIANTS.includes(e.variant)){s.variant=e.variant;s.original=coastalArrivalInitial(e.variant);s.current=s.original;s.arrival=e.variant==='warehouse-first'?'morning':'evening';applyCoastalArrivalWorkEvent(s.work,{type:'begin',variant:e.variant});phase(s,'welcome-talk');return true;}
 const meet=meetFor(s);if(e.type==='meet'&&meet&&e.person===meet[1]){phase(s,meet[0]);return true;}
 if(e.type==='check-manifest'&&s.phase==='check-manifest'&&applyCoastalArrivalWorkEvent(s.work,e)){phase(s,'first-work');return true;}
 if(['first-work','second-work'].includes(s.phase)&&['take-crate','deliver-crate'].includes(e.type)){
  if(!applyCoastalArrivalWorkEvent(s.work,e))return false;
  if(e.type==='deliver-crate')phase(s,s.phase==='first-work'?'find-clerk':'find-recipient');return true;
 }
 const c=coastalArrivalConversation(s),result=applyNativeDialogue(s,e,c,{demo,task});if(result.changed){if(result.finished)finish(s,c.id);return true;}
 const reading=coastalArrivalReadings(s).find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.phase==='reported'&&reading&&reading.models.includes(e.line)){s.readingModels[reading.id]??=[];add(s.readingModels[reading.id],e.line);return true;}
 if(e.type==='reading'&&s.phase==='reported'&&reading&&s.readingModels[reading.id]?.length===2&&e.selected===reading.answer){add(s.readings,reading.id);return true;}
 if(e.type==='return'&&s.phase==='reported'&&Object.hasOwn(COASTAL_ARRIVAL_RETURNS,e.id)){add(s.returns,e.id);return true;}
 if(e.type==='rest'){s.rested=true;return true;}
 if(e.type==='discover'&&s.phase==='reported'){s.discovery=true;return true;}
 if(e.type==='personal'&&s.phase==='reported'&&['listen','recount'].includes(e.id)){s.personal=e.id;return true;}
 return false;
}
export const COASTAL_ARRIVAL_DEMO_SKIPS=['welcome','arrival','manifest','clarification','manifest-check','first-delivery','change','correction','second-delivery','receipt','account','report','reading'];
const targets={welcome:'find-sailor',arrival:'find-keeper',manifest:'clarify-talk',clarification:'check-manifest','manifest-check':'first-work','first-delivery':'find-clerk',change:'correction-talk',correction:'second-work','second-delivery':'find-recipient',receipt:'find-mentor',account:'find-coordinator',report:'reported',reading:'reported'};
function applyDemoSkip(s,e){
 if(!COASTAL_ARRIVAL_DEMO_SKIPS.includes(e.id)||e.variant!==undefined&&!COASTAL_ARRIVAL_VARIANTS.includes(e.variant)||s.practised.length||s.attempts.length||s.variant&&e.variant&&s.variant!==e.variant)return false;
 if(s.phase==='idle')applyCoastalArrivalEvent(s,{type:'start',variant:e.variant||'warehouse-first'},{demo:true});
 const target=COASTAL_ARRIVAL_PHASES.indexOf(targets[e.id]);if(rank(s)>target)return false;
 while(rank(s)<target){
  const c=coastalArrivalConversation(s);if(c){finish(s,c.id);continue;}
  const meet=meetFor(s);if(meet){phase(s,meet[0]);continue;}
  if(s.phase==='check-manifest'){applyCoastalArrivalEvent(s,{type:'check-manifest',count:2,destination:s.original},{demo:true});continue;}
  if(['first-work','second-work'].includes(s.phase)){
   const id=s.phase==='first-work'?'one':'two',destination=id==='one'?s.original:s.current;
   if(!s.work.held)applyCoastalArrivalEvent(s,{type:'take-crate',id},{demo:true});
   if(!applyCoastalArrivalEvent(s,{type:'deliver-crate',id,destination},{demo:true}))return false;continue;
  }
  return false;
 }
 add(s.demoSkips,e.id);
 if(e.id==='reading'){const specs=coastalArrivalReadings(s);s.readings=specs.map(r=>r.id);s.readingModels=Object.fromEntries(specs.map(r=>[r.id,[...r.models]]));}
 return true;
}
