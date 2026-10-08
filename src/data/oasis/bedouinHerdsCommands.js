import {BEDOUIN_HERDS_DISTRICT,BEDOUIN_HERDS_WORDS} from './bedouinHerdsCurriculum.js';
import {BEDOUIN_HERDS_SPACES as spaces,BEDOUIN_HERDS_STATIONS as stations,BEDOUIN_HERDS_GROUPS as groups} from './bedouinHerdsPlaces.js';
import {freshBedouinHerds,bedouinHerdsConversation,bedouinHerdsTurn,writtenBedouinHerdsReply,bedouinHerdsReadings,HERDS_RETURNS} from './bedouinHerds.js';
import {bedouinHerdsWorkerEvent,bedouinHerdsWorkerActive,bedouinHerdsEscortNext,bedouinHerdsAnimals,herdFeet,herdTerrainBlocked,herdSamePlace,bedouinHerdsLeadStart,bedouinHerdsWaterStation,HERDS_ESCORT_END,herdMoveIsAuthored} from './bedouinHerdsWork.js';
import {projectBedouinHerdsSpace} from './bedouinHerdsProjection.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {NATIVE_WORDS} from './roadCurriculum.js';
import {wordModality} from '../opening/learning.js';
const at=(p,f)=>p?.map===f.map&&p.x===f.x&&p.y===f.y;
export function bedouinHerdsReserved(o,s,physical,p,except=[]){
 const saved=[{id:'herder',width:1,...s.herder},...bedouinHerdsAnimals(s)].filter(p=>!except.includes(p.id));
 return herdFeet(p).some(f=>
  at({...o.position,map:o.map},f)||at(physical.player,f)||at(physical.playerTarget,f)||
  spaces[f.map]?.people.some(p=>p.id!==stations.herder.person&&p.x===f.x&&p.y===f.y)||
  saved.some(p=>herdFeet(p).some(q=>at(q,f)))||
  (physical.entityTargets||[]).some(p=>!except.includes(p.id)&&herdFeet(p).some(q=>at(q,f)))
 );
}
export function bedouinHerdsCanWrite(o,s,demo=false){
 const t=bedouinHerdsTurn(s);
 return Boolean(t?.familiarWrite&&(demo||t.choices.every(id=>s.practised.includes(id))&&BEDOUIN_HERDS_DISTRICT.words.every(id=>o.words[id]?.modalities?.read?.taughtAt)));
}
export function canonicalBedouinHerdsCommand(state,e,demo=false,physical={}){
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.campHerds??freshBedouinHerds();
 if(!e||!o?.position||!s||!demo&&(!o.facts?.farmlandMasterPassed||!o.facts?.campWelcomePassed||!state.oasisJourney.campaign?.pages.includes('farmland')))return null;
 const minute=state.time?.totalGameMinutes,clock=Number.isSafeInteger(minute)&&minute>=0,halted=state.time?.isPaused||physical.halted;
 const taught=ids=>demo||ids.every(id=>o.words[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(['worker-step','worker-warp'].includes(e.type)){
  if(halted||!bedouinHerdsWorkerActive(s)&&!(s.phase==='escort'&&s.progress===HERDS_ESCORT_END))return null;
  const p=bedouinHerdsWorkerEvent(s,e);if(!p||bedouinHerdsReserved(o,s,physical,p,['herder']))return null;
  return {type:e.type,...p};
 }
 if(e.type==='collect-feed')return !halted&&s.phase==='fetch-feed'&&herdSamePlace(s.herder,stations.herder.source)&&s.stock.feed>0?{type:'collect-feed'}:null;
 if(e.type==='escort-start')return !halted&&s.phase==='feed-return'&&s.collected&&herdSamePlace(s.herder,bedouinHerdsLeadStart(s.variant))?{type:'escort-start'}:null;
 if(e.type==='escort-step'){
  if(halted||e.progress!==s.progress+1)return null;
  const next=bedouinHerdsEscortNext(s);if(!next)return null;
  const current=bedouinHerdsAnimals(s),moving=[{id:'herder',width:1,...next.herder},...next.animals],except=moving.map(p=>p.id);
  if(moving.some(p=>!herdMoveIsAuthored(p.id==='herder'?s.herder:current.find(a=>a.id===p.id),p)||herdFeet(p).some(f=>herdTerrainBlocked(f.map,f.x,f.y))||bedouinHerdsReserved(o,s,physical,p,except)))return null;
  return {type:'escort-step',progress:next.progress};
 }
 if(e.type==='escort-arrived')return !halted&&clock&&s.phase==='escort'&&s.progress===HERDS_ESCORT_END&&herdSamePlace(s.herder,bedouinHerdsWaterStation(s.variant))?{type:'escort-arrived',minute}:null;
 if(e.type==='water-step'){
  if(halted||!clock||s.phase!=='water-work'||!herdSamePlace(s.herder,bedouinHerdsWaterStation(s.variant))||e.step!==undefined&&e.step!==s.waterProgress+1)return null;
  if(minute<s.workMinute)return {type:'work-clock',minute};
  return minute>s.workMinute?{type:'water-step',step:s.waterProgress+1,minute}:null;
 }
 const map=projectBedouinHerdsSpace(o.map,s);if(!map||nativeSpaceBlocked(map,o.position.x,o.position.y)||map.people.some(p=>p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{
  const support=t.on?map.objects.find(p=>p.id===t.on):t;
  if(!support)return false;
  const p=o.position,b={x:support.x,y:support.y,w:support.w||1,h:support.h||1};
  return Math.max(b.x-p.x,0,p.x-b.x-b.w+1)+Math.max(b.y-p.y,0,p.y-b.y-b.h+1)<=1;
 };
 const person=id=>map.people.some(p=>p.id===id&&near(p)),object=fn=>map.objects.some(p=>fn(p)&&near(p));
 if(e.type==='start')return s.phase==='idle'&&o.map==='herdgate'&&person('rafiherdkeeper')&&Object.hasOwn(groups,e.variant)?{type:'start',map:o.map,person:'rafiherdkeeper',variant:e.variant}:null;
 if(e.type==='meet'){
  const expected={'find-scribe':'burhanroutescribe','find-supply':'anisfeedkeeper','find-herder':'sahlaherder','find-report':'suadwaterkeeper'}[s.phase];
  return expected&&e.person===expected&&person(expected)?{type:'meet',map:o.map,person:expected}:null;
 }
 const c=bedouinHerdsConversation(s),t=bedouinHerdsTurn(s);
 if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||o.map!==c.map||!person(c.person)||!taught(BEDOUIN_HERDS_DISTRICT.words))return null;
  const context={map:o.map,person:c.person,id:c.id,turn:s.turn};
  if(e.type==='answer'){
   if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!bedouinHerdsCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;
   const selected=e.mode==='written'?writtenBedouinHerdsReply(s,e.text,{...NATIVE_WORDS,...BEDOUIN_HERDS_WORDS}):e.selected;
   return t.choices.includes(selected)?{type:'answer',...context,selected,mode:e.mode,token:e.token,at:e.at}:null;
  }
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;
  return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 if(e.type==='inspect')return s.phase==='inspect-herd'&&o.map==='waterstop'&&groups[s.variant].members.includes(e.member)&&object(p=>p.id===e.member)?{type:'inspect',map:o.map,member:e.member}:null;
 const r=bedouinHerdsReadings(s).find(r=>r.id===e.id);
 if(['reading-model','reading'].includes(e.type)){
  const site=r?.id==='shapes'?p=>p.id==='herds-keeper-confirm':r?.id==='comparison'?p=>p.id==='herds-request-record':r?.id==='position'?p=>p.herdMember&&p.group!==s.variant:p=>p.herdMember&&p.group===s.variant;
  if(!s.reported||!r||o.map!==r.map||!taught(r.words)||!object(site))return null;
  if(e.type==='reading-model')return r.models.includes(e.line)?{type:e.type,map:o.map,id:r.id,line:e.line}:null;
  return r.models.includes(e.selected)?{type:e.type,map:o.map,id:r.id,selected:e.selected}:null;
 }
 if(e.type==='return')return s.reported&&Object.hasOwn(HERDS_RETURNS,e.id)&&person(HERDS_RETURNS[e.id])?{type:'return',map:o.map,id:e.id}:null;
 if(e.type==='rest')return o.map==='resttent'&&object(p=>p.activity==='camp-herds-rest')?{type:'rest',map:o.map}:null;
 if(e.type==='discover')return s.reported&&o.map==='keeperstent'&&object(p=>p.id==='herds-keeper-discovery')?{type:'discover',map:o.map}:null;
 if(e.type==='personal')return ['follow','shade'].includes(e.id)&&o.map==='resttent'&&person('madihahost')&&taught(['atbau','raai','zill'])?{type:'personal',map:o.map,id:e.id}:null;
 if(e.type==='skip')return demo&&clock&&['gate','scribe','supply','herder','work','report','reading'].includes(e.id)?{type:'skip',id:e.id,variant:s.variant||(Object.hasOwn(groups,e.variant)?e.variant:'tree'),minute}:null;
 return null;
}
