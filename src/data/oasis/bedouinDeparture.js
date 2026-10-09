import {freshNativeDialogue,clearNativeDialogue,applyNativeDialogue,validateNativeDialogue,uniqueNativeId as add} from './boundedNativeDialogue.js';
import {freshBedouinDepartureWork,validateBedouinDepartureWork,applyBedouinDepartureWorkEvent} from './bedouinDepartureWork.js';
import {BEDOUIN_DEPARTURE_COMPANION as companion} from './bedouinDeparturePlaces.js';
import {BEDOUIN_DEPARTURE_LINES} from './bedouinDepartureLines.js';
export {BEDOUIN_DEPARTURE_LINES};
export const bedouinDepartureLine=(id,words={})=>BEDOUIN_DEPARTURE_LINES[id]||words[id];
export const DEPARTURE_PHASES=['idle','plan-talk','find-companion','brief-talk','ready-packing','packing','loading-report-talk','find-store','store-talk','find-planner','route-talk','find-council','council-talk','find-listener','road-talk','reported'];
const revisionFor=phase=>({idle:0,'plan-talk':1,'find-companion':1,'brief-talk':2,'ready-packing':2,packing:2,'loading-report-talk':3,'find-store':3,'store-talk':4,'find-planner':4,'route-talk':5,'find-council':5,'council-talk':6,'find-listener':6,'road-talk':7,reported:7})[phase];
const task='shared-loading-changed-departure-plan-and-council-relay';
const phase=(s,p)=>{s.phase=p;s.revision=revisionFor(p);s.turn=0;clearNativeDialogue(s);};
const turn=(prompt,answer,other,extra={})=>({prompt,answer,choices:[answer,other],...extra});
export const freshBedouinDeparture=()=>({version:1,phase:'idle',variant:null,order:null,lastLandmark:null,departureTime:null,revision:0,...freshNativeDialogue(),agreed:false,companionBriefed:false,loadingReported:false,delayed:false,routeChecked:false,councilReported:false,reported:false,readingModels:{},readings:[],returns:[],rested:false,discovery:false,personal:null,work:freshBedouinDepartureWork()});
export function bedouinDepartureConversation(s){
 if(!['blue','green'].includes(s.order)||!['hill','valley'].includes(s.lastLandmark))return null;
 const blue=s.order==='blue',own=blue?'dpCarryBlue':'dpCarryGreen',other=blue?'dpCarryGreen':'dpCarryBlue',companion=blue?'dpYouGreen':'dpYouBlue',wrongCompanion=blue?'dpYouBlue':'dpYouGreen',last=s.lastLandmark==='hill'?'dpLastHill':'dpLastValley',otherLast=s.lastLandmark==='hill'?'dpLastValley':'dpLastHill';
 const spec=(id,map,person,turns,brief)=>({id,map,person,turns,brief});
 if(s.phase==='plan-talk')return spec('plan','departurecircle','azizacoordinator',[
  turn('dpWhatDecision','dpTomorrowMorning','dpTomorrowEvening'),turn('dpWhoCompanion','dpMuradCompanion','dpAlone'),turn('dpWhatFirst',own,other),turn('dpWhatPromise','dpReportAfter','dpReportBefore'),
 ],'Agree the council’s pictured morning plan, divide the two bundles with Murad and promise to report after loading.');
 if(s.phase==='brief-talk')return spec('brief','packingroute','muradcompanion',[
  turn('dpWhichForMe',companion,wrongCompanion),turn(companion,'dpRepeatMale','dpUnderstood',{repeat:companion}),turn('dpWhatFirst',own,other,{familiarWrite:true}),
 ],'Tell Murad which bundle belongs to him, request repetition, then confirm your own bundle.');
 if(s.phase==='loading-report-talk')return spec('loading','packingroute','muradcompanion',[
  turn('dpWhatCompleted','dpBothLoaded','dpOneLoaded'),turn('dpWhoBlue',blue?'dpICarriedBlue':'dpMuradBlue',blue?'dpMuradBlue':'dpICarriedBlue'),turn('dpWhenReport','dpReportAfter','dpReportBefore'),
 ],'Both bundles have arrived and the manifest was inspected. Explain who carried the blue bundle and report the shared work.');
 if(s.phase==='store-talk')return spec('store','caravanstore','tamimstorekeeper',[
  turn('dpIsReady','dpBreadAfterRest','dpEverythingReady'),turn('dpWhyDelay','dpWaitBread','dpWaitBundle'),turn('dpNewTime','dpTomorrowEvening','dpTomorrowMorning'),turn('dpWhereMessage','dpMessageNotebook','dpMessageBundle',{familiarWrite:true}),
 ],'Tamim has inspected the loaded bundles. The pictured bread reserve is for after the rest, so the departure plan changes to evening. There is no real-time wait.');
 if(s.phase==='route-talk')return spec('route','maptent','nuhaplanner',[
  turn('dpLastPosition',last,otherLast),turn('dpWhatDestination','dpMountainDestination','dpRidgeDestination'),turn('dpIsSame','dpDifferentDestination','dpSameDestination'),turn('dpNewTime','dpTomorrowEvening','dpTomorrowMorning'),
 ],'Distinguish the actual last Stars landmark from the separate onward destination. The corrected time changes, while the destination stays the same.');
 if(s.phase==='council-talk')return spec('council','counciltent','sufyanscholar',[
  turn('dpDidKeepPromise','dpKeepPromise','dpNotLoaded'),turn('dpWhatChanged','dpTimeChanged','dpDestinationChanged'),turn('dpTomorrowEvening','dpRepeatMale','dpUnderstood',{repeat:'dpTomorrowEvening'}),turn('dpNewTime','dpTomorrowEvening','dpTomorrowMorning',{familiarWrite:true}),
 ],'Keep the council promise. Report the completed loading, clarify the changed evening time and retain the same destination.');
 if(s.phase==='road-talk')return spec('road','mountainroad','hafsatraveller',[
  turn('dpWhatYesterday','dpCheckedThenLoaded','dpLoadedThenChecked'),turn('dpTellCouncil','dpCouncilTold','dpCouncilNotTold'),turn('dpTomorrowEvening','dpRepeatFemale','dpUnderstood',{repeat:'dpTomorrowEvening'}),turn('dpNextAction','dpRestThenLeave','dpLeaveNow'),
 ],'Use the supported pictured-day timeline to retell the checked Stars route, later loading and council report to Hafsa, a new listener. Rest is available now; no calendar wait is required.');
 return null;
}
export const bedouinDepartureTurn=s=>bedouinDepartureConversation(s)?.turns[s.turn]||null;
export function bedouinDepartureObjective(s){
 const c=bedouinDepartureConversation(s);if(c)return c.brief;
 if(s.phase==='idle')return 'Speak to Aziza at the council picture and choose your bundle for the shared loading.';
 if(s.phase==='find-companion')return 'Find Murad beside the packing benches and confirm the divided load.';
 if(s.phase==='ready-packing')return 'Begin the shared loading with Murad. You carry the '+s.order+' bundle; he carries the other one.';
 if(s.phase==='packing'){
  if(s.work.phase==='await-inspection')return 'Both bundles are on their receiving benches. Inspect the manifest before reporting.';
  if(s.work.phase==='await-report')return 'Speak to Murad at his report position and explain the completed loading.';
  if(s.work.loads[s.order]==='source')return 'Take your '+s.order+' bundle from its packing bench. Leave Murad’s working squares clear.';
  if(s.work.loads[s.order]==='player')return 'Carry your bundle to its assigned receiving bench and load it there.';
  return 'Your bundle is loaded. Let Murad finish his own load and return before inspecting the manifest.';
 }
 const next={'find-store':'Speak to Tamim in the caravan store about the remaining preparation.','find-planner':'Take the revised evening message to Nuha in the map tent.','find-council':'Return to Sufyan in the council tent and explain what changed.','find-listener':'Meet Hafsa on the mountain road and retell the work and revised plan.'};
 return next[s.phase]||(s.readings.length<5?'Revisit the supported load, revised time, destination, timeline and plan-book readings.':'Your shared work and revised plan are remembered. Revisit the Camp people and practise the Departure words before the district trial.');
}
export const DEPARTURE_RETURNS={coordinator:'azizacoordinator',companion:'muradcompanion',scholar:'sufyanscholar',planner:'nuhaplanner',storekeeper:'tamimstorekeeper',traveller:'hafsatraveller'};
export function bedouinDepartureReadings(s){
 return [
  {id:'tied-load',map:'packingroute',object:'departure-load-order-card',models:['dpBagCord','dpLooseBag'],answer:'dpBagCord',words:['kis','habl','huzma'],hint:'The two bundles you loaded are visibly tied with cords.'},
  {id:'new-time',map:'counciltent',object:'departure-council-account-card',models:['dpTomorrowEvening','dpTomorrowMorning'],answer:'dpTomorrowEvening',words:['takhir','mawid','ghadan','sabahTime','masa'],hint:'Read the revised evening decision, rather than the earlier morning plan.'},
  {id:'destination',map:'maptent',object:'departure-destination-picture',models:['dpChooseRight','dpChooseLeft'],answer:'dpChooseRight',words:['wijha','yamin','yasar','akhtar','rihla'],hint:'The distinct onward destination is on the right of the supported fictional picture. The earlier ridge landmarks are on the left.'},
  {id:'sequence',map:'mountainroad',object:'departure-road-memory-card',models:['dpCheckedThenLoaded','dpLoadedThenChecked'],answer:'dpCheckedThenLoaded',words:['qabl','baad','ams','tahmil'],hint:'The pictured-day account puts the completed Stars route before the loading, not the other way round.'},
  {id:'plan-page',map:'counciltent',object:'departure-master-folio-card',models:['dpPlanPage','dpPlanBag'],answer:'dpPlanPage',words:['kitab','safha','khutta'],hint:'The plan has a supported page in this book. Reading it does not award the scholar’s manuscript page.'},
 ];
}
const talks={plan:'plan-talk',brief:'brief-talk',loading:'loading-report-talk',store:'store-talk',route:'route-talk',council:'council-talk',road:'road-talk'};
const specFor=(variant,id)=>{
 const parts=variant?.split('-');if(parts?.length!==2||!['blue','green'].includes(parts[0])||!['hill','valley'].includes(parts[1])||!talks[id])return null;
 return bedouinDepartureConversation({order:parts[0],lastLandmark:parts[1],phase:talks[id]});
};
export function validateBedouinDeparture(v,{demo=false}={}){
 if(v===undefined)return freshBedouinDeparture();
 const fail=()=>{throw new Error('This departure plan is invalid. Your current game has not changed.');};
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).sort().join(',')!==Object.keys(freshBedouinDeparture()).sort().join(',')||v.version!==1||!DEPARTURE_PHASES.includes(v.phase)||v.revision!==revisionFor(v.phase)||['agreed','companionBriefed','loadingReported','delayed','routeChecked','councilReported','reported','rested','discovery'].some(k=>typeof v[k]!=='boolean')||![null,'rest','companionship'].includes(v.personal))fail();
 const rank=DEPARTURE_PHASES.indexOf(v.phase),work=validateBedouinDepartureWork(v.work);
 if(v.phase==='idle'?v.order!==null||v.lastLandmark!==null||v.variant!==null||v.departureTime!==null:!['blue','green'].includes(v.order)||!['hill','valley'].includes(v.lastLandmark)||v.variant!==v.order+'-'+v.lastLandmark||v.departureTime!==(rank>=DEPARTURE_PHASES.indexOf('find-planner')?'evening':'morning'))fail();
 for(const[key,first]of [['agreed','find-companion'],['companionBriefed','ready-packing'],['loadingReported','find-store'],['delayed','find-planner'],['routeChecked','find-council'],['councilReported','find-listener'],['reported','reported']])if(v[key]!==(rank>=DEPARTURE_PHASES.indexOf(first)))fail();
 const allowedWork=rank<DEPARTURE_PHASES.indexOf('packing')?['idle']:v.phase==='packing'?['working','await-inspection','await-report']:v.phase==='loading-report-talk'?['await-report']:['reported'];
 if(!allowedWork.includes(work.phase)||work.phase!=='idle'&&work.order!==v.order||work.reported!==v.loadingReported)fail();
 const c=bedouinDepartureConversation(v),allChoices=[...new Set(['blue-hill','blue-valley','green-hill','green-valley'].flatMap(variant=>Object.keys(talks).flatMap(id=>specFor(variant,id).turns.flatMap(t=>t.choices))))];
 const dialogue=validateNativeDialogue(v,c,{demo,fail,allChoices,task,specForAttempt:a=>specFor(a?.variant,a?.id),attemptAllowed:a=>{
  if(a.variant!==v.variant||a.revision!==revisionFor(talks[a.id])||a.revision>v.revision)return false;
  return a.revision<v.revision||!c||a.id===c.id&&(a.turn<v.turn||a.turn===v.turn&&!a.correct);
 }});
 if(v.phase==='idle'&&(dialogue.attempts.length||dialogue.practised.length||dialogue.repetitions))fail();
 const readings=bedouinDepartureReadings(v),list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!readings.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,models])=>[id,list(models,readings.find(r=>r.id===id).models)])),read=list(v.readings,readings.map(r=>r.id)),returns=list(v.returns,Object.keys(DEPARTURE_RETURNS));
 if(!v.reported&&(read.length||Object.keys(readingModels).length||returns.length||v.discovery||v.personal!==null)||read.some(id=>readingModels[id]?.length!==2))fail();
 return {...v,...dialogue,work,readingModels,readings:read,returns};
}
export function applyBedouinDepartureEvent(s,e,{demo=false}={}){
 if(!e)return false;
 if(demo&&e.type==='skip')return applyDepartureDemoSkip(s,e);
 if(e.type==='start'&&s.phase==='idle'&&['blue','green'].includes(e.order)&&['hill','valley'].includes(e.lastLandmark)){
  s.order=e.order;s.lastLandmark=e.lastLandmark;s.variant=e.order+'-'+e.lastLandmark;s.departureTime='morning';phase(s,'plan-talk');return true;
 }
 const meetings={'find-companion':['brief-talk','muradcompanion',true],packing:['loading-report-talk','muradcompanion',s.work.phase==='await-report'],'find-store':['store-talk','tamimstorekeeper',true],'find-planner':['route-talk','nuhaplanner',true],'find-council':['council-talk','sufyanscholar',true],'find-listener':['road-talk','hafsatraveller',true]},meet=meetings[s.phase];
 if(e.type==='meet'&&meet&&meet[2]&&e.person===meet[1]){phase(s,meet[0]);return true;}
 const c=bedouinDepartureConversation(s),result=applyNativeDialogue(s,e,c,{demo,task});
 if(result.changed){
  if(result.finished){
   finishDepartureConversation(s,c.id);
  }
  return true;
 }
 if(e.type==='start-packing'&&s.phase==='ready-packing'&&e.order===s.order){if(!applyBedouinDepartureWorkEvent(s.work,e))return false;phase(s,'packing');return true;}
 if(s.phase==='packing'&&['companion-step','companion-arrived','take-bundle','load-bundle','inspect-loading'].includes(e.type))return applyBedouinDepartureWorkEvent(s.work,e);
 const reading=bedouinDepartureReadings(s).find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.reported&&reading&&reading.models.includes(e.line)){s.readingModels[reading.id]??=[];add(s.readingModels[reading.id],e.line);return true;}
 if(e.type==='reading'&&s.reported&&reading&&s.readingModels[reading.id]?.length===2&&e.selected===reading.answer){add(s.readings,reading.id);return true;}
 if(e.type==='return'&&s.reported&&Object.hasOwn(DEPARTURE_RETURNS,e.id)){add(s.returns,e.id);return true;}
 if(e.type==='rest'){s.rested=true;return true;}
 if(e.type==='discover'&&s.reported){s.discovery=true;return true;}
 if(e.type==='personal'&&s.reported&&['rest','companionship'].includes(e.id)){s.personal=e.id;return true;}
 return false;
}

// Both answered and demo-skipped conversations use these same story consequences.
function finishDepartureConversation(s,id){
   if(id==='plan'){s.agreed=true;phase(s,'find-companion');}
   if(id==='brief'){s.companionBriefed=true;phase(s,'ready-packing');}
   if(id==='loading'){s.loadingReported=true;if(!applyBedouinDepartureWorkEvent(s.work,{type:'report-loading'}))throw new Error('The inspected load must precede its report.');phase(s,'find-store');}
   if(id==='store'){s.delayed=true;s.departureTime='evening';phase(s,'find-planner');}
   if(id==='route'){s.routeChecked=true;phase(s,'find-council');}
   if(id==='council'){s.councilReported=true;phase(s,'find-listener');}
   if(id==='road'){s.reported=true;phase(s,'reported');}
}

export const BEDOUIN_DEPARTURE_DEMO_SKIPS=['plan','brief','packing','loading','store','route','council','road','reading'];
const demoTargets={plan:'find-companion',brief:'ready-packing',packing:'packing',loading:'find-store',store:'find-planner',route:'find-council',council:'find-listener',road:'reported',reading:'reported'};
function applyDepartureDemoSkip(s,e){
 if(!BEDOUIN_DEPARTURE_DEMO_SKIPS.includes(e.id)||!Number.isSafeInteger(e.minute)||e.minute<0||s.attempts.length||s.practised.length)return false;
 const order=s.order||e.order||'blue',lastLandmark=s.lastLandmark||e.lastLandmark||'valley';
 if(!['blue','green'].includes(order)||!['hill','valley'].includes(lastLandmark))return false;
 const target=DEPARTURE_PHASES.indexOf(demoTargets[e.id]);
 if(s.phase==='idle')applyBedouinDepartureEvent(s,{type:'start',order,lastLandmark},{demo:true});
 while(DEPARTURE_PHASES.indexOf(s.phase)<target||(e.id==='packing'&&s.phase==='packing'&&s.work.phase!=='await-report')){
  const c=bedouinDepartureConversation(s);
  if(c){finishDepartureConversation(s,c.id);continue;}
  const person={'find-companion':'muradcompanion','find-store':'tamimstorekeeper','find-planner':'nuhaplanner','find-council':'sufyanscholar','find-listener':'hafsatraveller'}[s.phase];
  if(person){applyBedouinDepartureEvent(s,{type:'meet',person},{demo:true});continue;}
  if(s.phase==='ready-packing'){applyBedouinDepartureEvent(s,{type:'start-packing',order:s.order},{demo:true});continue;}
  if(s.phase==='packing'){
   // Authored demo fixture only. This never claims either person's walked route.
   s.work={...freshBedouinDepartureWork(),phase:'await-report',order:s.order,companion:{...companion.report},workerStage:'ready',loads:{blue:'loaded',green:'loaded'},inspected:true,reported:false};
   if(e.id==='packing')break;
   applyBedouinDepartureEvent(s,{type:'meet',person:companion.person},{demo:true});continue;
  }
  return false;
 }
 if(e.id==='reading'){
  const readings=bedouinDepartureReadings(s);s.readings=readings.map(r=>r.id);s.readingModels=Object.fromEntries(readings.map(r=>[r.id,[...r.models]]));
 }
 return true;
}
