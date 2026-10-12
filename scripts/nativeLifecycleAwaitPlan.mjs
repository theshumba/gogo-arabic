// Root allocation is explicit. A proposal creates no plan file, run or browser.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {ROOT,sha,nativeLifecycleAwaitPaths,nativeLifecycleAwaitGuard,nativeLifecycleAwaitProtected} from './nativeLifecycleAwaitPrepare.mjs';
import {nativeUpdateSettlementCapacity} from './nativeUpdateSettlementPrepare.mjs';
export async function nativeLifecycleAwaitPlanProposal(name){
 assert(/^[A-Za-z0-9_-]+$/.test(name));await nativeUpdateSettlementCapacity(65536);await nativeLifecycleAwaitProtected();const prior=await fs.readFile(path.resolve(ROOT,nativeLifecycleAwaitPaths.retainedPlan)),config=JSON.parse(prior),bytes=await fs.readFile(path.resolve(ROOT,nativeLifecycleAwaitPaths.manifest)),manifest=JSON.parse(bytes);
 config.output='.local/nativeStreamingApplication/runs/native-settlement-lifecycle-'+name;config.nativeLifecycleAwait={manifest:{path:nativeLifecycleAwaitPaths.manifest,sha256:sha(bytes)},retainedActualFailedPlan:manifest.retainedFailedPlan,effectiveObserveOverride:manifest.rows[0],effectiveEntryOverride:manifest.rows[1],extraRuntimePins:manifest.runtimePins,actualRootFreshAllocation:true,actualBrowser:false,actualPreflight:false};await nativeLifecycleAwaitGuard(config);return config;
}
export async function nativeLifecycleAwaitRootPlan(name){
 const config=await nativeLifecycleAwaitPlanProposal(name),directory=path.resolve(ROOT,'.local/nativeLifecycleAwait/root-plans',name);await assert.rejects(fs.access(directory));await fs.mkdir(directory,{recursive:true});const file=path.join(directory,'reader-lifecycle-authorized-plan.json');await fs.writeFile(file,JSON.stringify(config,null,2)+'\n',{flag:'wx'});return{plan:path.relative(ROOT,file).split(path.sep).join('/'),sha256:sha(await fs.readFile(file)),output:config.output,compiledCohort:config.appliedCohort,actualBrowser:false,actualInstalled:false,published:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){assert.equal(process.env.NATIVE_LIFECYCLE_AWAIT_ROOT_PLAN,'1','Root alone allocates a fresh actual plan');console.log(JSON.stringify(await nativeLifecycleAwaitRootPlan(process.argv[2])));}
