// Reconcile the preserved Pass registration with the exact later Arrival append.
// Current player evidence remains a separate requirement.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {OPENING_PLACEMENTS} from '../src/data/opening/placements.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
import {NATIVE_TRIALS} from '../src/data/oasis/districtTrials.js';

const out='.local/complete-game-evidence/mountain-pass-current-registration';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const read=async file=>JSON.parse(await fs.readFile(file,'utf8'));
const hash=async file=>sha(await fs.readFile(file));
const base='.local/complete-game-evidence/coastalArrival-player-registration';
const historicalFile='.local/complete-game-evidence/mountain-pass-registration-result.json';
const historical=await read(historicalFile),proposal=await read(base+'/shared-proposals.json');
const pure=await read(base+'/pure-registration-result.json'),applied=await read(base+'/applied.json');
const current=await read(base+'/current-registration-result.json');
const preloadFile='.local/complete-game-evidence/mountain-scholar-preload-trial-resume-fix/after.json';
const preload=await read(preloadFile);
assert.equal((await fs.readFile('.local/complete-game-evidence/coastalArrival-current-registration.exit-code','utf8')).trim(),'0');
assert.equal(pure.proposalSHA256,await hash(base+'/shared-proposals.json'));
assert.equal(applied.sharedProposalSHA256,pure.proposalSHA256);
assert.equal(pure.bundleSHA256,await hash(base+'/candidate-pure-registration.mjs'));
assert.equal(pure.sourceSHA256,await hash('scripts/coastalArrival-player-proposal-proof.mjs'));
assert(pure.oldMapsExactExceptSeparateMountainPassage);
assert.equal(pure.oldDefinitionsExact,543);assert.equal(pure.oldTrialsExact,42);
assert.equal(current.registeredPlaces,231);assert.equal(current.castRows,217);
assert.equal(current.wordDefinitions,567);assert.equal(current.trials,43);
assert(current.productionPureDefinitionsMatchPrivatelyExecutedCandidate);
assert.equal(current.verifiedPreloadFollowup.receipt,preloadFile);
assert.equal(current.verifiedPreloadFollowup.smokeExitCode,0);
assert.equal(preload.smokeExitCode,0);

const candidate=await import(pathToFileURL(path.resolve(base+'/candidate-pure-registration.mjs')).href);
assert.deepEqual(OPENING_PLACEMENTS,candidate.OPENING_PLACEMENTS);
assert.deepEqual(NATIVE_WORDS,candidate.NATIVE_WORDS);
assert.deepEqual(NATIVE_TRIALS,candidate.NATIVE_TRIALS);

const sources={},guardedDeltas=[];
for(const[file,expected]of Object.entries(current.currentSharedHashes)){
 const actual=await hash(file);assert.equal(actual,expected,file);sources[file]=actual;
 const row=proposal.files.find(row=>row.file===file);assert(row,file);
 assert.equal(applied.sharedAfterHashes[file],row.afterSHA256);
 assert.equal(await hash(row.candidate),row.afterSHA256,row.candidate);
 if(actual!==row.afterSHA256){
  const fix=preload.files.find(fix=>fix.path===file);
  assert(fix,'Only the observed preload repair may follow registration');
  assert.equal(fix.beforeSHA256,row.afterSHA256);assert.equal(fix.afterSHA256,actual);
 }
}
for(const[file,expected]of Object.entries(historical.sourceHashes)){
 const actual=await hash(file);sources[file]=actual;
 if(actual===expected)continue;
 const row=proposal.files.find(row=>row.file===file);
 assert(row,'An unregistered source delta must reject: '+file);
 assert.equal(row.beforeSHA256,expected,'Exact historical registration source '+file);
 assert.equal(current.currentSharedHashes[file],actual,'Exact current registered source '+file);
 guardedDeltas.push({file,historicalSHA256:expected,registeredCandidateSHA256:row.afterSHA256,currentSHA256:actual,verifiedPreloadFollowup:actual!==row.afterSHA256});
}
assert.equal(guardedDeltas.length,10);
const required=guardedDeltas.map(row=>row.file).sort();
assert.deepEqual(required,[
 'docs/stills/sprites.py','scripts/build-opening-assets.py','scripts/build-opening.mjs',
 'src/components/Opening/NativeWord.jsx','src/components/Opening/OpeningWorld.jsx',
 'src/data/oasis/districtTrials.js','src/data/oasis/roadCurriculum.js',
 'src/data/opening/placements.js','src/game/scenes/OpeningScene.js','src/services/openingAudio.js',
].sort());
sources['src/data/oasis/coastalArrivalPlaces.js']=await hash('src/data/oasis/coastalArrivalPlaces.js');
sources['scripts/mountain-pass-current-registration-proof.mjs']=await hash('scripts/mountain-pass-current-registration-proof.mjs');
const artifacts=[historicalFile,base+'/shared-proposals.json',base+'/pure-registration-result.json',base+'/applied.json',base+'/candidate-pure-registration.mjs',base+'/current-registration-result.json',preloadFile];
const artifactHashes=Object.fromEntries(await Promise.all(artifacts.map(async file=>[file,await hash(file)])));
const result={version:1,sourceOnly:true,actualCurrentCompiledPlacesMatchPreservedCandidate:231,actualCurrentDefinitionsMatchPreservedCandidate:567,actualCurrentTrialsMatchPreservedCandidate:43,earlier225MapsPreservedExceptSeparateMountainPassage:true,earlier211CastRowsPreserved:true,exactTenGuardedRegistrationDeltas:guardedDeltas,currentSourceHashes:sources,artifactHashes,build:current.build,precacheFiles:current.precacheFiles,gameWrites:0,browserLaunches:0,passDistrictAccepted:false,actualCurrentPassJourneysInferred:0,releaseReady:false,limits:'Exact current pure definitions and the guarded later registration only. Fresh current normal journeys, full compiled public chapters, all continuous public skips and actual phone views remain necessary.'};
await fs.mkdir(out,{recursive:true});await fs.writeFile(out+'/result.json',JSON.stringify(result,null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');
console.log(JSON.stringify({currentPlaces:231,currentDefinitions:567,currentTrials:43,exactGuardedHistoricalDeltas:10,gameWrites:0,playerAcceptance:false}));
