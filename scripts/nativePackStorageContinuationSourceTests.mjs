// Explicit source contracts, no Root plan/output, browser, download or learning writes.
import './nativePackStorageContinuationStorageTests.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {ROOT,sha,nativePackStorageContinuationManifest,nativePackStorageContinuationRecipe,nativePackStorageContinuationOuterRecipe,nativePackStorageContinuationDeclaration,nativePackStorageContinuationPlanShape,nativeDownloadControlsArguments} from './nativePackStorageContinuationPrepare.mjs';
const{m,hash}=await nativePackStorageContinuationManifest();
const base=JSON.parse(await fs.readFile(path.join(ROOT,m.retainedFailedPlan.path)));
const declaration=nativePackStorageContinuationDeclaration(m,hash);
const config={...structuredClone(base),output:'.local/nativeStreamingApplication/runs/native-settlement-lifecycle-saved-route-download-controls-reader-pack-storage-source-contract',nativePackStorage:declaration};
test('three exact derivative rows retain canonical source and all other journey bytes',async()=>{
 for(const[key,index]of[['entry',0],['journey',1],['preflight',2]]){const r=m.rows[index],before=await fs.readFile(path.join(ROOT,r.priorCandidate),'utf8'),after=await fs.readFile(path.join(ROOT,r.candidate),'utf8');assert.equal(nativePackStorageContinuationRecipe(key,before).candidate,after);assert.equal(sha(await fs.readFile(path.join(ROOT,r.file))),r.canonicalSHA256);}
 assert.deepEqual(m.rows[1].edits,[{before:',bytes=stored?.bytes;',after:',bytes=stored;',count:1}]);
});
test('the separate outer scope is exactly derived and leaves the old entry unchanged',async()=>{const before=await fs.readFile(path.join(ROOT,m.outerRecipe.before.path),'utf8'),after=await fs.readFile(path.join(ROOT,m.outerRecipe.after.path),'utf8');assert.equal(nativePackStorageContinuationOuterRecipe(before).candidate,after);assert.equal(sha(Buffer.from(before)),m.outerRecipe.before.sha256);});
test('only a separate new observer declaration and output are admitted',()=>{const old=nativePackStorageContinuationPlanShape(config,base,declaration);assert.equal(old.nativePackStorage,undefined);assert.deepEqual(old.appliedCohort,base.appliedCohort);assert.deepEqual(old.nativeDownloadControls,base.nativeDownloadControls);});
test('unknown declarations and changed actual source or parents reject',()=>{for(const edit of [x=>{x.nativePackStorage.rawRecordReadOnly=false;},x=>{x.appliedCohort.sha256='a'.repeat(64);},x=>{x.profile='beginner';},x=>{x.baseURL='http://127.0.0.1:9999/';},x=>{x.helperPins.pop();},x=>{x.nativeDownloadControls.effectiveJourneyOverride.loadedSHA256='a'.repeat(64);}]){const bad=structuredClone(config);edit(bad);assert.throws(()=>nativePackStorageContinuationPlanShape(bad,base,declaration));}});
test('the narrow outer arguments reject unrelated scopes and options',()=>{assert.equal(nativeDownloadControlsArguments(['--preflight'],'.local/nativePackStorageContinuation/root-plans/future/reader-pack-storage-authorized-plan.json').preflightOnly,true);for(const[args,file]of [[['--force'],'.local/nativePackStorageContinuation/root-plans/future/reader-pack-storage-authorized-plan.json'],[[],m.retainedFailedPlan.path],[[],'.local/nativePackStorageContinuation/root-plans/../reader-pack-storage-authorized-plan.json']])assert.throws(()=>nativeDownloadControlsArguments(args,file));});
test('original inner load counts, Source4 and strict byte gates stay declared',()=>{assert.equal(m.policy.originalInnerPreflightLoads,1);assert.equal(m.policy.originalInnerWholeLoads,3);assert.equal(m.policy.rendererOrLearningChanges,0);for(const flag of['exactByteLengthRequired','exactSHA256Required','missingBytesRemainFailure','wrappedRecordsNotAdmitted','actualSource4Unchanged'])assert.equal(m.policy[flag],true);assert.equal(m.policy.actualWholeJourney,false);});
