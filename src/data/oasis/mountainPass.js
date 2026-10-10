// Unregistered bounded Departure story. Authored exchanges earn meaning before work consequences.
import {freshNativeDialogue,clearNativeDialogue,applyNativeDialogue,validateNativeDialogue,uniqueNativeId as add} from './boundedNativeDialogue.js';
import {freshMountainPassWork,validateMountainPassWork,applyMountainPassWorkEvent,passCurrentStop,mountainPassGuideActive,mountainPassGuideGoal} from './mountainPassWork.js';
import {MOUNTAIN_PASS_ROUTES as routes,MOUNTAIN_PASS_GUIDE as guide} from './mountainPassPlaces.js';
import {MOUNTAIN_PASS_LINES} from './mountainPassLines.js';
export {MOUNTAIN_PASS_LINES};
export const PASS_VARIANTS=['wrong-time','wrong-need'];
export const PASS_WEATHER_VARIANTS=['east-wet','west-wet'];
export const PASS_SHELTER_VARIANTS=['sami-quiet','rana-quiet'];
export const PASS_RETURNS={coordinator:'passnabilcoordinator',planner:'passsawsanplanner',attendant:'passsalimattendant',guide:guide.person,resthost:'passkhadijaresthost',nextguide:'passiyadnextguide'};
export const passTalkOrder=route=>['welcome','weather','needs','needs-clarify','council','council-clarify','guide-call','guide-brief',...(routes[route]||routes['shelter-first']).map(id=>'stop-'+id),'summary','retelling','retelling-clarify','correction','condition','report'];
export const PASS_TALK_WORDS={welcome:['tansiq','khulasa','masuliya'],weather:['tawaqqu','takid','ihtimal'],needs:['haja','marhala','raha'], 'needs-clarify':['haja','tawdih'],council:['shart','imkan','mustaqbal'],'council-clarify':['shart','tawdih'],'guide-call':['istilam','masuliya'],'guide-brief':['tansiq','marhala','mahatta'],'stop-shelter':['haja','shart','wusul'],'stop-station':['istilam','mahatta','khulasa'],'stop-pass':['mamarr','ubur','marhala'],summary:['khulasa','takid','qarar'],retelling:['tawdih','haja','ghadan'],'retelling-clarify':['tawdih','takid'],correction:['tawdih','haja','waad'],condition:['imkan','ihtimal','mustaqbal','shart'],report:['takid','masuliya','qarar']};
export const freshMountainPass=()=>({version:1,phase:'idle',variant:null,route:null,weatherVariant:null,shelterVariant:null,revision:0,completedTalks:[],...freshNativeDialogue(),agreed:false,briefed:false,stopReplies:[],summaryAgreed:false,retellingHeard:false,retellingClarified:false,corrected:false,oldRetellingRetained:false,conditionAgreed:false,reported:false,readingModels:{},readings:[],returns:[],rested:false,discovery:false,personal:null,work:freshMountainPassWork()});
const task='linked-weather-needs-promise-three-stop-rehearsal-retained-correction-conditional-departure';
const turn=(prompt,answer,other,extra={})=>({prompt,answer,choices:[answer,other],...extra});
const quiet=s=>s.shelterVariant==='sami-quiet'?'wsSamiQuiet':'wsRanaQuiet';
const otherQuiet=s=>s.shelterVariant==='sami-quiet'?'wsRanaQuiet':'wsSamiQuiet';
const dry=s=>s.shelterVariant==='sami-quiet'?'wsRanaDry':'wsSamiDry';
const otherDry=s=>s.shelterVariant==='sami-quiet'?'wsSamiDry':'wsRanaDry';
export const passWrongDetail=s=>s.variant==='wrong-time'?'wpWrongTime':otherQuiet(s);
export const passCorrectDetail=s=>s.variant==='wrong-time'?'wsTomorrowNoon':quiet(s);
export function mountainPassConversation(s){
 if(!PASS_VARIANTS.includes(s.variant)||!PASS_WEATHER_VARIANTS.includes(s.weatherVariant)||!PASS_SHELTER_VARIANTS.includes(s.shelterVariant))return null;
 const spec=(id,map,person,turns,brief)=>({id,map,person,turns,words:PASS_TALK_WORDS[id],brief});
 const staticSpec=(id,role,map,turns,brief)=>spec(id,map,PASS_RETURNS[role],turns,brief);
 const wet=s.weatherVariant==='east-wet'?'wwWetEast':'wwWetWest',frost=s.weatherVariant==='east-wet'?'wwFrostWest':'wwFrostEast';
 if(s.phase==='welcome-talk')return staticSpec('welcome','coordinator','passcourt',[turn('wpWhatCoordinate','wpJoinAccount','wpIgnoreAccount'),turn('wpWhoDecides','wpTogether','wpAlone'),turn('wsPromiseWhen','wsTomorrowNoon','wsYesterdayNoon')],'Join the earlier observations, separate needs and tomorrow’s noon promise without turning them into a weather guarantee.');
 if(s.phase==='weather-talk')return staticSpec('weather','coordinator','passcourt',[turn('wwOldType','wwExpectation','wwObservation'),turn('wwWetWhere',wet,s.weatherVariant==='east-wet'?'wwWetWest':'wwWetEast'),turn('wwFrostWhere',frost,s.weatherVariant==='east-wet'?'wwFrostEast':'wwFrostWest')],'Relay the actual Weather account: the older expectation and the separate wetness and frost observations.');
 if(s.phase==='needs-talk')return staticSpec('needs','attendant','passshelter',[turn('wsQuietWho',quiet(s),otherQuiet(s)),turn('wsCorrectDryWho',dry(s),otherDry(s)),turn('wpVisitorsHere','wpNoVisitorJourney','wpInventArrival')],'Relay both recorded requests. Sami and Rana have no recorded journey to this departure shelter.');
 if(s.phase==='needs-clarify-talk')return staticSpec('needs-clarify','attendant','passshelter',[turn(quiet(s),'wwRepeatMale','wwUnderstood',{repeat:quiet(s)}),turn('wpNeedAccount','wpDifferentNeeds','wpSameNeeds')],'Ask for the quiet visitor’s request again, then preserve the two different needs.');
 if(s.phase==='council-talk')return staticSpec('council','planner','passcouncil',[turn('wwOldRecord','wwKeepOld','wwDiscardOld'),turn('wpWhichCondition','wpCheckBeforeDeparture','wpNoCheck'),turn('wpConditionQuestion','wpConditionNotForecast','wpGuaranteedForecast')],'Keep the older account alongside the revision. The future plan requires a check before departure.');
 if(s.phase==='council-clarify-talk')return staticSpec('council-clarify','planner','passcouncil',[turn('wpCheckBeforeDeparture','wwRepeatFemale','wwUnderstood',{repeat:'wpCheckBeforeDeparture'}),turn('wpWhichCondition','wpCheckBeforeDeparture','wpNoCheck')],'Repeat the condition with Sawsan before returning to Nabil to call the guide.');
 if(s.phase==='guide-call-talk')return staticSpec('guide-call','coordinator','passcourt',[turn('wpGuideWhat','wpOneBook','wpTwoBooks'),turn('wpWhyRehearse','wpCheckStages','wpJustWalk')],'Call Mariam from the station. She takes the one supported route book and walks to the meeting.');
 if(s.phase==='guide-brief-talk')return spec('guide-brief',s.work.guide.map,guide.person,[turn('wpStopFirst',s.route==='shelter-first'?'wpShelterFirst':'wpStationFirst',s.route==='shelter-first'?'wpStationFirst':'wpShelterFirst'),turn('wpStopCount','wpThreeStops','wpOneStop'),turn('wpArrivalEnough','wpSeparateCheck','wpArrivalIsCheck')],'Agree the chosen stop order with Mariam. Each actual card requires its own check after arrival.');
 if(s.phase==='stop-shelter-talk')return spec('stop-shelter','passshelter',guide.person,[turn('wsQuietWho',quiet(s),otherQuiet(s)),turn('wpRestDifferent','wpSeparatePlaces','wpSinglePlace'),turn('wpArrivalEnough','wpSeparateCheck','wpArrivalIsCheck')],'At the shelter stop, distinguish rest from belongings. Then check its supported request card separately.');
 if(s.phase==='stop-station-talk')return spec('stop-station','passstation',guide.person,[turn('wpReceiveWhat','wpReceiveCurrent','wpReceiveOldOnly'),turn('wwFreshType','wwObservation','wwExpectation'),turn('wpArrivalEnough','wpSeparateCheck','wpArrivalIsCheck')],'Receive the corrected account with the old expectation. Then check the station’s supported account card.');
 if(s.phase==='stop-pass-talk')return spec('stop-pass','highpass',guide.person,[turn('wpStageLast','wpPassLast','wpPassFirst'),turn('wpRestAvailable','wpStopRest','wpIgnoreTired'),turn('wpArrivalEnough','wpSeparateCheck','wpArrivalIsCheck')],'The pass is the last rehearsal stop. Rest is available, and its supported stage card still needs a separate check.');
 if(s.phase==='summary-talk')return staticSpec('summary','resthost','highpass',[turn('wpCheckedCount','wpCheckedThree','wpCheckedOne'),turn('wpSummaryWhat','wpRelayWhole','wpRelayTimeOnly'),turn('wwTomorrowKnown','wwNotCertain','wwCertain')],'Summarise all three actual checks with Khadija, including tomorrow’s uncertainty. Mariam then walks to the onward landing.');
 if(s.phase==='retelling-talk')return staticSpec('retelling','nextguide','passlanding',[turn('wpTellBack',passWrongDetail(s),passCorrectDetail(s)),turn('wpRetellingCorrect','wpOneMismatch','wpAllMatch'),turn('wpKeepRetelling','wpKeepBoth','wpEraseEarlier')],'Hear Iyad’s authored mistaken retelling as his earlier account, identify the mismatch and keep it for comparison.');
 if(s.phase==='retelling-clarify-talk')return staticSpec('retelling-clarify','nextguide','passlanding',[turn(passWrongDetail(s),'wwRepeatMale','wwUnderstood',{repeat:passWrongDetail(s)}),turn('wpRetellingCorrect','wpOneMismatch','wpAllMatch')],'Ask Iyad to repeat his mistaken detail before correcting it.');
 if(s.phase==='correction-talk')return staticSpec('correction','nextguide','passlanding',[turn('wpCorrectDetail',passCorrectDetail(s),passWrongDetail(s)),turn('wpKeepRetelling','wpKeepBoth','wpEraseEarlier',{familiarWrite:true}),turn('wpNeedChanged','wpNeedUnchanged','wpChangedNeed')],'Correct only the changed time or need. Keep Iyad’s earlier retelling beside the correction.');
 if(s.phase==='condition-talk')return staticSpec('condition','nextguide','passlanding',[turn('wpConditionalFuture','wpReviseBeforeDeparture','wpLeaveRegardless'),turn('wpWhoChecks','wpGuideChecks','wpNobodyChecks'),turn('wsUseNowQuestion','wsNoWeatherPromise','wsPromiseClear')],'Agree that the guide checks with you, and revise the plan if the account changes. The promise guarantees no weather.');
 if(s.phase==='report-talk')return staticSpec('report','coordinator','passcourt',[turn('wpReportWork','wpReportRehearsal','wpReportOnlyWalking'),turn('wpBookOwner','wpGuideKeepsBook','wpBookInRack'),turn('wpWhichCondition','wpCheckBeforeDeparture','wpNoCheck',{familiarWrite:true})],'Report the three checks and corrected retelling after Mariam has returned. The one route book stays with her.');
 return null;
}
export const mountainPassTurn=s=>mountainPassConversation(s)?.turns[s.turn]||null;
const nextTalk=s=>passTalkOrder(s.route)[s.completedTalks.length]||null;
function possiblePhases(s){
 const id=nextTalk(s),w=s.work;
 if(!id)return ['reported'];
 if(id==='welcome')return ['idle','welcome-talk'];
 if(w.phase==='await-stop'&&s.stopReplies.includes(passCurrentStop(w)))return ['check-'+passCurrentStop(w)];
 if(['meeting','walking','onward','returning'].includes(w.phase))return [w.phase];
 return ['find-'+id,id+'-talk'];
}
const phase=(s,p)=>{s.phase=p;s.revision=s.completedTalks.length+Number(p.endsWith('-talk'));s.turn=0;clearNativeDialogue(s);};
const specFor=(s,id)=>mountainPassConversation({...s,phase:id+'-talk'});
export function mountainPassReadings(s){return [
 {id:'weather-account',map:'passcourt',object:'pass-court-weather-card',models:['wwWetEast','wwWetWest'],answer:s.weatherVariant==='east-wet'?'wwWetEast':'wwWetWest',words:['tawaqqu','takid'],hint:'Compare the wet side with the actual earlier Weather observation.'},
 {id:'needs-account',map:'passcourt',object:'pass-court-needs-card',models:['wsSamiQuiet','wsRanaQuiet'],answer:quiet(s),words:['haja','shart'],hint:'The request account retains who asked for quiet, without claiming that the visitors travelled here.'},
 {id:'future-condition',map:'passcouncil',object:'pass-council-condition-card',models:['wpCheckBeforeDeparture','wpNoCheck'],answer:'wpCheckBeforeDeparture',words:['shart','mustaqbal'],hint:'A check before departure is an agreed condition, not a promise about the weather.'},
 {id:'earlier-retelling',map:'passlanding',object:'pass-landing-earlier-card',models:[passWrongDetail(s),passCorrectDetail(s)],answer:passWrongDetail(s),words:['tawdih','ghadan','haja'],hint:'This card deliberately retains Iyad’s mistaken detail beside the corrected account.'},
];}
export function mountainPassObjective(s){
 const c=mountainPassConversation(s);if(c)return c.brief;
 if(s.phase==='idle')return 'Speak to Nabil at the raised route board about the departure account.';
 if(s.phase.startsWith('check-'))return 'Check the supported '+s.phase.slice(6)+' stop card. Arrival and conversation have not yet checked it.';
 if(['meeting','walking','onward','returning'].includes(s.phase))return 'Mariam is walking to the '+({meeting:'meeting',walking:'next agreed stop',onward:'onward landing',returning:'reporting place'}[s.phase])+'. You can follow her; learning pauses her walk.';
 if(s.phase==='reported')return s.readings.length<4?'Compare the four retained accounts and conditions.':'The linked account and rehearsal are complete. Revisit the six people and practise the Departure words.';
 return specFor(s,nextTalk(s))?.brief||'Meet the next person.';
}
export function validateMountainPass(v,{demo=false}={}){
 if(v===undefined)return freshMountainPass();const fail=()=>{throw new Error('This Pass Departure journey is invalid. Your current game has not changed.');},fresh=freshMountainPass();
 const flags=['agreed','briefed','summaryAgreed','retellingHeard','retellingClarified','corrected','oldRetellingRetained','conditionAgreed','reported','rested','discovery'];
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).sort().join(',')!==Object.keys(fresh).sort().join(',')||v.version!==1||typeof v.phase!=='string'||!Array.isArray(v.completedTalks)||flags.some(k=>typeof v[k]!=='boolean')||![null,'plan-memory','rest-memory'].includes(v.personal))fail();
 const s={...v,work:validateMountainPassWork(v.work)},order=passTalkOrder(v.route),done=v.completedTalks,w=s.work;
 if(done.length>order.length||done.some((id,i)=>id!==order[i])||!possiblePhases(s).includes(v.phase)||v.revision!==done.length+Number(v.phase.endsWith('-talk')))fail();
 if(v.phase==='idle'?[v.variant,v.route,v.weatherVariant,v.shelterVariant].some(x=>x!==null):!PASS_VARIANTS.includes(v.variant)||!Object.hasOwn(routes,v.route)||!PASS_WEATHER_VARIANTS.includes(v.weatherVariant)||!PASS_SHELTER_VARIANTS.includes(v.shelterVariant))fail();
 for(const[k,id]of[['agreed','council-clarify'],['briefed','guide-brief'],['summaryAgreed','summary'],['retellingHeard','retelling'],['retellingClarified','retelling-clarify'],['corrected','correction'],['oldRetellingRetained','correction'],['conditionAgreed','condition'],['reported','report']])if(v[k]!==done.includes(id))fail();
 const replies=(routes[v.route]||[]).filter(id=>done.includes('stop-'+id));if(!Array.isArray(v.stopReplies)||JSON.stringify(v.stopReplies)!==JSON.stringify(replies)||w.checked.some(id=>!replies.includes(id))||replies.length-w.checked.length>1)fail();
 const called=done.includes('guide-call');
 if(w.route!==(called?v.route:null)||w.variant!==(called?v.variant:null)||['summaryAgreed','retellingHeard','corrected','conditionAgreed','reported'].some(k=>w[k]!==v[k])||!called&&w.phase!=='idle')fail();
 const expectedWork=!called?'idle':!v.briefed?['meeting','await-plan']:w.index<3?[replies.length>w.index?'await-stop':'walking','await-stop']:!v.summaryAgreed?'await-summary':!v.retellingHeard?['onward','await-retelling']:!v.corrected?'await-correction':!v.conditionAgreed?'await-condition':!v.reported?['returning','await-report']:'reported';
 if(!(Array.isArray(expectedWork)?expectedWork:[expectedWork]).includes(w.phase)||done.includes('summary')&&w.index!==3)fail();
 const c=mountainPassConversation(s),allChoices=[...new Set(order.flatMap(id=>specFor(s,id)?.turns.flatMap(t=>t.choices)||[]))];
 const dialogue=validateNativeDialogue(v,c,{demo,fail,allChoices,task,specForAttempt:a=>specFor(s,a?.id),attemptAllowed:a=>a.variant===v.variant&&a.revision===order.indexOf(a.id)+1&&(done.includes(a.id)||c?.id===a.id&&(a.turn<v.turn||a.turn===v.turn&&!a.correct))});
 const list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 const definitions=mountainPassReadings(s),models=v.readingModels;
 if(!models||typeof models!=='object'||Array.isArray(models)||Object.keys(models).some(id=>!definitions.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(models).map(([id,a])=>[id,list(a,definitions.find(r=>r.id===id).models)])),readings=list(v.readings,definitions.map(r=>r.id)),returns=list(v.returns,Object.keys(PASS_RETURNS));
 if(!v.reported&&(Object.keys(models).length||readings.length||returns.length||v.discovery||v.personal!==null)||readings.some(id=>readingModels[id]?.length!==2)||v.phase==='idle'&&(dialogue.attempts.length||dialogue.practised.length||v.rested))fail();
 return {...s,...dialogue,completedTalks:[...done],stopReplies:[...replies],readingModels,readings,returns};
}
function finish(s,id){
 const work=e=>{if(!applyMountainPassWorkEvent(s.work,e))throw new Error('The actual departure guide must finish this stage first.');};
 if(id==='council-clarify')s.agreed=true;
 if(id==='guide-call')work({type:'start-guide',route:s.route,variant:s.variant});
 if(id==='guide-brief'){s.briefed=true;work({type:'agree-rehearsal'});}
 if(id.startsWith('stop-'))add(s.stopReplies,id.slice(5));
 if(id==='summary'){s.summaryAgreed=true;work({type:'agree-summary'});}
 if(id==='retelling'){s.retellingHeard=true;work({type:'hear-retelling'});}
 if(id==='retelling-clarify')s.retellingClarified=true;
 if(id==='correction'){s.corrected=true;s.oldRetellingRetained=true;work({type:'correct-retelling'});}
 if(id==='condition'){s.conditionAgreed=true;work({type:'agree-condition'});}
 if(id==='report'){s.reported=true;work({type:'report-rehearsal'});}
 add(s.completedTalks,id);phase(s,possiblePhases(s)[0]);
}
export function applyMountainPassEvent(current,e,{demo=false}={}){
 if(!e)return false;let s;try{s=validateMountainPass(current,{demo});}catch{return false;}let changed=false;
 if(demo&&e.type==='skip'){if(!applyPassDemoSkip(s,e))return false;try{Object.assign(current,validateMountainPass(s,{demo:true}));return true;}catch{return false;}}
 if(e.type==='start'&&s.phase==='idle'&&PASS_VARIANTS.includes(e.variant)&&Object.hasOwn(routes,e.route)&&PASS_WEATHER_VARIANTS.includes(e.weatherVariant)&&PASS_SHELTER_VARIANTS.includes(e.shelterVariant)){Object.assign(s,{variant:e.variant,route:e.route,weatherVariant:e.weatherVariant,shelterVariant:e.shelterVariant});phase(s,'welcome-talk');changed=true;}
 if(e.type==='meet'&&s.phase.startsWith('find-')&&!mountainPassConversation(s)){const c=specFor(s,nextTalk(s));if(c&&e.person===c.person){phase(s,c.id+'-talk');changed=true;}}
 if(['guide-step','guide-warp','guide-arrived','check-stop'].includes(e.type)){
  if(e.type==='check-stop'&&s.phase!=='check-'+e.stop)return false;
  changed=applyMountainPassWorkEvent(s.work,e);if(changed){const p=possiblePhases(s)[0];if(p!==s.phase)phase(s,p);}
 }
 if(!changed){const c=mountainPassConversation(s),r=applyNativeDialogue(s,e,c,{demo,task});if(r.changed){changed=true;if(r.finished)try{finish(s,c.id);}catch{return false;}}}
 const reading=mountainPassReadings(s).find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.reported&&reading&&reading.models.includes(e.line)){s.readingModels[reading.id]??=[];add(s.readingModels[reading.id],e.line);changed=true;}
 if(e.type==='reading'&&s.reported&&reading&&s.readingModels[reading.id]?.length===2&&e.selected===reading.answer&&!s.readings.includes(reading.id)){add(s.readings,reading.id);changed=true;}
 if(e.type==='return'&&s.reported&&Object.hasOwn(PASS_RETURNS,e.id)&&!s.returns.includes(e.id)){add(s.returns,e.id);changed=true;}
 if(e.type==='rest'&&s.phase!=='idle'&&!s.rested){s.rested=true;changed=true;}
 if(e.type==='discover'&&s.reported&&!s.discovery){s.discovery=true;changed=true;}
 if(e.type==='personal'&&s.reported&&['plan-memory','rest-memory'].includes(e.id)&&s.personal!==e.id){s.personal=e.id;changed=true;}
 if(!changed)return false;try{Object.assign(current,validateMountainPass(s,{demo}));return true;}catch{return false;}
}
export const MOUNTAIN_PASS_DEMO_SKIPS=[...passTalkOrder('shelter-first'),'guide-meeting','arrive-shelter','arrive-station','arrive-pass','check-shelter','check-station','check-pass','guide-landing','guide-return','reading'];
function applyPassDemoSkip(s,e){
 if(!MOUNTAIN_PASS_DEMO_SKIPS.includes(e.id)||s.attempts.length||s.practised.length)return false;
 const selectors={variant:PASS_VARIANTS,route:Object.keys(routes),weatherVariant:PASS_WEATHER_VARIANTS,shelterVariant:PASS_SHELTER_VARIANTS};
 for(const[k,values]of Object.entries(selectors))if(e[k]!==undefined&&(!values.includes(e[k])||s.phase!=='idle'&&e[k]!==s[k]))return false;
 const before=JSON.stringify(s);
 if(s.phase==='idle'){Object.assign(s,{variant:e.variant||'wrong-time',route:e.route||'shelter-first',weatherVariant:e.weatherVariant||'east-wet',shelterVariant:e.shelterVariant||'sami-quiet'});phase(s,'welcome-talk');}
 const order=passTalkOrder(s.route),arrival={ 'guide-meeting':'guide-brief','arrive-shelter':'stop-shelter','arrive-station':'stop-station','arrive-pass':'stop-pass','guide-landing':'retelling','guide-return':'report' };
 const target=e.id==='reading'?order.length:e.id.startsWith('check-')?order.indexOf('stop-'+e.id.slice(6))+1:arrival[e.id]?order.indexOf(arrival[e.id]):order.indexOf(e.id)+1;
 if(target<s.completedTalks.length)return false;
 const arrive=()=>{if(!mountainPassGuideActive(s.work))return false;s.work.guide={...mountainPassGuideGoal(s.work)};if(!applyMountainPassWorkEvent(s.work,{type:'guide-arrived'}))return false;phase(s,possiblePhases(s)[0]);return true;};
 const check=()=>{if(!s.phase.startsWith('check-')||!applyMountainPassWorkEvent(s.work,{type:'check-stop',stop:passCurrentStop(s.work)}))return false;phase(s,possiblePhases(s)[0]);return true;};
 let guard=0;
 while(s.completedTalks.length<target&&guard++<80){
  const c=mountainPassConversation(s);
  if(c){try{finish(s,c.id);}catch{return false;}continue;}
  if(s.phase.startsWith('find-')){phase(s,nextTalk(s)+'-talk');continue;}
  if(mountainPassGuideActive(s.work)){if(!arrive())return false;continue;}
  if(s.phase.startsWith('check-')){if(!check())return false;continue;}
  return false;
 }
 if(s.completedTalks.length<target)return false;
 if(arrival[e.id]&&s.phase.startsWith('check-')&&!check())return false;
 if(arrival[e.id]&&mountainPassGuideActive(s.work)&&!arrive())return false;
 if(e.id.startsWith('check-')&&s.phase==='check-'+e.id.slice(6)&&!check())return false;
 if(e.id==='reading'){const readings=mountainPassReadings(s);s.readings=readings.map(r=>r.id);s.readingModels=Object.fromEntries(readings.map(r=>[r.id,[...r.models]]));}
 return JSON.stringify(s)!==before;
}
