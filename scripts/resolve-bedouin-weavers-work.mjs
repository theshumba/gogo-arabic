// Physical source exercise only. Orders, player approaches and clock advances are fixtures.
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {buildOpeningPlacements,openingBlocked} from '../src/data/opening/placements.js';
import {BEDOUIN_WEAVERS_SPACES as spaces,BEDOUIN_WEAVERS_IDS as ids,BEDOUIN_WEAVERS_ART as assets,BEDOUIN_WEAVERS_CAST as cast,BEDOUIN_WEAVERS_STATIONS as stations} from '../src/data/oasis/bedouinWeaversPlaces.js';
import {freshBedouinWeaversWork,validateBedouinWeaversWork,applyBedouinWeaversWorkEvent,weaversSame} from '../src/data/oasis/bedouinWeaversWork.js';
import {canonicalBedouinWeaversWorkCommand} from '../src/data/oasis/bedouinWeaversWorkCommands.js';
import {projectBedouinWeaversMap} from '../src/data/oasis/bedouinWeaversProjection.js';
import {BedouinWeaversWorkers} from '../src/game/systems/BedouinWeaversWorkers.js';
export function weaversWorkFixture(variant='stripes'){
 return {opening:{map:'weaverscourt',position:{x:38,y:24,dir:'up'},facts:{campHerdsPassed:true,campWelcomePassed:true}},oasisJourney:{campaign:{pages:['farmland']},campWeavers:{variant,agreed:true,work:freshBedouinWeaversWork()}},time:{totalGameMinutes:0,isPaused:false},settings:{reducedMotion:false}};
}
export function exerciseWeaversWork(variant='stripes',options={}){
 let state=weaversWorkFixture(variant),worker,ticks=0,restores=0,halted=false;
 const trace=[],snapshots={};
 const command=(event,physical={})=>{
  const s=state.oasisJourney.campWeavers.work,e=canonicalBedouinWeaversWorkCommand(state,event,false,{...physical,halted});
  if(!e||!applyBedouinWeaversWorkEvent(s,e))return false;
  assert.deepEqual(validateBedouinWeaversWork(s),s);
  trace.push({...e,phase:s.phase,maker:{...s.maker},stock:{...s.stock}});
  const named={'start-production':'started','take-thread':'thread-'+s.taken.thread,'place-thread':'thread-delivered-'+s.delivered.thread,'take-dye':'dye-collected','place-dye':'weaving-start','take-cloth':'cloth-carried','hang-cloth':'drying','inspect-cloth':'inspected','take-output':'output-carried','display-cloth':'displayed','report-work':'reported'};
  let key=named[e.type];
  if(e.type==='weave-step'&&[4,8,12].includes(s.progress))key='woven-'+s.progress;
  if(e.type==='dry-step'&&s.phase==='await-inspection')key='dry';
  if(key)snapshots[key]=structuredClone(s);
  options.onEvent?.(e,s,state);
  return true;
 };
 const makeWorker=()=>new BedouinWeaversWorkers(()=>state,()=>null,command,()=>halted);
 worker=makeWorker();assert(command({type:'start-production',design:'forged'}));
 let previousPhase=state.oasisJourney.campWeavers.work.phase;
 for(;ticks<16000;ticks++){
  const s=state.oasisJourney.campWeavers.work;
  if(s.phase==='await-inspection'){
   state.opening={...state.opening,map:'dyerslane',position:{x:35,y:25,dir:'up'}};
   assert(command({type:'inspect-cloth'}));
   // Leave the return route clear after the approach fixture.
   state.opening={...state.opening,map:'weavingtent',position:{...spaces.weavingtent.start}};
  }
  if(s.phase==='return-report'&&weaversSame(s.maker,stations.weaver.report)){
   state.opening={...state.opening,map:'weaverscourt',position:{x:37,y:28,dir:'up'}};
   assert(command({type:'report-work'}));
  }
  if(s.phase==='reported'&&weaversSame(s.maker,stations.weaver.home)){snapshots.home=structuredClone(s);break;}
  if(['weave','drying'].includes(s.phase)&&ticks%8===0)state.time.totalGameMinutes++;
  worker.tick(50);
  if(options.reload&&s.phase!==previousPhase){
   const before=JSON.stringify(s);state=JSON.parse(JSON.stringify(state));
   state.oasisJourney.campWeavers.work=validateBedouinWeaversWork(state.oasisJourney.campWeavers.work);
   assert.equal(JSON.stringify(state.oasisJourney.campWeavers.work),before);worker=makeWorker();restores++;
  }
  previousPhase=state.oasisJourney.campWeavers.work.phase;
 }
 assert(ticks<16000,'The actual worker must finish its finite door route');
 return {state,trace,snapshots,ticks,restores};
}
export function resolveWeaversWork(){
 const compiled=buildOpeningPlacements({spaces,ids,assets,cast}),data={...compiled,maps:Object.fromEntries(Object.keys(ids).map(id=>[id,compiled.maps[id]]))},states={},branches={};
 const selected=['thread-1','thread-2','dye-collected','woven-4','woven-8','woven-12','cloth-carried','drying','dry','output-carried','displayed','home'];
 for(const variant of ['stripes','checks']){
  const result=exerciseWeaversWork(variant,{reload:true});branches[variant]=result;
  for(const key of selected){
   const work=result.snapshots[key];if(!work)continue;
   const maps=Object.fromEntries(Object.keys(ids).map(id=>[id,projectBedouinWeaversMap(compiled.maps[id],work,compiled.maps)]));
   assert.equal(Object.values(maps).flatMap(m=>m.people.filter(p=>p.id===stations.weaver.person)).length,1);
   const map=maps[work.maker.map];
   let player={x:work.maker.x+2,y:work.maker.y+1,dir:'left'};
   if(openingBlocked(map,player.x,player.y))player={...map.start};
   assert(!openingBlocked(map,player.x,player.y));
   states[variant+'-'+key]={map,player,work,sourceExerciseOnly:true};
  }
 }
 return {data,states,branches,releaseReady:false,limitations:['unregistered district','order, clock and player approach fixtures','no conversation, learning, audio, save or browser integration','owner and native review pending']};
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(resolveWeaversWork()));
