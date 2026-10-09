import {BEDOUIN_STORIES_SPACES as spaces,BEDOUIN_STORIES_STATIONS as stations} from './bedouinStoriesPlaces.js';
import {STORIES_ACTORS,STORIES_VARIANTS,storiesAt,storiesSame,storiesTerrainBlocked,storiesAllArrived,bedouinStoriesActorEvent} from './bedouinStoriesWork.js';
const opening=(state,demo)=>demo?state.demo?.opening:state.opening;
export const bedouinStoriesAvailable=(state,demo=false)=>Boolean(demo||state.opening?.facts?.campWeaversPassed&&state.oasisJourney?.campaign?.pages?.includes('farmland')&&state.oasisJourney?.campWeavers?.reported&&state.oasisJourney.campWeavers.work?.reported&&state.oasisJourney.campWeavers.work.output==='displayed'&&STORIES_VARIANTS.includes(state.oasisJourney.campWeavers.work.design));
export function bedouinStoriesReserved(state,s,physical,p,except=null,demo=false){
 const o=opening(state,demo),moving=new Set(Object.values(stations).map(t=>t.person));
 return storiesAt({map:o?.map,...o?.position},p)||storiesAt(physical.player,p)||storiesAt(physical.playerTarget,p)||
  spaces[p.map]?.people.some(n=>!moving.has(n.id)&&n.x===p.x&&n.y===p.y)||
  STORIES_ACTORS.some(id=>id!==except&&storiesAt(s.actors[id],p))||physical.entityTargets?.some(q=>q.id!==except&&storiesAt(q,p));
}
export function canonicalBedouinStoriesWorkCommand(state,e,demo=false,physical={}){
 const story=state.oasisJourney?.campStories,s=story?.work,o=opening(state,demo);
 if(!e||!s||!o?.position||!bedouinStoriesAvailable(state,demo)||state.time?.isPaused||physical.halted)return null;
 const minute=state.time?.totalGameMinutes,clock=Number.isSafeInteger(minute)&&minute>=0;
 const moving=new Set(Object.values(stations).map(t=>t.person));
 const near=(map,object)=>{
  if(o.map!==map||!object||storiesTerrainBlocked(map,o.position.x,o.position.y)||STORIES_ACTORS.some(id=>storiesAt(s.actors[id],{map,...o.position}))||spaces[map].people.some(p=>!moving.has(p.id)&&p.x===o.position.x&&p.y===o.position.y))return false;
  const p=o.position,b=object;
  return Math.max(b.x-p.x,0,p.x-b.x-(b.w||1)+1)+Math.max(b.y-p.y,0,p.y-b.y-(b.h||1)+1)<=1;
 };
 if(e.type==='start-accounts'){
  const variant=demo?story.variant||e.variant||'stripes':state.oasisJourney.campWeavers.work.design;
  const host=spaces.storycircle.people.find(p=>p.id==='husamcirclehost');
  return s.phase==='idle'&&story.agreed===true&&STORIES_VARIANTS.includes(variant)&&near('storycircle',host)?{type:e.type,variant}:null;
 }
 if(['worker-step','worker-warp'].includes(e.type)){
  const p=bedouinStoriesActorEvent(s,e);return p&&!bedouinStoriesReserved(state,s,physical,p,e.actor,demo)?{type:e.type,actor:e.actor,...p}:null;
 }
 if(e.type==='gather-accounts')return s.phase==='gathering'&&storiesAllArrived(s)?{type:e.type}:null;
 if(e.type==='begin-record')return clock&&s.phase==='await-comparison'&&storiesAllArrived(s)&&story.corrected===true?{type:e.type,minute}:null;
 if(e.type==='record-step'){
  if(!clock||s.phase!=='recording'||!storiesAllArrived(s))return null;
  if(minute<s.workMinute)return {type:'record-clock',minute};
  const step=s.progress+1;return minute>s.workMinute&&(e.step===undefined||e.step===step)?{type:e.type,step,minute}:null;
 }
 if(e.type==='inspect-record')return s.phase==='await-check'&&storiesAllArrived(s)&&near('storycircle',spaces.storycircle.objects.find(o=>o.id==='stories-shared-account-table'))?{type:e.type}:null;
 if(e.type==='report-record')return s.phase==='return-report'&&s.inspected&&storiesSame(s.actors.recorder,stations.recorder.report)&&near('storycircle',spaces.storycircle.people.find(p=>p.id==='husamcirclehost'))?{type:e.type}:null;
 return null;
}
