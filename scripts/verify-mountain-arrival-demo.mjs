import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mountainArrivalConstruction} from './mountain-arrival-construction.mjs';
import {exerciseMountainArrivalStory} from './mountain-arrival-story-exercise.mjs';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {MOUNTAIN_ARRIVAL_DEMO_MOMENTS as moments,mountainArrivalDemoMoment,mountainArrivalDemoPose} from '../src/data/oasis/mountainArrivalDemo.js';
import {validateMountainArrival} from '../src/data/oasis/mountainArrival.js';
import {projectMountainArrivalStoryMap} from '../src/data/oasis/mountainArrivalProjection.js';
import {openingBlocked} from '../src/data/opening/placements.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),base=mountainArrivalConstruction(),states={...base.states},chapters=[],branches=[];
for(const situation of ['heat','cold'])for(const id of Object.keys(moments)){
 const s=mountainArrivalDemoMoment(id,situation),p=mountainArrivalDemoPose(id,situation),map=projectMountainArrivalStoryMap(base.data.maps[p.map],s,base.data.maps);
 assert.deepEqual(validateMountainArrival(JSON.parse(JSON.stringify(s)),{demo:true}),s);assert(!openingBlocked(map,p.position.x,p.position.y));assert(!map.people.some(n=>n.x===p.position.x&&n.y===p.position.y));assert.deepEqual(s.attempts,[]);assert.deepEqual(s.practised,[]);
 states[situation+'-'+id]={map,player:p.position,sourceOnly:true,evidence:'Authored demo chapter fixture. No actual player travel, walked bypassed route, media end or learning record is inferred.'};
 chapters.push({situation,id,...p,phase:s.phase,workPhase:s.work.phase,traveller:s.work.traveller,sourceLeaf:s,sourceLeafRestoreExact:true,attempts:0,practised:0});
}
for(const profile of ['reader','letters','beginner'])for(const situation of ['heat','cold'])for(const[startChapter,skipBefore]of[['request','clarification'],['rest','account']]){
 const bytes=await readCompletedNormalCheckpoint('bedouin-scholar',profile,'page-state.json'),prior=JSON.parse(bytes),result=exerciseMountainArrivalStory(prior,situation,{demo:true,startChapter,skipBefore}),s=result.state.oasisJourney.mountainArrival;
 assert.equal(Object.values(prior.opening.words).filter(w=>w.taughtAt).length,403);assert.equal(prior.opening.trialHistory.length,14);assert.equal(prior.oasisJourney.campaign.pages.length,5);assert.equal(s.phase,'reported');assert(s.work.reported);assert.equal(s.readings.length,4);assert.equal(s.returns.length,6);assert.deepEqual(s.attempts,[]);assert.deepEqual(s.practised,[]);assert.deepEqual(result.state.opening,prior.opening);
 branches.push({profile,situation,startChapter,skipBefore,actualPredecessorSha256:sha(bytes),priorTaught:403,priorTrials:14,pages:5,events:result.events,restores:result.restores,snapshots:result.snapshots,earlierOpeningAndJourneyRecordsExact:true,fixtures:result.sourceFixtures});
}
const sourceHashes={};for(const p of ['src/data/oasis/mountainArrival.js','src/data/oasis/mountainArrivalCommands.js','src/data/oasis/mountainArrivalDemo.js','src/data/oasis/mountainArrivalWork.js','src/data/oasis/mountainArrivalPlaces.js','src/data/oasis/mountainArrivalProjection.js','src/game/systems/MountainArrivalTraveller.js','src/data/__tests__/mountainArrivalDemo.test.js','scripts/mountain-arrival-story-exercise.mjs','scripts/verify-mountain-arrival-demo.mjs'])sourceHashes[p]=sha(await fs.readFile(p));
const path='.local/complete-game-evidence/mountain-arrival-demo-source.json';
await fs.writeFile(path,JSON.stringify({...base,states,sourceEvidence:{chapters,branches,sourceHashes,normalBrowserJourneys:0,publicBrowserJourneys:0,releaseReady:false}},null,2)+'\n');
console.log(JSON.stringify({path,chapters:chapters.length,branches:branches.length,states:Object.keys(states).length,registeredPlacesAdded:0,registeredWordsAdded:0,browserJourneys:0,normalRecordsPreserved:true}));
