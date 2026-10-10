import assert from 'node:assert/strict';
import {MountainArrivalTraveller} from '../src/game/systems/MountainArrivalTraveller.js';
import {freshMountainArrival,validateMountainArrival,applyMountainArrivalEvent,mountainArrivalConversation,mountainArrivalTurn,mountainArrivalReadings,ARRIVAL_RETURNS,MOUNTAIN_ARRIVAL_LINES} from '../src/data/oasis/mountainArrival.js';
import {canonicalMountainArrivalCommand,mountainArrivalCanWrite} from '../src/data/oasis/mountainArrivalCommands.js';
import {MOUNTAIN_ARRIVAL_WORDS} from '../src/data/oasis/mountainArrivalCurriculum.js';
import {MOUNTAIN_ARRIVAL_SPACES as spaces} from '../src/data/oasis/mountainArrivalPlaces.js';
import {projectMountainArrivalSpace} from '../src/data/oasis/mountainArrivalProjection.js';
import {arrivalAt,arrivalTerrainBlocked,arrivalPortals,mountainArrivalRoute} from '../src/data/oasis/mountainArrivalWork.js';
import {mountainArrivalDemoMoment,mountainArrivalDemoPose} from '../src/data/oasis/mountainArrivalDemo.js';
export function exerciseMountainArrivalStory(predecessor,situation='heat',{demo=false,startChapter=null,skipBefore=null}={}){
 assert(demo||!startChapter&&!skipBefore,'Chapter and skip fixtures are demo-only');
 let state=structuredClone(predecessor),controller,token=0;const events=[],snapshots=[],restores=[];
 state.oasisJourney.mountainArrival=freshMountainArrival();if(demo)state.demo={opening:structuredClone(state.opening)};
 state.time={...state.time,isPaused:false};state.settings={...state.settings,reducedMotion:false};
 const o=()=>demo?state.demo.opening:state.opening,s=()=>state.oasisJourney.mountainArrival;
 if(!demo)for(const id of Object.keys(MOUNTAIN_ARRIVAL_WORDS)){assert(!o().words[id],'Source definition must remain new: '+id);const modality=o().profile==='beginner'?'listen':'read';o().words[id]={taughtAt:1,primary:modality,modalities:{[modality]:{taughtAt:1}},sourceTeachingFixture:true};}
 const command=(e,physical={})=>{const c=canonicalMountainArrivalCommand(state,e,demo,physical);if(!c)return null;const changed=applyMountainArrivalEvent(s(),c,{demo});if(changed){events.push(c);assert.deepEqual(validateMountainArrival(s(),{demo}),s());}return changed;};
 const reset=()=>controller=new MountainArrivalTraveller(()=>state,()=>null,command,()=>false,demo);
 const save=label=>snapshots.push({label,story:structuredClone(s()),opening:{map:o().map,position:{...o().position}}});
 const restore=()=>{const before=structuredClone(s());state=JSON.parse(JSON.stringify(state));state.oasisJourney.mountainArrival=validateMountainArrival(s(),{demo});reset();assert.deepEqual(s(),before);restores.push(s().phase);};
 const move=(map,x,y,dir='up')=>{const world=projectMountainArrivalSpace(map,s().work);assert(world);assert(!arrivalTerrainBlocked(map,x,y));assert(!world.people.some(p=>p.x===x&&p.y===y));o().map=map;o().position={x,y,dir};};
 const approach=(map,target)=>{for(const[dx,dy]of[[-1,0],[1,0],[0,1],[0,-1]]){const p={x:target.x+dx,y:target.y+dy};if(!arrivalTerrainBlocked(map,p.x,p.y)&&!projectMountainArrivalSpace(map,s().work).people.some(n=>n.x===p.x&&n.y===p.y)){move(map,p.x,p.y);return;}}throw new Error('No clear source approach.');};
 const person=id=>{const found=Object.keys(spaces).flatMap(map=>projectMountainArrivalSpace(map,s().work).people.filter(p=>p.id===id).map(p=>({map,...p})))[0];assert(found);approach(found.map,found);};
 const object=(map,id)=>{const source=spaces[map],item=source.objects.find(p=>p.id===id);assert(item);const support=item.on?source.objects.find(p=>p.id===item.on):item;approach(map,{...support,x:support.x+(support.w||1)-1});};
 const answerEvent=(ctx,t,wrong=false)=>{const selected=wrong?t.choices.find(id=>id!==t.answer):t.answer,writing=!wrong&&mountainArrivalCanWrite(o(),s(),demo)&&!demo;return {type:'answer',...ctx,selected,mode:writing?'written':'selected',...(writing?{text:MOUNTAIN_ARRIVAL_LINES[selected].ar}:{}),token:'source-arrival-'+(++token),at:token};};
 const talk=()=>{
  const initial=mountainArrivalConversation(s());assert(initial);person(initial.person);
  while(mountainArrivalConversation(s())?.id===initial.id){
   const c=mountainArrivalConversation(s()),t=mountainArrivalTurn(s()),ctx={id:c.id,turn:s().turn,revision:s().revision};
   assert.equal(command(answerEvent(ctx,t)),false,'Unheard prompt cannot be answered');
   assert.equal(command({type:'hear',...ctx}),true);
   for(const line of t.choices)assert.equal(command({type:'model',...ctx,line}),true);
   if(!demo&&['request','weather'].includes(c.id)&&s().turn===0){assert.equal(command(answerEvent(ctx,t,true)),true);assert.equal(s().turn,0);save(c.id+'-wrong');restore();}
   if(t.repeat){assert.equal(command(answerEvent(ctx,t)),false,'Required repetition cannot be bypassed');assert.equal(command({type:'replay',...ctx,line:t.repeat}),true);}
   const before=structuredClone(s());assert.equal(command({type:'hear',...ctx,revision:ctx.revision+99}),null);assert.deepEqual(s(),before);
   assert.equal(command(answerEvent(ctx,t)),true);assert.equal(command({type:'hear',...ctx}),null,'Old callback must be stale after the reply');
  }
  save(initial.id+'-complete');restore();
 };
 const follow=()=>{
  const p=s().work.traveller,goal=mountainArrivalRoute(s().work),current=o();
  if(current.map===p.map&&Math.abs(current.position.x-p.x)+Math.abs(current.position.y-p.y)<=4&&!arrivalAt({map:current.map,...current.position},goal))return;
  for(const[dx,dy]of[[0,2],[-2,0],[2,0],[0,-2],[0,3],[-3,0],[3,0],[0,-3]]){const q={map:p.map,x:p.x+dx,y:p.y+dy};if(!arrivalTerrainBlocked(q.map,q.x,q.y)&&!projectMountainArrivalSpace(q.map,s().work).people.some(n=>n.x===q.x&&n.y===q.y)&&!arrivalAt(q,goal)&&!arrivalPortals(q.map).some(t=>arrivalAt(t,q))){move(q.map,q.x,q.y);return;}}
  throw new Error('No clear source following bay.');
 };
 const tickUntil=phase=>{let ticks=0;const seen=new Set();while(s().work.phase!==phase&&ticks<6000){if(s().work.phase==='walking')follow();controller.tick(50);ticks++;const key=s().work.phase+':'+s().work.leg;if(ticks>12&&!seen.has(key)){seen.add(key);save('partial-'+key);restore();}}assert.equal(s().work.phase,phase);};
 if(startChapter){state.oasisJourney.mountainArrival=mountainArrivalDemoMoment(startChapter,situation);assert(s());const pose=mountainArrivalDemoPose(startChapter,situation);move(pose.map,pose.position.x,pose.position.y,pose.position.dir);save('chapter-'+startChapter);restore();}
 reset();
 if(s().phase==='idle'){person('ridgezaynacoordinator');assert.equal(command({type:'start',situation}),true);}
 if(skipBefore){assert.equal(command({type:'skip',id:skipBefore,situation}),true);save('skipped-'+skipBefore);restore();}
 while(s().phase!=='reported'){
  if(mountainArrivalConversation(s())){talk();continue;}
  if(s().phase==='escort'){
   for(const type of ['start-request','clarify-request','confirm-plan','confirm-rest','receive-account','report-arrival'])assert.equal(command({type}),null);
   if(s().work.phase==='walking'){move('ridgeentry',28,28);const waiting=structuredClone(s());for(let i=0;i<30;i++)controller.tick(50);assert.deepEqual(s(),waiting,'Actual distant player pauses the escort');tickUntil('await-rest');}
   person('ridgekamaltraveller');assert.equal(command({type:'meet',person:'ridgekamaltraveller'}),true);continue;
  }
  if(s().phase==='returning'){move('ridgeentry',28,28);tickUntil('await-report');assert.equal(s().phase,'find-watch');continue;}
  const id={'find-guest':'ridgekamaltraveller','find-watch':'ridgelatifawatcher','find-guide':'ridgemahirteacher','find-coordinator':'ridgezaynacoordinator'}[s().phase];assert(id);person(id);assert.equal(command({type:'meet',person:id}),true);
 }
 assert.equal(s().phase,'reported');
 for(const reading of mountainArrivalReadings(s())){object(reading.map,reading.object);assert.equal(command({type:'reading',id:reading.id,selected:reading.answer}),false);for(const line of reading.models)assert.equal(command({type:'reading-model',id:reading.id,line}),true);assert.equal(command({type:'reading',id:reading.id,selected:reading.models.find(id=>id!==reading.answer)}),false);assert.equal(command({type:'reading',id:reading.id,selected:reading.answer}),true);save('reading-'+reading.id);restore();}
 for(const[id,npc]of Object.entries(ARRIVAL_RETURNS)){person(npc);assert.equal(command({type:'return',id}),true);}
 object('ridgeentry','ridge-entry-rest-bench');assert.equal(command({type:'rest'}),true);object('lowerlookout','ridge-lookout-snow-card');assert.equal(command({type:'discover'}),true);person('ridgerubaguide');for(const id of ['rest','companionship'])assert.equal(command({type:'personal',id}),true);save('remembered');restore();
 for(const[k,v]of Object.entries(predecessor.oasisJourney))if(k!=='mountainArrival')assert.deepEqual(state.oasisJourney[k],v,k);
 if(demo)assert.deepEqual(state.opening,predecessor.opening);else for(const[k,v]of Object.entries(predecessor.opening))if(k==='words')for(const[id,record]of Object.entries(v))assert.deepEqual(state.opening.words[id],record,id);else if(!['map','position'].includes(k))assert.deepEqual(state.opening[k],v,k);
 return {state,events,snapshots,restores,situation,demo,startChapter,skipBefore,sourceFixtures:'New-word teaching/modality, model ends and saved player approaches/following positions are explicit source fixtures. Demo chapters and skipped routes are explicit authored consequences, not walked paths or learning evidence. Remaining traveller movement uses the actual measured native walker. Source dialogue choices and writing never become speech. No runtime registration, decoded/played clips, public backup migration, normal/demo browser journey, trial or human outcome is inferred.'};
}
