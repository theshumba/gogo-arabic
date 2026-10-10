import {MOUNTAIN_SHELTER_SPACES as spaces} from './mountainShelterPlaces.js';
import {MOUNTAIN_SHELTER_ACTORS as actors,SHELTER_DYNAMIC_IDS,shelterAt,shelterSame,shelterBlocked,shelterMovement,shelterActorMoving,shelterTask} from './mountainShelterWork.js';
const opening=(state,demo)=>demo?state.demo?.opening:state.opening;
export const mountainShelterAvailable=(state,demo=false)=>Boolean(demo||state.oasisJourney?.mountainWeather?.reported&&state.opening?.facts?.mountainWeatherPassed&&state.opening.facts.mountainHearthPassed&&state.opening.facts.mountainHealerPassed&&state.opening.facts.mountainArrivalPassed&&state.opening.facts.campMasterPassed&&state.oasisJourney?.campaign?.pages?.includes('bedouin_camp'));
export function shelterReserved(state,s,physical,p,except=null,demo=false){
 const o=opening(state,demo);return shelterAt({map:o?.map,...o?.position},p)||shelterAt(physical.player,p)||shelterAt(physical.playerTarget,p)||spaces[p.map]?.people.some(n=>!SHELTER_DYNAMIC_IDS.includes(n.id)&&n.x===p.x&&n.y===p.y)||Object.entries(s.actors).some(([role,a])=>role!==except&&shelterAt(a,p))||physical.entityTargets?.some(a=>a.role!==except&&shelterAt(a,p));
}
export function canonicalMountainShelterWorkCommand(state,e,demo=false,physical={}){
 const story=state.oasisJourney?.mountainShelter,s=story?.work,o=opening(state,demo);if(!e||!s||!o?.position||!mountainShelterAvailable(state,demo)||state.time?.isPaused||physical.halted)return null;
 const near=p=>Boolean(p&&o.map===p.map&&!shelterBlocked(o.map,o.position.x,o.position.y)&&!shelterReserved({...state,opening:null,demo:{opening:null}},s,{entityTargets:physical.entityTargets||[]},{map:o.map,...o.position},null,demo)&&Math.abs(o.position.x-p.x)+Math.abs(o.position.y-p.y)<=1);
 const person=(map,id)=>({map,...spaces[map].people.find(p=>p.id===id)});
 const coordinator=person('sheltercourt','shelterbasimcoordinator'),keeper=person('shelterstore','shelternuhastorekeeper');
 if(e.type==='record-requests')return s.phase==='idle'&&Array.isArray(story.requestsHeard)&&['sami','rana'].every(id=>story.requestsHeard.includes(id))&&['sami-quiet','rana-quiet'].includes(story.requestVariant)&&near(coordinator)?{type:e.type,variant:story.requestVariant}:null;
 if(e.type==='reserve-supplies')return s.phase==='await-reservation'&&story.materialsExplained&&near(keeper)?{type:e.type}:null;
 if(e.type==='start-job')return s.phase==='working'&&Object.hasOwn(actors,e.role)&&!s.jobs[e.role]&&near(s.actors[e.role])?{type:e.type,role:e.role}:null;
 if(['worker-step','worker-warp'].includes(e.type)){const p=shelterMovement(s,e);return p&&!shelterReserved(state,s,physical,p,e.role,demo)?{type:e.type,role:e.role,...p}:null;}
 if(e.type==='worker-arrived')return Object.hasOwn(actors,e.role)&&shelterActorMoving(e.role,s)&&shelterSame(s.actors[e.role],shelterTask(e.role,s).goal)?{type:e.type,role:e.role}:null;
 if(e.type==='worker-work')return Object.hasOwn(actors,e.role)&&s.jobs[e.role]&&s.actors[e.role].started&&Number.isInteger(e.delta)&&e.delta>0&&e.delta<=50?{type:e.type,role:e.role,delta:e.delta}:null;
 if(e.type==='check-place'){
  const map=e.place==='quiet'?'shelterlane':e.place==='dry'?'sheltercovered':null;if(!map)return null;
  const t=spaces[map].objects.find(o=>o.id==='shelter-'+(e.place==='quiet'?'lane':'covered')+'-test-table');
  return s.phase==='await-checks'&&!s[e.place+'Checked']&&story[e.place+'CheckExplained']&&near({map,...t})?{type:e.type,place:e.place}:null;
 }
 if(e.type==='correct-assignments')return s.phase==='await-correction'&&story.correctionExplained&&story.oldAssignmentRetained&&near(keeper)?{type:e.type}:null;
 if(e.type==='keep-promise')return s.phase==='await-promise'&&story.promiseExplained&&near(coordinator)?{type:e.type}:null;
 if(e.type==='report-work')return s.phase==='await-report'&&story.reported&&near(coordinator)?{type:e.type}:null;
 return null;
}
