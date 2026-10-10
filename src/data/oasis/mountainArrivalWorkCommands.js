import {MOUNTAIN_ARRIVAL_SPACES as spaces,MOUNTAIN_ARRIVAL_TRAVELLER as traveller,MOUNTAIN_ARRIVAL_ROUTES as routes} from './mountainArrivalPlaces.js';
import {arrivalAt,arrivalSame,arrivalTerrainBlocked,mountainArrivalMoving,mountainArrivalGoal,mountainArrivalRoute,mountainArrivalMovement} from './mountainArrivalWork.js';
const opening=(state,demo)=>demo?state.demo?.opening:state.opening;
export const mountainArrivalAvailable=(state,demo=false)=>Boolean(demo||state.opening?.facts?.campMasterPassed&&state.oasisJourney?.campaign?.pages?.includes('bedouin_camp'));
export function mountainArrivalReserved(state,s,physical,p,except=null,demo=false){
 const o=opening(state,demo);
 return arrivalAt({map:o?.map,...o?.position},p)||arrivalAt(physical.player,p)||arrivalAt(physical.playerTarget,p)||spaces[p.map]?.people.some(n=>n.id!==traveller.person&&n.x===p.x&&n.y===p.y)||except!==traveller.person&&arrivalAt(s.traveller,p)||physical.entityTargets?.some(q=>q.id!==except&&arrivalAt(q,p));
}
// Outward movement stays near the actual player, including the next portal's arrival bay.
export function mountainArrivalEscortClose(state,s,demo=false){
 if(s.phase!=='walking')return true;
 const o=opening(state,demo);if(!o?.position)return false;
 if(o.map===s.traveller.map)return Math.abs(o.position.x-s.traveller.x)+Math.abs(o.position.y-s.traveller.y)<=6;
 const w=mountainArrivalRoute(s).warp;
 return Boolean(w&&o.map===w.to&&Math.abs(o.position.x-w.x)+Math.abs(o.position.y-w.y)<=6);
}
export function canonicalMountainArrivalWorkCommand(state,e,demo=false,physical={}){
 const story=state.oasisJourney?.mountainArrival,s=story?.work,o=opening(state,demo);
 if(!e||!s||!o?.position||!mountainArrivalAvailable(state,demo)||state.time?.isPaused||physical.halted)return null;
 const near=p=>Boolean(p&&o.map===p.map&&!arrivalTerrainBlocked(o.map,o.position.x,o.position.y)&&!mountainArrivalReserved({...state,opening:null,demo:{opening:null}},s,{entityTargets:physical.entityTargets||[]},{map:o.map,...o.position},null,demo)&&Math.abs(o.position.x-p.x)+Math.abs(o.position.y-p.y)<=1);
 if(e.type==='start-request')return s.phase==='idle'&&story.requested===true&&Object.hasOwn(routes,story.destination)&&near(s.traveller)?{type:e.type,destination:story.destination}:null;
 const consequences={'clarify-request':['await-clarification','clarified'],'confirm-plan':['await-confirmation','confirmed'],'confirm-rest':['await-rest','restConfirmed'],'receive-account':['await-account','accountReceived']},check=consequences[e.type];
 if(check)return s.phase===check[0]&&story[check[1]]===true&&near(s.traveller)?{type:e.type}:null;
 if(['traveller-step','traveller-warp'].includes(e.type)){
  const p=mountainArrivalMovement(s,e);
  return p&&mountainArrivalEscortClose(state,s,demo)&&!mountainArrivalReserved(state,s,physical,p,traveller.person,demo)?{type:e.type,...p}:null;
 }
 if(e.type==='traveller-arrived')return mountainArrivalMoving(s)&&arrivalSame(s.traveller,mountainArrivalGoal(s))&&mountainArrivalEscortClose(state,s,demo)?{type:e.type}:null;
 if(e.type==='report-arrival'){
  const person=spaces.ridgeentry.people.find(p=>p.id==='ridgezaynacoordinator');
  return s.phase==='await-report'&&story.reported===true&&near({map:'ridgeentry',...person})?{type:e.type}:null;
 }
 return null;
}
