// Freeze the independently prepared source packet. No game, cohort or application is run.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {v10Protected,NS,V9_READY,V10_READY,ENDING_READY} from './coastalPlayedV10Admission-baseline.mjs';
import {V10_ROOT as ROOT,v10Bytes as bytes,v10SHA as sha,v10Regular as regular,v10Space as space,verifyV10Frozen,v10Policy,v10ExecutablePins} from './coastalPlayedV10Admission-core.mjs';
import * as p from './coastalPlayedV10Admission-policy.mjs';

const allow='docs/complete-game/coastalPlayedV10AdmissionOwnedFiles.json';
const inventory='docs/complete-game/coastalPlayedV10AdmissionInventory.json';
const resourcesFile='docs/complete-game/coastalPlayedV10AdmissionResources.json';
const ready=NS+'/coastalPlayedV10Admission-ready-source-hashes.json';
const json=async file=>JSON.parse(await bytes(file));
const write=async(file,value,flag='wx')=>fs.writeFile(path.join(ROOT,file),JSON.stringify(value,null,2)+'\n',{flag});
async function pins(map){for(const [file,hash]of Object.entries(map)){await regular(file);assert.equal(sha(await bytes(file)),hash,file);}}
async function tree(dir){
 const files=[];
 for(const entry of await fs.readdir(path.join(ROOT,dir),{withFileTypes:true})){
  assert(!entry.isSymbolicLink());const file=dir+'/'+entry.name;
  if(entry.isDirectory())files.push(...await tree(file));
  else{assert(entry.isFile());await regular(file);files.push(file);}
 }
 return files.sort();
}
async function terminal(record){
 const child=await json(record.childReceipt),raw=await json(record.toolReceipt);
 assert.equal(raw.chunk_id,record.actualTool);assert.equal(raw.exit_code,0);assert.equal(raw.session_id,undefined);
 if(record.session!==null){const launch=await json(record.launchReceipt);assert.equal(launch.session_id,record.session);assert.equal(launch.chunk_id,record.launchTool);}
 else assert.equal(record.launchReceipt,record.toolReceipt);
 assert.equal(child.cwd,ROOT);assert.equal(child.script,record.script);assert.equal(child.actualChildPID,record.actualChildPID);
 assert.equal(child.actualExitCode,0);assert.equal(child.actualSignal,null);assert.equal(child.launchError,null);
 assert.equal(child.sourceAltered,false);assert.equal(child.published,false);
 assert.equal(child.scriptSHA256,sha(await bytes(child.script)));assert.equal(child.scriptSHA256After,child.scriptSHA256);
 assert.equal(child.rawLog,path.join(ROOT,record.log));assert.equal(child.rawLogSHA256,sha(await bytes(record.log)));
 const started=await json(record.childReceipt+'.started.json');for(const[key,value]of Object.entries(started))assert.deepEqual(child[key],value,key);
 const stdout=JSON.parse(raw.output.trim());assert.deepEqual(stdout,{actualExitCode:0,actualSignal:null,receipt:path.join(ROOT,record.childReceipt),sourceAltered:false,published:false});
 return child;
}

await space();await verifyV10Frozen();const policy=await v10Policy();await v10ExecutablePins();
const protectedState=await v10Protected();assert.equal(Object.keys(protectedState.pins).length,958);
if(process.argv.includes('--check')){
 assert.deepEqual(process.argv.slice(2),['--check']);const r=await json(ready);
 await pins(r.files);await pins(r.privateArtifactPins);await pins(r.previousFrozenReceipts);
 assert.equal(r.sourcePreparationReady,true);assert.equal(r.actualPlayedParents,0);assert.equal(r.actualWholeAcceptance,false);
 assert.equal(r.public.version,6);assert.equal(r.public.relabelledAsV10,false);assert.equal(r.normal.V10.originalClickBudgetMilliseconds,1500);
 const owned=await json(allow),inv=await json(inventory);assert.equal(r.allowlistSHA256,sha(await bytes(allow)));assert.equal(r.inventorySHA256,sha(await bytes(inventory)));
 assert.equal(owned.files.length,Object.keys(r.files).length);assert.equal(inv.privateCount,Object.keys(r.privateArtifactPins).length);
 console.log(JSON.stringify({ownedFiles:Object.keys(r.files).length,privatePins:Object.keys(r.privateArtifactPins).length,sourceOnly:true,sourceContracts:r.sourceContracts.passed,normalVersions:[8,9,10],publicVersion:6,originalClickBudgetMilliseconds:1500,actualWholeAcceptance:false,published:false}));
}else{
 assert.deepEqual(process.argv.slice(2),[]);await assert.rejects(fs.access(path.join(ROOT,ready)));await assert.rejects(fs.access(path.join(ROOT,NS,'cohorts')));
 const owned=await json(allow),resources=await json(resourcesFile);assert.equal(new Set(owned.files).size,owned.files.length);
 for(const file of owned.files)assert(/^(scripts|docs\/complete-game)\/coastalPlayedV10Admission[^/]+$/.test(file));
 const actualOwned=(await fs.readdir(path.join(ROOT,'scripts'))).filter(f=>f.startsWith('coastalPlayedV10Admission')).map(f=>'scripts/'+f).concat((await fs.readdir(path.join(ROOT,'docs/complete-game'))).filter(f=>f.startsWith('coastalPlayedV10Admission')).map(f=>'docs/complete-game/'+f)).sort();
 await assert.rejects(fs.access(path.join(ROOT,inventory)));
 assert.deepEqual(owned.files.filter(file=>file!==inventory).sort(),actualOwned);assert.equal(owned.files.length,24);
 await pins((await json(NS+'/final-source-inputs.json')).files);
 const main=resources.actualSourceTools.finalMain,backup=resources.actualSourceTools.finalBackups;
 await terminal(main);await terminal(backup);
 const log=(await bytes(main.log)).toString();for(const token of ['tests 22','pass 22','fail 0','cancelled 0','skipped 0','todo 0'])assert(log.includes(token),token);
 const observations=await json(resources.finalSourceObservations),backupObservations=await json(resources.finalBackupObservations);
 assert.equal(observations.sourceFixture,true);assert.deepEqual(observations.normalVersions,[8,9,10]);assert.equal(observations.publicVersion,6);
 assert.equal(observations.actualTimingFix,false);assert.equal(observations.actualOriginalCauseEstablished,false);
 for(const row of [observations,backupObservations]){assert.equal(row.sourceOnly,true);assert.equal(row.actualPlayedParents,0);for(const key of ['actualCohort','actualPlan','actualBrowser','actualBuild','published'])assert.equal(row[key],false);assert.equal(row.sharedWrites,0);}
 assert.equal(backupObservations.sourceFixtureOnly,true);assert.equal(backupObservations.passed,2);assert.equal(backupObservations.failed,0);assert.equal(backupObservations.skipped,0);assert.deepEqual(backupObservations.checks.map(row=>row.version),[9,10]);
 const oldRed=await json(resources.retainedFailures.originalV9.toolReceipt),versionRed=await json(resources.retainedFailures.initialVersionBinding.toolReceipt);
 assert.equal(oldRed.exit_code,1);assert.equal(oldRed.chunk_id,'68afbf');assert(oldRed.output.includes('fail 2'));
 assert.equal(versionRed.exit_code,1);assert.equal(versionRed.chunk_id,'101aea');assert(versionRed.output.includes('Missing expected exception.'));
 const oldCore=(await bytes(resources.retainedFailures.initialVersionBinding.originalCore)).toString(),currentCore=(await bytes('scripts/coastalPlayedV10Admission-core.mjs')).toString();
 const exactBinding="assert.equal(g.manifest,manifests[g.version].file,'Observed frame version matches its exact source manifest');assert.equal(g.manifestSHA256,manifests[g.version].sha256);";
 assert.equal(currentCore.split(exactBinding).length,2);assert.equal(currentCore.replace(exactBinding,''),oldCore,'The retained first input differs only by the proved exact source-version binding');
 for(const record of resources.retainedFailures.generatorsWithRawTools){const t=await json(record.toolReceipt);assert.equal(t.exit_code,1);assert.equal(t.chunk_id,record.actualTool);}
 const derivatives=await json(p.V10_DERIVATIVES),parsers=[];
 const parserFiles=[...owned.files.filter(file=>file.endsWith('.mjs')),...derivatives.rows.map(row=>row.candidate)];
 for(const file of parserFiles){const t=spawnSync(process.execPath,['--check',path.join(ROOT,file)],{encoding:'utf8'});assert.equal(t.status,0,t.stderr);assert.equal(t.signal,null);parsers.push({file,sha256:sha(await bytes(file)),language:'JavaScript',actualChildPID:t.pid,actualExitCode:t.status});}
 for(const file of owned.files.filter(file=>file.endsWith('.py'))){const t=spawnSync('python3',['-c',"import ast,pathlib,sys;ast.parse(pathlib.Path(sys.argv[1]).read_text(),filename=sys.argv[1])",path.join(ROOT,file)],{encoding:'utf8'});assert.equal(t.status,0,t.stderr);assert.equal(t.signal,null);parsers.push({file,sha256:sha(await bytes(file)),language:'Python',actualChildPID:t.pid,actualExitCode:t.status,buildersExecuted:false});}
 assert.equal(parsers.length,24);assert.equal(derivatives.rows.length,5);
 const hooks=await json(resources.finalSourceHooks);assert.equal(hooks.sourceOnly,true);assert.equal(hooks.actualParent,false);assert.equal(hooks.actualBrowser,false);assert.equal(new Set(hooks.loaded.map(row=>row.file)).size,5);
 const externalPins={};for(const pin of [policy.genuineArrival,policy.genuineArrival.actualTerminals,...resources.existingActualReaderV8.pins,...resources.existingActualPublicV6.pins]){await regular(pin.file);assert.equal(sha(await bytes(pin.file)),pin.sha256);externalPins[pin.file]=pin.sha256;}
 await write(NS+'/freeze-source-proof.json',{sourceOnly:true,actualFreezeChildPID:process.pid,parsers,protectedPins:958,externalPins,existingActualReaderV8ReadOnlyVerified:true,existingActualPublicV6ReadOnlyVerified:true,newFourRoleParentCreated:false,publicExecutableEquivalence:policy.publicExecutableEquivalence,sourceContracts:{passed:24,main:22,backupCases:2,failed:0,skipped:0,actualMainTool:main.actualTool,actualBackupTool:backup.actualTool},retainedRedTools:['68afbf','101aea'],normal10OriginalClickBudgetMilliseconds:1500,normal10DiagnosticsOnly:true,actualOriginalCanvasCauseEstablished:false,actualTimingOrGuideFix:false,actualBrowser:0,actualBuild:0,actualCohort:false,actualPlan:false,sharedWrites:0,positiveWholeReceiptsCreated:0,published:false});
 const privateFiles={};for(const file of await tree(NS))privateFiles[file]={sha256:sha(await bytes(file)),bytes:(await fs.stat(path.join(ROOT,file))).size};
 const privateArtifactPins=Object.fromEntries(Object.entries(privateFiles).map(([file,row])=>[file,row.sha256])),logicalBytes=Object.values(privateFiles).reduce((sum,row)=>sum+row.bytes,0);
 await write(inventory,{sourceOnly:true,privateFiles,privateCount:Object.keys(privateFiles).length,logicalBytes,heavyCopies:0,sourceFixturesUnearned:true,positivePlayedParents:0,actualCohort:false,actualPlan:false,published:false});
 owned.hashes={};for(const file of owned.files.filter(file=>file!==allow))owned.hashes[file]=sha(await bytes(file));await write(allow,owned,'w');const files={...owned.hashes,[allow]:sha(await bytes(allow))};
 const previousFrozenReceipts=Object.fromEntries([V9_READY,V10_READY,ENDING_READY].map(pin=>[pin.file,pin.sha256]));
 await write(ready,{sourceOnly:true,sourcePreparationReady:true,files,allowlistSHA256:files[allow],inventorySHA256:files[inventory],privateArtifactPins,previousFrozenReceipts,
 normal:{allProfiles:['reader','letters','beginner'],explicitIntegerVersionRequired:true,eligibleVersions:[8,9,10],V8:{manifest:p.V10_NORMAL_V8_MANIFEST,wholeEntry:p.V10_NORMAL_V8_ENTRY,original20AnswerWholeGatesRetained:true},V9:{manifest:p.V10_NORMAL_V9_MANIFEST,wholeEntry:p.V10_NORMAL_V9_ENTRY,ordered20AnswersAnd41CoherentFramesRequired:true,trial11BackupAndFinalPassedHistoryMatchEpoch:true},V10:{manifest:p.V10_NORMAL_MANIFEST,wholeEntry:p.V10_NORMAL_ENTRY,ordered20AnswersAnd41CoherentFramesRequired:true,trial11BackupAndFinalPassedHistoryMatchEpoch:true,readOnlyActualCanvasAttemptTelemetryRequired:true,originalClickBudgetMilliseconds:1500,oneUnchangedGuardCallPerAttemptRequired:true,forcedDelivery:false,noTimingOrGuideCorrection:true}},
 public:{version:6,manifest:p.V10_PUBLIC_MANIFEST,wholeEntry:p.V10_PUBLIC_ENTRY,relabelledAsV10:false,actualSession:48699,actualChildPID:22435,actualClosedTool:'cafc5d'},
 originalRuntimePins:240,originalHostAndFrozenPackagesExact:true,protectedPins:958,policySHA256:p.V10_ADMISSION_POLICY_SHA256,derivativesSHA256:p.V10_DERIVATIVES_SHA256,sourceContracts:{passed:24,main:22,backupCases:2,failed:0,skipped:0,actualMainTool:main.actualTool,actualBackupTool:backup.actualTool},parserChecks:24,actualLoadedSourceOverrides:5,existingActualReaderV8AndPublicV6ReadOnlyValidated:true,oldGuardsRefreshed:0,actualOriginalCanvasCauseEstablished:false,actualTimingOrGuideFix:false,actualWholeAcceptance:false,actualPlayedParents:0,actualCohortCreated:false,actualPlansCreated:false,applicationExecuted:false,sharedWrites:0,browserLaunches:0,network:0,audioPlayback:0,ordinaryBuilds:0,qualifiedNativeHumanOwnerAcceptance:'pending',releaseReady:false,published:false});
 console.log(JSON.stringify({ready,readySHA256:sha(await bytes(ready)),allowlistSHA256:files[allow],inventorySHA256:files[inventory],ownedFiles:Object.keys(files).length,privateFiles:Object.keys(privateFiles).length,logicalBytes,policySHA256:p.V10_ADMISSION_POLICY_SHA256,derivativesSHA256:p.V10_DERIVATIVES_SHA256,parserChecks:24,sourceContracts:24,protectedPins:958,actualWholeAcceptance:false,published:false}));
}
