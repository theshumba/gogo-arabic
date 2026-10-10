import assert from 'node:assert/strict';
import {MountainHealerWorkers} from '../src/game/systems/MountainHealerWorkers.js';
import {freshMountainHealer,validateMountainHealer,applyMountainHealerEvent,mountainHealerConversation,mountainHealerTurn,mountainHealerReadings,HEALER_RETURNS,MOUNTAIN_HEALER_LINES} from '../src/data/oasis/mountainHealer.js';
import {canonicalMountainHealerCommand,mountainHealerCanWrite,mountainHealerPeople} from '../src/data/oasis/mountainHealerCommands.js';
import {MOUNTAIN_HEALER_WORDS} from '../src/data/oasis/mountainHealerCurriculum.js';
import {MOUNTAIN_HEALER_SPACES as spaces} from '../src/data/oasis/mountainHealerPlaces.js';
import {healerBlocked} from '../src/data/oasis/mountainHealerWork.js';
import {mountainHealerDemoMoment,mountainHealerDemoPose} from '../src/data/oasis/mountainHealerDemo.js';
export function exerciseMountainHealerStory(predecessor,{variant='inside',order='chair-first',demo=false,startChapter=null,skipBefore=null}={}){
 assert(['inside','shade'].includes(variant));assert(['chair-first','message-first'].includes(order));
 assert(demo||!startChapter&&!skipBefore,'Chapter and skip fixtures are demo-only');
 let state=structuredClone(predecessor),controller,token=0,halted=false;const events=[],snapshots=[],restores=[];
 state.oasisJourney.mountainHealer=freshMountainHealer();if(demo)state.demo={opening:structuredClone(state.opening)};
 state.time={...state.time,isPaused:false};state.settings={...state.settings,reducedMotion:false};
 const o=()=>demo?state.demo.opening:state.opening,s=()=>state.oasisJourney.mountainHealer;
 if(!demo)for(const id of Object.keys(MOUNTAIN_HEALER_WORDS)){assert(!o().words[id],'Source nouns must not overwrite an earlier record');const modality=o().profile==='beginner'?'listen':'read';o().words[id]={taughtAt:1,primary:modality,modalities:{[modality]:{taughtAt:1}},sourceTeachingFixture:true};}
 const command=(e,physical={})=>{const canon=canonicalMountainHealerCommand(state,e,demo,physical);if(!canon)return null;const changed=applyMountainHealerEvent(s(),canon,{demo});if(changed){events.push(canon);assert.deepEqual(validateMountainHealer(s(),{demo}),s());}return changed;};
 const reset=()=>controller=new MountainHealerWorkers(()=>state,()=>null,command,()=>halted,demo);
 const save=label=>snapshots.push({label,story:structuredClone(s()),opening:{map:o().map,position:{...o().position}}});
 const restore=label=>{const before=structuredClone(s());state=JSON.parse(JSON.stringify(state));state.oasisJourney.mountainHealer=validateMountainHealer(s(),{demo});reset();assert.deepEqual(s(),before);restores.push(label||s().phase);};
 const move=(map,x,y,dir='up')=>{assert(!healerBlocked(map,x,y));assert(!mountainHealerPeople(map,s()).some(p=>p.x===x&&p.y===y));o().map=map;o().position={x,y,dir};};
 const approach=(map,target)=>{for(const[dx,dy]of[[-1,0],[1,0],[0,1],[0,-1]]){const p={x:target.x+dx,y:target.y+dy};if(!healerBlocked(map,p.x,p.y)&&!mountainHealerPeople(map,s()).some(n=>n.x===p.x&&n.y===p.y)){move(map,p.x,p.y);return;}}throw new Error('No clear source approach.');};
 const person=id=>{const found=Object.keys(spaces).flatMap(map=>mountainHealerPeople(map,s()).filter(p=>p.id===id).map(p=>({map,...p})))[0];assert(found);approach(found.map,found);};
 const object=(map,id)=>{const source=spaces[map],item=source.objects.find(p=>p.id===id);assert(item);const support=item.on?source.objects.find(p=>p.id===item.on):item;approach(map,{...support,x:support.x+(support.w||1)-1});};
 const answer=(ctx,t,wrong=false)=>{const selected=wrong?t.choices.find(id=>id!==t.answer):t.answer,writing=!wrong&&!demo&&mountainHealerCanWrite(o(),s(),demo);return {type:'answer',...ctx,selected,mode:writing?'written':'selected',...(writing?{text:MOUNTAIN_HEALER_LINES[selected].ar}:{}),token:'source-healer-'+(++token),at:token};};
 const talk=()=>{
  const initial=mountainHealerConversation(s());assert(initial);person(initial.person);
  while(mountainHealerConversation(s())?.id===initial.id){
   const c=mountainHealerConversation(s()),t=mountainHealerTurn(s()),ctx={id:c.id,turn:s().turn,revision:s().revision};
   assert.equal(command(answer(ctx,t)),false,'An unheard prompt cannot be answered');
   assert.equal(command({type:'hear',...ctx}),true);
   for(const line of t.choices)assert.equal(command({type:'model',...ctx,line}),true);
   if(!demo&&['quiet','family','revision'].includes(c.id)&&s().turn===0){assert.equal(command(answer(ctx,t,true)),true);assert.equal(s().turn,0);save(c.id+'-wrong');restore();}
   if(t.repeat){assert.equal(command(answer(ctx,t)),false,'Required repetition cannot be bypassed');assert.equal(command({type:'replay',...ctx,line:t.repeat}),true);}
   const before=structuredClone(s());assert.equal(command({type:'hear',...ctx,revision:ctx.revision+99}),null);assert.deepEqual(s(),before);
   assert.equal(command(answer(ctx,t)),true);assert.equal(command({type:'hear',...ctx}),null,'An earlier callback stays stale');restore('reply-'+c.id+'-'+ctx.turn);
  }
  save(initial.id+'-complete');
 };
 const tickUntil=(predicate,label)=>{
  move('healerherbgarden',9,30);let ticks=0;const seen=new Set();
  while(!predicate(s())&&ticks<6000){controller.tick(50);ticks++;
   for(const[role,a]of Object.entries(s().work.actors)){const key=role+':'+a.phase+':'+a.map;if(ticks>2&&!seen.has(key)){seen.add(key);save('partial-'+key);restore(key);}}
   if(s().work.towel.carried&&!seen.has('held')){seen.add('held');save('carrying');const held=structuredClone(s());halted=true;for(let i=0;i<20;i++)controller.tick(50);assert.deepEqual(s(),held);halted=false;state.time.isPaused=true;for(let i=0;i<20;i++)controller.tick(50);assert.deepEqual(s(),held);state.time.isPaused=false;}
  }
  assert(predicate(s()),'Actual source workers must finish '+label);
 };
 if(startChapter){state.oasisJourney.mountainHealer=mountainHealerDemoMoment(startChapter,variant,order);assert(s());const pose=mountainHealerDemoPose(startChapter,variant,order);assert(pose);move(pose.map,pose.position.x,pose.position.y,pose.position.dir);save('chapter-'+startChapter);restore();}
 reset();if(s().phase==='idle'){person('courtsihamsteward');assert.equal(command({type:'start',variant,order}),true);}
 if(skipBefore){assert.equal(command({type:'skip',id:skipBefore,variant,order}),true);save('skipped-'+skipBefore);restore();}
 while(!s().reported){
  if(mountainHealerConversation(s())){const id=mountainHealerConversation(s()).id;talk();if(id==='message'&&order==='message-first')tickUntil(s=>s.work.actors.relative.phase==='joined','family arrival before revised chair plan');continue;}
  for(const type of ['record-requests','revise-request','confirm-plan','deliver-message','confirm-help','report-help'])assert.equal(command({type,destination:variant}),null,'Conversation consequences are not direct caller work commands');
  if(s().phase==='helping'){tickUntil(s=>s.phase==='find-relative','prepared chair and visitor arrival');save('prepared-before-message');continue;}
  if(s().phase==='waiting'){tickUntil(s=>s.phase==='find-help','both actual help tasks');save('both-help-ready');continue;}
  const id={'find-quiet':'courtbadrvisitor','find-family':'courtruqayyavisitor','find-steward':'courtsihamsteward','find-healer':'courtanwarhealer','find-plan':'courtsihamsteward','find-relative':'courtmunaaccompanier','find-help':'courtbadrvisitor','find-report':'courtsihamsteward'}[s().phase];assert(id,s().phase);person(id);assert.equal(command({type:'meet',person:id}),true);
 }
 assert.equal(s().work.towel.placed,variant);assert.equal(s().recipient,'courtmunaaccompanier');assert.notEqual(s().initialDestination,s().destination);assert.equal(s().work.actors.relative.phase,'joined');
 for(const reading of mountainHealerReadings(s())){object(reading.map,reading.object);assert.equal(command({type:'reading',id:reading.id,selected:reading.answer}),false);if(s().readings.includes(reading.id))continue;for(const line of reading.models)assert.equal(command({type:'reading-model',id:reading.id,line}),true);assert.equal(command({type:'reading',id:reading.id,selected:reading.models.find(id=>id!==reading.answer)}),false);assert.equal(command({type:'reading',id:reading.id,selected:reading.answer}),true);assert.equal(command({type:'reading',id:reading.id,selected:reading.answer}),false);save('reading-'+reading.id);restore();}
 for(const[id,npc]of Object.entries(HEALER_RETURNS)){person(npc);assert.equal(command({type:'return',id}),true);assert.equal(command({type:'return',id}),false);}
 object('healercourt','healer-court-side-bench');assert.equal(command({type:'rest'}),true);object('healerspringwalk','healer-spring-pool');assert.equal(command({type:'discover'}),true);person('courtsamargardener');for(const id of ['names','remembered-visit'])assert.equal(command({type:'personal',id}),true);save('remembered');restore();
 for(const[k,v]of Object.entries(predecessor.oasisJourney))if(k!=='mountainHealer')assert.deepEqual(state.oasisJourney[k],v,'Earlier journey '+k);
 if(demo){assert.deepEqual(state.opening,predecessor.opening);assert.equal(s().attempts.length,0);assert.equal(s().practised.length,0);}else for(const[k,v]of Object.entries(predecessor.opening))if(k==='words')for(const[id,record]of Object.entries(v))assert.deepEqual(state.opening.words[id],record,id);else if(!['map','position'].includes(k))assert.deepEqual(state.opening[k],v,k);
 return {state,events,snapshots,restores,variant,order,demo,startChapter,skipBefore,sourceFixtures:'New noun teaching/modality, model ends and saved player approaches are explicit source fixtures. Three helpers use measured NativeGridWalker movement. Demo chapters/skips are explicit authored consequences, without claimed walked paths or learning. Whole story-leaf JSON round trips are not main/public backup migration. Selected/written replies are not speech. No decoded clips, runtime registration, normal/demo browser learning, trial or human outcome is inferred.'};
}
