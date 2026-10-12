// Seal the completed first stdout log in a separate receipt, without changing frozen inputs.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {PALACE_ENDING_REGISTRATION_ROOT as ROOT,PALACE_ENDING_REGISTRATION_PROPOSAL as PROPOSAL,palaceEndingRegistrationJSON as json,palaceEndingRegistrationBytes as bytes,palaceEndingRegistrationSHA as sha} from './palaceEndingRegistration-io.mjs';

const out='.local/palaceEndingRegistration';
const firstReadyFile=out+'/palaceEndingRegistration-ready-source-hashes.json';
const firstInventoryFile=out+'/private-inventory.json';
const firstLogFile=out+'/freeze-first-actual.log';
const firstAllowlist='docs/complete-game/palaceEndingRegistrationOwnedFiles.json';
const readyFile=out+'/palaceEndingRegistration-ready-source-hashes-v2.json';
const inventoryFile=out+'/private-inventory-v2.json';
const allowlist='docs/complete-game/palaceEndingRegistrationOwnedFiles-v2.json';
for(const f of [readyFile,inventoryFile,allowlist])assert.equal(await fs.stat(path.join(ROOT,f)).catch(()=>null),null,'Never overwrite a frozen receipt '+f);
const exactFirst={
 [firstReadyFile]:'452f9baf92a169415a286e839215fc0287dc84b7e4c835ca0a2c49bc9077258a',
 [firstInventoryFile]:'e4de617bf825fb499d1b1792025c101936ee4100e2aceea5398c3697a28ea276',
 [firstAllowlist]:'ac171b4fa1815169d65a83e8218aba385474b85b76dfac34ed153fcb5c287b4a',
 [firstLogFile]:'4cbfbceabea8f58a158fdd4e63d0f868e2a61f8d457fc5e5badcedf9ab01e211'
};
for(const[f,h]of Object.entries(exactFirst))assert.equal(sha(await bytes(f)),h,f);
const first=await json(firstReadyFile),firstInventory=await json(firstInventoryFile);
const mismatches=[];let firstChecked=0;
for(const [bucket,pins] of Object.entries({files:first.files,privateArtifactPins:first.privateArtifactPins}))for(const[f,h]of Object.entries(pins)){
 const actual=sha(await bytes(f));firstChecked++;if(actual!==h)mismatches.push({bucket,path:f,expected:h,actual});
}
assert.equal(firstChecked,179);
assert.deepEqual(mismatches,[{bucket:'privateArtifactPins',path:firstLogFile,expected:'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',actual:exactFirst[firstLogFile]}]);
for(const[f,h]of Object.entries(firstInventory.files))assert.equal(sha(await bytes(f)),f===firstLogFile?exactFirst[firstLogFile]:h,f);
const audit=await json(out+'/freeze-first-integrity-audit-tool.json'),freeze=await json(out+'/freeze-first-actual-tool.json'),failure=await json(out+'/freeze-first-integrity-failure.json');
assert.equal(audit.chunk_id,'613c17');assert.equal(audit.exit_code,1);assert.deepEqual(JSON.parse(audit.output).mismatches,mismatches);
assert.equal(freeze.chunk_id,'b4ee0a');assert.equal(freeze.exit_code,0);assert.equal(failure.admissibleAsCurrentReady,false);assert.equal(failure.sourcePreparationReady,false);
const base=await json(out+'/composition-baseline.json');for(const[f,h]of Object.entries(base.pins))assert.equal(sha(await bytes(f)),h,f);
for(const[f,h]of Object.entries(first.previousFrozenReceipts))assert.equal(sha(await bytes(f)),h,f);
const proposal=await json(PROPOSAL);assert.equal(sha(await bytes(PROPOSAL)),first.sourceProposalSHA256);
for(const row of proposal.baseInputs)assert.equal(sha(await bytes(row.file)),row.sha256,row.file);
for(const row of proposal.files)assert.equal(sha(await bytes(row.candidate)),row.afterSHA256,row.candidate);
const executable=await json(out+'/executable-inputs.json');for(const[f,h]of Object.entries(executable.pins))assert.equal(sha(await bytes(f)),h,f);
assert.equal(sha(await bytes(first.mediaReceipt)),first.mediaReceiptSHA256);
const process=await json(first.actualFinalTestTerminal),tool=await json(first.actualFinalToolTerminal);
assert.equal(sha(await bytes(first.actualFinalTestTerminal)),first.actualFinalTestTerminalSHA256);
assert.equal(sha(await bytes(first.actualFinalToolTerminal)),first.actualFinalToolTerminalSHA256);
assert.equal(process.actualExitCode,0);assert.equal(process.actualSignal,null);assert.equal(process.launchError,null);assert.equal(process.sourceAltered,false);
assert.equal(process.scriptSHA256,sha(await bytes(process.script)));assert.equal(process.scriptSHA256After,process.scriptSHA256);
assert.equal(tool.chunk_id,'ba6e08');assert.equal(tool.exit_code,0);assert.equal(tool.session_id,undefined);
assert.equal(sha(await bytes(process.rawLog)),process.rawLogSHA256);const tests=(await bytes(process.rawLog)).toString();
for(const pattern of [/tests 16\b/,/pass 16\b/,/fail 0\b/,/skipped 0\b/])assert(pattern.test(tests));
assert.deepEqual(first.requiredCounts,{places:300,cast:286,definitions:818,trials:56});
assert.equal(first.actualGenuineParents,0);assert.equal(first.actualBrowser,0);assert.equal(first.sharedWrites,0);assert.equal(first.actualEndingPlayed,false);assert.equal(first.actualPlayerAcceptance,false);assert.equal(first.published,false);
const names=[];for(const dir of ['scripts','docs/complete-game'])for(const name of await fs.readdir(path.join(ROOT,dir)))if(name.startsWith('palaceEndingRegistration')&&(await fs.stat(path.join(ROOT,dir,name))).isFile())names.push(dir+'/'+name);
if(!names.includes(allowlist))names.push(allowlist);names.sort();
await fs.writeFile(path.join(ROOT,allowlist),JSON.stringify({sourceOnly:true,sourcePreparationReady:true,files:names,sourceProposal:PROPOSAL,sourceProposalSHA256:first.sourceProposalSHA256,previousFrozenScholarReady:base.previousReady,previousFrozenScholarReadySHA256:base.previousReadySHA256,currentReady:readyFile,retainedFirstFreezeAdmissible:false,actualGenuineParents:0,actualBrowser:0,actualPlayerAcceptance:false,published:false},null,2)+'\n',{flag:'wx'});
const files={};for(const f of names)files[f]=sha(await bytes(f));
async function walk(dir){const result=[];for(const entry of await fs.readdir(path.join(ROOT,dir),{withFileTypes:true})){const f=dir+'/'+entry.name;if(entry.isDirectory())result.push(...await walk(f));else{assert(entry.isFile(),'Private regular file '+f);result.push(f);}}return result;}
const privateNames=(await walk(out)).filter(f=>![readyFile,inventoryFile].includes(f)).sort(),privateArtifactPins={};let total=0;
for(const f of privateNames){const b=await bytes(f);privateArtifactPins[f]=sha(b);total+=b.length;}
await fs.writeFile(path.join(ROOT,inventoryFile),JSON.stringify({sourceOnly:true,files:privateArtifactPins,fileCount:privateNames.length,totalBytes:total,retainedFailedSourceIterations:true,retainedFirstFreezeFailure:true,actualGenuineParents:0,actualEndingPlayed:false,published:false},null,2)+'\n',{flag:'wx'});
privateArtifactPins[inventoryFile]=sha(await bytes(inventoryFile));
const ready={...first,files,allowlistSHA256:files[allowlist],privateArtifactPins,currentReady:readyFile,freezeVersion:2,retainedFirstFreeze:{files:exactFirst,actualFreezeTool:'b4ee0a',actualIntegrityAuditTool:'613c17',actualIntegrityAuditExitCode:1,admissibleAsCurrentReady:false,checked:firstChecked,mismatches},freezeResolution:'docs/complete-game/palaceEndingRegistrationFreezeResolution.md',sourceGraphAndRuntimeUnchanged:true,activeStdoutLogInventoried:false};
await fs.writeFile(path.join(ROOT,readyFile),JSON.stringify(ready,null,2)+'\n',{flag:'wx'});
// No redirect into this namespace: this terminal summary is retained by the caller afterwards.
console.log(JSON.stringify({sourceOnly:true,sourcePreparationReady:true,ready:readyFile,readySHA256:sha(await bytes(readyFile)),allowlist,allowlistSHA256:files[allowlist],privateInventory:inventoryFile,privateInventorySHA256:privateArtifactPins[inventoryFile],ownedSourceFiles:names.length,privateFiles:privateNames.length+1,privateBytes:total,sourceProposal:PROPOSAL,sourceProposalSHA256:first.sourceProposalSHA256,mediaReceiptSHA256:first.mediaReceiptSHA256,counts:ready.requiredCounts,sourceTests:16,skips:0,retainedFirstFreezeAdmissible:false,actualGenuineParents:0,actualEndingPlayed:false,actualPlayerAcceptance:false,published:false}));
