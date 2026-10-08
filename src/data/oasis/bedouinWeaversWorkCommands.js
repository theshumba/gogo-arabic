import {BEDOUIN_WEAVERS_SPACES as spaces,BEDOUIN_WEAVERS_STATIONS as stations} from './bedouinWeaversPlaces.js';
import {WEAVERS_ORDERS,weaversAt,weaversSame,weaversTerrainBlocked,bedouinWeaversWorkerEvent,bedouinWeaversWorkerActive} from './bedouinWeaversWork.js';
const opening=(state,demo)=>demo?state.demo?.opening:state.opening;
export const bedouinWeaversWorkAvailable=(state,demo=false)=>Boolean(demo||state.opening?.facts?.campHerdsPassed&&state.opening.facts.campWelcomePassed&&state.oasisJourney?.campaign?.pages?.includes('farmland'));
export function bedouinWeaversReserved(state,s,physical,p,exceptMaker=false,demo=false){
 const o=opening(state,demo);
 return weaversAt({...o?.position,map:o?.map},p)||weaversAt(physical.player,p)||weaversAt(physical.playerTarget,p)||
  spaces[p.map]?.people.some(n=>n.id!==stations.weaver.person&&n.x===p.x&&n.y===p.y)||
  !exceptMaker&&weaversAt(s.maker,p)||physical.entityTargets?.some(q=>q.id!=='weaver'&&weaversAt(q,p));
}
export function canonicalBedouinWeaversWorkCommand(state,e,demo=false,physical={}){
 const story=state.oasisJourney?.campWeavers,s=story?.work,o=opening(state,demo);
 if(!e||!s||!o?.position||!bedouinWeaversWorkAvailable(state,demo))return null;
 const minute=state.time?.totalGameMinutes,clock=Number.isSafeInteger(minute)&&minute>=0,halted=state.time?.isPaused||physical.halted;
 const t=stations.weaver;
 const near=(map,object)=>{
  if(o.map!==map||weaversTerrainBlocked(map,o.position.x,o.position.y)||spaces[map].people.some(p=>p.id!==t.person&&p.x===o.position.x&&p.y===o.position.y)||weaversAt(s.maker,{map,...o.position}))return false;
  const p=o.position,b={x:object.x,y:object.y,w:object.w||1,h:object.h||1};
  return Math.max(b.x-p.x,0,p.x-b.x-b.w+1)+Math.max(b.y-p.y,0,p.y-b.y-b.h+1)<=1;
 };
 if(e.type==='start-production')return !halted&&s.phase==='idle'&&story.agreed===true&&Object.hasOwn(WEAVERS_ORDERS,story.variant)&&near(t.home.map,s.maker)?{type:e.type,design:story.variant}:null;
 if(['worker-step','worker-warp'].includes(e.type)){
  if(halted||!bedouinWeaversWorkerActive(s))return null;
  const p=bedouinWeaversWorkerEvent(s,e);return p&&!bedouinWeaversReserved(state,s,physical,p,true,demo)?{type:e.type,...p}:null;
 }
 if(halted||!clock)return null;
 const physicalActions={
  'take-thread':['fetch-thread',t.thread],'place-thread':['thread-return',t.loom],
  'take-dye':['fetch-dye',t.dye],'place-dye':['dye-return',t.loom],
  'take-cloth':['cloth-ready',t.loom],'hang-cloth':['carry-cloth',t.drying],
  'take-output':['collect-output',t.drying],'display-cloth':['bring-output',t.display],
 };
 if(Object.hasOwn(physicalActions,e.type)){
  const[phase,site]=physicalActions[e.type];if(s.phase!==phase||!weaversSame(s.maker,site))return null;
  return {type:e.type,...(['place-dye','hang-cloth'].includes(e.type)?{minute}:{})};
 }
 if(['weave-step','dry-step'].includes(e.type)){
  const weaving=e.type==='weave-step',phase=weaving?'weave':'drying',anchor=weaving?s.workMinute:s.dryMinute;
  if(s.phase!==phase||!weaversSame(s.maker,weaving?t.loom:t.drying))return null;
  if(minute<anchor)return {type:'work-clock',minute};
  const step=(weaving?s.progress:s.dryProgress)+1;
  return minute>anchor&&(e.step===undefined||e.step===step)?{type:e.type,step,minute}:null;
 }
 if(e.type==='inspect-cloth'){
  const frame=spaces.dyerslane.objects.find(o=>o.id==='weavers-drying-frame');
  return s.phase==='await-inspection'&&s.output==='dry'&&near('dyerslane',frame)?{type:e.type}:null;
 }
 if(e.type==='report-work')return s.phase==='return-report'&&s.output==='displayed'&&s.inspected&&weaversSame(s.maker,t.report)&&near('weaverscourt',stations.coordinator.home)?{type:e.type}:null;
 return null;
}
