// Sparse file preparation only. It does not apply a host, build a game or open a browser.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
export const nativeRestoreIntegrationSHA=bytes=>createHash('sha256').update(bytes).digest('hex');
export const nativeRestoreIntegrationRoot=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const sha=nativeRestoreIntegrationSHA;
export async function nativeRestoreIntegrationCapacity(){const d=await fs.statfs(nativeRestoreIntegrationRoot,{bigint:true});assert(d.bavail*d.bsize>=1610612736n,'Keep the1.5GiB evidence reserve');}
export async function nativeRestoreIntegrationRetainedSource(proposal){
 const bytes=await fs.readFile(proposal.nativeSourceInventory.path);assert.equal(sha(bytes),proposal.nativeSourceInventory.sha256);const inventory=JSON.parse(bytes);let count=0;
 for(const [file,size,hash] of inventory.files)if(file.startsWith(proposal.baseSourceRoot+'/')){const st=await fs.lstat(file);assert(st.isFile()&&!st.isSymbolicLink(),file);assert.equal(st.size,size);assert.equal(sha(await fs.readFile(file)),hash,file);count++;}
 assert(count>4000,'Full retained native source and finite public closure required');return count;
}
export async function nativeRestoreIntegrationPrepare(){
 await nativeRestoreIntegrationCapacity();const out='.local/nativeRestoreIntegration',baseline=JSON.parse(await fs.readFile(out+'/baseline.json'));
 for(const [file,hash] of Object.entries(baseline.pins))assert.equal(sha(await fs.readFile(file)),hash,file);
 const closeFile='.local/guidedBoatyard/preparation4-product-candidate/proposal.json',close=JSON.parse(await fs.readFile(closeFile)),workFile='.local/workSurfaceIntegration/candidate-guards.json',work=JSON.parse(await fs.readFile(workFile));
 assert.equal(close.beforeSHA256,'5adc9a3b9555e4aa70cb070c7bd7cdfa2eafbaac4a4299fb12d867fd24ce0f41');assert.equal(close.afterSHA256,'da879b333826e471c3c0ee118472ef75e1d0c28afa379c6cc7bae2c44256079d');assert.equal(sha(await fs.readFile(close.file)),close.beforeSHA256);assert.equal(sha(await fs.readFile(close.candidate)),close.afterSHA256);
 const closeBefore="if (command === 'close') { this.frozen = false; this.lastInteraction = null; this.refreshFacts(); this.refreshLife(); }",closeAfter="if (command === 'close') { this.frozen = false; this.nextReviewAt = Date.now() + 15000; this.lastInteraction = null; this.refreshFacts(); this.refreshLife(); }";
 const oldMono=await fs.readFile(close.file,'utf8');assert.equal(oldMono.split(closeBefore).length,2);assert.equal(oldMono.replace(closeBefore,closeAfter),await fs.readFile(close.candidate,'utf8'));
 assert.equal(work.beforeSHA256,'5a3a77f8fac02ab9985d637017250d6d9e154f97a97cde3f0677cfcd4143d923');assert.equal(work.candidateSHA256,'60399f154f6202b399be0fb1c07f906362f46a23611b9d0e13d73909903ef3ae');assert.equal(sha(await fs.readFile(work.candidate)),work.candidateSHA256);
 const source=baseline.sourceRoot,sourceRows=[],driverRows=[];
 async function put(file,text,label,driver=false){const beforePath=driver?file:source+'/'+file,before=await fs.readFile(beforePath),candidate=out+'/candidates/'+file;await fs.mkdir(path.dirname(candidate),{recursive:true});await fs.writeFile(candidate,text,{flag:'wx'});const row={file,beforePath,beforeSHA256:sha(before),candidate,afterSHA256:sha(Buffer.from(text)),label,applied:false};(driver?driverRows:sourceRows).push(row);return row;}
 const saveFile='src/services/applySave.js',save=await fs.readFile(source+'/'+saveFile,'utf8'),route="const destination = opening.started && (!opening.facts.roadOpen || data.oasisLife?.town) && !IS_DEMO ? 'opening' : IS_DEMO && data.demo?.opening && data.oasisLife?.town ? 'opening' : 'game';";
 assert.equal(save.split(route).length,2);await put(saveFile,save.replace(route,"// This finite native edition resumes every supported public save in its native world.\n  const destination = 'opening';"),'Native edition public restore route only; payload/defaults/flush/mode unchanged');
 const sceneFile='src/game/scenes/OpeningScene.js',nativeScene=await fs.readFile(source+'/'+sceneFile,'utf8');assert.equal(sha(Buffer.from(nativeScene)),'ca35e3c64a42fae89fef5b0b4dc56c303ae89b8c3d728ae6a348c0bfaea78e60');assert.equal(nativeScene.split(closeBefore).length,2);
 await put(sceneFile,nativeScene.replace(closeBefore,closeAfter),'V4 one-assignment public Close deferral composed on actual finite native Scene');
 await put(work.target,await fs.readFile(work.candidate,'utf8'),'Exact existing WorkSurface13 supported-item visibility candidate');assert.equal(sourceRows.at(-1).beforeSHA256,work.beforeSHA256);
 let journey=await fs.readFile('scripts/nativeStreamingApplicationJourney.mjs','utf8');
 const unsafe="const v=window.__WORLD_RUNTIME_EVIDENCE__?.nativeView();return v?.lastDraw?.map===v.map.id&&(!map||v.map.id===map)&&!v.motion&&performance.now()-v.lastDraw.monotonicMs<2500;",safe="const v=window?.__WORLD_RUNTIME_EVIDENCE__?.nativeView?.();return Boolean(v?.map?.id&&v.lastDraw?.map===v.map.id&&(!map||v.map.id===map)&&!v.motion&&Number.isFinite(v.lastDraw.monotonicMs)&&performance.now()-v.lastDraw.monotonicMs>=0&&performance.now()-v.lastDraw.monotonicMs<2500);";
 assert.equal(journey.split(unsafe).length,2);journey=journey.replace(unsafe,safe);journey="import {nativeRestoreIntegrationResolveOffer} from './nativeRestoreIntegrationUpdateFlow.mjs';\n"+journey;
 assert.equal(journey.split('backups:[],failures:[]').length,2);journey=journey.replace('backups:[],failures:[]','backups:[],offlineUpdateChoices:[],failures:[]');
 assert.equal(journey.split('const ready=async map=>{').length,2);journey=journey.replace('const ready=async map=>{','const ready=async map=>{await nativeRestoreIntegrationResolveOffer(page,{cohort,baseURL:url.href,evidence:result.offlineUpdateChoices});');
 await put('scripts/nativeStreamingApplicationJourney.mjs',journey,'Safe real native view wait and recorded pinned public offline update choice',true);
 let preflight=await fs.readFile('scripts/nativeStreamingApplicationPreflight.mjs','utf8');
 preflight="import {nativeRestoreIntegrationGuard} from './nativeRestoreIntegrationPreflight.mjs';\n"+preflight;
 const start='export async function nativeStreamingApplicationPreflight(config){';assert.equal(preflight.split(start).length,2);preflight=preflight.replace(start,start+'\n const restore=await nativeRestoreIntegrationGuard(config);');
 const guard="const applied=cohort.adapterInputs.find(input=>input.file===row.file);assert(applied&&applied.sha256===row.afterSHA256,'Actual compiled adapter must match the exact sparse candidate');await worldRuntimeEvidencePinned({path:applied.path,sha256:applied.sha256});";
 assert.equal(preflight.split(guard).length,2);preflight=preflight.replace(guard,"const applied=cohort.adapterInputs.find(input=>input.file===row.file),transition=restore.sourceRows.find(input=>input.file===row.file);if(transition)assert.equal(transition.beforeSHA256,row.afterSHA256,'Exact retained native adapter before the declared sparse correction');assert(applied&&applied.sha256===(transition?.afterSHA256||row.afterSHA256),'Actual compiled adapter must match the original or explicitly declared sparse correction');await worldRuntimeEvidencePinned({path:applied.path,sha256:applied.sha256});");
 await put('scripts/nativeStreamingApplicationPreflight.mjs',preflight,'New exact preflight successor admits only declared native Scene transition; original source guards retained',true);
 const compilerFile='scripts/nativeStreamingApplicationCompile.mjs',compiler=await fs.readFile(compilerFile,'utf8'),compilerBefore="path.join(ROOT,'.local/nativeStreamingApplication',name)",compilerAfter="path.join(ROOT,'.local/nativeRestoreIntegration/root-preparations',name)";assert.equal(compiler.split(compilerBefore).length,2);
 const compilerRow=await put(compilerFile,compiler.replace(compilerBefore,compilerAfter),'Root compiler namespace-only successor; original direct Vite/worker/file/input-digest logic exact',true);driverRows.pop();const toolRows=[compilerRow];
 const extras=[closeFile,close.file,close.candidate,workFile,work.candidate,work.executable],inputPins={};for(const file of extras)inputPins[file]=sha(await fs.readFile(file));
 const nativeOwned=JSON.parse(await fs.readFile('docs/complete-game/nativeStreamingApplicationOwnedFiles.json'));
 const receipt={schema:1,sourceOnly:true,baseCompiledCohort:baseline.baseCompiledCohort,baseSourceRoot:source,nativeSourceInventory:nativeOwned.privateInventory,baseNativeIndex:baseline.nativeIndex,sourceRows,driverRows,toolRows,inputPins,composition:{closeOnlyAssignment:true,targetAtAndFiniteNativeBodyUnchanged:true,legacyMonoSceneNotSubstituted:true,workSurfaceExactExistingCandidate:true,offlineWorkerUpdateDownloadPolicyUnchanged:true,saveCodecAndLoadSaveUnchanged:true,unknownSavedRecordFieldsPreserved:true,ordinaryLegacyRestoreUnchanged:true},actualApplied:false,actualPrivateCompiled:false,actualInstalled:false,actualPlayerAcceptance:false,published:false};
 await nativeRestoreIntegrationRetainedSource(receipt);
 await fs.writeFile(out+'/proposal.json',JSON.stringify(receipt,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify({proposal:out+'/proposal.json',sha256:sha(await fs.readFile(out+'/proposal.json')),sourceRows:sourceRows.map(r=>({file:r.file,before:r.beforeSHA256,after:r.afterSHA256})),driverRows:driverRows.map(r=>({file:r.file,before:r.beforeSHA256,after:r.afterSHA256})),sourceOnly:true,actualPrivateCompiled:false}));return receipt;
}
if(process.argv[1]===new URL(import.meta.url).pathname)await nativeRestoreIntegrationPrepare();
