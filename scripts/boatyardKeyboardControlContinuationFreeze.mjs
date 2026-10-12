// Freeze source preparation only. This script's own active tools/logs stay outside the frozen inventory.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {ROOT,NS,MANIFEST,DEPS,read,sha,pin,capacity,dependencyPins,writeNew} from './boatyardKeyboardControlContinuationCore.mjs';
import {keyboard15Admission} from './boatyardKeyboardControlContinuationPrepare.mjs';
import {KEYBOARD_GUIDED_LITERALS} from './boatyardKeyboardControlContinuationResult.mjs';
import {coastalBoatyardRuntimePreflight} from './coastalBoatyardBrowserEvidence.mjs';

const prefix='boatyardKeyboardControlContinuation',doc='docs/complete-game/'+prefix;
const readyFile=NS+'/ready-source-hashes.json',allowlistFile=doc+'OwnedFiles.json',inventoryFile=doc+'Inventory.json';
const json=async f=>JSON.parse(await read(f));
const scope={sourceOnly:true,sourcePreparationReady:true,normalOnlyVersion:15,actualNewPlayedParents:0,actualNativeKeyboardInput:false,actualGame:false,actualBrowser:0,actualPlan:false,actualCohort:false,actualBuild:false,actualWhole:false,actualPlayerAcceptance:false,qualifiedNativeHumanOwnerAcceptance:'pending',releaseReady:false,root9Included:false,activeRootGameOrBuildOutputsPinned:false,sharedWrites:0,published:false};
async function exact(pins){for(const[file,sha256]of Object.entries(pins))await pin({file,sha256});}
async function owned(){return(await fs.readdir(path.join(ROOT,'scripts'))).filter(f=>f.startsWith(prefix)).map(f=>'scripts/'+f).concat((await fs.readdir(path.join(ROOT,'docs/complete-game'))).filter(f=>f.startsWith(prefix)).map(f=>'docs/complete-game/'+f)).sort();}
async function tree(dir){const files=[];for(const e of await fs.readdir(path.join(ROOT,dir),{withFileTypes:true})){assert(!e.isSymbolicLink());const file=dir+'/'+e.name;if(file===readyFile||file===NS+'/post-freeze-tools')continue;if(e.isDirectory())files.push(...await tree(file));else{assert(e.isFile());assert.equal((await fs.stat(path.join(ROOT,file))).nlink,1);files.push(file);}}return files.sort();}
async function stage(s){
  const child=await json(s.childReceipt),start=await json(s.childReceipt+'.started.json'),launch=await json(s.launch),tool=await json(s.tool);
  assert.equal(child.cwd,ROOT);assert.equal(child.script,s.script);assert.equal(child.scriptSHA256,s.scriptSHA256);assert.equal(child.scriptSHA256After,s.scriptSHA256);assert.equal(sha(await read(s.script)),s.scriptSHA256);
  assert.equal(child.actualChildPID,s.actualChildPID);assert(Number.isInteger(child.actualChildPID)&&child.actualChildPID>0);assert.equal(child.actualExitCode,0);assert.equal(child.actualSignal,null);assert.equal(child.launchError,null);assert.equal(child.sourceAltered,false);
  assert(Date.parse(child.finishedAtUTC)>Date.parse(child.startedAtUTC));for(const[k,v]of Object.entries(start))assert.deepEqual(child[k],v);
  assert.equal(path.resolve(child.rawLog),path.join(ROOT,s.rawLog));assert.equal(child.rawLogSHA256,s.rawLogSHA256);assert.equal(sha(await read(s.rawLog)),s.rawLogSHA256);
  assert.equal(launch.chunk_id,s.launchTool);assert.equal(launch.session_id,s.session);assert.equal(tool.chunk_id,s.actualTool);assert.equal(tool.exit_code,0);assert(tool.output.includes('"actualExitCode":0'));
  return child;
}

await capacity(2097152);
const resources=await json(doc+'Resources.json'),contract=await json(doc+'Contract.json');
const {m,extra}=await keyboard15Admission();
assert.equal(contract.manifest.sha256,extra[MANIFEST]);assert.deepEqual(contract.guidedLiterals,KEYBOARD_GUIDED_LITERALS);assert.equal(contract.operationsField,'actualKeyboardControlOperations');assert.equal(contract.validator.wholeExport,'validateBoatyardKeyboardControlContinuationRuntime');
assert.equal(contract.entry.sha256,m.executables[contract.entry.file]);assert.equal(contract.runtime.sha256,m.executables[contract.runtime.file]);assert.equal(contract.validator.sha256,m.executables[contract.validator.file]);assert.equal(contract.helper.file,m.rows[0].candidate);assert.equal(contract.helper.sha256,m.rows[0].loadedSHA256);
assert.equal(m.rows.length,4);assert.equal(contract.effectiveOverrideRows,4);assert.equal(contract.changedHelperRows,1);
for(const s of Object.values(resources.stages))await stage(s);
const source=await json(resources.stages.source.observations),preflight=await json(resources.stages.preflight.observations);
for(const[k,v]of Object.entries({sourceOnly:true,sourceFixtureOnly:true,passed:26,failed:0,skipped:0,syntheticDOMOnly:true,actualNativeKeyboardInput:false,actualNewPlayedParents:0,actualBrowser:0,actualWhole:false,published:false}))assert.equal(source[k],v);
for(const[k,v]of Object.entries({sourceOnly:true,readOnlyEntryPreflights:true,passed:7,failed:0,skipped:0,actualExistingArrivalParentsValidated:3,actualNewPlayedParents:0,actualNativeKeyboardInput:false,actualBrowser:0,actualWhole:false,published:false}))assert.equal(preflight[k],v);
assert(source.checks.every(c=>c.passed));assert(preflight.checks.every(c=>c.passed));assert.deepEqual(preflight.parents.map(p=>p.profile),['reader','letters','beginner']);
const protectedPins={...await dependencyPins(),...(await json(NS+'/protected-before.json')).pins,...resources.installedSourcePins,...await coastalBoatyardRuntimePreflight(),[preflight.cohort.file]:preflight.cohort.sha256};
assert.equal(Object.keys(await coastalBoatyardRuntimePreflight()).length,240);
for(const p of preflight.parents){assert(p.existingGenuineArrivalOnly);assert.equal(p.entryReadOnlyPreflight.actualBrowser,false);assert.equal(p.entryReadOnlyPreflight.actualOutputCreated,false);Object.assign(protectedPins,p.pins);}
await exact(protectedPins);
const check=process.env.BOATYARD_KEYBOARD_FREEZE_CHECK==='1';assert([undefined,'1'].includes(process.env.BOATYARD_KEYBOARD_FREEZE_CHECK));assert.deepEqual(process.argv.slice(2),[]);
if(check){
  const r=await json(readyFile);for(const[k,v]of Object.entries(scope))assert.equal(r[k],v);
  await exact(r.files);await exact(r.privateArtifactPins);await exact(r.protectedPins);
  assert.deepEqual(Object.keys(r.files).sort(),await owned());assert.deepEqual(Object.keys(r.privateArtifactPins).sort(),await tree(NS));assert.equal(r.allowlistSHA256,sha(await read(allowlistFile)));assert.equal(r.inventorySHA256,sha(await read(inventoryFile)));
  assert.deepEqual(r.guidedLiterals,KEYBOARD_GUIDED_LITERALS);assert.equal(r.manifest.sha256,extra[MANIFEST]);assert.equal(r.sourceContracts.passed,26);assert.equal(r.readOnlyEntryPreflights.passed,7);
  console.log(JSON.stringify({sourceOnly:true,sourcePreparationReady:true,ready:readyFile,readySHA256:sha(await read(readyFile)),ownedFiles:Object.keys(r.files).length,privateFiles:Object.keys(r.privateArtifactPins).length,sourceContracts:26,readOnlyEntryChecks:7,actualNativeKeyboardInput:false,actualWhole:false,published:false}));
}else{
  for(const file of[readyFile,allowlistFile,inventoryFile])await assert.rejects(fs.access(path.join(ROOT,file)));
  const files=[...await owned(),allowlistFile,inventoryFile].sort();assert.equal(new Set(files).size,files.length);assert.equal(files.length,16);assert(files.length<=resources.limits.maximumOwnedFiles);
  for(const f of files)assert(/^(scripts|docs\/complete-game)\/boatyardKeyboardControlContinuation[^/]*$/.test(f));
  const parsers=[];for(const f of[...files.filter(f=>f.endsWith('.mjs')),m.rows[0].candidate]){const p=spawnSync(process.execPath,['--check',path.join(ROOT,f)],{encoding:'utf8',maxBuffer:resources.limits.maximumParserOutputBytes});assert.equal(p.status,0,p.stderr);assert.equal(p.signal,null);parsers.push({file:f,sha256:sha(await read(f)),actualChildPID:p.pid,actualExitCode:0});}
  await writeNew(NS+'/freeze-source-proof.json',{sourceOnly:true,actualFreezeChildPID:process.pid,sourceContracts:26,sourceChild:resources.stages.source.actualChildPID,sourceTool:resources.stages.source.actualTool,readOnlyEntryChecks:7,preflightChild:resources.stages.preflight.actualChildPID,preflightTool:resources.stages.preflight.actualTool,parserChecks:parsers,effectiveOverrideRows:4,changedRows:1,originalRuntimeFilesExact:240,original13And14Unchanged:true,nodeSyntheticDOMOnly:true,actualNativeEvents:false,actualGame:false,actualBrowser:0,actualWhole:false,sharedWrites:0,published:false});
  const privateFiles={};for(const f of await tree(NS)){const bytes=(await fs.stat(path.join(ROOT,f))).size;assert(bytes<=resources.limits.maximumPrivateFileBytes,f);privateFiles[f]={bytes,sha256:sha(await read(f))};}
  const logicalBytes=Object.values(privateFiles).reduce((n,r)=>n+r.bytes,0);assert(Object.keys(privateFiles).length<=resources.limits.maximumPrivateFiles);assert(logicalBytes<=resources.limits.maximumPrivateLogicalBytes);
  await writeNew(inventoryFile,{sourceOnly:true,privateFiles,privateCount:Object.keys(privateFiles).length,logicalBytes,sourceAndMediaCopies:0,existingPrivateHelperDerivationOnly:true,activeRootGameOrBuildOutputsPinned:false,root9Included:false,postFreezeToolsExcludedFromOwnReadyPins:true,published:false});
  const hashes={};for(const file of files.filter(f=>f!==allowlistFile))hashes[file]=sha(await read(file));
  await writeNew(allowlistFile,{sourceOnly:true,scope:'Independent normal15 native keyboard and existing Look input on unchanged Main54bd',files,hashes,exclusivePrivateNamespace:NS,previousPackagesImmutable:true,sharedSourceWrites:false,actualApplication:false,actualGame:false,published:false});
  hashes[allowlistFile]=sha(await read(allowlistFile));
  const privateArtifactPins=Object.fromEntries(Object.entries(privateFiles).map(([f,r])=>[f,r.sha256]));
  await writeNew(readyFile,{schemaVersion:1,...scope,files:hashes,allowlistSHA256:hashes[allowlistFile],inventorySHA256:hashes[inventoryFile],privateArtifactPins,protectedPins,previousFrozenReceipts:Object.fromEntries(DEPS.map(p=>[p.file,p.sha256])),manifest:contract.manifest,entry:contract.entry,helper:contract.helper,runtime:contract.runtime,validator:contract.validator,operationsField:contract.operationsField,guidedLiterals:KEYBOARD_GUIDED_LITERALS,effectiveOverrideRows:4,changedHelperRows:1,originalRuntimeFilesExact:240,originalReader8AndPublic6Required:true,failed12And13PartialWholesIneligible:true,normal13And14Unchanged:true,normal15CanvasRecordsEmpty:true,originalAllNormalStoryLearningTrialResourceAndWholeGuardsRequired:true,sourceContracts:{...resources.stages.source,failed:0,skipped:0},readOnlyEntryPreflights:{...resources.stages.preflight,failed:0,skipped:0,actualExistingArrivalParents:3},parserChecks:parsers.length,minimumFreeBytes:1610612736,sourceFixtureExportsNeverWholeParents:true,syntheticDOMOnly:true,sourceAndMediaCopies:0,extraFacingStepsAndActualWholeTimingSeparatelyMeasured:true});
  console.log(JSON.stringify({sourceOnly:true,sourcePreparationReady:true,ready:readyFile,readySHA256:sha(await read(readyFile)),ownedFiles:files.length,privateFiles:Object.keys(privateFiles).length,logicalBytes,protectedPins:Object.keys(protectedPins).length,parserChecks:parsers.length,sourceContracts:26,readOnlyEntryChecks:7,actualNativeKeyboardInput:false,actualWhole:false,published:false}));
}
