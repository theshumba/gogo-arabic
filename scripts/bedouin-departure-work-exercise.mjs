import assert from 'node:assert/strict';
import {NativeGridWalker} from '../src/game/systems/NativeGridWalker.js';
import {BedouinDepartureCompanion} from '../src/game/systems/BedouinDepartureCompanion.js';
import {freshBedouinDepartureWork,validateBedouinDepartureWork,applyBedouinDepartureWorkEvent,departureTerrainBlocked} from '../src/data/oasis/bedouinDepartureWork.js';
import {canonicalBedouinDepartureWorkCommand} from '../src/data/oasis/bedouinDepartureWorkCommands.js';
import {BEDOUIN_DEPARTURE_LOADS as loads} from '../src/data/oasis/bedouinDeparturePlaces.js';
export function exerciseDepartureWork(predecessor,order='blue'){
 let state=structuredClone(predecessor),controller,playerWalker,halted=false,elapsedMs=0;
 const events=[],snapshots=[],restores=[];
 state.oasisJourney.campDeparture={order,agreed:false,companionBriefed:false,loadingReported:false,work:freshBedouinDepartureWork()};
 state.time={...state.time,isPaused:false};state.settings={...state.settings,reducedMotion:false};
 // Arrival through an unregistered future road is a source fixture, not browser travel.
 state.opening.map='packingroute';state.opening.position={x:6,y:22,dir:'right'};
 const story=()=>state.oasisJourney.campDeparture,work=()=>story().work;
 const command=(event,physical={})=>{
  const e=canonicalBedouinDepartureWorkCommand(state,event,false,physical);if(!e)return null;
  const accepted=applyBedouinDepartureWorkEvent(work(),e);if(accepted)events.push(e);return accepted;
 };
 const reset=()=>{
  controller=new BedouinDepartureCompanion(()=>state,()=>({map:'packingroute',walker:playerWalker}),command,()=>halted);
  playerWalker=new NativeGridWalker(state.opening.position,(x,y)=>departureTerrainBlocked('packingroute',x,y)||controller.occupied('packingroute',x,y),p=>state.opening.position={...p});
 };
 const save=label=>snapshots.push({label,work:structuredClone(work()),opening:{map:state.opening.map,position:{...state.opening.position}}});
 const restore=()=>{const before=structuredClone(work());state=JSON.parse(JSON.stringify(state));state.oasisJourney.campDeparture.work=validateBedouinDepartureWork(work());reset();assert.deepEqual(work(),before);restores.push(work().workerStage+'/'+work().phase);};
 const tick=()=>{
  controller.tick(50);if(!halted&&!state.time.isPaused)playerWalker.tick(50);elapsedMs+=50;
  assert.deepEqual(validateBedouinDepartureWork(work()),work());
  const target=controller.physical().entityTargets[0];if(target)assert(!departureTerrainBlocked(target.map,target.x,target.y));
  assert(!(playerWalker.position.x===work().companion.x&&playerWalker.position.y===work().companion.y),'Player and companion reserve separate squares');
 };
 const until=predicate=>{let ticks=0;while(!predicate()&&ticks++<5000)tick();assert(predicate(),'Source work reached its authored stage');};
 const walk=(x,y,dir='up')=>{
  assert(playerWalker.walkTo({x,y},56,40),'Player collision-valid path');until(()=>!playerWalker.path.length&&!playerWalker.motion);
  assert.equal(playerWalker.position.x,x);assert.equal(playerWalker.position.y,y);playerWalker.position.dir=dir;state.opening.position={...playerWalker.position};
 };
 reset();assert.equal(command({type:'start-packing',order}),null);walk(17,22,'right');
 assert.equal(command({type:'start-packing',order}),null);story().agreed=true;assert.equal(command({type:'start-packing',order}),null);story().companionBriefed=true;
 assert.equal(command({type:'start-packing',order:order==='blue'?'green':'blue'}),true);assert.equal(work().order,order);
 assert.equal(command({type:'companion-step',map:'packingroute',x:34,y:26,dir:'up'}),null,'Remote payload cannot teleport a bundle');
 const held=structuredClone(work());halted=true;for(let n=0;n<60;n++)controller.tick(50);assert.deepEqual(work(),held);assert.equal(command({type:'take-bundle',load:order},{halted:true}),null);halted=false;
 state.time.isPaused=true;for(let n=0;n<30;n++)controller.tick(50);assert.deepEqual(work(),held);state.time.isPaused=false;
 const b=loads[order];walk(b.source.x,b.source.y+1);assert.equal(command({type:'take-bundle',load:order==='blue'?'green':'blue'}),null);
 assert.equal(command({type:'load-bundle',load:order}),null);assert.equal(command({type:'take-bundle',load:order}),true);assert.equal(command({type:'take-bundle',load:order}),null);
 until(()=>work().workerStage==='carrying');save('both-carrying');restore();
 assert.equal(command({type:'load-bundle',load:order,map:'packingroute',x:b.destination.x,y:b.destination.y+1}),null,'A destination payload cannot replace the actual player');
 for(let n=0;n<12;n++)tick();save('companion-partial-route');restore();
 walk(b.destination.x,b.destination.y+1);assert.equal(command({type:'load-bundle',load:order}),true);assert.equal(command({type:'load-bundle',load:order}),null);save('player-loaded');restore();
 until(()=>work().phase==='await-inspection');save('both-loaded');restore();
 assert.equal(work().inspected,false);assert.equal(work().reported,false);assert.equal(command({type:'inspect-loading'}),null);
 story().loadingReported=true;assert.equal(command({type:'report-loading'}),null);walk(28,21);assert.equal(command({type:'inspect-loading'}),true);save('inspected');restore();
 story().loadingReported=false;walk(29,23,'right');assert.equal(command({type:'report-loading'}),null);story().loadingReported=true;
 assert.equal(command({type:'report-loading'}),true);save('reported');restore();
 const done=structuredClone(work());for(const type of ['start-packing','take-bundle','load-bundle','inspect-loading','report-loading','companion-arrived'])assert.equal(command({type,load:order}),null);assert.deepEqual(work(),done);
 for(const[key,value]of Object.entries(predecessor.oasisJourney))assert.deepEqual(state.oasisJourney[key],value,key+' prior leaf');
 assert.deepEqual(state.opening.words,predecessor.opening.words);assert.deepEqual(state.opening.trialHistory,predecessor.opening.trialHistory);assert.deepEqual(state.opening.facts,predecessor.opening.facts);
 return {state,events,snapshots,restores,elapsedMs,order,sourceFixtures:'Normal Stars predecessor is actual. Departure road arrival, conversation agreement/brief/report and facing changes are explicit source fixtures. Player and companion walk through NativeGridWalker. No new teaching, dialogue/audio, trial, page, runtime registration, browser play or human learning is inferred.'};
}
