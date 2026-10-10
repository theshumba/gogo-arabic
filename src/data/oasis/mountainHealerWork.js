// Unregistered finite help. No teaching, diagnosis, cure, trial or manuscript consequence.
import {MOUNTAIN_HEALER_SPACES as spaces,MOUNTAIN_HEALER_ACTORS as actors,MOUNTAIN_HEALER_STOPS as stops} from './mountainHealerPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
export const healerAt=(a,b)=>Boolean(a&&b&&['map','x','y'].every(k=>a[k]===b[k]));
export const healerSame=(a,b)=>healerAt(a,b)&&a.dir===b.dir;
export const healerBlocked=(map,x,y)=>!Object.hasOwn(spaces,map)||nativeSpaceBlocked(spaces[map],x,y);
export const HEALER_DYNAMIC_IDS=Object.values(actors).map(a=>a.person);
export const freshMountainHealerWork=()=>({version:1,phase:'idle',requested:false,initialDestination:null,destination:null,revised:false,messageDelivered:false,prepared:false,accepted:false,reported:false,towel:{store:1,carried:false,placed:null},actors:{steward:{...actors.steward.home,phase:'idle'},visitor:{...actors.visitor.home,phase:'waiting'},relative:{...actors.relative.home,phase:'waiting-message'}}});
const exact=(v,keys)=>Boolean(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===keys.slice().sort().join(','));
const phases=['idle','await-revision','await-plan','helping','await-confirmation','await-report','reported'];
export const healerActorMoving=(role,s)=>Object.hasOwn(actors,role)&&({steward:['collecting','carrying','returning'],visitor:['walking'],relative:['walking']}[role]).includes(s.actors[role]?.phase);
export function healerGoal(role,s){
 const a=s.actors[role];
 if(role==='steward')return a.phase==='collecting'?stops.towel:a.phase==='carrying'?stops.placing[s.destination]:a.phase==='returning'?actors.steward.home:null;
 return a.phase==='walking'?(role==='visitor'?stops.waiting[s.destination]:stops.familyJoined):null;
}
export const healerHelpComplete=s=>s.prepared&&s.messageDelivered&&s.actors.steward.phase==='home'&&s.actors.visitor.phase==='settled'&&s.actors.relative.phase==='joined';
export function validateMountainHealerWork(v){
 if(v===undefined)return freshMountainHealerWork();
 const fail=()=>{throw new Error('This waiting-court help record is invalid. Your current game has not changed.');};
 if(!exact(v,Object.keys(freshMountainHealerWork()))||v.version!==1||!phases.includes(v.phase)||['requested','revised','messageDelivered','prepared','accepted','reported'].some(k=>typeof v[k]!=='boolean')||!exact(v.towel,['store','carried','placed'])||![0,1].includes(v.towel.store)||typeof v.towel.carried!=='boolean'||![null,'inside','shade'].includes(v.towel.placed)||!exact(v.actors,Object.keys(actors)))fail();
 const s=structuredClone(v),occupied=new Set();
 for(const[role,a]of Object.entries(s.actors)){
  if(!exact(a,['map','x','y','dir','phase'])||!['up','down','left','right'].includes(a.dir)||healerBlocked(a.map,a.x,a.y)||spaces[a.map].people.some(p=>!HEALER_DYNAMIC_IDS.includes(p.id)&&p.x===a.x&&p.y===a.y))fail();
  const key=a.map+':'+a.x+','+a.y;if(occupied.has(key))fail();occupied.add(key);
  const valid={steward:['idle','collecting','carrying','returning','home'],visitor:['waiting','walking','settled'],relative:['waiting-message','walking','joined']}[role];if(!valid.includes(a.phase))fail();
  if(['idle','waiting','waiting-message','home'].includes(a.phase)&&!healerSame(a,actors[role].home))fail();
  if(a.phase==='settled'&&!healerSame(a,stops.waiting[s.destination])||a.phase==='joined'&&!healerSame(a,stops.familyJoined))fail();
  if(healerActorMoving(role,s)){
   const maps=role==='relative'?['healerfamilyhouse','healercourt','healerreception']:role==='visitor'?s.destination==='inside'?['healercourt','healerquietroom']:['healercourt']:a.phase==='collecting'?['healerreception']:s.destination==='inside'?['healerreception','healercourt','healerquietroom']:['healerreception','healercourt'];
   if(!maps.includes(a.map))fail();
  }
 }
 if(s.towel.store+Number(s.towel.carried)+Number(s.towel.placed!==null)!==1)fail();
 if(s.towel.carried!==(s.actors.steward.phase==='carrying')||s.prepared!==(s.towel.placed!==null)||s.prepared!==['returning','home'].includes(s.actors.steward.phase)||s.prepared!==['walking','settled'].includes(s.actors.visitor.phase)||s.prepared&&s.towel.placed!==s.destination)fail();
 if(s.messageDelivered!==(s.actors.relative.phase!=='waiting-message'))fail();
 if(s.phase==='idle'){if(s.requested||s.initialDestination!==null||s.destination!==null||s.revised||s.messageDelivered||s.prepared||s.accepted||s.reported||s.towel.store!==1||s.actors.steward.phase!=='idle'||s.actors.visitor.phase!=='waiting'||s.actors.relative.phase!=='waiting-message')fail();return s;}
 if(!s.requested||!['inside','shade'].includes(s.initialDestination)||!['inside','shade'].includes(s.destination)||s.revised!==(s.destination!==s.initialDestination))fail();
 if(s.phase==='await-revision'&&s.revised||s.phase!=='await-revision'&&!s.revised)fail();
 if(['await-revision','await-plan'].includes(s.phase)){if(s.actors.steward.phase!=='idle'||s.actors.visitor.phase!=='waiting'||s.towel.store!==1||s.prepared)fail();}
 else if(s.actors.steward.phase==='idle'||s.actors.steward.phase==='collecting'&&s.towel.store!==1||s.prepared&&s.actors.visitor.phase==='waiting'||!s.prepared&&s.actors.visitor.phase!=='waiting')fail();
 if(s.accepted!==['await-report','reported'].includes(s.phase)||s.reported!==(s.phase==='reported'))fail();
 if(['await-confirmation','await-report','reported'].includes(s.phase)&&!healerHelpComplete(s)||s.phase==='helping'&&healerHelpComplete(s))fail();
 return s;
}
export const healerPortals=map=>spaces[map]?.objects.flatMap(o=>[...(o.warp?[{map,x:o.x,y:o.y,dir:o.warp.dir,warp:{...o.warp}}]:[]),...(o.doors||[]).map(d=>({map,x:d.x,y:d.y,dir:'up',warp:{to:d.to,x:d.ax,y:d.ay,dir:d.dir}}))])||[];
export function healerRoute(role,s){
 const a=s.actors[role],goal=healerGoal(role,s);if(!goal)throw new Error('This helper has no current authored task.');if(a.map===goal.map)return {...goal};
 const q=[[a.map,[]]],seen=new Set([a.map]);let route;
 for(let i=0;i<q.length;i++){const[map,path]=q[i];if(map===goal.map){route=path;break;}for(const p of healerPortals(map))if(spaces[p.warp.to]&&!seen.has(p.warp.to)){seen.add(p.warp.to);q.push([p.warp.to,[...path,p]]);}}
 if(!route?.length)throw new Error('No authored helper route.');return route[0];
}
export function healerMovement(s,e){
 if(!Object.hasOwn(actors,e.role)||!healerActorMoving(e.role,s))return null;
 const old=s.actors[e.role],p={map:e.map,x:e.x,y:e.y,dir:e.dir};if(healerBlocked(p.map,p.x,p.y)||!['up','down','left','right'].includes(p.dir))return null;
 if(e.type==='worker-step'){
  const dx=p.x-old.x,dy=p.y-old.y;if(p.map!==old.map||Math.abs(dx)+Math.abs(dy)>1||dx&&p.dir!==(dx<0?'left':'right')||dy&&p.dir!==(dy<0?'up':'down')||!dx&&!dy&&p.dir===old.dir)return null;
 }else if(e.type==='worker-warp'){
  const portal=healerRoute(e.role,s),w=portal.warp;if(!w||!healerSame(old,portal)||p.map!==w.to||p.x!==w.x||p.y!==w.y||p.dir!==w.dir)return null;
 }else return null;
 return p;
}
export function applyMountainHealerWorkEvent(current,e){
 if(!e)return false;const s=structuredClone(current);let changed=false;
 if(e.type==='record-requests'&&s.phase==='idle'&&['inside','shade'].includes(e.destination)){s.requested=true;s.initialDestination=e.destination;s.destination=e.destination;s.phase='await-revision';changed=true;}
 if(e.type==='revise-request'&&s.phase==='await-revision'&&['inside','shade'].includes(e.destination)&&e.destination!==s.initialDestination){s.destination=e.destination;s.revised=true;s.phase='await-plan';changed=true;}
 if(e.type==='confirm-plan'&&s.phase==='await-plan'){s.phase='helping';s.actors.steward.phase='collecting';changed=true;}
 if(e.type==='deliver-message'&&s.requested&&!s.messageDelivered&&['await-revision','await-plan','helping'].includes(s.phase)){s.messageDelivered=true;s.actors.relative.phase='walking';changed=true;}
 if(['worker-step','worker-warp'].includes(e.type)){const p=healerMovement(s,e);if(p){Object.assign(s.actors[e.role],p);changed=true;}}
 if(e.type==='worker-arrived'&&Object.hasOwn(actors,e.role)&&healerActorMoving(e.role,s)&&healerSame(s.actors[e.role],healerGoal(e.role,s))){
  const a=s.actors[e.role];
  if(e.role==='steward'){
   if(a.phase==='collecting'){a.phase='carrying';s.towel.store=0;s.towel.carried=true;}
   else if(a.phase==='carrying'){a.phase='returning';s.towel.carried=false;s.towel.placed=s.destination;s.prepared=true;s.actors.visitor.phase='walking';}
   else a.phase='home';
  }else a.phase=e.role==='visitor'?'settled':'joined';changed=true;
 }
 if(s.phase==='helping'&&healerHelpComplete(s))s.phase='await-confirmation';
 if(e.type==='confirm-help'&&s.phase==='await-confirmation'){s.accepted=true;s.phase='await-report';changed=true;}
 if(e.type==='report-help'&&s.phase==='await-report'){s.reported=true;s.phase='reported';changed=true;}
 if(!changed)return false;try{Object.assign(current,validateMountainHealerWork(s));return true;}catch{return false;}
}
