import {BEDOUIN_WELCOME_DISTRICT,BEDOUIN_WELCOME_WORDS} from './bedouinWelcomeCurriculum.js';
import {BEDOUIN_WELCOME_STATIONS as stations} from './bedouinWelcomePlaces.js';
import {BEDOUIN_WELCOME_READING,bedouinWelcomeConversation,bedouinWelcomeTurn,writtenBedouinWelcomeReply} from './bedouinWelcome.js';
import {bedouinWelcomeWorkerAt,bedouinWelcomeWorkerEvent} from './bedouinWelcomeWork.js';
import {projectBedouinWelcomeSpace} from './bedouinWelcomeProjection.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {NATIVE_WORDS} from './roadCurriculum.js';
import {wordModality} from '../opening/learning.js';

export const BEDOUIN_WELCOME_TALK_WORDS=BEDOUIN_WELCOME_DISTRICT.words;
export const bedouinWelcomeWorkerActive=(s,id)=>id==='maker'?s.phase==='maker-walking'||s.reported:s.shadeSecured&&!s.guestSeated&&s.invited.includes(id);
const at=(p,map,x,y)=>p?.map===map&&p.x===x&&p.y===y;
// Extra live reservations can only restrict a command. Saved occupancy remains authoritative.
export function bedouinWelcomeReserved(o,s,physical,map,x,y,except=null){
 if(at({...o.position,map:o.map},map,x,y))return true;
 if(at(physical.player,map,x,y)||at(physical.playerTarget,map,x,y))return true;
 if(Object.entries(s.workers).some(([role,p])=>role!==except&&at(p,map,x,y)))return true;
 return (physical.workerTargets||[]).some(p=>p.role!==except&&at(p,map,x,y));
}
export function bedouinWelcomeCanWrite(o,s,demo=false){
 const turn=bedouinWelcomeTurn(s);
 return Boolean(turn?.familiarWrite&&(demo||turn.choices.every(id=>s.practised.includes(id))&&BEDOUIN_WELCOME_TALK_WORDS.every(id=>o.words[id]?.modalities?.read?.taughtAt)));
}

export function canonicalBedouinWelcomeCommand(state,event,demo=false,physical={}){
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.campWelcome;
 if(!event||!o?.position||!s||!demo&&(!o.facts?.farmlandMasterPassed||!state.oasisJourney.campaign?.pages.includes('farmland')))return null;
 const minute=state.time?.totalGameMinutes,clock=Number.isSafeInteger(minute)&&minute>=0;
 const halted=state.time?.isPaused||physical.halted;
 const taught=ids=>demo||ids.every(id=>o.words[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(['worker-step','worker-warp'].includes(event.type)){
  if(halted||!Object.hasOwn(stations,event.role)||!bedouinWelcomeWorkerActive(s,event.role)||!bedouinWelcomeWorkerEvent(s,event))return null;
  if(bedouinWelcomeReserved(o,s,physical,event.map,event.x,event.y,event.role))return null;
  return {type:event.type,role:event.role,map:event.map,x:event.x,y:event.y,dir:event.dir};
 }
 if(event.type==='maker-arrived')return !halted&&clock&&s.phase==='maker-walking'&&bedouinWelcomeWorkerAt(s,'maker')?{type:'maker-arrived',minute}:null;
 if(event.type==='secure-shade'){
  if(halted||!clock||s.phase!=='shade-work'||event.role!=='maker'||!bedouinWelcomeWorkerAt(s,'maker')||event.step!==undefined&&event.step!==s.shadeProgress+1)return null;
  if(minute<s.workMinute)return {type:'work-clock',minute};
  return minute>s.workMinute?{type:'secure-shade',role:'maker',map:'meetingshelter',step:s.shadeProgress+1,minute}:null;
 }
 if(event.type==='seat')return !halted&&s.phase==='guest-walking'&&event.guest===s.variant&&bedouinWelcomeWorkerAt(s,s.variant,'seat')?{type:'seat',guest:s.variant,map:'meetingshelter'}:null;
 const map=projectBedouinWelcomeSpace(o.map,s);
 if(!map||nativeSpaceBlocked(map,o.position.x,o.position.y)||map.people.some(p=>p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{
  const support=t.on?map.objects.find(p=>p.id===t.on):t;
  const b=t.bounds||{x:support.x,y:support.y,width:support.w||1,height:support.h||1},p=o.position;
  return Math.max(b.x-p.x,0,p.x-b.x-b.width+1)+Math.max(b.y-p.y,0,p.y-b.y-b.height+1)<=1;
 };
 const person=id=>map.people.some(p=>p.id===id&&near(p));
 const object=predicate=>map.objects.some(t=>predicate(t)&&near(t));
 if(event.type==='start')return s.phase==='idle'&&o.map==='hosttent'&&person('sahmhost')&&['rania','munira'].includes(event.variant)?{type:'start',map:o.map,person:'sahmhost',variant:event.variant}:null;
 if(event.type==='meet'){
  const expected={'find-guest':stations[s.variant]?.person,'find-helper':'nahlacustodian','find-maker':'qudamamaker'}[s.phase];
  return expected&&event.person===expected&&person(expected)?{type:'meet',map:o.map,person:expected}:null;
 }
 const c=bedouinWelcomeConversation(s),t=bedouinWelcomeTurn(s);
 if(['hear','help','model','replay','answer'].includes(event.type)){
  if(!c||!t||event.id!==c.id||event.turn!==s.turn||o.map!==c.map||!person(c.person)||!taught(BEDOUIN_WELCOME_TALK_WORDS))return null;
  const context={map:o.map,person:c.person,id:c.id,turn:s.turn};
  if(event.type==='answer'){
   if(!['selected','written'].includes(event.mode)||event.mode==='written'&&(!bedouinWelcomeCanWrite(o,s,demo)||typeof event.text!=='string'||event.text.length>600))return null;
   const selected=event.mode==='written'?writtenBedouinWelcomeReply(s,event.text,{...NATIVE_WORDS,...BEDOUIN_WELCOME_WORDS}):event.selected;
   if(!t.choices.includes(selected))return null;
   return {type:'answer',...context,selected,mode:event.mode,token:event.token,at:event.at};
  }
  if(event.type==='model'&&!t.choices.includes(event.line)||event.type==='replay'&&event.line!==t.repeat)return null;
  return {type:event.type,...context,...(['model','replay'].includes(event.type)?{line:event.line}:{})};
 }
 if(event.type==='report')return s.phase==='seated'&&o.map==='meetingshelter'&&person('firyalscribe')?{type:'report',map:o.map,person:'firyalscribe'}:null;
 const r=BEDOUIN_WELCOME_READING.find(r=>r.id===event.id);
 if(['reading-model','reading'].includes(event.type)){
  if(!s.reported||!r||o.map!==r.map||!taught(r.words)||!object(t=>t.reading===r.id||r.id==='introduction'&&t.id==='camp-guest-introduction-card'))return null;
  if(event.type==='reading-model')return r.models.includes(event.line)?{type:event.type,map:o.map,id:r.id,line:event.line}:null;
  return r.models.includes(event.selected)?{type:event.type,map:o.map,id:r.id,selected:event.selected}:null;
 }
 if(event.type==='return'){
  const target={host:'sahmhost',guest:stations[s.variant]?.person,custodian:'nahlacustodian',maker:'qudamamaker',scribe:'firyalscribe'}[event.id];
  return s.reported&&target&&person(target)?{type:'return',map:o.map,id:event.id}:null;
 }
 if(event.type==='personal')return ['visitor','traveller','tired','ready'].includes(event.id)&&object(t=>t.activity==='camp-welcome-personal')&&taught(['zaair','musafir','mutab','mustaid'])?{type:'personal',map:o.map,id:event.id}:null;
 if(event.type==='rest')return o.map==='welcomecircle'&&object(t=>t.activity==='camp-welcome-rest')?{type:'rest',map:o.map}:null;
 if(event.type==='discover')return s.reported&&o.map==='meetingshelter'&&object(t=>t.activity==='camp-welcome-discovery')?{type:'discover',map:o.map}:null;
 if(event.type==='skip')return demo&&clock&&['host','guest','custodian','maker','work','report','reading'].includes(event.id)?{type:'skip',map:o.map,id:event.id,variant:s.variant||(['rania','munira'].includes(event.variant)?event.variant:'rania'),minute}:null;
 return null;
}
