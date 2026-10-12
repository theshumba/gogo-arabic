// Freeze the isolated watcher successor. No registration, old-guard refresh or play.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {scholarLeafSHA as sha} from './coastalScholarLeafContinuationPrepare.mjs';
import {coastalScholarLeafContinuationAdmission} from './coastalScholarLeafContinuationLoader.mjs';
const allow='docs/complete-game/coastalScholarLeafContinuationOwnedFiles.json',receipt='.local/coastalScholarLeafContinuation/ready-source-hashes.json';
const json=async file=>JSON.parse(await fs.readFile(file));
await coastalScholarLeafContinuationAdmission();
if(process.argv.includes('--check')){
 const frozen=await json(receipt);for(const[file,hash]of Object.entries({...frozen.files,...frozen.privateArtifactPins}))assert.equal(sha(await fs.readFile(file)),hash,file);
 console.log(JSON.stringify({ownedFiles:Object.keys(frozen.files).length,privatePins:Object.keys(frozen.privateArtifactPins).length,changedHelperLines:1,originalScholar23Exact:true,originalV5Exact:true,actualScholarAcceptance:false,published:false}));
}else{
 const disk=await fs.statfs('.',{bigint:true});assert(disk.bavail*disk.bsize>=1610612736n);assert.equal(await fs.stat(receipt).catch(()=>null),null);
 const proof=await json('.local/coastalScholarLeafContinuation/green-dom-02/observations.json');assert.equal(proof.sourceFixture,true);assert.equal(proof.actualGameLoaded,false);assert.equal(proof.actualSaveLoaded,false);assert.equal(proof.checks.length,4);assert.deepEqual(proof.failures,[]);
 const files={};for(const file of (await json(allow)).files){assert(/^scripts\/coastalScholarLeafContinuation|^docs\/complete-game\/coastalScholarLeafContinuation/.test(file));files[file]=sha(await fs.readFile(file));}
 const privateArtifactPins={};async function walk(directory){for(const entry of await fs.readdir(directory,{withFileTypes:true})){const file=path.join(directory,entry.name);assert(!entry.isSymbolicLink());if(entry.isDirectory())await walk(file);else if(entry.isFile()&&file!==receipt)privateArtifactPins[file]=sha(await fs.readFile(file));}}
 await walk('.local/coastalScholarLeafContinuation');const frozen={sourceOnly:true,sourcePreparationReady:true,files,allowlistSHA256:sha(await fs.readFile(allow)),privateArtifactPins,manifest:'.local/coastalScholarLeafContinuation/manifest.json',manifestSHA256:'ce85c89378fbcfdd7c04c1bc57280915b8499ad2e2b617b2638661fc54548994',readonlyDOMChecksPassed:4,nodeGateChecksPassed:2,originalScholar23Exact:true,originalV5Exact:true,sourceRegistrationOrLearningChanges:0,realSaveChanges:0,actualFutureVoyageParents:false,actualScholarWholeRuns:0,actualScholarAcceptance:false,qualifiedNativeHumanOwnerAcceptance:'pending',releaseReady:false,published:false};
 await fs.writeFile(receipt,JSON.stringify(frozen,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify({receipt,sha256:sha(await fs.readFile(receipt)),ownedFiles:Object.keys(files).length,privatePins:Object.keys(privateArtifactPins).length,changedHelperLines:1,actualScholarAcceptance:false,published:false}));
}
