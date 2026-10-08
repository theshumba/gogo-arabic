import {ANIMAL_CARE_SPACES,ANIMAL_CARE_WORKER_STATIONS} from './animalCarePlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';

export const freshAnimalCareKeepers=()=>Object.fromEntries(Object.entries(ANIMAL_CARE_WORKER_STATIONS).map(([id,s])=>[id,{...s.home}]));
// Missing keeper records are earlier construction saves, not evidence of walking.
export function animalCareKeeperPositions(s){
 return s.keepers||Object.fromEntries(Object.entries(ANIMAL_CARE_WORKER_STATIONS).map(([id,t])=>[id,{...(s.confirmed.includes(id)&&!s.reports.includes(id)?s.collected.includes(id)?t.site:t.source:t.home)}]));
}
export function animalCareKeeperGoal(s,id){
 const t=ANIMAL_CARE_WORKER_STATIONS[id];
 return s.confirmed.includes(id)&&!s.reports.includes(id)?s.collected.includes(id)?t.site:t.source:t.home;
}
export function animalCareKeeperRoute(s,id){
 const p=animalCareKeeperPositions(s)[id],goal=animalCareKeeperGoal(s,id);
 if(p.map===goal.map)return {...goal};
 // Portals and arrivals come from the actual six-place definitions.
 const to=p.map==='keepersyard'?goal.map:'keepersyard';
 const space=ANIMAL_CARE_SPACES[p.map];
 for(const o of space.objects){
  if(o.warp?.to===to)return {map:p.map,x:o.x,y:o.y,dir:p.dir,warp:{...o.warp}};
  const door=o.doors?.find(d=>d.to===to);
  if(door)return {map:p.map,x:door.x,y:door.y,dir:'up',warp:{to:door.to,x:door.ax,y:door.ay,dir:door.dir}};
 }
 throw new Error('This keeper has no authored route to the work station.');
}
export const animalCareKeeperAt=(s,id,station)=>{
 const p=animalCareKeeperPositions(s)[id],target=ANIMAL_CARE_WORKER_STATIONS[id]?.[station];
 return Boolean(p&&target&&p.map===target.map&&p.x===target.x&&p.y===target.y&&p.dir===target.dir);
};
export function validateAnimalCareKeepers(value,s){
 if(value===undefined)return animalCareKeeperPositions(s);
 const fail=()=>{throw new Error('This animal-care keeper position is invalid. Your current game has not changed.');};
 if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).sort().join(',')!=='gate,water')fail();
 return Object.fromEntries(Object.entries(value).map(([id,p])=>{
  const maps=id==='water'?['pastureroute','keepersyard','animalfeedstore']:['animalcareroom','keepersyard','animalstable'];
  if(!p||!maps.includes(p.map)||!['up','down','left','right'].includes(p.dir)||nativeSpaceBlocked(ANIMAL_CARE_SPACES[p.map],p.x,p.y))fail();
  // Permanent residents and the other keeper may never occupy a saved square together.
  const person=ANIMAL_CARE_WORKER_STATIONS[id].person;
  if(ANIMAL_CARE_SPACES[p.map].people.some(n=>n.id!==person&&!Object.values(ANIMAL_CARE_WORKER_STATIONS).some(t=>t.person===n.id)&&n.x===p.x&&n.y===p.y)||Object.entries(value).some(([other,q])=>other!==id&&q?.map===p.map&&q.x===p.x&&q.y===p.y))fail();
  return [id,{map:p.map,x:p.x,y:p.y,dir:p.dir}];
 }));
}
