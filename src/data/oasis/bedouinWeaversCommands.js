import {NATIVE_WORDS} from './roadCurriculum.js';
import {wordModality} from '../opening/learning.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
import {BEDOUIN_WEAVERS_WORDS,BEDOUIN_WEAVERS_DISTRICT} from './bedouinWeaversCurriculum.js';
import {freshBedouinWeavers,bedouinWeaversConversation,bedouinWeaversTurn,writtenBedouinWeaversReply,bedouinWeaversReadings,WEAVERS_RETURNS} from './bedouinWeavers.js';
import {projectBedouinWeaversSpace} from './bedouinWeaversProjection.js';
import {WEAVERS_ORDERS,weaversSame} from './bedouinWeaversWork.js';
import {BEDOUIN_WEAVERS_STATIONS as stations} from './bedouinWeaversPlaces.js';
import {canonicalBedouinWeaversWorkCommand,bedouinWeaversWorkAvailable} from './bedouinWeaversWorkCommands.js';
export function bedouinWeaversCanWrite(o,s,demo=false){
 const t=bedouinWeaversTurn(s);
 return Boolean(t?.familiarWrite&&(demo||o.profile!=='beginner'&&t.choices.every(id=>s.practised.includes(id))&&BEDOUIN_WEAVERS_DISTRICT.words.every(id=>o.words?.[id]?.modalities?.read?.taughtAt)));
}
export function canonicalBedouinWeaversCommand(state,e,demo=false,physical={}){
 const o=demo?state.demo?.opening:state.opening,s=state.oasisJourney?.campWeavers??freshBedouinWeavers();
 if(!e||!o?.position||!bedouinWeaversWorkAvailable(state,demo))return null;
 const minute=state.time?.totalGameMinutes,clock=Number.isSafeInteger(minute)&&minute>=0;
 if(e.type==='skip')return demo&&clock&&!s.practised.length&&!s.attempts.length&&['order','pattern','thread','dyer','weaver','work','report','reading'].includes(e.id)?{type:'skip',id:e.id,variant:s.variant||(Object.hasOwn(WEAVERS_ORDERS,e.variant)?e.variant:'stripes'),minute}:null;
 const physicalTypes=['worker-step','worker-warp','take-thread','place-thread','take-dye','place-dye','weave-step','take-cloth','hang-cloth','dry-step','inspect-cloth','take-output','display-cloth'];
 if(e.type==='start-production')return s.phase==='work-ready'?canonicalBedouinWeaversWorkCommand(state,e,demo,physical):null;
 if(physicalTypes.includes(e.type))return ['working','reported'].includes(s.phase)?canonicalBedouinWeaversWorkCommand(state,e,demo,physical):null;
 // Reporting belongs to the final exchange, not a second physical button that skips it.
 if(e.type==='report-work')return null;
 const map=projectBedouinWeaversSpace(o.map,s.work);
 if(!map||nativeSpaceBlocked(map,o.position.x,o.position.y)||map.people.some(p=>p.x===o.position.x&&p.y===o.position.y))return null;
 const near=t=>{
  const b=t.on?map.objects.find(p=>p.id===t.on):t;if(!b)return false;const p=o.position;
  return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;
 };
 const person=id=>map.people.some(p=>p.id===id&&near(p)),object=id=>map.objects.some(p=>p.id===id&&near(p));
 const taught=ids=>demo||ids.every(id=>o.words?.[id]?.taughtAt&&o.words[id].modalities?.[wordModality(o,id)]?.taughtAt);
 if(e.type==='start')return s.phase==='idle'&&person('munimcoordinator')&&Object.hasOwn(WEAVERS_ORDERS,e.variant)?{type:'start',variant:e.variant,map:o.map,person:'munimcoordinator'}:null;
 if(e.type==='change-order')return s.phase!=='idle'&&s.work.phase==='idle'&&person('munimcoordinator')&&e.revision===s.revision&&s.revision<Number.MAX_SAFE_INTEGER&&Object.hasOwn(WEAVERS_ORDERS,e.variant)&&e.variant!==s.variant?{type:'change-order',variant:e.variant,revision:s.revision}:null;
 if(e.type==='meet'){
  const expected={'find-pattern':'rabiapatternkeeper','find-thread':'jalalthreadkeeper','find-dyer':'sundusdyer','find-weaver':'haniyaweaver',working:'munimcoordinator'}[s.phase];
  if(s.phase==='working'&&(s.work.phase!=='return-report'||!weaversSame(s.work.maker,stations.weaver.report)))return null;
  return expected&&e.person===expected&&person(expected)?{type:'meet',person:expected,map:o.map}:null;
 }
 const c=bedouinWeaversConversation(s),t=bedouinWeaversTurn(s);
 if(['hear','help','model','replay','answer'].includes(e.type)){
  if(!c||!t||e.id!==c.id||e.turn!==s.turn||e.revision!==s.revision||o.map!==c.map||!person(c.person)||!taught(BEDOUIN_WEAVERS_DISTRICT.words)||c.id==='report'&&(s.work.phase!=='return-report'||!weaversSame(s.work.maker,stations.weaver.report)))return null;
  const context={map:o.map,person:c.person,id:c.id,turn:s.turn,revision:s.revision};
  if(e.type==='answer'){
   if(!['selected','written'].includes(e.mode)||e.mode==='written'&&(!bedouinWeaversCanWrite(o,s,demo)||typeof e.text!=='string'||e.text.length>600))return null;
   const selected=e.mode==='written'?writtenBedouinWeaversReply(s,e.text,{...NATIVE_WORDS,...BEDOUIN_WEAVERS_WORDS}):e.selected;
   return t.choices.includes(selected)?{type:'answer',...context,selected,mode:e.mode,token:e.token,at:e.at}:null;
  }
  if(e.type==='model'&&!t.choices.includes(e.line)||e.type==='replay'&&e.line!==t.repeat)return null;
  return {type:e.type,...context,...(['model','replay'].includes(e.type)?{line:e.line}:{})};
 }
 const r=bedouinWeaversReadings(s).find(r=>r.id===e.id);
 if(['reading-model','reading'].includes(e.type)){
  if(!s.reported||!r||o.map!==r.map||!taught(r.words)||!object(r.object))return null;
  return e.type==='reading-model'?r.models.includes(e.line)?{type:e.type,id:r.id,line:e.line,map:o.map}:null:r.models.includes(e.selected)?{type:e.type,id:r.id,selected:e.selected,map:o.map}:null;
 }
 if(e.type==='return')return s.reported&&Object.hasOwn(WEAVERS_RETURNS,e.id)&&person(WEAVERS_RETURNS[e.id])?{type:'return',id:e.id,map:o.map}:null;
 if(e.type==='rest')return map.objects.some(p=>p.activity==='camp-weavers-rest'&&near(p))?{type:'rest',map:o.map}:null;
 if(e.type==='discover')return s.reported&&o.map==='weavertent'&&object('weavers-memory-record')?{type:'discover',map:o.map}:null;
 if(e.type==='personal')return ['smooth','rough'].includes(e.id)&&person('humaydhost')&&taught(['naaim','khashin','qumash'])?{type:'personal',id:e.id,map:o.map}:null;
 return null;
}
