import {MOUNTAIN_HEARTH_SPACES as spaces} from './mountainHearthPlaces.js';
import {MOUNTAIN_HEARTH_ACTORS as actors,HEARTH_DYNAMIC_IDS,hearthAt,hearthSame,hearthBlocked,hearthMovement,hearthActorMoving,hearthTask,hearthTaskReady} from './mountainHearthWork.js';
const opening=(state,demo)=>demo?state.demo?.opening:state.opening;
export const mountainHearthAvailable=(state,demo=false)=>Boolean(demo||state.opening?.facts?.mountainHealerPassed&&state.opening.facts.mountainArrivalPassed&&state.opening.facts.campMasterPassed&&state.oasisJourney?.campaign?.pages?.includes('bedouin_camp'));
export function hearthReserved(state,s,physical,p,except=null,demo=false){
 const o=opening(state,demo);return hearthAt({map:o?.map,...o?.position},p)||hearthAt(physical.player,p)||hearthAt(physical.playerTarget,p)||spaces[p.map]?.people.some(n=>!HEARTH_DYNAMIC_IDS.includes(n.id)&&n.x===p.x&&n.y===p.y)||Object.entries(s.actors).some(([role,a])=>role!==except&&hearthAt(a,p))||physical.entityTargets?.some(a=>a.role!==except&&hearthAt(a,p));
}
export function canonicalMountainHearthWorkCommand(state,e,demo=false,physical={}){
 const story=state.oasisJourney?.mountainHearth,s=story?.work,o=opening(state,demo);if(!e||!s||!o?.position||!mountainHearthAvailable(state,demo)||state.time?.isPaused||physical.halted)return null;
 const near=p=>Boolean(p&&o.map===p.map&&!hearthBlocked(o.map,o.position.x,o.position.y)&&!hearthReserved({...state,opening:null,demo:{opening:null}},s,{entityTargets:physical.entityTargets||[]},{map:o.map,...o.position},null,demo)&&Math.abs(o.position.x-p.x)+Math.abs(o.position.y-p.y)<=1);
 const organiser={map:'hearthlane',...spaces.hearthlane.people.find(p=>p.id==='hearthnaylaorganiser')};
 if(e.type==='record-requests')return s.phase==='idle'&&story.householdsAsked&&story.morningRestRequested&&['breakfast','lunch'].includes(story.initialMeal)&&near(organiser)?{type:e.type,meal:story.initialMeal}:null;
 if(e.type==='revise-plan')return s.phase==='await-revision'&&story.kitchenTimeChanged&&story.morningRestRequested&&near(organiser)?{type:e.type}:null;
 if(e.type==='confirm-plan')return s.phase==='await-plan'&&story.planAgreed&&story.morningRestRequested&&near(organiser)?{type:e.type}:null;
 if(e.type==='start-job')return s.phase==='working'&&Object.hasOwn(actors,e.role)&&!s.jobs[e.role]&&near(s.actors[e.role])?{type:e.type,role:e.role}:null;
 if(['worker-step','worker-warp'].includes(e.type)){const p=hearthMovement(s,e);return p&&!hearthReserved(state,s,physical,p,e.role,demo)?{type:e.type,role:e.role,...p}:null;}
 if(e.type==='worker-arrived')return Object.hasOwn(actors,e.role)&&hearthActorMoving(e.role,s)&&hearthSame(s.actors[e.role],hearthTask(e.role,s).goal)&&hearthTaskReady(e.role,s)?{type:e.type,role:e.role}:null;
 if(e.type==='worker-work')return Object.hasOwn(actors,e.role)&&s.jobs[e.role]&&s.actors[e.role].started&&Number.isInteger(e.delta)&&e.delta>0&&e.delta<=50?{type:e.type,role:e.role,delta:e.delta}:null;
 if(e.type==='confirm-meal')return s.phase==='await-confirmation'&&story.mealAccepted&&near(s.actors.cook)?{type:e.type}:null;
 if(e.type==='report-meal')return s.phase==='await-report'&&story.reported&&near(organiser)?{type:e.type}:null;
 return null;
}
