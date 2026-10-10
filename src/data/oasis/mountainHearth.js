// Bounded household accounts and real finite work, independent of earned learning.
import {freshNativeDialogue,clearNativeDialogue,applyNativeDialogue,validateNativeDialogue,uniqueNativeId as add} from './boundedNativeDialogue.js';
import {freshMountainHearthWork,validateMountainHearthWork,applyMountainHearthWorkEvent,hearthWorkComplete,MOUNTAIN_HEARTH_ACTORS as actors,MOUNTAIN_HEARTH_TASKS as tasks} from './mountainHearthWork.js';
import {MOUNTAIN_HEARTH_LINES} from './mountainHearthLines.js';
export {MOUNTAIN_HEARTH_LINES};
export const HEARTH_ORDERS=['cook-first','baker-first'];
export const HEARTH_MEALS=['breakfast','lunch'];
export const hearthTalkOrder=order=>['welcome','family','family-clarify','household','household-clarify','record','revision','plan','neighbour',...(order==='baker-first'?['baker-start','cook-start']:['cook-start','baker-start']),'meal','report'];
export const HEARTH_TALK_WORDS={welcome:['wajba','ghadan','qarar','ittifaq'],family:['fatur','ghadaa','farah','huzn','raha'],'family-clarify':['fatur','ghadaa','raha'],household:['ashaa','niyya','ghadan','raha','waad'],'household-clarify':['ashaa','raha'],record:['fatur','ghadaa','ashaa','raha','ittifaq'],revision:['waqt','wajba','ashaa','raha'],plan:['takhtit','ashaa','hissa','waad','istidad'],neighbour:['wajba','waqt','raha','amal','ghadan'],'cook-start':['qidr','hissa','haja'],'baker-start':['tahin','ajin','hissa','sabr'],meal:['wajba','hissa','maida','raha'],report:['ashaa','hissa','raha','waad']};
export const HEARTH_RETURNS={organiser:'hearthnaylaorganiser',cook:actors.cook.person,keeper:'hearthfawzikeeper',firstHousehold:'hearthsalwahousehold',secondHousehold:actors.baker.person,neighbour:'hearthlubnaneighbour'};
const task='two-households-revised-supper-preserved-rest-and-four-portions';
const turn=(prompt,answer,other,extra={})=>({prompt,answer,choices:[answer,other],...extra});
export const freshMountainHearth=()=>({version:1,phase:'idle',variant:null,initialMeal:null,order:null,revision:0,completedTalks:[],...freshNativeDialogue(),firstAsked:false,afterWorkRest:false,secondAsked:false,householdsAsked:false,morningRestRequested:false,kitchenTimeChanged:false,planAgreed:false,neighbourTold:false,mealAccepted:false,reported:false,readingModels:{},readings:[],returns:[],rested:false,discovery:false,personal:null,work:freshMountainHearthWork()});
const phase=(s,p)=>{s.phase=p;s.revision=s.completedTalks.length+Number(p.endsWith('-talk'));s.turn=0;clearNativeDialogue(s);};
export function mountainHearthConversation(s){
 if(!HEARTH_MEALS.includes(s.variant))return null;
 const first=s.variant==='breakfast'?'htBreakfast':'htLunch',other=s.variant==='breakfast'?'htLunch':'htBreakfast';
 const spec=(id,map,person,turns,brief)=>({id,map,person,turns,words:HEARTH_TALK_WORDS[id],brief});
 if(s.phase==='welcome-talk')return spec('welcome','hearthlane','hearthnaylaorganiser',[turn('htFirst','htAskHomes','htChooseAlone'),turn('htWhoDecides','htTogether','htAlone')],'Ask the two households before choosing tomorrow’s shared meal.');
 if(s.phase==='family-talk')return spec('family','hearthcourtyard','hearthsalwahousehold',[turn('htFeeling',s.variant==='breakfast'?'htHappy':'htSad',s.variant==='breakfast'?'htSad':'htHappy'),turn('htPreferred',first,other),turn('htAfterWork','htRestAfter','htMoreWork')],'Salwa names her feeling, preferred meal and rest after work.');
 if(s.phase==='family-clarify-talk')return spec('family-clarify','hearthcourtyard','hearthsalwahousehold',[turn(first,'htRepeatFemale','htUnderstood',{repeat:first}),turn('htPreferred',first,other)],'Ask Salwa to repeat and confirm the meal she actually requested.');
 if(s.phase==='household-talk')return spec('household','hearthbakery',actors.baker.person,[turn('htIntention','htSupper','htBreakfastTogether'),turn('htMorning','htQuietMorning','htMorningWork'),turn('htPromise','htKeepRest','htRemoveRest')],'Rashid wants supper tomorrow and a quiet morning.');
 if(s.phase==='household-clarify-talk')return spec('household-clarify','hearthbakery',actors.baker.person,[turn('htSupper','htRepeatMale','htUnderstood',{repeat:'htSupper'}),turn('htMorning','htQuietMorning','htMorningWork')],'Repeat Rashid’s intention without changing his morning-rest request.');
 if(s.phase==='record-talk')return spec('record','hearthlane','hearthnaylaorganiser',[turn('htFirstHome',first,other),turn('htSecondHome','htSupper','htBreakfastTogether'),turn('htHasRest','htYesRest','htNoRest')],'Report the different meals and the promised rest to Nayla.');
 if(s.phase==='revision-talk')return spec('revision','hearthlane','hearthnaylaorganiser',[turn('htEveningOnly','htRepeatFemale','htUnderstood',{repeat:'htEveningOnly'}),turn('htChange','htNewPlan','htOldPlan'),turn('htRestChanged','htSameRest','htChangedRest')],'The kitchen is available only in the evening. Revise the meal, preserving the quiet morning.');
 if(s.phase==='plan-talk')return spec('plan','hearthlane','hearthnaylaorganiser',[turn('htPlan','htNewPlan','htOldPlan'),turn('htHowMany','htFour','htEight'),turn('htPromise','htKeepRest','htRemoveRest')],'Agree supper for both households, four portions and the retained rest.');
 if(s.phase==='neighbour-talk')return spec('neighbour','hearthterrace','hearthlubnaneighbour',[turn('htTellNeighbour','htEveningMeal','htMorningMeal',{familiarWrite:true}),turn('htMorningReminder','htWillRest','htWillWork'),turn('htHope','htHopeMeal','htHopeHurry')],'Tell Lubna supper is in the evening and the morning remains quiet.');
 if(s.phase==='cook-start-talk')return spec('cook-start',s.work.actors.cook.map,actors.cook.person,[turn('htCookHow','htCookPot','htCookEight'),turn('htRemaining','htFourRemain','htNoneRemain')],'Harun will cook four portions and leave four in the pantry.');
 if(s.phase==='baker-start-talk')return spec('baker-start',s.work.actors.baker.map,actors.baker.person,[turn('htBreadHow','htOneBatch','htTwoBatches'),turn('htBreadCount','htFour','htEight')],'Rashid will use one flour batch for four bread portions.');
 if(s.phase==='meal-talk')return spec('meal',s.work.actors.cook.map,actors.cook.person,[turn('htMealReady','htFourServed','htNoneServed'),turn('htBreadReady','htBreadServed','htNoBread'),turn('htRestChanged','htSameRest','htChangedRest')],'Confirm the actual four served portions and bread after both workers have returned.');
 if(s.phase==='report-talk')return spec('report','hearthlane','hearthnaylaorganiser',[turn('htReport','htSupperReady','htBreakfastReady'),turn('htStock','htStockFour','htStockEight'),turn('htPromise','htKeepRest','htRemoveRest',{familiarWrite:true})],'Report supper and retained stock, with the promise of rest still intact.');
 return null;
}
export const mountainHearthTurn=s=>mountainHearthConversation(s)?.turns[s.turn]||null;
export function mountainHearthReadings(){return [
 {id:'meal-plan',map:'hearthkitchen',object:'hearth-kitchen-plan-card',models:['htEveningMeal','htMorningMeal'],answer:'htEveningMeal',words:['wajba','ashaa','waqt'],hint:'The revised kitchen plan is supper, in the evening.'},
 {id:'portion-ledger',map:'hearthpantry',object:'hearth-pantry-count-card',models:['htStockFour','htStockEight'],answer:'htStockFour',words:['hissa','haja'],hint:'Four portions were used and four remain.'},
 {id:'bakery-note',map:'hearthbakery',object:'hearth-bakery-promise-card',models:['htBakeryNote','htBakeryTwo'],answer:'htBakeryNote',words:['tahin','ajin','hissa'],hint:'One batch was used, leaving one unused flour measure.'},
 {id:'terrace-account',map:'hearthterrace',object:'hearth-terrace-remembered-card',models:['htOldAccount','htOldMorning'],answer:'htOldAccount',words:['diyafa','waqt'],hint:'This older fictional account remembers an evening meal, separate from tomorrow’s plan.'},
];}
const nextTalk=s=>hearthTalkOrder(s.order)[s.completedTalks.length]||null;
const possiblePhases=s=>{const id=nextTalk(s);if(!id)return ['reported'];if(id==='welcome')return ['idle','welcome-talk'];if(id==='meal'&&!hearthWorkComplete(s.work))return ['working'];if(id.endsWith('-clarify'))return [id+'-talk'];return ['find-'+id,id+'-talk'];};
const specFor=(variant,order,id)=>{const s=freshMountainHearth();s.variant=variant;s.initialMeal=variant;s.order=order;s.phase=id+'-talk';return mountainHearthConversation(s);};
export function mountainHearthObjective(s){
 const c=mountainHearthConversation(s);if(c)return c.brief;
 const id=nextTalk(s),person=specFor(s.variant||'breakfast',s.order||'cook-first',id)?.person;
 if(s.phase==='idle')return 'Speak to Nayla in Hearth Lane about tomorrow’s shared meal.';
 if(s.phase==='working')return 'Harun is cooking and Rashid is baking. Confirm supper with Harun once both have returned home.';
 if(s.phase==='reported')return s.readings.length<4?'Revisit the meal plan, portion ledger, bakery note and terrace account.':'Supper and the promise of rest are remembered. Revisit the people and practise the Hearth words.';
 return 'Meet '+({'hearthnaylaorganiser':'Nayla in Hearth Lane','hearthsalwahousehold':'Salwa in the family courtyard','hearthrashidbaker':'Rashid in the bakery','hearthharuncook':'Harun in the kitchen','hearthlubnaneighbour':'Lubna on the terrace'}[person]||'the next household')+'.';
}
export function validateMountainHearth(v,{demo=false}={}){
 if(v===undefined)return freshMountainHearth();const fail=()=>{throw new Error('This Hearth Lane journey is invalid. Your current game has not changed.');},fresh=freshMountainHearth();
 const booleans=['firstAsked','afterWorkRest','secondAsked','householdsAsked','morningRestRequested','kitchenTimeChanged','planAgreed','neighbourTold','mealAccepted','reported','rested','discovery'];
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).sort().join(',')!==Object.keys(fresh).sort().join(',')||v.version!==1||typeof v.phase!=='string'||!Array.isArray(v.completedTalks)||booleans.some(k=>typeof v[k]!=='boolean')||![null,'meal-memory','rest-memory'].includes(v.personal))fail();
 const s={...v,work:validateMountainHearthWork(v.work)},order=hearthTalkOrder(v.order),done=v.completedTalks;
 if(done.length>order.length||done.some((id,i)=>id!==order[i])||!possiblePhases(s).includes(v.phase)||v.revision!==done.length+Number(v.phase.endsWith('-talk')))fail();
 if(v.phase==='idle'?v.variant!==null||v.initialMeal!==null||v.order!==null:!HEARTH_MEALS.includes(v.variant)||v.initialMeal!==v.variant||!HEARTH_ORDERS.includes(v.order))fail();
 for(const[k,id]of[['firstAsked','family'],['afterWorkRest','family'],['secondAsked','household'],['morningRestRequested','household'],['kitchenTimeChanged','revision'],['planAgreed','plan'],['neighbourTold','neighbour'],['mealAccepted','meal'],['reported','report']])if(v[k]!==done.includes(id))fail();
 if(v.householdsAsked!==(v.firstAsked&&v.secondAsked))fail();
 const w=s.work,recorded=done.includes('record');
 if(w.requested!==recorded||w.morningRest!==recorded||w.revised!==v.kitchenTimeChanged||w.planConfirmed!==v.planAgreed||w.mealConfirmed!==v.mealAccepted||w.reported!==v.reported||w.initialMeal!==(recorded?v.initialMeal:null)||w.jobs.cook!==done.includes('cook-start')||w.jobs.baker!==done.includes('baker-start'))fail();
 if(!recorded&&w.phase!=='idle'||recorded&&!v.kitchenTimeChanged&&w.phase!=='await-revision'||v.kitchenTimeChanged&&!v.planAgreed&&w.phase!=='await-plan'||v.planAgreed&&!v.mealAccepted&&!['working','await-confirmation'].includes(w.phase)||v.mealAccepted&&!v.reported&&w.phase!=='await-report')fail();
 const c=mountainHearthConversation(s),allChoices=[...new Set(HEARTH_MEALS.flatMap(variant=>order.flatMap(id=>specFor(variant,v.order,id).turns.flatMap(t=>t.choices))))];
 const dialogue=validateNativeDialogue(v,c,{demo,fail,allChoices,task,specForAttempt:a=>specFor(a?.variant,v.order,a?.id),attemptAllowed:a=>a.variant===v.variant&&a.revision===order.indexOf(a.id)+1&&(done.includes(a.id)||c?.id===a.id&&(a.turn<v.turn||a.turn===v.turn&&!a.correct))});
 if(v.phase==='idle'&&(dialogue.attempts.length||dialogue.practised.length||dialogue.repetitions||v.rested))fail();
 const readings=mountainHearthReadings(),list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!readings.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,models])=>[id,list(models,readings.find(r=>r.id===id).models)])),read=list(v.readings,readings.map(r=>r.id)),returns=list(v.returns,Object.keys(HEARTH_RETURNS));
 if(!v.reported&&(read.length||Object.keys(readingModels).length||returns.length||v.discovery||v.personal!==null)||read.some(id=>readingModels[id]?.length!==2))fail();
 return {...s,...dialogue,completedTalks:[...done],readingModels,readings:read,returns};
}
function finish(s,id){
 const work=e=>{if(!applyMountainHearthWorkEvent(s.work,e))throw new Error('The actual meal work must precede its conversation consequence.');};
 if(id==='family'){s.firstAsked=true;s.afterWorkRest=true;}
 if(id==='household'){s.secondAsked=true;s.morningRestRequested=true;}
 s.householdsAsked=s.firstAsked&&s.secondAsked;
 if(id==='record')work({type:'record-requests',meal:s.initialMeal});
 if(id==='revision'){s.kitchenTimeChanged=true;work({type:'revise-plan'});}
 if(id==='plan'){s.planAgreed=true;work({type:'confirm-plan'});}
 if(id==='neighbour')s.neighbourTold=true;
 if(id==='cook-start'||id==='baker-start')work({type:'start-job',role:id.split('-')[0]});
 if(id==='meal'){s.mealAccepted=true;work({type:'confirm-meal'});}
 if(id==='report'){s.reported=true;work({type:'report-meal'});}
 add(s.completedTalks,id);phase(s,possiblePhases(s)[0]);
}
export function applyMountainHearthEvent(current,e,{demo=false}={}){
 if(!e)return false;let s;try{s=validateMountainHearth(current,{demo});}catch{return false;}let changed=false;
 if(demo&&e.type==='skip'){changed=applyHearthDemoSkip(s,e);if(!changed)return false;try{Object.assign(current,validateMountainHearth(s,{demo:true}));return true;}catch{return false;}}
 if(e.type==='start'&&s.phase==='idle'&&HEARTH_MEALS.includes(e.variant)&&HEARTH_ORDERS.includes(e.order)){s.variant=e.variant;s.initialMeal=e.variant;s.order=e.order;phase(s,'welcome-talk');changed=true;}
 if(e.type==='meet'&&!mountainHearthConversation(s)&&s.phase.startsWith('find-')){const c=specFor(s.variant,s.order,nextTalk(s));if(e.person===c?.person){phase(s,c.id+'-talk');changed=true;}}
 if(['worker-step','worker-warp','worker-arrived','worker-work'].includes(e.type)&&s.work.planConfirmed&&!s.work.reported){changed=applyMountainHearthWorkEvent(s.work,e);if(changed&&s.phase==='working')phase(s,possiblePhases(s)[0]);}
 if(!changed){const c=mountainHearthConversation(s),r=applyNativeDialogue(s,e,c,{demo,task});if(r.changed){changed=true;if(r.finished)try{finish(s,c.id);}catch{return false;}}}
 const reading=mountainHearthReadings().find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.reported&&reading&&reading.models.includes(e.line)){s.readingModels[reading.id]??=[];add(s.readingModels[reading.id],e.line);changed=true;}
 if(e.type==='reading'&&s.reported&&reading&&s.readingModels[reading.id]?.length===2&&e.selected===reading.answer&&!s.readings.includes(reading.id)){add(s.readings,reading.id);changed=true;}
 if(e.type==='return'&&s.reported&&Object.hasOwn(HEARTH_RETURNS,e.id)&&!s.returns.includes(e.id)){add(s.returns,e.id);changed=true;}
 if(e.type==='rest'&&s.phase!=='idle'&&!s.rested){s.rested=true;changed=true;}
 if(e.type==='discover'&&s.reported&&!s.discovery){s.discovery=true;changed=true;}
 if(e.type==='personal'&&s.reported&&['meal-memory','rest-memory'].includes(e.id)&&s.personal!==e.id){s.personal=e.id;changed=true;}
 if(!changed)return false;try{Object.assign(current,validateMountainHearth(s,{demo}));return true;}catch{return false;}
}
export const MOUNTAIN_HEARTH_DEMO_SKIPS=[...hearthTalkOrder('cook-first'),'meal-ready','reading'];
function applyHearthDemoSkip(s,e){
 if(!MOUNTAIN_HEARTH_DEMO_SKIPS.includes(e.id)||s.attempts.length||s.practised.length||e.variant!==undefined&&!HEARTH_MEALS.includes(e.variant)||e.order!==undefined&&!HEARTH_ORDERS.includes(e.order))return false;
 if(s.phase!=='idle'&&(e.variant!==undefined&&e.variant!==s.variant||e.order!==undefined&&e.order!==s.order))return false;
 const before=JSON.stringify(s);if(s.phase==='idle'){s.variant=e.variant||'breakfast';s.initialMeal=s.variant;s.order=e.order||'cook-first';phase(s,'welcome-talk');}
 const order=hearthTalkOrder(s.order),target=e.id==='meal-ready'?order.indexOf('meal'):e.id==='reading'?order.length:order.indexOf(e.id)+1;
 const prepared=()=>{if(!s.work.jobs.cook||!s.work.jobs.baker)return false;for(const role of Object.keys(actors))s.work.actors[role]={...actors[role].home,task:tasks[role].length,started:false,elapsed:0};s.work.phase='await-confirmation';phase(s,possiblePhases(s)[0]);return true;};
 let count=0;while(s.completedTalks.length<target&&count++<40){const c=mountainHearthConversation(s);if(c){try{finish(s,c.id);}catch{return false;}continue;}if(s.phase==='working'){if(!prepared())return false;continue;}if(s.phase.startsWith('find-')){phase(s,nextTalk(s)+'-talk');continue;}return false;}
 if(s.completedTalks.length<target)return false;
 if(e.id==='meal-ready'&&!s.mealAccepted&&!prepared())return false;
 if(e.id==='reading'){const readings=mountainHearthReadings();s.readings=readings.map(r=>r.id);s.readingModels=Object.fromEntries(readings.map(r=>[r.id,[...r.models]]));}
 return JSON.stringify(s)!==before;
}
