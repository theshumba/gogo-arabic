// Freeze this worker's source and private fixtures, excluding Root's ongoing actual work.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {transform,stop} from 'esbuild';
import {nativeRestoreIntegrationRoot as ROOT,nativeRestoreIntegrationSHA as sha,nativeRestoreIntegrationCapacity,nativeRestoreIntegrationRetainedSource} from './nativeRestoreIntegrationPrepare.mjs';
import {nativeRestoreIntegrationSourceStart,nativeRestoreIntegrationAdmitSourceStart} from './nativeRestoreIntegrationSourceStart.mjs';

const out='.local/nativeRestoreIntegration';
const read=file=>fs.readFile(path.resolve(ROOT,file));
const json=async file=>JSON.parse(await read(file));
const write=(file,value)=>fs.writeFile(path.resolve(ROOT,file),JSON.stringify(value,null,2)+'\n',{flag:'wx'});
const pin=async(file,expected)=>{assert.equal(sha(await read(file)),expected,file);return expected;};
const excluded=['root-preparations','root-plans','root-actual-tool-receipts'].map(name=>({path:out+'/'+name,reason:'Root-owned mutable actual application, compilation, plan and tool evidence; outside this worker freeze'}));
const allowlistFile='docs/complete-game/nativeRestoreIntegrationOwnedFiles.json';
const readyFile=out+'/nativeRestoreIntegration-ready-source-hashes.json';
const inventoryFile=out+'/nativeRestoreIntegration-private-inventory.json';
for(const file of [allowlistFile,readyFile,inventoryFile])await assert.rejects(fs.access(path.resolve(ROOT,file)),'Preserve existing freezes; never overwrite '+file);
await nativeRestoreIntegrationCapacity();

const baseline=await json(out+'/baseline.json'),proposalFile=out+'/proposal.json';
const proposalSHA256=await pin(proposalFile,'0a3705fb15a77510a620ad35aede7ecd37ce311c45ccc4b3e8c6f3b2c945e7b3');
const proposal=await json(proposalFile);
assert.equal(Object.keys(baseline.pins).length,130);
for(const [file,hash] of Object.entries({...baseline.pins,...proposal.inputPins}))await pin(file,hash);
for(const row of [...proposal.sourceRows,...proposal.driverRows,...proposal.toolRows]){await pin(row.beforePath,row.beforeSHA256);await pin(row.candidate,row.afterSHA256);}
assert.equal(proposal.sourceRows.length,3);assert.equal(proposal.driverRows.length,2);assert.equal(proposal.toolRows.length,1);
assert.equal(await nativeRestoreIntegrationRetainedSource(proposal),6923);
const base=await json(proposal.baseCompiledCohort.path);await pin(proposal.baseCompiledCohort.path,proposal.baseCompiledCohort.sha256);
assert.equal(base.files.length,4262);
for(const row of base.files){const file=row.physicalPath||base.copyRoot+'/'+row.file,bytes=await read(file);assert.equal(bytes.length,row.bytes);assert.equal(sha(bytes),row.sha256,file);}

async function terminal(file,entry){
 const receipt=await json(file);assert.equal(receipt.actualExitCode,0);assert.equal(receipt.sourceAltered,false);assert(Number.isInteger(receipt.childPID));
 assert.equal(receipt.entrySHA256Before,receipt.entrySHA256After);await pin(entry,receipt.entrySHA256Before);await pin(receipt.stdoutFile,receipt.stdoutSHA256);await pin(receipt.stderrFile,receipt.stderrSHA256);assert.equal((await read(receipt.stderrFile)).length,0);
 return {path:file,sha256:sha(await read(file)),actualExitCode:0,childPID:receipt.childPID};
}
const tests=await terminal(out+'/green-first.terminal.json','scripts/nativeRestoreIntegration.test.mjs');
const tap=(await read(out+'/green-first.stdout.txt')).toString();assert(tap.includes('tests 10')&&tap.includes('pass 10')&&tap.includes('fail 0')&&tap.includes('skipped 0'));
const proofTerminal=await terminal(out+'/source-start-v2.terminal.json','scripts/nativeRestoreIntegrationSourceProof.mjs');
const proof=await json(out+'/source-proof-v2.json'),sourceStart=await json(out+'/source-start-proof.json');
assert.equal(proof.retainedNativeSourceFilesExact,6923);assert.equal(proof.original4262CompiledOutputsUnmodified,true);assert.equal(proof.sourceAndFailureBaselinePins,130);assert.equal(proof.parseChecks,17);assert.equal(proof.exactSourceOnlyCurrentStartTransitions,1);
assert.equal(sourceStart.exactCurrentDeltas,1);assert.equal(sourceStart.blanketExemptions,0);assert.equal(sourceStart.privateNativeWorldAccessStillOriginal,true);assert.equal(sourceStart.wrongHashOtherFileMissingDeclarationRejected,true);
const oldBefore=await json(base.before),declaration=await nativeRestoreIntegrationSourceStart(oldBefore),currentDeltas=[];
for(const row of oldBefore.sourceFiles){const transition=nativeRestoreIntegrationAdmitSourceStart(row,sha(await read(row.file)),declaration);if(transition)currentDeltas.push(transition);}
assert.deepEqual(currentDeltas,sourceStart.transitions);assert.equal(currentDeltas.length,1);
const externalEvidencePins={};
for(const row of [sourceStart.manifest,sourceStart.nativeInventory,sourceStart.commitProvenance.actualCommitReceipt,sourceStart.commitProvenance.exactCommittedSnapshot,...sourceStart.transitions.map(row=>row.retainedPrivateSource)])externalEvidencePins[row.path]=await pin(row.path,row.sha256);
for(const row of currentDeltas)externalEvidencePins[row.file]=await pin(row.file,row.currentStartSHA256);
const resources=await json('docs/complete-game/nativeRestoreIntegrationResources.json');
externalEvidencePins[resources.rootFailedRecipePreserved.toolReceipt]=await pin(resources.rootFailedRecipePreserved.toolReceipt,resources.rootFailedRecipePreserved.toolReceiptSHA256);

const scripts=(await fs.readdir(path.join(ROOT,'scripts'))).filter(file=>file.startsWith('nativeRestoreIntegration')&&file.endsWith('.mjs')).map(file=>'scripts/'+file).sort();
assert.equal(scripts.length,12);
let finalParserChecks=0;
try{for(const file of [...scripts,...[...proposal.sourceRows,...proposal.driverRows,...proposal.toolRows].map(row=>row.candidate)]){await transform((await read(file)).toString(),{loader:file.endsWith('.jsx')?'jsx':'js',format:'esm'});finalParserChecks++;}}finally{await stop();}
assert.equal(finalParserChecks,18);
const docs=['docs/complete-game/nativeRestoreIntegrationHandoff.md','docs/complete-game/nativeRestoreIntegrationIntegration.json','docs/complete-game/nativeRestoreIntegrationResources.json'];
const files=[...scripts,...docs,allowlistFile],pins={};assert.equal(files.length,16);
for(const file of [...scripts,...docs])pins[file]=sha(await read(file));
const allowlist={schema:1,sourceOnly:true,fileCount:files.length,files,hashesExceptSelf:pins,ownership:'NativeRestoreIntegration source/docs and explicitly scoped private fixtures/candidates only',immutableProposal:{path:proposalFile,sha256:proposalSHA256},runtimeRows:3,driverRows:2,namespaceOnlyCompilerRows:1,sourceStartTransitions:1,rootMutableDirectoriesExcluded:excluded,workerActions:{sharedSourceApplication:0,productionBuild:0,browser:0,server:0,network:0,playback:0,microphone:0,fileDelete:0,git:0},actualInstalled:false,actualPlayerAcceptance:false,releaseReady:false,published:false};
await write(allowlistFile,allowlist);pins[allowlistFile]=sha(await read(allowlistFile));
const privatePins={},inventory=[];
async function walk(directory){
 for(const name of (await fs.readdir(path.resolve(ROOT,directory))).sort()){
  const file=directory+'/'+name;if(excluded.some(row=>row.path===file))continue;
  const stat=await fs.lstat(path.resolve(ROOT,file));assert(!stat.isSymbolicLink(),file);
  if(stat.isDirectory())await walk(file);else{assert(stat.isFile(),file);const hash=sha(await read(file));privatePins[file]=hash;inventory.push({file,sha256:hash,bytes:stat.size});}
 }
}
await walk(out);
const capacity=await fs.statfs(ROOT,{bigint:true});await nativeRestoreIntegrationCapacity();
const ready={schema:1,sourceOnly:true,sourcePreparationReady:true,files:pins,allowlistSHA256:pins[allowlistFile],privateArtifactPins:privatePins,externalEvidencePins,sourceProposal:{path:proposalFile,sha256:proposalSHA256},sourceTests:{passed:10,failed:0,skipped:0,actualTerminal:tests},sourceProof:{actualTerminal:proofTerminal,retainedNativeSourceFiles:6923,originalCompiledFiles:4262,baselinePins:130,priorParserChecks:17,finalParserChecks},runtimeRows:3,driverRows:2,namespaceOnlyCompilerRows:1,exactSourceStartTransitions:1,rootMutableDirectoriesExcluded:excluded,workerActions:allowlist.workerActions,liveWorkerOwnedProcesses:[],reserveBytes:1610612736,freeBytesAtFreeze:Number(capacity.bavail*capacity.bsize),rootActualApplicationAndCompilation:'Separate Root-owned receipts, outside this worker source freeze',actualInstalled:false,actualWholeJourney:false,actualPlayerAcceptance:false,qualifiedNativeHumanOwnerAcceptance:'pending',acceptedCountsUnchanged:{districts:37,pages:6,mainPieces:30},releaseReady:false,published:false};
await write(readyFile,ready);
inventory.push({file:readyFile,sha256:sha(await read(readyFile)),bytes:(await fs.stat(path.resolve(ROOT,readyFile))).size});
const inv={schema:1,sourceOnly:true,files:inventory,fileCount:inventory.length,logicalBytes:inventory.reduce((total,row)=>total+row.bytes,0),excludedRootMutableDirectories:excluded,inventorySelfExcluded:true,noWorkerBrowserOrServer:true,liveWorkerOwnedProcesses:[],actualPlayerAcceptance:false,published:false};
await write(inventoryFile,inv);
console.log(JSON.stringify({ownedFiles:files.length,allowlist:allowlistFile,allowlistSHA256:pins[allowlistFile],ready:readyFile,readySHA256:sha(await read(readyFile)),privateInventory:inventoryFile,inventorySHA256:sha(await read(inventoryFile)),privateFiles:inv.fileCount,logicalBytes:inv.logicalBytes,proposalSHA256,finalParserChecks,sourceOnly:true,workerBrowser:0,workerSharedSourceApplication:0,published:false}));
