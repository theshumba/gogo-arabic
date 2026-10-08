import {BEDOUIN_WEAVERS_SPACES as spaces,BEDOUIN_WEAVERS_STATIONS as stations} from './bedouinWeaversPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';

export const WEAVERS_ORDERS={stripes:{material:'wool',colour:'blue',bundles:2},checks:{material:'cotton',colour:'red',bundles:1}};
export const WEAVERS_WEAVE_END=12,WEAVERS_DRY_END=4;
const phases=['idle','fetch-thread','thread-return','fetch-dye','dye-return','weave','cloth-ready','carry-cloth','drying','await-inspection','collect-output','bring-output','return-report','reported'];
const moving=['fetch-thread','thread-return','fetch-dye','dye-return','carry-cloth','bring-output','return-report','reported'];
const outputs={ 'cloth-ready':'on-loom','carry-cloth':'carried',drying:'drying','await-inspection':'dry','collect-output':'dry','bring-output':'carried','return-report':'displayed',reported:'displayed'};
export const freshBedouinWeaversWork=()=>({version:1,phase:'idle',design:null,maker:{...stations.weaver.home},stock:{wool:2,cotton:2,red:2,blue:2},taken:{thread:0,dye:0},delivered:{thread:0,dye:0},cargo:null,progress:0,dryProgress:0,workMinute:null,dryMinute:null,output:null,inspected:false,reported:false});
export const weaversSame=(a,b)=>Boolean(a&&b&&['map','x','y','dir'].every(k=>a[k]===b[k]));
export const weaversAt=(a,b)=>Boolean(a&&b&&['map','x','y'].every(k=>a[k]===b[k]));
export const weaversTerrainBlocked=(map,x,y)=>!spaces[map]||nativeSpaceBlocked(spaces[map],x,y);
export function validateBedouinWeaversMaker(p){
 const fail=()=>{throw new Error('This weaver position is invalid. Your current game has not changed.');};
 if(!p||!['weaverscourt','clothshelter','dyestore','dyerslane'].includes(p.map)||!['up','down','left','right'].includes(p.dir)||weaversTerrainBlocked(p.map,p.x,p.y))fail();
 if(spaces[p.map].people.some(n=>n.id!==stations.weaver.person&&n.x===p.x&&n.y===p.y))fail();
 return {map:p.map,x:p.x,y:p.y,dir:p.dir};
}
const keys=(value,expected)=>Boolean(value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).sort().join(',')===expected.slice().sort().join(','));
const integer=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
export function validateBedouinWeaversWork(value){
 if(value===undefined)return freshBedouinWeaversWork();
 const fail=()=>{throw new Error('This weaving work record is invalid. Your current game has not changed.');};
 if(!keys(value,Object.keys(freshBedouinWeaversWork()))||value.version!==1||!phases.includes(value.phase)||value.design!==null&&!Object.hasOwn(WEAVERS_ORDERS,value.design))fail();
 const s=structuredClone(value);s.maker=validateBedouinWeaversMaker(value.maker);
 if(!keys(s.stock,['wool','cotton','red','blue'])||!Object.values(s.stock).every(n=>integer(n,2))||!keys(s.taken,['thread','dye'])||!keys(s.delivered,['thread','dye']))fail();
 if(!integer(s.taken.thread,2)||!integer(s.taken.dye,1)||!integer(s.delivered.thread,s.taken.thread)||!integer(s.delivered.dye,s.taken.dye)||!integer(s.progress,WEAVERS_WEAVE_END)||!integer(s.dryProgress,WEAVERS_DRY_END))fail();
 if(![null,'thread','dye','cloth'].includes(s.cargo)||typeof s.inspected!=='boolean'||typeof s.reported!=='boolean'||![null,'on-loom','carried','drying','dry','displayed'].includes(s.output))fail();
 if([s.workMinute,s.dryMinute].some(n=>n!==null&&!integer(n,Number.MAX_SAFE_INTEGER)))fail();
 if(s.phase==='idle'){
  if(s.design!==null||s.cargo!==null||s.output!==null||s.workMinute!==null||s.dryMinute!==null||s.progress||s.dryProgress||s.inspected||s.reported||Object.values(s.taken).some(Boolean)||Object.values(s.delivered).some(Boolean)||Object.values(s.stock).some(n=>n!==2)||!weaversSame(s.maker,stations.weaver.home))fail();
  return s;
 }
 const order=WEAVERS_ORDERS[s.design];if(!order||s.taken.thread>order.bundles)fail();
 for(const[key,n]of Object.entries(s.stock)){
  const used=key===order.material?s.taken.thread:key===order.colour?s.taken.dye:0;
  if(n!==2-used)fail();
 }
 if(s.taken.thread-s.delivered.thread!==(s.cargo==='thread'?1:0)||s.taken.dye-s.delivered.dye!==(s.cargo==='dye'?1:0))fail();
 const expectedCargo=['thread-return'].includes(s.phase)?'thread':['dye-return'].includes(s.phase)?'dye':['carry-cloth','bring-output'].includes(s.phase)?'cloth':null;
 if(s.cargo!==expectedCargo||s.output!==(outputs[s.phase]??null)||s.reported!==(s.phase==='reported')||s.inspected!==['collect-output','bring-output','return-report','reported'].includes(s.phase))fail();
 if(['fetch-thread','thread-return'].includes(s.phase)){
  if(s.delivered.thread>=order.bundles||s.taken.dye||s.delivered.dye)fail();
 }else if(s.delivered.thread!==order.bundles)fail();
 if(s.phase==='fetch-dye'&&(s.taken.dye||s.delivered.dye)||s.phase==='dye-return'&&(s.taken.dye!==1||s.delivered.dye))fail();
 const beforeWork=['fetch-thread','thread-return','fetch-dye','dye-return'].includes(s.phase);
 if(beforeWork&&(s.progress||s.workMinute!==null)||!beforeWork&&(s.delivered.dye!==1||s.workMinute===null))fail();
 if(s.phase==='weave'&&s.progress>=WEAVERS_WEAVE_END||!beforeWork&&s.phase!=='weave'&&s.progress!==WEAVERS_WEAVE_END)fail();
 const afterHang=['drying','await-inspection','collect-output','bring-output','return-report','reported'].includes(s.phase);
 if(!afterHang&&(s.dryProgress||s.dryMinute!==null)||afterHang&&s.dryMinute===null||s.phase==='drying'&&s.dryProgress>=WEAVERS_DRY_END||afterHang&&s.phase!=='drying'&&s.dryProgress!==WEAVERS_DRY_END)fail();
 if(['weave','cloth-ready'].includes(s.phase)&&!weaversSame(s.maker,stations.weaver.loom)||['drying','await-inspection','collect-output'].includes(s.phase)&&!weaversSame(s.maker,stations.weaver.drying))fail();
 return s;
}
export const bedouinWeaversWorkerActive=s=>moving.includes(s.phase);
export function bedouinWeaversWorkerGoal(s){
 const t=stations.weaver;
 return ({'fetch-thread':t.thread,'thread-return':t.loom,'fetch-dye':t.dye,'dye-return':t.loom,weave:t.loom,'cloth-ready':t.loom,'carry-cloth':t.drying,drying:t.drying,'await-inspection':t.drying,'collect-output':t.drying,'bring-output':t.display,'return-report':t.report})[s.phase]||t.home;
}
export const weaversPortals=id=>spaces[id]?.objects.flatMap(o=>[
 ...(o.warp?[{map:id,x:o.x,y:o.y,dir:o.warp.dir,warp:{...o.warp}}]:[]),
 ...(o.doors||[]).map(d=>({map:id,x:d.x,y:d.y,dir:'up',warp:{to:d.to,x:d.ax,y:d.ay,dir:d.dir}})),
])||[];
export function bedouinWeaversWorkerRoute(s){
 const p=s.maker,goal=bedouinWeaversWorkerGoal(s);if(p.map===goal.map)return {...goal};
 const queue=[{map:p.map,first:null}],seen=new Set([p.map]);
 for(let i=0;i<queue.length;i++)for(const portal of weaversPortals(queue[i].map)){
  const to=portal.warp.to;if(!Object.hasOwn(spaces,to))continue;
  const first=queue[i].first||portal;if(to===goal.map)return first;
  if(!seen.has(to)){seen.add(to);queue.push({map:to,first});}
 }
 throw new Error('The weaver has no authored route to this working place.');
}
export function bedouinWeaversWorkerEvent(s,e){
 if(!bedouinWeaversWorkerActive(s)||!['worker-step','worker-warp'].includes(e.type))return null;
 const old=s.maker,p={map:e.map,x:e.x,y:e.y,dir:e.dir};
 if(e.type==='worker-step'){
  const dx=p.x-old.x,dy=p.y-old.y;
  if(p.map!==old.map||Math.abs(dx)+Math.abs(dy)>1||dx&&p.dir!==(dx<0?'left':'right')||dy&&p.dir!==(dy<0?'up':'down')||!dx&&!dy&&p.dir===old.dir)return null;
 }else{
  const route=bedouinWeaversWorkerRoute(s),w=route.warp;
  if(!w||!weaversSame(old,route)||p.map!==w.to||p.x!==w.x||p.y!==w.y||p.dir!==w.dir)return null;
 }
 try{return validateBedouinWeaversMaker(p);}catch{return null;}
}
// Only canonical physical commands reach this reducer in the eventual player journey.
export function applyBedouinWeaversWorkEvent(s,e){
 if(!e)return false;
 if(e.type==='worker-step'||e.type==='worker-warp'){
  const p=bedouinWeaversWorkerEvent(s,e);if(!p)return false;s.maker=p;return true;
 }
 const order=WEAVERS_ORDERS[s.design],t=stations.weaver;
 if(e.type==='start-production'&&s.phase==='idle'&&Object.hasOwn(WEAVERS_ORDERS,e.design)){s.design=e.design;s.phase='fetch-thread';return true;}
 if(!order)return false;
 if(e.type==='take-thread'&&s.phase==='fetch-thread'&&weaversSame(s.maker,t.thread)&&s.stock[order.material]>0){s.stock[order.material]--;s.taken.thread++;s.cargo='thread';s.phase='thread-return';return true;}
 if(e.type==='place-thread'&&s.phase==='thread-return'&&weaversSame(s.maker,t.loom)){s.delivered.thread++;s.cargo=null;s.phase=s.delivered.thread<order.bundles?'fetch-thread':'fetch-dye';return true;}
 if(e.type==='take-dye'&&s.phase==='fetch-dye'&&weaversSame(s.maker,t.dye)&&s.stock[order.colour]>0){s.stock[order.colour]--;s.taken.dye++;s.cargo='dye';s.phase='dye-return';return true;}
 if(e.type==='place-dye'&&s.phase==='dye-return'&&weaversSame(s.maker,t.loom)&&integer(e.minute,Number.MAX_SAFE_INTEGER)){s.delivered.dye=1;s.cargo=null;s.phase='weave';s.workMinute=e.minute;return true;}
 if(e.type==='work-clock'&&['weave','drying'].includes(s.phase)&&integer(e.minute,Number.MAX_SAFE_INTEGER)){
  const key=s.phase==='weave'?'workMinute':'dryMinute';if(e.minute>=s[key])return false;s[key]=e.minute;return true;
 }
 if(e.type==='weave-step'&&s.phase==='weave'&&integer(e.minute,Number.MAX_SAFE_INTEGER)&&e.minute>s.workMinute&&e.step===s.progress+1){
  s.workMinute=e.minute;s.progress++;
  if(s.progress===WEAVERS_WEAVE_END){s.phase='cloth-ready';s.output='on-loom';}return true;
 }
 if(e.type==='take-cloth'&&s.phase==='cloth-ready'&&weaversSame(s.maker,t.loom)){s.output='carried';s.cargo='cloth';s.phase='carry-cloth';return true;}
 if(e.type==='hang-cloth'&&s.phase==='carry-cloth'&&weaversSame(s.maker,t.drying)&&integer(e.minute,Number.MAX_SAFE_INTEGER)){s.output='drying';s.cargo=null;s.phase='drying';s.dryMinute=e.minute;return true;}
 if(e.type==='dry-step'&&s.phase==='drying'&&integer(e.minute,Number.MAX_SAFE_INTEGER)&&e.minute>s.dryMinute&&e.step===s.dryProgress+1){
  s.dryMinute=e.minute;s.dryProgress++;
  if(s.dryProgress===WEAVERS_DRY_END){s.output='dry';s.phase='await-inspection';}return true;
 }
 if(e.type==='inspect-cloth'&&s.phase==='await-inspection'){s.inspected=true;s.phase='collect-output';return true;}
 if(e.type==='take-output'&&s.phase==='collect-output'&&weaversSame(s.maker,t.drying)){s.output='carried';s.cargo='cloth';s.phase='bring-output';return true;}
 if(e.type==='display-cloth'&&s.phase==='bring-output'&&weaversSame(s.maker,t.display)){s.output='displayed';s.cargo=null;s.phase='return-report';return true;}
 if(e.type==='report-work'&&s.phase==='return-report'&&weaversSame(s.maker,t.report)){s.reported=true;s.phase='reported';return true;}
 return false;
}
