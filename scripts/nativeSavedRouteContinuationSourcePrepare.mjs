// One sparse product source correction. No shared application, build, save or browser.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {ROOT,sha,pin,ACCESS,ACCESS_SHA,BASE_COHORT,BASELINE,nativeSavedRouteContinuationCandidate} from './nativeSavedRouteContinuationCore.mjs';
const cohort=JSON.parse(await pin(BASE_COHORT));
await pin(BASELINE);
const beforePath=path.join(cohort.sourceRoot,ACCESS),original=await pin({path:beforePath,sha256:ACCESS_SHA});
assert.equal(sha(await fs.readFile(path.join(ROOT,ACCESS))),ACCESS_SHA);
const {candidate,edits}=nativeSavedRouteContinuationCandidate(original.toString());
const destination='.local/nativeSavedRouteContinuation/candidates/'+ACCESS,bytes=Buffer.from(candidate);
await fs.mkdir(path.dirname(path.join(ROOT,destination)),{recursive:true});
await fs.writeFile(path.join(ROOT,destination),bytes,{flag:'wx'});
const failedOutput='.local/nativeStreamingApplication/runs/native-settlement-lifecycle-reader-lifecycle-20261012T045735Z/result.json';
const failedProcess='.local/complete-game-evidence/native-lifecycle-await-reader-20261012T045725Z/actual-native-lifecycle-whole-process.json';
const failedTool='.local/complete-game-evidence/native-lifecycle-await-reader-20261012T045725Z/actual-native-lifecycle-whole-tool-terminal.json';
const protectedPins={};
for(const file of [BASE_COHORT.path,BASELINE.path,ACCESS,beforePath,failedOutput,failedProcess,failedTool])protectedPins[file]=sha(await fs.readFile(path.join(ROOT,file)));
const result=JSON.parse(await fs.readFile(path.join(ROOT,failedOutput))),process=JSON.parse(await fs.readFile(path.join(ROOT,failedProcess))),tool=JSON.parse(await fs.readFile(path.join(ROOT,failedTool)));
assert.equal(result.actualInstalled,true);assert.equal(result.actualOffline,false);assert.equal(process.actualExitCode,1);assert.equal(tool.exit_code,1);
assert.equal(result.failures.at(-1).phase,'cold-online-retry');
const proposal={schemaVersion:1,sourceOnly:true,baseCompiledCohort:BASE_COHORT,sourceRow:{file:ACCESS,beforePath,beforeSHA256:ACCESS_SHA,candidate:destination,afterSHA256:sha(bytes),edits,applied:false},protectedPins,actualFailedWhole:{output:failedOutput,process:failedProcess,terminal:failedTool,actualChildPID:process.actualChildPID,actualInstalled:true,actualWholeAcceptance:false},sourcePreparationReady:false,sharedApplicationExecuted:false,actualPrivateCompiled:false,browserLaunches:0,learningWrites:false,clockChanges:false,published:false};
const file='.local/nativeSavedRouteContinuation/source-proposal.json';
await fs.writeFile(path.join(ROOT,file),JSON.stringify(proposal,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({proposal:file,sha256:sha(await fs.readFile(path.join(ROOT,file))),beforeSHA256:ACCESS_SHA,afterSHA256:proposal.sourceRow.afterSHA256,sourceOnly:true,actualPrivateCompiled:false,published:false}));

