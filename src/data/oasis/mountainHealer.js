// Unregistered journey: source dialogue, finite help and bounded memories, without earned learning.
import {freshNativeDialogue,clearNativeDialogue,applyNativeDialogue,validateNativeDialogue,uniqueNativeId as add} from './boundedNativeDialogue.js';
import {freshMountainHealerWork,validateMountainHealerWork,applyMountainHealerWorkEvent,healerHelpComplete} from './mountainHealerWork.js';
import {MOUNTAIN_HEALER_ACTORS as actors,MOUNTAIN_HEALER_STOPS as stops} from './mountainHealerPlaces.js';
import {MOUNTAIN_HEALER_LINES} from './mountainHealerLines.js';
export {MOUNTAIN_HEALER_LINES};
export const mountainHealerLine=(id,words={})=>MOUNTAIN_HEALER_LINES[id]||words[id];
export const HEALER_ORDERS=['chair-first','message-first'];
export const healerInitialDestination=variant=>variant==='inside'?'shade':variant==='shade'?'inside':null;
export const healerTalkOrder=order=>['welcome','quiet','quiet-clarify','family','family-clarify','record',...(order==='message-first'?['message','revision','plan']:['revision','plan','message']),'help','report'];
const task='two-distinct-requests-revised-waiting-place-and-family-message';
const talkPhase=id=>id+'-talk';
const turn=(prompt,answer,other,extra={})=>({prompt,answer,choices:[answer,other],...extra});
export const HEALER_TALK_WORDS={welcome:['haja','zaair','musaada'],quiet:['idhn','sudaa','qalaq','intizar','ghurfa','zill'], 'quiet-clarify':['intizar','ghurfa','zill'],family:['risala','idhn','zaair'], 'family-clarify':['risala','idhn'],record:['haja','risala','intizar','ghurfa','zill'],revision:['risala','intizar','ghurfa','zill'],plan:['minshafa','intizar','ghurfa','zill'],message:['risala','zaair','tabib'],help:['minshafa','intizar','mawid','ghurfa','zill'],report:['musaada','intizar','minshafa','risala','ghurfa','zill']};
export const HEALER_RETURNS={steward:'courtsihamsteward',healer:'courtanwarhealer',visitor:'courtbadrvisitor',familyVisitor:'courtruqayyavisitor',relative:'courtmunaaccompanier',gardener:'courtsamargardener'};
export const freshMountainHealer=()=>({version:1,phase:'idle',variant:null,order:null,initialDestination:null,destination:null,recipient:null,revision:0,completedTalks:[],...freshNativeDialogue(),quietRequested:false,familyRequested:false,requestRevised:false,planConfirmed:false,messageRelayed:false,helpConfirmed:false,reported:false,readingModels:{},readings:[],returns:[],rested:false,discovery:false,personal:null,work:freshMountainHealerWork()});
const phase=(s,p)=>{s.phase=p;s.revision=s.completedTalks.length+Number(p.endsWith('-talk'));s.turn=0;clearNativeDialogue(s);};
export function mountainHealerConversation(s){
 if(!['inside','shade'].includes(s.variant))return null;
 const initialShade=s.initialDestination==='shade',shade=s.variant==='shade',initial=initialShade?'mhWantShade':'mhWantRoom',otherInitial=initialShade?'mhWantRoom':'mhWantShade',changed=shade?'mhNowShade':'mhNowRoom',otherChanged=shade?'mhNowRoom':'mhNowShade';
 const spec=(id,map,person,turns,brief)=>({id,map,person,turns,words:HEALER_TALK_WORDS[id],brief});
 if(s.phase==='welcome-talk')return spec('welcome','healerreception','courtsihamsteward',[turn('mhFirst','mhAskVisitors','mhChooseForThem'),turn('mhWhoChooses','mhVisitorChooses','mhIChoose')],'Siham asks you to hear both visitors’ requests before arranging help.');
 if(s.phase==='quiet-talk')return spec('quiet','healercourt','courtbadrvisitor',[turn('mhMayAsk','mhYesAsk','mhNotNow'),turn('mhCondition',shade?'mhWorry':'mhHeadache',shade?'mhHeadache':'mhWorry'),turn('mhWaitingWhere',initial,otherInitial)],'Ask Badr’s permission, hear how he feels, then hear where he wants to wait.');
 if(s.phase==='quiet-clarify-talk')return spec('quiet-clarify','healercourt','courtbadrvisitor',[turn(initial,'mhRepeatMale','mhUnderstood',{repeat:initial}),turn('mhWaitingWhere',initial,otherInitial)],'Ask Badr to repeat, then confirm his original waiting request.');
 if(s.phase==='family-talk')return spec('family','healerreception','courtruqayyavisitor',[turn('mhWhoJoin','mhWantMuna','mhWantDoctor'),turn('mhWhereJoin','mhFamilyHere','mhFamilyGarden'),turn('mhRelayPermission','mhYesRelay','mhNoRelay')],'Ruqayya wants Muna to join her here and gives permission to pass on that message.');
 if(s.phase==='family-clarify-talk')return spec('family-clarify','healerreception','courtruqayyavisitor',[turn('mhWantMuna','mhRepeatFemale','mhUnderstood',{repeat:'mhWantMuna'}),turn('mhWhoJoin','mhWantMuna','mhWantDoctor')],'Repeat Ruqayya’s request without replacing her chosen family member with the healer.');
 if(s.phase==='record-talk')return spec('record','healerreception','courtsihamsteward',[turn('mhWhatFirstVisitor',initial,otherInitial),turn('mhWhatSecondVisitor','mhMunaMessage','mhDoctorMessage'),turn('mhWhoChooses','mhVisitorChooses','mhIChoose')],'Tell reception the two different requests. The waiting place and family recipient are separate facts.');
 if(s.phase==='revision-talk')return spec('revision','healerreception','courtanwarhealer',[turn(changed,'mhRepeatMale','mhUnderstood',{repeat:changed}),turn('mhChangedRequest',changed,otherChanged),turn('mhDidMessageChange','mhSameMessage','mhChangedMessage')],'Anwar relays Badr’s changed waiting request. Ruqayya’s message still goes to Muna.');
 if(s.phase==='plan-talk')return spec('plan','healerreception','courtsihamsteward',[turn('mhPrepareWhere',shade?'mhPrepareShade':'mhPrepareRoom',shade?'mhPrepareRoom':'mhPrepareShade'),turn('mhWhichSupply','mhOneTowel','mhTwoTowels'),turn('mhDidMessageChange','mhSameMessage','mhChangedMessage')],'Agree the revised waiting place and the one towel available.');
 if(s.phase==='message-talk')return spec('message',s.work.actors.relative.map,'courtmunaaccompanier',[turn('mhWhoMessage','mhForMuna','mhForDoctor'),turn('mhWhereJoin','mhFamilyHere','mhFamilyGarden',{familiarWrite:true}),turn('mhWhatNext','mhWillJoin','mhWillStay')],'Pass Ruqayya’s message to Muna. She will walk to Ruqayya in reception.');
 if(s.phase==='help-talk')return spec('help',s.work.actors.visitor.map,'courtbadrvisitor',[turn('mhRightPlace',shade?'mhYesShade':'mhYesRoom',shade?'mhYesRoom':'mhYesShade'),turn('mhReceivedHelp','mhReadyTowel','mhNothingReady'),turn('mhWhatNext','mhWaitAppointment','mhLeaveNow')],'Confirm the prepared place with Badr after Muna has joined Ruqayya. This is waiting help, without a treatment outcome.');
 if(s.phase==='report-talk')return spec('report','healerreception','courtsihamsteward',[turn('mhPrepareWhere',shade?'mhPrepareShade':'mhPrepareRoom',shade?'mhPrepareRoom':'mhPrepareShade',{familiarWrite:true}),turn('mhDidMunaCome','mhMunaCame','mhMunaNotCome'),turn('mhIsCure','mhHelpNotTreatment','mhTreatment')],'Report the actual requested help and Muna’s arrival. Preparing a chair does not diagnose or cure anyone.');
 return null;
}
export const mountainHealerTurn=s=>mountainHealerConversation(s)?.turns[s.turn]||null;
export function mountainHealerReadings(s){return [
 {id:'waiting-account',map:'healerquietroom',object:'healer-quiet-account-card',models:['mhNowRoom','mhNowShade'],answer:s.destination==='inside'?'mhNowRoom':'mhNowShade',words:['intizar','ghurfa','zill'],hint:'Remember the revised request, rather than Badr’s original place.'},
 {id:'family-message',map:'healerfamilyhouse',object:'healer-family-message-card',models:['mhForMuna','mhForDoctor'],answer:'mhForMuna',words:['risala','tabib'],hint:'The actual family message names Muna as its recipient.'},
 {id:'washing',map:'healerspringwalk',object:'healer-spring-soap-card',models:['mhSoap','mhTowel'],answer:'mhSoap',words:['sabun','minshafa'],hint:'The supported soap dish is beside the washing place.'},
 {id:'garden',map:'healerherbgarden',object:'healer-garden-bed:0',models:['mhPlant','mhBandage'],answer:'mhPlant',words:['nabta','dimad'],hint:'The raised bed contains plants. Naming them is not a remedy instruction.'},
];}
const preparingComplete=s=>s.work.prepared&&s.work.actors.steward.phase==='home'&&s.work.actors.visitor.phase==='settled';
const nextTalk=s=>healerTalkOrder(s.order)[s.completedTalks.length]||null;
function possiblePhases(s){
 const next=nextTalk(s);
 const before={welcome:['idle','welcome-talk'],quiet:['find-quiet','quiet-talk'],'quiet-clarify':['quiet-clarify-talk'],family:['find-family','family-talk'],'family-clarify':['family-clarify-talk'],record:['find-steward','record-talk'],revision:['find-healer','revision-talk'],plan:['find-plan','plan-talk'],report:['find-report','report-talk']};
 if(next==='message')return !s.planConfirmed||preparingComplete(s)?['find-relative','message-talk']:['helping'];
 if(next==='help')return healerHelpComplete(s.work)?['find-help','help-talk']:['waiting'];
 return next?before[next]:['reported'];
}
export function mountainHealerObjective(s){
 const c=mountainHealerConversation(s);if(c)return c.brief;
 return {idle:'Speak to Siham at reception.','find-quiet':'Ask Badr in the court what help he wants.','find-family':'Hear Ruqayya’s separate request in reception.','find-steward':'Report both requests to Siham.','find-healer':'Hear the changed waiting request from Anwar.','find-plan':'Agree the revised waiting plan with Siham.','find-relative':'Pass Ruqayya’s message to Muna in the family house.',helping:'Siham carries the one towel to the revised waiting place. Badr will go there when it is ready.',waiting:'The waiting place and family visit are in progress. Meet Badr once both are ready.','find-help':'Confirm the requested place with Badr.','find-report':'Return to Siham with the actual help and family arrival.',reported:s.readings.length<4?'Revisit the waiting account, family message, washing dish and garden bed.':'The two requests and actual help are remembered. Revisit the people and practise the Court words.'}[s.phase]||'Continue the waiting-court request.';
}
const specFor=(variant,order,id)=>{const s=freshMountainHealer();s.variant=variant;s.order=order;s.initialDestination=healerInitialDestination(variant);s.destination=variant;s.phase=talkPhase(id);if(id==='help')s.work.actors.visitor.map=variant==='inside'?'healerquietroom':'healercourt';return mountainHealerConversation(s);};
export function validateMountainHealer(v,{demo=false}={}){
 if(v===undefined)return freshMountainHealer();
 const fail=()=>{throw new Error('This Healer’s Court journey is invalid. Your current game has not changed.');};
 const fresh=freshMountainHealer();
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).sort().join(',')!==Object.keys(fresh).sort().join(',')||v.version!==1||typeof v.phase!=='string'||!Array.isArray(v.completedTalks)||['quietRequested','familyRequested','requestRevised','planConfirmed','messageRelayed','helpConfirmed','reported','rested','discovery'].some(k=>typeof v[k]!=='boolean')||![null,'names','remembered-visit'].includes(v.personal))fail();
 const work=validateMountainHealerWork(v.work),s={...v,work},order=healerTalkOrder(v.order),done=v.completedTalks;
 if(done.length>order.length||done.some((id,i)=>id!==order[i])||!possiblePhases(s).includes(v.phase)||v.revision!==done.length+Number(v.phase.endsWith('-talk')))fail();
 if(v.phase==='idle'?v.variant!==null||v.order!==null||v.initialDestination!==null||v.destination!==null||v.recipient!==null:!['inside','shade'].includes(v.variant)||!HEALER_ORDERS.includes(v.order)||v.initialDestination!==healerInitialDestination(v.variant))fail();
 for(const[key,id]of[['quietRequested','quiet'],['familyRequested','family'],['requestRevised','revision'],['planConfirmed','plan'],['messageRelayed','message'],['helpConfirmed','help'],['reported','report']])if(v[key]!==done.includes(id))fail();
 if(v.destination!==(v.requestRevised?v.variant:null)||v.recipient!==(v.familyRequested?actors.relative.person:null))fail();
 const recorded=done.includes('record');
 if(work.requested!==recorded||work.revised!==v.requestRevised||work.messageDelivered!==v.messageRelayed||work.accepted!==v.helpConfirmed||work.reported!==v.reported||work.requested&&(work.initialDestination!==v.initialDestination||work.destination!==(v.requestRevised?v.destination:v.initialDestination)))fail();
 if(!recorded&&work.phase!=='idle'||recorded&&!v.requestRevised&&work.phase!=='await-revision'||v.requestRevised&&!v.planConfirmed&&work.phase!=='await-plan'||v.planConfirmed&&!v.helpConfirmed&&!['helping','await-confirmation'].includes(work.phase)||v.helpConfirmed&&!v.reported&&work.phase!=='await-report')fail();
 const c=mountainHealerConversation(s),allChoices=[...new Set(['inside','shade'].flatMap(variant=>healerTalkOrder(v.order).flatMap(id=>specFor(variant,v.order,id).turns.flatMap(t=>t.choices))))];
 const dialogue=validateNativeDialogue(v,c,{demo,fail,allChoices,task,specForAttempt:a=>specFor(a?.variant,v.order,a?.id),attemptAllowed:a=>a.variant===v.variant&&a.revision===order.indexOf(a.id)+1&&(done.includes(a.id)||c?.id===a.id&&(a.turn<v.turn||a.turn===v.turn&&!a.correct))});
 if(v.phase==='idle'&&(dialogue.attempts.length||dialogue.practised.length||dialogue.repetitions||v.rested))fail();
 const readings=mountainHealerReadings(s),list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!readings.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,models])=>[id,list(models,readings.find(r=>r.id===id).models)])),read=list(v.readings,readings.map(r=>r.id)),returns=list(v.returns,Object.keys(HEALER_RETURNS));
 if(!v.reported&&(read.length||Object.keys(readingModels).length||returns.length||v.discovery||v.personal!==null)||read.some(id=>readingModels[id]?.length!==2))fail();
 return {...s,...dialogue,completedTalks:[...done],readingModels,readings:read,returns};
}
function finish(s,id){
 const work=e=>{if(!applyMountainHealerWorkEvent(s.work,e))throw new Error('The actual help must precede its conversation consequence.');};
 if(id==='quiet')s.quietRequested=true;
 if(id==='family'){s.familyRequested=true;s.recipient=actors.relative.person;}
 if(id==='record')work({type:'record-requests',destination:s.initialDestination});
 if(id==='revision'){s.requestRevised=true;s.destination=s.variant;work({type:'revise-request',destination:s.destination});}
 if(id==='plan'){s.planConfirmed=true;work({type:'confirm-plan'});}
 if(id==='message'){s.messageRelayed=true;work({type:'deliver-message'});}
 if(id==='help'){s.helpConfirmed=true;work({type:'confirm-help'});}
 if(id==='report'){s.reported=true;work({type:'report-help'});}
 add(s.completedTalks,id);phase(s,possiblePhases(s)[0]);
}
// Consequences are transactional: rejected or malformed callbacks leave the saved leaf exact.
export function applyMountainHealerEvent(current,e,{demo=false}={}){
 if(!e)return false;let s;try{s=validateMountainHealer(current,{demo});}catch{return false;}
 let changed=false;
 if(demo&&e.type==='skip'){changed=applyHealerDemoSkip(s,e);if(!changed)return false;try{Object.assign(current,validateMountainHealer(s,{demo:true}));return true;}catch{return false;}}
 if(e.type==='start'&&s.phase==='idle'&&['inside','shade'].includes(e.variant)&&HEALER_ORDERS.includes(e.order)){s.variant=e.variant;s.order=e.order;s.initialDestination=healerInitialDestination(e.variant);phase(s,'welcome-talk');changed=true;}
 const expected=nextTalk(s),c=mountainHealerConversation(s);
 if(e.type==='meet'&&!c&&s.phase.startsWith('find-')){const candidate=specFor(s.variant,s.order,expected),who=expected==='help'?actors.visitor.person:candidate?.person;if(e.person===who){phase(s,talkPhase(expected));changed=true;}}
 if(['worker-step','worker-warp','worker-arrived'].includes(e.type)&&s.work.requested&&!s.work.reported){changed=applyMountainHealerWorkEvent(s.work,e);if(changed&&['helping','waiting'].includes(s.phase))phase(s,possiblePhases(s)[0]);}
 if(!changed){const result=applyNativeDialogue(s,e,c,{demo,task});if(result.changed){changed=true;if(result.finished)try{finish(s,c.id);}catch{return false;}}}
 const reading=mountainHealerReadings(s).find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.reported&&reading&&reading.models.includes(e.line)){s.readingModels[reading.id]??=[];add(s.readingModels[reading.id],e.line);changed=true;}
 if(e.type==='reading'&&s.reported&&reading&&s.readingModels[reading.id]?.length===2&&e.selected===reading.answer&&!s.readings.includes(reading.id)){add(s.readings,reading.id);changed=true;}
 if(e.type==='return'&&s.reported&&Object.hasOwn(HEALER_RETURNS,e.id)&&!s.returns.includes(e.id)){add(s.returns,e.id);changed=true;}
 if(e.type==='rest'&&s.phase!=='idle'&&!s.rested){s.rested=true;changed=true;}
 if(e.type==='discover'&&s.reported&&!s.discovery){s.discovery=true;changed=true;}
 if(e.type==='personal'&&s.reported&&['names','remembered-visit'].includes(e.id)&&s.personal!==e.id){s.personal=e.id;changed=true;}
 if(!changed)return false;try{Object.assign(current,validateMountainHealer(s,{demo}));return true;}catch{return false;}
}

export const MOUNTAIN_HEALER_DEMO_SKIPS=[...healerTalkOrder('chair-first'),'prepared','help-ready','reading'];
// These are explicit owner-demo consequences, without claimed walking, teaching or independent replies.
function applyHealerDemoSkip(s,e){
 if(!MOUNTAIN_HEALER_DEMO_SKIPS.includes(e.id)||s.attempts.length||s.practised.length||e.variant!==undefined&&!['inside','shade'].includes(e.variant)||e.order!==undefined&&!HEALER_ORDERS.includes(e.order))return false;
 if(s.phase!=='idle'&&(e.variant!==undefined&&e.variant!==s.variant||e.order!==undefined&&e.order!==s.order))return false;
 const before=JSON.stringify(s);
 if(s.phase==='idle'){s.variant=e.variant||'inside';s.order=e.order||'chair-first';s.initialDestination=healerInitialDestination(s.variant);phase(s,'welcome-talk');}
 const order=healerTalkOrder(s.order),target=e.id==='prepared'?order.indexOf('plan')+1:e.id==='help-ready'?Math.max(order.indexOf('plan'),order.indexOf('message'))+1:e.id==='reading'?order.length:order.indexOf(e.id)+1;
 const prepare=()=>{
  if(!s.planConfirmed)return false;
  s.work.prepared=true;s.work.towel={store:0,carried:false,placed:s.destination};s.work.actors.steward={...actors.steward.home,phase:'home'};s.work.actors.visitor={...stops.waiting[s.destination],phase:'settled'};
  s.work.phase=healerHelpComplete(s.work)?'await-confirmation':'helping';if(['helping','waiting'].includes(s.phase))phase(s,possiblePhases(s)[0]);return true;
 };
 const join=()=>{if(!s.messageRelayed)return false;s.work.actors.relative={...stops.familyJoined,phase:'joined'};s.work.phase=healerHelpComplete(s.work)?'await-confirmation':s.work.phase;if(s.phase==='waiting')phase(s,possiblePhases(s)[0]);return true;};
 let iterations=0;
 while(s.completedTalks.length<target&&iterations++<40){
  const c=mountainHealerConversation(s);if(c){try{finish(s,c.id);}catch{return false;}continue;}
  if(s.phase==='helping'){if(!prepare())return false;continue;}
  if(s.phase==='waiting'){if(!prepare()||!join())return false;continue;}
  if(s.phase.startsWith('find-')){phase(s,talkPhase(nextTalk(s)));continue;}return false;
 }
 if(s.completedTalks.length<target)return false;
 if(e.id==='prepared'&&!s.work.accepted)prepare();
 if(e.id==='help-ready'&&!s.work.accepted){prepare();join();}
 if(e.id==='reading'){const readings=mountainHealerReadings(s);s.readings=readings.map(r=>r.id);s.readingModels=Object.fromEntries(readings.map(r=>[r.id,[...r.models]]));}
 return JSON.stringify(s)!==before;
}
