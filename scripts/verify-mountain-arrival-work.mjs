import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mountainArrivalConstruction} from './mountain-arrival-construction.mjs';
import {exerciseMountainArrivalWork} from './mountain-arrival-work-exercise.mjs';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {projectMountainArrivalMap} from '../src/data/oasis/mountainArrivalProjection.js';
import {WORDS} from '../src/data/opening/learning.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),base=mountainArrivalConstruction(),states={},branches=[];
for(const profile of ['reader','letters','beginner'])for(const destination of ['shade','inside']){
 const bytes=await readCompletedNormalCheckpoint('bedouin-scholar',profile,'page-state.json'),prior=JSON.parse(bytes),result=exerciseMountainArrivalWork(prior,destination);
 assert(prior.opening.facts.campMasterPassed);assert.equal(Object.values(prior.opening.words).filter(w=>w.taughtAt).length,403);assert.equal(prior.opening.trialHistory.length,14);assert.equal(prior.oasisJourney.campaign.pages.length,5);
 for(const snapshot of result.snapshots){
  const maps=Object.fromEntries(Object.entries(base.data.maps).map(([id,map])=>[id,projectMountainArrivalMap(map,snapshot.work,base.data.maps)]));
  assert.equal(Object.values(maps).flatMap(m=>m.people.filter(p=>p.id==='ridgekamaltraveller')).length,1);
  if(profile==='reader')states[destination+'-'+snapshot.label]={map:maps[snapshot.opening.map],player:snapshot.opening.position,sourceWorkOnly:true,evidence:result.sourceFixtures};
 }
 branches.push({profile,destination,actualPredecessorSha256:sha(bytes),priorTaught:403,priorTrials:14,pages:5,events:result.events,restores:result.restores,snapshots:result.snapshots,priorLeavesWordsLettersTrialsAndFactsUnchanged:true,fixtures:result.sourceFixtures});
}
const paths=['src/data/oasis/mountainArrivalPlaces.js','src/data/oasis/mountainArrivalWork.js','src/data/oasis/mountainArrivalWorkCommands.js','src/data/oasis/mountainArrivalProjection.js','src/game/systems/MountainArrivalTraveller.js','src/game/systems/NativeGridWalker.js','scripts/mountain-arrival-construction.mjs','scripts/mountain-arrival-work-exercise.mjs','scripts/verify-mountain-arrival-work.mjs'],sourceHashes={};
for(const path of paths)sourceHashes[path]=sha(await fs.readFile(path));
console.log(JSON.stringify({...base,states:{...base.states,...states},workEvidence:{branches,sourceHashes,registeredMaps:base.registeredMaps,registeredDefinitions:Object.keys(WORDS).length,normalBrowserJourneys:0,publicBrowserJourneys:0,releaseReady:false}}));
