import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {freshCoastalArrival,validateCoastalArrival,coastalArrivalConversation,coastalArrivalReadings,COASTAL_ARRIVAL_RETURNS} from '../src/data/oasis/coastalArrival.js';
import {COASTAL_ARRIVAL_SPACES,COASTAL_ARRIVAL_DESTINATIONS} from '../src/data/oasis/coastalArrivalPlaces.js';
import {COASTAL_ARRIVAL_WORDS} from '../src/data/oasis/coastalArrivalCurriculum.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
import {coastalArrivalCommandResult} from '../src/data/oasis/coastalArrivalSave.js';
import {COASTAL_ARRIVAL_REQUIRED_PAGES} from '../src/data/oasis/coastalArrivalCommands.js';
import {nativeSpaceBlocked} from '../src/data/oasis/nativePlaceTools.js';
import {coastalArrivalStoryReady,coastalArrivalReadiness} from '../src/data/oasis/coastalArrivalReadiness.js';
import {COASTAL_ARRIVAL_DEMO_MOMENTS,coastalArrivalDemoMoment,coastalArrivalDemoPose} from '../src/data/oasis/coastalArrivalDemo.js';
const bank={...NATIVE_WORDS,...COASTAL_ARRIVAL_WORDS};
export function coastalArrivalSourceFixture(profile='beginner',demo=false){
 const modality=profile==='beginner'?'listen':'read';
 const opening={profile,map:'harbourarrival',position:{x:28,y:26,dir:'right'},facts:{mountainMasterPassed:true},words:Object.fromEntries(Object.keys(bank).map(id=>[id,{taughtAt:100,primary:modality,modalities:{[modality]:{taughtAt:100}}}])),letters:{b:{ownedFixture:true}},trialHistory:[{ownedFixture:'prior-trial'}]};
 return {opening,demo:demo?{opening:structuredClone(opening)}:undefined,oasisJourney:{campaign:{pages:[...COASTAL_ARRIVAL_REQUIRED_PAGES]},coastalArrival:freshCoastalArrival(),priorJourney:{ownedFixture:true}}};
}
export function coastalArrivalApproach(state,target,{demo=false}={}){
 const o=demo?state.demo.opening:state.opening,space=COASTAL_ARRIVAL_SPACES[target.map],b=target.person?space.people.find(x=>x.id===target.person):space.objects.find(x=>x.id===target.object);
 assert.ok(b,'Authored physical target exists');const support=b.on?space.objects.find(x=>x.id===b.on):b;
 for(let y=support.y-1;y<=support.y+(support.h||1);y++)for(let x=support.x-1;x<=support.x+(support.w||1);x++){
  const distance=Math.max(support.x-x,0,x-support.x-(support.w||1)+1)+Math.max(support.y-y,0,y-support.y-(support.h||1)+1);
  if(distance===1&&!nativeSpaceBlocked(space,x,y)&&!space.people.some(p=>p.x===x&&p.y===y)){o.map=target.map;o.position={x,y,dir:y>support.y?'up':y<support.y?'down':x<support.x?'right':'left'};return;}
 }
 throw new Error('Authored target lacks a free adjacent square.');
}
export function runCoastalArrivalSource({profile='beginner',variant='warehouse-first',demo=false}={}){
 let state=coastalArrivalSourceFixture(profile,demo),events=0,restores=0,wrongRecoveries=0,writes=0;
 const prior=structuredClone({facts:state.opening.facts,words:state.opening.words,letters:state.opening.letters,trialHistory:state.opening.trialHistory,campaign:state.oasisJourney.campaign,priorJourney:state.oasisJourney.priorJourney});
 const run=e=>{const result=coastalArrivalCommandResult(state,e,{demo});assert.ok(result,`Canonical source command accepted: ${JSON.stringify(e)}`);state.oasisJourney.coastalArrival=result;events++;state=JSON.parse(JSON.stringify(state));state.oasisJourney.coastalArrival=validateCoastalArrival(state.oasisJourney.coastalArrival,{demo});restores++;};
 run({type:'start',variant});
 while(state.oasisJourney.coastalArrival.phase!=='reported'){
  const s=state.oasisJourney.coastalArrival,c=coastalArrivalConversation(s);
  if(c){
   coastalArrivalApproach(state,c,{demo});const t=c.turns[s.turn],ctx={id:c.id,turn:s.turn,revision:s.revision};
   run({type:'hear',...ctx});for(const line of t.choices)run({type:'model',...ctx,line});
   if(t.repeat)run({type:'replay',...ctx,line:t.repeat});
   if(s.turn===0){run({type:'answer',...ctx,selected:t.choices.find(id=>id!==t.answer),mode:'selected',token:`wrong-${events}`,at:1000+events});wrongRecoveries++;}
   const written=profile!=='beginner'&&t.familiarWrite;run({type:'answer',...ctx,...(written?{text:t.answer?((awaitLine(t.answer))):'',mode:'written'}:{selected:t.answer,mode:'selected'}),token:`correct-${events}`,at:1000+events});if(written)writes++;
   continue;
  }
  const meet={'find-sailor':{map:'arrivalquay',person:'quayadilsailor'},'find-keeper':{map:'quaywarehouse',person:'quaybasmakeeper'},'find-clerk':{map:'receiptroom',person:'quayfadilclerk'},'find-recipient':s.current==='court'?{map:'sailorrest',person:'quaysalwatraveller'}:{map:'quaywarehouse',person:'quaybasmakeeper'},'find-mentor':{map:'harbourlookout',person:'quayaminmentor'},'find-coordinator':{map:'harbourarrival',person:'quayhudacoordinator'}}[s.phase];
  if(meet){coastalArrivalApproach(state,meet,{demo});run({type:'meet',person:meet.person});continue;}
  if(s.phase==='check-manifest'){coastalArrivalApproach(state,{map:'arrivalquay',object:'quay-original-manifest-card'},{demo});run({type:'check-manifest',count:2,destination:s.original});continue;}
  if(['first-work','second-work'].includes(s.phase)){
   const id=s.phase==='first-work'?'one':'two';
   if(!s.work.held){coastalArrivalApproach(state,{map:'arrivalquay',object:'quay-cargo-rack'},{demo});run({type:'take-crate',id});}
   else{const destination=id==='one'?s.original:s.current;coastalArrivalApproach(state,COASTAL_ARRIVAL_DESTINATIONS[destination],{demo});run({type:'deliver-crate',id,destination});}continue;
  }
  throw new Error(`Unhandled source phase ${s.phase}`);
 }
 for(const r of coastalArrivalReadings(state.oasisJourney.coastalArrival)){coastalArrivalApproach(state,{map:r.map,object:r.object},{demo});for(const line of r.models)run({type:'reading-model',id:r.id,line});run({type:'reading',id:r.id,selected:r.answer});}
 for(const [id,person]of Object.entries(COASTAL_ARRIVAL_RETURNS)){const space=Object.entries(COASTAL_ARRIVAL_SPACES).find(([,v])=>v.people.some(x=>x.id===person));coastalArrivalApproach(state,{map:space[0],person},{demo});run({type:'return',id});}
 assert.deepEqual({facts:state.opening.facts,words:state.opening.words,letters:state.opening.letters,trialHistory:state.opening.trialHistory,campaign:state.oasisJourney.campaign,priorJourney:state.oasisJourney.priorJourney},prior);
 assert.equal(coastalArrivalReadiness(state,5000).ready,false,'Taught-only fixtures never establish strength');
 assert.equal(coastalArrivalStoryReady(state.oasisJourney.coastalArrival),true);
 return {state,events,restores,wrongRecoveries,writes,limits:'Source-only physical approach, prior six-page/teaching/audio-ended fixtures. No actual movement, sixth scholar, registered words, browser, public codec, human or speaking acceptance.'};
}
import {coastalArrivalLine as awaitLineDefinition} from '../src/data/oasis/coastalArrivalLines.js';
function awaitLine(id){return awaitLineDefinition(id).ar;}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const normal=[];for(const profile of ['beginner','reader','letters'])for(const variant of ['warehouse-first','court-first']){const r=runCoastalArrivalSource({profile,variant});normal.push({profile,variant,events:r.events,restores:r.restores,wrongRecoveries:r.wrongRecoveries,writes:r.writes,storyReady:true,learningReady:false});}
 let moments=0;for(const variant of ['warehouse-first','court-first'])for(const id of Object.keys(COASTAL_ARRIVAL_DEMO_MOMENTS)){const s=coastalArrivalDemoMoment(id,variant);validateCoastalArrival(JSON.parse(JSON.stringify(s)),{demo:true});assert.ok(coastalArrivalDemoPose(id,variant));assert.equal(s.practised.length,0);assert.equal(s.attempts.length,0);moments++;}
 console.log(JSON.stringify({status:'Source contracts exercised, no player/human acceptance',normal,demoMoments:moments,limits:'All six prior pages are an explicit source fixture, not earned by this script. Teaching/audio-ended/player approaches are explicit fixtures. Art, production registration, voices, public saves and actual Firefox/human continuations pending.'},null,2));
}
