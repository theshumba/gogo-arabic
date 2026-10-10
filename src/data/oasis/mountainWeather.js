// Bounded comparison, correction and future planning. Story completion is separate from learning.
import {freshNativeDialogue,clearNativeDialogue,applyNativeDialogue,validateNativeDialogue,uniqueNativeId as add} from './boundedNativeDialogue.js';
import {freshMountainWeatherWork,validateMountainWeatherWork,applyMountainWeatherWorkEvent,weatherWorkComplete,MOUNTAIN_WEATHER_ACTORS as actors,MOUNTAIN_WEATHER_TASKS as tasks} from './mountainWeatherWork.js';
import {MOUNTAIN_WEATHER_LINES} from './mountainWeatherLines.js';
export {MOUNTAIN_WEATHER_LINES};
export const WEATHER_ORDERS=['messenger-first','observer-first'];
export const WEATHER_VARIANTS=['east-wet','west-wet'];
export const weatherTalkOrder=order=>['welcome','visitor','visitor-clarify','request',...(order==='observer-first'?['observer-start','tools-start','messenger-start']:['messenger-start','tools-start','observer-start']),'comparison','comparison-clarify','correction','uncertainty','plan','plan-clarify','report'];
export const WEATHER_TALK_WORDS={welcome:['tawaqqu','rasd','waqt'],visitor:['tawaqqu','qarar','ghadan'],'visitor-clarify':['tawaqqu','rasd'],request:['rasd','miqyas','jiha'],'tools-start':['miqyas','rutuba','balal','dhawaban'],'observer-start':['rasd','balal','saqi','sahab','rih'],'messenger-start':['rasd','jiha','intizar'],comparison:['rasd','balal','saqi','waqt'],'comparison-clarify':['balal','saqi','jiha'],correction:['tawaqqu','rasd','waqt'],uncertainty:['ghadan','asifa','tahdhir','himaya'],plan:['ghadan','malja','ittifaq','waqt'],'plan-clarify':['ghadan','malja','waqt'],report:['rasd','qarar','ittifaq','ghadan']};
export const WEATHER_RETURNS={coordinator:'weathernadircoordinator',tools:actors.tools.person,observer:actors.observer.person,archivist:'weatherwidadarchivist',visitor:'weatherhusamvisitor',messenger:actors.messenger.person};
const task='two-station-observation-retained-expectation-correction-and-covered-plan';
const turn=(prompt,answer,other,extra={})=>({prompt,answer,choices:[answer,other],...extra});
export const freshMountainWeather=()=>({version:1,phase:'idle',variant:null,observationVariant:null,order:null,revision:0,completedTalks:[],...freshNativeDialogue(),accountHeard:false,visitorAccountAsked:false,visitorClarified:false,comparisonRequested:false,comparisonExplained:false,currentClarified:false,correctionExplained:false,oldAccountRetained:false,uncertaintyExplained:false,routeChosen:null,meetingConfirmed:false,reported:false,readingModels:{},readings:[],returns:[],rested:false,discovery:false,personal:null,work:freshMountainWeatherWork()});
const phase=(s,p)=>{s.phase=p;s.revision=s.completedTalks.length+Number(p.endsWith('-talk'));s.turn=0;clearNativeDialogue(s);};
export function mountainWeatherConversation(s){
 if(!WEATHER_VARIANTS.includes(s.variant))return null;
 const wet=s.variant==='east-wet'?'wwWetEast':'wwWetWest',otherWet=s.variant==='east-wet'?'wwWetWest':'wwWetEast',frost=s.variant==='east-wet'?'wwFrostWest':'wwFrostEast',otherFrost=s.variant==='east-wet'?'wwFrostEast':'wwFrostWest';
 const spec=(id,map,person,turns,brief)=>({id,map,person,turns,words:WEATHER_TALK_WORDS[id],brief});
 if(s.phase==='welcome-talk')return spec('welcome','weatherridge','weathernadircoordinator',[turn('wwOldType','wwExpectation','wwObservation'),turn('wwAskWho','wwAskVisitor','wwChooseAlone'),turn('wwOldRecord','wwKeepOld','wwDiscardOld')],'Ask what Husam understood from the older expectation, and keep that account.');
 if(s.phase==='visitor-talk')return spec('visitor','weathercovered','weatherhusamvisitor',[turn('wwVisitorRead','wwBothClear','wwBothWet'),turn('wwCurrentQuestion','wwExpectation','wwObservation'),turn('wwVisitorRoute','wwOpen','wwCovered')],'Husam had read that both sides would be clear and wanted the open route. This is an older expectation.');
 if(s.phase==='visitor-clarify-talk')return spec('visitor-clarify','weathercovered','weatherhusamvisitor',[turn('wwBothClear','wwRepeatMale','wwUnderstood',{repeat:'wwBothClear'}),turn('wwOldType','wwExpectation','wwObservation')],'Ask Husam to repeat the older account without turning it into a fresh observation.');
 if(s.phase==='request-talk')return spec('request','weatherridge','weathernadircoordinator',[turn('wwWhatCompare','wwTwoStations','wwOneStation'),turn('wwUseTools','wwReadTools','wwPourTools')],'Compare both stations and read the marked vessels before changing the record.');
 if(s.phase==='tools-start-talk')return spec('tools-start',s.work.actors.tools.map,actors.tools.person,[turn('wwVesselCount','wwTwoVessels','wwFourVessels'),turn('wwAfterReading','wwReturnVessels','wwAddWater')],'Lamia reads and returns two vessels. She does not add or discard their water.');
 if(s.phase==='observer-start-talk')return spec('observer-start',s.work.actors.observer.map,actors.observer.person,[turn('wwObserverWhere','wwObserveTwo','wwObserveOne'),turn('wwObserverRecord','wwTwoNotes','wwCopyOld')],'Aziz checks both observation positions and writes two separate notes.');
 if(s.phase==='messenger-start-talk')return spec('messenger-start',s.work.actors.messenger.map,actors.messenger.person,[turn('wwMessengerWhat','wwCarryNotes','wwCarryOld'),turn('wwIfNotWritten','wwWaitNote','wwInventNote')],'Bushra waits for real notes, delivers each once and returns.');
 if(s.phase==='comparison-talk')return spec('comparison','weatherrecords','weatherwidadarchivist',[turn('wwWetWhere',wet,otherWet),turn('wwFrostWhere',frost,otherFrost),turn('wwFreshType','wwObservation','wwExpectation')],'Compare the fresh wetness and frost notes after the three routines finish.');
 if(s.phase==='comparison-clarify-talk')return spec('comparison-clarify','weatherrecords','weatherwidadarchivist',[turn(wet,'wwRepeatFemale','wwUnderstood',{repeat:wet}),turn('wwWetWhere',wet,otherWet)],'Ask Widad to repeat which side had wetness, then confirm the actual side.');
 if(s.phase==='correction-talk')return spec('correction','weatherrecords','weatherwidadarchivist',[turn('wwOldRecord','wwKeepOld','wwDiscardOld',{familiarWrite:true}),turn('wwAddRecord',wet,otherWet),turn('wwTimeQuestion','wwNow','wwTomorrowObserved')],'Keep the older expectation and add the current observation with its time.');
 if(s.phase==='uncertainty-talk')return spec('uncertainty','weathercovered','weatherhusamvisitor',[turn('wwTomorrowKnown','wwNotCertain','wwCertain'),turn('wwTomorrowCheck','wwCheckAgain','wwIgnoreNew'),turn('wwShelterNeed','wwProtection','wwCertainStorm')],'Explain that today’s observation does not establish tomorrow’s weather. Agree to check again.');
 if(s.phase==='plan-talk')return spec('plan','weathercovered','weatherhusamvisitor',[turn('wwPlanRoute','wwCovered','wwOpen'),turn('wwMeetingWhen','wwAtNoon','wwAtEvening'),turn('wwStopWhere','wwAtShelter','wwInOpen')],'Plan the covered passage and a shelter stop, meeting at noon tomorrow.');
 if(s.phase==='plan-clarify-talk')return spec('plan-clarify','weatherridge','weathernadircoordinator',[turn('wwAtNoon','wwRepeatMale','wwUnderstood',{repeat:'wwAtNoon'}),turn('wwPlanRoute','wwCovered','wwOpen')],'Repeat the meeting time and tell Nadir the agreed covered route.');
 if(s.phase==='report-talk')return spec('report','weatherridge','weathernadircoordinator',[turn('wwReportWhat','wwObservation','wwExpectation'),turn('wwNotesArrived','wwBothArrived','wwOneArrived'),turn('wwFinalPlan','wwCovered','wwOpen',{familiarWrite:true})],'Report the delivered observations and agreed route, retaining the older account.');
 return null;
}
export const mountainWeatherTurn=s=>mountainWeatherConversation(s)?.turns[s.turn]||null;
export function mountainWeatherReadings(s){return [
 {id:'initial-account',map:'weatherrecords',object:'weather-record-old-card',models:['wwBothClear','wwBothWet'],answer:'wwBothClear',words:['tawaqqu','rasd','waqt'],hint:'The older expectation said both sides would be clear. It remains visible as the older account.'},
 {id:'fresh-observation',map:'weatherrelay',object:'weather-relay-west-note-card',models:['wwWetWest','wwFrostWest'],answer:s?.variant==='west-wet'?'wwWetWest':'wwFrostWest',words:['rasd','balal','saqi'],hint:'Read the actual west-side note delivered by Bushra, separate from the east-side note.'},
 {id:'revised-route',map:'weathercovered',object:'weather-covered-routes-card',models:['wwCovered','wwOpen'],answer:'wwCovered',words:['malja','himaya','ittifaq','ghadan'],hint:'The agreed plan uses the covered passage and a sheltered stop.'},
 {id:'meeting-note',map:'weatherrelay',object:'weather-relay-meeting-card',models:['wwAtNoon','wwAtEvening'],answer:'wwAtNoon',words:['waqt','ghadan','qarar'],hint:'The delivered plan sets the meeting at noon tomorrow.'},
];}
const nextTalk=s=>weatherTalkOrder(s.order)[s.completedTalks.length]||null;
const possiblePhases=s=>{const id=nextTalk(s);if(!id)return ['reported'];if(id==='welcome')return ['idle','welcome-talk'];if(id==='comparison'&&!weatherWorkComplete(s.work))return ['working'];if(id.endsWith('-clarify'))return [id+'-talk'];return ['find-'+id,id+'-talk'];};
const specFor=(variant,order,id)=>{const s=freshMountainWeather();s.variant=variant;s.observationVariant=variant;s.order=order;s.phase=id+'-talk';return mountainWeatherConversation(s);};
export function mountainWeatherObjective(s){
 const c=mountainWeatherConversation(s);if(c)return c.brief;
 if(s.phase==='idle')return 'Speak to Nadir at the Weather Ridge mast about the older posted account.';
 if(s.phase==='working')return 'Lamia is reading the vessels, Aziz is observing and Bushra is carrying the notes. Compare the records with Widad after all three return.';
 if(s.phase==='reported')return s.readings.length<4?'Revisit the older account, west-side note, revised route and meeting note.':'The corrected observations and tomorrow’s route are remembered. Revisit the people and practise the Weather words.';
 const person=specFor(s.variant||'east-wet',s.order||'messenger-first',nextTalk(s))?.person;
 return 'Meet '+({'weathernadircoordinator':'Nadir at the mast','weatherlamiatools':'Lamia in the instrument workroom','weatherazizobserver':'Aziz at the high lookout','weatherwidadarchivist':'Widad in the record room','weatherhusamvisitor':'Husam in the covered passage','weatherbushramessenger':'Bushra in the relay shelter'}[person]||'the next person')+'.';
}
export function validateMountainWeather(v,{demo=false}={}){
 if(v===undefined)return freshMountainWeather();const fail=()=>{throw new Error('This Weather Ridge journey is invalid. Your current game has not changed.');},fresh=freshMountainWeather();
 const booleans=['accountHeard','visitorAccountAsked','visitorClarified','comparisonRequested','comparisonExplained','currentClarified','correctionExplained','oldAccountRetained','uncertaintyExplained','meetingConfirmed','reported','rested','discovery'];
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).sort().join(',')!==Object.keys(fresh).sort().join(',')||v.version!==1||typeof v.phase!=='string'||!Array.isArray(v.completedTalks)||booleans.some(k=>typeof v[k]!=='boolean')||![null,'record-memory','shelter-memory'].includes(v.personal)||![null,'covered'].includes(v.routeChosen))fail();
 const s={...v,work:validateMountainWeatherWork(v.work)},order=weatherTalkOrder(v.order),done=v.completedTalks;
 if(done.length>order.length||done.some((id,i)=>id!==order[i])||!possiblePhases(s).includes(v.phase)||v.revision!==done.length+Number(v.phase.endsWith('-talk')))fail();
 if(v.phase==='idle'?v.variant!==null||v.observationVariant!==null||v.order!==null:!WEATHER_VARIANTS.includes(v.variant)||v.observationVariant!==v.variant||!WEATHER_ORDERS.includes(v.order))fail();
 for(const[k,id]of[['accountHeard','welcome'],['visitorAccountAsked','visitor'],['visitorClarified','visitor-clarify'],['comparisonRequested','request'],['comparisonExplained','comparison'],['currentClarified','comparison-clarify'],['correctionExplained','correction'],['oldAccountRetained','correction'],['uncertaintyExplained','uncertainty'],['meetingConfirmed','plan-clarify'],['reported','report']])if(v[k]!==done.includes(id))fail();
 if(v.routeChosen!==(done.includes('plan')?'covered':null))fail();
 const w=s.work,requested=done.includes('request');
 if(w.variant!==(requested?v.variant:null)||w.comparisonChecked!==v.comparisonExplained||w.recordCorrected!==v.correctionExplained||w.oldRecordKept!==v.oldAccountRetained||w.uncertaintyAcknowledged!==done.includes('plan')||w.routeAgreed!==done.includes('plan')||w.reported!==v.reported||Object.keys(actors).some(role=>w.jobs[role]!==done.includes(role+'-start')))fail();
 if(!requested&&w.phase!=='idle'||requested&&!v.comparisonExplained&&!['working','await-comparison'].includes(w.phase)||v.comparisonExplained&&!v.correctionExplained&&w.phase!=='await-correction'||v.correctionExplained&&!done.includes('plan')&&w.phase!=='await-plan'||done.includes('plan')&&!v.reported&&w.phase!=='await-report')fail();
 const c=mountainWeatherConversation(s),allChoices=[...new Set(WEATHER_VARIANTS.flatMap(variant=>order.flatMap(id=>specFor(variant,v.order,id).turns.flatMap(t=>t.choices))))];
 const dialogue=validateNativeDialogue(v,c,{demo,fail,allChoices,task,specForAttempt:a=>specFor(a?.variant,v.order,a?.id),attemptAllowed:a=>a.variant===v.variant&&a.revision===order.indexOf(a.id)+1&&(done.includes(a.id)||c?.id===a.id&&(a.turn<v.turn||a.turn===v.turn&&!a.correct))});
 if(v.phase==='idle'&&(dialogue.attempts.length||dialogue.practised.length||dialogue.repetitions||v.rested))fail();
 const readings=mountainWeatherReadings(s),list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!readings.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,models])=>[id,list(models,readings.find(r=>r.id===id).models)])),read=list(v.readings,readings.map(r=>r.id)),returns=list(v.returns,Object.keys(WEATHER_RETURNS));
 if(!v.reported&&(read.length||Object.keys(readingModels).length||returns.length||v.discovery||v.personal!==null)||read.some(id=>readingModels[id]?.length!==2))fail();
 return {...s,...dialogue,completedTalks:[...done],readingModels,readings:read,returns};
}
function finish(s,id){
 const work=e=>{if(!applyMountainWeatherWorkEvent(s.work,e))throw new Error('Actual observations must precede their conversation consequence.');};
 if(id==='welcome')s.accountHeard=true;
 if(id==='visitor')s.visitorAccountAsked=true;
 if(id==='visitor-clarify')s.visitorClarified=true;
 if(id==='request'){s.comparisonRequested=true;work({type:'request-comparison',variant:s.variant});}
 if(id.endsWith('-start'))work({type:'start-job',role:id.slice(0,-6)});
 if(id==='comparison'){s.comparisonExplained=true;work({type:'check-comparison'});}
 if(id==='comparison-clarify')s.currentClarified=true;
 if(id==='correction'){s.correctionExplained=true;s.oldAccountRetained=true;work({type:'correct-record'});}
 if(id==='uncertainty')s.uncertaintyExplained=true;
 if(id==='plan'){s.routeChosen='covered';work({type:'agree-route'});}
 if(id==='plan-clarify')s.meetingConfirmed=true;
 if(id==='report'){s.reported=true;work({type:'report-route'});}
 add(s.completedTalks,id);phase(s,possiblePhases(s)[0]);
}
export function applyMountainWeatherEvent(current,e,{demo=false}={}){
 if(!e)return false;let s;try{s=validateMountainWeather(current,{demo});}catch{return false;}let changed=false;
 if(demo&&e.type==='skip'){changed=applyWeatherDemoSkip(s,e);if(!changed)return false;try{Object.assign(current,validateMountainWeather(s,{demo:true}));return true;}catch{return false;}}
 if(e.type==='start'&&s.phase==='idle'&&WEATHER_VARIANTS.includes(e.variant)&&WEATHER_ORDERS.includes(e.order)){s.variant=e.variant;s.observationVariant=e.variant;s.order=e.order;phase(s,'welcome-talk');changed=true;}
 if(e.type==='meet'&&!mountainWeatherConversation(s)&&s.phase.startsWith('find-')){const c=specFor(s.variant,s.order,nextTalk(s));if(e.person===c?.person){phase(s,c.id+'-talk');changed=true;}}
 if(['worker-step','worker-warp','worker-arrived','worker-work'].includes(e.type)&&s.comparisonRequested&&!s.work.reported){changed=applyMountainWeatherWorkEvent(s.work,e);if(changed&&s.phase==='working')phase(s,possiblePhases(s)[0]);}
 if(!changed){const c=mountainWeatherConversation(s),r=applyNativeDialogue(s,e,c,{demo,task});if(r.changed){changed=true;if(r.finished)try{finish(s,c.id);}catch{return false;}}}
 const reading=mountainWeatherReadings(s).find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.reported&&reading&&reading.models.includes(e.line)){s.readingModels[reading.id]??=[];add(s.readingModels[reading.id],e.line);changed=true;}
 if(e.type==='reading'&&s.reported&&reading&&s.readingModels[reading.id]?.length===2&&e.selected===reading.answer&&!s.readings.includes(reading.id)){add(s.readings,reading.id);changed=true;}
 if(e.type==='return'&&s.reported&&Object.hasOwn(WEATHER_RETURNS,e.id)&&!s.returns.includes(e.id)){add(s.returns,e.id);changed=true;}
 if(e.type==='rest'&&s.phase!=='idle'&&!s.rested){s.rested=true;changed=true;}
 if(e.type==='discover'&&s.reported&&!s.discovery){s.discovery=true;changed=true;}
 if(e.type==='personal'&&s.reported&&['record-memory','shelter-memory'].includes(e.id)&&s.personal!==e.id){s.personal=e.id;changed=true;}
 if(!changed)return false;try{Object.assign(current,validateMountainWeather(s,{demo}));return true;}catch{return false;}
}
export const MOUNTAIN_WEATHER_DEMO_SKIPS=[...weatherTalkOrder('messenger-first'),'work-ready','reading'];
function applyWeatherDemoSkip(s,e){
 if(!MOUNTAIN_WEATHER_DEMO_SKIPS.includes(e.id)||s.attempts.length||s.practised.length||e.variant!==undefined&&!WEATHER_VARIANTS.includes(e.variant)||e.order!==undefined&&!WEATHER_ORDERS.includes(e.order))return false;
 if(s.phase!=='idle'&&(e.variant!==undefined&&e.variant!==s.variant||e.order!==undefined&&e.order!==s.order))return false;
 const before=JSON.stringify(s);if(s.phase==='idle'){s.variant=e.variant||'east-wet';s.observationVariant=s.variant;s.order=e.order||'messenger-first';phase(s,'welcome-talk');}
 const order=weatherTalkOrder(s.order),target=e.id==='work-ready'?order.indexOf('comparison'):e.id==='reading'?order.length:order.indexOf(e.id)+1;
 const prepared=()=>{if(Object.keys(actors).some(role=>!s.work.jobs[role]))return false;for(const role of Object.keys(actors))s.work.actors[role]={...actors[role].home,task:tasks[role].length,started:false,elapsed:0};s.work.phase='await-comparison';phase(s,possiblePhases(s)[0]);return true;};
 let count=0;while(s.completedTalks.length<target&&count++<40){const c=mountainWeatherConversation(s);if(c){try{finish(s,c.id);}catch{return false;}continue;}if(s.phase==='working'){if(!prepared())return false;continue;}if(s.phase.startsWith('find-')){phase(s,nextTalk(s)+'-talk');continue;}return false;}
 if(s.completedTalks.length<target)return false;
 if(e.id==='work-ready'&&!s.comparisonExplained&&!prepared())return false;
 if(e.id==='reading'){const readings=mountainWeatherReadings(s);s.readings=readings.map(r=>r.id);s.readingModels=Object.fromEntries(readings.map(r=>[r.id,[...r.models]]));}
 return JSON.stringify(s)!==before;
}
