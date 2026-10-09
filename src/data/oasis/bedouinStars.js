import {freshNativeDialogue,clearNativeDialogue,applyNativeDialogue,validateNativeDialogue,uniqueNativeId as add} from './boundedNativeDialogue.js';
import {freshBedouinStarsWork,validateBedouinStarsWork,applyBedouinStarsWorkEvent,starsCurrentStop,starsSame} from './bedouinStarsWork.js';
import {BEDOUIN_STARS_ROUTES as routes,BEDOUIN_STARS_GUIDE as guide} from './bedouinStarsPlaces.js';
import {BEDOUIN_STARS_LINES} from './bedouinStarsLines.js';
export {BEDOUIN_STARS_LINES};
const turn=(prompt,answer,other,extra={})=>({prompt,answer,choices:[answer,other],...extra});
const models={hill:{see:'stSeeHill',where:'stWhereHill',correct:'stHillNorth',wrong:'stHillSouth',to:'stToHill'},slope:{see:'stSeeSlope',where:'stWhereSlope',correct:'stSlopeEast',wrong:'stSlopeWest',to:'stToSlope'},valley:{see:'stSeeValley',where:'stWhereValley',correct:'stValleyEast',wrong:'stValleyWest',to:'stToValley'}};
const phase=(s,p)=>{s.phase=p;s.turn=0;clearNativeDialogue(s);};
export const freshBedouinStars=()=>({version:1,phase:'idle',variant:null,route:null,revision:0,...freshNativeDialogue(),agreed:false,briefed:false,stopReplies:[],compared:false,corrected:false,relayed:false,reported:false,readingModels:{},readings:[],returns:[],rested:false,discovery:false,personal:null,work:freshBedouinStarsWork()});
export function bedouinStarsConversation(s){
 const route=routes[s.route];if(!route)return null;
 const first=route[0],last=route[2],other=first==='hill'?'valley':'hill',firstLine=first==='hill'?'stHillFirst':'stValleyFirst',otherLine=other==='hill'?'stHillFirst':'stValleyFirst',stop=starsCurrentStop(s.work),m=models[stop],lastModel=models[last];
 const spec=(id,map,person,turns,brief)=>({id,map,person,turns,brief});
 if(s.phase==='plan-talk')return spec('plan','watchground','nafisasurveyor',[
  turn('stWhichFirst',firstLine,otherLine),turn('stWhoGuides','stGuideHelps','stTravellerGuides'),turn('stWhereGo',models[first].to,models[other].to),
 ],'Agree which end of the three-place ridge route to begin with. Mahdi will come from his tent.');
 if(s.phase==='brief-talk')return spec('brief','watchground',guide.person,[
  turn('stWhereGo',models[first].to,models[other].to),turn(firstLine,'stRepeatMale','stUnderstood',{repeat:firstLine}),turn('stWhichFirst',firstLine,otherLine,{familiarWrite:true}),
 ],'The guide has physically arrived. Confirm the first place and request repetition before leaving.');
 if(s.phase==='stop-talk'&&m){const next=route[s.work.index+1],nextLine=next?models[next].to:'stComparePositions',wrongNext=next?models[next==='valley'?'hill':'valley'].to:'stContinueRoute';return spec('stop-'+stop,'ridgeroute',guide.person,[
  turn('stWhatSee',m.see,models[stop==='hill'?'valley':'hill'].see),turn(m.where,m.correct,m.wrong),turn('stWhereNext',nextLine,wrongNext),
 ],'Look from this actual stopping bay, describe its landmark and direction, then agree the next step.');}
 if(s.phase==='compare-talk')return spec('comparison','observationshelter','lamisobserver',[
  turn('stWhichObservation','stObservationView','stObservationSky'),turn(lastModel.where,lastModel.correct,lastModel.wrong),turn('stWhatSee',lastModel.see,models[other===last?first:other].see,{familiarWrite:true}),
 ],'Compare the actual final landmark with its saved observation. This account concerns the ridge view.');
 if(s.phase==='correct-talk')return spec('correction','charttent','sihamchartkeeper',[
  turn(lastModel.wrong,'stRepeatFemale','stUnderstood',{repeat:lastModel.wrong}),turn(lastModel.where,lastModel.correct,lastModel.wrong),turn('stRouteIncorrect','stRouteCorrect','stRouteIncorrect'),turn(lastModel.where,lastModel.correct,lastModel.wrong,{familiarWrite:true}),
 ],'The chart reverses the final landmark’s direction. Ask Siham to repeat, then correct that direction.');
 if(s.phase==='relay-talk')return spec('relay','travellerstop','nawfaltraveller',[
  turn('stWhichFirst',firstLine,otherLine),turn('stWhereNext','stToSlope',models[first].to),turn('stWhereNext',models[last].to,models[first].to),turn('stAllPositions','stRepeatMale','stUnderstood',{repeat:'stAllPositions'}),turn('stWhichFirst',firstLine,otherLine,{familiarWrite:true}),
 ],'Nawfal is a new listener. Tell him the actual first, middle and final places, then clarify his follow-up.');
 if(s.phase==='report-talk')return spec('report','watchground','nafisasurveyor',[
  turn('stWhichFirst',firstLine,otherLine,{familiarWrite:true}),turn('stWhatCompleted','stAllPositions','stOnePosition'),turn('stWhatCompleted','stRelayDone','stRelayNotDone'),turn('stWhichObservation','stObservationView','stObservationSky'),
 ],'Mahdi has separately returned. Report the three observations and completed relay to Nafisa.');
 return null;
}
export const bedouinStarsTurn=s=>bedouinStarsConversation(s)?.turns[s.turn]||null;
export const STARS_RETURNS={surveyor:'nafisasurveyor',guide:'mahdiguide',chartkeeper:'sihamchartkeeper',traveller:'nawfaltraveller',observer:'lamisobserver',host:'khalidaresthost'};
export function bedouinStarsReadings(s){
 const last=routes[s.route]?.[2]||'valley',m=models[last],other=models[last==='hill'?'valley':'hill'];
 return [
  {id:'landmark',map:'ridgeroute',object:'stars-ridge-observation-card',models:[m.see,other.see],answer:m.see,words:['manzhar','rasd','tall','wadi'],hint:'Recall the landmark at the last actual stopping bay, shown on this supported observation card.'},
  {id:'direction',map:'observationshelter',object:'stars-observed-position-card',models:[m.correct,m.wrong],answer:m.correct,words:['mawqi','shamal','janub','sharq','gharb'],hint:'The final saved landmark lies in the direction you observed from its stopping bay.'},
  {id:'horizon',map:'watchground',object:'stars-supported-horizon',models:['stHorizonView','stPeakView'],answer:'stHorizonView',words:['ufuq','qimma','manzhar'],hint:'Choose the complete line that names the distant horizon in the supported fictional picture.'},
  {id:'route',map:'charttent',object:'stars-corrected-route-card',models:['stRouteCorrect','stRouteIncorrect'],answer:'stRouteCorrect',words:['masar','jiha'],hint:'The route card now reflects your checked landmarks and corrected direction.'},
 ];
}
const STAR_PHASES=['idle','plan-talk','ready-guide','meeting','brief-talk','walking','stop-talk','observed','compare-talk','find-chart','correct-talk','find-traveller','relay-talk','returning','report-talk','reported'];
const phaseRevision=(phase,index)=>({idle:0,'plan-talk':1,'ready-guide':1,meeting:1,'brief-talk':2,walking:2+index,'stop-talk':3+index,observed:5,'compare-talk':6,'find-chart':6,'correct-talk':7,'find-traveller':7,'relay-talk':8,returning:8,'report-talk':9,reported:9})[phase];
const attemptSpec=(route,id)=>{const stop=id?.startsWith('stop-')?id.slice(5):null,index=stop?routes[route]?.indexOf(stop):0,phase=stop?'stop-talk':({plan:'plan-talk',brief:'brief-talk',comparison:'compare-talk',correction:'correct-talk',relay:'relay-talk',report:'report-talk'})[id];return phase&&index>=0?bedouinStarsConversation({route,phase,work:{index,route}}):null;};
const attemptRevision=(route,id)=>id?.startsWith('stop-')?3+routes[route].indexOf(id.slice(5)):({plan:1,brief:2,comparison:6,correction:7,relay:8,report:9})[id];
export function validateBedouinStars(v,{demo=false}={}){
 if(v===undefined)return freshBedouinStars();
 const fail=()=>{throw new Error('This ridge account is invalid. Your current game has not changed.');};
 if(!v||typeof v!=='object'||Array.isArray(v)||Object.keys(v).sort().join(',')!==Object.keys(freshBedouinStars()).sort().join(',')||v.version!==1||!STAR_PHASES.includes(v.phase)||!Number.isSafeInteger(v.revision)||['agreed','briefed','compared','corrected','relayed','reported','rested','discovery'].some(k=>typeof v[k]!=='boolean')||![null,'horizon','peak'].includes(v.personal))fail();
 const work=validateBedouinStarsWork(v.work),rank=STAR_PHASES.indexOf(v.phase);
 if(v.phase==='idle'?v.route!==null||v.variant!==null:!Object.hasOwn(routes,v.route)||v.variant!==v.route)fail();
 if(v.revision!==phaseRevision(v.phase,work.index))fail();
 for(const[key,first]of [['agreed','ready-guide'],['briefed','walking'],['compared','find-chart'],['corrected','find-traveller'],['relayed','returning'],['reported','reported']])if(v[key]!==(rank>=STAR_PHASES.indexOf(first)))fail();
 const allowedWork={idle:['idle'],'plan-talk':['idle'],'ready-guide':['idle'],meeting:['meeting','await-plan'],'brief-talk':['await-plan'],walking:['walking','await-observation'],'stop-talk':['await-observation'],observed:['await-comparison'],'compare-talk':['await-comparison'],'find-chart':['await-correction'],'correct-talk':['await-correction'],'find-traveller':['await-relay'],'relay-talk':['await-relay'],returning:['returning','await-report'],'report-talk':['await-report'],reported:['reported']}[v.phase];
 if(!allowedWork.includes(work.phase)||work.phase!=='idle'&&work.route!==v.route||['compared','corrected','relayed','reported'].some(k=>work[k]!==v[k]))fail();
 if(!Array.isArray(v.stopReplies)||v.stopReplies.length!==work.observations.length||v.stopReplies.some((id,i)=>id!==work.observations[i]))fail();
 const allChoices=[...new Set(Object.keys(routes).flatMap(route=>['plan','brief','stop-hill','stop-slope','stop-valley','comparison','correction','relay','report'].flatMap(id=>attemptSpec(route,id)?.turns.flatMap(t=>t.choices)||[])))],c=bedouinStarsConversation(v);
 const dialogue=validateNativeDialogue(v,c,{demo,fail,allChoices,task:'ridge-landmark-route-description-and-relay',specForAttempt:a=>attemptSpec(a?.variant,a?.id),attemptAllowed:a=>{
  if(a.variant!==v.route||a.revision!==attemptRevision(v.route,a.id)||a.revision>v.revision)return false;
  return a.revision<v.revision||!c||a.id===c.id&&(a.turn<v.turn||a.turn===v.turn&&!a.correct);
 }});
 if(v.phase==='idle'&&(dialogue.attempts.length||dialogue.practised.length||dialogue.repetitions))fail();
 const readings=bedouinStarsReadings(v),list=(a,allowed)=>{if(!Array.isArray(a)||new Set(a).size!==a.length||a.some(id=>!allowed.includes(id)))fail();return [...a];},read=list(v.readings,readings.map(r=>r.id)),returns=list(v.returns,Object.keys(STARS_RETURNS));
 if(!v.readingModels||typeof v.readingModels!=='object'||Array.isArray(v.readingModels)||Object.keys(v.readingModels).some(id=>!readings.some(r=>r.id===id)))fail();
 const readingModels=Object.fromEntries(Object.entries(v.readingModels).map(([id,models])=>[id,list(models,readings.find(r=>r.id===id).models)]));
 if(!v.reported&&(read.length||Object.keys(readingModels).length||returns.length||v.discovery||v.personal!==null)||read.some(id=>readingModels[id]?.length!==2))fail();
 return {...v,...dialogue,work,stopReplies:[...v.stopReplies],readingModels,readings:read,returns};
}
export function applyBedouinStarsEvent(s,e,{demo=false}={}){
 if(!e)return false;
 if(e.type==='start'&&s.phase==='idle'&&Object.hasOwn(routes,e.route)){s.route=e.route;s.variant=e.route;s.revision=1;phase(s,'plan-talk');return true;}
 const meet={meeting:['brief-talk',guide.person,s.work.phase==='await-plan'],walking:['stop-talk',guide.person,s.work.phase==='await-observation'],observed:['compare-talk','lamisobserver',true],'find-chart':['correct-talk','sihamchartkeeper',true],'find-traveller':['relay-talk','nawfaltraveller',true],returning:['report-talk','nafisasurveyor',s.work.phase==='await-report'&&starsSame(s.work.guide,guide.report)]}[s.phase];
 if(e.type==='meet'&&meet&&meet[2]&&e.person===meet[1]){s.revision++;phase(s,meet[0]);return true;}
 const c=bedouinStarsConversation(s),result=applyNativeDialogue(s,e,c,{demo,task:'ridge-landmark-route-description-and-relay'});
 if(result.changed){
  if(result.finished){
   if(c.id==='plan'){s.agreed=true;phase(s,'ready-guide');}
   else if(c.id==='brief'){s.briefed=true;applyBedouinStarsWorkEvent(s.work,{type:'leave-watch'});phase(s,'walking');}
   else if(c.id.startsWith('stop-')){const stop=starsCurrentStop(s.work);add(s.stopReplies,stop);applyBedouinStarsWorkEvent(s.work,{type:'observe-landmark',stop});phase(s,s.work.index===3?'observed':'walking');}
   else if(c.id==='comparison'){s.compared=true;applyBedouinStarsWorkEvent(s.work,{type:'compare-observations'});phase(s,'find-chart');}
   else if(c.id==='correction'){s.corrected=true;applyBedouinStarsWorkEvent(s.work,{type:'correct-route'});phase(s,'find-traveller');}
   else if(c.id==='relay'){s.relayed=true;applyBedouinStarsWorkEvent(s.work,{type:'relay-route'});phase(s,'returning');}
   else if(c.id==='report'){s.reported=true;applyBedouinStarsWorkEvent(s.work,{type:'report-route'});phase(s,'reported');}
  }
  return true;
 }
 if(e.type==='start-guide'&&s.phase==='ready-guide'&&s.agreed&&e.route===s.route){if(!applyBedouinStarsWorkEvent(s.work,e))return false;phase(s,'meeting');return true;}
 if(['meeting','walking','returning'].includes(s.phase)&&['guide-step','guide-warp','guide-arrived'].includes(e.type))return applyBedouinStarsWorkEvent(s.work,e);
 const reading=bedouinStarsReadings(s).find(r=>r.id===e.id);
 if(e.type==='reading-model'&&s.reported&&reading&&reading.models.includes(e.line)){s.readingModels[reading.id]??=[];add(s.readingModels[reading.id],e.line);return true;}
 if(e.type==='reading'&&s.reported&&reading&&s.readingModels[reading.id]?.length===2&&e.selected===reading.answer){add(s.readings,reading.id);return true;}
 if(e.type==='return'&&s.reported&&Object.hasOwn(STARS_RETURNS,e.id)){add(s.returns,e.id);return true;}
 if(e.type==='rest'){s.rested=true;return true;}
 if(e.type==='discover'&&s.reported){s.discovery=true;return true;}
 if(e.type==='personal'&&s.reported&&['horizon','peak'].includes(e.id)){s.personal=e.id;return true;}
 return false;
}
