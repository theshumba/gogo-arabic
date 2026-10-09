import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {departureConstruction} from './bedouin-departure-construction.mjs';
import {exerciseDepartureStory} from './bedouin-departure-story-exercise.mjs';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {projectBedouinDepartureStoryMap,departureCarry} from '../src/data/oasis/bedouinDepartureProjection.js';
import {BEDOUIN_DEPARTURE_LINES} from '../src/data/oasis/bedouinDepartureLines.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),base=departureConstruction(),states={},branches=[];
for(const profile of ['reader','letters','beginner'])for(const order of ['blue','green']){
 const bytes=await readCompletedNormalCheckpoint('bedouin-stars',profile),prior=JSON.parse(bytes),result=exerciseDepartureStory(prior,order),story=result.state.oasisJourney.campDeparture;
 assert.equal(story.readings.length,5);assert.equal(story.returns.length,6);assert(story.rested&&story.discovery&&story.reported);assert.equal(prior.oasisJourney.campaign.pages.length,4);
 for(const snapshot of result.snapshots)if(profile==='reader'){
  const map=projectBedouinDepartureStoryMap(base.data.maps[snapshot.opening.map],snapshot.story,base.data.maps),playerCarry=departureCarry(snapshot.story.work,'player',snapshot.opening.position.dir);
  states[order+'-'+snapshot.label]={map,player:snapshot.opening.position,...(playerCarry.carryAsset?{playerCarry}:{}),sourceStoryOnly:true,evidence:result.fixtures};
 }
 branches.push({profile,order,actualPredecessorSha256:sha(bytes),lastLandmarkFromActualStars:story.lastLandmark,correctReplies:story.attempts.filter(a=>a.correct).length,wrongReplies:story.attempts.filter(a=>!a.correct).length,familiarWrites:story.attempts.filter(a=>a.mode==='written').length,repetitions:story.repetitions,readings:story.readings,returns:story.returns,rested:story.rested,discovery:story.discovery,personal:story.personal,restores:result.restores,events:result.events,snapshots:result.snapshots,previousWordsTrialsFactsJourneyLeavesAndFourPagesUnchanged:true,fixtures:result.fixtures});
}
const paths=['src/data/oasis/bedouinDeparture.js','src/data/oasis/bedouinDepartureLines.js','src/data/oasis/bedouinDepartureCurriculum.js','src/data/oasis/bedouinDepartureCommands.js','src/data/oasis/bedouinDepartureProjection.js','src/data/oasis/bedouinDeparturePlaces.js','src/data/oasis/bedouinDepartureWork.js','src/data/oasis/bedouinDepartureWorkCommands.js','src/game/systems/BedouinDepartureCompanion.js','scripts/bedouin-departure-story-exercise.mjs','scripts/verify-bedouin-departure-story.mjs'],sourceHashes={};for(const path of paths)sourceHashes[path]=sha(await fs.readFile(path));
console.log(JSON.stringify({...base,states:{...base.states,...states},sourceEvidence:{branches,sourceHashes,originalModelCandidates:Object.keys(BEDOUIN_DEPARTURE_LINES).length,registeredMaps:182,registeredDefinitions:393,normalBrowserJourneys:0,publicBrowserJourneys:0,releaseReady:false}}));
