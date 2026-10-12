// Correct only the observer's raw-byte record access, retaining the actual Source4 and all old guards.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {nativeDownloadControlsManifest as oldManifest,nativeDownloadControlsGuard as oldGuard,nativeDownloadControlsRestoreGuard as oldRestoreGuard} from './nativeDownloadControlsPrepare.mjs';
export const ROOT=path.resolve(import.meta.dirname,'..');
export const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const NS='.local/nativePackStorageContinuation',MANIFEST=NS+'/manifest-v3.json';
const INPUTS=NS+'/source-inputs.json';
const READY={path:'.local/nativeDownloadControls/ready-source-hashes.json',sha256:'38c53e0591a98946af409a646b2167a2c0e7604a1303b1588791e372268682cf'};
const BASE_PLAN={path:'.local/nativeDownloadControls/root-plans/reader-download-controls-20261012T063010Z/reader-download-controls-authorized-plan.json',sha256:'2fa5093f42edb8491e6ac41a350fed1bad79aca68e7997bb286e3dd6064f3b9c'};
const runtimeFiles=['scripts/nativePackStorageContinuationPrepare.mjs','scripts/nativePackStorageContinuationFirefox.mjs','scripts/nativePackStorageContinuationPlan.mjs'];
export const nativeDownloadControlsPaths={namespace:NS,manifest:MANIFEST,entry:'scripts/nativeRestoreIntegrationFirefox.mjs',journey:'scripts/nativeStreamingApplicationJourney.mjs',preflight:'scripts/nativeStreamingApplicationPreflight.mjs'};
async function pin(row){assert(row&&typeof row.path==='string'&&/^[a-f0-9]{64}$/.test(row.sha256));const file=path.resolve(ROOT,row.path);assert(file.startsWith(ROOT+path.sep));const bytes=await fs.readFile(file);assert.equal(sha(bytes),row.sha256,row.path);return bytes;}
function replace(source,before,after,count=1){assert.equal(source.split(before).length,count+1,before);const candidate=source.split(before).join(after);assert.equal(candidate.split(after).join(before),source);return{candidate,edits:[{before,after,count}]};}
export function nativePackStorageContinuationRecipe(key,source){
 if(key==='journey')return replace(source,',bytes=stored?.bytes;',',bytes=stored;');
 if(key==='preflight')return replace(source,"'./nativeDownloadControlsPrepare.mjs'","'./nativePackStorageContinuationPrepare.mjs'");
 assert.equal(key,'entry');const first=replace(source,"'./nativeDownloadControlsPrepare.mjs'","'./nativePackStorageContinuationPrepare.mjs'",2);
 const second=replace(first.candidate,"||plan?.startsWith('.local/nativeDownloadControls/root-plans/')","||plan?.startsWith('.local/nativeDownloadControls/root-plans/')||plan?.startsWith('.local/nativePackStorageContinuation/root-plans/')");
 return{candidate:second.candidate,edits:[...first.edits,...second.edits]};
}
export function nativePackStorageContinuationOuterRecipe(source){
 const edits=[];for(const[before,after]of [["import{ROOT,sha,nativeDownloadControlsGuard,nativeDownloadControlsPaths}from'./nativeDownloadControlsPrepare.mjs';","import{ROOT,sha,nativeDownloadControlsGuard,nativeDownloadControlsPaths}from'./nativePackStorageContinuationPrepare.mjs';"],["import{nativeDownloadControlsArguments}from'./nativeDownloadControlsAdmission.mjs';","import{nativeDownloadControlsArguments}from'./nativePackStorageContinuationPrepare.mjs';"],['native-download-controls-actual-loaded-provenance.json','native-pack-storage-actual-loaded-provenance.json'],['separateDownloadControlDeclaration:config.nativeDownloadControls','separatePackStorageDeclaration:config.nativePackStorage,correctRawPackRecordRead:true,separateDownloadControlDeclaration:config.nativeDownloadControls']]){const next=replace(source,before,after);source=next.candidate;edits.push(...next.edits);}return{candidate:source,edits};
}
async function retainedFailure(){
 const prefix='.local/complete-game-evidence/native-download-controls-reader-20261012T063010Z/';
 const pins={
  [prefix+'actual-native-download-controls-whole-process.json']:'0a4dad0dedb0358faf1c4f7c82dd29bb726d07b989e60489d5b3377e669b6ed4',
  [prefix+'actual-native-download-controls-whole.log']:'cbcaa3d02bf98c41b812341f7aa76e70151cc052fdefa5ab151cd03564c115bf',
  '.local/nativeStreamingApplication/runs/native-settlement-lifecycle-saved-route-download-controls-reader-download-controls-20261012T063010Z/result.json':'d9ae9599d07fbd4e31d8304ab010ba5989834840dbe045072a6fedbfc4d5e4f8'
 };
 for(const[f,h]of Object.entries(pins))await pin({path:f,sha256:h});
 const process=JSON.parse(await pin({path:Object.keys(pins)[0],sha256:Object.values(pins)[0]}));assert.equal(process.actualExitCode,1);assert.equal(process.actualChildPID,33860);assert.equal(process.sourceAltered,false);
 const result=JSON.parse(await pin({path:Object.keys(pins)[2],sha256:Object.values(pins)[2]}));assert.equal(result.actualInstalled,true);assert.equal(result.actualOffline,false);assert.equal(result.packs.length,0);assert(result.failures.some(f=>f.message?.includes('Actual pack file missing')));
 return pins;
}
export async function nativePackStorageContinuationPrepare(){
 await pin(READY);const{m:old,hash:oldHash}=await oldManifest(),input=JSON.parse(await fs.readFile(path.join(ROOT,INPUTS))),failedPins=await retainedFailure();assert.deepEqual(input.retainedFailedPlan,BASE_PLAN);await pin(BASE_PLAN);await pin(input.storageAdapter);await pin(input.priorJourney);
 const rows=[];for(const[key,index]of[['entry',0],['journey',1],['preflight',2]]){const prior=old.rows[index],before=await pin({path:prior.candidate,sha256:prior.loadedSHA256}),recipe=nativePackStorageContinuationRecipe(key,before.toString()),candidate=NS+'/preparation3/driver-candidates/'+prior.file;await fs.mkdir(path.dirname(path.join(ROOT,candidate)),{recursive:true});await fs.writeFile(path.join(ROOT,candidate),recipe.candidate,{flag:'wx'});rows.push({...prior,priorCandidate:prior.candidate,priorCandidateSHA256:prior.loadedSHA256,candidate,loadedSHA256:sha(Buffer.from(recipe.candidate)),edits:recipe.edits});}
 const beforeOuter=await fs.readFile(path.join(ROOT,'scripts/nativeDownloadControlsFirefox.mjs')),outer=nativePackStorageContinuationOuterRecipe(beforeOuter.toString());assert.equal(outer.candidate,await fs.readFile(path.join(ROOT,runtimeFiles[1]),'utf8'));
 const runtimePins={};for(const file of runtimeFiles)runtimePins[file]=sha(await fs.readFile(path.join(ROOT,file)));
 const manifest={schemaVersion:1,sourceOnly:true,originalControlsReady:READY,originalControlsManifest:{path:'.local/nativeDownloadControls/manifest.json',sha256:oldHash},retainedFailedPlan:BASE_PLAN,input:{path:INPUTS,sha256:sha(await fs.readFile(path.join(ROOT,INPUTS)))},storageAdapter:input.storageAdapter,failedPins,rows,unchangedEffectiveObserve:old.unchangedEffectiveObserve,productRows:old.productRows,runtimePins,outerRecipe:{before:{path:'scripts/nativeDownloadControlsFirefox.mjs',sha256:sha(beforeOuter)},after:{path:runtimeFiles[1],sha256:runtimePins[runtimeFiles[1]]},edits:outer.edits},policy:{rawArrayBufferRecords:true,exactByteLengthRequired:true,exactSHA256Required:true,missingBytesRemainFailure:true,wrappedRecordsNotAdmitted:true,originalResultKeysUnchanged:true,actualSource4Unchanged:true,originalInnerPreflightLoads:1,originalInnerWholeLoads:3,rendererOrLearningChanges:0,actualWholeJourney:false,published:false}};
 await fs.writeFile(path.join(ROOT,MANIFEST),JSON.stringify(manifest,null,2)+'\n',{flag:'wx'});
 return{manifest:MANIFEST,sha256:sha(await fs.readFile(path.join(ROOT,MANIFEST))),driverRows:3,readinessEdits:1,productEdits:0,actualWholeJourney:false,published:false};
}
export async function nativePackStorageContinuationManifest(){
 await pin(READY);const bytes=await fs.readFile(path.join(ROOT,MANIFEST)),m=JSON.parse(bytes),{m:old,hash}=await oldManifest();assert.equal(m.schemaVersion,1);assert.equal(m.sourceOnly,true);assert.deepEqual(m.originalControlsReady,READY);assert.deepEqual(m.originalControlsManifest,{path:'.local/nativeDownloadControls/manifest.json',sha256:hash});assert.deepEqual(m.retainedFailedPlan,BASE_PLAN);await pin(m.input);await pin(m.storageAdapter);assert.deepEqual(m.failedPins,await retainedFailure());
 for(const[file,h]of Object.entries(m.runtimePins))await pin({path:file,sha256:h});assert.deepEqual(Object.keys(m.runtimePins),runtimeFiles);
 for(const[key,index]of[['entry',0],['journey',1],['preflight',2]]){const row=m.rows[index],prior=old.rows[index];assert.equal(row.file,prior.file);assert.equal(row.canonicalSHA256,prior.canonicalSHA256);assert.equal(row.priorCandidate,prior.candidate);assert.equal(row.priorCandidateSHA256,prior.loadedSHA256);assert.equal(row.candidate,NS+'/preparation3/driver-candidates/'+row.file);const before=await pin({path:row.priorCandidate,sha256:row.priorCandidateSHA256}),after=await pin({path:row.candidate,sha256:row.loadedSHA256}),recipe=nativePackStorageContinuationRecipe(key,before.toString());assert.equal(after.toString(),recipe.candidate);assert.deepEqual(row.edits,recipe.edits);}
 assert.deepEqual(m.productRows,old.productRows);assert.deepEqual(m.unchangedEffectiveObserve,old.unchangedEffectiveObserve);const recipe=nativePackStorageContinuationOuterRecipe((await pin(m.outerRecipe.before)).toString());assert.equal((await pin(m.outerRecipe.after)).toString(),recipe.candidate);assert.deepEqual(recipe.edits,m.outerRecipe.edits);return{m,hash:sha(bytes)};
}
export function nativePackStorageContinuationDeclaration(m,hash){return{manifest:{path:MANIFEST,sha256:hash},originalControlsManifest:m.originalControlsManifest,retainedFailedPlan:BASE_PLAN,storageAdapter:m.storageAdapter,effectiveEntryOverride:m.rows[0],effectiveJourneyOverride:m.rows[1],effectivePreflightOverride:m.rows[2],rawRecordReadOnly:true,rendererChanges:0,learningChanges:0,actualWholeJourney:false};}
export function nativePackStorageContinuationPlanShape(config,base,declaration){assert.deepEqual(config.nativePackStorage,declaration);const original=structuredClone(config);delete original.nativePackStorage;const compare=structuredClone(original);compare.output=base.output;assert.deepEqual(compare,base,'Keep the actual Source4, parent, origin, all old declarations and whole gates exactly');return original;}
export async function nativeDownloadControlsGuard(config){
 const{m,hash}=await nativePackStorageContinuationManifest(),base=JSON.parse(await pin(BASE_PLAN)),original=nativePackStorageContinuationPlanShape(config,base,nativePackStorageContinuationDeclaration(m,hash));const g=await oldGuard(original);return{...g,...m,innerConfig:{...g.innerConfig,nativePackStorage:config.nativePackStorage},reconstructedOriginalConfig:g.reconstructedOriginalConfig};
}
export async function nativeDownloadControlsInnerConfig(config){return(await nativeDownloadControlsGuard(config)).innerConfig;}
async function restore(inner){const base=JSON.parse(await pin(BASE_PLAN));return{...structuredClone(inner),nativeLifecycleAwait:base.nativeLifecycleAwait,nativeSavedRouteContinuation:base.nativeSavedRouteContinuation};}
export async function nativeDownloadControlsEntryDriver(inner){return(await nativeDownloadControlsGuard(await restore(inner))).rows[1];}
export async function nativeDownloadControlsPreflightDriver(inner){return(await nativeDownloadControlsGuard(await restore(inner))).rows[2];}
export async function nativeDownloadControlsRestoreGuard(inner){await nativeDownloadControlsGuard(await restore(inner));const original=structuredClone(inner);delete original.nativePackStorage;return oldRestoreGuard(original);}
export function nativeDownloadControlsArguments(args,plan){const preflightOnly=args.length===1&&args[0]==='--preflight';assert.deepEqual(args,preflightOnly?['--preflight']:[]);assert(typeof plan==='string'&&/^\.local\/nativePackStorageContinuation\/root-plans\/[A-Za-z0-9_-]+\/reader-pack-storage-authorized-plan\.json$/.test(plan));return{preflightOnly,plan};}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(await nativePackStorageContinuationPrepare()));
