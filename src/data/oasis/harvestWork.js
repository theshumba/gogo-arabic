import {HARVEST_SPACES,HARVEST_WORKER_STATIONS} from './harvestPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
export const freshHarvestWorkers=()=>Object.fromEntries(Object.entries(HARVEST_WORKER_STATIONS).map(([id,t])=>[id,{...t.home}]));
// Earlier construction saves default to homes, never to invented historical arrivals.
export const harvestWorkerPositions=s=>s.workers||freshHarvestWorkers();
export function harvestWorkerGoal(s,id){
 const t=HARVEST_WORKER_STATIONS[id];
 if(id==='coordinator'||s.reported)return t.home;
 if(id==='grower')return s.assignments.includes(id)&&!s.gathered?t.site:t.home;
 if(id==='cook')return !s.assignments.includes(id)?t.home:s.prepared?t.serving:t.site;
 if(!s.assigned||!s.gathered)return t.home;
 if(!s.collectedBarn)return t.site;
 if(!s.placedBarn||!s.allocated)return t.barn;
 if(!s.collectedMeal)return t.meal;
 return t.kitchen;
}
export function harvestWorkerRoute(s,id){
 const p=harvestWorkerPositions(s)[id],goal=harvestWorkerGoal(s,id);
 if(p.map===goal.map)return {...goal};
 // The carrier uses actual field/green/barn/kitchen portals, with the green as the hub.
 const to=p.map==='harvestgreen'?goal.map:'harvestgreen';
 for(const object of HARVEST_SPACES[p.map].objects){
  if(object.warp?.to===to)return {map:p.map,x:object.x,y:object.y,dir:object.warp.dir,warp:{...object.warp}};
  const door=object.doors?.find(d=>d.to===to);
  if(door)return {map:p.map,x:door.x,y:door.y,dir:'up',warp:{to:door.to,x:door.ax,y:door.ay,dir:door.dir}};
 }
 throw new Error('This Harvest worker has no authored route to the service counter.');
}
export const harvestWorkerAt=(s,id,station='site')=>{
 const p=harvestWorkerPositions(s)[id],t=HARVEST_WORKER_STATIONS[id]?.[station];
 return Boolean(p&&t&&p.map===t.map&&p.x===t.x&&p.y===t.y&&p.dir===t.dir);
};
export function validateHarvestWorkers(value){
 if(value===undefined)return freshHarvestWorkers();
 const fail=()=>{throw new Error('This Harvest worker position is invalid. Your current game has not changed.');};
 if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).sort().join(',')!=='carrier,cook,coordinator,grower')fail();
 const residents=new Set(Object.values(HARVEST_WORKER_STATIONS).map(t=>t.person));
 return Object.fromEntries(Object.entries(value).map(([id,p])=>{
  const maps=id==='carrier'?['harvestfieldroute','harvestgreen','harvestbarn','harvestkitchen']:[HARVEST_WORKER_STATIONS[id].home.map];
  if(!p||!maps.includes(p.map)||!['up','down','left','right'].includes(p.dir)||nativeSpaceBlocked(HARVEST_SPACES[p.map],p.x,p.y))fail();
  if(HARVEST_SPACES[p.map].people.some(n=>!residents.has(n.id)&&n.x===p.x&&n.y===p.y)||Object.entries(value).some(([other,q])=>other!==id&&q?.map===p.map&&q.x===p.x&&q.y===p.y))fail();
  return [id,{map:p.map,x:p.x,y:p.y,dir:p.dir}];
 }));
}
