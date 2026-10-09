import assert from 'node:assert/strict';
import {freshBedouinDeparture,bedouinDepartureConversation,bedouinDepartureTurn,validateBedouinDeparture,applyBedouinDepartureEvent,bedouinDepartureReadings} from '../src/data/oasis/bedouinDeparture.js';
import {canonicalBedouinDepartureCommand,bedouinDepartureCanWrite} from '../src/data/oasis/bedouinDepartureCommands.js';
import {BEDOUIN_DEPARTURE_WORDS,BEDOUIN_DEPARTURE_STUDIES} from '../src/data/oasis/bedouinDepartureCurriculum.js';
import {BEDOUIN_DEPARTURE_LINES} from '../src/data/oasis/bedouinDepartureLines.js';
import {BEDOUIN_DEPARTURE_SPACES as spaces,BEDOUIN_DEPARTURE_LOADS as loads} from '../src/data/oasis/bedouinDeparturePlaces.js';
import {departureTerrainBlocked} from '../src/data/oasis/bedouinDepartureWork.js';
import {BedouinDepartureCompanion} from '../src/game/systems/BedouinDepartureCompanion.js';
import {NativeGridWalker} from '../src/game/systems/NativeGridWalker.js';
export function exerciseDepartureStory(predecessor,order='blue',{demo=false}={}){
 let state=structuredClone(predecessor),controller,playerWalker,halted=false,serial=1;
 const events=[],snapshots=[],restores=[];
 state.oasisJourney.campDeparture=freshBedouinDeparture();state.time={...state.time,isPaused:false};
 if(demo)state.demo={...state.demo,opening:structuredClone(state.opening)};
 const opening=()=>demo?state.demo.opening:state.opening,story=()=>state.oasisJourney.campDeparture,work=()=>story().work;
 // New word modalities and model-end events are explicit source fixtures, never retained normal teaching.
 for(const id of Object.keys(BEDOUIN_DEPARTURE_WORDS))if(!opening().words[id]?.taughtAt)opening().words[id]={taughtAt:1,primary:opening().profile==='beginner'?'listen':'read',modalities:{read:{taughtAt:1},listen:{taughtAt:1}}};
 const validate=()=>assert.deepEqual(validateBedouinDeparture(story(),{demo}),story());
 const dispatch=(event,physical={})=>{
  const e=canonicalBedouinDepartureCommand(state,event,demo,physical);if(!e)return null;
  const accepted=applyBedouinDepartureEvent(story(),e,{demo});if(accepted)events.push(e);validate();return accepted;
 };
 const reset=()=>{
  controller=new BedouinDepartureCompanion(()=>state,()=>({map:opening().map,walker:playerWalker}),dispatch,()=>halted,demo);
  playerWalker=new NativeGridWalker(opening().position,(x,y)=>departureTerrainBlocked(opening().map,x,y)||controller.occupied(opening().map,x,y),p=>opening().position={...p});
 };
 const move=(map,x,y,dir='right')=>{assert(!departureTerrainBlocked(map,x,y));assert(!controller?.occupied(map,x,y));opening().map=map;opening().position={x,y,dir};reset();};
 const save=label=>snapshots.push({label,story:structuredClone(story()),opening:{map:opening().map,position:{...opening().position}}});
 const restore=()=>{const before=structuredClone(story());state=JSON.parse(JSON.stringify(state));state.oasisJourney.campDeparture=validateBedouinDeparture(story(),{demo});reset();assert.deepEqual(story(),before);restores.push(story().phase+'/'+story().turn);};
 const tick=()=>{controller.tick(50);if(!halted&&!state.time.isPaused)playerWalker.tick(50);validate();assert(!(opening().map===work().companion.map&&playerWalker.position.x===work().companion.x&&playerWalker.position.y===work().companion.y));};
 const until=fn=>{let n=0;while(!fn()&&n++<5000)tick();assert(fn(),'Source story reached its next authored stage');};
 const walk=(x,y,dir='up')=>{assert(playerWalker.walkTo({x,y},spaces.packingroute.w,spaces.packingroute.h));until(()=>!playerWalker.path.length&&!playerWalker.motion);assert.equal(playerWalker.position.x,x);assert.equal(playerWalker.position.y,y);playerWalker.position.dir=dir;opening().position={...playerWalker.position};};
 const talk=()=>{
  const c=bedouinDepartureConversation(story());assert(c);
  while(bedouinDepartureConversation(story())?.id===c.id){
   const t=bedouinDepartureTurn(story()),ctx={id:c.id,turn:story().turn,revision:story().revision};
   assert.equal(dispatch({type:'answer',...ctx,selected:t.answer,mode:'selected',token:'premature-'+serial,at:serial++}),false);
   assert.equal(dispatch({type:'hear',...ctx}),true);
   const canWrite=!demo&&opening().profile!=='beginner'&&bedouinDepartureCanWrite(opening(),story());
   if(!canWrite)for(const line of t.choices)assert.equal(dispatch({type:'model',...ctx,line}),true);
   if(t.repeat){assert.equal(dispatch({type:'replay',...ctx,line:t.repeat}),true);assert.equal(dispatch({type:'replay',...ctx,line:t.repeat}),false);}
   if(!canWrite&&ctx.turn===0&&['plan','council'].includes(c.id))assert.equal(dispatch({type:'answer',...ctx,selected:t.choices.find(id=>id!==t.answer),mode:'selected',token:'wrong-'+serial,at:serial++}),true);
   const reply=canWrite?{mode:'written',text:BEDOUIN_DEPARTURE_LINES[t.answer].ar}:{mode:'selected',selected:t.answer};
   assert.equal(dispatch({type:'answer',...ctx,...reply,token:'reply-'+serial,at:serial++}),true);
   if(bedouinDepartureConversation(story())?.id===c.id&&story().turn===1){save(c.id+'-partial');restore();}
  }
  save(c.id+'-complete');restore();
 };
 move('departurecircle',33,28);assert.equal(dispatch({type:'start',order,lastLandmark:'hill'}),true);
 assert.equal(story().lastLandmark,demo?'hill':predecessor.oasisJourney.campStars.work.observations.at(-1));talk();
 move('packingroute',17,22);assert.equal(dispatch({type:'meet',person:'muradcompanion'}),true);talk();
 assert.equal(dispatch({type:'start-packing',order:order==='blue'?'green':'blue'}),true);assert.equal(work().order,order);
 const held=structuredClone(work());halted=true;for(let n=0;n<30;n++)controller.tick(50);assert.deepEqual(work(),held);halted=false;
 const b=loads[order];walk(b.source.x,b.source.y+1);assert.equal(dispatch({type:'take-bundle',load:order}),true);
 until(()=>work().workerStage==='carrying');save('both-carrying');restore();for(let n=0;n<12;n++)tick();save('partial-companion-route');restore();
 walk(b.destination.x,b.destination.y+1);assert.equal(dispatch({type:'load-bundle',load:order}),true);save('player-loaded');restore();
 until(()=>work().phase==='await-inspection');walk(28,21);assert.equal(dispatch({type:'inspect-loading'}),true);save('inspected');restore();
 walk(29,23,'right');assert.equal(dispatch({type:'report-loading'}),null);assert.equal(dispatch({type:'meet',person:'muradcompanion'}),true);talk();
 assert.equal(story().loadingReported,true);assert.equal(story().reported,false);
 for(const [phase,map,person,x,y]of [['find-store','caravanstore','tamimstorekeeper',12,10],['find-planner','maptent','nuhaplanner',12,11],['find-council','counciltent','sufyanscholar',12,10],['find-listener','mountainroad','hafsatraveller',30,27]]){
  assert.equal(story().phase,phase);move(map,x,y);assert.equal(dispatch({type:'meet',person}),true);talk();
 }
 assert.equal(story().departureTime,'evening');assert.equal(story().work.reported,true);assert.equal(story().reported,true);
 for(const r of bedouinDepartureReadings(story())){
  const target=spaces[r.map].objects.find(o=>o.id===r.object),support=target.on?spaces[r.map].objects.find(o=>o.id===target.on):target;
  move(r.map,support.x,support.y+1);assert.equal(dispatch({type:'reading',id:r.id,selected:r.answer}),false);
  for(const line of r.models)assert.equal(dispatch({type:'reading-model',id:r.id,line}),true);
  assert.equal(dispatch({type:'reading',id:r.id,selected:r.models.find(id=>id!==r.answer)}),false);assert.equal(dispatch({type:'reading',id:r.id,selected:r.answer}),true);save('read-'+r.id);restore();
 }
 for(const[id,map,x,y]of [['coordinator','departurecircle',33,28],['companion','packingroute',29,23],['scholar','counciltent',12,10],['planner','maptent',12,11],['storekeeper','caravanstore',12,10],['traveller','mountainroad',30,27]]){move(map,x,y);assert.equal(dispatch({type:'return',id}),true);}
 move('departurecircle',24,36);assert.equal(dispatch({type:'rest'}),true);move('maptent',8,9);assert.equal(dispatch({type:'discover'}),true);
 move('counciltent',12,10);assert.equal(dispatch({type:'personal',id:order==='blue'?'rest':'companionship'}),true);save('remembered-return');restore();
 for(const[key,value]of Object.entries(predecessor.oasisJourney))if(key!=='campDeparture')assert.deepEqual(state.oasisJourney[key],value,key+' earlier leaf');
 for(const[key,value]of Object.entries(predecessor.opening.words))assert.deepEqual(opening().words[key],value,key+' earlier word');
 assert.deepEqual(opening().trialHistory,predecessor.opening.trialHistory);assert.deepEqual(opening().facts,predecessor.opening.facts);
 const studies=Object.values(BEDOUIN_DEPARTURE_STUDIES).flatMap(s=>s.words);assert.equal(new Set(studies).size,36);
 return {state,events,snapshots,restores,order,demo,fixtures:'New word teaching/modality records, all model-end/heard events, conversation approach positions and pictured Camp-day timeline are explicit source fixtures. Player/companion packing paths and canonical exchanges are actual source execution. No Departure audio playback, browser journey, normal teaching, trial, fifth page, human speech or duration is inferred.'};
}
