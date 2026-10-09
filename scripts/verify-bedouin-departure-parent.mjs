import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {buildBackup,readBackup,saveToSlot,loadSlot,migrateState} from '../src/services/saveManager.js';
import {freshBedouinDeparture,validateBedouinDeparture} from '../src/data/oasis/bedouinDeparture.js';
import {bedouinDepartureDemoMoment,BEDOUIN_DEPARTURE_DEMO_MOMENTS} from '../src/data/oasis/bedouinDepartureDemo.js';
const sha=b=>createHash('sha256').update(b).digest('hex');
// Disposable in-memory slots exercise the real save codec. This is not browser storage evidence.
const storage=new Map();globalThis.window={localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)}};
const sourcePath='.local/complete-game-evidence/departure-story-source-final.json',sourceBytes=await fs.readFile(sourcePath),source=JSON.parse(sourceBytes),profiles=[];
const encodedData=state=>JSON.parse(Buffer.from(JSON.parse(buildBackup(state)).data,'base64').toString('utf8'));
for(const profile of ['reader','letters','beginner']){
 const bytes=await readCompletedNormalCheckpoint('bedouin-stars',profile),prior=JSON.parse(bytes),before=structuredClone(prior),persisted=encodedData(prior),expected={...persisted,oasisJourney:{...persisted.oasisJourney,campDeparture:freshBedouinDeparture()}};
 assert.deepEqual(readBackup(buildBackup(prior)).data,expected);await saveToSlot(1,{getState:()=>prior});assert.deepEqual(migrateState(loadSlot(1)).data,expected);assert.deepEqual(prior,before);
 const receipts=[];
 for(const branch of source.sourceEvidence.branches.filter(b=>b.profile===profile)){
  assert.equal(branch.actualPredecessorSha256,sha(bytes));
  for(const snapshot of branch.snapshots){
   assert.deepEqual(validateBedouinDeparture(snapshot.story),snapshot.story);
   const state={...prior,oasisJourney:{...prior.oasisJourney,campDeparture:snapshot.story}},wanted={...persisted,oasisJourney:{...persisted.oasisJourney,campDeparture:snapshot.story}};
   assert.deepEqual(readBackup(buildBackup(state)).data,wanted);await saveToSlot(1,{getState:()=>state});assert.deepEqual(migrateState(loadSlot(1)).data,wanted);
   assert.deepEqual(wanted.opening,prior.opening);for(const[k,v]of Object.entries(prior.oasisJourney))assert.deepEqual(wanted.oasisJourney[k],v);
   receipts.push({order:branch.order,label:snapshot.label,phase:snapshot.story.phase,turn:snapshot.story.turn,revision:snapshot.story.revision,workPhase:snapshot.story.work.phase,storySha256:sha(JSON.stringify(snapshot.story))});
  }
 }
 assert.equal(receipts.length,48);assert(!storage.has('gogo-demo:gogo_save_1'));assert.deepEqual(prior,before);
 profiles.push({profile,actualPredecessorSha256:sha(bytes),migratedMissingLeaf:true,partialAndCompletedBackupRoundTrips:receipts.length,partialAndCompletedMemorySlotRoundTrips:receipts.length,openingWordsLettersFactsTrialsAndOtherJourneyLeavesExact:true,earlierPages:prior.oasisJourney.campaign.pages,receipts});
}
const chapters=[];
for(const order of ['blue','green'])for(const lastLandmark of ['hill','valley'])for(const id of Object.keys(BEDOUIN_DEPARTURE_DEMO_MOMENTS)){
 const story=bedouinDepartureDemoMoment(id,order,lastLandmark,400);assert.deepEqual(validateBedouinDeparture(story,{demo:true}),story);assert.equal(story.attempts.length,0);assert.equal(story.practised.length,0);
 chapters.push({id,order,lastLandmark,phase:story.phase,workPhase:story.work.phase,storySha256:sha(JSON.stringify(story))});
}
const paths=['src/data/oasis/journey.js','src/data/oasis/bedouinDeparture.js','src/data/oasis/bedouinDepartureDemo.js','src/data/oasis/bedouinDepartureCommands.js','src/store/slices/oasisJourneySlice.js','src/store/slices/openingSlice.js','src/store/slices/demoSlice.js','src/data/__tests__/bedouinDepartureDemo.test.js','src/data/__tests__/bedouinDepartureSave.test.js','src/store/slices/__tests__/bedouinDepartureIntegration.test.js','scripts/verify-bedouin-departure-parent.mjs'];
const sourceHashes={};for(const path of paths)sourceHashes[path]=sha(await fs.readFile(path));
console.log(JSON.stringify({sourceHashes,historicalSourceStory:{path:sourcePath,sha256:sha(sourceBytes),role:'Retained prior source execution snapshots, not a current browser journey.'},profiles,chapters,chapterVariants:chapters.length,skipKinds:9,registeredDepartureMaps:0,departureBrowserJourneys:0,qualifiedLanguageReview:false,releaseReady:false,limits:'Public backup codec and disposable memory slot checks only. Chapter and skip fixtures do not establish walked routes or learning. Existing transient slices remain excluded by the unchanged save codec. Current Pages build has not been rebuilt; six places, new word definitions, audio, trial and player screens are not yet registered.'}));
