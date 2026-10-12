// Sparse source preparation and guards. Root alone allocates any actual journey.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {ROOT,sha,nativeRestoreBoundaryGuard} from './nativeRestoreBoundaryPrepare.mjs';
import {nativeUpdateSettlementJourneyRecipe,nativeUpdateSettlementEntryRecipe} from './nativeUpdateSettlementRecipe.mjs';
export {ROOT,sha};
export const nativeUpdateSettlementPaths={
 namespace:'.local/nativeUpdateSettlement',protected:'.local/nativeUpdateSettlement/protected-before.json',manifest:'.local/nativeUpdateSettlement/manifest.json',
 retainedPlan:'.local/nativeRestoreIntegration/root-plans/reader-boundary-20261012T033704Z/reader-boundary-authorized-plan.json',
 priorJourney:'.local/nativeRestoreIntegration/candidates/scripts/nativeStreamingApplicationJourney.mjs',priorEntry:'.local/nativeRestoreBoundary/candidates/scripts/nativeRestoreIntegrationFirefox.mjs',
 journey:'scripts/nativeStreamingApplicationJourney.mjs',entry:'scripts/nativeRestoreIntegrationFirefox.mjs',
 journeyCandidate:'.local/nativeUpdateSettlement/candidates/scripts/nativeStreamingApplicationJourney.mjs',entryCandidate:'.local/nativeUpdateSettlement/candidates/scripts/nativeRestoreIntegrationFirefox.mjs'
};
const fixed={
 [nativeUpdateSettlementPaths.protected]:'b4fca830df361cd6e58d0706e71e7cb40b17373000953ef58f7f9ea3266f3baa',
 [nativeUpdateSettlementPaths.retainedPlan]:'625870a18c6e108ab642b687d13b452ea9ef01b2937105b8d06d2247080a21be',
 [nativeUpdateSettlementPaths.priorJourney]:'5e8ada9a95640e655d9506c87dec0edea9d0a247cbc3cf3d6c8b669ef5b9e4c7',
 [nativeUpdateSettlementPaths.priorEntry]:'f28acc9cd49553532aa02450b35a0975bec6c65e9d8d24a3474ebc595a062d98',
 [nativeUpdateSettlementPaths.journey]:'36b537cad6096169b393c4e6e528195d90d73d8f3b3d64f36d2a9dc01c4caafc',
 [nativeUpdateSettlementPaths.entry]:'42b11926ae55d83deb28b859373b4097ac5534e7a81d3b17c2c40dce2c2327b0',
 'scripts/nativeRestoreIntegrationUpdateFlow.mjs':'431925a99d2bdbe7e8d04680f3a8950d6955d8d8b7b6bad72aedaf17222f862a',
 '.local/nativeRestoreIntegration/root-preparations/root-native-restore-v2-20261012T031932Z/nativeStreamingApplication-cohort.json':'f8b4ef585ae6c167b87190b24eeb2528b621ffd3fd91d1e8c23478cebb480369'
};
export async function nativeUpdateSettlementCapacity(extra=0){const value=await fs.statfs(ROOT,{bigint:true});assert(value.bavail*value.bsize>=1610612736n+BigInt(extra),'Keep the 1.5 GiB evidence reserve');return Number(value.bavail*value.bsize);}
export async function nativeUpdateSettlementProtected(){
 await nativeUpdateSettlementCapacity();for(const [file,hash] of Object.entries(fixed))assert.equal(sha(await fs.readFile(path.resolve(ROOT,file))),hash,file);
 const retained=JSON.parse(await fs.readFile(path.resolve(ROOT,nativeUpdateSettlementPaths.protected)));assert.equal(Object.keys(retained.pins).length,117);
 for(const [file,hash] of Object.entries(retained.pins))assert.equal(sha(await fs.readFile(path.resolve(ROOT,file))),hash,file);
 return retained;
}
const runtimeFiles=['scripts/nativeUpdateSettlementObserve.mjs','scripts/nativeUpdateSettlementFlow.mjs','scripts/nativeUpdateSettlementRecipe.mjs','scripts/nativeUpdateSettlementPrepare.mjs','scripts/nativeUpdateSettlementFirefox.mjs','scripts/nativeUpdateSettlementPlan.mjs'];
export async function nativeUpdateSettlementPrepare(){
 await nativeUpdateSettlementCapacity(131072);const preserved=await nativeUpdateSettlementProtected(),rows=[];
 for(const [file,prior,candidate,recipe] of [[nativeUpdateSettlementPaths.journey,nativeUpdateSettlementPaths.priorJourney,nativeUpdateSettlementPaths.journeyCandidate,nativeUpdateSettlementJourneyRecipe],[nativeUpdateSettlementPaths.entry,nativeUpdateSettlementPaths.priorEntry,nativeUpdateSettlementPaths.entryCandidate,nativeUpdateSettlementEntryRecipe]]){
  const original=await fs.readFile(path.resolve(ROOT,prior),'utf8'),derived=recipe(original);await fs.mkdir(path.dirname(path.resolve(ROOT,candidate)),{recursive:true});await fs.writeFile(path.resolve(ROOT,candidate),derived.candidate,{flag:'wx'});
  rows.push({file,canonicalSHA256:fixed[file],priorCandidate:prior,priorCandidateSHA256:fixed[prior],candidate,loadedSHA256:sha(Buffer.from(derived.candidate)),edits:derived.edits});
 }
 const runtimePins={};for(const file of runtimeFiles)runtimePins[file]=sha(await fs.readFile(path.resolve(ROOT,file)));
 const manifest={schema:1,sourceOnly:true,preservedInventory:{path:nativeUpdateSettlementPaths.protected,sha256:fixed[nativeUpdateSettlementPaths.protected],files:117},retainedPlan:{path:nativeUpdateSettlementPaths.retainedPlan,sha256:fixed[nativeUpdateSettlementPaths.retainedPlan]},unchangedPublicResolveOffer:{path:'scripts/nativeRestoreIntegrationUpdateFlow.mjs',sha256:fixed['scripts/nativeRestoreIntegrationUpdateFlow.mjs']},rows,runtimePins,compiledCohort:{path:'.local/nativeRestoreIntegration/root-preparations/root-native-restore-v2-20261012T031932Z/nativeStreamingApplication-cohort.json',sha256:'f8b4ef585ae6c167b87190b24eeb2528b621ffd3fd91d1e8c23478cebb480369'},policy:{observeActualRegisterPromise:true,originalRegisterReceiverArgumentsPromise:true,registrationCalledByHelper:false,actualInstallationCompletionRequired:true,actualDocumentRenderTurnRequired:true,sameDocumentDismissedWaitingMemory:true,timeOriginReadOnly:true,maximumSettlementAttempts:3,registrationWaitMilliseconds:60000,renderWaitMilliseconds:5000,offeredPromptWaitMilliseconds:15000,unchangedPublicChoiceAndCompletedDownload:true,unchangedFileResultKeys:true,innerOverridesSeparatelyDeclared:true,pageerrorsPreserved:true,learningEvidenceGranted:false},actualBrowser:0,actualBuild:0,actualRootPlan:false,actualInstalled:false,actualWholeJourney:false,actualPlayerAcceptance:false,published:false};
 await fs.writeFile(path.resolve(ROOT,nativeUpdateSettlementPaths.manifest),JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});await nativeUpdateSettlementProtected();
 return {manifest:nativeUpdateSettlementPaths.manifest,sha256:sha(await fs.readFile(path.resolve(ROOT,nativeUpdateSettlementPaths.manifest))),rows:rows.map(({edits,...row})=>({...row,exactEdits:edits.length})),preservedFiles:Object.keys(preserved.pins).length,actualBrowser:0,actualBuild:0,published:false};
}
export async function nativeUpdateSettlementGuard(config){
 await nativeUpdateSettlementProtected();const declaration=config?.nativeUpdateSettlement;assert.equal(declaration?.manifest?.path,nativeUpdateSettlementPaths.manifest,'A separately declared settlement manifest is required');
 const bytes=await fs.readFile(path.resolve(ROOT,nativeUpdateSettlementPaths.manifest));assert.equal(sha(bytes),declaration.manifest.sha256);const manifest=JSON.parse(bytes);assert.equal(manifest.sourceOnly,true);assert.deepEqual(manifest.rows.map(row=>row.file),[nativeUpdateSettlementPaths.journey,nativeUpdateSettlementPaths.entry]);assert.deepEqual(manifest.compiledCohort,config.appliedCohort);
 assert.deepEqual(manifest.retainedPlan,{path:nativeUpdateSettlementPaths.retainedPlan,sha256:fixed[nativeUpdateSettlementPaths.retainedPlan]});assert.deepEqual(manifest.preservedInventory,{path:nativeUpdateSettlementPaths.protected,sha256:fixed[nativeUpdateSettlementPaths.protected],files:117});
 for(const row of manifest.rows){assert.equal(row.canonicalSHA256,fixed[row.file]);assert.equal(row.priorCandidateSHA256,fixed[row.priorCandidate]);const recipe=row.file===nativeUpdateSettlementPaths.journey?nativeUpdateSettlementJourneyRecipe:row.file===nativeUpdateSettlementPaths.entry?nativeUpdateSettlementEntryRecipe:null;assert(recipe);assert.equal(row.candidate,row.file===nativeUpdateSettlementPaths.journey?nativeUpdateSettlementPaths.journeyCandidate:nativeUpdateSettlementPaths.entryCandidate);const original=await fs.readFile(path.resolve(ROOT,row.priorCandidate),'utf8'),derived=recipe(original),candidate=await fs.readFile(path.resolve(ROOT,row.candidate),'utf8');assert.equal(candidate,derived.candidate);assert.deepEqual(row.edits,derived.edits);assert.equal(sha(Buffer.from(candidate)),row.loadedSHA256);}
 assert.deepEqual(Object.keys(manifest.runtimePins),runtimeFiles);for(const [file,hash] of Object.entries(manifest.runtimePins))assert.equal(sha(await fs.readFile(path.resolve(ROOT,file))),hash,file);
 const original=JSON.parse(await fs.readFile(path.resolve(ROOT,nativeUpdateSettlementPaths.retainedPlan))),comparison=structuredClone(config);delete comparison.nativeUpdateSettlement;comparison.output=original.output;comparison.helperPins=comparison.helperPins.slice(0,original.helperPins.length);assert.deepEqual(comparison,original,'Retain every prior route, parent, source, pack, trial and inner declaration');
 const expectedHelpers=[...runtimeFiles,nativeUpdateSettlementPaths.manifest,nativeUpdateSettlementPaths.journeyCandidate,nativeUpdateSettlementPaths.entryCandidate,nativeUpdateSettlementPaths.protected];const appended=config.helperPins.slice(original.helperPins.length);assert.deepEqual(appended.map(row=>row.path),expectedHelpers);for(const row of appended)assert.equal(sha(await fs.readFile(path.resolve(ROOT,row.path))),row.sha256,row.path);
 const output=path.resolve(ROOT,config.output),prefix=path.join(ROOT,'.local/nativeStreamingApplication/runs')+path.sep;assert(output.startsWith(prefix)&&/^native-settlement-[A-Za-z0-9_-]+$/.test(path.relative(prefix,output)),'Fresh native settlement child output required');await assert.rejects(fs.access(output));
 await nativeRestoreBoundaryGuard(config);return manifest;
}
export async function nativeUpdateSettlementEntryDriver(config){const manifest=await nativeUpdateSettlementGuard(config),row=manifest.rows.find(row=>row.file===nativeUpdateSettlementPaths.journey);return{file:row.file,canonicalSHA256:row.canonicalSHA256,priorCandidate:row.priorCandidate,priorCandidateSHA256:row.priorCandidateSHA256,candidate:row.candidate,loadedSHA256:row.loadedSHA256};}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(await nativeUpdateSettlementPrepare()));
