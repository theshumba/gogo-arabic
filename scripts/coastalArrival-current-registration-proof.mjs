// Read-only current registration proof. Actual players and human review are separate.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {OPENING_PLACEMENTS} from '../src/data/opening/placements.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
import {NATIVE_TRIALS} from '../src/data/oasis/districtTrials.js';
import {freshOasisJourney,validateOasisJourney} from '../src/data/oasis/journey.js';
import {buildBackup,readBackup} from '../src/services/saveManager.js';

const out='.local/complete-game-evidence/coastalArrival-player-registration';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const hash=async file=>sha(await fs.readFile(file));
const applied=JSON.parse(await fs.readFile(out+'/applied.json'));
const followup=JSON.parse(await fs.readFile('.local/complete-game-evidence/mountain-scholar-preload-trial-resume-fix/after.json'));
const sceneFix=followup.files.find(row=>row.path==='src/game/scenes/OpeningScene.js');
assert.equal(followup.smokeExitCode,0);assert.equal(sceneFix.beforeSHA256,applied.sharedAfterHashes[sceneFix.path]);
const currentSharedHashes={};
for(const [file,digest]of Object.entries(applied.sharedAfterHashes)){
 currentSharedHashes[file]=await hash(file);
 assert.equal(currentSharedHashes[file],file===sceneFix.path?sceneFix.afterSHA256:digest,file);
}
const candidate=await import(pathToFileURL(process.cwd()+'/'+out+'/candidate-pure-registration.mjs').href);
assert.deepEqual(OPENING_PLACEMENTS,candidate.OPENING_PLACEMENTS);
assert.deepEqual(NATIVE_WORDS,candidate.NATIVE_WORDS);
assert.deepEqual(NATIVE_TRIALS,candidate.NATIVE_TRIALS);
const backups=[];
for(const profile of ['reader','letters','beginner']){
 const file='.local/complete-game-evidence/shelter-distinct-choices/gogo-mountain-pass-'+profile+'/trial-state.json';
 const prior=JSON.parse(await fs.readFile(file)),journey=validateOasisJourney(prior.oasisJourney);
 for(const [key,value]of Object.entries(prior.oasisJourney))assert.deepEqual(journey[key],value,key);
 assert.deepEqual(journey.coastalArrival,freshOasisJourney().coastalArrival);
 const restored=readBackup(buildBackup({...prior,oasisJourney:journey})).data;
 assert.deepEqual(restored.oasisJourney,journey);assert.deepEqual(restored.opening,prior.opening);
 assert.equal(restored.oasisJourney.campaign.pages.length,5);
 backups.push({profile,actualParentSHA256:await hash(file),backupRoundTrip:true,fivePagesRetained:true,arrivalFresh:true});
}
const sw=await fs.readFile('dist/sw.js','utf8'),build=JSON.parse(sw.slice(sw.indexOf('{'),sw.indexOf(';\n')));
assert((await fs.readFile('dist/index.html','utf8')).includes('src="/gogo-arabic/assets/'));
const receipt={registered:true,productionPureDefinitionsMatchPrivatelyExecutedCandidate:true,sharedSourcesMatchGuardedCandidatesExceptVerifiedPreloadFix:true,registeredPlaces:Object.keys(OPENING_PLACEMENTS.maps).length,castRows:OPENING_PLACEMENTS.peopleRows.length,wordDefinitions:Object.keys(NATIVE_WORDS).length,trials:Object.keys(NATIVE_TRIALS).length,build:build.version,precacheFiles:build.files.length,backups,guardedSharedFilesAtRegistration:applied.sharedAfterHashes,currentSharedHashes,verifiedPreloadFollowup:{...sceneFix,receipt:'.local/complete-game-evidence/mountain-scholar-preload-trial-resume-fix/after.json',smokeExitCode:0},actualArrivalNormalJourneys:0,acceptedDistricts:35,acceptedPages:5,humanReview:'pending',releaseReady:false,limits:'Current pure registration, exact shared sources except the separately recorded actual preload correction, correct Pages compilation and actual five-page parent backup preservation only. No sixth page, normal Arrival journey, native voice or human acceptance is inferred.'};
await fs.writeFile(out+'/current-registration-result.json',JSON.stringify(receipt,null,2)+'\n');
await fs.writeFile('docs/complete-game/coastalArrival-current-registration.json',JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify({places:receipt.registeredPlaces,cast:receipt.castRows,definitions:receipt.wordDefinitions,trials:receipt.trials,build:receipt.build,actualParents:backups.length,sourceMatchesCandidate:true,actualArrivalJourneys:0}));
