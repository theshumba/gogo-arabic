import {BEDOUIN_WELCOME_SPACES as spaces,BEDOUIN_WELCOME_STATIONS as stations} from './bedouinWelcomePlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';

export const freshBedouinWelcomeWorkers=()=>Object.fromEntries(Object.entries(stations).map(([id,t])=>[id,{...t.home}]));
export const bedouinWelcomeWorkerAt=(s,id,station='site')=>{
 const p=s.workers[id],t=stations[id]?.[station];
 return Boolean(p&&t&&p.map===t.map&&p.x===t.x&&p.y===t.y&&p.dir===t.dir);
};
export function bedouinWelcomeWorkerGoal(s,id){
 const t=stations[id];
 if(id==='maker')return s.makerAgreed&&!s.reported?t.site:t.home;
 return s.shadeSecured&&s.invited.includes(id)?t.seat:t.home;
}
const exits=map=>spaces[map].objects.flatMap(o=>[
 ...(o.warp?[{map,x:o.x,y:o.y,dir:o.warp.dir,warp:{...o.warp}}]:[]),
 ...(o.doors||[]).map(d=>({map,x:d.x,y:d.y,dir:'up',warp:{to:d.to,x:d.ax,y:d.ay,dir:d.dir}})),
]);
export function bedouinWelcomeWorkerRoute(s,id){
 const p=s.workers[id],goal=bedouinWelcomeWorkerGoal(s,id);
 if(p.map===goal.map)return {...goal};
 // Search actual authored portals, then walk to the first doorway on that route.
 const queue=[{map:p.map,first:null}],seen=new Set([p.map]);
 for(let i=0;i<queue.length;i++)for(const exit of exits(queue[i].map)){
  const to=exit.warp.to,first=queue[i].first||exit;
  if(to===goal.map)return first;
  if(!seen.has(to)){seen.add(to);queue.push({map:to,first});}
 }
 throw new Error('This Camp person has no authored route to their reserved place.');
}
export function validateBedouinWelcomeWorkers(value){
 if(value===undefined)return freshBedouinWelcomeWorkers();
 const fail=()=>{throw new Error('This Camp person position is invalid. Your current game has not changed.');};
 if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).sort().join(',')!=='maker,munira,rania')fail();
 const residents=new Set(Object.values(stations).map(t=>t.person));
 return Object.fromEntries(Object.entries(value).map(([id,p])=>{
  const allowed=id==='maker'?['tentlane','meetingshelter']:['guesttent','tentlane','meetingshelter'];
  if(!p||!allowed.includes(p.map)||!['up','down','left','right'].includes(p.dir)||nativeSpaceBlocked(spaces[p.map],p.x,p.y))fail();
  if(spaces[p.map].people.some(n=>!residents.has(n.id)&&n.x===p.x&&n.y===p.y)||Object.entries(value).some(([other,q])=>other!==id&&q?.map===p.map&&q.x===p.x&&q.y===p.y))fail();
  return [id,{map:p.map,x:p.x,y:p.y,dir:p.dir}];
 }));
}
// Single-square steps and exact real portals only. Player/motion reservation is added by the scene command guard.
export function bedouinWelcomeWorkerEvent(s,e){
 if(!['worker-step','worker-warp'].includes(e.type)||!Object.hasOwn(stations,e.role))return null;
 const old=s.workers[e.role],p={map:e.map,x:e.x,y:e.y,dir:e.dir};
 if(e.type==='worker-step'){
  const dx=p.x-old.x,dy=p.y-old.y;
  if(p.map!==old.map||Math.abs(dx)+Math.abs(dy)>1||dx&&p.dir!==(dx<0?'left':'right')||dy&&p.dir!==(dy<0?'up':'down'))return null;
  if(!dx&&!dy&&p.dir===old.dir)return null;
 }else{
  const route=bedouinWelcomeWorkerRoute(s,e.role),w=route.warp;
  if(!w||old.x!==route.x||old.y!==route.y||old.dir!==route.dir||p.map!==w.to||p.x!==w.x||p.y!==w.y||p.dir!==w.dir)return null;
 }
 try{return validateBedouinWelcomeWorkers({...s.workers,[e.role]:p});}catch{return null;}
}
