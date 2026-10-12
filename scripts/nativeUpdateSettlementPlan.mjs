// Proposal allocation only. Root must invoke this explicitly; it opens no browser and creates no run.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {ROOT,sha,nativeUpdateSettlementProtected,nativeUpdateSettlementGuard,nativeUpdateSettlementPaths,nativeUpdateSettlementCapacity} from './nativeUpdateSettlementPrepare.mjs';
export async function nativeUpdateSettlementPlanProposal(name){
 assert(/^[A-Za-z0-9_-]+$/.test(name));await nativeUpdateSettlementCapacity(65536);await nativeUpdateSettlementProtected();
 const prior=await fs.readFile(path.resolve(ROOT,nativeUpdateSettlementPaths.retainedPlan)),config=JSON.parse(prior),bytes=await fs.readFile(path.resolve(ROOT,nativeUpdateSettlementPaths.manifest)),manifest=JSON.parse(bytes);
 config.output='.local/nativeStreamingApplication/runs/native-settlement-'+name;config.nativeUpdateSettlement={manifest:{path:nativeUpdateSettlementPaths.manifest,sha256:sha(bytes)},retainedActualFailedPlan:manifest.retainedPlan,actualRootFreshAllocation:true,actualBrowser:false,actualPreflight:false};
 for(const file of [...Object.keys(manifest.runtimePins),nativeUpdateSettlementPaths.manifest,nativeUpdateSettlementPaths.journeyCandidate,nativeUpdateSettlementPaths.entryCandidate,nativeUpdateSettlementPaths.protected])config.helperPins.push({path:file,sha256:sha(await fs.readFile(path.resolve(ROOT,file)))});
 await nativeUpdateSettlementGuard(config);return config;
}
export async function nativeUpdateSettlementRootPlan(name){
 const config=await nativeUpdateSettlementPlanProposal(name),directory=path.resolve(ROOT,'.local/nativeUpdateSettlement/root-plans',name);await assert.rejects(fs.access(directory));await nativeUpdateSettlementCapacity(32768);await fs.mkdir(directory,{recursive:true});const file=path.join(directory,'reader-settlement-authorized-plan.json');await fs.writeFile(file,JSON.stringify(config,null,2)+'\n',{flag:'wx'});
 return{plan:path.relative(ROOT,file).split(path.sep).join('/'),sha256:sha(await fs.readFile(file)),output:config.output,compiledCohort:config.appliedCohort,actualBrowser:false,actualInstalled:false,published:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){assert.equal(process.env.NATIVE_UPDATE_SETTLEMENT_ROOT_PLAN,'1','Root alone allocates a fresh actual plan');console.log(JSON.stringify(await nativeUpdateSettlementRootPlan(process.argv[2])));}
