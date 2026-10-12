// New combined host evidence is checked first; unchanged old guards receive only retained Source4.
import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';
import {ROOT,NS,sha,pin,read,capacity,rejectFixtures,SCENE,WORLD,SOURCE4_CONTROLS_PLAN} from './nativePlayableOverlayCompositionCoreV2.mjs';
import {nativePlayableOverlayCompositionManifest,MANIFEST} from './nativePlayableOverlayCompositionPrepareV2.mjs';
import {nativePlayableOverlayCompositionPreflight} from './nativePlayableOverlayCompositionPreflightV2.mjs';
import {nativePackStorageContinuationManifest,nativePackStorageContinuationDeclaration,nativeDownloadControlsGuard as retainedPackGuard,nativeDownloadControlsRestoreGuard as retainedPackRestoreGuard} from './nativePackStorageContinuationPrepare.mjs';
import {nativeDownloadControlsOutput} from './nativeDownloadControlsAdmission.mjs';
export {ROOT,sha};
export const nativeDownloadControlsPaths={namespace:NS,manifest:MANIFEST,entry:'scripts/nativeRestoreIntegrationFirefox.mjs',journey:'scripts/nativeStreamingApplicationJourney.mjs',preflight:'scripts/nativeStreamingApplicationPreflight.mjs'};
export function nativePlayableOverlayDeclaration(m,hash,{cohort,preparedSource,rootClosedTool}){
 return{id:'nativeControls237',version:2,initialReadProposal:m.definition.initialReadProposal,retainedThreeDependencyManifest:m.definition.retainedThreeDependencyManifest,manifest:{path:MANIFEST,sha256:hash},reviewManifest:m.definition.reviewManifest,menuProposal:m.definition.menuProposal,packManifest:m.definition.packManifest,basePreparedSource:m.definition.basePreparedSource,baseCompiledCohort:m.definition.baseCompiledCohort,preparedSource,appliedCohort:cohort,rootClosedTool,retainedSource4Plan:SOURCE4_CONTROLS_PLAN,rendererSourceCohortSHA256:m.definition.rendererSourceCohortSHA256,sourceRows:m.definition.applicationRows,oldGuardsRefreshed:false,originalPackObserverByReference:true};
}
export function nativePlayableOverlayConfigShape(config,retained,declaration,packDeclaration){
 rejectFixtures(config);rejectFixtures(declaration);assert.deepEqual(config.nativePlayableOverlayComposition,declaration);assert.deepEqual(config.nativePackStorage,packDeclaration);assert.deepEqual(config.appliedCohort,declaration.appliedCohort);
 nativeDownloadControlsOutput(config.output);const url=new URL(config.baseURL);assert.equal(url.protocol,'http:');assert.equal(url.hostname,'127.0.0.1');assert(url.port&&url.pathname==='/'&&!url.search&&!url.hash&&!url.username&&!url.password);assert.equal(config.rootParallelProfileIsolation.nativeOrigin,config.baseURL);
 const original=structuredClone(config);delete original.nativePlayableOverlayComposition;original.appliedCohort=retained.appliedCohort;original.baseURL=retained.baseURL;original.rootParallelProfileIsolation.nativeOrigin=retained.rootParallelProfileIsolation.nativeOrigin;
 const compare=structuredClone(original);delete compare.nativePackStorage;compare.output=retained.output;assert.deepEqual(compare,retained,'Retain every original parent, decoder, voice, helper, route, learning and native declaration separately');
 return original;
}
export async function nativeDownloadControlsGuard(config){
 await capacity();const {m,hash}=await nativePlayableOverlayCompositionManifest(),{m:pack,hash:packHash}=await nativePackStorageContinuationManifest(),retained=JSON.parse(await pin(SOURCE4_CONTROLS_PLAN)),d=config.nativePlayableOverlayComposition;
 assert(d,'A separately compiled combined host declaration is required');for(const record of [d.preparedSource,d.appliedCohort,d.rootClosedTool]){rejectFixtures(record);assert(record?.path&&/^[a-f0-9]{64}$/.test(record.sha256));}
 const expected=nativePlayableOverlayDeclaration(m,hash,{cohort:d.appliedCohort,preparedSource:d.preparedSource,rootClosedTool:d.rootClosedTool}),original=nativePlayableOverlayConfigShape(config,retained,expected,nativePackStorageContinuationDeclaration(pack,packHash));
 await assert.rejects(fs.access(path.resolve(ROOT,config.output)));await nativePlayableOverlayCompositionPreflight({id:d.id,cohort:d.appliedCohort,preparedSource:d.preparedSource,rootClosedTool:d.rootClosedTool});
 const old=await retainedPackGuard(original),inner={...old.innerConfig,baseURL:config.baseURL,appliedCohort:config.appliedCohort,rootParallelProfileIsolation:{...old.innerConfig.rootParallelProfileIsolation,nativeOrigin:config.baseURL},nativePlayableOverlayComposition:d};
 return{...old,...m,productRows:m.definition.applicationRows,historicalControlsProductRows:old.productRows,innerConfig:inner,reconstructedOriginalConfig:old.reconstructedOriginalConfig,separateCombinedHostDeclaration:d,retainedPackConfig:original};
}
export async function nativeDownloadControlsInnerConfig(config){return(await nativeDownloadControlsGuard(config)).innerConfig;}
async function outer(inner){const retained=JSON.parse(await pin(SOURCE4_CONTROLS_PLAN));return{...structuredClone(inner),nativeLifecycleAwait:retained.nativeLifecycleAwait,nativeSavedRouteContinuation:retained.nativeSavedRouteContinuation};}
export async function nativeDownloadControlsEntryDriver(inner){return(await nativeDownloadControlsGuard(await outer(inner))).rows[1];}
export async function nativeDownloadControlsPreflightDriver(inner){return(await nativeDownloadControlsGuard(await outer(inner))).rows[2];}
export async function nativeDownloadControlsRestoreGuard(inner){
 const g=await nativeDownloadControlsGuard(await outer(inner)),oldInner=structuredClone(g.retainedPackConfig);delete oldInner.nativeLifecycleAwait;delete oldInner.nativeSavedRouteContinuation;
 const old=await retainedPackRestoreGuard(oldInner),changes=new Map(g.definition.applicationRows.filter(r=>[SCENE,WORLD].includes(r.file)).map(r=>[r.file,r]));
 for(const[file,row]of changes){const matches=old.sourceRows.filter(r=>r.file===file);assert.equal(matches.length,1);assert.equal(matches[0].afterSHA256,row.beforeSHA256);}
 return{...old,sourceRows:old.sourceRows.map(row=>changes.has(row.file)?{...row,afterSHA256:changes.get(row.file).afterSHA256,separatePlayableOverlayComposition:{retainedRow:row,sourceRow:changes.get(row.file)}}:row),separatePlayableOverlayComposition:inner.nativePlayableOverlayComposition,oldGuardsRefreshed:false};
}
export function nativeDownloadControlsArguments(args,plan){const preflightOnly=args.length===1&&args[0]==='--preflight';assert.deepEqual(args,preflightOnly?['--preflight']:[]);assert(typeof plan==='string'&&/^\.local\/nativePlayableOverlayComposition\/v2\/root-plans\/[A-Za-z0-9_-]+\/reader-playable-overlay-v2-authorized-plan\.json$/.test(plan));return{preflightOnly,plan};}
export function nativePlayableOverlayWholeTerminal({child,tool,launch,session,result,provenance}){
 for(const record of [child,tool,launch,result,provenance])rejectFixtures(record);assert.equal(child.actualExitCode,0);assert.equal(child.actualSignal,null);assert.equal(child.launchError,null);assert.equal(child.sourceAltered,false);assert.equal(child.script,'scripts/nativePlayableOverlayCompositionFirefoxV2.mjs');assert.equal(child.scriptSHA256After,child.scriptSHA256);assert.equal(tool.exit_code,0);assert.equal(tool.session_id,undefined);assert.equal(launch.session_id,session);assert(Number.isInteger(session)&&session>0);assert(Number.isInteger(child.actualChildPID)&&child.actualChildPID>0);assert.equal(provenance.actualEntryReturned,true);assert.equal(provenance.driverResultUnmodified,true);assert.equal(provenance.readOnlyPreflight,false);assert.equal(provenance.oldGuardsReconstructedSeparately,true);assert(provenance.separatePlayableOverlayDeclaration);assert.equal(result.actualInstalled,true);assert.equal(result.actualOffline,true);assert.equal(result.actualRuntime,true);assert.deepEqual(result.failures,[]);return{shapeOnly:true,actualPlayerAcceptance:false,qualifiedHumanOwnerAcceptance:'pending'};
}
