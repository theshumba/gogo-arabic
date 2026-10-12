// Root alone allocates a new run, on the actual unchanged Source4.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {ROOT,sha,nativePackStorageContinuationManifest,nativePackStorageContinuationDeclaration,nativeDownloadControlsGuard} from './nativePackStorageContinuationPrepare.mjs';
export async function nativePackStorageContinuationRootPlan(name){
 assert(/^[A-Za-z0-9_-]+$/.test(name));const{m,hash}=await nativePackStorageContinuationManifest(),bytes=await fs.readFile(path.join(ROOT,m.retainedFailedPlan.path));assert.equal(sha(bytes),m.retainedFailedPlan.sha256);const config=JSON.parse(bytes);
 config.output='.local/nativeStreamingApplication/runs/native-settlement-lifecycle-saved-route-download-controls-reader-pack-storage-'+name;config.nativePackStorage=nativePackStorageContinuationDeclaration(m,hash);await nativeDownloadControlsGuard(config);
 const directory=path.join(ROOT,'.local/nativePackStorageContinuation/root-plans',name);await assert.rejects(fs.access(directory));await fs.mkdir(directory,{recursive:true});const file=path.join(directory,'reader-pack-storage-authorized-plan.json');await fs.writeFile(file,JSON.stringify(config,null,2)+'\n',{flag:'wx'});
 return{plan:path.relative(ROOT,file).split(path.sep).join('/'),sha256:sha(await fs.readFile(file)),output:config.output,baseURL:config.baseURL,actualCompiledCohort:config.appliedCohort,rendererChanges:0,actualWholeJourney:false,published:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){assert.equal(process.env.NATIVE_PACK_STORAGE_ROOT_PLAN,'1');assert.equal(process.argv.slice(2).length,1);console.log(JSON.stringify(await nativePackStorageContinuationRootPlan(process.argv[2])));}
