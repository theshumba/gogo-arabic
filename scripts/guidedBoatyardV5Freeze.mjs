// Freeze the new source package and private evidence. Never apply, build or play the game.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {guidedBoatyardAppliedHost,guidedBoatyardSHA as sha,deriveGuidedBoatyardHelperV5} from './guidedBoatyardPrepareV5.mjs';
const read=file=>fs.readFile(file),json=async file=>JSON.parse(await read(file));
const allow='docs/complete-game/guidedBoatyardV5OwnedFiles.json',resources='docs/complete-game/guidedBoatyardV5Resources.json',receipt='.local/guidedBoatyard/diagnosis5/ready-source-hashes.json';
const pins=async map=>{for(const[file,hash]of Object.entries(map))assert.equal(sha(await read(file)),hash,file);};
await guidedBoatyardAppliedHost();const r=await json(resources),baselineBytes=await read(r.protectedBefore.file);assert.equal(sha(baselineBytes),r.protectedBefore.sha256);
for(const row of JSON.parse(baselineBytes).files)assert.equal(sha(await read(row.file)),row.sha256,row.file);
assert.equal(sha(await read(r.manifest)),r.manifestSHA256);const manifest=await json(r.manifest);await pins({...manifest.runtimeProvenancePins,...manifest.executables});
for(const row of manifest.rows){assert.equal(sha(await read(row.file)),row.originalSHA256);assert.equal(sha(await read(row.retained)),row.originalSHA256);assert.equal(sha(await read(row.candidate)),row.loadedSHA256);}
const helper=manifest.rows.find(row=>row.file==='scripts/coastalBoatyardBrowserHelpers.mjs');assert.equal(sha(Buffer.from(deriveGuidedBoatyardHelperV5((await read(helper.file)).toString()).candidate)),helper.loadedSHA256);
if(process.argv.includes('--check')){
 const frozen=await json(receipt);await pins(frozen.files);await pins(frozen.privateArtifactPins);
 console.log(JSON.stringify({ownedFiles:Object.keys(frozen.files).length,privatePins:Object.keys(frozen.privateArtifactPins).length,protectedOriginalFilesExact:r.protectedBefore.files,original182Exact:true,compiled54bdExact:true,sourceOnly:true,actualWholeBoatyardAcceptance:false,published:false}));
}else{
 const space=await fs.statfs('.',{bigint:true});assert(space.bavail*space.bsize>=1610612736n);assert.equal(await fs.stat(receipt).catch(()=>null),null);
 const fixture=await json(r.finalDOMFixtureEvidence);assert.equal(fixture.sourceFixture,true);assert.equal(fixture.actualGameLoaded,false);assert.equal(fixture.actualSaveLoaded,false);assert.equal(fixture.checks.length,13);assert.deepEqual(fixture.failures,[]);
 const files={};for(const file of (await json(allow)).files){assert(/^scripts\/guidedBoatyard(?:ControlsV5|MotionV5|PrepareV5|FirefoxV5|V5)|^docs\/complete-game\/guidedBoatyardV5/.test(file));files[file]=sha(await read(file));}
 const privateArtifactPins={};
 async function walk(directory){for(const entry of await fs.readdir(directory,{withFileTypes:true})){const file=path.join(directory,entry.name);assert(!entry.isSymbolicLink(),'Keep independent regular private evidence');if(entry.isDirectory())await walk(file);else if(entry.isFile()&&file!==receipt)privateArtifactPins[file]=sha(await read(file));}}
 for(const directory of ['.local/guidedBoatyard/preparation5','.local/guidedBoatyard/diagnosis5'])await walk(directory);
 const frozen={sourceOnly:true,sourcePreparationReady:true,files,allowlistSHA256:sha(await read(allow)),privateArtifactPins,manifest:r.manifest,manifestSHA256:r.manifestSHA256,domAndAuthoredMapFixturesPassed:13,actualPlayerParentsCreated:0,originalV1V2V3V4Exact:true,protectedOriginalFilesExact:r.protectedBefore.files,gameCandidateApplied:false,sharedWrites:0,ordinaryBuilds:0,actualWholeBoatyardAcceptance:false,qualifiedNativeHumanOwnerAcceptance:'pending',releaseReady:false,published:false};
 await fs.writeFile(receipt,JSON.stringify(frozen,null,2)+'\n',{flag:'wx'});
 console.log(JSON.stringify({receipt,sha256:sha(await read(receipt)),ownedFiles:Object.keys(files).length,privatePins:Object.keys(privateArtifactPins).length,sourceOnly:true,actualWholeBoatyardAcceptance:false,published:false}));
}
