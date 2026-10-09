import assert from 'node:assert/strict';
import {BedouinStoriesWorkers} from '../src/game/systems/BedouinStoriesWorkers.js';
import {NativeGridWalker,GRID_FEEL} from '../src/game/systems/NativeGridWalker.js';
import {freshBedouinStoriesWork,validateBedouinStoriesWork,applyBedouinStoriesWorkEvent,STORIES_ACTORS,storiesSame,storiesTerrainBlocked,storiesAllArrived} from '../src/data/oasis/bedouinStoriesWork.js';
import {canonicalBedouinStoriesWorkCommand} from '../src/data/oasis/bedouinStoriesWorkCommands.js';
import {BEDOUIN_STORIES_STATIONS as stations} from '../src/data/oasis/bedouinStoriesPlaces.js';

// Prior pass/page/display and agreed/corrected dialogue flags, player approaches and minutes
// are explicit source inputs. This helper neither teaches nor records normal/demo evidence.
export function exerciseBedouinStoriesWork(variant,{predecessor=null}={}){
 let state=predecessor?structuredClone(predecessor):{
  opening:{facts:{campWeaversPassed:true},map:'weaverscourt',position:{x:33,y:25,dir:'up'},words:{},trialHistory:[]},
  oasisJourney:{campaign:{pages:['farmland']},campWeavers:{reported:true,work:{reported:true,design:variant,output:'displayed'}}},
  time:{totalGameMinutes:400,isPaused:false},settings:{reducedMotion:false},
 };
 assert.equal(state.oasisJourney.campWeavers.work.design,variant);assert(!state.oasisJourney.campStories,'Do not overwrite a prior Stories leaf.');
 const earlierJourney=structuredClone(state.oasisJourney),earlierOpening=structuredClone(state.opening),events=[],snapshots={},trace=[],restores=[];
 state.oasisJourney.campStories={variant,agreed:true,corrected:false,work:freshBedouinStoriesWork()};
 const work=()=>state.oasisJourney.campStories.work;
 let controller,player,ticks=0;
 const at=(map,p)=>{state.opening.map=map;state.opening.position={...p};player={map,walker:new NativeGridWalker(p,()=>false)};};
 const dispatch=(event,physical={})=>{const e=canonicalBedouinStoriesWorkCommand(state,event,false,physical);if(!e)return null;const changed=applyBedouinStoriesWorkEvent(work(),e);if(changed)events.push({...e,tick:ticks});return changed;};
 const reset=()=>controller=new BedouinStoriesWorkers(()=>state,()=>player,dispatch);
 const capture=(id,map='storycircle',p={x:33,y:27,dir:'up'})=>snapshots[id]={work:structuredClone(work()),map,player:p,evidence:'Actual canonical work/controller state; camera pose is a source fixture. Dialogue flags, player approaches and two new clock minutes are source inputs, not normal browser learning or elapsed play.'};
 const restore=reason=>{const old=structuredClone(work());state=JSON.parse(JSON.stringify(state));state.oasisJourney.campStories.work=validateBedouinStoriesWork(work());reset();assert.deepEqual(work(),old);restores.push({tick:ticks,phase:work().phase,progress:work().progress,reason});};
 at('storycircle',{x:32,y:30,dir:'down'});reset();assert(dispatch({type:'start-accounts'}));capture('gathering');at('quietstorytent',{x:13,y:12,dir:'up'});
 let firstArrival=false;
 const tick=()=>{
  const before=structuredClone(work());controller.tick(50);ticks++;assert.deepEqual(validateBedouinStoriesWork(work()),work());
  const occupied=new Map();for(const p of [...STORIES_ACTORS.map(id=>({id,...work().actors[id]})),...controller.physical().entityTargets]){
   assert(!storiesTerrainBlocked(p.map,p.x,p.y));const key=p.map+':'+p.x+','+p.y;assert(!occupied.has(key)||occupied.get(key)===p.id,key+' overlap');occupied.set(key,p.id);
  }
  if(JSON.stringify(work())!==JSON.stringify(before))trace.push({tick:ticks,phase:work().phase,progress:work().progress,actors:structuredClone(work().actors),minute:state.time.totalGameMinutes});
  if(!firstArrival&&STORIES_ACTORS.some(id=>work().actors[id].map==='storycircle')){firstArrival=true;capture('first-arrival');}
 };
 while(work().phase==='gathering'&&ticks<3000){tick();if([70,150,230].includes(ticks))restore('witness/recorder commute');}
 assert.equal(work().phase,'await-comparison');assert(storiesAllArrived(work()));capture('compared');
 state.oasisJourney.campStories.corrected=true;tick();assert.equal(work().phase,'recording');
 for(let i=0;i<10;i++)tick();assert.equal(work().progress,0);
 state.time.totalGameMinutes++;tick();assert.equal(work().progress,1);capture('partial-record');restore('one of two record steps');
 state.time.totalGameMinutes++;tick();assert.equal(work().phase,'await-check');capture('revised');
 at('storycircle',{x:33,y:24,dir:'up'});assert(dispatch({type:'inspect-record'}));capture('checked','storycircle',{x:33,y:24,dir:'up'});restore('checked before recorder return');at('quietstorytent',{x:13,y:12,dir:'up'});
 for(let i=0;i<100&&!storiesSame(work().actors.recorder,stations.recorder.report);i++)tick();
 assert(storiesSame(work().actors.recorder,stations.recorder.report));assert.equal(work().reported,false);capture('at-report');
 at('storycircle',{x:32,y:30,dir:'down'});assert(dispatch({type:'report-record'}));capture('reported');
 assert.deepEqual(validateBedouinStoriesWork(work()),work());const final=structuredClone(work());
 for(const type of ['start-accounts','gather-accounts','begin-record','record-step','inspect-record','report-record'])assert.equal(dispatch({type}),null);
 assert.deepEqual(work(),final);assert.equal(restores.length,5);assert.equal(events.filter(e=>e.type==='worker-warp').length,3);
 const retainedJourney={...state.oasisJourney};delete retainedJourney.campStories;assert.deepEqual(retainedJourney,earlierJourney);
 for(const[key,value]of Object.entries(earlierOpening))if(!['map','position'].includes(key))assert.deepEqual(state.opening[key],value,key+' prior opening evidence');
 return {variant,sourceExerciseOnly:true,ticks,measuredStepMs:GRID_FEEL.stepMs,work:final,snapshots,trace,events,restores,earlierLeavesAndLearningUnchanged:true,fixtures:['earlier pass/page/display when no predecessor supplied','agreed and corrected dialogue flags','player approaches/camera poses','two new shared-clock minutes'],normalBrowserCompletion:false};
}
