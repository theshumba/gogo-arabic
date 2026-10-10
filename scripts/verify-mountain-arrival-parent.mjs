import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {buildBackup,readBackup,saveToSlot,loadSlot,migrateState} from '../src/services/saveManager.js';
import {freshMountainArrival,validateMountainArrival} from '../src/data/oasis/mountainArrival.js';
const sha=b=>createHash('sha256').update(b).digest('hex'),storage=new Map();
// Disposable Node memory slots. No owner browser or disk-backed player slot is touched.
globalThis.window={localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)}};
const sourcePath=process.argv[2]||'.local/complete-game-evidence/mountain-arrival-story-source.json',sourceBytes=await fs.readFile(sourcePath),source=JSON.parse(sourceBytes),profiles=[];
const encodedData=state=>JSON.parse(Buffer.from(JSON.parse(buildBackup(state)).data,'base64').toString('utf8'));
for(const profile of ['reader','letters','beginner']){
 const bytes=await readCompletedNormalCheckpoint('bedouin-scholar',profile,'page-state.json'),prior=JSON.parse(bytes),before=structuredClone(prior),persisted=encodedData(prior),expected={...persisted,oasisJourney:{...persisted.oasisJourney,mountainArrival:freshMountainArrival()}};
 assert.deepEqual(readBackup(buildBackup(prior)).data,expected);await saveToSlot(1,{getState:()=>prior});assert.deepEqual(migrateState(loadSlot(1)).data,expected);assert.deepEqual(prior,before);
 const receipts=[];
 for(const branch of source.sourceEvidence.branches.filter(b=>b.profile===profile)){
  assert.equal(branch.actualPredecessorSha256,sha(bytes));
  for(const snapshot of branch.snapshots){
   assert.deepEqual(validateMountainArrival(snapshot.story),snapshot.story);
   // Keep the real Camp opening bookmark and its actual learning records. Only the isolated source leaf varies.
   const state={...prior,oasisJourney:{...prior.oasisJourney,mountainArrival:snapshot.story}},wanted={...persisted,oasisJourney:{...persisted.oasisJourney,mountainArrival:snapshot.story}};
   assert.deepEqual(readBackup(buildBackup(state)).data,wanted);await saveToSlot(1,{getState:()=>state});assert.deepEqual(migrateState(loadSlot(1)).data,wanted);
   assert.deepEqual(wanted.opening,prior.opening);for(const[k,v]of Object.entries(prior.oasisJourney))assert.deepEqual(wanted.oasisJourney[k],v,k);
   receipts.push({situation:branch.situation,label:snapshot.label,phase:snapshot.story.phase,turn:snapshot.story.turn,revision:snapshot.story.revision,workPhase:snapshot.story.work.phase,sourceLeafSha256:sha(JSON.stringify(snapshot.story))});
  }
 }
 assert(receipts.length>0);assert(!storage.has('gogo-demo:gogo_save_1'));assert.deepEqual(prior,before);
 profiles.push({profile,actualPredecessorSha256:sha(bytes),absentLeafMigrated:true,sourceLeafBackupAndMemorySlotRoundTrips:receipts.length,earlierOpeningWordsLettersFactsTrialsAndJourneyLeavesExact:true,pages:prior.oasisJourney.campaign.pages,receipts});
}
const paths=['src/data/oasis/journey.js','src/data/oasis/mountainArrival.js','src/data/oasis/mountainArrivalCommands.js','src/data/oasis/mountainArrivalWork.js','src/services/saveManager.js','src/data/__tests__/mountainArrivalSave.test.js','scripts/verify-mountain-arrival-parent.mjs'],sourceHashes={};
for(const path of paths)sourceHashes[path]=sha(await fs.readFile(path));
console.log(JSON.stringify({sourceHashes,sourceStory:{path:sourcePath,sha256:sha(sourceBytes)},profiles,registeredArrivalPlaces:0,registeredArrivalWords:0,browserJourneys:0,releaseReady:false,limits:'Strict parent/source leaf metadata only, using the real public backup codec and disposable Node memory slots. Earlier Camp opening bookmarks and learning records remain exact. Source snapshots contain explicit teaching/model/player fixtures; this is not a played Mountain scene, learned word, public browser save or human outcome.'}));
