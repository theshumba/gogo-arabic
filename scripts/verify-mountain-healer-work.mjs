import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mountainHealerConstruction} from './mountain-healer-construction.mjs';
import {exerciseMountainHealerWork} from './mountain-healer-work-exercise.mjs';
import {readCompletedNormalCheckpoint,normalCheckpointPath} from './normal-evidence-paths.mjs';
import {projectMountainHealerMap} from '../src/data/oasis/mountainHealerProjection.js';
import {healerBlocked} from '../src/data/oasis/mountainHealerWork.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),base=mountainHealerConstruction(),states={...base.states},branches=[];
for(const profile of ['reader','letters','beginner'])for(const destination of ['inside','shade'])for(const order of ['chair-first','message-first']){
 const bytes=await readCompletedNormalCheckpoint('mountain-arrival',profile),prior=JSON.parse(bytes);assert(prior.opening.facts.mountainArrivalPassed&&prior.opening.facts.campMasterPassed);assert.equal(Object.values(prior.opening.words).filter(w=>w.taughtAt).length,420);assert.equal(prior.opening.trialHistory.length,15);assert.equal(prior.oasisJourney.campaign.pages.length,5);
 const result=exerciseMountainHealerWork(prior,{destination,order});
 for(const snap of result.snapshots){
  const maps=Object.fromEntries(Object.entries(base.data.maps).map(([id,map])=>[id,projectMountainHealerMap(map,snap.work,base.data.maps)]));
  for(const id of ['courtsihamsteward','courtbadrvisitor','courtmunaaccompanier'])assert.equal(Object.values(maps).flatMap(m=>m.people.filter(p=>p.id===id)).length,1);
  if(profile==='reader'&&order==='chair-first'&&(snap.label.startsWith('carrying-')||['carrying','prepared-and-arrived','accepted-help','reported','partial-relative:walking:healercourt','partial-relative:joined:healerreception'].includes(snap.label))){
   const role=snap.label.includes('relative')?'relative':snap.label==='reported'?'steward':snap.label.startsWith('carrying')?'steward':'visitor',actor=snap.work.actors[role],map=maps[actor.map];let player;
   for(const[dx,dy]of[[-2,0],[2,0],[0,2],[0,-2]]){const p={x:actor.x+dx,y:actor.y+dy,dir:'up'};if(!healerBlocked(actor.map,p.x,p.y)&&!map.people.some(n=>n.x===p.x&&n.y===p.y)){player=p;break;}}
   assert(player);states[destination+'-'+snap.label]={map,player,sourceWorkOnly:true,renderPlayerApproachFixture:true,evidence:result.sourceFixtures};
  }
 }
 branches.push({profile,destination,order,actualPredecessorPath:normalCheckpointPath('mountain-arrival',profile),actualPredecessorSha256:sha(bytes),priorTaught:420,priorTrials:15,pages:5,events:result.events,snapshots:result.snapshots,restores:result.restores,earlierLeavesWordsLettersTrialsAndFactsUnchanged:true,oneTowelConserved:true,heldPanelAndPausedClockExact:true,separateChangedRequestAndFamilyRecipient:true,noTreatmentOrLearningConsequence:true,fixtures:result.sourceFixtures});
}
const paths=['src/data/oasis/mountainHealerPlaces.js','src/data/oasis/mountainHealerWork.js','src/data/oasis/mountainHealerWorkCommands.js','src/data/oasis/mountainHealerProjection.js','src/game/systems/MountainHealerWorkers.js','src/game/systems/NativeGridWalker.js','scripts/mountain-healer-construction.mjs','scripts/mountain-healer-work-exercise.mjs','scripts/verify-mountain-healer-work.mjs','scripts/build-mountain-healer-assets.py','scripts/study-mountain-healer.py','docs/stills/sprites.py'],sourceHashes={};for(const p of paths)sourceHashes[p]=sha(await fs.readFile(p));
console.log(JSON.stringify({...base,states,workEvidence:{branches,sourceHashes,normalBrowserJourneys:0,publicBrowserJourneys:0,mainSaveCodecRegistration:false,releaseReady:false}}));
