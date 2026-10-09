import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {starsConstruction} from './bedouin-stars-construction.mjs';
import {exerciseStarsWork} from './bedouin-stars-work-exercise.mjs';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {projectBedouinStarsMap} from '../src/data/oasis/bedouinStarsProjection.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),base=starsConstruction(),states=Object.fromEntries(Object.entries(base.data.maps).map(([id,map])=>[id,{map,player:map.start,sourceWorkOnly:true,evidence:'Static base construction, not an earned journey.'}])),workEvidence=[];
for(const profile of ['reader','letters','beginner'])for(const route of ['outward','return']){
 const bytes=await readCompletedNormalCheckpoint('bedouin-stories',profile),prior=JSON.parse(bytes),result=exerciseStarsWork(prior,route);
 assert(prior.opening.facts.campStoriesPassed&&prior.oasisJourney.campStories.work.reported);assert.equal(Object.values(prior.opening.words).filter(w=>w.taughtAt).length,383);assert.equal(prior.opening.trialHistory.length,11);assert.equal(prior.oasisJourney.campaign.pages.length,4);
 for(const snapshot of result.snapshots){
  const maps=Object.fromEntries(Object.entries(base.data.maps).map(([id,map])=>[id,projectBedouinStarsMap(map,snapshot.work,base.data.maps)]));assert.equal(Object.values(maps).flatMap(m=>m.people.filter(p=>p.id==='mahdiguide')).length,1);
  if(profile==='reader'&&(snapshot.label.endsWith('-confirmed')||['corrected','relayed','reported'].includes(snapshot.label)))states[route+'-'+snapshot.label]={map:maps[snapshot.opening.map],player:snapshot.opening.position,sourceWorkOnly:true,evidence:result.sourceFixtures};
 }
 workEvidence.push({profile,route,actualPredecessorSha256:sha(bytes),priorTaught:383,priorTrials:11,pages:4,events:result.events,restores:result.restores,snapshots:result.snapshots,priorLeavesWordsTrialsAndFactsUnchanged:true,fixtures:result.sourceFixtures});
}
const paths=['src/data/oasis/bedouinStarsWork.js','src/data/oasis/bedouinStarsWorkCommands.js','src/data/oasis/bedouinStarsProjection.js','src/game/systems/BedouinStarsGuide.js','src/data/oasis/bedouinStarsPlaces.js','scripts/bedouin-stars-work-exercise.mjs','scripts/verify-bedouin-stars-work.mjs'],sourceHashes={};for(const p of paths)sourceHashes[p]=sha(await fs.readFile(p));
console.log(JSON.stringify({...base,states,workEvidence:{branches:workEvidence,sourceHashes,registeredMaps:176,registeredDefinitions:383,normalBrowserJourneys:0,publicBrowserJourneys:0,releaseReady:false}}));
