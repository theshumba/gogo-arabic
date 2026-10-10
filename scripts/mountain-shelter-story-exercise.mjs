import assert from 'node:assert/strict';
import {MountainShelterWorkers} from '../src/game/systems/MountainShelterWorkers.js';
import {freshMountainShelter,validateMountainShelter,applyMountainShelterEvent,mountainShelterConversation,mountainShelterTurn,mountainShelterReadings,mountainShelterInspections,SHELTER_RETURNS,MOUNTAIN_SHELTER_LINES} from '../src/data/oasis/mountainShelter.js';
import {canonicalMountainShelterCommand,mountainShelterCanWrite,mountainShelterPeople} from '../src/data/oasis/mountainShelterCommands.js';
import {MOUNTAIN_SHELTER_WORDS} from '../src/data/oasis/mountainShelterCurriculum.js';
import {MOUNTAIN_SHELTER_SPACES as spaces} from '../src/data/oasis/mountainShelterPlaces.js';
import {shelterBlocked,shelterLedger} from '../src/data/oasis/mountainShelterWork.js';
import {mountainShelterDemoMoment,mountainShelterDemoPose} from '../src/data/oasis/mountainShelterDemo.js';
export function exerciseMountainShelterStory(predecessor,{variant='sami-quiet',order='cloth-first',demo=false,startChapter=null,skipBefore=null}={}){
 assert(demo||!startChapter&&!skipBefore,'Chapters and skips are demo-only');
 let state=structuredClone(predecessor),controller,token=0,halted=false;const events=[],snapshots=[],restores=[],seen=new Set();
 state.oasisJourney.mountainShelter=freshMountainShelter();if(demo)state.demo={opening:structuredClone(state.opening)};
 state.time={...state.time,isPaused:false};state.settings={...state.settings,reducedMotion:false};
 const o=()=>demo?state.demo.opening:state.opening,s=()=>state.oasisJourney.mountainShelter;
 if(!demo)for(const id of Object.keys(MOUNTAIN_SHELTER_WORDS)){assert(!o().words[id],'New nouns must not overwrite earlier records');const modality=o().profile==='beginner'?'listen':'read';o().words[id]={taughtAt:1,primary:modality,modalities:{[modality]:{taughtAt:1}},sourceTeachingFixture:true};}
 const command=(e,physical={})=>{const canon=canonicalMountainShelterCommand(state,e,demo,physical);if(!canon)return null;const changed=applyMountainShelterEvent(s(),canon,{demo});if(changed){events.push(canon);assert.deepEqual(validateMountainShelter(s(),{demo}),s());}return changed;};
 const reset=()=>controller=new MountainShelterWorkers(()=>state,()=>null,command,()=>halted,demo);
 const save=label=>snapshots.push({label,story:structuredClone(s()),ledger:shelterLedger(s().work),opening:{map:o().map,position:{...o().position}}});
 const restore=label=>{const before=structuredClone(s());state=JSON.parse(JSON.stringify(state));state.oasisJourney.mountainShelter=validateMountainShelter(s(),{demo});reset();assert.deepEqual(s(),before);restores.push(label||s().phase);};
 const move=(map,x,y,dir='up')=>{assert(!shelterBlocked(map,x,y));assert(!mountainShelterPeople(map,s()).some(p=>p.x===x&&p.y===y));o().map=map;o().position={x,y,dir};};
 const approach=(map,target)=>{for(const[dx,dy]of[[-1,0],[1,0],[0,1],[0,-1]]){const p={x:target.x+dx,y:target.y+dy};if(!shelterBlocked(map,p.x,p.y)&&!mountainShelterPeople(map,s()).some(n=>n.x===p.x&&n.y===p.y)){move(map,p.x,p.y);return;}}throw new Error('No clear source player approach.');};
 const person=id=>{const found=Object.keys(spaces).flatMap(map=>mountainShelterPeople(map,s()).filter(p=>p.id===id).map(p=>({map,...p})))[0];assert(found,id);approach(found.map,found);};
 const object=(map,id)=>{const item=spaces[map].objects.find(p=>p.id===id);assert(item,id);const support=item.on?spaces[map].objects.find(p=>p.id===item.on):item;approach(map,support);};
 const answer=(ctx,t,wrong=false)=>{const selected=wrong?t.choices.find(id=>id!==t.answer):t.answer,writing=!wrong&&!demo&&mountainShelterCanWrite(o(),s());return {type:'answer',...ctx,selected,mode:writing?'written':'selected',...(writing?{text:MOUNTAIN_SHELTER_LINES[selected].ar}:{}),token:'source-shelter-'+(++token),at:token};};
 const talk=()=>{
  const initial=mountainShelterConversation(s());assert(initial);person(initial.person);
  while(mountainShelterConversation(s())?.id===initial.id){
   const c=mountainShelterConversation(s()),t=mountainShelterTurn(s()),ctx={id:c.id,turn:s().turn,revision:s().revision};
   assert.equal(command(answer(ctx,t)),false,'An unheard prompt cannot be answered');assert.equal(command({type:'hear',...ctx}),true);
   for(const line of t.choices)assert.equal(command({type:'model',...ctx,line}),true);
   if(!demo&&['sami-request','assignment','promise'].includes(c.id)&&s().turn===0){assert.equal(command(answer(ctx,t,true)),true);assert.equal(s().turn,0);save(c.id+'-wrong');restore();}
   if(t.repeat){assert.equal(command(answer(ctx,t)),false,'Repetition is required');assert.equal(command({type:'replay',...ctx,line:t.repeat}),true);}
   const before=structuredClone(s());assert.equal(command({type:'hear',...ctx,revision:ctx.revision+99}),null);assert.deepEqual(s(),before);
   assert.equal(command(answer(ctx,t)),true);assert.equal(command({type:'hear',...ctx}),null,'Earlier callbacks stay stale');restore('reply-'+c.id+'-'+ctx.turn);
  }save(initial.id+'-complete');
 };
 const tickUntilReady=()=>{
  move('sheltercourt',36,35);let ticks=0;while(s().phase==='working'&&ticks++<20000){controller.tick(50);
   for(const[role,a]of Object.entries(s().work.actors)){const key=role+':'+a.task+':'+a.started+':'+a.map;if(!seen.has(key)){seen.add(key);save('partial-'+key);restore(key);}}
   if(['curtain','cover','bench','shelf'].some(id=>shelterLedger(s().work)[id]==='carried')&&!seen.has('held-output')){seen.add('held-output');save('carrying');const held=structuredClone(s());halted=true;for(let i=0;i<20;i++)controller.tick(50);assert.deepEqual(s(),held);halted=false;state.time.isPaused=true;for(let i=0;i<20;i++)controller.tick(50);assert.deepEqual(s(),held);state.time.isPaused=false;}
  }assert.equal(s().phase,'find-quiet-explain','Actual finite source work completes');save('work-ready');
 };
 if(startChapter){state.oasisJourney.mountainShelter=mountainShelterDemoMoment(startChapter,variant,order);assert(s());const pose=mountainShelterDemoPose(startChapter,variant,order);assert(pose);move(pose.map,pose.position.x,pose.position.y,pose.position.dir);save('chapter-'+startChapter);restore();}
 reset();if(s().phase==='idle'){person('shelterbasimcoordinator');assert.equal(command({type:'start',variant,order}),true);}
 if(skipBefore){assert.equal(command({type:'skip',id:skipBefore,variant,order}),true);save('skipped-'+skipBefore);restore();}
 while(!s().reported){
  if(mountainShelterConversation(s())){talk();continue;}
  for(const type of ['record-requests','reserve-supplies','start-job','check-place','correct-assignments','keep-promise','report-work'])assert.equal(command({type,role:'tools'}),null,'Only conversation completion owns this work consequence');
  if(s().phase==='working'){tickUntilReady();continue;}
  if(s().phase.startsWith('inspect-')){
   const r=mountainShelterInspections().find(r=>s().phase==='inspect-'+r.id);assert(r);
   const before=structuredClone(s());person('shelterbasimcoordinator');assert.equal(command({type:'inspection',id:r.id,selected:r.answer}),null,'The actual bay must be approached');assert.deepEqual(s(),before);
   object(r.map,r.object);assert.equal(command({type:'inspection',id:r.id,selected:r.answer}),false,'Both models precede the place check');
   for(const line of r.models)assert.equal(command({type:'inspection-model',id:r.id,line}),true);
   restore('heard-inspection-'+r.id);assert.equal(command({type:'inspection',id:r.id,selected:r.models.find(id=>id!==r.answer)}),false);
   assert.equal(command({type:'inspection',id:r.id,selected:r.answer}),true);save('inspected-'+r.id);restore();continue;
  }
  const id=s().phase.slice(5),c=mountainShelterConversation({...s(),phase:id+'-talk'});assert(c,s().phase);person(c.person);assert.equal(command({type:'meet',person:c.person}),true);
 }
 assert(s().oldAssignmentRetained&&s().promiseClarified&&s().work.assignmentsCorrected&&s().work.quietChecked&&s().work.dryChecked);assert.equal(shelterLedger(s().work).quietVisitor,variant==='sami-quiet'?'sami':'rana');
 for(const reading of mountainShelterReadings(s())){object(reading.map,reading.object);assert.equal(command({type:'reading',id:reading.id,selected:reading.answer}),false);if(s().readings.includes(reading.id))continue;for(const line of reading.models)assert.equal(command({type:'reading-model',id:reading.id,line}),true);assert.equal(command({type:'reading',id:reading.id,selected:reading.models.find(id=>id!==reading.answer)}),false);assert.equal(command({type:'reading',id:reading.id,selected:reading.answer}),true);assert.equal(command({type:'reading',id:reading.id,selected:reading.answer}),false);save('reading-'+reading.id);restore();}
 for(const[id,npc]of Object.entries(SHELTER_RETURNS)){person(npc);assert.equal(command({type:'return',id}),true);assert.equal(command({type:'return',id}),false);}
 object('sheltercourt','shelter-court-rest');assert.equal(command({type:'rest'}),true);object('shelterstore','shelter-store-old-card');assert.equal(command({type:'discover'}),true);for(const[id,npc]of [['work-memory',SHELTER_RETURNS.sami],['quiet-memory',SHELTER_RETURNS.rana]]){person(npc);assert.equal(command({type:'personal',id}),true);}save('remembered');restore();
 for(const[k,v]of Object.entries(predecessor.oasisJourney))assert.deepEqual(state.oasisJourney[k],v,'Earlier journey '+k);
 if(demo){assert.deepEqual(state.opening,predecessor.opening);assert.equal(s().attempts.length,0);assert.equal(s().practised.length,0);}else for(const[k,v]of Object.entries(predecessor.opening))if(k==='words')for(const[id,record]of Object.entries(v))assert.deepEqual(state.opening.words[id],record,id);else if(!['map','position'].includes(k))assert.deepEqual(state.opening[k],v,k);
 return {state,events,snapshots,restores,variant,order,demo,startChapter,skipBefore,sourceFixtures:'New noun teaching/modality, model ends and adjacent player approaches are explicit source fixtures. Actual bounded workers run measured NativeGridWalker movement, authored portals and real work timers. Whole story-leaf JSON round trips are not main/public backup migration. Demo chapters/skips are authored consequences, not walked or earned learning. Selected/written replies are not speech. No decoded voice, runtime registration, actual normal/public browser, trial or human outcome is inferred.'};
}
