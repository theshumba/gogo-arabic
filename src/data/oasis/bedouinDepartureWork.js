import {BEDOUIN_DEPARTURE_SPACES as spaces,BEDOUIN_DEPARTURE_LOADS as loads,BEDOUIN_DEPARTURE_COMPANION as companion} from './bedouinDeparturePlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
export const departureAt=(a,b)=>Boolean(a&&b&&['map','x','y'].every(k=>a[k]===b[k]));
export const departureSame=(a,b)=>Boolean(departureAt(a,b)&&a.dir===b.dir);
export const departureTerrainBlocked=(map,x,y)=>nativeSpaceBlocked(spaces[map],x,y);
export const departureWorkerLoad=s=>s.order==='blue'?'green':s.order==='green'?'blue':null;
export const freshBedouinDepartureWork=()=>({version:1,phase:'idle',order:null,companion:{...companion.home},workerStage:'idle',loads:{blue:'source',green:'source'},inspected:false,reported:false});
const exactKeys=(v,k)=>Boolean(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===k.slice().sort().join(','));
export function validateDepartureCompanion(p){
 if(!exactKeys(p,['map','x','y','dir'])||p.map!=='packingroute'||!Number.isInteger(p.x)||!Number.isInteger(p.y)||!['up','down','left','right'].includes(p.dir)||departureTerrainBlocked(p.map,p.x,p.y)||spaces[p.map].people.some(n=>n.id!==companion.person&&n.x===p.x&&n.y===p.y))throw new Error('This companion position is invalid. Your current game has not changed.');
 return {...p};
}
export function validateBedouinDepartureWork(v){
 if(v===undefined)return freshBedouinDepartureWork();
 const fail=()=>{throw new Error('This packing record is invalid. Your current game has not changed.');};
 if(!exactKeys(v,Object.keys(freshBedouinDepartureWork()))||v.version!==1||!['idle','working','await-inspection','await-report','reported'].includes(v.phase)||!exactKeys(v.loads,['blue','green'])||typeof v.inspected!=='boolean'||typeof v.reported!=='boolean')fail();
 const s={...v,companion:validateDepartureCompanion(v.companion),loads:{...v.loads}};
 if(s.phase==='idle'){
  if(s.order!==null||s.workerStage!=='idle'||Object.values(s.loads).some(p=>p!=='source')||s.inspected||s.reported||!departureSame(s.companion,companion.home))fail();return s;
 }
 if(!['blue','green'].includes(s.order)||!['fetching','carrying','returning','ready'].includes(s.workerStage)||!['source','player','loaded'].includes(s.loads[s.order]))fail();
 const workerLoad=departureWorkerLoad(s),expected={fetching:'source',carrying:'companion',returning:'loaded',ready:'loaded'}[s.workerStage];
 if(s.loads[workerLoad]!==expected||s.workerStage==='ready'&&!departureSame(s.companion,companion.report))fail();
 const complete=s.workerStage==='ready'&&Object.values(s.loads).every(p=>p==='loaded');
 if((s.phase!=='working')!==complete||s.inspected!==['await-report','reported'].includes(s.phase)||s.reported!==(s.phase==='reported'))fail();
 return s;
}
export const bedouinDepartureWorkerActive=s=>['fetching','carrying','returning'].includes(s.workerStage);
export function departureWorkerGoal(s){
 if(s.workerStage==='returning')return {...companion.report};
 const b=loads[departureWorkerLoad(s)],p=s.workerStage==='fetching'?b?.source:s.workerStage==='carrying'?b?.destination:null;
 return p?{map:p.map,x:p.x,y:p.y+1,dir:'up'}:null;
}
export function departureWorkerEvent(s,e){
 if(!bedouinDepartureWorkerActive(s)||e.type!=='companion-step')return null;
 const old=s.companion,p={map:e.map,x:e.x,y:e.y,dir:e.dir},dx=p.x-old.x,dy=p.y-old.y;
 if(p.map!==old.map||Math.abs(dx)+Math.abs(dy)>1||dx&&p.dir!==(dx<0?'left':'right')||dy&&p.dir!==(dy<0?'up':'down')||!dx&&!dy&&p.dir===old.dir)return null;
 try{return validateDepartureCompanion(p);}catch{return null;}
}
const settle=s=>{if(s.workerStage==='ready'&&Object.values(s.loads).every(p=>p==='loaded'))s.phase='await-inspection';};
export function applyBedouinDepartureWorkEvent(s,e){
 if(!e)return false;
 if(e.type==='start-packing'&&s.phase==='idle'&&['blue','green'].includes(e.order)){s.order=e.order;s.phase='working';s.workerStage='fetching';return true;}
 if(e.type==='companion-step'){const p=departureWorkerEvent(s,e);if(!p)return false;s.companion=p;return true;}
 if(e.type==='companion-arrived'&&bedouinDepartureWorkerActive(s)&&departureSame(s.companion,departureWorkerGoal(s))){
  const key=departureWorkerLoad(s);
  if(s.workerStage==='fetching'){s.loads[key]='companion';s.workerStage='carrying';}
  else if(s.workerStage==='carrying'){s.loads[key]='loaded';s.workerStage='returning';}
  else{s.workerStage='ready';settle(s);}return true;
 }
 if(e.type==='take-bundle'&&s.phase==='working'&&e.load===s.order&&s.loads[e.load]==='source'){s.loads[e.load]='player';return true;}
 if(e.type==='load-bundle'&&s.phase==='working'&&e.load===s.order&&s.loads[e.load]==='player'){s.loads[e.load]='loaded';settle(s);return true;}
 if(e.type==='inspect-loading'&&s.phase==='await-inspection'){s.inspected=true;s.phase='await-report';return true;}
 if(e.type==='report-loading'&&s.phase==='await-report'&&s.inspected){s.reported=true;s.phase='reported';return true;}
 return false;
}
export const departureManifestAsset=s=>'camp-departure-manifest-'+(s.reported?'reported':Object.values(s.loads).every(p=>p==='loaded')?'loaded':s.loads.blue==='loaded'?'blue':s.loads.green==='loaded'?'green':'open');
