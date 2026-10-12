// Read-only source fixtures. No game preflight, browser, application or positive parent.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {ROOT,sha,nativeLifecycleAwaitPaths,nativeLifecycleAwaitProtected,nativeLifecycleAwaitGuard,nativeLifecycleAwaitInnerConfig} from './nativeLifecycleAwaitPrepare.mjs';
import {nativeLifecycleAwaitPlanProposal} from './nativeLifecycleAwaitPlan.mjs';
import {nativeLifecycleAwaitObserveRecipe,nativeLifecycleAwaitEntryRecipe} from './nativeLifecycleAwaitRecipe.mjs';
import {NATIVE_LIFECYCLE_AWAIT_TIMEOUT,NATIVE_LIFECYCLE_AWAIT_POLL} from './nativeLifecycleAwaitPoll.mjs';
const read=file=>fs.readFile(path.resolve(ROOT,file),'utf8');
test('only faulty asynchronous waiting changes in Observe; full registration read and render bodies remain exact',async()=>{
 const original=await read(nativeLifecycleAwaitPaths.observe),candidate=await read(nativeLifecycleAwaitPaths.observeCandidate),recipe=nativeLifecycleAwaitObserveRecipe(original);assert.equal(candidate,recipe.candidate);assert.equal(recipe.edits.length,2);assert.equal(candidate.replace(recipe.edits[0].after,'').replace(recipe.edits[1].after,recipe.edits[1].before),original);assert.equal(NATIVE_LIFECYCLE_AWAIT_TIMEOUT,60000);assert.equal(NATIVE_LIFECYCLE_AWAIT_POLL,100);assert(candidate.includes('if(!wait)return page.evaluate(read'));assert(!candidate.includes('page.waitForFunction(read,'));
 for(const fragment of ['return promise;','const registration=await navigator.serviceWorker?.getRegistration(base.href)','observed.completed>0&&observed.pending===0',"current?.state==='activated'&&active?.state==='activated'&&!installing",'first=requestAnimationFrame','const timer=setTimeout'])assert(original.includes(fragment)&&candidate.includes(fragment));
});
test('private entry has exactly three declared adaptation edits and retains original inner one/three loaded guards',async()=>{
 const original=await read(nativeLifecycleAwaitPaths.priorEntry),candidate=await read(nativeLifecycleAwaitPaths.entryCandidate),recipe=nativeLifecycleAwaitEntryRecipe(original);assert.equal(candidate,recipe.candidate);assert.equal(recipe.edits.length,3);assert(candidate.includes('assert.equal(loaded.length,1)'));assert(candidate.includes('assert.equal(loaded.length,3)'));assert(candidate.includes("path.join(ROOT,'.local/nativeStreamingApplication/runs')+path.sep"));assert(candidate.includes('driverResultUnmodified:true'));assert(candidate.includes('retainedInnerOverrides,declaredSettlementDriver:settlement'));
});
test('separate outer declaration retains every frozen inner field and canonical helper hash',async()=>{
 const config=await nativeLifecycleAwaitPlanProposal('source-fixture-no-output'),inner=await nativeLifecycleAwaitInnerConfig(config),retained=JSON.parse(await read(nativeLifecycleAwaitPaths.retainedPlan)),compare=structuredClone(inner);compare.output=retained.output;assert.deepEqual(compare,retained);assert.deepEqual(inner.helperPins,retained.helperPins);assert.equal(inner.helperPins.find(row=>row.path===nativeLifecycleAwaitPaths.observe).sha256,'b3eba071baac751eb19a794479371bce3c75e6e8f94d5150be5b46b53489445c');assert.equal(config.nativeLifecycleAwait.effectiveObserveOverride.loadedSHA256,'b1c86ef239e16f0bea5c2798feed4eb5dba13eb126d9e9ada5ec8fb015120b16');assert.equal(inner.nativeLifecycleAwait,undefined);await assert.rejects(fs.access(path.resolve(ROOT,config.output)));await assert.rejects(fs.access(path.resolve(ROOT,'.local/nativeLifecycleAwait/root-plans/source-fixture-no-output')));
});
test('crossed source parent routes helpers entry and Observe declarations reject before browser or output',async()=>{
 const original=await nativeLifecycleAwaitPlanProposal('source-fixture-rejections');
 for(const mutate of [c=>c.appliedCohort.sha256='e'.repeat(64),c=>c.parent.collector.sha256='e'.repeat(64),c=>c.route[0].id='invented',c=>c.helperPins[0].sha256='e'.repeat(64),c=>c.nativeLifecycleAwait.effectiveObserveOverride.loadedSHA256='e'.repeat(64),c=>c.nativeLifecycleAwait.effectiveEntryOverride.candidate='.local/foreign.mjs',c=>c.nativeLifecycleAwait.extraRuntimePins['scripts/nativeLifecycleAwaitPoll.mjs']='e'.repeat(64),c=>c.nativeLifecycleAwait.actualBrowser=true,c=>c.nativeLifecycleAwait.unknown='ignored',c=>c.unexpectedInnerField=true]){const changed=structuredClone(original);mutate(changed);await assert.rejects(nativeLifecycleAwaitGuard(changed));}
});
test('outside sibling and exact failed output paths reject without refreshing old guards',async()=>{
 const original=await nativeLifecycleAwaitPlanProposal('source-fixture-boundaries');for(const output of ['.local/nativeStreamingApplication/runs-sibling/native-settlement-lifecycle-fixture','/private/tmp/native-settlement-lifecycle-fixture','.local/nativeStreamingApplication/runs/native-settlement-reader-settlement-20261012T042305Z','.local/nativeStreamingApplication/runs/native-settlement-lifecycle-fixture/nested'])await assert.rejects(nativeLifecycleAwaitGuard({...original,output}));
});
test('actual child24821/session88885 failure and absence of installed offline phases remain unchanged',async()=>{
 const r=JSON.parse(await read('.local/complete-game-evidence/native-update-settlement-reader-20261012T041408Z/actual-native-whole-process.json')),result=JSON.parse(await read('.local/nativeStreamingApplication/runs/native-settlement-reader-settlement-20261012T042305Z/result.json'));assert.equal(r.actualChildPID,24821);assert.equal(r.actualExitCode,1);assert.equal(r.sourceAltered,false);assert.equal(result.actualInstalled,false);assert.deepEqual(result.phases,[]);assert.deepEqual(result.offlineUpdateChoices,[]);assert.equal(result.failures.length,1);assert.match(result.failures[0].message,/settlement changed repeatedly/);
});
test('all230 prior source failure and V6/V7 admission pins remain exact',async()=>{const protectedPins=await nativeLifecycleAwaitProtected();assert.equal(Object.keys(protectedPins.pins).length,230);assert.equal(sha(Buffer.from(await read(nativeLifecycleAwaitPaths.protected))),'b7d49fccceb8eb78a918c949e03a0658d08683238e537321a5708027b18269e8');});
