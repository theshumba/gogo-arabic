import {freshCoastalBoatyard,applyCoastalBoatyardEvent,validateCoastalBoatyard,coastalBoatyardDemoAdvance,COASTAL_BOATYARD_PHASES,coastalBoatyardConversation} from './coastalBoatyard.js';
import {COASTAL_BOATYARD_VARIANTS,COASTAL_BOATYARD_WORK_STEPS} from './coastalBoatyardWork.js';
import {COASTAL_BOATYARD_WORK_TARGETS,COASTAL_BOATYARD_SPACES} from './coastalBoatyardPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
export const COASTAL_BOATYARD_DEMO_MOMENTS={...Object.fromEntries(COASTAL_BOATYARD_PHASES.filter(p=>p!=='idle').map(phase=>[phase,{title:phase.replaceAll('-',' '),phase}])),
 'kit-held':{title:'The finite hull kit is held',phase:'hull-work',tasks:1},'plank-fitted':{title:'The plank is fitted and both pegs remain',phase:'hull-work',tasks:2},'plank-pegged':{title:'Both wooden pegs are installed',phase:'hull-work',tasks:3},'patch-cut':{title:'The actual patch is cut and leftover material retained',phase:'sail-work',tasks:5},remembered:{title:'Four supported work accounts remembered',phase:'reported',readings:true}};
export function coastalBoatyardDemoMoment(id,variant='two-piece'){
 const moment=COASTAL_BOATYARD_DEMO_MOMENTS[id];if(!moment||!COASTAL_BOATYARD_VARIANTS.includes(variant))return null;
 const s=freshCoastalBoatyard();applyCoastalBoatyardEvent(s,{type:'start',variant},{demo:true});
 while(s.phase!==moment.phase||moment.tasks!==undefined&&s.work.tasks.length!==moment.tasks)if(!coastalBoatyardDemoAdvance(s))throw Error('Unreachable authored Boatyard chapter');
 s.demoSkips=['welcome'];if(moment.readings)applyCoastalBoatyardEvent(s,{type:'skip',id:'readings',variant},{demo:true});
 return validateCoastalBoatyard(s,{demo:true});
}
export function coastalBoatyardSourceApproach(target){
 const space=COASTAL_BOATYARD_SPACES[target.map];if(!space)return null;
 const b=target.person?space.people.find(p=>p.id===target.person):space.objects.find(o=>o.id===target.object);if(!b)return null;
 const support=b.on?space.objects.find(o=>o.id===b.on):b;
 for(let y=support.y-1;y<=support.y+(support.h||1);y++)for(let x=support.x-1;x<=support.x+(support.w||1);x++){
  const distance=Math.max(support.x-x,0,x-support.x-(support.w||1)+1)+Math.max(support.y-y,0,y-support.y-(support.h||1)+1);
  if(distance===1&&!nativeSpaceBlocked(space,x,y)&&!space.people.some(p=>p.x===x&&p.y===y))return {map:target.map,position:{x,y,dir:y>support.y?'up':y<support.y?'down':x<support.x?'right':'left'}};
 }
 return null;
}
export function coastalBoatyardDemoPose(id,variant){
 const s=coastalBoatyardDemoMoment(id,variant);if(!s)return null;const c=coastalBoatyardConversation(s);if(c)return coastalBoatyardSourceApproach(c,s.work);
 const targets={
 'find-carpenter':{map:'coastalBoatyardTimber',person:'coastalBoatyardBilal'},'find-inspector':{map:'coastalBoatyardSlip',person:'coastalBoatyardRuqayya'},'find-sailmaker':{map:'coastalBoatyardLoft',person:'coastalBoatyardDana'},'find-clerk':{map:'coastalBoatyardRecords',person:'coastalBoatyardYasir'},'find-final-inspector':{map:'coastalBoatyardSlip',person:'coastalBoatyardRuqayya'},'find-mentor':{map:'coastalBoatyardLaunch',person:'coastalBoatyardMarwan'},'find-coordinator':{map:'coastalBoatyardGate',person:'coastalBoatyardSawsan'},
 'check-original':{map:'coastalBoatyardTimber',object:'coastalBoatyard-original-card'},'inspect-hull':{map:'coastalBoatyardSlip',object:'coastalBoatyard-hull-check-card'},'measure-sail':{map:'coastalBoatyardLoft',object:'coastalBoatyard-measurement-card'},'confirm-revised':{map:'coastalBoatyardRecords',object:'coastalBoatyard-record-current-card'},'inspect-sail':{map:'coastalBoatyardSlip',object:'coastalBoatyard-sail-check-card'},reported:{map:'coastalBoatyardLaunch',person:'coastalBoatyardMarwan'},
 };
 const target=targets[s.phase]||COASTAL_BOATYARD_WORK_TARGETS[COASTAL_BOATYARD_WORK_STEPS[s.work.tasks.length]];return coastalBoatyardSourceApproach(target,s.work);
}
