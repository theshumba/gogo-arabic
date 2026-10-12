// Freeze only completed source receipts. Never pin the active freezer log or its own ready bytes.
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {ROOT,sha,nativePackStorageContinuationManifest} from './nativePackStorageContinuationPrepare.mjs';
const NS='.local/nativePackStorageContinuation';
const scripts=['Prepare','Firefox','Plan','StorageTests','SourceTests','Freeze','FreezeV3'].map(n=>'scripts/nativePackStorageContinuation'+n+'.mjs');
const historicalDocuments=['Handoff.md','Resources.json','Inventory.json','OwnedFiles.json'].map(n=>'docs/complete-game/nativePackStorageContinuation'+n);
const documents=['HandoffV3.md','ResourcesV3.json','InventoryV3.json','OwnedFilesV3.json'].map(n=>'docs/complete-game/nativePackStorageContinuation'+n);
const filePath=file=>path.join(ROOT,file);
const pin=file=>({path:file,sha256:sha(fsSync.readFileSync(filePath(file)))});
const{m,hash}=await nativePackStorageContinuationManifest();
const processFile=NS+'/source-final-process.json',sourceProcess=JSON.parse(await fs.readFile(filePath(processFile)));
assert.equal(sourceProcess.actualExitCode,0);assert.equal(sourceProcess.actualSignal,null);assert.equal(sourceProcess.sourceAltered,false);
const sourceLog=await fs.readFile(sourceProcess.rawLog,'utf8');assert.match(sourceLog,/tests 11/);assert.match(sourceLog,/pass 11/);assert.match(sourceLog,/fail 0/);assert.match(sourceLog,/skipped 0/);
const actualTool=JSON.parse(await fs.readFile(filePath(NS+'/source-final-tool-terminal.json')));assert.equal(actualTool.exit_code,0);assert.equal(actualTool.chunk_id,'322a38');
const parsers=[];for(const file of[...scripts,...m.rows.map(r=>r.candidate)]){const p=spawnSync(process.execPath,['--check',file],{cwd:ROOT,encoding:'utf8'});assert.equal(p.status,0,p.stderr);parsers.push({file,exitCode:p.status});}
const assets=[];async function walk(directory){for(const e of await fs.readdir(directory,{withFileTypes:true})){const file=path.join(directory,e.name);assert(!e.isSymbolicLink());if(e.isDirectory()){if(e.name==='root-plans'||e.name==='final-actual-receipts')continue;await walk(file);}else{assert(e.isFile());if(e.name==='ready-source-hashes-v3.json'||e.name.startsWith('source-freeze3'))continue;const relative=path.relative(ROOT,file).split(path.sep).join('/'),bytes=await fs.readFile(file);assets.push({path:relative,sha256:sha(bytes),bytes:bytes.length});}}}
await walk(filePath(NS));
assets.sort((a,b)=>a.path.localeCompare(b.path));
const inventory={schemaVersion:1,sourceOnly:true,files:assets,fileCount:assets.length,totalBytes:assets.reduce((a,b)=>a+b.bytes,0),rootMutablePlansAndActiveFreezeExcluded:true,actualWholeAcceptance:false,published:false};
await fs.writeFile(filePath(documents[2]),JSON.stringify(inventory,null,2)+'\n',{flag:'wx'});
const resources={sourceOnly:true,manifest:{path:NS+'/manifest-v3.json',sha256:hash},sourceTests:11,skipped:0,actualSourceProcess:pin(processFile),actualSourceLog:pin(NS+'/source-final.log'),actualSourceTool:pin(NS+'/source-final-tool-terminal.json'),actualToolChunk:'322a38',actualSourceExitCode:0,parserChecks:parsers,storageFixture:'Installed exact adapter and fake-indexeddb; no actual offline/player record',retainedRealFailure:m.failedPins,actualRawRecordCaptured:false,sparseJourneyReadEdits:1,productOrLearningChanges:0,actualBuild:0,actualWhole:0,qualifiedNativeHumanOwnerAcceptance:'pending',releaseReady:false,published:false};
await fs.writeFile(filePath(documents[1]),JSON.stringify(resources,null,2)+'\n',{flag:'wx'});
const allowlist=[...scripts,...historicalDocuments,...documents],hashes={};for(const file of allowlist.filter(f=>f!==documents[3]))hashes[file]=sha(await fs.readFile(filePath(file)));
await fs.writeFile(filePath(documents[3]),JSON.stringify({schemaVersion:1,sourceOnly:true,allowlist,sha256:hashes,selfHashOmitted:true,privateAndRootRecordsExcluded:true,actualWholeAcceptance:false,published:false},null,2)+'\n',{flag:'wx'});
const files={};for(const file of allowlist)files[file]=sha(await fs.readFile(filePath(file)));
const ready={schemaVersion:1,sourceOnly:true,sourcePreparationReady:true,retainedFirstReadyInadmissible:true,files,privateArtifactPins:Object.fromEntries(assets.map(a=>[a.path,a.sha256])),manifest:{path:NS+'/manifest-v3.json',sha256:hash},actualSourceProcess:pin(processFile),actualSourceTool:pin(NS+'/source-final-tool-terminal.json'),sourceTests:11,skipped:0,parserChecks:parsers.length,unchangedSource4:true,actualWholeJourney:false,actualOffline:false,actualPlayerAcceptance:false,qualifiedNativeHumanOwnerAcceptance:'pending',releaseReady:false,published:false};
await fs.writeFile(filePath(NS+'/ready-source-hashes-v3.json'),JSON.stringify(ready,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({ready:NS+'/ready-source-hashes-v3.json',sha256:sha(await fs.readFile(filePath(NS+'/ready-source-hashes-v3.json'))),sourceFiles:allowlist.length,privateFiles:assets.length,privateBytes:inventory.totalBytes,sourceTests:11,parserChecks:parsers.length,actualWholeJourney:false,published:false}));

