// Actual source commands/controller, with explicit prior gates, teaching, model ends and player approaches.
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {BEDOUIN_WEAVERS_DISTRICT} from '../src/data/oasis/bedouinWeaversCurriculum.js';
import {BEDOUIN_WEAVERS_IDS as ids,BEDOUIN_WEAVERS_STATIONS as stations} from '../src/data/oasis/bedouinWeaversPlaces.js';
import {nativeSpaceBlocked} from '../src/data/oasis/nativePlaceTools.js';
import {freshBedouinWeavers,validateBedouinWeavers,applyBedouinWeaversEvent,bedouinWeaversConversation,bedouinWeaversTurn,bedouinWeaversLine,bedouinWeaversReadings,WEAVERS_RETURNS} from '../src/data/oasis/bedouinWeavers.js';
import {canonicalBedouinWeaversCommand,bedouinWeaversCanWrite} from '../src/data/oasis/bedouinWeaversCommands.js';
import {projectBedouinWeaversSpace} from '../src/data/oasis/bedouinWeaversProjection.js';
import {weaversSame} from '../src/data/oasis/bedouinWeaversWork.js';
import {BedouinWeaversWorkers} from '../src/game/systems/BedouinWeaversWorkers.js';
export function weaversStoryFixture(profile='reader',demo=false){
 const modality=profile==='beginner'?'listen':'read';
 const opening={profile,map:'weaverscourt',position:{x:37,y:28,dir:'up'},facts:{campWelcomePassed:true,campHerdsPassed:true},words:Object.fromEntries(BEDOUIN_WEAVERS_DISTRICT.words.map(id=>[id,{taughtAt:1,primary:modality,modalities:{[modality]:{taughtAt:1}}}]))};
 return {opening:demo?{...opening,facts:{},words:{}}:opening,...(demo?{demo:{opening:structuredClone(opening)}}:{}),oasisJourney:{campaign:{pages:['farmland']},campWeavers:freshBedouinWeavers()},time:{totalGameMinutes:360,isPaused:false},settings:{reducedMotion:false}};
}
export function exerciseWeaversStory(variant='stripes',profile='reader',{demo=false,wrong=false,change=false}={}){
 let state=weaversStoryFixture(profile,demo),controller,ticks=0,nonce=0;const snapshots={},trace=[],restores=[];
 const s=()=>state.oasisJourney.campWeavers,o=()=>demo?state.demo.opening:state.opening;
 const command=(e,physical={})=>{
  const event=canonicalBedouinWeaversCommand(state,e,demo,physical);
  if(!event||!applyBedouinWeaversEvent(s(),event,demo))return false;
  assert.deepEqual(validateBedouinWeavers(s(),{demo}),s());trace.push({...event,phase:s().phase,workPhase:s().work.phase});return true;
 };
 const getController=()=>new BedouinWeaversWorkers(()=>state,()=>null,command,()=>false,demo);
 const restore=why=>{state=JSON.parse(JSON.stringify(state));state.oasisJourney.campWeavers=validateBedouinWeavers(s(),{demo});controller=getController();restores.push({why,phase:s().phase,workPhase:s().work.phase,ticks});};
 const near=(id,person=false)=>{
  for(const map of Object.keys(ids)){
   const space=projectBedouinWeaversSpace(map,s().work),p=(person?space.people:space.objects).find(p=>p.id===id);if(!p)continue;
   const b=p.on?space.objects.find(o=>o.id===p.on):p,cells=[];
   for(let x=b.x;x<b.x+(b.w||1);x++)cells.push([x,b.y+(b.h||1)],[x,b.y-1]);
   for(let y=b.y;y<b.y+(b.h||1);y++)cells.push([b.x-1,y],[b.x+(b.w||1),y]);
   const found=cells.find(([x,y])=>!nativeSpaceBlocked(space,x,y)&&!space.people.some(p=>p.x===x&&p.y===y));assert(found,'Clear approach '+id);
   Object.assign(o(),{map,position:{x:found[0],y:found[1],dir:'up'}});return;
  }throw new Error('Missing source subject '+id);
 };
 const answer=()=>{
  const c=bedouinWeaversConversation(s()),t=bedouinWeaversTurn(s()),ctx={id:c.id,turn:s().turn,revision:s().revision};
  assert(command({type:'hear',...ctx}));
  const writing=bedouinWeaversCanWrite(o(),s(),demo);
  if(!writing)for(const line of t.choices)assert(command({type:'model',...ctx,line}));
  if(t.repeat)assert(command({type:'replay',...ctx,line:t.repeat}));
  if(wrong&&s().turn===0){
   for(const line of t.choices)command({type:'model',...ctx,line});
   assert(command({type:'answer',...ctx,mode:'selected',selected:t.choices.find(id=>id!==t.answer),token:'wrong:'+ ++nonce,at:nonce+1}));
  }
  assert(command({type:'answer',...ctx,mode:writing?'written':'selected',...(writing?{text:bedouinWeaversLine(t.answer).ar}:{selected:t.answer}),token:'source:'+ ++nonce,at:nonce+1}));
 };
 const agree=()=>{const id=bedouinWeaversConversation(s())?.id;while(bedouinWeaversTurn(s())){answer();if(s().turn===1)restore(id+' partial conversation');}};
 assert(command({type:'start',variant:change?(variant==='stripes'?'checks':'stripes'):variant}));
 if(change){answer();near('munimcoordinator',true);assert(command({type:'change-order',variant,revision:s().revision}));restore('changed unstarted order');}
 agree();
 for(const person of ['rabiapatternkeeper','jalalthreadkeeper','sundusdyer','haniyaweaver']){near(person,true);assert(command({type:'meet',person}));agree();}
 assert.equal(s().phase,'work-ready');snapshots.agreed=structuredClone(s());assert(command({type:'start-production'}));
 Object.assign(o(),{map:'weavingtent',position:{x:13,y:12,dir:'up'}});controller=getController();
 const tick=()=>{
  const before=s().work.phase;controller.tick(50);ticks++;
  if([35,260,650,1100].includes(ticks))restore('partial commute');
  if(before!=='weave'&&s().work.phase==='weave')snapshots.weaving=structuredClone(s());
  if(s().work.progress===4&&!snapshots.partialWeave){snapshots.partialWeave=structuredClone(s());restore('partial weave');}
  if(s().work.progress===8&&!snapshots.woven8)snapshots.woven8=structuredClone(s());
  if(s().work.progress===12&&!snapshots.woven12)snapshots.woven12=structuredClone(s());
  if(before!=='drying'&&s().work.phase==='drying'){snapshots.drying=structuredClone(s());restore('drying start');}
  if(['weave','drying'].includes(s().work.phase)&&ticks%8===0)state.time.totalGameMinutes++;
 };
 while(s().work.phase!=='await-inspection'&&ticks<14000)tick();assert.equal(s().work.phase,'await-inspection');snapshots.dry=structuredClone(s());
 near('weavers-drying-frame');assert(command({type:'inspect-cloth'}));restore('inspected dry cloth');
 Object.assign(o(),{map:'weavingtent',position:{x:13,y:12,dir:'up'}});
 while(!weaversSame(s().work.maker,stations.weaver.report)&&ticks<16000)tick();assert(weaversSame(s().work.maker,stations.weaver.report));snapshots.atReport=structuredClone(s());
 near('munimcoordinator',true);assert(command({type:'meet',person:'munimcoordinator'}));agree();assert.equal(s().phase,'reported');
 while(!weaversSame(s().work.maker,stations.weaver.home)&&ticks<17000)tick();assert(weaversSame(s().work.maker,stations.weaver.home));
 for(const r of bedouinWeaversReadings(s())){near(r.object);for(const line of r.models)assert(command({type:'reading-model',id:r.id,line}));assert(command({type:'reading',id:r.id,selected:r.answer}));}
 for(const[id,person]of Object.entries(WEAVERS_RETURNS)){near(person,true);assert(command({type:'return',id}));}
 near('humaydhost',true);assert(command({type:'personal',id:variant==='stripes'?'rough':'smooth'}));
 near('weavers-home-bench');assert(command({type:'rest'}));near('weavers-memory-record');assert(command({type:'discover'}));restore('finished story and comparisons');snapshots.finished=structuredClone(s());
 assert.equal(s().readings.length,5);assert.equal(s().returns.length,6);assert.equal(s().work.output,'displayed');
 return {state,trace,snapshots,restores,ticks,correctReplies:s().attempts.filter(a=>a.correct&&a.revision===s().revision).length,writtenReplies:s().attempts.filter(a=>a.mode==='written'&&a.revision===s().revision).length};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const branches={};for(const profile of ['reader','letters','beginner'])for(const variant of ['stripes','checks'])branches[profile+'-'+variant]=exerciseWeaversStory(variant,profile,{wrong:true,change:true});
 for(const variant of ['stripes','checks'])branches['demo-'+variant]=exerciseWeaversStory(variant,'reader',{demo:true});
 console.log(JSON.stringify({branches,fixtures:['earlier story/page facts','all twenty words taught in selected modality','canonical model-end acknowledgements, no audio','explicit clear player approaches, no player walking','controlled local minute advances','leaf JSON reloads, no parent saves'],releaseReady:false}));
}
