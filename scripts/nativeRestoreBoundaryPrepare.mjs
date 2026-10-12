// One-character private entry correction; no game source, build or browser changes.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {nativeRestoreIntegrationRoot as ROOT,nativeRestoreIntegrationSHA as sha,nativeRestoreIntegrationCapacity} from './nativeRestoreIntegrationPrepare.mjs';
export {ROOT,sha};
export const nativeRestoreBoundaryPaths={
 proposal:'.local/nativeRestoreBoundary/proposal.json',
 entry:'scripts/nativeRestoreIntegrationFirefox.mjs',
 candidate:'.local/nativeRestoreBoundary/candidates/scripts/nativeRestoreIntegrationFirefox.mjs',
 retainedPlan:'.local/nativeRestoreIntegration/root-plans/root-native-restore-v2-20261012T031932Z-entry-final/reader-authorized-plan.json',
 actualCohort:'.local/nativeRestoreIntegration/root-preparations/root-native-restore-v2-20261012T031932Z/nativeStreamingApplication-cohort.json',
 actualFailure:'.local/nativeRestoreIntegration/root-actual-tool-receipts/root-native-restore-v2-20261012T031932Z/actual-preflight-before-boundary-fix.json'
};
const fixedPins={
 'docs/complete-game/nativeRestoreIntegrationOwnedFiles.json':'1644bf05425e6590eddefe477dddaf87fec003edeeb1cd439f834fd63308189e',
 '.local/nativeRestoreIntegration/nativeRestoreIntegration-ready-source-hashes.json':'f573ae76a05caa80d7aeb19365a26136badfb046e9bacdf40827488117bacb12',
 '.local/nativeRestoreIntegration/nativeRestoreIntegration-private-inventory.json':'67bed0aafb9a3c7756ff87528ab6c2a674741c117ae71958fdfffa5db660691e',
 [nativeRestoreBoundaryPaths.entry]:'42b11926ae55d83deb28b859373b4097ac5534e7a81d3b17c2c40dce2c2327b0',
 [nativeRestoreBoundaryPaths.retainedPlan]:'6c723e5c35420ff1963022869a110d79812a9b30ea589120e8af3eb47e327780',
 [nativeRestoreBoundaryPaths.actualCohort]:'f8b4ef585ae6c167b87190b24eeb2528b621ffd3fd91d1e8c23478cebb480369'
};
const oldPrefix="path.join(ROOT,'.local/nativeStreamingApplication/runs/')+path.sep",newPrefix="path.join(ROOT,'.local/nativeStreamingApplication/runs')+path.sep";
export async function nativeRestoreBoundaryFrozen(){
 await nativeRestoreIntegrationCapacity();for(const [file,hash] of Object.entries(fixedPins))assert.equal(sha(await fs.readFile(path.resolve(ROOT,file))),hash,file);
 const ready=JSON.parse(await fs.readFile(path.resolve(ROOT,'.local/nativeRestoreIntegration/nativeRestoreIntegration-ready-source-hashes.json')));assert.equal(Object.keys(ready.files).length,16);
 for(const [file,hash] of Object.entries({...ready.files,...ready.privateArtifactPins,...ready.externalEvidencePins}))assert.equal(sha(await fs.readFile(path.resolve(ROOT,file))),hash,file);
 const failureBytes=await fs.readFile(path.resolve(ROOT,nativeRestoreBoundaryPaths.actualFailure));
 return {...fixedPins,[nativeRestoreBoundaryPaths.actualFailure]:sha(failureBytes)};
}
export async function nativeRestoreBoundaryGuard(config){
 const preservedPins=await nativeRestoreBoundaryFrozen(),bytes=await fs.readFile(path.resolve(ROOT,nativeRestoreBoundaryPaths.proposal)),proposal=JSON.parse(bytes);
 assert.equal(config?.nativeRestoreBoundary?.proposal?.path,nativeRestoreBoundaryPaths.proposal);assert.equal(config.nativeRestoreBoundary.proposal.sha256,sha(bytes));
 assert.equal(proposal.sourceOnly,true);assert.deepEqual(proposal.preservedPins,preservedPins);assert.deepEqual(config.appliedCohort,{path:nativeRestoreBoundaryPaths.actualCohort,sha256:fixedPins[nativeRestoreBoundaryPaths.actualCohort]});
 assert.equal(config.rootSerialLaunchAuthorized,true);assert.deepEqual(config.nativeRestoreBoundary.entryOverride,proposal.entryOverride);
 const row=proposal.entryOverride;assert.equal(row.file,nativeRestoreBoundaryPaths.entry);assert.equal(row.originalSHA256,fixedPins[row.file]);assert.equal(row.candidate,nativeRestoreBoundaryPaths.candidate);
 const original=await fs.readFile(path.resolve(ROOT,row.file),'utf8'),candidate=await fs.readFile(path.resolve(ROOT,row.candidate),'utf8');
 assert.equal(original.split(oldPrefix).length,2);assert.equal(original.replace(oldPrefix,newPrefix),candidate);assert.equal(sha(Buffer.from(candidate)),row.loadedSHA256);
 return proposal;
}
export async function nativeRestoreBoundaryPrepare(){
 const preservedPins=await nativeRestoreBoundaryFrozen(),original=await fs.readFile(path.resolve(ROOT,nativeRestoreBoundaryPaths.entry),'utf8');assert.equal(original.split(oldPrefix).length,2);
 const candidate=original.replace(oldPrefix,newPrefix);assert.equal(original.length-candidate.length,1);
 await fs.mkdir(path.dirname(path.resolve(ROOT,nativeRestoreBoundaryPaths.candidate)),{recursive:true});await fs.writeFile(path.resolve(ROOT,nativeRestoreBoundaryPaths.candidate),candidate,{flag:'wx'});
 const entryOverride={file:nativeRestoreBoundaryPaths.entry,originalSHA256:fixedPins[nativeRestoreBoundaryPaths.entry],candidate:nativeRestoreBoundaryPaths.candidate,loadedSHA256:sha(Buffer.from(candidate)),label:'Only remove the trailing slash before the guarded boundary separator'};
 const proposal={schema:1,sourceOnly:true,preservedPins,entryOverride,removedCharacters:1,exactOriginalPreflightAndNormalOverrides:true,outputFreshnessUnchanged:true,compiledCohortUnchanged:true,frozen16Unchanged:true,actualWorkerBrowser:0,actualWorkerBuild:0,actualInstalled:false,actualWholeJourney:false,actualPlayerAcceptance:false,published:false};
 await fs.writeFile(path.resolve(ROOT,nativeRestoreBoundaryPaths.proposal),JSON.stringify(proposal,null,2)+'\n',{flag:'wx'});
 console.log(JSON.stringify({proposal:nativeRestoreBoundaryPaths.proposal,sha256:sha(await fs.readFile(path.resolve(ROOT,nativeRestoreBoundaryPaths.proposal))),entryOverride,sourceOnly:true,published:false}));return proposal;
}
if(process.argv[1]===fileURLToPath(import.meta.url))await nativeRestoreBoundaryPrepare();
