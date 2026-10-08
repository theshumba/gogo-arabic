// Private disposable Workshop checkpoints, public export/import, source Harvest fixtures.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {buildBackup,readBackup} from '../src/services/saveManager.js';
import {freshHarvest,applyHarvestEvent,validateHarvest,harvestStock,harvestCargo} from '../src/data/oasis/harvest.js';
import recipes from '../docs/complete-game/harvest-worker-still-recipes.json' with {type:'json'};

const hash=v=>createHash('sha256').update(v).digest('hex');
const clone=v=>structuredClone(v);
const cargo=recipes['farm-harvest-carrier-to-barn-saved-square'].journey.harvest;
const preparation=clone(recipes['farm-harvest-carrier-at-kitchen'].journey.harvest);
applyHarvestEvent(preparation,{type:'place-meal',role:'carrier',map:'harvestkitchen',item:'harvest-produce',quantity:2,minute:360});
applyHarvestEvent(preparation,{type:'prepare',role:'cook',map:'harvestkitchen',step:1,minute:361});
assert.equal(preparation.prepareProgress,1);
assert.deepEqual(validateHarvest(preparation),preparation);
const transient=new Set(['ui','sync','gossip','notifications','dailyQuest','analyticsEventQueue','microReview']);
const summaries=[];
for(const profile of ['reader','letters','beginner']){
 const path=`/tmp/gogo-farm-workshops-${profile}/trial-state.json`,raw=await fs.readFile(path),original=JSON.parse(raw),before=JSON.stringify(original);
 const verify=(candidate,expected)=>{
  const candidateBefore=JSON.stringify(candidate),restored=readBackup(buildBackup(candidate)).data;
  assert.equal(JSON.stringify(candidate),candidateBefore);
  assert.deepEqual(restored.oasisJourney.harvest,expected);
  for(const[key,value]of Object.entries(original.oasisJourney))assert.deepEqual(restored.oasisJourney[key],value);
  for(const[key,value]of Object.entries(original))if(key!=='oasisJourney'&&!transient.has(key))assert.deepEqual(restored[key],value);
  return restored;
 };
 verify(clone(original),freshHarvest());
 for(const partial of [cargo,preparation]){
  const candidate=clone(original);candidate.oasisJourney.harvest=clone(partial);
  const restored=verify(candidate,partial);
  assert.deepEqual(harvestStock(restored.oasisJourney.harvest),harvestStock(partial));
  assert.deepEqual(harvestCargo(restored.oasisJourney.harvest),harvestCargo(partial));
 }
 const old=clone(preparation);delete old.workers;delete old.preparationMinute;
 const legacy=clone(original);legacy.oasisJourney.harvest=old;
 verify(legacy,{...old,workers:freshHarvest().workers,preparationMinute:null});
 const invalid=clone(original);invalid.oasisJourney.harvest=clone(cargo);
 invalid.oasisJourney.harvest.workers.grower={...invalid.oasisJourney.harvest.workers.carrier};
 const invalidBefore=JSON.stringify(invalid);
 assert.throws(()=>readBackup(buildBackup(invalid)),/Harvest/);
 assert.equal(JSON.stringify(invalid),invalidBefore);
 assert.equal(JSON.stringify(original),before);
 summaries.push({profile,sourceCheckpointSha256:hash(raw),missingLeafOnlyAdded:true,allEarlierPersistedSlicesUnchanged:true,carrierCargoAndSavedSquareRoundTrip:true,partialPreparationAndMinuteRoundTrip:true,oldNewFieldsDefaultOnlyHomesAndNullClock:true,invalidWorkerRejectedWithoutMutation:true,harvestPlayerJourney:false});
}
const evidence={scope:'Public backup codec exercised against actual earlier three-profile Workshop checkpoints. Harvest cargo is an actual source-controller capture; partial preparation is a derived canonical source fixture, not browser Harvest play.',profiles:summaries,successfulRoundTrips:12,invalidImportsRejected:3,releaseReady:false};
await fs.writeFile('/tmp/gogo-harvest-worker-backup-migrations.json',JSON.stringify(evidence,null,2)+'\n');
console.log(JSON.stringify(evidence));
