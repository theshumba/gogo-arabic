// Execute future pure registration in an isolated module graph, never the running game.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {build} from 'esbuild';
import {pathToFileURL} from 'node:url';
import {OPENING_PLACEMENTS as before} from '../src/data/opening/placements.js';
import {NATIVE_WORDS as oldWords} from '../src/data/oasis/roadCurriculum.js';
import {NATIVE_TRIALS as oldTrials} from '../src/data/oasis/districtTrials.js';
import {COASTAL_BOATYARD_CAST,COASTAL_BOATYARD_IDS,COASTAL_BOATYARD_WORK_TARGETS} from '../src/data/oasis/coastalBoatyardPlaces.js';
import {COASTAL_BOATYARD_WORDS} from '../src/data/oasis/coastalBoatyardWords.js';
import {coastalBoatyardTeachingDefinition} from '../src/data/oasis/coastalBoatyardTeaching.js';
import {COASTAL_BOATYARD_ARRIVAL_PASSAGE} from '../src/data/oasis/coastalBoatyardConnection.js';
import {coastalBoatyardConnectedPlayerSpaces,COASTAL_BOATYARD_PLAYER_SUPPORTS} from '../src/data/oasis/coastalBoatyardPlayerActivities.js';
import {coastalBoatyardCradleSupport} from '../src/data/oasis/coastalBoatyardProjection.js';
import {projectCoastalBoatyardMap} from '../src/data/oasis/coastalBoatyardRegisteredProjection.js';
import {freshCoastalBoatyardWork,validateCoastalBoatyardWork,COASTAL_BOATYARD_WORK_STEPS} from '../src/data/oasis/coastalBoatyardWork.js';

const out='.local/complete-game-evidence/coastalBoatyard-player-registration',root=process.cwd(),sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const proposals=JSON.parse(await fs.readFile(out+'/shared-proposals.json','utf8')),overrides=new Map();
for(const row of proposals.files){assert.equal(sha(await fs.readFile(row.file)),row.beforeSHA256,row.file);const bytes=await fs.readFile(row.candidate);assert.equal(sha(bytes),row.afterSHA256,row.file);overrides.set(path.resolve(row.file),bytes.toString());}
overrides.set(path.resolve('src/data/opening/coastalBoatyardAudioModels.json'),await fs.readFile(out+'/coastalBoatyardAudioModels.json','utf8'));
const bundle=path.resolve(out+'/candidate-pure-registration.mjs');
await build({stdin:{contents:"export {OPENING_PLACEMENTS,getOpeningMap,buildOpeningPlacements} from './src/data/opening/placements.js';export {NATIVE_WORDS} from './src/data/oasis/roadCurriculum.js';export {NATIVE_TRIALS} from './src/data/oasis/districtTrials.js';export {freshOasisJourney,validateOasisJourney} from './src/data/oasis/journey.js';export {buildBackup,readBackup} from './src/services/saveManager.js';",resolveDir:root,sourcefile:'coastalBoatyard-private-candidate'},bundle:true,platform:'node',format:'esm',packages:'external',outfile:bundle,logLevel:'silent',define:{'import.meta.env':'{}'},plugins:[{name:'private-guarded-boatyard',setup(api){
 api.onResolve({filter:/./},args=>{if(args.path.startsWith('.')){const file=path.resolve(path.dirname(args.importer||root+'/entry.mjs'),args.path);if(overrides.has(file))return {path:file};}});
 api.onLoad({filter:/./},args=>{const source=overrides.get(args.path);if(source!==undefined)return {contents:source,loader:args.path.endsWith('.json')?'json':'js',resolveDir:path.dirname(args.path)};});
}}]});
const candidate=await import(pathToFileURL(bundle).href),after=candidate.OPENING_PLACEMENTS;
assert.equal(Object.keys(before.maps).length,231);assert.equal(Object.keys(after.maps).length,237);
assert.deepEqual(after.peopleRows.slice(0,217),before.peopleRows);assert.deepEqual(after.peopleRows.slice(217),COASTAL_BOATYARD_CAST.map(([id])=>id));assert.equal(after.peopleRows.length,223);
const boundaryInstanceChanges=[];
for(const [id,map]of Object.entries(before.maps)){
 const actual=structuredClone(after.maps[id]);
 if(id==='harbourlookout'){
  const door=actual.interactions.find(o=>o.id===COASTAL_BOATYARD_ARRIVAL_PASSAGE);assert(door);assert.equal(door.requiresCoastalArrivalStory,true);assert.deepEqual(door.requires,['coastalArrivalPassed']);
  actual.interactions=actual.interactions.filter(o=>o.id!==COASTAL_BOATYARD_ARRIVAL_PASSAGE);actual.sprites=actual.sprites.filter(o=>o.objectId!==COASTAL_BOATYARD_ARRIVAL_PASSAGE);
  for(const sprite of actual.sprites.filter(sprite=>sprite.objectId==='boundary')){
   const prior=map.sprites.find(prior=>prior.objectId==='boundary'&&prior.x===sprite.x&&prior.y===sprite.y&&prior.asset===sprite.asset);
   assert(prior,'The separate doormat retains every earlier boundary sprite');
   assert.equal(Number(sprite.id.split(':')[1]),Number(prior.id.split(':')[1])+1,'The appended doormat advances only compiler instance numbering');
   boundaryInstanceChanges.push({before:prior.id,after:sprite.id});
   sprite.id=prior.id;
  }
 }
 assert.deepEqual(actual,map,'Earlier registered place '+id);
}
for(const [id,word]of Object.entries(oldWords))assert.deepEqual(candidate.NATIVE_WORDS[id],word,id);
for(const [id,word]of Object.entries(COASTAL_BOATYARD_WORDS))assert.deepEqual(candidate.NATIVE_WORDS[id],coastalBoatyardTeachingDefinition(id,word),id);
assert.equal(Object.keys(candidate.NATIVE_WORDS).length,591);
for(const [id,trial]of Object.entries(oldTrials))assert.deepEqual(candidate.NATIVE_TRIALS[id],trial,id);
assert.equal(Object.keys(candidate.NATIVE_TRIALS).length,44);assert.equal(candidate.NATIVE_TRIALS.coastalBoatyard.words.length,20);
for(const id of Object.keys(COASTAL_BOATYARD_IDS))for(const door of after.maps[id].interactions.filter(o=>o.warp))assert(after.maps[door.warp.to],door.id);
const cradle=after.maps.coastalBoatyardSlip.supports.find(s=>s.id==='coastalBoatyard-cradle');assert(cradle);
assert(after.maps.coastalBoatyardSlip.sprites.some(s=>s.objectId==='coastalBoatyard-boat'&&s.supportId===cradle.id));
// Exhaust the strict work codec, then compare each projection with a fresh
// production compilation. Sprite instance IDs differ, geometry and state do not.
const workStates=[freshCoastalBoatyardWork()],flags=['originalChecked','hullChecked','measured','revised','sailChecked','reported'];
for(const variant of ['two-piece','three-piece'])for(let n=0;n<=7;n++)for(let bits=0;bits<64;bits++){
 const value={...freshCoastalBoatyardWork(),variant,tasks:COASTAL_BOATYARD_WORK_STEPS.slice(0,n),held:n>=1&&n<4?'kit':n===5?'raw-patch':n===6?'stitched-patch':null};
 flags.forEach((flag,i)=>value[flag]=Boolean(bits&(1<<i)));
 try{workStates.push(validateCoastalBoatyardWork(value));}catch(error){assert.match(error.message,/Invalid Boatyard work/);}
}
assert.equal(workStates.length,29);
const comparable=map=>({...map,sprites:map.sprites.map(({id,...sprite})=>sprite)});
let projectionComparisons=0,workTargetScreenChecks=0,compiledActivityScreenChecks=0;
const screenTargets=new Set();
for(const work of workStates){
 const spaces=coastalBoatyardConnectedPlayerSpaces(work),compiled=candidate.buildOpeningPlacements({spaces});
 for(const id of Object.keys(COASTAL_BOATYARD_IDS)){
  const projected=projectCoastalBoatyardMap(after.maps[id],{work}),expected=coastalBoatyardCradleSupport(compiled.maps[id]);
  assert.deepEqual(comparable(projected),comparable(expected),id+' '+JSON.stringify(work));
  assert.deepEqual(projectCoastalBoatyardMap(projected,{work}),projected,'Repeated work projection stays bounded');
  for(const object of spaces[id].objects.filter(object=>object.activity?.startsWith('coastal-boatyard-'))){
   const actual=projected.interactions.filter(row=>row.id===object.id);
   assert.equal(actual.length,1,'Unique real action target '+object.id);
   assert.equal(actual[0].activity,object.activity,'The connected screen receives '+object.id);
   screenTargets.add(object.id);compiledActivityScreenChecks++;
  }
  for(const person of spaces[id].people){
   const actual=projected.people.find(row=>row.id===person.id);
   assert(actual,'Actual compiled person '+person.id);
   assert.equal(actual.activity,person.activity);
   assert(actual.activity.startsWith('coastal-boatyard-'));
   screenTargets.add(person.id);compiledActivityScreenChecks++;
  }
  projectionComparisons++;
 }
 for(const[step,target]of Object.entries(COASTAL_BOATYARD_WORK_TARGETS)){
  const actual=projectCoastalBoatyardMap(after.maps[target.map],{work}).interactions.find(row=>row.id===target.object);
  assert(actual?.activity?.startsWith('coastal-boatyard-'),'The real work support opens the connected screen: '+step);
  if(COASTAL_BOATYARD_PLAYER_SUPPORTS[target.object])assert.equal(actual.activity,COASTAL_BOATYARD_PLAYER_SUPPORTS[target.object].activity);
  workTargetScreenChecks++;
 }
}
assert.equal(workTargetScreenChecks,29*7);
assert.equal(Object.keys(COASTAL_BOATYARD_PLAYER_SUPPORTS).length,2);
const backups=[];
for(const profile of ['reader','letters','beginner']){
 const file='.local/complete-game-evidence/shelter-distinct-choices/gogo-mountain-pass-'+profile+'/trial-state.json',bytes=await fs.readFile(file),prior=JSON.parse(bytes);
 const next=candidate.validateOasisJourney(prior.oasisJourney);
 for(const [key,value]of Object.entries(prior.oasisJourney))assert.deepEqual(next[key],value,key);
 assert.deepEqual(next.coastalBoatyard,candidate.freshOasisJourney().coastalBoatyard);assert.equal(next.campaign.pages.length,5);
 const restored=candidate.readBackup(candidate.buildBackup({...prior,oasisJourney:next})).data;assert.deepEqual(restored.oasisJourney,next);assert.deepEqual(restored.opening,prior.opening);
 backups.push({profile,genuineFivePagePassCheckpoint:file,sha256:sha(bytes),allExistingLeavesAndOpeningExact:true,boatyardFresh:true,publicBackupRoundTrip:true});
}
for(const row of proposals.files)assert.equal(sha(await fs.readFile(row.file)),row.beforeSHA256,row.file);
const result={sourceOnly:true,privateCandidateExecution:true,applied:false,sharedWrites:0,productionWrites:0,earlierPlacesExactExceptSeparateBoatyardPassageAndListedBoundaryInstanceIds:231,boundaryInstanceChanges,candidatePlaces:237,earlierCastRowsExact:217,candidateCastRows:223,earlierDefinitionsExact:567,candidateDefinitions:591,earlierTrialsExact:43,candidateTrials:44,twentyWordTrial:true,resolvedNewPortalDestinations:true,supportedNativeHull:true,finiteWorkStates:workStates.length,productionCompilerProjectionComparisons:projectionComparisons,explicitWorkSupportActivities:COASTAL_BOATYARD_PLAYER_SUPPORTS,workTargetScreenChecks,compiledActivityScreenChecks,distinctConnectedScreenTargets:[...screenTargets],frozenAuthoredPlacesPreserved:true,unrelatedPlacesRecompiledAtRuntime:0,backups,proposalSHA256:sha(await fs.readFile(out+'/shared-proposals.json')),bundleSHA256:sha(await fs.readFile(bundle)),actualArrivalParents:0,actualBoatyardJourneys:0,acceptedDistricts:35,acceptedPages:5,releaseReady:false,limits:'Pure future source registration and genuine five-page predecessor backup preservation only. Store/scene/components/demo/art remain unapplied; no Arrival or Boatyard journey, six-page parent, reviewed Arabic, native voice or human acceptance is invented.'};
await fs.writeFile(out+'/pure-registration-result.json',JSON.stringify(result,null,2)+'\n');await fs.writeFile('docs/complete-game/coastalBoatyard-player-candidate-evidence.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({candidatePlaces:237,cast:223,definitions:591,trials:44,actualBackups:3,sharedWrites:0,applied:false}));
