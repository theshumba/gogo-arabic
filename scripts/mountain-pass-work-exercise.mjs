import assert from 'node:assert/strict';
import {MountainPassGuide} from '../src/game/systems/MountainPassGuide.js';
import {freshMountainPassWork,validateMountainPassWork,applyMountainPassWorkEvent,passCurrentStop,passSame,passBlocked} from '../src/data/oasis/mountainPassWork.js';
import {canonicalMountainPassWorkCommand} from '../src/data/oasis/mountainPassWorkCommands.js';
import {MOUNTAIN_PASS_GUIDE as guide,MOUNTAIN_PASS_STOPS as stops,MOUNTAIN_PASS_SPACES as spaces} from '../src/data/oasis/mountainPassPlaces.js';
export function exercisePassWork(predecessor,route='shelter-first',variant='wrong-time'){
 let state=structuredClone(predecessor),controller;const events=[],snapshots=[],restores=[];
 state.oasisJourney.mountainPass={route,variant,agreed:false,briefed:false,stopReplies:[],summaryAgreed:false,retellingHeard:false,corrected:false,conditionAgreed:false,reported:false,work:freshMountainPassWork()};
 state.time={...state.time,isPaused:false};state.settings={...state.settings,reducedMotion:false};
 const story=()=>state.oasisJourney.mountainPass,work=()=>story().work;
 const move=(map,x,y,dir='up')=>{assert(!passBlocked(map,x,y));state.opening.map=map;state.opening.position={x,y,dir};};
 const command=(event,physical={})=>{const e=canonicalMountainPassWorkCommand(state,event,false,physical);if(!e)return null;const applied=applyMountainPassWorkEvent(work(),e);if(applied)events.push(e);return applied;};
 const reset=()=>controller=new MountainPassGuide(()=>state,()=>null,command);
 const save=label=>snapshots.push({label,work:structuredClone(work()),opening:{map:state.opening.map,position:{...state.opening.position}}});
 const restore=()=>{const before=structuredClone(work());state=JSON.parse(JSON.stringify(state));state.oasisJourney.mountainPass.work=validateMountainPassWork(work());reset();assert.deepEqual(work(),before);restores.push(work().phase);};
 const tickUntil=phase=>{let ticks=0;while(work().phase!==phase&&ticks<8000){controller.tick(50);ticks++;assert.deepEqual(validateMountainPassWork(work()),work());for(const p of controller.physical().entityTargets)assert(!passBlocked(p.map,p.x,p.y));if(ticks===50){save('partial-'+work().phase);restore();}}assert.equal(work().phase,phase,'Measured guide reaches '+phase);};
 move('passcourt',48,29);reset();assert.equal(command({type:'start-guide',route,variant}),null);story().agreed=true;
 const unavailable=state.opening.facts.mountainShelterPassed;state.opening.facts.mountainShelterPassed=false;assert.equal(command({type:'start-guide',route,variant}),null);state.opening.facts.mountainShelterPassed=unavailable;
 assert.equal(command({type:'start-guide',route:route==='shelter-first'?'station-first':'shelter-first',variant:variant==='wrong-time'?'wrong-need':'wrong-time'}),true);assert.equal(work().route,route);assert.equal(work().variant,variant);
 const held=structuredClone(work());state.time.isPaused=true;for(let i=0;i<30;i++)controller.tick(50);assert.deepEqual(work(),held);state.time.isPaused=false;
 assert.equal(command({type:'guide-warp',map:'passlanding',x:37,y:30,dir:'left'}),null);
 move('passcouncil',15,21);tickUntil('await-plan');assert(passSame(work().guide,guide.meeting));save('meeting');assert.equal(command({type:'agree-rehearsal'}),null);story().briefed=true;assert.equal(command({type:'agree-rehearsal'}),null);move('passcourt',50,30);assert.equal(command({type:'agree-rehearsal'}),true);move('passcouncil',15,21);
 for(let n=0;n<3;n++){
  tickUntil('await-stop');const stop=passCurrentStop(work()),p=stops[stop];assert(passSame(work().guide,p));save(stop+'-arrival');
  const waiting=structuredClone(work());for(let i=0;i<30;i++)controller.tick(50);assert.deepEqual(work(),waiting,'Walking never checks a stop');
  assert.equal(command({type:'check-stop',stop}),null);story().stopReplies.push(stop);assert.equal(command({type:'check-stop',stop,map:p.map,x:p.x,y:p.y}),null,'Payload cannot move the distant player');
  const card=spaces[p.map].objects.find(o=>o.activity==='pass-stop-check'&&o.stop===stop);move(p.map,card.x,card.y+1);
  assert.equal(command({type:'check-stop',stop:stop==='shelter'?'station':'shelter'}),null);assert.equal(command({type:'check-stop',stop}),true);save(stop+'-checked');restore();move('passcouncil',15,21);
 }
 assert.equal(work().phase,'await-summary');assert.equal(work().reported,false);assert.equal(command({type:'agree-summary'}),null);story().summaryAgreed=true;assert.equal(command({type:'agree-summary'}),null);move('highpass',47,30);assert.equal(command({type:'agree-summary'}),true);save('onward');restore();move('passcouncil',15,21);tickUntil('await-retelling');assert(passSame(work().guide,guide.onward));save('next-guide');
 for(const[type,flag]of [['hear-retelling','retellingHeard'],['correct-retelling','corrected'],['agree-condition','conditionAgreed']]){
  assert.equal(command({type}),null);story()[flag]=true;assert.equal(command({type}),null);move('passlanding',36,30);assert.equal(command({type}),true);save(flag);restore();move('passcouncil',15,21);
 }
 tickUntil('await-report');assert(passSame(work().guide,guide.report));assert.equal(command({type:'report-rehearsal'}),null);story().reported=true;assert.equal(command({type:'report-rehearsal'}),null);move('passcourt',48,29);assert.equal(command({type:'report-rehearsal'}),true);save('reported');restore();
 const done=structuredClone(work());for(const type of ['start-guide','agree-rehearsal','check-stop','agree-summary','hear-retelling','correct-retelling','agree-condition','report-rehearsal','guide-arrived'])assert.equal(command({type,stop:'shelter'}),null);assert.deepEqual(work(),done);
 for(const[key,value]of Object.entries(predecessor.oasisJourney))assert.deepEqual(state.oasisJourney[key],value,key);
 for(const key of ['words','letters','trialHistory','facts'])assert.deepEqual(state.opening[key],predecessor.opening[key],key);
 return {state,events,snapshots,restores,route,variant,sourceFixtures:'Actual accepted Shelter reader parent. Agreement, briefing, checked-stop replies, linked summary, model-heard retelling, correction, condition and report flags plus player approaches are explicit authored source fixtures. The controller runs measured NativeGridWalker movement. No played voice, teaching, public save codec, registered map, trial or browser journey is inferred.'};
}
