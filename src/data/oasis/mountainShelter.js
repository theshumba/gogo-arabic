// Bounded requests, actual place inspections, corrected allocation and future promise.
import {freshNativeDialogue,clearNativeDialogue,applyNativeDialogue,validateNativeDialogue,uniqueNativeId as add} from './boundedNativeDialogue.js';
import {freshMountainShelterWork,validateMountainShelterWork,applyMountainShelterWorkEvent,shelterWorkComplete,shelterLedger,MOUNTAIN_SHELTER_ACTORS as actors,MOUNTAIN_SHELTER_TASKS as tasks} from './mountainShelterWork.js';
import {MOUNTAIN_SHELTER_LINES} from './mountainShelterLines.js';
export {MOUNTAIN_SHELTER_LINES};
export const SHELTER_ORDERS=['cloth-first','carpentry-first'];
export const SHELTER_VARIANTS=['sami-quiet','rana-quiet'];
export const shelterTalkOrder=order=>['welcome','sami-request','rana-request','request-clarify','allocation',...(order==='carpentry-first'?['carpentry-start','cloth-start']:['cloth-start','carpentry-start']),'quiet-explain','dry-explain','assignment','assignment-clarify','correction','promise','promise-clarify','report'];
export const SHELTER_TALK_WORDS={welcome:['haja','malja','shart'],'sami-request':['haja','raha','dajij','malja'],'rana-request':['haja','raha','malja','shart'],'request-clarify':['haja','shart','raha'],allocation:['qumash','lawh','mismar','ruqaa'],'cloth-start':['khiyata','sitar','rabt','battaniya'],'carpentry-start':['minshar','tathbit','raf','haml'],'quiet-explain':['saqf','wisada','dajij','raha','ataba'],'dry-explain':['saqf','fahs','malja','shart'],assignment:['haja','shart','fahs'],'assignment-clarify':['haja','shart'],correction:['haja','shart','waad'],promise:['waad','ghadan','malja'],'promise-clarify':['waad','ghadan'],report:['haja','shart','waad','ghadan']};
export const SHELTER_RETURNS={coordinator:'shelterbasimcoordinator',cloth:actors.cloth.person,carpentry:actors.carpentry.person,storekeeper:'shelternuhastorekeeper',sami:'sheltersamirestvisitor',rana:'shelterranastopvisitor'};
const task='two-stated-shelter-requests-finite-work-physical-inspections-retained-assignment-and-promise';
const turn=(prompt,answer,other,extra={})=>({prompt,answer,choices:[answer,other],...extra});
export const freshMountainShelter=()=>({version:1,phase:'idle',variant:null,requestVariant:null,order:null,revision:0,completedTalks:[],...freshNativeDialogue(),requestsHeard:[],requestsClarified:false,materialsExplained:false,quietCheckExplained:false,dryCheckExplained:false,assignmentCompared:false,assignmentClarified:false,correctionExplained:false,oldAssignmentRetained:false,promiseExplained:false,promiseClarified:false,reported:false,inspectionModels:{},readingModels:{},readings:[],returns:[],rested:false,discovery:false,personal:null,work:freshMountainShelterWork()});
const phase=(s,p)=>{s.phase=p;s.revision=s.completedTalks.length+Number(p.endsWith('-talk'));s.turn=0;clearNativeDialogue(s);};
const visitors={sami:{map:'shelterlane',person:SHELTER_RETURNS.sami},rana:{map:'sheltercovered',person:SHELTER_RETURNS.rana}};
export function mountainShelterConversation(s){
 if(!SHELTER_VARIANTS.includes(s.variant))return null;
 const samiQuiet=s.variant==='sami-quiet',quiet=samiQuiet?'wsSamiQuiet':'wsRanaQuiet',dry=samiQuiet?'wsRanaDry':'wsSamiDry',otherQuiet=samiQuiet?'wsRanaQuiet':'wsSamiQuiet',otherDry=samiQuiet?'wsSamiDry':'wsRanaDry';
 const quietVisitor=visitors[samiQuiet?'sami':'rana'],dryVisitor=visitors[samiQuiet?'rana':'sami'];
 const spec=(id,map,person,turns,brief)=>({id,map,person,turns,words:SHELTER_TALK_WORDS[id],brief});
 if(s.phase==='welcome-talk')return spec('welcome','sheltercourt',SHELTER_RETURNS.coordinator,[turn('wsWhatNext','wsAskBoth','wsGuessBoth'),turn('wsSameNeed','wsDifferentNeeds','wsIdenticalNeeds'),turn('wsOldCardQuestion','wsKeepOld','wsDiscardOld')],'Ask both visitors about their separate needs. Keep the older assignment card.');
 if(s.phase==='sami-request-talk')return spec('sami-request',visitors.sami.map,visitors.sami.person,[turn('wsAskNeedMale',samiQuiet?'wsWantQuiet':'wsWantDry',samiQuiet?'wsWantDry':'wsWantQuiet'),turn(samiQuiet?'wsQuietCondition':'wsDryCondition',samiQuiet?'wsQuietAccess':'wsDryAccess',samiQuiet?'wsNoiseBlocked':'wsWetBlocked'),turn('wsAskPermission','wsAskFirst','wsCheckWithoutAsking')],'Hear Sami’s actual need and ask permission before examining a place. His waiting position does not assign his destination.');
 if(s.phase==='rana-request-talk')return spec('rana-request',visitors.rana.map,visitors.rana.person,[turn('wsAskNeedFemale',samiQuiet?'wsWantDry':'wsWantQuiet',samiQuiet?'wsWantQuiet':'wsWantDry'),turn(samiQuiet?'wsDryCondition':'wsQuietCondition',samiQuiet?'wsDryAccess':'wsQuietAccess',samiQuiet?'wsWetBlocked':'wsNoiseBlocked'),turn('wsAskPermission','wsAskFirst','wsCheckWithoutAsking')],'Hear Rana’s different need. Both visitors wait where you met them while you prepare and inspect the places.');
 if(s.phase==='request-clarify-talk')return spec('request-clarify','sheltercourt',SHELTER_RETURNS.coordinator,[turn(quiet,'wsRepeatMale','wsUnderstood',{repeat:quiet}),turn('wsQuietWho',quiet,otherQuiet)],'Repeat who asked for quiet, then record both requests before allocating materials.');
 if(s.phase==='allocation-talk')return spec('allocation','shelterstore',SHELTER_RETURNS.storekeeper,[turn('wsHowMuchCloth','wsTwoPanels','wsAllPanels'),turn('wsHowMuchWood','wsTwoBoards','wsAllBoards'),turn('wsReserveQuestion','wsReserveOnce','wsReserveAgain')],'Reserve two panels, one patch, two boards and four fasteners once, keeping the remaining stock.');
 if(s.phase==='cloth-start-talk')return spec('cloth-start',s.work.actors.cloth.map,actors.cloth.person,[turn('wsClothWhat','wsCurtainCover','wsTwoCurtains'),turn('wsToolsAfter','wsReturnTools','wsKeepTools')],'Rahat prepares one curtain and one cover, installs each separately and returns her tools.');
 if(s.phase==='carpentry-start-talk')return spec('carpentry-start',s.work.actors.carpentry.map,actors.carpentry.person,[turn('wsWoodWhat','wsBenchShelf','wsTwoShelves'),turn('wsBeforeCarry','wsWaitFixing','wsCarryUnfinished')],'Imad finishes the bench and shelf tops before carrying each to its own support.');
 if(s.phase==='quiet-explain-talk')return spec('quiet-explain',quietVisitor.map,quietVisitor.person,[turn('wsQuietRoofEnough','wsCheckQuiet','wsRoofEnough'),turn('wsQuietCondition','wsQuietAccess','wsNoiseBlocked')],'Hear the quiet visitor’s conditions, then walk to the quiet bay’s test card and inspect the actual finished place.');
 if(s.phase==='dry-explain-talk')return spec('dry-explain',dryVisitor.map,dryVisitor.person,[turn('wsDryBenchEnough','wsCheckDry','wsBenchEnough'),turn('wsDryCondition','wsDryAccess','wsWetBlocked')],'Hear the dry-storage conditions, then inspect the cover and shelf at the dry bay’s test card.');
 if(s.phase==='assignment-talk')return spec('assignment','shelterstore',SHELTER_RETURNS.storekeeper,[turn('wsOldQuietWho',otherQuiet,quiet),turn('wsMatchesRequests','wsSwapped','wsAlreadyCorrect'),turn('wsCheckedHowMany','wsBothChecked','wsOneChecked')],'Compare the older swapped assignment with both actual requests and both completed place checks.');
 if(s.phase==='assignment-clarify-talk')return spec('assignment-clarify','shelterstore',SHELTER_RETURNS.storekeeper,[turn('wsSwapped','wsRepeatFemale','wsUnderstood',{repeat:'wsSwapped'}),turn('wsMatchesRequests','wsSwapped','wsAlreadyCorrect')],'Ask Nuha to repeat the mistake without erasing the older card.');
 if(s.phase==='correction-talk')return spec('correction','shelterstore',SHELTER_RETURNS.storekeeper,[turn('wsOldCardQuestion','wsKeepOld','wsDiscardOld',{familiarWrite:true}),turn('wsCorrectQuietWho',quiet,otherQuiet),turn('wsCorrectDryWho',dry,otherDry)],'Keep the older card and correct each destination to match the visitor who requested it.');
 if(s.phase==='promise-talk')return spec('promise','sheltercourt',SHELTER_RETURNS.coordinator,[turn('wsPromiseWhen','wsTomorrowNoon','wsYesterdayNoon'),turn('wsKeepPromiseQuestion','wsReturnTomorrow','wsNoReturn'),turn('wsUseNowQuestion','wsNoWeatherPromise','wsPromiseClear')],'Promise to return tomorrow at noon and examine both places. Do not promise tomorrow’s weather.');
 if(s.phase==='promise-clarify-talk')return spec('promise-clarify','sheltercourt',SHELTER_RETURNS.coordinator,[turn('wsTomorrowNoon','wsRepeatMale','wsUnderstood',{repeat:'wsTomorrowNoon'}),turn('wsPromiseWhen','wsTomorrowNoon','wsYesterdayNoon')],'Repeat tomorrow’s meeting time and confirm the future promise.');
 if(s.phase==='report-talk')return spec('report','sheltercourt',SHELTER_RETURNS.coordinator,[turn('wsReportWhat','wsTwoPrepared','wsOnlyPrepared'),turn('wsStockLeft','wsStockRemaining','wsNoStock'),turn('wsKeepPromiseQuestion','wsReturnTomorrow','wsNoReturn',{familiarWrite:true})],'Report both prepared and inspected places, remaining materials and the promise to return.');
 return null;
}
export const mountainShelterTurn=s=>mountainShelterConversation(s)?.turns[s.turn]||null;
export const mountainShelterInspections=()=>[
 {id:'quiet',map:'shelterlane',object:'shelter-lane-test-card',models:['wsQuietReady','wsQuietNotReady'],answer:'wsQuietReady',words:['sitar','wisada','raha','ataba'],hint:'The quiet bay has its installed curtain and seat. Its working approach stays clear.'},
 {id:'dry',map:'sheltercovered',object:'shelter-covered-test-card',models:['wsDryReady','wsDryNotReady'],answer:'wsDryReady',words:['saqf','fahs','malja','shart'],hint:'The dry bay has its installed cover and shelf. This is its own check, separate from quiet rest.'},
];
export function mountainShelterReadings(s){const samiQuiet=s?.variant!=='rana-quiet';return [
 {id:'requests',map:'sheltercourt',object:'shelter-court-requests-card',models:['wsSamiQuiet','wsSamiDry'],answer:samiQuiet?'wsSamiQuiet':'wsSamiDry',words:['haja','shart','raha'],hint:'Revisit Sami’s stated request; the other visitor asked for the different place.'},
 {id:'finite-stock',map:'shelterstore',object:'shelter-store-stock-card',models:['wsStockRemaining','wsNoStock'],answer:'wsStockRemaining',words:['qumash','ruqaa','lawh','mismar'],hint:'One panel, one patch, two boards and two fasteners remain after the finite repair work.'},
 {id:'older-assignment',map:'shelterstore',object:'shelter-store-old-card',models:['wsSamiQuiet','wsRanaQuiet'],answer:samiQuiet?'wsRanaQuiet':'wsSamiQuiet',words:['haja','shart','fahs'],hint:'This is the older swapped assignment, deliberately kept beside the corrected card.'},
 {id:'future-promise',map:'sheltercourt',object:'shelter-court-promise-card',models:['wsTomorrowNoon','wsYesterdayNoon'],answer:'wsTomorrowNoon',words:['waad','ghadan','waqt'],hint:'The corrected allocation has a promise to return tomorrow at noon, not a claim about the weather.'},
];}
const nextTalk=s=>shelterTalkOrder(s.order)[s.completedTalks.length]||null;
const possiblePhases=s=>{const id=nextTalk(s);if(!id)return ['reported'];for(const place of ['quiet','dry'])if(s.completedTalks.includes(place+'-explain')&&!s.work[place+'Checked'])return ['inspect-'+place];if(id==='welcome')return ['idle','welcome-talk'];if(id==='quiet-explain'&&!shelterWorkComplete(s.work))return ['working'];return ['find-'+id,id+'-talk'];};
const specFor=(variant,order,id)=>{const s=freshMountainShelter();s.variant=variant;s.requestVariant=variant;s.order=order;s.phase=id+'-talk';return mountainShelterConversation(s);};
export function mountainShelterObjective(s){
 const c=mountainShelterConversation(s);if(c)return c.brief;
 if(s.phase==='idle')return 'Speak to Basim at the raised repair frame about the changed Weather plan.';
 if(s.phase==='working')return 'Rahat and Imad are preparing both places from the allocated materials. Hear each visitor’s conditions when the work is finished.';
 if(s.phase.startsWith('inspect-'))return mountainShelterInspections().find(r=>s.phase==='inspect-'+r.id)?.hint||'Inspect the requested place.';
 if(s.phase==='reported')return s.readings.length<4?'Revisit the request card, remaining stock, older swapped assignment and future promise.':'Both places are inspected and correctly assigned. Revisit the people and practise the Shelter words.';
 const person=specFor(s.variant||'sami-quiet',s.order||'cloth-first',nextTalk(s))?.person;
 return 'Meet '+({shelterbasimcoordinator:'Basim at the repair frame',shelterrahatclothmaker:'Rahat in the cloth room',shelterimadcarpenter:'Imad in the repair house',shelternuhastorekeeper:'Nuha in the store',sheltersamirestvisitor:'Sami at his waiting place in the lane',shelterranastopvisitor:'Rana at her waiting place in the covered courtyard'}[person]||'the next person')+'.';
}
export function validateMountainShelter(v,{demo=false}={}){
 if(v===undefined)return freshMountainShelter();const fail=()=>{throw new Error('This Shelter Workshop journey is invalid. Your current game has not changed.');},fresh=freshMountainShelter();
 const booleans=['requestsClarified','materialsExplained','quietCheckExplained','dryCheckExplained','assignmentCompared','assignmentClarified','correctionExplained','oldAssignmentRetained','promiseExplained','promiseClarified','reported','rested','discovery'];
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).sort().join(',')!==Object.keys(fresh).sort().join(',')||v.version!==1||typeof v.phase!=='string'||!Array.isArray(v.completedTalks)||booleans.some(k=>typeof v[k]!=='boolean')||![null,'work-memory','quiet-memory'].includes(v.personal))fail();
 const s={...v,work:validateMountainShelterWork(v.work)},order=shelterTalkOrder(v.order),done=v.completedTalks;
 if(done.length>order.length||done.some((id,i)=>id!==order[i])||!possiblePhases(s).includes(v.phase)||v.revision!==done.length+Number(v.phase.endsWith('-talk')))fail();
 if(v.phase==='idle'?v.variant!==null||v.requestVariant!==null||v.order!==null:!SHELTER_VARIANTS.includes(v.variant)||v.requestVariant!==v.variant||!SHELTER_ORDERS.includes(v.order))fail();
 for(const[k,id]of[['requestsClarified','request-clarify'],['materialsExplained','allocation'],['quietCheckExplained','quiet-explain'],['dryCheckExplained','dry-explain'],['assignmentCompared','assignment'],['assignmentClarified','assignment-clarify'],['correctionExplained','correction'],['oldAssignmentRetained','correction'],['promiseExplained','promise'],['promiseClarified','promise-clarify'],['reported','report']])if(v[k]!==done.includes(id))fail();
 const expectedRequests=['sami','rana'].filter(id=>done.includes(id+'-request'));if(!Array.isArray(v.requestsHeard)||JSON.stringify(v.requestsHeard)!==JSON.stringify(expectedRequests))fail();
 const w=s.work;
 if(w.variant!==(v.requestsClarified?v.variant:null)||w.suppliesReserved!==v.materialsExplained||w.assignmentsCorrected!==v.correctionExplained||w.oldAssignmentKept!==v.oldAssignmentRetained||w.promiseKept!==v.promiseClarified||w.reported!==v.reported||Object.keys(actors).some(role=>w.jobs[role]!==done.includes(role+'-start')))fail();
 const expectedWork=!v.requestsClarified?'idle':!v.materialsExplained?'await-reservation':!shelterWorkComplete(w)?'working':!w.quietChecked||!w.dryChecked?'await-checks':!v.correctionExplained?'await-correction':!v.promiseClarified?'await-promise':!v.reported?'await-report':'reported';if(w.phase!==expectedWork||w.quietChecked&&!v.quietCheckExplained||w.dryChecked&&!v.dryCheckExplained||done.includes('dry-explain')&&!w.quietChecked||v.assignmentCompared&&(!w.quietChecked||!w.dryChecked))fail();
 const c=mountainShelterConversation(s),allChoices=[...new Set(SHELTER_VARIANTS.flatMap(variant=>order.flatMap(id=>specFor(variant,v.order,id).turns.flatMap(t=>t.choices))))];
 const dialogue=validateNativeDialogue(v,c,{demo,fail,allChoices,task,specForAttempt:a=>specFor(a?.variant,v.order,a?.id),attemptAllowed:a=>a.variant===v.variant&&a.revision===order.indexOf(a.id)+1&&(done.includes(a.id)||c?.id===a.id&&(a.turn<v.turn||a.turn===v.turn&&!a.correct))});
 if(v.phase==='idle'&&(dialogue.attempts.length||dialogue.practised.length||dialogue.repetitions||v.rested))fail();
 const list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const modelLists=(value,definitions)=>{if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).some(id=>!definitions.some(r=>r.id===id)))fail();return Object.fromEntries(Object.entries(value).map(([id,models])=>[id,list(models,definitions.find(r=>r.id===id).models)]));};
 const inspections=mountainShelterInspections(),inspectionModels=modelLists(v.inspectionModels,inspections);
 for(const r of inspections)if(inspectionModels[r.id]&&!done.includes(r.id+'-explain')||w[r.id+'Checked']&&inspectionModels[r.id]?.length!==2)fail();
 const readings=mountainShelterReadings(s),readingModels=modelLists(v.readingModels,readings),read=list(v.readings,readings.map(r=>r.id)),returns=list(v.returns,Object.keys(SHELTER_RETURNS));
 if(!v.reported&&(read.length||Object.keys(readingModels).length||returns.length||v.discovery||v.personal!==null)||read.some(id=>readingModels[id]?.length!==2))fail();
 return {...s,...dialogue,completedTalks:[...done],requestsHeard:[...v.requestsHeard],inspectionModels,readingModels,readings:read,returns};
}
function finish(s,id){
 const work=e=>{if(!applyMountainShelterWorkEvent(s.work,e))throw new Error('Actual finished places and their inspections must precede this consequence.');};
 if(['sami-request','rana-request'].includes(id))add(s.requestsHeard,id.slice(0,-8));
 if(id==='request-clarify'){s.requestsClarified=true;work({type:'record-requests',variant:s.variant});}
 if(id==='allocation'){s.materialsExplained=true;work({type:'reserve-supplies'});}
 if(id.endsWith('-start'))work({type:'start-job',role:id.slice(0,-6)});
 if(id==='quiet-explain')s.quietCheckExplained=true;
 if(id==='dry-explain')s.dryCheckExplained=true;
 if(id==='assignment')s.assignmentCompared=true;
 if(id==='assignment-clarify')s.assignmentClarified=true;
 if(id==='correction'){s.correctionExplained=true;s.oldAssignmentRetained=true;work({type:'correct-assignments'});}
 if(id==='promise')s.promiseExplained=true;
 if(id==='promise-clarify'){s.promiseClarified=true;work({type:'keep-promise'});}
 if(id==='report'){s.reported=true;work({type:'report-work'});}
 add(s.completedTalks,id);phase(s,possiblePhases(s)[0]);
}
export function applyMountainShelterEvent(current,e,{demo=false}={}){
 if(!e)return false;let s;try{s=validateMountainShelter(current,{demo});}catch{return false;}let changed=false;
 if(demo&&e.type==='skip'){changed=applyShelterDemoSkip(s,e);if(!changed)return false;try{Object.assign(current,validateMountainShelter(s,{demo:true}));return true;}catch{return false;}}
 if(e.type==='start'&&s.phase==='idle'&&SHELTER_VARIANTS.includes(e.variant)&&SHELTER_ORDERS.includes(e.order)){s.variant=e.variant;s.requestVariant=e.variant;s.order=e.order;phase(s,'welcome-talk');changed=true;}
 if(e.type==='meet'&&!mountainShelterConversation(s)&&s.phase.startsWith('find-')){const c=specFor(s.variant,s.order,nextTalk(s));if(e.person===c?.person){phase(s,c.id+'-talk');changed=true;}}
 if(['worker-step','worker-warp','worker-arrived','worker-work'].includes(e.type)&&s.materialsExplained&&!s.work.reported){changed=applyMountainShelterWorkEvent(s.work,e);if(changed&&s.phase==='working')phase(s,possiblePhases(s)[0]);}
 if(!changed){const c=mountainShelterConversation(s),r=applyNativeDialogue(s,e,c,{demo,task});if(r.changed){changed=true;if(r.finished)try{finish(s,c.id);}catch{return false;}}}
 const inspection=mountainShelterInspections().find(r=>r.id===e.id),ledger=shelterLedger(s.work);
 if(e.type==='inspection-model'&&inspection&&s.phase==='inspect-'+inspection.id&&inspection.models.includes(e.line)){s.inspectionModels[inspection.id]??=[];add(s.inspectionModels[inspection.id],e.line);changed=true;}
 if(e.type==='inspection'&&inspection&&s.phase==='inspect-'+inspection.id&&s.inspectionModels[inspection.id]?.length===2&&e.selected===inspection.answer&&ledger[inspection.id+'Prepared']){changed=applyMountainShelterWorkEvent(s.work,{type:'check-place',place:inspection.id});if(changed)phase(s,possiblePhases(s)[0]);}
 const reading=mountainShelterReadings(s).find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.reported&&reading&&reading.models.includes(e.line)){s.readingModels[reading.id]??=[];add(s.readingModels[reading.id],e.line);changed=true;}
 if(e.type==='reading'&&s.reported&&reading&&s.readingModels[reading.id]?.length===2&&e.selected===reading.answer&&!s.readings.includes(reading.id)){add(s.readings,reading.id);changed=true;}
 if(e.type==='return'&&s.reported&&Object.hasOwn(SHELTER_RETURNS,e.id)&&!s.returns.includes(e.id)){add(s.returns,e.id);changed=true;}
 if(e.type==='rest'&&s.phase!=='idle'&&!s.rested){s.rested=true;changed=true;}
 if(e.type==='discover'&&s.reported&&!s.discovery){s.discovery=true;changed=true;}
 if(e.type==='personal'&&s.reported&&['work-memory','quiet-memory'].includes(e.id)&&s.personal!==e.id){s.personal=e.id;changed=true;}
 if(!changed)return false;try{Object.assign(current,validateMountainShelter(s,{demo}));return true;}catch{return false;}
}
export const MOUNTAIN_SHELTER_DEMO_SKIPS=[...shelterTalkOrder('cloth-first'),'work-ready','inspect-quiet','inspect-dry','reading'];
function applyShelterDemoSkip(s,e){
 if(!MOUNTAIN_SHELTER_DEMO_SKIPS.includes(e.id)||s.attempts.length||s.practised.length||e.variant!==undefined&&!SHELTER_VARIANTS.includes(e.variant)||e.order!==undefined&&!SHELTER_ORDERS.includes(e.order))return false;
 if(s.phase!=='idle'&&(e.variant!==undefined&&e.variant!==s.variant||e.order!==undefined&&e.order!==s.order))return false;
 const before=JSON.stringify(s);if(s.phase==='idle'){s.variant=e.variant||'sami-quiet';s.requestVariant=s.variant;s.order=e.order||'cloth-first';phase(s,'welcome-talk');}
 const order=shelterTalkOrder(s.order),target=e.id==='work-ready'?order.indexOf('quiet-explain'):e.id==='inspect-quiet'?order.indexOf('dry-explain'):e.id==='inspect-dry'?order.indexOf('assignment'):e.id==='reading'?order.length:order.indexOf(e.id)+1;
 const prepared=()=>{if(Object.keys(actors).some(role=>!s.work.jobs[role]))return false;for(const role of Object.keys(actors))s.work.actors[role]={...actors[role].home,task:tasks[role].length,started:false,elapsed:0};s.work.phase='await-checks';phase(s,possiblePhases(s)[0]);return true;};
 const inspected=place=>{const r=mountainShelterInspections().find(r=>r.id===place);s.inspectionModels[place]=[...r.models];if(!applyMountainShelterWorkEvent(s.work,{type:'check-place',place}))return false;phase(s,possiblePhases(s)[0]);return true;};
 let count=0;while(s.completedTalks.length<target&&count++<60){const c=mountainShelterConversation(s);if(c){try{finish(s,c.id);}catch{return false;}continue;}if(s.phase==='working'){if(!prepared())return false;continue;}if(s.phase.startsWith('inspect-')){if(!inspected(s.phase.slice(8)))return false;continue;}if(s.phase.startsWith('find-')){phase(s,nextTalk(s)+'-talk');continue;}return false;}
 if(s.completedTalks.length<target)return false;
 if(e.id==='work-ready'&&!s.quietCheckExplained&&!prepared())return false;
 if(e.id.startsWith('inspect-')&&!s.work[e.id.slice(8)+'Checked']&&!inspected(e.id.slice(8)))return false;
 if(e.id==='reading'){const readings=mountainShelterReadings(s);s.readings=readings.map(r=>r.id);s.readingModels=Object.fromEntries(readings.map(r=>[r.id,[...r.models]]));}
 return JSON.stringify(s)!==before;
}
