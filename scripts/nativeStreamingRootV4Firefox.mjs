// One Root-owned native context, isolated from parallel normal player profiles.
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {registerHooks} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const relative=process.env.GOGO_NATIVE_STREAMING_ROOT_PLAN;
assert(relative?.startsWith('.local/nativeStreamingApplication/root-plans/'));
const file=path.resolve(root,relative);assert(file.startsWith(path.join(root,'.local/nativeStreamingApplication/root-plans')+path.sep));
const bytes=await fs.readFile(file);assert.equal(sha(bytes),process.env.GOGO_NATIVE_STREAMING_ROOT_PLAN_SHA256);
const config=JSON.parse(bytes),row=config.rootNodeReviewContinuation;
assert.equal(config.rootSerialLaunchAuthorized,true);assert.equal(row.file,'scripts/guidedBoatyardControlsV2.mjs');
assert.equal(row.originalSHA256,'8cb53e7f69bde4596a7a4f3063cfd3eb6220818cab68e7c423b9d20e5b126f67');
assert.equal(row.loadedSHA256,'c1a738b3e404ec31245d623402a66251e367ee911c8c841416e269847a65579e');
for(const [f,h]of [[row.file,row.originalSHA256],[row.retained,row.originalSHA256],[row.candidate,row.loadedSHA256]])assert.equal(sha(await fs.readFile(path.join(root,f))),h,f);
assert(row.candidate.startsWith('.local/nativeStreamingApplication/root-plans/'));const loaded=[];
const canonical=pathToFileURL(path.join(root,row.file)).href;
const hook=registerHooks({load(url,context,nextLoad){const u=new URL(url);u.search='';u.hash='';if(u.href!==canonical)return nextLoad(url,context);assert.equal(sha(fsSync.readFileSync(path.join(root,row.file))),row.originalSHA256);const candidate=fsSync.readFileSync(path.join(root,row.candidate));assert.equal(sha(candidate),row.loadedSHA256);loaded.push(row);return{format:'module',source:candidate.toString(),shortCircuit:true};}});
try{
 const {runNativeStreamingApplication}=await import('./nativeStreamingApplicationJourney.mjs');
 const result=await runNativeStreamingApplication(config);assert.equal(loaded.length,1);
 const output=path.resolve(root,config.output);assert(output.startsWith(path.join(root,'.local/nativeStreamingApplication/runs/')+path.sep));
 await fs.writeFile(path.join(output,'original-native-driver-result.json'),JSON.stringify(result,null,2)+'\n',{flag:'wx'});
 result.rootNodeContinuation={rootPlan:relative,rootPlanSHA256:sha(bytes),loadedOverrides:loaded,originalCanonicalSourceUnchanged:true,sceneStoreClockWrites:false,creditedLearning:false,parallelProfileIsolation:config.rootParallelProfileIsolation,performanceComparison:'pending independent uncontended baseline'};
 await fs.writeFile(path.join(output,'result.json'),JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify({rootPlan:relative,rootPlanSHA256:sha(bytes),result:config.output+'/result.json',actualJourneyReturned:true,published:false}));
}finally{hook.deregister();}
