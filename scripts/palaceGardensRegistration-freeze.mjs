// Exact source preparation freeze. No shared application, production build or browser.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {palaceGardensRegistrationSHA as sha} from './palaceGardensRegistration-graph.mjs';
import {palaceGardensRegistrationSpace} from './palaceGardensRegistration-space.mjs';

await palaceGardensRegistrationSpace();
const out='.local/palaceGardensRegistration';
const read=async f=>fs.readFile(f),json=async f=>JSON.parse(await read(f));
const priorReceipts={};
for(const district of ['palaceArrival','palaceChancery','palaceGallery']){
 const file=`.local/${district}Registration/${district}Registration-ready-source-hashes.json`,r=await json(file);
 for(const [f,h] of Object.entries({...r.files,...r.privateArtifactPins}))assert.equal(sha(await read(f)),h,f);
 priorReceipts[file]=sha(await read(file));
}
const baseline=await json(out+'/baseline.json');
for(const [f,h] of Object.entries(baseline.pins))assert.equal(sha(await read(f)),h,f);
const proposalFile=out+'/source-v3/proposal.json',proposal=await json(proposalFile);
for(const [f,h] of Object.entries(proposal.ownerMixedFilePins))assert.equal(sha(await read(f)),h,f);
for(const row of proposal.baseInputs)assert.equal(sha(await read(row.file)),row.sha256,row.file);
for(const row of proposal.files)assert.equal(sha(await read(row.candidate)),row.afterSHA256,row.candidate);
const mediaFile=out+'/media-v1/media-candidates.json',media=await json(mediaFile);
for(const row of media.rows){assert.equal(sha(await read(row.candidate)),row.sha256,row.candidate);assert.equal(await fs.stat(row.destination).catch(e=>{if(e.code==='ENOENT')return null;throw e;}),null,row.destination);}
const terminalFile=out+'/tests-resume1.terminal.json',terminal=await json(terminalFile);
assert.equal(terminal.state,'terminal');assert.equal(terminal.actualExitCode,0);assert.equal(terminal.sourceAltered,false);assert(Number.isInteger(terminal.childPID));
assert.equal(sha(await read(terminal.actualCommand[2])),terminal.entrySHA256Before);
assert.equal(terminal.entrySHA256After,terminal.entrySHA256Before);
assert.equal(sha(await read(terminal.stdoutFile)),terminal.stdoutSHA256);
assert.equal(sha(await read(terminal.stderrFile)),terminal.stderrSHA256);
assert.equal((await read(terminal.stderrFile)).length,0);
const test=(await read(terminal.stdoutFile)).toString();
assert(test.includes('tests 11')&&test.includes('pass 11')&&test.includes('fail 0')&&test.includes('skipped 0'));
const source=await json(out+'/source-proof.json'),adapter=await json(out+'/adapter-proof.json'),audio=await json(out+'/audio-proof.json'),context=await json(out+'/context/proof.json');
assert.deepEqual(source.counts,{places:286,cast:272,definitions:776,trials:53});assert.equal(source.chapters,64);assert.equal(adapter.chapters,64);assert.equal(adapter.branches.length,12);assert.equal(source.newDefinitions,22);assert.equal(source.canonicalWordReuses,24);assert.equal(audio.independentlyDecodedBindings,70);assert.equal(context.existingDefaultCallsByteExact,9);assert.equal(context.rejectedMismatches,18);assert.equal(context.priorCanonicalLearningExact,true);
const scripts=(await fs.readdir('scripts')).filter(f=>f.startsWith('palaceGardensRegistration')).map(f=>'scripts/'+f).sort();
const docs=['docs/complete-game/palaceGardensRegistrationHandoff.md','docs/complete-game/palaceGardensRegistrationIntegration.json','docs/complete-game/palaceGardensRegistrationResources.json'];
const allowlistFile='docs/complete-game/palaceGardensRegistrationOwnedFiles.json',files=[...scripts,...docs,allowlistFile],pins={};
assert.equal(files.length,23);
for(const f of [...scripts,...docs])pins[f]=sha(await read(f));
const allowlist={sourceOnly:true,fileCount:files.length,files,hashesExceptSelf:pins,ownership:'PalaceGardensRegistration source/docs and private namespace only',authoredSourcesUnchanged:true,sharedWrites:0,productionWrites:0,actualPlayedParents:0,actualBrowser:0,releaseReady:false,published:false};
await fs.writeFile(allowlistFile,JSON.stringify(allowlist,null,2)+'\n',{flag:'wx'});pins[allowlistFile]=sha(await read(allowlistFile));
const privatePins={},inventory=[];
async function walk(dir){for(const n of (await fs.readdir(dir)).sort()){const f=path.join(dir,n),st=await fs.lstat(f);assert(!st.isSymbolicLink(),f);if(st.isDirectory())await walk(f);else{assert(st.isFile());privatePins[f]=sha(await read(f));inventory.push({file:f,sha256:privatePins[f],bytes:st.size});}}}
await walk(out);
const readyFile=out+'/palaceGardensRegistration-ready-source-hashes.json';
const receipt={sourceOnly:true,sourcePreparationReady:true,files:pins,allowlistSHA256:pins[allowlistFile],privateArtifactPins:privatePins,previousFrozenReceipts:priorReceipts,sourceProposal:proposalFile,sourceProposalSHA256:sha(await read(proposalFile)),applicationSourceFiles:27,applicationMediaFiles:116,distinctNewDefinitions:22,canonicalWordReuses:24,sourceTests:11,skips:0,actualToolFinalTestExitCode:0,actualFinalTestTerminal:terminalFile,actualFinalTestTerminalSHA256:sha(await read(terminalFile)),actualGenuineParents:0,actualBrowser:0,actualNetwork:0,actualPlayback:0,gameCompilation:0,sharedWrites:0,productionWrites:0,qualifiedNativeHumanOwnerAcceptance:'pending',releaseReady:false,published:false};
await fs.writeFile(readyFile,JSON.stringify(receipt,null,2)+'\n',{flag:'wx'});
inventory.push({file:readyFile,sha256:sha(await read(readyFile)),bytes:(await fs.stat(readyFile)).size});
const inventoryFile=out+'/palaceGardensRegistration-private-inventory.json',inv={sourceOnly:true,files:inventory,fileCount:inventory.length,logicalBytes:inventory.reduce((n,r)=>n+r.bytes,0),noBrowserOrServer:true,liveOwnedProcesses:[],actualPlayerAcceptance:false};
await fs.writeFile(inventoryFile,JSON.stringify(inv,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({ownedFiles:files.length,allowlist:allowlistFile,allowlistSHA256:pins[allowlistFile],ready:readyFile,readySHA256:sha(await read(readyFile)),privateInventory:inventoryFile,inventorySHA256:sha(await read(inventoryFile)),privateFiles:inv.fileCount,logicalBytes:inv.logicalBytes,sourceOnly:true,actualBrowser:0,sharedWrites:0}));
