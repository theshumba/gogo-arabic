// Freeze only the separate boundary package; Root creates later plans and actual tools.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {transform,stop} from 'esbuild';
import {ROOT,sha,nativeRestoreBoundaryGuard,nativeRestoreBoundaryFrozen,nativeRestoreBoundaryPaths} from './nativeRestoreBoundaryPrepare.mjs';
const out='.local/nativeRestoreBoundary',read=file=>fs.readFile(path.resolve(ROOT,file)),json=async file=>JSON.parse(await read(file));
const write=(file,value)=>fs.writeFile(path.resolve(ROOT,file),JSON.stringify(value,null,2)+'\n',{flag:'wx'});
const allowlistFile='docs/complete-game/nativeRestoreBoundaryOwnedFiles.json',readyFile=out+'/nativeRestoreBoundary-ready-source-hashes.json',inventoryFile=out+'/nativeRestoreBoundary-private-inventory.json';
for(const file of [allowlistFile,readyFile,inventoryFile])await assert.rejects(fs.access(path.resolve(ROOT,file)));
const preservedPins=await nativeRestoreBoundaryFrozen(),proposal=await json(nativeRestoreBoundaryPaths.proposal),proposalSHA256=sha(await read(nativeRestoreBoundaryPaths.proposal));
assert.deepEqual(proposal.preservedPins,preservedPins);assert.equal(proposal.removedCharacters,1);
const config=await json(nativeRestoreBoundaryPaths.retainedPlan);config.nativeRestoreBoundary={proposal:{path:nativeRestoreBoundaryPaths.proposal,sha256:proposalSHA256},entryOverride:proposal.entryOverride};
await nativeRestoreBoundaryGuard(config);
const cases=[{},structuredClone(config),structuredClone(config),structuredClone(config),structuredClone(config)];
cases[1].nativeRestoreBoundary.entryOverride.loadedSHA256='a'.repeat(64);cases[2].nativeRestoreBoundary.proposal.sha256='b'.repeat(64);cases[3].appliedCohort.sha256='c'.repeat(64);cases[4].rootSerialLaunchAuthorized=false;
for(const invalid of cases)await assert.rejects(nativeRestoreBoundaryGuard(invalid),{code:'ERR_ASSERTION'});
const green=await json(out+'/green-first.terminal.json'),red=await json(out+'/red-first.terminal.json');assert.equal(green.actualExitCode,0);assert.equal(red.actualExitCode,1);
for(const terminal of [green,red]){assert.equal(terminal.entrySHA256Before,terminal.entrySHA256After);assert.equal(sha(await read('scripts/nativeRestoreBoundary.test.mjs')),terminal.entrySHA256Before);for(const key of ['stdout','stderr'])assert.equal(sha(await read(terminal[key+'File'])),terminal[key+'SHA256']);}
const tap=(await read(green.stdoutFile)).toString();assert(tap.includes('tests 5')&&tap.includes('pass 5')&&tap.includes('fail 0')&&tap.includes('skipped 0'));assert.equal((await read(green.stderrFile)).length,0);
const scripts=(await fs.readdir(path.join(ROOT,'scripts'))).filter(file=>file.startsWith('nativeRestoreBoundary')&&file.endsWith('.mjs')).map(file=>'scripts/'+file).sort();assert.equal(scripts.length,5);
try{for(const file of [...scripts,nativeRestoreBoundaryPaths.candidate])await transform((await read(file)).toString(),{loader:'js',format:'esm'});}finally{await stop();}
const proof={sourceOnly:true,validExactDeclarationAccepted:true,missingWrongEntryWrongProposalWrongCohortUnsignedRootRejected:cases.length,oneCharacterPrivateEntryCorrection:true,frozen16AndPrivate52ByteExact:true,originalPlanAndActualCohortByteExact:true,actualBoundaryTestsPassed:5,skips:0,parserChecks:6,actualRootPlanCreation:false,actualPreflightSuccess:false,actualBrowser:0,actualBuild:0,published:false};await write(out+'/source-proof.json',proof);
const docs=['docs/complete-game/nativeRestoreBoundaryHandoff.md','docs/complete-game/nativeRestoreBoundaryIntegration.json','docs/complete-game/nativeRestoreBoundaryResources.json'],files=[...scripts,...docs,allowlistFile],pins={};assert.equal(files.length,9);
for(const file of [...scripts,...docs])pins[file]=sha(await read(file));
await write(allowlistFile,{schema:1,sourceOnly:true,fileCount:files.length,files,hashesExceptSelf:pins,ownership:'Only NativeRestoreBoundary source/docs/private namespace; Root owns later actual plans, runs and tools',proposal:{path:nativeRestoreBoundaryPaths.proposal,sha256:proposalSHA256},preservedPins,onePrivateEntryRow:proposal.entryOverride,actualWorkerBrowser:0,actualWorkerBuild:0,actualInstalled:false,actualPlayerAcceptance:false,releaseReady:false,published:false});pins[allowlistFile]=sha(await read(allowlistFile));
const privatePins={},inventory=[];
async function walk(directory){for(const name of (await fs.readdir(path.resolve(ROOT,directory))).sort()){const file=directory+'/'+name,stat=await fs.lstat(path.resolve(ROOT,file));assert(!stat.isSymbolicLink(),file);if(stat.isDirectory())await walk(file);else{assert(stat.isFile(),file);privatePins[file]=sha(await read(file));inventory.push({file,sha256:privatePins[file],bytes:stat.size});}}}
await walk(out);
await write(readyFile,{schema:1,sourceOnly:true,sourcePreparationReady:true,files:pins,allowlistSHA256:pins[allowlistFile],privateArtifactPins:privatePins,preservedExternalPins:preservedPins,sourceProposal:{path:nativeRestoreBoundaryPaths.proposal,sha256:proposalSHA256},sourceTests:5,skips:0,actualTestTerminal:{path:out+'/green-first.terminal.json',sha256:sha(await read(out+'/green-first.terminal.json')),actualExitCode:0},sourceProof:{path:out+'/source-proof.json',sha256:sha(await read(out+'/source-proof.json'))},actualWorkerBrowser:0,actualWorkerBuild:0,actualRootPlanCreation:false,actualPreflightSuccess:false,actualInstalled:false,actualWholeJourney:false,actualPlayerAcceptance:false,releaseReady:false,published:false});
inventory.push({file:readyFile,sha256:sha(await read(readyFile)),bytes:(await fs.stat(path.resolve(ROOT,readyFile))).size});
const inv={schema:1,sourceOnly:true,files:inventory,fileCount:inventory.length,logicalBytes:inventory.reduce((n,row)=>n+row.bytes,0),inventorySelfExcluded:true,rootPlansRunsAndToolsOutsideWorkerNamespace:true,liveWorkerOwnedProcesses:[],published:false};await write(inventoryFile,inv);
console.log(JSON.stringify({ownedFiles:files.length,allowlist:allowlistFile,allowlistSHA256:pins[allowlistFile],ready:readyFile,readySHA256:sha(await read(readyFile)),privateInventory:inventoryFile,inventorySHA256:sha(await read(inventoryFile)),privateFiles:inv.fileCount,logicalBytes:inv.logicalBytes,proposalSHA256,entryCandidateSHA256:proposal.entryOverride.loadedSHA256,sourceTests:5,parserChecks:6,sourceOnly:true,actualWorkerBrowser:0,published:false}));
