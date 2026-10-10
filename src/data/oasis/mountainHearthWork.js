// Finite source work. Task prefixes derive conserved supplies; no learning or reward is granted.
import {MOUNTAIN_HEARTH_SPACES as spaces,MOUNTAIN_HEARTH_MEAL_TABLE as table} from './mountainHearthPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
const home=(map,id)=>{const p=spaces[map].people.find(p=>p.id===id);return {map,x:p.x,y:p.y,dir:p.dir};};
export const MOUNTAIN_HEARTH_ACTORS={cook:{person:'hearthharuncook',home:home('hearthkitchen','hearthharuncook')},baker:{person:'hearthrashidbaker',home:home('hearthbakery','hearthrashidbaker')}};
const task=(id,map,x,y,dir='up',duration=0)=>({id,goal:{map,x,y,dir},duration});
const meal=spaces.hearthkitchen.objects.find(o=>o.id==='hearth-kitchen-meal-table');
export const MOUNTAIN_HEARTH_TASKS={
 cook:[task('collect-portions','hearthpantry',5,14),task('fill-pot','hearthkitchen',11,10),task('cook','hearthkitchen',8,10,'up',3600),task('collect-tray','hearthkitchen',25,15),task('fill-tray','hearthkitchen',8,10,'up',700),task('collect-bread','hearthbakery',24,11),...table.portionSlots.map((slot,i)=>task('serve-'+i,'hearthkitchen',meal.x+Math.floor(slot.x/16),meal.y+meal.h,'up',600)),task('return-tray','hearthkitchen',25,15),task('return-home','hearthkitchen',MOUNTAIN_HEARTH_ACTORS.cook.home.x,MOUNTAIN_HEARTH_ACTORS.cook.home.y,MOUNTAIN_HEARTH_ACTORS.cook.home.dir)],
 baker:[task('collect-flour','hearthbakery',11,10),task('knead','hearthbakery',17,14,'up',2400),task('load-oven','hearthbakery',8,10),task('bake','hearthbakery',8,10,'up',3600),task('rack-bread','hearthbakery',24,11),task('return-home','hearthbakery',17,15)],
};
export const HEARTH_DYNAMIC_IDS=Object.values(MOUNTAIN_HEARTH_ACTORS).map(a=>a.person);
export const hearthAt=(a,b)=>Boolean(a&&b&&['map','x','y'].every(k=>a[k]===b[k]));
export const hearthSame=(a,b)=>hearthAt(a,b)&&a.dir===b.dir;
export const hearthBlocked=(map,x,y)=>!Object.hasOwn(spaces,map)||nativeSpaceBlocked(spaces[map],x,y);
export const freshMountainHearthWork=()=>({version:1,phase:'idle',requested:false,initialMeal:null,meal:null,morningRest:false,revised:false,planConfirmed:false,mealConfirmed:false,reported:false,jobs:{cook:false,baker:false},actors:Object.fromEntries(Object.entries(MOUNTAIN_HEARTH_ACTORS).map(([role,a])=>[role,{...a.home,task:0,started:false,elapsed:0}]))});
export const hearthTask=(role,s)=>MOUNTAIN_HEARTH_TASKS[role]?.[s.actors[role]?.task]||null;
export const hearthActorMoving=(role,s)=>Boolean(s.jobs[role]&&hearthTask(role,s)&&!s.actors[role].started);
export const hearthWorkComplete=s=>Object.keys(MOUNTAIN_HEARTH_ACTORS).every(role=>s.jobs[role]&&s.actors[role].task===MOUNTAIN_HEARTH_TASKS[role].length);
export function hearthLedger(s){
 const c=s.actors.cook.task,b=s.actors.baker.task,served=Math.max(0,Math.min(4,c-6));
 const usedCookFuel=Number(c>=3||c===2&&s.actors.cook.started),usedBakerFuel=Number(b>=4||b===3&&s.actors.baker.started);
 return {rawReserve:c<1?8:4,rawCarried:c===1?4:0,potRaw:c===2?4:0,potCooked:c>=3&&c<5?4:0,trayFood:c>=5&&c<10?4-served:0,served,flourReserve:b<1?2:1,flourCarried:b===1?1:0,dough:b===2?1:0,ovenDough:b===3?1:0,bakerBread:b===4?4:0,rackBread:b>=5&&c<6?4:0,trayBread:c>=6&&c<10?4-served:0,woodReserve:2-usedCookFuel-usedBakerFuel,woodUsed:usedCookFuel+usedBakerFuel,tray:c>=4&&c<11?'carried':'table'};
}
const exact=(v,keys)=>Boolean(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===keys.slice().sort().join(','));
export function validateMountainHearthWork(value){
 if(value===undefined)return freshMountainHearthWork();
 const fail=()=>{throw new Error('This shared-meal work record is invalid. Your current game has not changed.');};
 if(!exact(value,Object.keys(freshMountainHearthWork()))||value.version!==1||!['idle','await-revision','await-plan','working','await-confirmation','await-report','reported'].includes(value.phase)||['requested','morningRest','revised','planConfirmed','mealConfirmed','reported'].some(k=>typeof value[k]!=='boolean')||!exact(value.jobs,['cook','baker'])||!exact(value.actors,['cook','baker']))fail();
 const s=structuredClone(value),occupied=new Set();
 for(const[role,a]of Object.entries(s.actors)){
  const home=MOUNTAIN_HEARTH_ACTORS[role].home,t=hearthTask(role,s);
  if(typeof s.jobs[role]!=='boolean'||!exact(a,['map','x','y','dir','task','started','elapsed'])||!Number.isInteger(a.task)||a.task<0||a.task>MOUNTAIN_HEARTH_TASKS[role].length||typeof a.started!=='boolean'||!Number.isInteger(a.elapsed)||a.elapsed<0||!['up','down','left','right'].includes(a.dir)||hearthBlocked(a.map,a.x,a.y))fail();
  if(role==='baker'&&a.map!=='hearthbakery'||role==='cook'&&!['hearthkitchen','hearthpantry','hearthbakery','hearthlane'].includes(a.map))fail();
  if(spaces[a.map].people.some(p=>!HEARTH_DYNAMIC_IDS.includes(p.id)&&p.x===a.x&&p.y===a.y))fail();
  const key=a.map+':'+a.x+','+a.y;if(occupied.has(key))fail();occupied.add(key);
  if(!s.jobs[role]&&(a.task!==0||!hearthSame(a,home)||a.started||a.elapsed))fail();
  if(!t&&(!s.jobs[role]||!hearthSame(a,home)||a.started||a.elapsed))fail();
  if(a.started&&(!t?.duration||!hearthSame(a,t.goal)||a.elapsed>=t.duration)||!a.started&&a.elapsed!==0)fail();
 }
 const c=s.actors.cook.task,b=s.actors.baker.task;if(c>=6&&b<5||s.actors.cook.started&&hearthTask('cook',s)?.id.startsWith('serve-')&&b<5)fail();
 const ledger=hearthLedger(s);
 if(ledger.rawReserve+ledger.rawCarried+ledger.potRaw+ledger.potCooked+ledger.trayFood+ledger.served!==8||ledger.flourReserve+ledger.flourCarried+ledger.dough+ledger.ovenDough+Number(ledger.bakerBread+ledger.rackBread+ledger.trayBread+ledger.served>0)!==2||ledger.woodReserve<0||ledger.woodReserve+ledger.woodUsed!==2)fail();
 if(s.phase==='idle'){
  if(s.requested||s.initialMeal!==null||s.meal!==null||s.morningRest||s.revised||s.planConfirmed||s.mealConfirmed||s.reported||s.jobs.cook||s.jobs.baker)fail();return s;
 }
 if(!s.requested||!['breakfast','lunch'].includes(s.initialMeal)||!s.morningRest||s.meal!==(s.revised?'supper':s.initialMeal))fail();
 if(s.revised!==!['await-revision'].includes(s.phase)||s.planConfirmed!==['working','await-confirmation','await-report','reported'].includes(s.phase)||s.mealConfirmed!==['await-report','reported'].includes(s.phase)||s.reported!==(s.phase==='reported'))fail();
 if(!s.planConfirmed&&(s.jobs.cook||s.jobs.baker))fail();
 if(['await-confirmation','await-report','reported'].includes(s.phase)&&!hearthWorkComplete(s)||s.phase==='working'&&hearthWorkComplete(s))fail();
 return s;
}
export const hearthPortals=map=>spaces[map]?.objects.flatMap(o=>[...(o.warp?[{map,x:o.x,y:o.y,dir:o.warp.dir,warp:{...o.warp}}]:[]),...(o.doors||[]).map(d=>({map,x:d.x,y:d.y,dir:'up',warp:{to:d.to,x:d.ax,y:d.ay,dir:d.dir}}))])||[];
export function hearthRoute(role,s){
 const a=s.actors[role],goal=hearthTask(role,s)?.goal;if(!goal)throw new Error('No current meal task.');if(a.map===goal.map)return {...goal};
 const q=[[a.map,[]]],seen=new Set([a.map]);for(let i=0;i<q.length;i++){const[map,path]=q[i];if(map===goal.map)return path[0];for(const p of hearthPortals(map))if(spaces[p.warp.to]&&!seen.has(p.warp.to)){seen.add(p.warp.to);q.push([p.warp.to,[...path,p]]);}}
 throw new Error('No authored meal-work route.');
}
export function hearthMovement(s,e){
 if(!Object.hasOwn(MOUNTAIN_HEARTH_ACTORS,e.role)||!hearthActorMoving(e.role,s))return null;
 const a=s.actors[e.role],p={map:e.map,x:e.x,y:e.y,dir:e.dir};if(hearthBlocked(p.map,p.x,p.y)||!['up','down','left','right'].includes(p.dir))return null;
 if(e.type==='worker-step'){
  const dx=p.x-a.x,dy=p.y-a.y;if(p.map!==a.map||Math.abs(dx)+Math.abs(dy)>1||dx&&p.dir!==(dx<0?'left':'right')||dy&&p.dir!==(dy<0?'up':'down')||!dx&&!dy&&p.dir===a.dir)return null;
 }else if(e.type==='worker-warp'){
  const portal=hearthRoute(e.role,s),w=portal.warp;if(!w||!hearthSame(a,portal)||p.map!==w.to||p.x!==w.x||p.y!==w.y||p.dir!==w.dir)return null;
 }else return null;
 return p;
}
export const hearthTaskReady=(role,s)=>hearthTask(role,s)?.id!=='collect-bread'||s.actors.baker.task>=5;
export function applyMountainHearthWorkEvent(current,e){
 if(!e)return false;const s=structuredClone(current);let changed=false;
 if(e.type==='record-requests'&&s.phase==='idle'&&['breakfast','lunch'].includes(e.meal)){s.requested=true;s.morningRest=true;s.initialMeal=e.meal;s.meal=e.meal;s.phase='await-revision';changed=true;}
 if(e.type==='revise-plan'&&s.phase==='await-revision'){s.revised=true;s.meal='supper';s.phase='await-plan';changed=true;}
 if(e.type==='confirm-plan'&&s.phase==='await-plan'){s.planConfirmed=true;s.phase='working';changed=true;}
 if(e.type==='start-job'&&s.phase==='working'&&Object.hasOwn(s.jobs,e.role)&&!s.jobs[e.role]){s.jobs[e.role]=true;changed=true;}
 if(['worker-step','worker-warp'].includes(e.type)){const p=hearthMovement(s,e);if(p){Object.assign(s.actors[e.role],p);changed=true;}}
 if(e.type==='worker-arrived'&&Object.hasOwn(s.jobs,e.role)&&hearthActorMoving(e.role,s)&&hearthSame(s.actors[e.role],hearthTask(e.role,s).goal)&&hearthTaskReady(e.role,s)){
  const a=s.actors[e.role],t=hearthTask(e.role,s);if(t.duration)a.started=true;else a.task++;changed=true;
 }
 if(e.type==='worker-work'&&Object.hasOwn(s.jobs,e.role)&&s.jobs[e.role]&&s.actors[e.role].started&&Number.isInteger(e.delta)&&e.delta>0&&e.delta<=50){
  const a=s.actors[e.role],t=hearthTask(e.role,s);a.elapsed+=e.delta;if(a.elapsed>=t.duration){a.task++;a.started=false;a.elapsed=0;}changed=true;
 }
 if(hearthWorkComplete(s)&&s.phase==='working')s.phase='await-confirmation';
 if(e.type==='confirm-meal'&&s.phase==='await-confirmation'){s.mealConfirmed=true;s.phase='await-report';changed=true;}
 if(e.type==='report-meal'&&s.phase==='await-report'){s.reported=true;s.phase='reported';changed=true;}
 if(!changed)return false;try{Object.assign(current,validateMountainHearthWork(s));return true;}catch{return false;}
}
