// Conserved fictional observations and two vessels. This leaf grants no learning or reward.
import {MOUNTAIN_WEATHER_SPACES as spaces} from './mountainWeatherPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
const home=(map,id)=>{const p=spaces[map].people.find(p=>p.id===id);return {map,x:p.x,y:p.y,dir:p.dir};};
export const MOUNTAIN_WEATHER_ACTORS={tools:{person:'weatherlamiatools',home:home('weatherinstruments','weatherlamiatools')},observer:{person:'weatherazizobserver',home:home('weatherlookout','weatherazizobserver')},messenger:{person:'weatherbushramessenger',home:home('weatherrelay','weatherbushramessenger')}};
const task=(id,map,x,y,dir='up',duration=0)=>({id,goal:{map,x,y,dir},duration});
export const MOUNTAIN_WEATHER_TASKS={
 tools:[task('collect-west-vessel','weatherinstruments',13,13),task('read-west-vessel','weatherinstruments',8,11,'up',1600),task('return-west-vessel','weatherinstruments',13,13),task('collect-east-vessel','weatherinstruments',20,13),task('read-east-vessel','weatherinstruments',8,11,'up',1600),task('return-east-vessel','weatherinstruments',20,13),task('return-home','weatherinstruments',17,15,'left')],
 observer:[task('inspect-west','weatherlookout',23,25,'up',1400),task('record-west','weatherlookout',38,26,'up',600),task('inspect-east','weatherlookout',54,25,'up',1400),task('record-east','weatherlookout',43,26,'up',600),task('return-home','weatherlookout',40,27)],
 messenger:[task('collect-west-note','weatherlookout',38,26),task('deliver-west-note','weatherrelay',6,10,'up',600),task('collect-east-note','weatherlookout',43,26),task('deliver-east-note','weatherrelay',19,10,'up',600),task('return-home','weatherrelay',13,16)],
};
export const WEATHER_DYNAMIC_IDS=Object.values(MOUNTAIN_WEATHER_ACTORS).map(a=>a.person);
export const weatherAt=(a,b)=>Boolean(a&&b&&['map','x','y'].every(k=>a[k]===b[k]));
export const weatherSame=(a,b)=>weatherAt(a,b)&&a.dir===b.dir;
export const weatherBlocked=(map,x,y)=>!Object.hasOwn(spaces,map)||nativeSpaceBlocked(spaces[map],x,y);
export const freshMountainWeatherWork=()=>({version:1,phase:'idle',variant:null,comparisonChecked:false,recordCorrected:false,oldRecordKept:false,uncertaintyAcknowledged:false,routeAgreed:false,reported:false,jobs:{tools:false,observer:false,messenger:false},actors:Object.fromEntries(Object.entries(MOUNTAIN_WEATHER_ACTORS).map(([role,a])=>[role,{...a.home,task:0,started:false,elapsed:0}]))});
export const weatherTask=(role,s)=>MOUNTAIN_WEATHER_TASKS[role]?.[s.actors[role]?.task]||null;
export const weatherActorMoving=(role,s)=>Boolean(s.jobs[role]&&weatherTask(role,s)&&!s.actors[role].started);
export const weatherWorkComplete=s=>Object.keys(MOUNTAIN_WEATHER_ACTORS).every(role=>s.jobs[role]&&s.actors[role].task===MOUNTAIN_WEATHER_TASKS[role].length);
export function weatherLedger(s){
 const t=s.actors.tools.task,o=s.actors.observer.task,m=s.actors.messenger.task;
 const wetSide=s.variant==='west-wet'?'west':'east',westWritten=o>=2,eastWritten=o>=4;
 const westNote=m>=2?'relay':m===1?'carried':westWritten?'lookout':'unwritten',eastNote=m>=4?'relay':m===3?'carried':eastWritten?'lookout':'unwritten';
 return {westVessel:t>=1&&t<3?'carried':'table',eastVessel:t>=4&&t<6?'carried':'table',wetSide,frostSide:wetSide==='west'?'east':'west',waterUnits:1,westRead:t>=2,eastRead:t>=5,westObserved:o>=1,eastObserved:o>=3,westWritten,eastWritten,westNote,eastNote,delivered:Number(m>=2)+Number(m>=4),oldExpectation:'both-clear',oldRecordKept:s.oldRecordKept,recordCorrected:s.recordCorrected};
}
const exact=(v,keys)=>Boolean(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===keys.slice().sort().join(','));
export function validateMountainWeatherWork(value){
 if(value===undefined)return freshMountainWeatherWork();
 const fail=()=>{throw new Error('This weather observation record is invalid. Your current game has not changed.');};
 const fresh=freshMountainWeatherWork(),phases=['idle','working','await-comparison','await-correction','await-plan','await-report','reported'];
 if(!exact(value,Object.keys(fresh))||value.version!==1||!phases.includes(value.phase)||['comparisonChecked','recordCorrected','oldRecordKept','uncertaintyAcknowledged','routeAgreed','reported'].some(k=>typeof value[k]!=='boolean')||!exact(value.jobs,Object.keys(MOUNTAIN_WEATHER_ACTORS))||!exact(value.actors,Object.keys(MOUNTAIN_WEATHER_ACTORS)))fail();
 const s=structuredClone(value),occupied=new Set();
 for(const[role,a]of Object.entries(s.actors)){
  const home=MOUNTAIN_WEATHER_ACTORS[role].home,t=weatherTask(role,s);
  if(typeof s.jobs[role]!=='boolean'||!exact(a,['map','x','y','dir','task','started','elapsed'])||!Number.isInteger(a.task)||a.task<0||a.task>MOUNTAIN_WEATHER_TASKS[role].length||typeof a.started!=='boolean'||!Number.isInteger(a.elapsed)||a.elapsed<0||!['up','down','left','right'].includes(a.dir)||weatherBlocked(a.map,a.x,a.y))fail();
  if(role==='tools'&&a.map!=='weatherinstruments'||role==='observer'&&a.map!=='weatherlookout'||role==='messenger'&&!['weatherrelay','weatherridge','weatherlookout'].includes(a.map))fail();
  if(spaces[a.map].people.some(p=>!WEATHER_DYNAMIC_IDS.includes(p.id)&&p.x===a.x&&p.y===a.y))fail();
  const key=a.map+':'+a.x+','+a.y;if(occupied.has(key))fail();occupied.add(key);
  if(!s.jobs[role]&&(a.task!==0||!weatherSame(a,home)||a.started||a.elapsed))fail();
  if(!t&&(!s.jobs[role]||!weatherSame(a,home)||a.started||a.elapsed))fail();
  if(a.started&&(!t?.duration||!weatherSame(a,t.goal)||a.elapsed>=t.duration)||!a.started&&a.elapsed!==0)fail();
 }
 const o=s.actors.observer.task,m=s.actors.messenger.task;
 if(m>=1&&o<2||m>=3&&o<4)fail();
 const flags=['comparisonChecked','recordCorrected','oldRecordKept','uncertaintyAcknowledged','routeAgreed','reported'];
 if(s.phase==='idle'){
  if(s.variant!==null||flags.some(k=>s[k])||Object.values(s.jobs).some(Boolean))fail();return s;
 }
 if(!['east-wet','west-wet'].includes(s.variant))fail();
 const index=phases.indexOf(s.phase);
 if(s.comparisonChecked!==(index>=3)||s.recordCorrected!==(index>=4)||s.oldRecordKept!==(index>=4)||s.uncertaintyAcknowledged!==(index>=5)||s.routeAgreed!==(index>=5)||s.reported!==(index===6))fail();
 if(index>=2&&!weatherWorkComplete(s)||s.phase==='working'&&weatherWorkComplete(s))fail();
 const ledger=weatherLedger(s);
 if(Number(ledger.westVessel==='table')+Number(ledger.westVessel==='carried')!==1||Number(ledger.eastVessel==='table')+Number(ledger.eastVessel==='carried')!==1||ledger.delivered>2)fail();
 return s;
}
export const weatherPortals=map=>spaces[map]?.objects.flatMap(o=>[...(o.warp?[{map,x:o.x,y:o.y,dir:o.warp.dir,warp:{...o.warp}}]:[]),...(o.doors||[]).map(d=>({map,x:d.x,y:d.y,dir:'up',warp:{to:d.to,x:d.ax,y:d.ay,dir:d.dir}}))])||[];
export function weatherRoute(role,s){
 const a=s.actors[role],goal=role==='messenger'&&!weatherTaskReady(role,s)?{map:'weatherlookout',x:36,y:28,dir:'up',waiting:true}:weatherTask(role,s)?.goal;if(!goal)throw new Error('No current observation task.');if(a.map===goal.map)return {...goal};
 const q=[[a.map,[]]],seen=new Set([a.map]);for(let i=0;i<q.length;i++){const[map,path]=q[i];if(map===goal.map)return path[0];for(const p of weatherPortals(map))if(spaces[p.warp.to]&&!seen.has(p.warp.to)){seen.add(p.warp.to);q.push([p.warp.to,[...path,p]]);}}
 throw new Error('No authored observation-work route.');
}
export function weatherMovement(s,e){
 if(!Object.hasOwn(MOUNTAIN_WEATHER_ACTORS,e.role)||!weatherActorMoving(e.role,s))return null;
 const a=s.actors[e.role],p={map:e.map,x:e.x,y:e.y,dir:e.dir};if(weatherBlocked(p.map,p.x,p.y)||!['up','down','left','right'].includes(p.dir))return null;
 if(e.type==='worker-step'){
  const dx=p.x-a.x,dy=p.y-a.y;if(p.map!==a.map||Math.abs(dx)+Math.abs(dy)>1||dx&&p.dir!==(dx<0?'left':'right')||dy&&p.dir!==(dy<0?'up':'down')||!dx&&!dy&&p.dir===a.dir)return null;
 }else if(e.type==='worker-warp'){
  const portal=weatherRoute(e.role,s),w=portal.warp;if(!w||!weatherSame(a,portal)||p.map!==w.to||p.x!==w.x||p.y!==w.y||p.dir!==w.dir)return null;
 }else return null;
 return p;
}
export const weatherTaskReady=(role,s)=>role!=='messenger'||s.actors.messenger.task!==0&&s.actors.messenger.task!==2||s.actors.observer.task>=(s.actors.messenger.task===0?2:4);
export function applyMountainWeatherWorkEvent(current,e){
 if(!e)return false;const s=structuredClone(current);let changed=false;
 if(e.type==='request-comparison'&&s.phase==='idle'&&['east-wet','west-wet'].includes(e.variant)){s.variant=e.variant;s.phase='working';changed=true;}
 if(e.type==='start-job'&&s.phase==='working'&&Object.hasOwn(s.jobs,e.role)&&!s.jobs[e.role]){s.jobs[e.role]=true;changed=true;}
 if(['worker-step','worker-warp'].includes(e.type)){const p=weatherMovement(s,e);if(p){Object.assign(s.actors[e.role],p);changed=true;}}
 if(e.type==='worker-arrived'&&Object.hasOwn(s.jobs,e.role)&&weatherActorMoving(e.role,s)&&weatherSame(s.actors[e.role],weatherTask(e.role,s).goal)&&weatherTaskReady(e.role,s)){
  const a=s.actors[e.role],t=weatherTask(e.role,s);if(t.duration)a.started=true;else a.task++;changed=true;
 }
 if(e.type==='worker-work'&&Object.hasOwn(s.jobs,e.role)&&s.jobs[e.role]&&s.actors[e.role].started&&Number.isInteger(e.delta)&&e.delta>0&&e.delta<=50){
  const a=s.actors[e.role],t=weatherTask(e.role,s);a.elapsed+=e.delta;if(a.elapsed>=t.duration){a.task++;a.started=false;a.elapsed=0;}changed=true;
 }
 if(weatherWorkComplete(s)&&s.phase==='working')s.phase='await-comparison';
 if(e.type==='check-comparison'&&s.phase==='await-comparison'){s.comparisonChecked=true;s.phase='await-correction';changed=true;}
 if(e.type==='correct-record'&&s.phase==='await-correction'){s.recordCorrected=true;s.oldRecordKept=true;s.phase='await-plan';changed=true;}
 if(e.type==='agree-route'&&s.phase==='await-plan'){s.uncertaintyAcknowledged=true;s.routeAgreed=true;s.phase='await-report';changed=true;}
 if(e.type==='report-route'&&s.phase==='await-report'){s.reported=true;s.phase='reported';changed=true;}
 if(!changed)return false;try{Object.assign(current,validateMountainWeatherWork(s));return true;}catch{return false;}
}
