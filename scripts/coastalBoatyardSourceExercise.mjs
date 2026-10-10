import {fileURLToPath} from 'node:url';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {runCoastalArrivalSource} from './coastalArrivalSourceExercise.mjs';
import {freshCoastalBoatyard,validateCoastalBoatyard,coastalBoatyardConversation,coastalBoatyardReadings,COASTAL_BOATYARD_RETURNS} from '../src/data/oasis/coastalBoatyard.js';
import {COASTAL_BOATYARD_WORDS} from '../src/data/oasis/coastalBoatyardWords.js';
import {coastalBoatyardLine} from '../src/data/oasis/coastalBoatyardLines.js';
import {COASTAL_BOATYARD_SPACES,COASTAL_BOATYARD_WORK_TARGETS} from '../src/data/oasis/coastalBoatyardPlaces.js';
import {COASTAL_BOATYARD_WORK_STEPS,coastalBoatyardPatchUnits,coastalBoatyardStock} from '../src/data/oasis/coastalBoatyardWork.js';
import {coastalBoatyardCommandResult} from '../src/data/oasis/coastalBoatyardSave.js';
import {coastalBoatyardReadiness,coastalBoatyardStoryReady} from '../src/data/oasis/coastalBoatyardReadiness.js';
import {coastalBoatyardSourceApproach,COASTAL_BOATYARD_DEMO_MOMENTS,coastalBoatyardDemoMoment,coastalBoatyardDemoPose} from '../src/data/oasis/coastalBoatyardDemo.js';
export function coastalBoatyardSourceFixture(profile='beginner',demo=false){
 // Explicit source Arrival completion and trial fact. This does not earn an actual predecessor.
 const state=runCoastalArrivalSource({profile}).state,o=state.opening,modality=profile==='beginner'?'listen':'read';
 o.facts.coastalArrivalPassed=true;for(const id of Object.keys(COASTAL_BOATYARD_WORDS))o.words[id]={taughtAt:100,primary:modality,modalities:{[modality]:{taughtAt:100}}};
 o.map='coastalBoatyardGate';o.position={x:28,y:26,dir:'right'};state.oasisJourney.coastalBoatyard=freshCoastalBoatyard();if(demo)state.demo={opening:structuredClone(o)};return state;
}
export function coastalBoatyardApproach(state,target,{demo=false}={}){const pose=coastalBoatyardSourceApproach(target,state.oasisJourney.coastalBoatyard.work);assert(pose,'Authored adjacent support exists');Object.assign(demo?state.demo.opening:state.opening,pose);}
export function runCoastalBoatyardSource({profile='beginner',variant='two-piece',demo=false}={}){
 let state=coastalBoatyardSourceFixture(profile,demo),events=0,restores=0,wrongRecoveries=0,writes=0;const milestones={};
 const before=structuredClone({words:state.opening.words,letters:state.opening.letters,facts:state.opening.facts,trialHistory:state.opening.trialHistory,priorJourney:state.oasisJourney.priorJourney,campaign:state.oasisJourney.campaign,arrival:state.oasisJourney.coastalArrival});
 const run=e=>{const result=coastalBoatyardCommandResult(state,e,{demo});assert(result,'Canonical Boatyard command: '+JSON.stringify(e));state.oasisJourney.coastalBoatyard=result;events++;state=JSON.parse(JSON.stringify(state));state.oasisJourney.coastalBoatyard=validateCoastalBoatyard(state.oasisJourney.coastalBoatyard,{demo});restores++;
  for(const[id,moment]of Object.entries(COASTAL_BOATYARD_DEMO_MOMENTS))if(!milestones[id]&&result.phase===moment.phase&&(!moment.readings||result.readings.length===4)&&(moment.tasks===undefined||result.work.tasks.length===moment.tasks))milestones[id]=structuredClone(result);
  const stock=coastalBoatyardStock(result.work);assert.equal(Object.values(stock.plank).reduce((a,b)=>a+b),1);assert.equal(Object.values(stock.pegs).reduce((a,b)=>a+b),2);assert.equal(Object.values(stock.wax).reduce((a,b)=>a+b),1);assert.equal(Object.values(stock.cloth).reduce((a,b)=>a+b),3);assert.equal(Object.values(stock.thread).reduce((a,b)=>a+b),1);
 };
 run({type:'start',variant});
 while(state.oasisJourney.coastalBoatyard.phase!=='reported'){
  const s=state.oasisJourney.coastalBoatyard,c=coastalBoatyardConversation(s),amount=coastalBoatyardPatchUnits(s.variant);
  if(c){coastalBoatyardApproach(state,c,{demo});const t=c.turns[s.turn],ctx={id:c.id,turn:s.turn,revision:s.revision};run({type:'hear',...ctx});for(const line of t.choices)run({type:'model',...ctx,line});if(t.repeat)run({type:'replay',...ctx,line:t.repeat});
   if(s.turn===0){run({type:'answer',...ctx,selected:t.choices.find(id=>id!==t.answer),mode:'selected',token:'wrong-'+events,at:1000+events});wrongRecoveries++;}
   const written=profile!=='beginner'&&t.familiarWrite;run({type:'answer',...ctx,...(written?{mode:'written',text:coastalBoatyardLine(t.answer).ar}:{mode:'selected',selected:t.answer}),token:'correct-'+events,at:1000+events});if(written)writes++;continue;
  }
  const meets={'find-carpenter':['coastalBoatyardTimber','coastalBoatyardBilal'],'find-inspector':['coastalBoatyardSlip','coastalBoatyardRuqayya'],'find-sailmaker':['coastalBoatyardLoft','coastalBoatyardDana'],'find-clerk':['coastalBoatyardRecords','coastalBoatyardYasir'],'find-final-inspector':['coastalBoatyardSlip','coastalBoatyardRuqayya'],'find-mentor':['coastalBoatyardLaunch','coastalBoatyardMarwan'],'find-coordinator':['coastalBoatyardGate','coastalBoatyardSawsan']}[s.phase];
  if(meets){coastalBoatyardApproach(state,{map:meets[0],person:meets[1]},{demo});run({type:'meet',person:meets[1]});continue;}
  const checks={
   'check-original':{map:'coastalBoatyardTimber',object:'coastalBoatyard-original-card',event:{type:'check-original',amount:1}},
   'inspect-hull':{map:'coastalBoatyardSlip',object:'coastalBoatyard-hull-check-card',event:{type:'hull-check'}},
   'measure-sail':{map:'coastalBoatyardLoft',object:'coastalBoatyard-measurement-card',event:{type:'measure-sail',amount}},
   'confirm-revised':{map:'coastalBoatyardRecords',object:'coastalBoatyard-record-current-card',event:{type:'revise-account'}},
   'inspect-sail':{map:'coastalBoatyardSlip',object:'coastalBoatyard-sail-check-card',event:{type:'sail-check',remnant:3-amount}},
  }[s.phase];
  if(checks){coastalBoatyardApproach(state,checks,{demo});run({...checks.event,revision:s.revision});continue;}
  if(['hull-work','sail-work','attach-sail'].includes(s.phase)){const n=s.work.tasks.length,id=COASTAL_BOATYARD_WORK_STEPS[n];coastalBoatyardApproach(state,COASTAL_BOATYARD_WORK_TARGETS[id],{demo});run({type:'work',id,workRevision:n,...(n===4?{amount}:{})});continue;}
  throw Error('Unhandled authored phase: '+s.phase);
 }
 for(const r of coastalBoatyardReadings(state.oasisJourney.coastalBoatyard)){coastalBoatyardApproach(state,{map:r.map,object:r.object},{demo});for(const line of r.models)run({type:'reading-model',id:r.id,line});run({type:'reading',id:r.id,selected:r.answer});}
 for(const[id,person]of Object.entries(COASTAL_BOATYARD_RETURNS)){const map=Object.keys(COASTAL_BOATYARD_SPACES).find(map=>COASTAL_BOATYARD_SPACES[map].people.some(p=>p.id===person));coastalBoatyardApproach(state,{map,person},{demo});run({type:'return',id});}
 coastalBoatyardApproach(state,{map:'coastalBoatyardLaunch',object:'coastalBoatyard-launch-samples-card'},{demo});run({type:'discover'});
 coastalBoatyardApproach(state,{map:'coastalBoatyardLaunch',person:'coastalBoatyardMarwan'},{demo});run({type:'personal',id:'careful-check'});
 coastalBoatyardApproach(state,{map:'coastalBoatyardGate',object:'coastalBoatyard-gate-rest'},{demo});run({type:'rest'});
 assert.deepEqual({words:state.opening.words,letters:state.opening.letters,facts:state.opening.facts,trialHistory:state.opening.trialHistory,priorJourney:state.oasisJourney.priorJourney,campaign:state.oasisJourney.campaign,arrival:state.oasisJourney.coastalArrival},before);
 assert(coastalBoatyardStoryReady(state.oasisJourney.coastalBoatyard));assert.equal(coastalBoatyardReadiness(state,5000).ready,false);
 return {state,milestones,events,restores,wrongRecoveries,writes,limits:'Explicit source Arrival completion/trial, six-page, teaching, model-ended and player-position fixtures. No actual earned predecessor, movement, public codec, learner or human acceptance.'};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const normal=[];for(const profile of ['beginner','reader','letters'])for(const variant of ['two-piece','three-piece']){const r=runCoastalBoatyardSource({profile,variant});normal.push({profile,variant,events:r.events,restores:r.restores,wrongRecoveries:r.wrongRecoveries,writes:r.writes,storyReady:true,learningReady:false});}
 let demoMoments=0;for(const variant of ['two-piece','three-piece'])for(const id of Object.keys(COASTAL_BOATYARD_DEMO_MOMENTS)){const s=coastalBoatyardDemoMoment(id,variant);validateCoastalBoatyard(JSON.parse(JSON.stringify(s)),{demo:true});assert(coastalBoatyardDemoPose(id,variant));assert.equal(s.practised.length,0);assert.equal(s.attempts.length,0);assert.throws(()=>validateCoastalBoatyard(s));demoMoments++;}
 const receipt={status:'Isolated canonical source contracts, no player or human acceptance',normal,demoMoments,limits:'Predecessor completion, teaching/audio-end and physical approaches are explicit source fixtures. Main/public save, current player registration, real voice and earned-parent Firefox continuations remain pending.'};fs.mkdirSync('.local/coastalBoatyard',{recursive:true});fs.writeFileSync('.local/coastalBoatyard/source-evidence.json',JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify(receipt,null,2));
}
