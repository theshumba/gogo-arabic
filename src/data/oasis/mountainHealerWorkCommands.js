import {MOUNTAIN_HEALER_ACTORS as actors,MOUNTAIN_HEALER_SPACES as spaces} from './mountainHealerPlaces.js';
import {HEALER_DYNAMIC_IDS,healerAt,healerSame,healerBlocked,healerMovement,healerActorMoving,healerGoal} from './mountainHealerWork.js';
const opening=(state,demo)=>demo?state.demo?.opening:state.opening;
export const mountainHealerAvailable=(state,demo=false)=>Boolean(demo||state.opening?.facts?.mountainArrivalPassed&&state.opening.facts.campMasterPassed&&state.oasisJourney?.campaign?.pages?.includes('bedouin_camp'));
export function healerReserved(state,s,physical,p,except=null,demo=false){
 const o=opening(state,demo);return healerAt({map:o?.map,...o?.position},p)||healerAt(physical.player,p)||healerAt(physical.playerTarget,p)||spaces[p.map]?.people.some(n=>!HEALER_DYNAMIC_IDS.includes(n.id)&&n.x===p.x&&n.y===p.y)||Object.entries(s.actors).some(([role,a])=>role!==except&&healerAt(a,p))||physical.entityTargets?.some(a=>a.role!==except&&healerAt(a,p));
}
export function canonicalMountainHealerWorkCommand(state,e,demo=false,physical={}){
 const story=state.oasisJourney?.mountainHealer,s=story?.work,o=opening(state,demo);if(!e||!s||!o?.position||!mountainHealerAvailable(state,demo)||state.time?.isPaused||physical.halted)return null;
 const near=p=>Boolean(p&&o.map===p.map&&!healerBlocked(o.map,o.position.x,o.position.y)&&!healerReserved({...state,opening:null,demo:{opening:null}},s,{entityTargets:physical.entityTargets||[]},{map:o.map,...o.position},null,demo)&&Math.abs(o.position.x-p.x)+Math.abs(o.position.y-p.y)<=1);
 if(e.type==='record-requests')return s.phase==='idle'&&story.quietRequested&&story.familyRequested&&story.recipient===actors.relative.person&&['inside','shade'].includes(story.initialDestination)&&near(s.actors.steward)?{type:e.type,destination:story.initialDestination}:null;
 if(e.type==='revise-request'){
  const person=spaces.healerreception.people.find(p=>p.id==='courtanwarhealer');return s.phase==='await-revision'&&story.requestRevised&&['inside','shade'].includes(story.destination)&&story.destination!==s.initialDestination&&near({map:'healerreception',...person})?{type:e.type,destination:story.destination}:null;
 }
 if(e.type==='confirm-plan')return s.phase==='await-plan'&&story.planConfirmed&&near(s.actors.steward)?{type:e.type}:null;
 if(e.type==='deliver-message')return s.requested&&!s.messageDelivered&&story.messageRelayed&&story.recipient===actors.relative.person&&near(s.actors.relative)?{type:e.type}:null;
 if(['worker-step','worker-warp'].includes(e.type)){const p=healerMovement(s,e);return p&&!healerReserved(state,s,physical,p,e.role,demo)?{type:e.type,role:e.role,...p}:null;}
 if(e.type==='worker-arrived')return Object.hasOwn(actors,e.role)&&healerActorMoving(e.role,s)&&healerSame(s.actors[e.role],healerGoal(e.role,s))?{type:e.type,role:e.role}:null;
 if(e.type==='confirm-help')return s.phase==='await-confirmation'&&story.helpConfirmed&&near(s.actors.visitor)?{type:e.type}:null;
 if(e.type==='report-help')return s.phase==='await-report'&&story.reported&&near(s.actors.steward)?{type:e.type}:null;
 return null;
}
