// Root-only private source application. Importing this file does not apply or compile anything.
import fs from 'node:fs/promises';
import {constants} from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {nativeRestoreIntegrationRoot as ROOT,nativeRestoreIntegrationSHA as sha,nativeRestoreIntegrationCapacity,nativeRestoreIntegrationRetainedSource} from './nativeRestoreIntegrationPrepare.mjs';
import {nativeRestoreIntegrationSourceStart,nativeRestoreIntegrationAdmitSourceStart} from './nativeRestoreIntegrationSourceStart.mjs';
const relative=file=>path.relative(ROOT,file).split(path.sep).join('/');
async function copyTree(from,to){const st=await fs.lstat(from);assert(!st.isSymbolicLink(),from);await nativeRestoreIntegrationCapacity();if(st.isDirectory()){await fs.mkdir(to,{recursive:true});for(const name of await fs.readdir(from))await copyTree(path.join(from,name),path.join(to,name));}else{assert(st.isFile());await fs.mkdir(path.dirname(to),{recursive:true});await fs.copyFile(from,to,constants.COPYFILE_FICLONE);assert.notEqual((await fs.stat(from)).ino,(await fs.stat(to)).ino,'Independent files, not hard links');}}
export async function nativeRestoreIntegrationPrivateSource(name){
 assert(/^[A-Za-z0-9_-]+$/.test(name));await nativeRestoreIntegrationCapacity();
 const baseline=JSON.parse(await fs.readFile(path.join(ROOT,'.local/nativeRestoreIntegration/baseline.json'))),proposalFile='.local/nativeRestoreIntegration/proposal.json',proposalBytes=await fs.readFile(path.join(ROOT,proposalFile)),proposal=JSON.parse(proposalBytes),base=JSON.parse(await fs.readFile(path.join(ROOT,baseline.baseCompiledCohort.path)));
 assert.equal(sha(await fs.readFile(path.join(ROOT,baseline.baseCompiledCohort.path))),baseline.baseCompiledCohort.sha256);
 for(const [f,h] of Object.entries({...baseline.pins,...proposal.inputPins}))assert.equal(sha(await fs.readFile(path.resolve(ROOT,f))),h,f);
 await nativeRestoreIntegrationRetainedSource(proposal);
 const directory=path.join(ROOT,'.local/nativeRestoreIntegration/root-preparations',name),source=path.join(directory,'source'),site=path.join(directory,'site');await assert.rejects(fs.access(directory));
 await fs.mkdir(directory,{recursive:true});await copyTree(path.join(ROOT,base.sourceRoot),source);
 for(const row of proposal.sourceRows){const file=path.join(source,row.file),before=await fs.readFile(file),after=await fs.readFile(path.join(ROOT,row.candidate));assert.equal(sha(before),row.beforeSHA256);assert.equal(sha(after),row.afterSHA256);await fs.writeFile(file,after);}
 const old=JSON.parse(await fs.readFile(path.join(ROOT,'.local/nativeStreamingApplication/preparation01/nativeStreamingApplication-prepared.json'))),configOriginal=await fs.readFile(path.join(ROOT,old.config.path),'utf8'),configFile=path.join(source,'nativeStreamingApplication-vite.config.mjs');
 assert.equal(sha(Buffer.from(configOriginal)),old.config.sha256);const needle='outDir: '+JSON.stringify(path.resolve(ROOT,old.copyRoot))+',';assert.equal(configOriginal.split(needle).length,2);const config=configOriginal.replace(needle,'outDir: '+JSON.stringify(site)+',');await fs.writeFile(configFile,config);
 const oldBeforeBytes=await fs.readFile(path.join(ROOT,base.before)),oldBefore=JSON.parse(oldBeforeBytes),sourceFiles=[],sourceStartTransitions=[],sourceStartDeclaration=await nativeRestoreIntegrationSourceStart(oldBefore);
 for(const row of oldBefore.sourceFiles){const actual=sha(await fs.readFile(path.join(ROOT,row.file))),transition=nativeRestoreIntegrationAdmitSourceStart(row,actual,sourceStartDeclaration);if(transition)sourceStartTransitions.push(transition);sourceFiles.push({...row,sha256:actual});}
 assert.deepEqual(sourceStartTransitions,sourceStartDeclaration.transitions,'Every source-start difference must be exactly the declared committed source-only transition');
 const declarationFile=path.join(directory,'nativeRestoreIntegration-source-start.json');await fs.writeFile(declarationFile,JSON.stringify(sourceStartDeclaration,null,2)+'\n',{flag:'wx'});
 const beforeFile=path.join(directory,'nativeRestoreIntegration-before.json');await fs.writeFile(beforeFile,JSON.stringify({...oldBefore,sourceFiles,retainedOriginalBefore:{path:base.before,sha256:sha(oldBeforeBytes)},sourceStartTransitions,sourceStartDeclaration:{path:relative(declarationFile),sha256:sha(await fs.readFile(declarationFile))},nativeRestoreIntegrationBase:baseline.baseCompiledCohort},null,2)+'\n',{flag:'wx'});
 const adapterInputs=base.adapterInputs.map(row=>{const correction=proposal.sourceRows.find(r=>r.file===row.file);return {...row,path:relative(path.join(source,row.file)),sha256:correction?.afterSHA256||row.sha256};});
 for(const row of proposal.sourceRows)if(!adapterInputs.some(r=>r.file===row.file))adapterInputs.push({file:row.file,path:relative(path.join(source,row.file)),sha256:row.afterSHA256});
 for(const row of adapterInputs)assert.equal(sha(await fs.readFile(path.join(ROOT,row.path))),row.sha256);
 const {worldContentPacksStableJSON}=await import('../src/services/worldContentPacksManifest.js');
 const prepared={...old,sourceRoot:relative(source),copyRoot:relative(site),before:relative(beforeFile),stages:[...old.stages,...proposal.sourceRows.map(row=>({...row,privateApplied:true}))],adapterInputs,rendererSourceCohortSHA256:sha(worldContentPacksStableJSON(adapterInputs.map(({file,sha256})=>({file,sha256})).sort((a,b)=>a.file.localeCompare(b.file)))),config:{path:relative(configFile),sha256:sha(config)},actualPrivateCompiled:false,actualInstalled:false,actualPlayerAcceptance:false,nativeRestoreIntegration:{proposal:{path:proposalFile,sha256:sha(proposalBytes)},baseCompiledCohort:baseline.baseCompiledCohort,sourceRows:proposal.sourceRows,sourceStartDeclaration:{path:relative(declarationFile),sha256:sha(await fs.readFile(declarationFile))},originalRendererInputDigest:base.rendererSourceCohortSHA256,finiteMediaClosureUnchanged:true}};
 assert.deepEqual(prepared.mediaPins,base.mediaPins);assert.equal(prepared.mediaFiles,4035);
 const file=path.join(directory,'nativeStreamingApplication-prepared.json');await fs.writeFile(file,JSON.stringify(prepared,null,2)+'\n',{flag:'wx'});return {prepared:relative(file),sha256:sha(await fs.readFile(file)),sourceRoot:prepared.sourceRoot,copyRoot:prepared.copyRoot,actualPrivateCompiled:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){assert(process.env.NATIVE_RESTORE_ROOT_APPLY==='1','Root explicitly chooses the private preparation name');console.log(JSON.stringify(await nativeRestoreIntegrationPrivateSource(process.argv[2])));}
