// Unregistered source journey. Earned learning, registration and voices remain separate.
import {freshNativeDialogue,clearNativeDialogue,applyNativeDialogue,validateNativeDialogue,uniqueNativeId as add} from './boundedNativeDialogue.js';
import {freshMountainArrivalWork,validateMountainArrivalWork,applyMountainArrivalWorkEvent} from './mountainArrivalWork.js';
import {MOUNTAIN_ARRIVAL_TRAVELLER as traveller,MOUNTAIN_ARRIVAL_ROUTES as routes} from './mountainArrivalPlaces.js';
import {MOUNTAIN_ARRIVAL_LINES} from './mountainArrivalLines.js';
export {MOUNTAIN_ARRIVAL_LINES};
export const mountainArrivalLine=(id,words={})=>MOUNTAIN_ARRIVAL_LINES[id]||words[id];
export const ARRIVAL_PHASES=['idle','welcome-talk','find-guest','request-talk','clarify-talk','plan-talk','escort','rest-talk','account-talk','returning','find-watch','weather-talk','find-guide','guide-talk','find-coordinator','report-talk','reported'];
const revisions=[0,1,1,2,3,4,4,5,6,6,6,7,7,8,8,9,9];
const revisionFor=p=>revisions[ARRIVAL_PHASES.indexOf(p)];
const task='asked-need-requested-rest-weather-account-and-future-plan';
const phase=(s,p)=>{s.phase=p;s.revision=revisionFor(p);s.turn=0;clearNativeDialogue(s);};
const turn=(prompt,answer,other,extra={})=>({prompt,answer,choices:[answer,other],...extra});
export const arrivalDestination=situation=>situation==='heat'?'shade':situation==='cold'?'inside':null;
export const arrivalWeather=situation=>situation==='heat'?'wind':situation==='cold'?'fog':null;
export const freshMountainArrival=()=>({version:1,phase:'idle',situation:null,destination:null,weather:null,variant:null,revision:0,...freshNativeDialogue(),requested:false,clarified:false,confirmed:false,restConfirmed:false,accountReceived:false,observed:false,relayed:false,reported:false,readingModels:{},readings:[],returns:[],rested:false,discovery:false,personal:null,work:freshMountainArrivalWork()});
const talks={welcome:'welcome-talk',request:'request-talk',clarification:'clarify-talk',plan:'plan-talk',rest:'rest-talk',account:'account-talk',weather:'weather-talk',guide:'guide-talk',report:'report-talk'};
export const ARRIVAL_TALK_WORDS={welcome:['haja','musaada'],request:['hala','taab','alamPain','qadam','raha','zill','ghurfa'],clarification:['raha','zill','ghurfa'],plan:['raha','zill','ghurfa'],rest:['raha','zill','ghurfa','artah'],account:['raha','zill','ghurfa','maa'],weather:['rih','dabab','sahab','thalj'],guide:['haja','raha','rih','dabab','qabl','baad'],report:['haja','musaada','raha','zill','ghurfa','rih','dabab']};
export function mountainArrivalConversation(s){
 if(!['heat','cold'].includes(s.situation))return null;
 const shade=s.destination==='shade',wind=s.weather==='wind',wanted=shade?'maWantShade':'maWantRoom',other=shade?'maWantRoom':'maWantShade',observed=wind?'maWeatherWind':'maWeatherFog',otherWeather=wind?'maWeatherFog':'maWeatherWind',relay=wind?'maGuideWind':'maGuideFog',wrongRelay=wind?'maGuideFog':'maGuideWind';
 const spec=(id,map,person,turns,brief)=>({id,map,person,turns,words:ARRIVAL_TALK_WORDS[id],brief});
 if(s.phase==='welcome-talk')return spec('welcome','ridgeentry','ridgezaynacoordinator',[turn('maWhereGuest','maGuestSquare','maGuestLodge'),turn('maFirstHelp','maAskNeed','maChooseWithoutAsk')],'Zayna asks you to find the traveller and ask what help he wants.');
 if(s.phase==='request-talk')return spec('request','ridgesquare','ridgekamaltraveller',[turn('maHowFeel',shade?'maFatigue':'maFootPain',shade?'maFootPain':'maFatigue'),turn('maWhatNeed','maNeedRest','maNeedWalk'),turn('maWhereRest',wanted,other)],shade?'Kamal describes fatigue in the heat and asks for the shaded resting place.':'Kamal describes foot pain in the cold and asks to rest inside.');
 if(s.phase==='clarify-talk')return spec('clarification','ridgesquare','ridgekamaltraveller',[turn(wanted,'maRepeatMale','maUnderstood',{repeat:wanted}),turn('maWhereRest',wanted,other)],'Ask Kamal to repeat his request, then confirm the requested place.');
 if(s.phase==='plan-talk')return spec('plan','ridgesquare','ridgekamaltraveller',[turn('maWhichPlace',shade?'maChooseShade':'maChooseRoom',shade?'maChooseRoom':'maChooseShade'),turn('maWhatNext',shade?'maWillGoShade':'maWillGoRoom',shade?'maWillGoRoom':'maWillGoShade'),turn('maFirstHelp','maWalkTogether','maWalkAlone')],'Agree where you will go, then stay near Kamal during the shared walk.');
 if(s.phase==='rest-talk')return spec('rest',s.work.traveller.map,'ridgekamaltraveller',[turn('maRequestedPlace',shade?'maYesShade':'maYesRoom',shade?'maYesRoom':'maYesShade'),turn('maWhatWillDo','maWillRestHere','maWillLeaveNow'),turn('maWhenRest','maRestNow','maRestTomorrow')],'Check that this is the place Kamal requested, then ask about his next need.');
 if(s.phase==='account-talk')return spec('account',s.work.traveller.map,'ridgekamaltraveller',[turn('maWhereRested',shade?'maRestedShade':'maRestedRoom',shade?'maRestedRoom':'maRestedShade'),turn('maWhatRequest','maAskWater','maAskSnow')],'Hear Kamal’s account of the rest and his request for water.');
 if(s.phase==='weather-talk')return spec('weather','lowerlookout','ridgelatifawatcher',[turn('maWhatSee',observed,otherWeather),turn(observed,'maRepeatFemale','maUnderstood',{repeat:observed}),turn('maIsSnow','maNoSnow','maYesSnow'),turn('maCanSeePath',wind?'maPathClear':'maPathUnclear',wind?'maPathUnclear':'maPathClear')],'Look at Latifa’s weather board, then compare it with the separate snow picture.');
 if(s.phase==='guide-talk')return spec('guide','ridgeguidehouse','ridgemahirteacher',[turn('maWhereRest',wanted,other,{familiarWrite:true}),turn('maTellGuide',relay,wrongRelay),turn('maBeforeDeparture','maWillAskGuide','maAskAfterDeparture')],'Tell Mahir the traveller’s requested place and the observed weather. Plan to ask the guide before the next departure.');
 if(s.phase==='report-talk')return spec('report','ridgeentry','ridgezaynacoordinator',[turn('maHowHelped',shade?'maHelpedShade':'maHelpedRoom',shade?'maHelpedRoom':'maHelpedShade'),turn('maTellGuide',relay,wrongRelay,{familiarWrite:true}),turn('maWillAskGuide','maRepeatFemale','maUnderstood',{repeat:'maWillAskGuide'}),turn('maBeforeDeparture','maWillAskGuide','maAskAfterDeparture')],'Return to Zayna with the actual help, observed weather and future plan.');
 return null;
}
export const mountainArrivalTurn=s=>mountainArrivalConversation(s)?.turns[s.turn]||null;
export const ARRIVAL_RETURNS={coordinator:'ridgezaynacoordinator',traveller:'ridgekamaltraveller',host:'ridgehanahost',guide:'ridgerubaguide',watcher:'ridgelatifawatcher',teacher:'ridgemahirteacher'};
export function mountainArrivalReadings(s){return [
 {id:'requested-place',map:'ridgeentry',object:'ridge-entry-rest-card',models:['maRestedShade','maRestedRoom'],answer:s.destination==='shade'?'maRestedShade':'maRestedRoom',words:['raha','zill','ghurfa'],hint:'The remembered account shows the requested resting place.'},
 {id:'body',map:'travellerslodge',object:'ridge-study:travellerslodge-card',models:['maBody','maBlanket'],answer:'maBody',words:['jasad'],hint:'The sheet shows a body. The folded blanket is on another desk.'},
 {id:'weather',map:'lowerlookout',object:'ridge-lookout-weather-frame',models:['maWeatherWind','maWeatherFog'],answer:s.weather==='wind'?'maWeatherWind':'maWeatherFog',words:['rih','dabab'],hint:'Use the observed weather board, not the separate nearby comparison cards.'},
 {id:'temperature',map:'ridgeguidehouse',object:'ridge-guide-heat-card',models:['maHeat','maCold'],answer:'maHeat',words:['harrHeat','bard','daraja'],hint:'The raised red thermometer belongs to the heat comparison card.'},
];}
export function mountainArrivalObjective(s){
 const c=mountainArrivalConversation(s);if(c)return c.brief;
 if(s.phase==='idle')return 'Speak to Zayna at the ridge entrance.';
 if(s.phase==='find-guest')return 'Find Kamal on the stair terrace and ask what help he wants.';
 if(s.phase==='escort')return s.work.phase==='await-rest'?'Speak to Kamal beside his requested resting place.':'Stay near Kamal as you walk to '+(s.destination==='shade'?'the sheltered bench.':'the lodge.');
 if(s.phase==='returning')return 'Let Kamal return to the stair terrace, then meet Latifa at the lookout.';
 return {'find-watch':'Meet Latifa at the lower lookout and observe the weather board.','find-guide':'Tell Mahir in the guide’s house the traveller’s request and observed weather.','find-coordinator':'Return to Zayna and explain the help and future plan.'}[s.phase]||(s.readings.length<4?'Revisit the supported resting-place, body, weather and temperature readings.':'Your help and observations are remembered. Revisit the six people and practise the Arrival words before the district trial.');
}
const specFor=(variant,id)=>{const s=freshMountainArrival();s.situation=variant;s.destination=arrivalDestination(variant);s.weather=arrivalWeather(variant);s.phase=talks[id];if(['rest','account'].includes(id))s.work.traveller.map=s.destination==='shade'?'restcourtyard':'travellerslodge';return mountainArrivalConversation(s);};
export function validateMountainArrival(v,{demo=false}={}){
 if(v===undefined)return freshMountainArrival();
 const fail=()=>{throw new Error('This Mountain Arrival journey is invalid. Your current game has not changed.');};
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).sort().join(',')!==Object.keys(freshMountainArrival()).sort().join(',')||v.version!==1||!ARRIVAL_PHASES.includes(v.phase)||v.revision!==revisionFor(v.phase)||['requested','clarified','confirmed','restConfirmed','accountReceived','observed','relayed','reported','rested','discovery'].some(k=>typeof v[k]!=='boolean')||![null,'rest','companionship'].includes(v.personal))fail();
 const rank=ARRIVAL_PHASES.indexOf(v.phase),work=validateMountainArrivalWork(v.work);
 if(rank===0?v.situation!==null||v.destination!==null||v.weather!==null||v.variant!==null:!['heat','cold'].includes(v.situation)||v.destination!==arrivalDestination(v.situation)||v.weather!==arrivalWeather(v.situation)||v.variant!==v.situation)fail();
 for(const[key,first]of[['requested','clarify-talk'],['clarified','plan-talk'],['confirmed','escort'],['restConfirmed','account-talk'],['accountReceived','returning'],['observed','find-guide'],['relayed','find-coordinator'],['reported','reported']])if(v[key]!==(rank>=ARRIVAL_PHASES.indexOf(first)))fail();
 const allowed=rank<4?['idle']:v.phase==='clarify-talk'?['await-clarification']:v.phase==='plan-talk'?['await-confirmation']:v.phase==='escort'?['walking','await-rest']:v.phase==='rest-talk'?['await-rest']:v.phase==='account-talk'?['await-account']:v.phase==='returning'?['returning']:v.phase==='reported'?['reported']:['await-report'];
 if(!allowed.includes(work.phase)||work.phase!=='idle'&&work.destination!==v.destination||work.clarified!==v.clarified||work.confirmed!==v.confirmed||work.rested!==v.restConfirmed||work.accounted!==v.accountReceived||work.reported!==v.reported)fail();
 const c=mountainArrivalConversation(v),allChoices=[...new Set(['heat','cold'].flatMap(variant=>Object.keys(talks).flatMap(id=>specFor(variant,id).turns.flatMap(t=>t.choices))))];
 const dialogue=validateNativeDialogue(v,c,{demo,fail,allChoices,task,specForAttempt:a=>specFor(a?.variant,a?.id),attemptAllowed:a=>a.variant===v.variant&&a.revision===revisionFor(talks[a.id])&&a.revision<=v.revision&&(a.revision<v.revision||!c||a.id===c.id&&(a.turn<v.turn||a.turn===v.turn&&!a.correct))});
 if(rank===0&&(dialogue.attempts.length||dialogue.practised.length||dialogue.repetitions))fail();
 const readings=mountainArrivalReadings(v),list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];};
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!readings.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,models])=>[id,list(models,readings.find(r=>r.id===id).models)])),read=list(v.readings,readings.map(r=>r.id)),returns=list(v.returns,Object.keys(ARRIVAL_RETURNS));
 if(!v.reported&&(read.length||Object.keys(readingModels).length||returns.length||v.discovery||v.personal!==null)||read.some(id=>readingModels[id]?.length!==2))fail();
 return {...v,...dialogue,work,readingModels,readings:read,returns};
}
function finish(s,id){
 const advance=(flag,event,p)=>{s[flag]=true;if(!applyMountainArrivalWorkEvent(s.work,{type:event,destination:s.destination}))throw new Error('The actual traveller work must precede this conversation consequence.');phase(s,p);};
 if(id==='welcome')phase(s,'find-guest');
 if(id==='request')advance('requested','start-request','clarify-talk');
 if(id==='clarification')advance('clarified','clarify-request','plan-talk');
 if(id==='plan')advance('confirmed','confirm-plan','escort');
 if(id==='rest')advance('restConfirmed','confirm-rest','account-talk');
 if(id==='account')advance('accountReceived','receive-account','returning');
 if(id==='weather'){s.observed=true;phase(s,'find-guide');}
 if(id==='guide'){s.relayed=true;phase(s,'find-coordinator');}
 if(id==='report')advance('reported','report-arrival','reported');
}
export function applyMountainArrivalEvent(s,e,{demo=false}={}){
 if(!e)return false;
 if(demo&&e.type==='skip')return applyArrivalDemoSkip(s,e);
 if(e.type==='start'&&s.phase==='idle'&&['heat','cold'].includes(e.situation)){s.situation=e.situation;s.variant=e.situation;s.destination=arrivalDestination(e.situation);s.weather=arrivalWeather(e.situation);phase(s,'welcome-talk');return true;}
 const meets={'find-guest':['request-talk','ridgekamaltraveller',true],escort:['rest-talk','ridgekamaltraveller',s.work.phase==='await-rest'],'find-watch':['weather-talk','ridgelatifawatcher',true],'find-guide':['guide-talk','ridgemahirteacher',true],'find-coordinator':['report-talk','ridgezaynacoordinator',true]},meet=meets[s.phase];
 if(e.type==='meet'&&meet&&meet[2]&&e.person===meet[1]){phase(s,meet[0]);return true;}
 if(['escort','returning'].includes(s.phase)&&['traveller-step','traveller-warp','traveller-arrived'].includes(e.type)){
  const changed=applyMountainArrivalWorkEvent(s.work,e);if(changed&&s.phase==='returning'&&s.work.phase==='await-report')phase(s,'find-watch');return changed;
 }
 const c=mountainArrivalConversation(s),result=applyNativeDialogue(s,e,c,{demo,task});if(result.changed){if(result.finished)finish(s,c.id);return true;}
 const reading=mountainArrivalReadings(s).find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.reported&&reading&&reading.models.includes(e.line)){s.readingModels[reading.id]??=[];add(s.readingModels[reading.id],e.line);return true;}
 if(e.type==='reading'&&s.reported&&reading&&s.readingModels[reading.id]?.length===2&&e.selected===reading.answer){add(s.readings,reading.id);return true;}
 if(e.type==='return'&&s.reported&&Object.hasOwn(ARRIVAL_RETURNS,e.id)){add(s.returns,e.id);return true;}
 if(e.type==='rest'){s.rested=true;return true;}
 if(e.type==='discover'&&s.reported){s.discovery=true;return true;}
 if(e.type==='personal'&&s.reported&&['rest','companionship'].includes(e.id)){s.personal=e.id;return true;}
 return false;
}

export const MOUNTAIN_ARRIVAL_DEMO_SKIPS=['welcome','request','clarification','plan','escort','rest','account','returning','weather','guide','report','reading'];
const demoTargets={welcome:'find-guest',request:'clarify-talk',clarification:'plan-talk',plan:'escort',escort:'escort',rest:'account-talk',account:'returning',returning:'find-watch',weather:'find-guide',guide:'find-coordinator',report:'reported',reading:'reported'};
function applyArrivalDemoSkip(s,e){
 if(!MOUNTAIN_ARRIVAL_DEMO_SKIPS.includes(e.id)||e.situation!==undefined&&!['heat','cold'].includes(e.situation)||s.attempts.length||s.practised.length)return false;
 if(s.phase==='idle')applyMountainArrivalEvent(s,{type:'start',situation:e.situation||'heat'},{demo:true});
 const target=ARRIVAL_PHASES.indexOf(demoTargets[e.id]);
 while(ARRIVAL_PHASES.indexOf(s.phase)<target||e.id==='escort'&&s.phase==='escort'&&s.work.phase==='walking'){
  const c=mountainArrivalConversation(s);
  if(c){finish(s,c.id);continue;}
  const person={'find-guest':traveller.person,'find-watch':'ridgelatifawatcher','find-guide':'ridgemahirteacher','find-coordinator':'ridgezaynacoordinator'}[s.phase];
  if(person){applyMountainArrivalEvent(s,{type:'meet',person},{demo:true});continue;}
  if(s.phase==='escort'){
   // Explicit demo consequence, with no claimed walked route or learning evidence.
   s.work.traveller={...routes[s.destination].at(-1)};s.work.leg=3;s.work.phase='await-rest';
   if(e.id==='escort')break;
   applyMountainArrivalEvent(s,{type:'meet',person:traveller.person},{demo:true});continue;
  }
  if(s.phase==='returning'){
   s.work.traveller={...traveller.home};s.work.leg=3;s.work.phase='await-report';phase(s,'find-watch');continue;
  }
  return false;
 }
 if(e.id==='reading'){
  const readings=mountainArrivalReadings(s);s.readings=readings.map(r=>r.id);s.readingModels=Object.fromEntries(readings.map(r=>[r.id,[...r.models]]));
 }
 return true;
}
