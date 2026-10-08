import {BEDOUIN_HERDS_SPACES as spaces,BEDOUIN_HERDS_STATIONS as stations,BEDOUIN_HERDS_GROUPS as groups,BEDOUIN_HERDS_TRANSFERS as transfers} from './bedouinHerdsPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';

export const HERDS_ESCORT_END=77;
export const freshBedouinHerdsWorker=()=>({...stations.herder.home});
export const herdFeet=p=>Array.from({length:p.width||1},(_,dx)=>({map:p.map,x:p.x+dx,y:p.y}));
export const herdSamePlace=(a,b)=>Boolean(a&&b&&['map','x','y','dir'].every(k=>a[k]===b[k]));
const resident=stations.herder.person;
const bare=id=>({...spaces[id],objects:spaces[id].objects.filter(o=>!o.herdMember)});
export const herdTerrainBlocked=(map,x,y)=>!spaces[map]||nativeSpaceBlocked(bare(map),x,y);
export function herdRoutePoint(group,distance){
 const g=groups[group],portal=transfers[group];
 if(!g||!Number.isInteger(distance)||distance< -6||distance>HERDS_ESCORT_END+6)return null;
 const first=portal.from.x-g.home.x;
 return distance<=first?{map:g.home.map,x:g.home.x+distance,y:g.home.y,dir:'right'}:{map:portal.to.map,x:portal.to.x+distance-first-1,y:g.home.y,dir:'right'};
}
export function bedouinHerdsLeaderAt(group,progress){
 const p=herdRoutePoint(group,progress+6);
 if(p?.map==='waterstop'&&p.x>32)return {...p,x:32,y:p.y-Math.min(2,p.x-32),dir:'up'};
 return p;
}
export const bedouinHerdsLeadStart=group=>bedouinHerdsLeaderAt(group,0);
export const bedouinHerdsWaterStation=group=>({...bedouinHerdsLeaderAt(group,HERDS_ESCORT_END),dir:'down'});
export function bedouinHerdsAnimals(s){
 return Object.entries(groups).flatMap(([group,g])=>g.members.map((id,i)=>({id,group,width:3,...herdRoutePoint(group,(s.variant===group?s.progress:0)-i*6)})));
}
export function bedouinHerdsEscortNext(s){
 if(s.phase!=='escort'||s.progress>=HERDS_ESCORT_END)return null;
 const next={...s,progress:s.progress+1,herder:bedouinHerdsLeaderAt(s.variant,s.progress+1)};
 return {progress:next.progress,herder:next.herder,animals:bedouinHerdsAnimals(next).filter(a=>a.group===s.variant)};
}
export function validateBedouinHerdsWorker(p,s){
 const fail=()=>{throw new Error('This herd guide position is invalid. Your current game has not changed.');};
 if(!p||!['herdgate','grazingroute','feedshelter','waterstop'].includes(p.map)||!['up','down','left','right'].includes(p.dir)||herdTerrainBlocked(p.map,p.x,p.y))fail();
 if(spaces[p.map].people.some(n=>n.id!==resident&&n.x===p.x&&n.y===p.y)||bedouinHerdsAnimals(s).some(a=>herdFeet(a).some(f=>f.map===p.map&&f.x===p.x&&f.y===p.y)))fail();
 return {map:p.map,x:p.x,y:p.y,dir:p.dir};
}
export const bedouinHerdsWorkerActive=s=>['fetch-feed','feed-return','reported'].includes(s.phase);
export function bedouinHerdsWorkerGoal(s){
 if(s.phase==='fetch-feed')return stations.herder.source;
 if(s.phase==='feed-return')return bedouinHerdsLeadStart(s.variant);
 if(s.phase==='escort')return bedouinHerdsWaterStation(s.variant);
 return stations.herder.home;
}
const portals=id=>spaces[id].objects.flatMap(o=>[...(o.warp?[{map:id,x:o.x,y:o.y,dir:o.warp.dir,warp:{...o.warp}}]:[]),...(o.doors||[]).map(d=>({map:id,x:d.x,y:d.y,dir:'up',warp:{to:d.to,x:d.ax,y:d.ay,dir:d.dir}}))]);
export function bedouinHerdsWorkerRoute(s){
 const p=s.herder,goal=bedouinHerdsWorkerGoal(s);
 if(p.map===goal.map)return {...goal};
 const queue=[{map:p.map,first:null}],seen=new Set([p.map]);
 for(let i=0;i<queue.length;i++)for(const exit of portals(queue[i].map)){
  const to=exit.warp.to,first=queue[i].first||exit;
  if(to===goal.map)return first;
  if(!seen.has(to)){seen.add(to);queue.push({map:to,first});}
 }
 throw new Error('The herd guide has no authored route to this station.');
}
export function bedouinHerdsWorkerEvent(s,e){
 if(!['worker-step','worker-warp'].includes(e.type))return null;
 const old=s.herder,p={map:e.map,x:e.x,y:e.y,dir:e.dir};
 if(e.type==='worker-step'){
  const dx=p.x-old.x,dy=p.y-old.y;
  if(p.map!==old.map||Math.abs(dx)+Math.abs(dy)>1||dx&&p.dir!==(dx<0?'left':'right')||dy&&p.dir!==(dy<0?'up':'down')||!dx&&!dy&&p.dir===old.dir)return null;
  if(s.phase==='escort'&&(s.progress!==HERDS_ESCORT_END||dx||dy||p.dir!=='down'))return null;
 }else{
  if(s.phase==='escort')return null;
  const route=bedouinHerdsWorkerRoute(s),w=route.warp;
  if(!w||!herdSamePlace(old,route)||p.map!==w.to||p.x!==w.x||p.y!==w.y||p.dir!==w.dir)return null;
 }
 try{return validateBedouinHerdsWorker(p,s);}catch{return null;}
}
export function herdMoveIsAuthored(old,next){
 if(old.map===next.map)return Math.abs(old.x-next.x)+Math.abs(old.y-next.y)<=1;
 return Object.values(transfers).some(t=>herdSamePlace(old,t.from)&&herdSamePlace(next,t.to));
}
