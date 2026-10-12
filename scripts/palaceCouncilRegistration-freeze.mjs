// Exact source preparation freeze. No shared application, production build or browser.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {palaceCouncilRegistrationSHA as sha} from './palaceCouncilRegistration-graph.mjs';
import {palaceCouncilRegistrationSpace} from './palaceCouncilRegistration-space.mjs';

await palaceCouncilRegistrationSpace();
const out='.local/palaceCouncilRegistration';
const read=async f=>fs.readFile(f),json=async f=>JSON.parse(await read(f));
const priorReceipts={};
for(const district of ['palaceArrival','palaceChancery','palaceGallery','palaceGardens']){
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
const terminalFile=out+'/tests-final3-source-process.json',terminal=await json(terminalFile),toolFile=out+'/tests-final3-source-tool.json',tool=await json(toolFile);
assert.equal(terminal.actualExitCode,0);assert.equal(terminal.sourceAltered,false);assert(Number.isInteger(terminal.actualChildPID));assert.equal(terminal.actualSignal,null);assert.equal(terminal.launchError,null);assert.equal(sha(await read(terminal.script)),terminal.scriptSHA256);assert.equal(terminal.scriptSHA256After,terminal.scriptSHA256);assert.equal(sha(await read(terminal.rawLog)),terminal.rawLogSHA256);assert.equal(tool.exit_code,0);assert(typeof tool.chunk_id==='string');
const test=(await read(terminal.rawLog)).toString();assert(test.includes('tests 13')&&test.includes('pass 13')&&test.includes('fail 0')&&test.includes('skipped 0'));
const source=await json(out+'/source-proof.json'),adapter=await json(out+'/adapter-proof.json'),audio=await json(out+'/audio-proof.json'),context=await json(out+'/context/proof.json');
assert.deepEqual(source.counts,{places:292,cast:278,definitions:798,trials:54});assert.equal(source.chapters,62);assert.equal(adapter.chapters,62);assert.equal(adapter.branches.length,6);assert.equal(source.newDefinitions,22);assert.equal(source.canonicalWordReuses,24);assert.equal(audio.independentlyDecodedBindings,68);assert.equal(context.existingDefaultCallsByteExact,9);assert.equal(context.rejectedMismatches,18);assert.equal(context.priorCanonicalLearningExact,true);
const scripts=(await fs.readdir('scripts')).filter(f=>f.startsWith('palaceCouncilRegistration')).map(f=>'scripts/'+f).sort();
const docs=['docs/complete-game/palaceCouncilRegistrationHandoff.md','docs/complete-game/palaceCouncilRegistrationIntegration.json','docs/complete-game/palaceCouncilRegistrationResources.json'];
const allowlistFile='docs/complete-game/palaceCouncilRegistrationOwnedFiles.json',files=[...scripts,...docs,allowlistFile],pins={};
assert.equal(files.length,25);
for(const f of [...scripts,...docs])pins[f]=sha(await read(f));
const allowlist={sourceOnly:true,fileCount:files.length,files,hashesExceptSelf:pins,ownership:'PalaceCouncilRegistration source/docs and private namespace only',authoredSourcesUnchanged:true,sharedWrites:0,productionWrites:0,actualPlayedParents:0,actualBrowser:0,releaseReady:false,published:false};
await fs.writeFile(allowlistFile,JSON.stringify(allowlist,null,2)+'\n',{flag:'wx'});pins[allowlistFile]=sha(await read(allowlistFile));
const privatePins={},inventory=[];
async function walk(dir){for(const n of (await fs.readdir(dir)).sort()){const f=path.join(dir,n),st=await fs.lstat(f);assert(!st.isSymbolicLink(),f);if(st.isDirectory())await walk(f);else{assert(st.isFile());privatePins[f]=sha(await read(f));inventory.push({file:f,sha256:privatePins[f],bytes:st.size});}}}
await walk(out);
const readyFile=out+'/palaceCouncilRegistration-ready-source-hashes.json';
const receipt={sourceOnly:true,sourcePreparationReady:true,files:pins,allowlistSHA256:pins[allowlistFile],privateArtifactPins:privatePins,previousFrozenReceipts:priorReceipts,sourceProposal:proposalFile,sourceProposalSHA256:sha(await read(proposalFile)),applicationSourceFiles:29,applicationMediaFiles:112,distinctNewDefinitions:22,canonicalWordReuses:24,sourceTests:13,skips:0,actualToolFinalTestExitCode:0,actualFinalTestTerminal:terminalFile,actualFinalTestTerminalSHA256:sha(await read(terminalFile)),actualFinalToolTerminal:toolFile,actualFinalToolTerminalSHA256:sha(await read(toolFile)),actualGenuineParents:0,actualBrowser:0,actualNetwork:0,actualPlayback:0,gameCompilation:0,sharedWrites:0,productionWrites:0,qualifiedNativeHumanOwnerAcceptance:'pending',releaseReady:false,published:false};
await fs.writeFile(readyFile,JSON.stringify(receipt,null,2)+'\n',{flag:'wx'});
inventory.push({file:readyFile,sha256:sha(await read(readyFile)),bytes:(await fs.stat(readyFile)).size});
const inventoryFile=out+'/palaceCouncilRegistration-private-inventory.json',inv={sourceOnly:true,files:inventory,fileCount:inventory.length,logicalBytes:inventory.reduce((n,r)=>n+r.bytes,0),noBrowserOrServer:true,liveOwnedProcesses:[],actualPlayerAcceptance:false};
await fs.writeFile(inventoryFile,JSON.stringify(inv,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({ownedFiles:files.length,allowlist:allowlistFile,allowlistSHA256:pins[allowlistFile],ready:readyFile,readySHA256:sha(await read(readyFile)),privateInventory:inventoryFile,inventorySHA256:sha(await read(inventoryFile)),privateFiles:inv.fileCount,logicalBytes:inv.logicalBytes,sourceOnly:true,actualBrowser:0,sharedWrites:0}));
