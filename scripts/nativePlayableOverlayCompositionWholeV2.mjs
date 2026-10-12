// Future whole evidence needs both the real original journey and the exact new compiled host.
import path from 'node:path';import assert from 'node:assert/strict';
import {ROOT,sha,pin,read,rejectFixtures,regular,SOURCE4_CONTROLS_PLAN} from './nativePlayableOverlayCompositionCoreV2.mjs';
import {nativePlayableOverlayCompositionManifest} from './nativePlayableOverlayCompositionPrepareV2.mjs';
import {nativePlayableOverlayDeclaration,nativePlayableOverlayConfigShape,nativePlayableOverlayWholeTerminal} from './nativePlayableOverlayCompositionAdmissionV2.mjs';
import {nativePlayableOverlayCompositionPreflight} from './nativePlayableOverlayCompositionPreflightV2.mjs';
import {nativePackStorageContinuationManifest,nativePackStorageContinuationDeclaration} from './nativePackStorageContinuationPrepare.mjs';
export function nativePlayableOverlayClosedPreflight(tool,plan,declaration,rows){
 rejectFixtures(tool);assert.equal(tool.exit_code,0);assert.equal(tool.session_id,undefined);assert(typeof tool.chunk_id==='string'&&tool.chunk_id.length>0);
 const lines=tool.output.trim().split('\n'),provenance=JSON.parse(lines.at(-1));rejectFixtures(provenance);
 assert.equal(provenance.rootPlan,plan.path);assert.equal(provenance.rootPlanSHA256,plan.sha256);assert.deepEqual(provenance.separatePlayableOverlayDeclaration,declaration);assert.equal(provenance.actualEntryReturned,true);assert.equal(provenance.readOnlyPreflight,true);assert.equal(provenance.driverResultUnmodified,true);assert.equal(provenance.oldGuardsReconstructedSeparately,true);assert.equal(provenance.newProductAndCompiledCohortGuardedSeparately,true);
 assert.deepEqual(provenance.loadedEffectiveOuterOverrides,[rows[0]]);assert.equal(provenance.originalInnerPreflightLoads,1);assert.equal(provenance.originalInnerWholeLoads,3);return{shapeOnly:true,actualWholeAdmission:false};
}
export async function nativePlayableOverlayCompositionWhole({plan,childReceipt,toolReceipt,launchReceipt,session,preflightToolReceipt}){
 const {m}=await nativePlayableOverlayCompositionManifest(),config=JSON.parse(await pin(plan));rejectFixtures(config);
 const {m:pack,hash:packHash}=await nativePackStorageContinuationManifest(),declaration=config.nativePlayableOverlayComposition;
 assert(declaration);const expected=nativePlayableOverlayDeclaration(m,sha(await read('.local/nativePlayableOverlayComposition/v2/manifest.json')),{cohort:declaration.appliedCohort,preparedSource:declaration.preparedSource,rootClosedTool:declaration.rootClosedTool});
 nativePlayableOverlayConfigShape(config,JSON.parse(await pin(SOURCE4_CONTROLS_PLAN)),expected,nativePackStorageContinuationDeclaration(pack,packHash));
 assert(preflightToolReceipt?.path&&preflightToolReceipt.sha256,'Retain the actual closed preflight tool before the whole');nativePlayableOverlayClosedPreflight(JSON.parse(await pin(preflightToolReceipt)),plan,expected,m.rows);
 await nativePlayableOverlayCompositionPreflight({id:declaration.id,cohort:declaration.appliedCohort,preparedSource:declaration.preparedSource,rootClosedTool:declaration.rootClosedTool});
 const child=JSON.parse(await pin(childReceipt)),tool=JSON.parse(await pin(toolReceipt)),launch=JSON.parse(await pin(launchReceipt));
 for(const record of [child,tool,launch])rejectFixtures(record);
 assert.equal(child.cwd,ROOT);assert.equal(child.script,'scripts/nativePlayableOverlayCompositionFirefoxV2.mjs');assert.equal(child.scriptSHA256,m.runtimePins[child.script]);assert.equal(child.scriptSHA256After,child.scriptSHA256);assert.equal(child.sourceAltered,false);assert.equal(child.actualExitCode,0);assert.equal(child.actualSignal,null);assert.equal(child.launchError,null);
 assert.equal(tool.exit_code,0);assert.equal(tool.session_id,undefined);assert.equal(launch.session_id,session);assert(Number.isInteger(session)&&session>0);
 const ended=JSON.parse(tool.output.trim());assert.equal(ended.actualExitCode,0);assert.equal(ended.actualSignal,null);assert.equal(ended.sourceAltered,false);assert.equal(ended.published,false);assert.equal(ended.receipt,path.resolve(ROOT,childReceipt.path));
 await regular(child.rawLog);assert.equal(sha(await read(child.rawLog)),child.rawLogSHA256);assert(Date.parse(child.finishedAtUTC)>=Date.parse(child.startedAtUTC));
 const result=JSON.parse(await read(config.output+'/result.json')),provenance=JSON.parse(await read(config.output+'/native-playable-overlay-v2-actual-loaded-provenance.json'));
 nativePlayableOverlayWholeTerminal({child,tool,launch,session,result,provenance});assert.deepEqual(provenance.separatePlayableOverlayDeclaration,config.nativePlayableOverlayComposition);assert.deepEqual(result.compiledCohort,config.appliedCohort);assert.deepEqual(result.helperPins,config.helperPins);assert.equal(provenance.rootPlan,plan.path);assert.equal(provenance.rootPlanSHA256,plan.sha256);
 assert.deepEqual(provenance.loadedEffectiveOuterOverrides,[m.rows[0],m.unchangedEffectiveObserve]);assert.equal((await read(config.output+'/exit-code.txt')).toString(),'0\n');
 return{actualClosedWhole:true,sourceOnlyAcceptance:false,actualPlayerAcceptance:false,qualifiedNativeHumanOwnerAcceptance:'pending',published:false};
}
