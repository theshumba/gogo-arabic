// Execute candidate pure registration privately, preserving real current shared source/assets.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {OPENING_PLACEMENTS as earlier} from '../src/data/opening/placements.js';
import {NATIVE_WORDS as priorWords} from '../src/data/oasis/roadCurriculum.js';
import {NATIVE_TRIALS as priorTrials} from '../src/data/oasis/districtTrials.js';
import {COASTAL_ARRIVAL_IDS,COASTAL_ARRIVAL_CAST} from '../src/data/oasis/coastalArrivalPlaces.js';
import {COASTAL_ARRIVAL_PREVIOUS_PAGES,COASTAL_ARRIVAL_MOUNTAIN_PASSAGE} from '../src/data/oasis/coastalArrivalConnection.js';
import {COASTAL_ARRIVAL_WORDS} from '../src/data/oasis/coastalArrivalWords.js';
import {coastalArrivalTeachingDefinition} from '../src/data/oasis/coastalArrivalTeaching.js';
const root=process.cwd(),out='.local/complete-game-evidence/coastalArrival-player-registration',sha=v=>createHash('sha256').update(v).digest('hex');
const proposals=JSON.parse(await fs.readFile(out+'/shared-proposals.json','utf8')),overrides=new Map();
for(const p of proposals.files){assert.equal(sha(await fs.readFile(p.file)),p.beforeSHA256,p.file);const bytes=await fs.readFile(p.candidate);assert.equal(sha(bytes),p.afterSHA256,p.file);overrides.set(path.resolve(p.file),bytes.toString());}
overrides.set(path.resolve('src/data/opening/coastalArrivalAudioModels.json'),await fs.readFile('.local/complete-game-evidence/coastalArrival-media-registration/coastalArrivalAudioModels.json','utf8'));
const bundle=path.resolve(out+'/candidate-pure-registration.mjs');
await build({stdin:{contents:"export {OPENING_PLACEMENTS,getOpeningMap} from './src/data/opening/placements.js';export {NATIVE_WORDS} from './src/data/oasis/roadCurriculum.js';export {NATIVE_TRIALS} from './src/data/oasis/districtTrials.js';export {freshOasisJourney,validateOasisJourney} from './src/data/oasis/journey.js';export {buildBackup,readBackup} from './src/services/saveManager.js';",resolveDir:root,sourcefile:'coastalArrival-private-candidate'},bundle:true,platform:'node',format:'esm',packages:'external',outfile:bundle,logLevel:'silent',define:{'import.meta.env':'{}'},plugins:[{name:'private-guarded-candidates',setup(api){
 api.onResolve({filter:/./},args=>{if(args.path.startsWith('.')){const file=path.resolve(path.dirname(args.importer||root+'/entry.mjs'),args.path);if(overrides.has(file))return {path:file};}});
 api.onLoad({filter:/./},async args=>{const text=overrides.get(args.path);if(text!==undefined)return {contents:text,loader:args.path.endsWith('.json')?'json':args.path.endsWith('.jsx')?'jsx':'js',resolveDir:path.dirname(args.path)};});
}}]});
const candidate=await import(pathToFileURL(bundle).href),current=candidate.OPENING_PLACEMENTS;
assert.equal(Object.keys(earlier.maps).length,225);assert.equal(Object.keys(current.maps).length,231);
assert.deepEqual(current.peopleRows.slice(0,earlier.peopleRows.length),earlier.peopleRows);
assert.deepEqual(current.peopleRows.slice(earlier.peopleRows.length),COASTAL_ARRIVAL_CAST.map(([id])=>id));assert.equal(current.peopleRows.length,217);
for(const [id,map]of Object.entries(earlier.maps)){
 const actual=structuredClone(current.maps[id]);
 if(id==='mountainscholarroom'){
  const door=actual.interactions.find(o=>o.id===COASTAL_ARRIVAL_MOUNTAIN_PASSAGE);assert(door);assert.deepEqual(door.requiresMasterPages,COASTAL_ARRIVAL_PREVIOUS_PAGES);
  actual.interactions=actual.interactions.filter(o=>o.id!==COASTAL_ARRIVAL_MOUNTAIN_PASSAGE);
  actual.sprites=actual.sprites.filter(o=>o.objectId!==COASTAL_ARRIVAL_MOUNTAIN_PASSAGE);
 }
 assert.deepEqual(actual,map,'Earlier registered map '+id);
}
for(const [id,definition]of Object.entries(priorWords))assert.deepEqual(candidate.NATIVE_WORDS[id],definition,id);
for(const [id,definition]of Object.entries(COASTAL_ARRIVAL_WORDS))assert.deepEqual(candidate.NATIVE_WORDS[id],coastalArrivalTeachingDefinition(id,definition),id);
assert.equal(Object.keys(candidate.NATIVE_WORDS).length,567);
for(const [id,trial]of Object.entries(priorTrials))assert.deepEqual(candidate.NATIVE_TRIALS[id],trial,id);
assert.equal(Object.keys(candidate.NATIVE_TRIALS).length,43);assert.equal(candidate.NATIVE_TRIALS.coastalArrival.words.length,20);
const rootFiles=['reader','letters','beginner'].map(profile=>({profile,file:'.local/complete-game-evidence/shelter-distinct-choices/gogo-mountain-pass-'+profile+'/trial-state.json'})),backups=[];
for(const {profile,file}of rootFiles){
 const prior=JSON.parse(await fs.readFile(file,'utf8')),journey=candidate.validateOasisJourney(prior.oasisJourney),fresh=candidate.freshOasisJourney();
 for(const [key,value]of Object.entries(prior.oasisJourney))assert.deepEqual(journey[key],value,key);
 assert.deepEqual(journey.coastalArrival,fresh.coastalArrival);assert.equal(journey.campaign.pages.length,5);
 const prepared={...prior,oasisJourney:journey},bytes=candidate.buildBackup(prepared),restored=candidate.readBackup(bytes).data;
 assert.deepEqual(restored.oasisJourney,journey);assert.deepEqual(restored.opening,prior.opening);
 backups.push({profile,actualPassParentSHA256:sha(await fs.readFile(file)),normalPublicBackupRoundTrip:true,actualFivePagesRetained:true,arrivalRemainsFresh:true});
}
for(const id of Object.keys(COASTAL_ARRIVAL_IDS)){
 const map=current.maps[id];assert(map);
 for(const door of map.interactions.filter(o=>o.warp))assert(current.maps[door.warp.to],'Resolved physical destination '+door.id);
}
const rack=current.maps.arrivalquay.sprites.filter(o=>['quay-crate-one','quay-crate-two'].includes(o.objectId));assert.equal(rack.length,2);assert(rack.every(o=>o.supportId==='quay-cargo-rack'));
for(const p of proposals.files)assert.equal(sha(await fs.readFile(p.file)),p.beforeSHA256,p.file);
const receipt={privateCandidateExecution:true,sharedWrites:0,productionWrites:0,registeredPlacesBefore:225,candidatePlaces:231,oldMapsExactExceptSeparateMountainPassage:true,earlierCastRowsExact:211,candidateCastRows:217,oldDefinitionsExact:543,candidateDefinitions:567,oldTrialsExact:42,candidateTrials:43,backups,initialTwoSupportedCrates:true,allNewPortalDestinationsResolved:true,proposalSHA256:sha(await fs.readFile(out+'/shared-proposals.json')),bundleSHA256:sha(await fs.readFile(bundle)),sourceSHA256:sha(await fs.readFile('scripts/coastalArrival-player-proposal-proof.mjs')),actualArrivalJourneys:0,acceptedDistricts:35,acceptedPages:5,humanReview:'pending',releaseReady:false,limits:'Executed pure candidates in an isolated module graph. Only actual completed Pass checkpoints are restored, retaining five pages and fresh Arrival state. This does not earn the sixth page, register production or execute a player journey.'};
await fs.writeFile(out+'/pure-registration-result.json',JSON.stringify(receipt,null,2)+'\n');await fs.writeFile('docs/complete-game/coastalArrival-player-candidate-evidence.json',JSON.stringify(receipt,null,2)+'\n');console.log(JSON.stringify(receipt));
