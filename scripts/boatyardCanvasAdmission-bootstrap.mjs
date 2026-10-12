// Read actual failed inputs and frozen runtime identities. No game/browser/output acceptance.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
export const ROOT=path.resolve(new URL('..',import.meta.url).pathname),OUT='.local/boatyardCanvasAdmission',sha=b=>createHash('sha256').update(b).digest('hex'),read=f=>fs.readFile(path.join(ROOT,f));
export const V9='.local/boatyardTrialFrameContinuation/preparation9/manifest.json',V9_SHA='ebc509877ebb68e44cb7e2e674c6fd38bde6853f952dd7912c770f968672e965';
export const V8='.local/guidedBoatyard/preparation8-guarded-pointer/manifest.json',V8_SHA='5040e6326131275c1bc55c80d6c0afebc8ed5705c2195a39159415b7df8ab92c';
export const FAILED_NAMESPACE='.local/complete-game-evidence/guided-boatyard-v8-beginner-20261012T045608Z',FAILED_OUTPUT='.local/guidedBoatyard/runs/beginner-two-piece-v8-20261012T045608Z';
export async function protectBoatyardCanvasAdmission(){
 const stat=await fs.statfs(ROOT,{bigint:true});assert(stat.bavail*stat.bsize>=1610612736n,'Keep 1.5 GiB reserve');
 const b=JSON.parse(await read(OUT+'/protected-before.json'));for(const[f,h]of Object.entries(b.pins))assert.equal(sha(await read(f)),h,f);return b;
}
export async function bootstrapBoatyardCanvasAdmission(){
 assert.equal(await fs.stat(path.join(ROOT,OUT+'/protected-before.json')).catch(()=>null),null,'Preserve the first actual baseline');
 assert.equal(sha(await read(V9)),V9_SHA);assert.equal(sha(await read(V8)),V8_SHA);
 const v9=JSON.parse(await read(V9)),v8=JSON.parse(await read(V8));assert.equal(v9.version,9);assert.equal(v8.version,8);
 assert.equal(v9.executables['scripts/boatyardTrialFrameContinuationFirefox.mjs'],'b5797fc8e5bff21dd67e089c54800a3d3ef86a35357e037ece5552cecb845012');
 const pins={[V9]:V9_SHA,[V8]:V8_SHA,...v9.runtimeProvenancePins,...v9.executables,...v8.executables};
 for(const row of [...v9.rows,...v8.rows])for(const[f,h]of [[row.file,row.originalSHA256],[row.retained,row.originalSHA256],[row.candidate,row.loadedSHA256]]){if(pins[f])assert.equal(pins[f],h);pins[f]=h;}
 const endingFile='.local/palaceEndingRegistration/palaceEndingRegistration-ready-source-hashes-v2.json';assert.equal(sha(await read(endingFile)),'bf9de8f3038a1fac03bdf236a9288996ce91382112f0a88cf290eb163e344e72');
 const ending=JSON.parse(await read(endingFile));Object.assign(pins,{[endingFile]:sha(await read(endingFile))},ending.files,ending.privateArtifactPins,ending.previousFrozenReceipts);
 const guardFile='.local/guardedBoatyardPointer/ready-source-hashes.json';assert.equal(sha(await read(guardFile)),'91d762751bac730106503dd7b19fced0fb038a6bb39adb8f1981732595e1f247');const guard=JSON.parse(await read(guardFile));Object.assign(pins,{[guardFile]:sha(await read(guardFile))},guard.files,guard.privateArtifactPins);
 const endingBase=JSON.parse(await read('.local/palaceEndingRegistration/composition-baseline.json'));Object.assign(pins,endingBase.pins);
 const inputFiles=[];for(const directory of [FAILED_NAMESPACE,FAILED_OUTPUT])for(const entry of await fs.readdir(path.join(ROOT,directory),{withFileTypes:true})){assert(entry.isFile(),'Retained failed file');const file=directory+'/'+entry.name;pins[file]=sha(await read(file));inputFiles.push(file);}
 for(const file of ['node_modules/playwright/package.json','node_modules/playwright-core/package.json','node_modules/playwright-core/types/types.d.ts','node_modules/playwright-core/lib/coreBundle.js','src/components/Opening/OpeningWorld.jsx','src/components/Opening/OpeningWorld.module.css'])pins[file]=sha(await read(file));
 for(const[f,h]of Object.entries(pins))assert.equal(sha(await read(f)),h,f);
 const terminal=JSON.parse(await read(FAILED_NAMESPACE+'/actual-beginner-whole-tool-terminal.json')),child=JSON.parse(await read(FAILED_NAMESPACE+'/actual-beginner-whole-process.json'));
 assert.equal(terminal.chunk_id,'ea019f');assert.equal(terminal.exit_code,1);assert.equal(terminal.session_id,undefined);assert.equal(child.actualExitCode,1);assert.equal(child.actualChildPID,27291);assert.equal(child.finishedAtUTC,'2026-10-12T05:04:11.637Z');assert.equal(child.sourceAltered,false);assert.equal(child.scriptSHA256After,child.scriptSHA256);assert.equal(child.rawLogSHA256,sha(await fs.readFile(child.rawLog)));
 const failure=(await read(FAILED_OUTPUT+'/failure.txt')).toString();assert(failure.includes('Timeout 1500ms exceeded.'));assert(failure.includes('guardedBoatyardPointer.mjs:24:16'));assert(failure.includes('coastalBoatyardNormalJourney.mjs:32:2'));assert(!failure.includes('intercepts pointer events'));assert(!failure.includes('attempting click action'));
 const evidence={sourceOnly:true,actualRetainedFailedWhole:true,profile:'beginner',version:8,session:74022,actualToolFinal:'ea019f',actualChildPID:27291,actualExitCode:1,failedAt:'initial native walk to coastalBoatyardGate',actualPointRecorded:false,actualHitTargetRecorded:false,actualFailureCauseEstablished:false,notTrialFailure:true,failedInputs:inputFiles,pins,exactV9Manifest:V9,exactV9ManifestSHA256:V9_SHA,exactV9Entry:'scripts/boatyardTrialFrameContinuationFirefox.mjs',exactV9EntrySHA256:v9.executables['scripts/boatyardTrialFrameContinuationFirefox.mjs'],frozenEndingV2Unchanged:true,actualGameLoaded:false,actualWholeRetry:false,sharedWrites:0,published:false};
 await fs.mkdir(path.join(ROOT,OUT),{recursive:true});await fs.writeFile(path.join(ROOT,OUT+'/protected-before.json'),JSON.stringify(evidence,null,2)+'\n',{flag:'wx'});await protectBoatyardCanvasAdmission();
 return{sourceOnly:true,protectedFiles:Object.keys(pins).length,failedInputFiles:inputFiles.length,actualFailureCauseEstablished:false,actualBrowser:false,actualWholeRetry:false,published:false};
}
if(process.argv[1]===new URL(import.meta.url).pathname)console.log(JSON.stringify(await bootstrapBoatyardCanvasAdmission()));
