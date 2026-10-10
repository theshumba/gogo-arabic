// Finite fictional repair work. Prefixes conserve materials; this leaf grants no learning.
import {MOUNTAIN_SHELTER_SPACES as spaces} from './mountainShelterPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
const home=(map,id)=>{const p=spaces[map].people.find(p=>p.id===id);return {map,x:p.x,y:p.y,dir:p.dir};};
export const MOUNTAIN_SHELTER_ACTORS={cloth:{person:'shelterrahatclothmaker',home:home('sheltercloth','shelterrahatclothmaker')},carpentry:{person:'shelterimadcarpenter',home:home('shelterrepair','shelterimadcarpenter')}};
const task=(id,map,x,y,dir='up',duration=0)=>({id,goal:{map,x,y,dir},duration});
export const MOUNTAIN_SHELTER_TASKS={
 cloth:[task('collect-first-panel','sheltercloth',12,12),task('sew-curtain','sheltercloth',12,18,'up',1800),task('collect-curtain','sheltercloth',12,18),task('install-curtain','shelterlane',37,27,'up',800),task('collect-second-panel','sheltercloth',12,12),task('collect-patch','sheltercloth',20,12),task('sew-cover','sheltercloth',20,18,'up',1800),task('collect-cover','sheltercloth',20,18),task('install-cover','sheltercovered',34,28,'up',800),task('return-sewing-tools','sheltercloth',27,10,'up',400),task('return-home','sheltercloth',17,14)],
 carpentry:[task('collect-first-board','shelterrepair',8,12),task('collect-first-fasteners','shelterrepair',16,12),task('fit-bench','shelterrepair',8,19,'up',1800),task('collect-bench','shelterrepair',8,19),task('place-bench','shelterlane',37,27,'up',600),task('collect-second-board','shelterrepair',8,12),task('collect-second-fasteners','shelterrepair',16,12),task('fit-shelf','shelterrepair',16,19,'up',1800),task('collect-shelf','shelterrepair',16,19),task('place-shelf','sheltercovered',34,28,'up',600),task('return-carpentry-tools','shelterrepair',25,13,'up',400),task('return-home','shelterrepair',14,15)],
};
export const SHELTER_DYNAMIC_IDS=Object.values(MOUNTAIN_SHELTER_ACTORS).map(a=>a.person);
export const shelterAt=(a,b)=>Boolean(a&&b&&['map','x','y'].every(k=>a[k]===b[k]));
export const shelterSame=(a,b)=>shelterAt(a,b)&&a.dir===b.dir;
export const shelterBlocked=(map,x,y)=>!Object.hasOwn(spaces,map)||nativeSpaceBlocked(spaces[map],x,y);
export const freshMountainShelterWork=()=>({version:1,phase:'idle',variant:null,suppliesReserved:false,quietChecked:false,dryChecked:false,assignmentsCorrected:false,oldAssignmentKept:false,promiseKept:false,reported:false,jobs:{cloth:false,carpentry:false},actors:Object.fromEntries(Object.entries(MOUNTAIN_SHELTER_ACTORS).map(([role,a])=>[role,{...a.home,task:0,started:false,elapsed:0}]))});
export const shelterTask=(role,s)=>MOUNTAIN_SHELTER_TASKS[role]?.[s.actors[role]?.task]||null;
export const shelterActorMoving=(role,s)=>Boolean(s.jobs[role]&&shelterTask(role,s)&&!s.actors[role].started);
export const shelterWorkComplete=s=>Object.keys(MOUNTAIN_SHELTER_ACTORS).every(role=>s.jobs[role]&&s.actors[role].task===MOUNTAIN_SHELTER_TASKS[role].length);
export function shelterLedger(s){
 const c=s.actors.cloth.task,b=s.actors.carpentry.task,quietVisitor=s.variant==='rana-quiet'?'rana':'sami',dryVisitor=quietVisitor==='sami'?'rana':'sami';
 const curtain=c<1?'unmade':c===1?'material':c===2?'bench':c===3?'carried':'quiet-bay';
 const cover=c<5?'unmade':c<7?'material':c===7?'bench':c===8?'carried':'dry-bay';
 const bench=b<1?'unmade':b<3?'material':b===3?'bench':b===4?'carried':'quiet-bay';
 const shelf=b<6?'unmade':b<8?'material':b===8?'bench':b===9?'carried':'dry-bay';
 return {clothStock:3-Number(c>=1)-Number(c>=5),patchStock:2-Number(c>=6),boardStock:4-Number(b>=1)-Number(b>=6),fastenerStock:6-2*Number(b>=2)-2*Number(b>=7),clothAllocated:s.suppliesReserved?2:0,boardsAllocated:s.suppliesReserved?2:0,curtain,cover,bench,shelf,patch:c<6?'stock':c===6?'carried':'cover',benchFasteners:b<2?'stock':b===2?'carried':'bench',shelfFasteners:b<7?'stock':b===7?'carried':'shelf',sewingTools:s.jobs.cloth&&c<10?'worker':'table',carpentryTools:s.jobs.carpentry&&b<11?'worker':'table',quietPrepared:curtain==='quiet-bay'&&bench==='quiet-bay',dryPrepared:cover==='dry-bay'&&shelf==='dry-bay',quietVisitor,dryVisitor,oldAssignment:{quiet:dryVisitor,dry:quietVisitor},assignment:s.assignmentsCorrected?{quiet:quietVisitor,dry:dryVisitor}:{quiet:dryVisitor,dry:quietVisitor},oldAssignmentKept:s.oldAssignmentKept};
}
const exact=(v,keys)=>Boolean(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===keys.slice().sort().join(','));
const phases=['idle','await-reservation','working','await-checks','await-correction','await-promise','await-report','reported'];
export function validateMountainShelterWork(value){
 if(value===undefined)return freshMountainShelterWork();
 const fail=()=>{throw new Error('This shelter workshop record is invalid. Your current game has not changed.');};
 const flags=['suppliesReserved','quietChecked','dryChecked','assignmentsCorrected','oldAssignmentKept','promiseKept','reported'];
 if(!exact(value,Object.keys(freshMountainShelterWork()))||value.version!==1||!phases.includes(value.phase)||flags.some(k=>typeof value[k]!=='boolean')||!exact(value.jobs,Object.keys(MOUNTAIN_SHELTER_ACTORS))||!exact(value.actors,Object.keys(MOUNTAIN_SHELTER_ACTORS)))fail();
 const s=structuredClone(value),occupied=new Set();
 for(const[role,a]of Object.entries(s.actors)){
  const home=MOUNTAIN_SHELTER_ACTORS[role].home,t=shelterTask(role,s);
  if(typeof s.jobs[role]!=='boolean'||!exact(a,['map','x','y','dir','task','started','elapsed'])||!Number.isInteger(a.task)||a.task<0||a.task>MOUNTAIN_SHELTER_TASKS[role].length||typeof a.started!=='boolean'||!Number.isInteger(a.elapsed)||a.elapsed<0||!['up','down','left','right'].includes(a.dir)||shelterBlocked(a.map,a.x,a.y))fail();
  if(!['sheltercourt','shelterlane','sheltercovered',role==='cloth'?'sheltercloth':'shelterrepair'].includes(a.map)||spaces[a.map].people.some(p=>!SHELTER_DYNAMIC_IDS.includes(p.id)&&shelterAt({...p,map:a.map},a)))fail();
  const key=a.map+':'+a.x+','+a.y;if(occupied.has(key))fail();occupied.add(key);
  if(!s.jobs[role]&&(a.task!==0||!shelterSame(a,home)||a.started||a.elapsed))fail();
  if(!t&&(!s.jobs[role]||!shelterSame(a,home)||a.started||a.elapsed))fail();
  if(a.started&&(!t?.duration||!shelterSame(a,t.goal)||a.elapsed>=t.duration)||!a.started&&a.elapsed!==0)fail();
 }
 const index=phases.indexOf(s.phase);
 if(index===0){if(s.variant!==null||flags.some(k=>s[k])||Object.values(s.jobs).some(Boolean))fail();return s;}
 if(!['sami-quiet','rana-quiet'].includes(s.variant)||s.suppliesReserved!==(index>=2)||s.assignmentsCorrected!==(index>=5)||s.oldAssignmentKept!==(index>=5)||s.promiseKept!==(index>=6)||s.reported!==(index===7))fail();
 if(index<2&&Object.values(s.jobs).some(Boolean)||index>=3&&!shelterWorkComplete(s)||index===2&&shelterWorkComplete(s))fail();
 if(index<3&&(s.quietChecked||s.dryChecked)||index===3&&s.quietChecked&&s.dryChecked||index>=4&&(!s.quietChecked||!s.dryChecked))fail();
 const l=shelterLedger(s);
 if(l.clothStock+Number(l.curtain!=='unmade')+Number(l.cover!=='unmade')!==3||l.boardStock+Number(l.bench!=='unmade')+Number(l.shelf!=='unmade')!==4||l.patchStock+Number(l.patch!=='stock')!==2||l.fastenerStock+2*Number(l.benchFasteners!=='stock')+2*Number(l.shelfFasteners!=='stock')!==6)fail();
 return s;
}
export const shelterPortals=map=>spaces[map]?.objects.flatMap(o=>[...(o.warp?[{map,x:o.x,y:o.y,dir:o.warp.dir,warp:{...o.warp}}]:[]),...(o.doors||[]).map(d=>({map,x:d.x,y:d.y,dir:'up',warp:{to:d.to,x:d.ax,y:d.ay,dir:d.dir}}))])||[];
export function shelterRoute(role,s){
 const a=s.actors[role],goal=shelterTask(role,s)?.goal;if(!goal)throw new Error('No current shelter task.');if(a.map===goal.map)return {...goal};
 const q=[[a.map,[]]],seen=new Set([a.map]);for(let i=0;i<q.length;i++){const[map,path]=q[i];if(map===goal.map)return path[0];for(const p of shelterPortals(map))if(spaces[p.warp.to]&&!seen.has(p.warp.to)){seen.add(p.warp.to);q.push([p.warp.to,[...path,p]]);}}
 throw new Error('No authored shelter-work route.');
}
export function shelterMovement(s,e){
 if(!Object.hasOwn(MOUNTAIN_SHELTER_ACTORS,e.role)||!shelterActorMoving(e.role,s))return null;
 const a=s.actors[e.role],p={map:e.map,x:e.x,y:e.y,dir:e.dir};if(shelterBlocked(p.map,p.x,p.y)||!['up','down','left','right'].includes(p.dir))return null;
 if(e.type==='worker-step'){
  const dx=p.x-a.x,dy=p.y-a.y;if(p.map!==a.map||Math.abs(dx)+Math.abs(dy)>1||dx&&p.dir!==(dx<0?'left':'right')||dy&&p.dir!==(dy<0?'up':'down')||!dx&&!dy&&p.dir===a.dir)return null;
 }else if(e.type==='worker-warp'){
  const portal=shelterRoute(e.role,s),w=portal.warp;if(!w||!shelterSame(a,portal)||p.map!==w.to||p.x!==w.x||p.y!==w.y||p.dir!==w.dir)return null;
 }else return null;
 return p;
}
export function applyMountainShelterWorkEvent(current,e){
 if(!e)return false;const s=structuredClone(current);let changed=false;
 if(e.type==='record-requests'&&s.phase==='idle'&&['sami-quiet','rana-quiet'].includes(e.variant)){s.variant=e.variant;s.phase='await-reservation';changed=true;}
 if(e.type==='reserve-supplies'&&s.phase==='await-reservation'){s.suppliesReserved=true;s.phase='working';changed=true;}
 if(e.type==='start-job'&&s.phase==='working'&&Object.hasOwn(s.jobs,e.role)&&!s.jobs[e.role]){s.jobs[e.role]=true;changed=true;}
 if(['worker-step','worker-warp'].includes(e.type)){const p=shelterMovement(s,e);if(p){Object.assign(s.actors[e.role],p);changed=true;}}
 if(e.type==='worker-arrived'&&Object.hasOwn(s.jobs,e.role)&&shelterActorMoving(e.role,s)&&shelterSame(s.actors[e.role],shelterTask(e.role,s).goal)){
  const a=s.actors[e.role],t=shelterTask(e.role,s);if(t.duration)a.started=true;else a.task++;changed=true;
 }
 if(e.type==='worker-work'&&Object.hasOwn(s.jobs,e.role)&&s.jobs[e.role]&&s.actors[e.role].started&&Number.isInteger(e.delta)&&e.delta>0&&e.delta<=50){
  const a=s.actors[e.role],t=shelterTask(e.role,s);a.elapsed+=e.delta;if(a.elapsed>=t.duration){a.task++;a.started=false;a.elapsed=0;}changed=true;
 }
 if(shelterWorkComplete(s)&&s.phase==='working')s.phase='await-checks';
 if(e.type==='check-place'&&s.phase==='await-checks'&&['quiet','dry'].includes(e.place)&&!s[e.place+'Checked']){s[e.place+'Checked']=true;if(s.quietChecked&&s.dryChecked)s.phase='await-correction';changed=true;}
 if(e.type==='correct-assignments'&&s.phase==='await-correction'){s.assignmentsCorrected=true;s.oldAssignmentKept=true;s.phase='await-promise';changed=true;}
 if(e.type==='keep-promise'&&s.phase==='await-promise'){s.promiseKept=true;s.phase='await-report';changed=true;}
 if(e.type==='report-work'&&s.phase==='await-report'){s.reported=true;s.phase='reported';changed=true;}
 if(!changed)return false;try{Object.assign(current,validateMountainShelterWork(s));return true;}catch{return false;}
}
