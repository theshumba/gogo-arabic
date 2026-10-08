// Local backup migration only. These files are prior actual same-profile browser checkpoints.
// This does not exercise a new Camp scene, dialogue or browser journey.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {buildBackup,readBackup} from '../src/services/saveManager.js';
import {freshBedouinWelcome} from '../src/data/oasis/bedouinWelcome.js';
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const profiles={};
for(const profile of ['reader','letters','beginner']){
 const path='/tmp/gogo-farmland-scholar-'+profile+'/page-state.json';
 const bytes=readFileSync(path),prior=JSON.parse(bytes);
 assert.equal(prior.opening.profile,profile);
 assert.equal(prior.opening.facts.farmlandMasterPassed,true);
 assert.deepEqual(prior.oasisJourney.campaign.pages,['oasis_village','ancient_library','desert_marketplace','farmland']);
 assert.equal(prior.oasisJourney.campWelcome,undefined);
 const restored=readBackup(buildBackup(prior)).data;
 const omitted=new Set(['ui','sync','gossip','notifications','dailyQuest','analyticsEventQueue','microReview']);
 for(const [key,value]of Object.entries(prior)){
  if(omitted.has(key))assert.equal(restored[key],undefined);
  else if(key==='oasisJourney'){
   for(const [leaf,record]of Object.entries(value))assert.deepEqual(restored[key][leaf],record,profile+':'+leaf);
  }else assert.deepEqual(restored[key],value,profile+':'+key);
 }
 assert.deepEqual(restored.oasisJourney.campWelcome,freshBedouinWelcome());
 assert.equal(hash(readFileSync(path)),hash(bytes));
 profiles[profile]={priorCheckpointSha256:hash(bytes),allEarlierPersistentSlicesPreserved:true,allEarlierJourneyLeavesPreserved:true,fourPagesAndActualMasterPassPreserved:true,onlyNewWelcomeLeafDefaulted:true,privateCheckpointUnchanged:true};
}
const sources=['src/data/oasis/bedouinWelcome.js','src/data/oasis/bedouinWelcomeWork.js','src/data/oasis/bedouinWelcomePlaces.js','src/data/oasis/journey.js','src/store/slices/oasisJourneySlice.js','src/services/saveManager.js','scripts/check-bedouin-welcome-backups.mjs'];
const evidence={scope:'Public backup codec exercised locally over three earlier actual Farmland scholar checkpoints; no new Camp browser play claimed.',profiles,sourceHashes:Object.fromEntries(sources.map(p=>[p,hash(readFileSync(p))])),releaseReady:false};
writeFileSync('/tmp/gogo-bedouin-welcome-backup-migration.json',JSON.stringify(evidence,null,2)+'\n');
console.log(JSON.stringify(evidence));
