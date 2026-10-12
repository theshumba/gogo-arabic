// Root-only independent private source preparation. This does not build or launch a game.
import fs from 'node:fs/promises';
import {constants} from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {ROOT,sha,pin,ACCESS,BASE_COHORT,nativeSavedRouteContinuationCandidate} from './nativeSavedRouteContinuationCore.mjs';
import {worldContentPacksStableJSON as stable} from '../src/services/worldContentPacksManifest.js';
const relative=file=>path.relative(ROOT,file).split(path.sep).join('/');
async function capacity(){const s=await fs.statfs(ROOT,{bigint:true});assert(s.bavail*s.bsize>=1610612736n+268435456n,'Keep the1.5GiB reserve during private preparation');}
async function copyTree(from,to,rows){
 const st=await fs.lstat(from);assert(!st.isSymbolicLink(),from);
 if(st.isDirectory()){await fs.mkdir(to,{recursive:true});for(const n of await fs.readdir(from))await copyTree(path.join(from,n),path.join(to,n),rows);}
 else{assert(st.isFile());await fs.mkdir(path.dirname(to),{recursive:true});await fs.copyFile(from,to,constants.COPYFILE_FICLONE);const a=await fs.readFile(from),b=await fs.readFile(to);assert.equal(sha(a),sha(b));assert.notEqual((await fs.stat(from)).ino,(await fs.stat(to)).ino);rows.push({beforePath:relative(from),path:relative(to),sha256:sha(a),bytes:a.length});}
}
export async function nativeSavedRouteContinuationRootPrepare(name){
 assert(/^root-native-saved-route-[A-Za-z0-9_-]+$/.test(name));await capacity();
 const base=JSON.parse(await pin(BASE_COHORT)),proposalFile='.local/nativeSavedRouteContinuation/source-proposal.json',proposalBytes=await pin({path:proposalFile,sha256:'50bb6eb0da530199ccb833b377c84f4165abae8d5b08f61e95e6755b7036b9a2'}),proposal=JSON.parse(proposalBytes),row=proposal.sourceRow;
 for(const [f,h]of Object.entries(proposal.protectedPins))await pin({path:f,sha256:h});
 const original=await pin({path:row.beforePath,sha256:row.beforeSHA256}),candidate=await pin({path:row.candidate,sha256:row.afterSHA256});
 assert.equal(nativeSavedRouteContinuationCandidate(original.toString()).candidate,candidate.toString());
 const baseDirectory=path.dirname(BASE_COHORT.path),preparedFile=baseDirectory+'/nativeStreamingApplication-prepared.json',old=JSON.parse(await fs.readFile(path.join(ROOT,preparedFile)));
 assert.equal(old.sourceRoot,base.sourceRoot);assert.equal(old.copyRoot,base.copyRoot);assert.deepEqual(old.adapterInputs,base.adapterInputs);
 for(const input of base.adapterInputs)await pin({path:input.path,sha256:input.sha256});
 const beforeBytes=await fs.readFile(path.join(ROOT,base.before)),before=JSON.parse(beforeBytes);
 for(const input of before.sourceFiles)await pin({path:input.file,sha256:input.sha256});
 for(const input of before.transactionRows)await pin({path:input.file,sha256:input.sha256});
 for(const [f,h]of Object.entries(before.ownerPins))await pin({path:f,sha256:h});
 const directory=path.join(ROOT,'.local/nativeRestoreIntegration/root-preparations',name),source=path.join(directory,'source'),site=path.join(directory,'site');await assert.rejects(fs.access(directory));
 const copied=[];await fs.mkdir(directory,{recursive:true});await copyTree(path.join(ROOT,base.sourceRoot),source,copied);await capacity();
 assert(copied.length>4000);
 const accessFile=path.join(source,ACCESS);assert.equal(sha(await fs.readFile(accessFile)),row.beforeSHA256);await fs.writeFile(accessFile,candidate);
 const configOriginal=await pin(base.config),configFile=path.join(source,'nativeStreamingApplication-vite.config.mjs'),needle='outDir: '+JSON.stringify(path.resolve(ROOT,base.copyRoot))+',';
 assert.equal(configOriginal.toString().split(needle).length,2);const config=configOriginal.toString().replace(needle,'outDir: '+JSON.stringify(site)+',');await fs.writeFile(configFile,config);
 const changedFiles=new Set([ACCESS,'nativeStreamingApplication-vite.config.mjs']);
 for(const input of copied){const file=path.relative(source,path.join(ROOT,input.path)).split(path.sep).join('/');if(!changedFiles.has(file))assert.equal(sha(await fs.readFile(path.join(ROOT,input.path))),input.sha256,file);}
 const copiedFile=path.join(directory,'nativeSavedRouteContinuation-copied-source.json');await fs.writeFile(copiedFile,JSON.stringify({schemaVersion:1,baseCompiledCohort:BASE_COHORT,copiedSourceFiles:copied,exactExceptions:[{file:ACCESS,beforeSHA256:row.beforeSHA256,afterSHA256:row.afterSHA256},{file:'nativeStreamingApplication-vite.config.mjs',beforeSHA256:base.config.sha256,afterSHA256:sha(Buffer.from(config))}],independentCopies:true,sourceOnly:true,published:false},null,2)+'\n',{flag:'wx'});
 const beforeFile=path.join(directory,'nativeSavedRouteContinuation-before.json');await fs.writeFile(beforeFile,JSON.stringify({...before,nativeSavedRouteContinuationRetainedBefore:{path:base.before,sha256:sha(beforeBytes)}},null,2)+'\n',{flag:'wx'});
 const adapterInputs=base.adapterInputs.map(input=>({...input,path:relative(path.join(source,input.file)),sha256:input.file===ACCESS?row.afterSHA256:input.sha256}));
 if(!adapterInputs.some(input=>input.file===ACCESS))adapterInputs.push({file:ACCESS,path:relative(accessFile),sha256:row.afterSHA256});
 assert.equal(adapterInputs.length,11);
 for(const input of adapterInputs)await pin({path:input.path,sha256:input.sha256});
 const extra={sourceProposal:{path:proposalFile,sha256:sha(proposalBytes)},baseCompiledCohort:BASE_COHORT,sourceRow:row,copiedSourceInventory:{path:relative(copiedFile),sha256:sha(await fs.readFile(copiedFile))},originalRendererInputDigest:base.rendererSourceCohortSHA256,finiteMediaClosureUnchanged:true,retainedNativeRestoreSourceRowsExact:true,actualRootPrivatePreparation:true};
 const prepared={...old,sourceRoot:relative(source),copyRoot:relative(site),before:relative(beforeFile),stages:[...old.stages,{...row,privateApplied:true}],adapterInputs,rendererSourceCohortSHA256:sha(stable(adapterInputs.map(({file,sha256})=>({file,sha256})).sort((a,b)=>a.file.localeCompare(b.file)))),config:{path:relative(configFile),sha256:sha(Buffer.from(config))},actualPrivateCompiled:false,actualInstalled:false,actualPlayerAcceptance:false,sourceOnly:true,nativeSavedRouteContinuation:extra};
 assert.deepEqual(prepared.mediaPins,base.mediaPins);assert.deepEqual(prepared.nativeRestoreIntegration,base.nativeRestoreIntegration);assert.equal(prepared.mediaFiles,4035);
 const file=path.join(directory,'nativeStreamingApplication-prepared.json');await fs.writeFile(file,JSON.stringify(prepared,null,2)+'\n',{flag:'wx'});await capacity();
 return{prepared:relative(file),sha256:sha(await fs.readFile(file)),sourceRoot:prepared.sourceRoot,copyRoot:prepared.copyRoot,sourceFilesCopied:copied.length,declaredSparseProductFiles:1,retainedNativeRestoreSourceRows:3,adapterInputs:11,actualPrivateCompiled:false,sharedWrites:false,browserLaunches:0,published:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){assert.equal(process.env.NATIVE_SAVED_ROUTE_ROOT_PREPARE,'1');console.log(JSON.stringify(await nativeSavedRouteContinuationRootPrepare(process.argv[2])));}

