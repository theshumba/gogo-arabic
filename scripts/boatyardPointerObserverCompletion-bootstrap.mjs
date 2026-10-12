// Exact failed Letters12 and frozen source parents, with no game or whole allocation.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),OUT='.local/boatyardPointerObserverCompletion';
export const read=file=>fs.readFile(path.resolve(ROOT,file)),sha=bytes=>createHash('sha256').update(bytes).digest('hex');
export const V12={path:'.local/boatyardPointerStabilityContinuation/preparation12-closed/manifest.json',sha256:'2c6113250688025a04bb7139dd613b6d4159a770e55fab38827c811661c34ec3'};
export const V12_READY={path:'.local/boatyardPointerStabilityContinuation/ready-source-hashes.json',sha256:'d47ebc9fb208f882b9a8263f50fb9092255fcef9bf0693231a94eba2c0de48ba'};
export const V12_RUNTIME={path:'scripts/boatyardPointerStabilityContinuation.mjs',sha256:'caf7b1bee217a347cb4d986c209504f780f5761001aa270a2d746d090cec7b14'};
export const FAILED_NAMESPACE='.local/complete-game-evidence/guided-boatyard-v12-letters-20261012T080318Z',FAILED_OUTPUT='.local/guidedBoatyard/runs/letters-three-piece-v12-20261012T080318Z';
export const FAILED_CHILD={path:FAILED_NAMESPACE+'/actual-letters-whole-process.json',sha256:'a4ab536948a8a8b9e581c15a599dd4a5d010166cfa336c5af5685470cfd326c4'};
export const FAILED_OPERATIONS={path:FAILED_OUTPUT+'/actual-pointer-stability-operations.json',sha256:'f79dca565fc4e2110633ee9539806243b9bc765ad638018eff9db54f5ade8492'};
export async function capacity(extra=0){const s=await fs.statfs(ROOT,{bigint:true});assert(s.bavail*s.bsize>=1610612736n+BigInt(extra),'Keep 1.5 GiB reserve');}
export async function pin(row){const absolute=path.resolve(ROOT,row.path);assert(absolute.startsWith(ROOT+path.sep));const s=await fs.lstat(absolute);assert(s.isFile()&&!s.isSymbolicLink()&&s.nlink===1);assert.equal(await fs.realpath(absolute),absolute);const b=await read(row.path);assert.equal(sha(b),row.sha256,row.path);return b;}
export async function writeJSON(file,value){await fs.mkdir(path.dirname(path.join(ROOT,file)),{recursive:true});await fs.writeFile(path.join(ROOT,file),JSON.stringify(value,null,2)+'\n',{flag:'wx'});}
export async function protectedInputs(){await capacity();const b=await pin({path:OUT+'/protected-before.json',sha256:'915b4e94c09704b1b97c25fc8f1791293a5a7c3229e908e316c020e534c9612f'}),p=JSON.parse(b);for(const[file,h]of Object.entries(p.pins))await pin({path:file,sha256:h});return p;}
export async function bootstrap(){
 await capacity(1048576);await assert.rejects(fs.access(path.join(ROOT,OUT+'/protected-before.json')));
 const ready=JSON.parse(await pin(V12_READY)),m=JSON.parse(await pin(V12));await pin(V12_RUNTIME);assert.equal(m.version,12);assert.equal(m.rows.length,4);
 const pins={[V12.path]:V12.sha256,[V12_READY.path]:V12_READY.sha256,...ready.files,...ready.privateArtifactPins,...m.executables,...m.runtimeProvenancePins};
 for(const row of m.rows)for(const[file,h]of [[row.file,row.originalSHA256],[row.retained,row.originalSHA256],[row.candidate,row.loadedSHA256]])pins[file]=h;
 const failedFiles=[FAILED_CHILD.path,FAILED_NAMESPACE+'/actual-letters-whole-process.json.started.json',FAILED_NAMESPACE+'/actual-letters-whole.log',FAILED_NAMESPACE+'/resumed-20261012T144154Z/actual-whole-final-tool.json',FAILED_OPERATIONS.path,FAILED_OUTPUT+'/actual-canvas-admission-attempts.json',FAILED_OUTPUT+'/continuation-error.txt',FAILED_OUTPUT+'/exit-code.txt'];
 for(const file of failedFiles)pins[file]=sha(await read(file));
 const child=JSON.parse(await pin(FAILED_CHILD)),tool=JSON.parse(await read(failedFiles[3])),operations=JSON.parse(await pin(FAILED_OPERATIONS)),last=operations.at(-1);
 assert.equal(child.actualExitCode,1);assert.equal(child.actualChildPID,19354);assert.equal(child.scriptSHA256,m.executables['scripts/boatyardPointerStabilityContinuationFirefox.mjs']);assert.equal(child.scriptSHA256After,child.scriptSHA256);assert.equal(child.rawLogSHA256,pins[failedFiles[2]]);assert.equal(child.actualSignal,null);assert.equal(child.launchError,null);assert.equal(tool.chunk_id,'cdd393');assert.equal(tool.exit_code,1);assert.equal(tool.session_id,undefined);
 assert.equal(last.operation,12);assert.equal(last.status,'error');assert.equal(last.attempts.length,1);assert.equal(last.attempts[0].status,'delivered');assert.equal(last.attempts[0].forced,false);assert.equal(last.retryCount,0);assert.equal(last.finalLearningSHA256,last.beforeLearningSHA256);assert.deepEqual(last.finalPose,last.beforePose);assert(last.finalFrame.observedEvents.some(e=>e.trusted&&e.tag==='CANVAS'));assert.equal(last.observerCleanupError.message,'Read-only pointer sample exceeded its bounded admission wait');
 for(const[file,h]of Object.entries(pins))await pin({path:file,sha256:h});
 await writeJSON(OUT+'/protected-before.json',{schemaVersion:1,sourceOnly:true,pins,failedFiles,failedActualTool:'cdd393',failedActualChildPID:19354,actualFailedOperation:12,deliveredPointerRecordedMilliseconds:last.attempts[0].elapsedMilliseconds,deliveredPointerUTCDeltaMilliseconds:Date.parse(last.attempts[0].finishedAtUTC)-Date.parse(last.attempts[0].startedAtUTC),actualFailure:'separate passive observer removal read exceeded1000ms after final frame and unchanged pose/learning were observed',actualHistoricalPerformanceCauseEstablished:false,failedWholeStillIneligible:true,originalClickMilliseconds:1500,readMilliseconds:1000,operationMilliseconds:6000,maximumAttempts:2,actualWholeJourney:false,actualBuild:false,actualGameBrowser:false,published:false});
 return{output:OUT,protectedPins:Object.keys(pins).length,protectedSHA256:sha(await read(OUT+'/protected-before.json')),failedTool:'cdd393',failedChild:19354,sourceOnly:true,actualWholeJourney:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(await bootstrap()));
