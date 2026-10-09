import {BEDOUIN_STORIES_SPACES as spaces,BEDOUIN_STORIES_STATIONS as stations} from './bedouinStoriesPlaces.js';
import {nativeSpaceBlocked} from './nativePlaceTools.js';
export const STORIES_RECORD_END=2;
export const STORIES_ACTORS=Object.keys(stations);
export const STORIES_VARIANTS=['stripes','checks'];
const phases=['idle','gathering','await-comparison','recording','await-check','return-report','reported'];
const integer=n=>Number.isSafeInteger(n)&&n>=0;
const keys=(v,k)=>Boolean(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join(',')===k.slice().sort().join(','));
export const storiesAt=(a,b)=>Boolean(a&&b&&['map','x','y'].every(k=>a[k]===b[k]));
export const storiesSame=(a,b)=>Boolean(storiesAt(a,b)&&a.dir===b.dir);
export const storiesTerrainBlocked=(map,x,y)=>nativeSpaceBlocked(spaces[map],x,y);
export const freshBedouinStoriesWork=()=>({version:1,phase:'idle',variant:null,actors:Object.fromEntries(STORIES_ACTORS.map(id=>[id,{...stations[id].home}])),progress:0,workMinute:null,inspected:false,reported:false});
export const storiesMeeting=id=>stations[id]?.meeting||stations[id]?.work;
export const storiesAllArrived=s=>STORIES_ACTORS.every(id=>storiesSame(s.actors[id],storiesMeeting(id)));
export function validateBedouinStoriesPosition(id,p){
 const fail=()=>{throw new Error('This account keeper’s position is invalid. Your current game has not changed.');};
 if(!Object.hasOwn(stations,id)||!keys(p,['map','x','y','dir'])||![stations[id].home.map,'storycircle'].includes(p.map)||!['up','down','left','right'].includes(p.dir)||storiesTerrainBlocked(p.map,p.x,p.y))fail();
 const moving=new Set(Object.values(stations).map(t=>t.person));
 if(spaces[p.map].people.some(n=>!moving.has(n.id)&&n.x===p.x&&n.y===p.y))fail();
 return {map:p.map,x:p.x,y:p.y,dir:p.dir};
}
export function validateBedouinStoriesWork(value){
 if(value===undefined)return freshBedouinStoriesWork();
 const fail=()=>{throw new Error('This shared account record is invalid. Your current game has not changed.');};
 if(!keys(value,Object.keys(freshBedouinStoriesWork()))||value.version!==1||!phases.includes(value.phase)||!keys(value.actors,STORIES_ACTORS)||!integer(value.progress)||value.progress>STORIES_RECORD_END||value.workMinute!==null&&!integer(value.workMinute)||['inspected','reported'].some(k=>typeof value[k]!=='boolean'))fail();
 const s={...value,actors:Object.fromEntries(STORIES_ACTORS.map(id=>[id,validateBedouinStoriesPosition(id,value.actors[id])]))};
 if(STORIES_ACTORS.some((id,i)=>STORIES_ACTORS.slice(i+1).some(other=>storiesAt(s.actors[id],s.actors[other]))))fail();
 if(s.phase==='idle'){
  if(s.variant!==null||s.progress||s.workMinute!==null||s.inspected||s.reported||STORIES_ACTORS.some(id=>!storiesSame(s.actors[id],stations[id].home)))fail();return s;
 }
 if(!STORIES_VARIANTS.includes(s.variant))fail();
 if(['gathering','await-comparison'].includes(s.phase)&&(s.progress||s.workMinute!==null))fail();
 if(['recording','await-check','return-report','reported'].includes(s.phase)&&s.workMinute===null)fail();
 if(s.phase==='recording'&&s.progress>=STORIES_RECORD_END||['await-check','return-report','reported'].includes(s.phase)&&s.progress!==STORIES_RECORD_END)fail();
 if(s.inspected!==['return-report','reported'].includes(s.phase)||s.reported!==(s.phase==='reported'))fail();
 if(['await-comparison','recording','await-check'].includes(s.phase)&&!storiesAllArrived(s))fail();
 if(['return-report','reported'].includes(s.phase)&&['storyteller','witness'].some(id=>!storiesSame(s.actors[id],storiesMeeting(id))))fail();
 if(['return-report','reported'].includes(s.phase)&&s.actors.recorder.map!=='storycircle'||s.phase==='reported'&&!storiesSame(s.actors.recorder,stations.recorder.report))fail();
 return s;
}
export const storiesPortals=id=>spaces[id]?.objects.flatMap(o=>[
 ...(o.warp?[{map:id,x:o.x,y:o.y,dir:o.warp.dir,warp:{...o.warp}}]:[]),
 ...(o.doors||[]).map(d=>({map:id,x:d.x,y:d.y,dir:'up',warp:{to:d.to,x:d.ax,y:d.ay,dir:d.dir}})),
])||[];
export const bedouinStoriesActorActive=(s,id)=>Object.hasOwn(stations,id)&&(s.phase==='gathering'||s.phase==='return-report'&&id==='recorder');
export const bedouinStoriesActorGoal=(s,id)=>s.phase==='return-report'&&id==='recorder'?stations.recorder.report:storiesMeeting(id);
export function bedouinStoriesActorRoute(s,id){
 const p=s.actors[id],goal=bedouinStoriesActorGoal(s,id);if(p.map===goal.map)return {...goal};
 const portal=storiesPortals(p.map).find(t=>t.warp.to===goal.map);
 if(!portal)throw new Error('This account keeper has no authored path to the meeting.');return portal;
}
export function bedouinStoriesActorEvent(s,e){
 if(!bedouinStoriesActorActive(s,e.actor)||!['worker-step','worker-warp'].includes(e.type))return null;
 const old=s.actors[e.actor],p={map:e.map,x:e.x,y:e.y,dir:e.dir};
 if(e.type==='worker-step'){
  const dx=p.x-old.x,dy=p.y-old.y;
  if(p.map!==old.map||Math.abs(dx)+Math.abs(dy)>1||dx&&p.dir!==(dx<0?'left':'right')||dy&&p.dir!==(dy<0?'up':'down')||!dx&&!dy&&p.dir===old.dir)return null;
 }else{
  const t=bedouinStoriesActorRoute(s,e.actor),w=t.warp;
  if(!w||!storiesSame(old,t)||p.map!==w.to||p.x!==w.x||p.y!==w.y||p.dir!==w.dir)return null;
 }
 try{
  const position=validateBedouinStoriesPosition(e.actor,p);
  return STORIES_ACTORS.some(id=>id!==e.actor&&storiesAt(s.actors[id],position))?null:position;
 }catch{return null;}
}
export function applyBedouinStoriesWorkEvent(s,e){
 if(!e)return false;
 if(['worker-step','worker-warp'].includes(e.type)){const p=bedouinStoriesActorEvent(s,e);if(!p)return false;s.actors[e.actor]=p;return true;}
 if(e.type==='start-accounts'&&s.phase==='idle'&&STORIES_VARIANTS.includes(e.variant)){s.variant=e.variant;s.phase='gathering';return true;}
 if(e.type==='gather-accounts'&&s.phase==='gathering'&&storiesAllArrived(s)){s.phase='await-comparison';return true;}
 if(e.type==='begin-record'&&s.phase==='await-comparison'&&storiesAllArrived(s)&&integer(e.minute)){s.workMinute=e.minute;s.phase='recording';return true;}
 if(e.type==='record-clock'&&s.phase==='recording'&&integer(e.minute)&&e.minute<s.workMinute){s.workMinute=e.minute;return true;}
 if(e.type==='record-step'&&s.phase==='recording'&&storiesAllArrived(s)&&integer(e.minute)&&e.minute>s.workMinute&&e.step===s.progress+1){s.workMinute=e.minute;s.progress++;if(s.progress===STORIES_RECORD_END)s.phase='await-check';return true;}
 if(e.type==='inspect-record'&&s.phase==='await-check'&&storiesAllArrived(s)){s.inspected=true;s.phase='return-report';return true;}
 if(e.type==='report-record'&&s.phase==='return-report'&&s.inspected&&storiesSame(s.actors.recorder,stations.recorder.report)){s.reported=true;s.phase='reported';return true;}
 return false;
}
export const bedouinStoriesRecordAsset=s=>'camp-stories-shared-'+(s.phase==='reported'?'reported-'+s.variant:s.inspected?'checked-'+s.variant:['await-check','return-report'].includes(s.phase)||s.phase==='recording'&&s.progress>0?'revised-'+s.variant:['await-comparison','recording'].includes(s.phase)?'compared':'empty');
