// Immutable sparse source packet. Root game/build logs and freeze terminals stay outside its inventory.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {ROOT,NS,bytes,sha,regular,space,CONNECTION,INPUTS,WORLD_SHA,pinned,frozenInputs,protectedSource,declaration,assertConnectionShape,validateActualProcessBoundary} from './coastalTravelV13Connection-core.mjs';

const prefix='coastalTravelV13Connection';
const readyFile=NS+'/ready-source-hashes.json';
const ownedFile='docs/complete-game/'+prefix+'OwnedFiles.json';
const inventoryFile='docs/complete-game/'+prefix+'Inventory.json';
const resourcesFile='docs/complete-game/'+prefix+'Resources.json';
const json=async f=>JSON.parse(await bytes(f));
const write=(f,v)=>fs.writeFile(path.join(ROOT,f),JSON.stringify(v,null,2)+'\n',{flag:'wx'});
async function pinsExact(pins){for(const[file,sha256]of Object.entries(pins))await pinned({file,sha256});}
async function ownedPaths(){return (await fs.readdir(path.join(ROOT,'scripts'))).filter(f=>f.startsWith(prefix)).map(f=>'scripts/'+f).concat((await fs.readdir(path.join(ROOT,'docs/complete-game'))).filter(f=>f.startsWith(prefix)).map(f=>'docs/complete-game/'+f)).sort();}
async function privateTree(dir){const out=[];for(const e of await fs.readdir(path.join(ROOT,dir),{withFileTypes:true})){assert(!e.isSymbolicLink());const f=dir+'/'+e.name;if(f===readyFile||f===NS+'/post-freeze-tools')continue;if(e.isDirectory())out.push(...await privateTree(f));else{assert(e.isFile());await regular(f);out.push(f);}}return out.sort();}
async function sourceProof(resources){
  const s=resources.source,{child,launch,tool}=await validateActualProcessBoundary(s),proof=await json(s.observations);
  assert.equal(child.script,s.script);assert.equal(child.scriptSHA256,s.scriptSHA256);assert.equal(child.actualChildPID,s.actualChildPID);
  assert.equal(launch.chunk_id,s.launchTool);assert.equal(launch.session_id,s.session);assert.equal(tool.chunk_id,s.actualTool);
  for(const[k,v]of Object.entries(await json(s.childReceipt+'.started.json')))assert.deepEqual(child[k],v);
  for(const[k,v]of Object.entries({sourceOnly:true,sourceFixtureOnly:true,passed:15,failed:0,skipped:0,actualNewParents:0,actualCohort:false,actualConfig:false,actualPlan:false,actualApplication:false,actualCompile:false,actualBrowser:0,sharedWrites:0,mediaCopies:0,activeRoot13EvidenceRead:false,published:false}))assert.equal(proof[k],v);
  assert(proof.checks.every(c=>c.passed));return child;
}
async function retainedEvidence(resources){
  for(const r of resources.retainedFailures){const c=await json(r.childReceipt),t=await json(r.toolReceipt);assert.equal(c.actualExitCode,1);assert.equal(t.exit_code,1);assert.equal(t.chunk_id,r.actualTool);assert.equal(c.sourceAltered,false);assert.equal(c.actualSignal,null);assert.equal(c.rawLogSHA256,sha(await bytes(c.rawLog)));assert.equal(c.scriptSHA256,c.scriptSHA256After);assert.equal(c.scriptSHA256,sha(await bytes(r.retainedActualSource||c.script)));}
  for(const r of resources.priorClosedSourceChecks){const c=await json(r.childReceipt),t=await json(r.toolReceipt),p=await json(r.observations);assert.equal(c.actualExitCode,0);assert.equal(t.exit_code,0);assert.equal(t.chunk_id,r.actualTool);assert.equal(c.sourceAltered,false);assert.equal(c.scriptSHA256,sha(await bytes(r.retainedActualSource)));assert.equal(c.scriptSHA256,c.scriptSHA256After);assert.equal(c.rawLogSHA256,sha(await bytes(c.rawLog)));assert.equal(p.passed,r.passed);assert.equal(p.failed,0);assert.equal(p.skipped,0);}
}

await space(1048576);
const resources=await json(resourcesFile),d=await declaration();
assertConnectionShape(d);assert.equal(d.rendererInputDigest,'909e872c4520a7e5fc47ea7744b2fca7e9ae0557d4220ea38bca724dd1261afe');
assert.equal(Object.keys(d.rendererInputPins).length,659);assert.equal(d.rendererReferenceInputCount,660);
await protectedSource();const priorPins=await frozenInputs();await sourceProof(resources);await retainedEvidence(resources);
assert([undefined,'1'].includes(process.env.GOGO_TRAVEL_V13_FREEZE_CHECK));
if(process.argv.includes('--check')||process.env.GOGO_TRAVEL_V13_FREEZE_CHECK==='1'){
  assert.deepEqual(process.argv.slice(2),process.env.GOGO_TRAVEL_V13_FREEZE_CHECK==='1'?[]:['--check']);
  const r=await json(readyFile);for(const[k,v]of Object.entries({sourceOnly:true,sourcePreparationReady:true,actualNewParents:0,actualCohort:false,actualConfig:false,actualPlan:false,actualApplication:false,actualCompile:false,actualAfterSourcePositive:false,actualWholeTravel:false,actualBrowser:0,actualSharedWrites:0,published:false}))assert.equal(r[k],v);
  await pinsExact(r.files);await pinsExact(r.privateArtifactPins);await pinsExact(r.protectedPins);
  assert.deepEqual(await ownedPaths(),Object.keys(r.files).sort());assert.equal(r.allowlistSHA256,sha(await bytes(ownedFile)));assert.equal(r.inventorySHA256,sha(await bytes(inventoryFile)));
  assert.deepEqual(await privateTree(NS),Object.keys(r.privateArtifactPins).sort());assert.deepEqual(r.sourceConnection,CONNECTION);assert.equal(r.worldAfterSHA256,WORLD_SHA);assert.equal(r.sourceContracts.actualTool,'7beca0');
  console.log(JSON.stringify({sourceOnly:true,sourcePreparationReady:true,ready:readyFile,readySHA256:sha(await bytes(readyFile)),ownedFiles:Object.keys(r.files).length,privateFiles:Object.keys(r.privateArtifactPins).length,sourceContracts:15,actualNewParents:0,actualApplication:false,actualCompile:false,actualWholeTravel:false,published:false}));
}else{
  assert.deepEqual(process.argv.slice(2),[]);for(const f of[readyFile,ownedFile,inventoryFile])await assert.rejects(fs.access(path.join(ROOT,f)));
  const owned=[...await ownedPaths(),ownedFile,inventoryFile].sort();assert.equal(new Set(owned).size,owned.length);assert(owned.length<=resources.limits.maximumOwnedFiles);
  for(const f of owned)assert(/^(scripts|docs\/complete-game)\/coastalTravelV13Connection[^/]*$/.test(f));
  const historicalSources=[NS+'/retained-prepare-v1.mjs',NS+'/retained-tests-v1.mjs',NS+'/retained-tests-source02.mjs',NS+'/retained-core-source02.mjs',NS+'/pending-core-input.mjs'];
  const parsers=[];for(const f of[...owned.filter(f=>f.endsWith('.mjs')),...historicalSources]){const r=spawnSync(process.execPath,['--check',path.join(ROOT,f)],{encoding:'utf8',maxBuffer:resources.limits.maximumParserOutputBytes});assert.equal(r.status,0,r.stderr);assert.equal(r.signal,null);parsers.push({file:f,sha256:sha(await bytes(f)),actualChildPID:r.pid,actualExitCode:r.status});}
  await write(NS+'/freeze-source-proof.json',{sourceOnly:true,actualFreezeChildPID:process.pid,actualSourceChildPID:resources.source.actualChildPID,actualSourceTool:'7beca0',sourceContracts:15,parserChecks:parsers,sourceRows:15,exactOtherApplicationRows:14,mediaRows:157,physicalRendererInputs:659,virtualReferenceNeverPhysical:true,actualCurrentBeforeSourceProof:resources.source.observations,actualAfterSourcePositive:false,retainedFailedTools:resources.retainedFailures.map(r=>r.actualTool),historicalGuardsRefreshed:0,oldFreezeInputsUnchanged:true,sourceFixturesNeverPlayedParents:true,actualNewParents:0,actualApplication:false,actualCompile:false,actualBrowser:0,actualWholeTravel:false,sharedWrites:0,published:false});
  const privateFiles={};for(const f of await privateTree(NS)){const size=(await fs.stat(path.join(ROOT,f))).size;assert(size<=resources.limits.maximumPrivateFileBytes,f);privateFiles[f]={sha256:sha(await bytes(f)),bytes:size};}
  const logicalBytes=Object.values(privateFiles).reduce((n,r)=>n+r.bytes,0);assert(Object.keys(privateFiles).length<=resources.limits.maximumPrivateFiles);assert(logicalBytes<=resources.limits.maximumPrivateLogicalBytes);
  const privateArtifactPins=Object.fromEntries(Object.entries(privateFiles).map(([f,r])=>[f,r.sha256]));
  await write(inventoryFile,{sourceOnly:true,privateFiles,privateCount:Object.keys(privateFiles).length,logicalBytes,sourceAndMediaCopies:0,existingCandidateAssetsReferencedOnly:true,activeRootGameOrBuildEvidencePinned:false,root9Included:false,postFreezeToolsAreAppendOnlyUnpinnedActualReceipts:true,published:false});
  const hashes={};for(const f of owned.filter(f=>f!==ownedFile))hashes[f]=sha(await bytes(await regular(f)));
  await write(ownedFile,{sourceOnly:true,scope:'Sparse futureTravel243 connection over unchanged Travel18, V13 admission19 and Composition8',files:owned,hashes,exclusivePrivateNamespace:NS,allExistingPackagesImmutable:true,sharedSourceWrites:false,actualApplication:false,actualCompile:false,published:false});
  const files={...hashes,[ownedFile]:sha(await bytes(ownedFile))},protectedPins={...priorPins,...(await protectedSource()).pins};await pinsExact(protectedPins);
  await write(readyFile,{schemaVersion:1,sourceOnly:true,sourcePreparationReady:true,files,allowlistSHA256:files[ownedFile],inventorySHA256:files[inventoryFile],privateArtifactPins,protectedPins,previousFrozenReceipts:Object.fromEntries(INPUTS.map(p=>[p.file,p.sha256])),sourceConnection:CONNECTION,sourceContracts:{actualTool:'7beca0',actualChildPID:resources.source.actualChildPID,child:resources.source.child,launch:resources.source.launch,tool:resources.source.tool,passed:15,failed:0,skipped:0},parserChecks:parsers.length,retainedActualFailures:resources.retainedFailures.map(r=>({tool:r.actualTool,actualExitCode:1})),priorActualSourceChecks:resources.priorClosedSourceChecks.map(r=>({tool:r.actualTool,passed:r.passed,actualExitCode:0})),requiredRoleVersions:d.requiredRoleVersions,sourceRows:15,unchangedApplicationRows:14,mediaRows:157,worldAfterSHA256:WORLD_SHA,physicalRendererInputs:659,rendererReferenceInputs:660,rendererInputDigest:d.rendererInputDigest,virtualSourceReferenceNeverPhysicalOrProductionCompilerProof:true,originalCanonicalWordsCastAtlasPrefixStoryLessonsTrialsLearningAndFSRSRetained:true,historicalGuardsRefreshed:0,exactOriginalReader8AndPublic6Required:true,failedAndPartialWholesRemainIneligible:true,pendingNormal14NotAdmitted:true,actualCurrentBeforeSourceBytesPassed:true,actualAfterRequiresSeparateRealParentApplicationCompilerRecords:true,unknownPrivateCompilerKeysImplicitlyAccepted:false,sourceFixturesNeverPlayedParents:true,activeRootGameOrBuildEvidencePinned:false,root9Included:false,minimumFreeBytes:1610612736,actualNewParents:0,actualCohort:false,actualConfig:false,actualPlan:false,actualApplication:false,actualCompile:false,actualAfterSourcePositive:false,actualWholeTravel:false,actualBrowser:0,actualSharedWrites:0,actualPlayerAcceptance:false,qualifiedNativeHumanOwnerAcceptance:'pending',releaseReady:false,published:false});
  console.log(JSON.stringify({sourceOnly:true,sourcePreparationReady:true,ready:readyFile,readySHA256:sha(await bytes(readyFile)),ownedFiles:Object.keys(files).length,privateFiles:Object.keys(privateFiles).length,logicalBytes,protectedPins:Object.keys(protectedPins).length,parserChecks:parsers.length,sourceContracts:15,sourceRows:15,mediaRows:157,actualNewParents:0,actualApplication:false,actualCompile:false,actualWholeTravel:false,published:false}));
}
