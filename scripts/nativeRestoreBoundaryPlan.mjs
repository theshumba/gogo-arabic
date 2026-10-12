// Root allocates a fresh plan from the exact failed parent, without editing any old plan.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {ROOT,sha,nativeRestoreBoundaryFrozen,nativeRestoreBoundaryGuard,nativeRestoreBoundaryPaths} from './nativeRestoreBoundaryPrepare.mjs';
export async function nativeRestoreBoundaryRootPlan(name){
 assert(/^[A-Za-z0-9_-]+$/.test(name));await nativeRestoreBoundaryFrozen();
 const originalBytes=await fs.readFile(path.resolve(ROOT,nativeRestoreBoundaryPaths.retainedPlan)),config=JSON.parse(originalBytes),proposalBytes=await fs.readFile(path.resolve(ROOT,nativeRestoreBoundaryPaths.proposal)),proposal=JSON.parse(proposalBytes);
 config.output='.local/nativeStreamingApplication/runs/native-restore-'+name;
 config.nativeRestoreBoundary={proposal:{path:nativeRestoreBoundaryPaths.proposal,sha256:sha(proposalBytes)},entryOverride:proposal.entryOverride,retainedFailedPlan:{path:nativeRestoreBoundaryPaths.retainedPlan,sha256:sha(originalBytes)},actualRootFreshAllocation:true,actualBrowser:false,actualPreflight:false};
 const url=new URL(config.baseURL);assert.equal(url.href,'http://127.0.0.1:3200/');config.rootParallelProfileIsolation.nativeOrigin=url.origin+'/';config.rootParallelProfileIsolation.performanceComparisonAccepted=false;config.rootParallelProfileIsolation.independentUncontendedBaseline='pending';
 for(const file of ['scripts/nativeRestoreBoundaryFirefox.mjs','scripts/nativeRestoreBoundaryPrepare.mjs',nativeRestoreBoundaryPaths.proposal,nativeRestoreBoundaryPaths.candidate])config.helperPins.push({path:file,sha256:sha(await fs.readFile(path.resolve(ROOT,file)))});
 await nativeRestoreBoundaryGuard(config);await assert.rejects(fs.access(path.resolve(ROOT,config.output)));
 const directory=path.resolve(ROOT,'.local/nativeRestoreIntegration/root-plans',name);await assert.rejects(fs.access(directory));await fs.mkdir(directory,{recursive:true});
 const file=path.join(directory,'reader-boundary-authorized-plan.json');await fs.writeFile(file,JSON.stringify(config,null,2)+'\n',{flag:'wx'});
 return {plan:path.relative(ROOT,file).split(path.sep).join('/'),sha256:sha(await fs.readFile(file)),output:config.output,compiledCohort:config.appliedCohort,actualBrowser:false,actualInstalled:false,published:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){assert.equal(process.env.NATIVE_RESTORE_BOUNDARY_ROOT_PLAN,'1','Root alone allocates the fresh actual plan');console.log(JSON.stringify(await nativeRestoreBoundaryRootPlan(process.argv[2])));}
