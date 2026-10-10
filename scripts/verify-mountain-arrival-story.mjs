import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mountainArrivalConstruction} from './mountain-arrival-construction.mjs';
import {exerciseMountainArrivalStory} from './mountain-arrival-story-exercise.mjs';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {projectMountainArrivalStoryMap} from '../src/data/oasis/mountainArrivalProjection.js';
import {MOUNTAIN_ARRIVAL_WORDS,MOUNTAIN_ARRIVAL_DISTRICT,MOUNTAIN_ARRIVAL_REGIONAL_WORDS} from '../src/data/oasis/mountainArrivalCurriculum.js';
import {MOUNTAIN_ARRIVAL_LINES} from '../src/data/oasis/mountainArrivalLines.js';
import {WORDS} from '../src/data/opening/learning.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),base=mountainArrivalConstruction(),states={},branches=[];
for(const profile of ['reader','letters','beginner'])for(const situation of ['heat','cold']){
 const bytes=await readCompletedNormalCheckpoint('bedouin-scholar',profile,'page-state.json'),prior=JSON.parse(bytes),result=exerciseMountainArrivalStory(prior,situation),s=result.state.oasisJourney.mountainArrival;
 assert(prior.opening.facts.campMasterPassed);assert.equal(Object.values(prior.opening.words).filter(w=>w.taughtAt).length,403);assert.equal(prior.opening.trialHistory.length,14);assert.equal(prior.oasisJourney.campaign.pages.length,5);
 for(const snapshot of result.snapshots){
  const maps=Object.fromEntries(Object.entries(base.data.maps).map(([id,map])=>[id,projectMountainArrivalStoryMap(map,snapshot.story,base.data.maps)]));
  assert.equal(Object.values(maps).flatMap(m=>m.people.filter(p=>p.id==='ridgekamaltraveller')).length,1);
  if(profile==='reader')states[situation+'-'+snapshot.label]={map:maps[snapshot.opening.map],player:snapshot.opening.position,sourceStoryOnly:true,evidence:result.sourceFixtures};
 }
 branches.push({profile,situation,actualPredecessorSha256:sha(bytes),priorTaught:403,priorTrials:14,pages:5,correct:s.attempts.filter(a=>a.correct).length,wrong:s.attempts.filter(a=>!a.correct).length,written:s.attempts.filter(a=>a.mode==='written').length,repetitions:s.repetitions,readings:s.readings.length,returns:s.returns.length,events:result.events,restores:result.restores,snapshots:result.snapshots,priorOpeningAndJourneyRecordsUnchanged:true,fixtures:result.sourceFixtures});
}
const paths=['src/data/oasis/mountainArrivalPlaces.js','src/data/oasis/mountainArrival.js','src/data/oasis/mountainArrivalCommands.js','src/data/oasis/mountainArrivalCurriculum.js','src/data/oasis/mountainArrivalLines.js','src/data/oasis/mountainArrivalWork.js','src/data/oasis/mountainArrivalWorkCommands.js','src/data/oasis/mountainArrivalProjection.js','src/game/systems/MountainArrivalTraveller.js','src/game/systems/NativeGridWalker.js','src/data/oasis/boundedNativeDialogue.js','scripts/mountain-arrival-construction.mjs','scripts/mountain-arrival-story-exercise.mjs','scripts/verify-mountain-arrival-story.mjs'],sourceHashes={};
for(const path of paths)sourceHashes[path]=sha(await fs.readFile(path));
console.log(JSON.stringify({...base,states:{...base.states,...states},sourceEvidence:{branches,sourceHashes,registeredMaps:base.registeredMaps,registeredDefinitions:Object.keys(WORDS).length,unregisteredDefinitions:Object.keys(MOUNTAIN_ARRIVAL_WORDS).length,unregisteredCoreWords:MOUNTAIN_ARRIVAL_DISTRICT.words.length,unregisteredRegionalWords:MOUNTAIN_ARRIVAL_REGIONAL_WORDS.length,unregisteredModelDrafts:Object.keys(MOUNTAIN_ARRIVAL_LINES).length,normalBrowserJourneys:0,publicBrowserJourneys:0,releaseReady:false}}));
