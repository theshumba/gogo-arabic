import {freshNativeDialogue,clearNativeDialogue,applyNativeDialogue,validateNativeDialogue,uniqueNativeId as add} from './boundedNativeDialogue.js';
import {freshCoastalBoatyardWork,validateCoastalBoatyardWork,applyCoastalBoatyardWorkEvent,coastalBoatyardPatchUnits,COASTAL_BOATYARD_VARIANTS,COASTAL_BOATYARD_WORK_STEPS} from './coastalBoatyardWork.js';
import {COASTAL_BOATYARD_LINES} from './coastalBoatyardLines.js';
import {COASTAL_BOATYARD_RETURNS} from './coastalBoatyardPlaces.js';
export {COASTAL_BOATYARD_LINES,coastalBoatyardLine} from './coastalBoatyardLines.js';
export {COASTAL_BOATYARD_RETURNS};
export const COASTAL_BOATYARD_PHASES=['idle','welcome-talk','find-carpenter','plan-talk','check-original','hull-work','find-inspector','hull-talk','inspect-hull','find-sailmaker','measure-talk','measure-sail','find-clerk','correction-talk','confirm-revised','sail-work','attach-sail','find-final-inspector','sail-talk','inspect-sail','find-mentor','account-talk','find-coordinator','report-talk','reported'];
const task='finite-hull-and-sail-repairs-with-retained-measured-work-account';
const rank=s=>COASTAL_BOATYARD_PHASES.indexOf(s.phase);
const phase=(s,id)=>{s.phase=id;s.revision=COASTAL_BOATYARD_PHASES.indexOf(id);s.turn=0;clearNativeDialogue(s);};
export const freshCoastalBoatyard=()=>({version:1,phase:'idle',variant:null,revision:0,...freshNativeDialogue(),original:null,current:null,retainedOld:false,readingModels:{},readings:[],returns:[],rested:false,discovery:false,personal:null,demoSkips:[],work:freshCoastalBoatyardWork()});
const turn=(prompt,answer,other,extra={})=>({prompt,answer,choices:[answer,other],...extra});
export const COASTAL_BOATYARD_TALK_WORDS={welcome:['qarib','shiraa','islah','najjar','sijill'],plan:['najjar','lawh','watad','sham','qumash','sijill'],hull:['qarib','lawh','watad','sham','shiraa','islah'],measurement:['shiraa','shaqq','qiyas','qumash','sijill'],correction:['qiyas','qumash','sijill','tasheeh','qarib','islah'],sail:['qumash','khayt','shiraa','qiyas'],account:['qarib','shiraa','islah','qiyas','qumash','qabl','baad','sijill','tasheeh'],report:['islah','qiyas','tasheeh','sijill','qarib','shiraa']};
const talkPhases={welcome:'welcome-talk',plan:'plan-talk',hull:'hull-talk',measurement:'measure-talk',correction:'correction-talk',sail:'sail-talk',account:'account-talk',report:'report-talk'};
export function coastalBoatyardConversation(s){
 if(!COASTAL_BOATYARD_VARIANTS.includes(s.variant))return null;
 const two=s.variant==='two-piece',amount=two?'cbMeasuredTwo':'cbMeasuredThree',wrong=two?'cbMeasuredThree':'cbMeasuredTwo',cut=two?'cbCutTwo':'cbCutThree',wrongCut=two?'cbCutThree':'cbCutTwo';
 const spec=(id,map,person,turns,brief)=>({id,map,person,turns,words:COASTAL_BOATYARD_TALK_WORDS[id],brief});
 if(s.phase==='welcome-talk')return spec('welcome','coastalBoatyardGate','coastalBoatyardSawsan',[turn('cbWhatRemains','cbHullAndSail','cbOnlySail'),turn('cbWhatFirst','cbAskCarpenter','cbCutBeforeAsk')],'Sawsan asks you to hear both repair needs and check the carpenter’s account before beginning.');
 if(s.phase==='plan-talk')return spec('plan','coastalBoatyardTimber','coastalBoatyardBilal',[turn('cbWhatKit','cbFiniteKit','cbWrongKit'),turn('cbFiniteKit','cbRepeatMale','cbUnderstood',{repeat:'cbFiniteKit'}),turn('cbOldAmount','cbOnePiece','cbTwoPieces')],'Bilal names one plank, two pegs and wax. Ask him to repeat, then retain the old one-piece sail estimate.');
 if(s.phase==='hull-talk')return spec('hull','coastalBoatyardSlip','coastalBoatyardRuqayya',[turn('cbHullDone','cbRepairedHull','cbSailAlready'),turn('cbSailStill','cbNotYet','cbEverythingDone')],'Ruqayya asks what you actually repaired. The completed hull does not imply a repaired sail.');
 if(s.phase==='measure-talk')return spec('measurement','coastalBoatyardLoft','coastalBoatyardDana',[turn('cbWhatMeasure','cbMeasureTear','cbUseOldOnly'),turn(amount,'cbRepeatFemale','cbUnderstood',{repeat:amount}),turn('cbHowManyNow',amount,'cbOnePiece')],'Dana compares the tear with the available cloth. Repeat her amount, then measure at the supported board before cutting.');
 if(s.phase==='correction-talk')return spec('correction','coastalBoatyardRecords','coastalBoatyardYasir',[turn('cbWhatChanged','cbChangeMeasurement','cbUndoHull'),turn('cbWhatKeep','cbKeepBoth','cbDiscardOld'),turn(amount,'cbRepeatMale','cbUnderstood',{repeat:amount}),turn('cbHowManyNow',amount,wrong)],'Yasir records the actual measurement beside the old estimate. Keep the hull repair fixed, clarify the new amount and retain both accounts.');
 if(s.phase==='sail-talk')return spec('sail','coastalBoatyardSlip','coastalBoatyardRuqayya',[turn('cbWhatCut',cut,wrongCut),turn('cbWhatSailWork','cbMountedSail','cbDidNotStitch')],'After the stitched patch is mounted, recount the actual cutting and leftover cloth. Check the sail separately from the earlier hull.');
 if(s.phase==='account-talk')return spec('account','coastalBoatyardLaunch','coastalBoatyardMarwan',[turn('cbWhatHappened','cbBothRepairs','cbOnlyOneRepair'),turn('cbWhenMeasure','cbAfterHull','cbAfterCut'),turn('cbWhatCut',cut,wrongCut,{familiarWrite:true}),turn('cbLaterPlan','cbCheckLater','cbSailWithoutCheck')],'Marwan distinguishes the completed repairs and measured cloth from a future checking plan. No launched boat or journey is invented.');
 if(s.phase==='report-talk')return spec('report','coastalBoatyardGate','coastalBoatyardSawsan',[turn('cbReportWhat','cbActualReport','cbOldReport'),turn('cbWhatHappened','cbBothRepairs','cbOnlyOneRepair',{familiarWrite:true}),turn('cbWhatKeep','cbKeepBoth','cbDiscardOld'),turn('cbLaterPlan','cbCheckLater','cbSailWithoutCheck')],'Return to Sawsan with both inspected repairs, actual cloth use and the retained correction.');
 return null;
}
export const coastalBoatyardTurn=s=>coastalBoatyardConversation(s)?.turns[s.turn]||null;
export function coastalBoatyardReadings(s){const two=s.variant==='two-piece';return [
 {id:'original',map:'coastalBoatyardTimber',object:'coastalBoatyard-original-card',models:['cbOnePiece','cbTwoPieces'],answer:'cbOnePiece',words:['sijill','qumash'],hint:'The old one-piece estimate remains unchanged.'},
 {id:'hull',map:'coastalBoatyardSlip',object:'coastalBoatyard-hull-check-card',models:['cbRepairedHull','cbSailAlready'],answer:'cbRepairedHull',words:['qarib','lawh','watad','sham','shiraa'],hint:'The hull’s earlier repair had not repaired the sail yet.'},
 {id:'revision',map:'coastalBoatyardRecords',object:'coastalBoatyard-record-current-card',models:['cbMeasuredTwo','cbMeasuredThree'],answer:two?'cbMeasuredTwo':'cbMeasuredThree',words:['sijill','tasheeh','qiyas','qumash'],hint:'Keep the actual measured amount beside the old estimate.'},
 {id:'cloth',map:'coastalBoatyardLaunch',object:'coastalBoatyard-launch-account-card',models:['cbCutTwo','cbCutThree'],answer:two?'cbCutTwo':'cbCutThree',words:['qumash','qiyas','qabl','baad'],hint:'The cloth account records both the patch and any remaining material.'},
];}
export function coastalBoatyardObjective(s){const c=coastalBoatyardConversation(s);if(c)return c.brief;const n=s.work.tasks.length;return {
 idle:'Speak to Sawsan at the boatyard gate.','find-carpenter':'Ask Bilal in the timber workshop for the repair account.','check-original':'Check the supported old one-piece estimate before taking the finite hull kit.',
 'hull-work':n===0?'Collect the one supported kit from the timber workshop.':n===1?'Fit the held plank into the dry hull on its cradle.':n===2?'Fix that plank with both held wooden pegs.':'Seal that repaired seam using the held wax portion.',
 'find-inspector':'Ask Ruqayya to compare the completed hull repair with the unfinished sail.','inspect-hull':'Check the separate hull card beside the actual repaired boat.','find-sailmaker':'Meet Dana in the sail loft.','measure-sail':'Measure at the supported sail board and record the actual cloth amount.','find-clerk':'Take the actual measurement to Yasir in the account room.','confirm-revised':'Check the revised card while retaining the old estimate.',
 'sail-work':n===4?'Cut the measured amount at the cloth bench and retain any leftover material.':'Stitch the held patch with the one thread spool at the sail bench.','attach-sail':'Carry the stitched patch to the dry boat and mount it on the sail.',
 'find-final-inspector':'Return to Ruqayya with the actual mounted patch.','inspect-sail':'Check the sail card and actual leftover cloth separately from the earlier hull.','find-mentor':'Recount both repairs to Marwan at the launch walk.','find-coordinator':'Return to Sawsan at the gate.',reported:s.readings.length<4?'Revisit the four supported original, hull, revised and cloth accounts.':'The actual repair account is remembered. Revisit the six people and practise the boatyard words before Marwan’s trial.',
 }[s.phase]||'Return to the repair account.';}
const specFor=(variant,id)=>{const s=freshCoastalBoatyard();s.variant=variant;s.phase=talkPhases[id];return coastalBoatyardConversation(s);};
export function validateCoastalBoatyard(value,{demo=false}={}){
 if(value===undefined)return freshCoastalBoatyard();
 const fail=()=>{throw Error('Invalid Boatyard save. Your current game has not changed.');};
 if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).sort().join('|')!==Object.keys(freshCoastalBoatyard()).sort().join('|')||value.version!==1||!COASTAL_BOATYARD_PHASES.includes(value.phase)||value.revision!==rank(value)||['retainedOld','rested','discovery'].some(k=>typeof value[k]!=='boolean')||![null,'careful-check','repair-account'].includes(value.personal))fail();
 const s=value,r=rank(s),work=validateCoastalBoatyardWork(s.work),n=work.tasks.length;
 if(r===0?s.variant!==null||s.original!==null||s.current!==null:!COASTAL_BOATYARD_VARIANTS.includes(s.variant)||s.original!==1||s.current!==(r>=14?coastalBoatyardPatchUnits(s.variant):1))fail();
 if(work.variant!==s.variant||s.retainedOld!==(r>=14)||work.originalChecked!==(r>=5)||work.hullChecked!==(r>=9)||work.measured!==(r>=12)||work.revised!==(r>=15)||work.sailChecked!==(r>=20)||work.reported!==(r===24))fail();
 if(r<5&&n||r===5&&n>3||r>=6&&r<15&&n!==4||r===15&&![4,5].includes(n)||r===16&&n!==6||r>=17&&n!==7)fail();
 const c=coastalBoatyardConversation(s),choices=[...new Set(COASTAL_BOATYARD_VARIANTS.flatMap(v=>Object.keys(talkPhases).flatMap(id=>specFor(v,id).turns.flatMap(t=>t.choices))))];
 const dialogue=validateNativeDialogue(s,c,{demo,fail,allChoices:choices,task,specForAttempt:a=>specFor(a?.variant,a?.id),attemptAllowed:a=>a.variant===s.variant&&a.revision===COASTAL_BOATYARD_PHASES.indexOf(talkPhases[a.id])&&a.revision<=s.revision&&(a.revision<s.revision||a.id===c?.id&&(a.turn<s.turn||a.turn===s.turn&&!a.correct))});
 // Normal saves retain a correct canonical reply for each completed turn; demo presets cannot impersonate that history.
 if(!demo)for(const [id,talkPhase]of Object.entries(talkPhases)){
  const revision=COASTAL_BOATYARD_PHASES.indexOf(talkPhase),spec=specFor(s.variant,id),completed=revision<r?spec?.turns.length:revision===r?s.turn:0;
  for(let turn=0;turn<completed;turn++)if(!dialogue.attempts.some(a=>a.id===id&&a.turn===turn&&a.correct))fail();
 }
 const list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 if(!s.readingModels||typeof s.readingModels!=='object'||Array.isArray(s.readingModels))fail();
 const specs=coastalBoatyardReadings(s),readings=list(s.readings,specs.map(x=>x.id)),returns=list(s.returns,Object.keys(COASTAL_BOATYARD_RETURNS)),demoSkips=list(s.demoSkips,COASTAL_BOATYARD_DEMO_SKIPS);
 const readingModels=Object.fromEntries(Object.entries(s.readingModels).map(([id,a])=>{const spec=specs.find(x=>x.id===id);if(!spec)fail();return [id,list(a,spec.models)];}));
 if(!demo&&demoSkips.length||r===0&&(dialogue.attempts.length||dialogue.practised.length||dialogue.repetitions)||r<24&&(readings.length||returns.length||Object.keys(readingModels).length||s.discovery||s.personal!==null)||readings.some(id=>readingModels[id]?.length!==2))fail();
 return {...s,...dialogue,work,readings,returns,readingModels,demoSkips};
}
const meetFor=s=>({'find-carpenter':['plan-talk','coastalBoatyardBilal'],'find-inspector':['hull-talk','coastalBoatyardRuqayya'],'find-sailmaker':['measure-talk','coastalBoatyardDana'],'find-clerk':['correction-talk','coastalBoatyardYasir'],'find-final-inspector':['sail-talk','coastalBoatyardRuqayya'],'find-mentor':['account-talk','coastalBoatyardMarwan'],'find-coordinator':['report-talk','coastalBoatyardSawsan']}[s.phase]);
function finish(s,id){
 const next={welcome:'find-carpenter',plan:'check-original',hull:'inspect-hull',measurement:'measure-sail',correction:'confirm-revised',sail:'inspect-sail',account:'find-coordinator',report:'reported'}[id];
 if(id==='correction'){s.current=coastalBoatyardPatchUnits(s.variant);s.retainedOld=true;}
 if(id==='report'&&!applyCoastalBoatyardWorkEvent(s.work,{type:'report'}))throw Error('Both inspected repairs must precede the report.');
 phase(s,next);
}
export function applyCoastalBoatyardEvent(s,e,{demo=false}={}){
 if(!e)return false;
 if(e.type==='skip')return demo?applySkip(s,e):false;
 if(e.type==='start'&&s.phase==='idle'&&COASTAL_BOATYARD_VARIANTS.includes(e.variant)){s.variant=e.variant;s.original=1;s.current=1;applyCoastalBoatyardWorkEvent(s.work,{type:'begin',variant:e.variant});phase(s,'welcome-talk');return true;}
 const meet=meetFor(s);if(e.type==='meet'&&meet&&e.person===meet[1]){phase(s,meet[0]);return true;}
 const checks={'check-original':['check-original','hull-work'],'hull-check':['inspect-hull','find-sailmaker'],'measure-sail':['measure-sail','find-clerk'],'revise-account':['confirm-revised','sail-work'],'sail-check':['inspect-sail','find-mentor']};
 if(checks[e.type]&&s.phase===checks[e.type][0]&&applyCoastalBoatyardWorkEvent(s.work,e)){phase(s,checks[e.type][1]);return true;}
 if(e.type==='work'&&['hull-work','sail-work','attach-sail'].includes(s.phase)&&applyCoastalBoatyardWorkEvent(s.work,e)){
  if(s.work.tasks.length===4)phase(s,'find-inspector');if(s.work.tasks.length===6)phase(s,'attach-sail');if(s.work.tasks.length===7)phase(s,'find-final-inspector');return true;
 }
 const c=coastalBoatyardConversation(s),result=applyNativeDialogue(s,e,c,{demo,task});if(result.changed){if(result.finished)finish(s,c.id);return true;}
 const reading=coastalBoatyardReadings(s).find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.phase==='reported'&&reading&&reading.models.includes(e.line)){s.readingModels[e.id]??=[];add(s.readingModels[e.id],e.line);return true;}
 if(e.type==='reading'&&s.phase==='reported'&&reading&&s.readingModels[e.id]?.length===2&&e.selected===reading.answer){add(s.readings,e.id);return true;}
 if(e.type==='return'&&s.phase==='reported'&&Object.hasOwn(COASTAL_BOATYARD_RETURNS,e.id)){add(s.returns,e.id);return true;}
 if(e.type==='rest'){s.rested=true;return true;}
 if(e.type==='discover'&&s.phase==='reported'){s.discovery=true;return true;}
 if(e.type==='personal'&&s.phase==='reported'&&['careful-check','repair-account'].includes(e.id)){s.personal=e.id;return true;}
 return false;
}
export const COASTAL_BOATYARD_DEMO_SKIPS=['welcome','plan','original','hull-work','hull','hull-check','measurement','measure','correction','revision','sail-work','mount','sail','sail-check','account','report','readings'];
const targets={welcome:'find-carpenter',plan:'check-original',original:'hull-work','hull-work':'find-inspector',hull:'inspect-hull','hull-check':'find-sailmaker',measurement:'measure-sail',measure:'find-clerk',correction:'confirm-revised',revision:'sail-work','sail-work':'attach-sail',mount:'find-final-inspector',sail:'inspect-sail','sail-check':'find-mentor',account:'find-coordinator',report:'reported',readings:'reported'};
export function coastalBoatyardDemoAdvance(s){
 const c=coastalBoatyardConversation(s);if(c){finish(s,c.id);return true;}
 const meet=meetFor(s);if(meet){phase(s,meet[0]);return true;}
 const n=s.work.tasks.length,amount=coastalBoatyardPatchUnits(s.variant),events={
  'check-original':{type:'check-original',amount:1},'inspect-hull':{type:'hull-check'},'measure-sail':{type:'measure-sail',amount},'confirm-revised':{type:'revise-account'},'inspect-sail':{type:'sail-check',remnant:3-amount},
 };
 if(events[s.phase])return applyCoastalBoatyardEvent(s,events[s.phase],{demo:true});
 if(['hull-work','sail-work','attach-sail'].includes(s.phase))return applyCoastalBoatyardEvent(s,{type:'work',id:COASTAL_BOATYARD_WORK_STEPS[n],workRevision:n,...(n===4?{amount}:{})},{demo:true});
 return false;
}
function applySkip(s,e){
 if(!COASTAL_BOATYARD_DEMO_SKIPS.includes(e.id)||e.variant!==undefined&&!COASTAL_BOATYARD_VARIANTS.includes(e.variant)||s.practised.length||s.attempts.length||s.variant&&e.variant&&e.variant!==s.variant)return false;
 if(s.phase==='idle')applyCoastalBoatyardEvent(s,{type:'start',variant:e.variant||'two-piece'},{demo:true});
 const target=COASTAL_BOATYARD_PHASES.indexOf(targets[e.id]);if(rank(s)>target)return false;
 while(rank(s)<target)if(!coastalBoatyardDemoAdvance(s))return false;
 add(s.demoSkips,e.id);
 if(e.id==='readings'){const readings=coastalBoatyardReadings(s);s.readings=readings.map(r=>r.id);s.readingModels=Object.fromEntries(readings.map(r=>[r.id,[...r.models]]));}
 return true;
}
