// Pin a genuine frozen source dependency before any final Ending composition, without applying it.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {palaceEndingRegistrationBytes as bytes,palaceEndingRegistrationJSON as json,palaceEndingRegistrationSHA as sha,palaceEndingRegistrationSpace as space} from './palaceEndingRegistration-io.mjs';

const file='.local/palaceScholarRegistration/palaceScholarRegistration-ready-source-hashes.json',expected=process.env.GOGO_ENDING_SCHOLAR_READY_SHA256;
assert(/^[a-f0-9]{64}$/.test(expected||''),'The exact frozen Scholar handoff hash must be supplied by its owner');
const readyBytes=await bytes(file);assert.equal(sha(readyBytes),expected,'Exact frozen Scholar ready receipt');
const ready=JSON.parse(readyBytes);assert.equal(ready.sourceOnly,true);assert.equal(ready.sourcePreparationReady,true);
assert.equal(ready.actualToolFinalTestExitCode,0);assert.equal(ready.skips,0);assert.equal(ready.actualGenuineParents,0);assert.equal(ready.sharedWrites,0);assert.equal(ready.published,false);
await space(8388608);
const previous=ready.sourceProposal,previousBytes=await bytes(previous);assert.equal(sha(previousBytes),ready.sourceProposalSHA256);
const base=JSON.parse(previousBytes),pins={[file]:expected,[previous]:sha(previousBytes)};
for(const[f,h]of Object.entries({...ready.files,...ready.privateArtifactPins,...ready.previousFrozenReceipts})){
 assert.equal(sha(await bytes(f)),h,f);pins[f]=h;
}
const independent=await json('.local/palaceEndingRegistration/independent-baseline.json'),prep=await json('.local/palaceEndingRegistration/independent-preparation.json');
for(const[f,h]of Object.entries(independent.pins)){assert.equal(sha(await bytes(f)),h,f);pins[f]=h;}
for(const row of prep.candidateRows){assert.equal(sha(await bytes(row.file)),row.beforeSHA256);assert.equal(sha(await bytes(row.candidate)),row.afterSHA256);pins[row.candidate]=row.afterSHA256;}
for(const[f,h]of Object.entries(base.ownerMixedFilePins)){assert.equal(sha(await bytes(f)),h,f);pins[f]=h;}
for(const file of ['.local/palaceEndingRegistration/independent-preparation.json','.local/palaceEndingRegistration/independent-proof.json','.local/palaceEndingRegistration/missing-parent-proof.json','.local/palaceScholarRegistration/source-data-v5.json',ready.mediaReceipt])pins[file]=sha(await bytes(file));
assert.equal(pins[ready.mediaReceipt],ready.mediaReceiptSHA256);
const guardedFile='.local/guardedBoatyardPointer/ready-source-hashes.json';assert.equal(sha(await bytes(guardedFile)),'91d762751bac730106503dd7b19fced0fb038a6bb39adb8f1981732595e1f247');pins[guardedFile]=sha(await bytes(guardedFile));
const guarded=await json(guardedFile);for(const[f,h]of Object.entries({...guarded.files,...guarded.privateArtifactPins})){assert.equal(sha(await bytes(f)),h,f);pins[f]=h;}
for(const clip of Object.values((await json(prep.audioManifest)).clips)){assert.equal(sha(await bytes(clip.file)),clip.sha256);pins[clip.file]=clip.sha256;}
for(const name of await fs.readdir('.local/palaceEnding/study/assets')){const file='.local/palaceEnding/study/assets/'+name;pins[file]=sha(await bytes(file));}
const receipt={schema:1,sourceOnly:true,scholarGraphPinned:true,compositionReady:false,pins,previousSource:previous,previousSourceSHA256:sha(previousBytes),previousReady:file,previousReadySHA256:expected,previousMedia:ready.mediaReceipt,previousMediaSHA256:ready.mediaReceiptSHA256,previousData:'.local/palaceScholarRegistration/source-data-v5.json',previousCounts:ready.requiredCounts,canonicalFamiliarWordReuse:prep.canonicalFamiliarWordReuse,newDefinitions:0,newTrials:0,newPages:0,newLearningStrength:0,realScholarParents:0,actualBrowser:0,actualBuild:0,sharedWrites:0,published:false};
await fs.writeFile('.local/palaceEndingRegistration/composition-baseline.json',JSON.stringify(receipt,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({sourceOnly:true,scholarGraphPinned:true,compositionReady:false,previousReadySHA256:expected,protectedFiles:Object.keys(pins).length,realScholarParents:0,actualBrowser:0,actualBuild:0,sharedWrites:0}));
