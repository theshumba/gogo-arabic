import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
export async function worldStreamingContinuationFreeze(){
 const listFile='docs/complete-game/worldStreamingContinuationOwnedFiles.json',receiptFile='.local/worldStreamingContinuation/worldStreamingContinuation-ready-source-hashes-v2.json';
 const files=[];for(const directory of ['src/services','scripts'])for(const name of await fs.readdir(directory))if(name.startsWith('worldStreamingContinuation')&&/\.(js|mjs)$/.test(name))files.push(directory+'/'+name);
 files.push(listFile,'docs/complete-game/worldStreamingContinuationHandoff.md','docs/complete-game/worldStreamingContinuationIntegration.json','docs/complete-game/worldStreamingContinuationResources.json');files.sort();
 const allowlist={schema:1,sourceOnly:true,files,count:files.length,privateEvidenceExcluded:true,sharedApplication:false};
 const priorBytes=await fs.readFile(receiptFile).catch(()=>null);
 if(priorBytes){const prior=JSON.parse(priorBytes);assert.deepEqual(files,Object.keys(prior.files).sort(),'Frozen continuation allowlist drift');for(const [file,hash]of Object.entries({...prior.files,...prior.privateArtifactPins}))assert.equal(sha(await fs.readFile(file)),hash,'Frozen continuation source/artifact drift: '+file);console.log(JSON.stringify({ownedFiles:files.length,receiptSHA256:sha(priorBytes),frozenExact:true,sharedWrites:0}));return prior;}
 const existing=await fs.readFile(listFile).catch(()=>null);if(existing)assert.deepEqual(JSON.parse(existing),allowlist);else await fs.writeFile(listFile,JSON.stringify(allowlist,null,2)+'\n');
 const resources=JSON.parse(await fs.readFile('docs/complete-game/worldStreamingContinuationResources.json'));
 for(const run of resources.executions){assert.equal(sha(await fs.readFile(run.log)),run.logSHA256,'Actual log drift');assert.equal(run.actualToolExitCode,0);}
 const integration=JSON.parse(await fs.readFile('docs/complete-game/worldStreamingContinuationIntegration.json'));
 for(const row of integration.guards){assert.equal(sha(await fs.readFile(row.sharedSource)),row.beforeSHA256,'Unapplied shared guard drift');assert.equal(sha(await fs.readFile(row.privateCandidate)),row.afterSHA256,'Unapplied candidate drift');}
 const previous=JSON.parse(await fs.readFile('.local/worldStreamingContinuation/worldStreamingContinuation-prior-freeze.json'));
 for(const [file,hash]of Object.entries(previous.sourceFiles))assert.equal(sha(await fs.readFile(previous.preservedSourceRoot+'/'+file)),hash,'Signed prior source was not retained');
 for(const [file,hash]of Object.entries(previous.privateArtifactPins))assert.equal(sha(await fs.readFile(file)),hash,'Signed prior private artifact changed');
 const hashes={},privateArtifactPins={};for(const file of files)hashes[file]=sha(await fs.readFile(file));for(const row of resources.privateArtifacts){assert.equal(sha(await fs.readFile(row.file)),row.sha256,'Preserved private artifact drift');privateArtifactPins[row.file]=row.sha256;}
 const receipt={schema:1,revised:true,beforeReceiptSHA256:previous.beforeReceiptSHA256,sourceOnly:true,actualBuild:false,actualBrowser:false,actualAudio:false,nativeAccepted:false,playerAccepted:false,humanAccepted:false,ownerAccepted:false,files:hashes,privateArtifactPins,sharedWrites:0,automaticallyApplied:false};
 const bytes=JSON.stringify(receipt,null,2)+'\n';await fs.writeFile(receiptFile,bytes);console.log(JSON.stringify({ownedFiles:files.length,privatePins:Object.keys(privateArtifactPins).length,receiptSHA256:sha(bytes),frozenExact:true,sharedWrites:0}));return receipt;
}
if(process.argv[1]===new URL(import.meta.url).pathname)await worldStreamingContinuationFreeze();
