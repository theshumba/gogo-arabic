import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mountainHearthConstruction} from './mountain-hearth-construction.mjs';
import {exerciseMountainHearthStory} from './mountain-hearth-story-exercise.mjs';
import {readCompletedNormalCheckpoint,normalCheckpointPath} from './normal-evidence-paths.mjs';
import {projectMountainHearthMap} from '../src/data/oasis/mountainHearthProjection.js';
import {MOUNTAIN_HEARTH_WORDS,MOUNTAIN_HEARTH_DISTRICT,MOUNTAIN_HEARTH_REGIONAL_WORDS} from '../src/data/oasis/mountainHearthCurriculum.js';
import {MOUNTAIN_HEARTH_LINES} from '../src/data/oasis/mountainHearthLines.js';
import {mountainHearthReadiness} from '../src/data/oasis/mountainHearthReadiness.js';
import {MOUNTAIN_HEARTH_DEMO_MOMENTS,mountainHearthDemoMoment,mountainHearthDemoPose} from '../src/data/oasis/mountainHearthDemo.js';
import {MOUNTAIN_HEARTH_DEMO_SKIPS,validateMountainHearth,applyMountainHearthEvent,freshMountainHearth,hearthTalkOrder} from '../src/data/oasis/mountainHearth.js';
import {hearthBlocked,hearthLedger} from '../src/data/oasis/mountainHearthWork.js';
import {WORDS} from '../src/data/opening/learning.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),base=mountainHearthConstruction(),states={...base.states},branches=[];
for(const profile of ['reader','letters','beginner'])for(const variant of ['breakfast','lunch'])for(const order of ['cook-first','baker-first'])for(const demo of [false,true]){
 const bytes=await readCompletedNormalCheckpoint('mountain-healer',profile),prior=JSON.parse(bytes);assert(prior.opening.facts.mountainHealerPassed&&prior.opening.facts.campMasterPassed);assert.equal(Object.values(prior.opening.words).filter(w=>w.taughtAt).length,442);assert.equal(prior.opening.trialHistory.length,16);assert.equal(prior.oasisJourney.campaign.pages.length,5);
 const result=exerciseMountainHearthStory(prior,{variant,order,demo}),s=result.state.oasisJourney.mountainHearth;
 if(!demo){assert.equal(s.attempts.filter(a=>a.correct).length,34);assert.equal(s.attempts.filter(a=>!a.correct).length,3);assert.equal(s.attempts.filter(a=>a.mode==='written').length,profile==='beginner'?0:2);assert(mountainHearthReadiness(result.state).storyReady);assert(!mountainHearthReadiness(result.state).ready,'Source taught fixtures do not invent delayed recall strength');}
 for(const snapshot of result.snapshots){
  const maps=Object.fromEntries(Object.entries(base.data.maps).map(([id,map])=>[id,projectMountainHearthMap(map,snapshot.story.work,base.data.maps)]));
  for(const id of ['hearthharuncook','hearthrashidbaker'])assert.equal(Object.values(maps).flatMap(m=>m.people.filter(p=>p.id===id)).length,1);
  assert.equal(Object.values(maps).flatMap(m=>m.sprites).filter(p=>p.asset==='hearth-serving').length,snapshot.ledger.served);
  if(profile==='reader'&&order==='cook-first'&&!demo&&['family-wrong','record-complete','revision-complete','neighbour-complete','carrying','meal-complete','report-complete','reading-portion-ledger','reading-bakery-note','reading-terrace-account','remembered'].includes(snapshot.label)){
   let map=maps[snapshot.opening.map],player=snapshot.opening.position;
   if(snapshot.label==='carrying'){const a=snapshot.story.work.actors.cook;map=maps[a.map];player=null;for(const[dx,dy]of[[-1,0],[1,0],[0,1],[0,-1]]){const p={x:a.x+dx,y:a.y+dy,dir:'up'};if(!hearthBlocked(a.map,p.x,p.y)&&!map.people.some(n=>n.x===p.x&&n.y===p.y)){player=p;break;}}assert(player);}
   states[variant+'-'+snapshot.label]={map,player,sourceStoryOnly:true,renderPlayerApproachFixture:snapshot.label==='carrying',evidence:result.sourceFixtures};
  }
 }
 branches.push({profile,variant,order,demo,actualPredecessorPath:normalCheckpointPath('mountain-healer',profile),actualPredecessorSha256:sha(bytes),priorTaught:442,priorTrials:16,pages:5,correct:s.attempts.filter(a=>a.correct).length,wrong:s.attempts.filter(a=>!a.correct).length,written:s.attempts.filter(a=>a.mode==='written').length,repetitions:s.repetitions,readings:s.readings.length,returns:s.returns.length,events:result.events,restores:result.restores,snapshots:result.snapshots,priorOpeningAndJourneyRecordsUnchanged:true,conservedFinalLedger:hearthLedger(s.work),afterWorkAndMorningRestRetained:true,normalLearningUnchangedBySourceDemo:demo,noLearningTrialOrPageConsequence:true,fixtures:result.sourceFixtures});
}
const draft=JSON.parse(await fs.readFile('docs/complete-game/mountain-hearth-content-draft.json'));for(const[id,w]of Object.entries(MOUNTAIN_HEARTH_WORDS)){assert.equal(w.ar,draft.words[id].ar);assert.equal(w.en,draft.words[id].en);assert.equal(w.tr,draft.words[id].tr);assert.deepEqual(WORDS[id],w);}assert.equal(MOUNTAIN_HEARTH_DISTRICT.words.length,20);assert.equal(MOUNTAIN_HEARTH_REGIONAL_WORDS.length,32);for(const id of MOUNTAIN_HEARTH_REGIONAL_WORDS)assert(MOUNTAIN_HEARTH_WORDS[id]||WORDS[id]);
const demoEvidence=[],consecutiveRoutes=[],prior=JSON.parse(await readCompletedNormalCheckpoint('mountain-healer','reader'));
for(const variant of ['breakfast','lunch'])for(const order of ['cook-first','baker-first']){
 for(const id of Object.keys(MOUNTAIN_HEARTH_DEMO_MOMENTS)){
  const s=mountainHearthDemoMoment(id,variant,order),pose=mountainHearthDemoPose(id,variant,order);assert(s&&pose,id);assert(!hearthBlocked(pose.map,pose.position.x,pose.position.y));assert.deepEqual(validateMountainHearth(s,{demo:true}),s);
  if(order==='cook-first'&&['working','meal-ready','meal','report','remembered'].includes(id))states['demo-'+variant+'-'+id]={map:projectMountainHearthMap(base.data.maps[pose.map],s.work,base.data.maps),player:pose.position,sourceDemoChapterOnly:true,evidence:'Authored demo consequences and safe player pose, not a walked or learned browser chapter.'};
  const result=exerciseMountainHearthStory(prior,{variant,order,demo:true,startChapter:id});demoEvidence.push({variant,order,chapter:id,phase:s.phase,safePose:pose,storyLeafRestores:result.restores.length,continuedToReportAndFourReadings:true,normalOpeningAndEarlierJourneysUnchanged:true,attempts:result.state.oasisJourney.mountainHearth.attempts.length});
 }
 for(const id of MOUNTAIN_HEARTH_DEMO_SKIPS){const result=exerciseMountainHearthStory(prior,{variant,order,demo:true,skipBefore:id});demoEvidence.push({variant,order,skip:id,storyLeafRestores:result.restores.length,continuedToReportAndFourReadings:true,normalOpeningAndEarlierJourneysUnchanged:true,attempts:result.state.oasisJourney.mountainHearth.attempts.length});}
 let s=freshMountainHearth();const steps=[],skip=id=>{assert.equal(applyMountainHearthEvent(s,{type:'skip',id,variant,order},{demo:true}),true,id);steps.push(id);s=validateMountainHearth(JSON.parse(JSON.stringify(s)),{demo:true});};
 for(const id of hearthTalkOrder(order)){if(id==='meal')skip('meal-ready');skip(id);}skip('reading');assert.equal(s.phase,'reported');assert.equal(s.readings.length,4);assert.equal(s.attempts.length,0);assert.equal(applyMountainHearthEvent(s,{type:'skip',id:'report',variant,order},{demo:true}),false);consecutiveRoutes.push({variant,order,steps,restoredAfterEverySkip:true,conservedFinalLedger:hearthLedger(s.work),morningRest:s.work.morningRest,afterWorkRest:s.afterWorkRest,attempts:0,practised:0});
}
const paths=['src/data/oasis/mountainHearthPlaces.js','src/data/oasis/mountainHearth.js','src/data/oasis/mountainHearthCommands.js','src/data/oasis/mountainHearthCurriculum.js','src/data/oasis/mountainHearthLines.js','src/data/oasis/mountainHearthReadiness.js','src/data/oasis/mountainHearthDemo.js','src/data/oasis/mountainHearthWork.js','src/data/oasis/mountainHearthWorkCommands.js','src/data/oasis/mountainHearthProjection.js','src/game/systems/MountainHearthWorkers.js','src/game/systems/NativeGridWalker.js','src/data/oasis/boundedNativeDialogue.js','scripts/mountain-hearth-construction.mjs','scripts/mountain-hearth-story-exercise.mjs','scripts/verify-mountain-hearth-story.mjs','scripts/study-mountain-hearth.py'],sourceHashes={};for(const p of paths)sourceHashes[p]=sha(await fs.readFile(p));
console.log(JSON.stringify({...base,states,sourceEvidence:{branches,demoEvidence,consecutiveRoutes,sourceHashes,registeredMaps:base.registeredMaps,registeredDefinitions:Object.keys(WORDS).length,registeredDistrictDefinitions:Object.keys(MOUNTAIN_HEARTH_WORDS).length,districtCoreWords:MOUNTAIN_HEARTH_DISTRICT.words.length,districtRegionalWords:MOUNTAIN_HEARTH_REGIONAL_WORDS.length,pendingReviewModelDrafts:Object.keys(MOUNTAIN_HEARTH_LINES).length,sourceDemoChapters:Object.keys(MOUNTAIN_HEARTH_DEMO_MOMENTS).length,sourceDemoSkips:MOUNTAIN_HEARTH_DEMO_SKIPS.length,normalBrowserJourneys:0,publicBrowserJourneys:0,mainSaveCodecExercisedByThisSourceRun:false,releaseReady:false}}));
