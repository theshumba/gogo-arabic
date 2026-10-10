import assert from 'node:assert/strict';
import {MountainHearthWorkers} from '../src/game/systems/MountainHearthWorkers.js';
import {freshMountainHearth,validateMountainHearth,applyMountainHearthEvent,mountainHearthConversation,mountainHearthTurn,mountainHearthReadings,HEARTH_RETURNS,MOUNTAIN_HEARTH_LINES} from '../src/data/oasis/mountainHearth.js';
import {canonicalMountainHearthCommand,mountainHearthCanWrite,mountainHearthPeople} from '../src/data/oasis/mountainHearthCommands.js';
import {MOUNTAIN_HEARTH_WORDS} from '../src/data/oasis/mountainHearthCurriculum.js';
import {MOUNTAIN_HEARTH_SPACES as spaces} from '../src/data/oasis/mountainHearthPlaces.js';
import {hearthBlocked,hearthLedger} from '../src/data/oasis/mountainHearthWork.js';
import {mountainHearthDemoMoment,mountainHearthDemoPose} from '../src/data/oasis/mountainHearthDemo.js';
export function exerciseMountainHearthStory(predecessor,{variant='breakfast',order='cook-first',demo=false,startChapter=null,skipBefore=null}={}){
 assert(demo||!startChapter&&!skipBefore,'Chapters and skips are demo-only');
 let state=structuredClone(predecessor),controller,token=0,halted=false;const events=[],snapshots=[],restores=[],seen=new Set();
 state.oasisJourney.mountainHearth=freshMountainHearth();if(demo)state.demo={opening:structuredClone(state.opening)};
 state.time={...state.time,isPaused:false};state.settings={...state.settings,reducedMotion:false};
 const o=()=>demo?state.demo.opening:state.opening,s=()=>state.oasisJourney.mountainHearth;
 if(!demo)for(const id of Object.keys(MOUNTAIN_HEARTH_WORDS)){assert(!o().words[id],'New nouns must not overwrite earlier records');const modality=o().profile==='beginner'?'listen':'read';o().words[id]={taughtAt:1,primary:modality,modalities:{[modality]:{taughtAt:1}},sourceTeachingFixture:true};}
 const command=(e,physical={})=>{const canon=canonicalMountainHearthCommand(state,e,demo,physical);if(!canon)return null;const changed=applyMountainHearthEvent(s(),canon,{demo});if(changed){events.push(canon);assert.deepEqual(validateMountainHearth(s(),{demo}),s());}return changed;};
 const reset=()=>controller=new MountainHearthWorkers(()=>state,()=>null,command,()=>halted,demo);
 const save=label=>snapshots.push({label,story:structuredClone(s()),ledger:hearthLedger(s().work),opening:{map:o().map,position:{...o().position}}});
 const restore=label=>{const before=structuredClone(s());state=JSON.parse(JSON.stringify(state));state.oasisJourney.mountainHearth=validateMountainHearth(s(),{demo});reset();assert.deepEqual(s(),before);restores.push(label||s().phase);};
 const move=(map,x,y,dir='up')=>{assert(!hearthBlocked(map,x,y));assert(!mountainHearthPeople(map,s()).some(p=>p.x===x&&p.y===y));o().map=map;o().position={x,y,dir};};
 const approach=(map,target)=>{for(const[dx,dy]of[[-1,0],[1,0],[0,1],[0,-1]]){const p={x:target.x+dx,y:target.y+dy};if(!hearthBlocked(map,p.x,p.y)&&!mountainHearthPeople(map,s()).some(n=>n.x===p.x&&n.y===p.y)){move(map,p.x,p.y);return;}}throw new Error('No clear source player approach.');};
 const person=id=>{const found=Object.keys(spaces).flatMap(map=>mountainHearthPeople(map,s()).filter(p=>p.id===id).map(p=>({map,...p})))[0];assert(found,id);approach(found.map,found);};
 const object=(map,id)=>{const item=spaces[map].objects.find(p=>p.id===id);assert(item,id);const support=item.on?spaces[map].objects.find(p=>p.id===item.on):item;approach(map,{...support,x:support.x+(support.w||1)-1});};
 const answer=(ctx,t,wrong=false)=>{const selected=wrong?t.choices.find(id=>id!==t.answer):t.answer,writing=!wrong&&!demo&&mountainHearthCanWrite(o(),s());return {type:'answer',...ctx,selected,mode:writing?'written':'selected',...(writing?{text:MOUNTAIN_HEARTH_LINES[selected].ar}:{}),token:'source-hearth-'+(++token),at:token};};
 const talk=()=>{
  const initial=mountainHearthConversation(s());assert(initial);person(initial.person);
  while(mountainHearthConversation(s())?.id===initial.id){
   const c=mountainHearthConversation(s()),t=mountainHearthTurn(s()),ctx={id:c.id,turn:s().turn,revision:s().revision};
   assert.equal(command(answer(ctx,t)),false,'An unheard prompt cannot be answered');assert.equal(command({type:'hear',...ctx}),true);
   for(const line of t.choices)assert.equal(command({type:'model',...ctx,line}),true);
   if(!demo&&['family','household','revision'].includes(c.id)&&s().turn===0){assert.equal(command(answer(ctx,t,true)),true);assert.equal(s().turn,0);save(c.id+'-wrong');restore();}
   if(t.repeat){assert.equal(command(answer(ctx,t)),false,'Repetition is required');assert.equal(command({type:'replay',...ctx,line:t.repeat}),true);}
   const before=structuredClone(s());assert.equal(command({type:'hear',...ctx,revision:ctx.revision+99}),null);assert.deepEqual(s(),before);
   assert.equal(command(answer(ctx,t)),true);assert.equal(command({type:'hear',...ctx}),null,'Earlier callbacks stay stale');restore('reply-'+c.id+'-'+ctx.turn);
  }save(initial.id+'-complete');
 };
 const tickUntilReady=()=>{
  move('hearthcourtyard',60,28);let ticks=0;while(s().phase==='working'&&ticks++<20000){controller.tick(50);
   for(const[role,a]of Object.entries(s().work.actors)){const key=role+':'+a.task+':'+a.started+':'+a.map;if(!seen.has(key)){seen.add(key);save('partial-'+key);restore(key);}}
   if(hearthLedger(s().work).trayFood&&!seen.has('held-tray')){seen.add('held-tray');save('carrying');const held=structuredClone(s());halted=true;for(let i=0;i<20;i++)controller.tick(50);assert.deepEqual(s(),held);halted=false;state.time.isPaused=true;for(let i=0;i<20;i++)controller.tick(50);assert.deepEqual(s(),held);state.time.isPaused=false;}
  }assert.equal(s().phase,'find-meal','Actual finite source work completes');save('meal-ready');
 };
 if(startChapter){state.oasisJourney.mountainHearth=mountainHearthDemoMoment(startChapter,variant,order);assert(s());const pose=mountainHearthDemoPose(startChapter,variant,order);assert(pose);move(pose.map,pose.position.x,pose.position.y,pose.position.dir);save('chapter-'+startChapter);restore();}
 reset();if(s().phase==='idle'){person('hearthnaylaorganiser');assert.equal(command({type:'start',variant,order}),true);}
 if(skipBefore){assert.equal(command({type:'skip',id:skipBefore,variant,order}),true);save('skipped-'+skipBefore);restore();}
 while(!s().reported){
  if(mountainHearthConversation(s())){talk();continue;}
  for(const type of ['record-requests','revise-plan','confirm-plan','start-job','confirm-meal','report-meal'])assert.equal(command({type,role:'cook'}),null,'Only conversation completion owns this work consequence');
  if(s().phase==='working'){tickUntilReady();continue;}
  const id=s().phase.slice(5),c=mountainHearthConversation({...s(),phase:id+'-talk'});assert(c,s().phase);person(c.person);assert.equal(command({type:'meet',person:c.person}),true);
 }
 assert.equal(s().work.meal,'supper');assert(s().afterWorkRest&&s().morningRestRequested&&s().neighbourTold);assert.equal(hearthLedger(s().work).served,4);assert.equal(hearthLedger(s().work).rawReserve,4);assert.equal(hearthLedger(s().work).flourReserve,1);
 for(const reading of mountainHearthReadings()){object(reading.map,reading.object);assert.equal(command({type:'reading',id:reading.id,selected:reading.answer}),false);if(s().readings.includes(reading.id))continue;for(const line of reading.models)assert.equal(command({type:'reading-model',id:reading.id,line}),true);assert.equal(command({type:'reading',id:reading.id,selected:reading.models.find(id=>id!==reading.answer)}),false);assert.equal(command({type:'reading',id:reading.id,selected:reading.answer}),true);assert.equal(command({type:'reading',id:reading.id,selected:reading.answer}),false);save('reading-'+reading.id);restore();}
 for(const[id,npc]of Object.entries(HEARTH_RETURNS)){person(npc);assert.equal(command({type:'return',id}),true);assert.equal(command({type:'return',id}),false);}
 object('hearthcourtyard','hearth-family-rest-bench');assert.equal(command({type:'rest'}),true);object('hearthterrace','hearth-terrace-remembered-card');assert.equal(command({type:'discover'}),true);person('hearthlubnaneighbour');for(const id of ['meal-memory','rest-memory'])assert.equal(command({type:'personal',id}),true);save('remembered');restore();
 for(const[k,v]of Object.entries(predecessor.oasisJourney))assert.deepEqual(state.oasisJourney[k],v,'Earlier journey '+k);
 if(demo){assert.deepEqual(state.opening,predecessor.opening);assert.equal(s().attempts.length,0);assert.equal(s().practised.length,0);}else for(const[k,v]of Object.entries(predecessor.opening))if(k==='words')for(const[id,record]of Object.entries(v))assert.deepEqual(state.opening.words[id],record,id);else if(!['map','position'].includes(k))assert.deepEqual(state.opening[k],v,k);
 return {state,events,snapshots,restores,variant,order,demo,startChapter,skipBefore,sourceFixtures:'New noun teaching/modality, model ends and adjacent player approaches are explicit source fixtures. Actual bounded workers run measured NativeGridWalker movement, authored portals and real work timers. Whole story-leaf JSON round trips are not main/public backup migration. Demo chapters/skips are authored consequences, not walked or earned learning. Selected/written replies are not speech. No decoded voice, runtime registration, actual normal/public browser, trial or human outcome is inferred.'};
}
