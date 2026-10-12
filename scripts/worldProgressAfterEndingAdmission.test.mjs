import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {ROOT,OUT,baseline,sourceKernel,assertUnchanged,writeNew} from './worldProgressAfterEndingSources.mjs';

await baseline();
const module=await import('./worldProgressAfterEndingRootBind.mjs').catch(error=>{
  if(error.code!=='ERR_MODULE_NOT_FOUND')throw error;
  return{prepareWorldProgressAfterEndingBinding:async()=>{throw Error('Exact actual-source admission is not implemented');}};
});
for(const schema of['nativeEnding300','afterEndingLife304'])await test('fixture '+schema+' cannot produce an actual source binding or client module',async()=>{
  const request={schemaVersion:1,name:'rejected-'+schema+'-'+process.pid,schema,sourceFixtureOnly:true,actualApplied:true,actualSourceApplicationObserved:true};
  await assert.rejects(module.prepareWorldProgressAfterEndingBinding(request),/fixture|genuine/i);
  await assert.rejects(fs.access(path.join(ROOT,OUT,'root-preparations',request.name)),{code:'ENOENT'});
});
await test('no source-family count override or callback schema can produce a binding',async()=>{
  await assert.rejects(module.prepareWorldProgressAfterEndingBinding({schemaVersion:1,name:'unknown',schema:'future305',maps:305,validators:{journey:value=>value}}),/schema|fields/i);
});
await test('the real binding CLI refuses a labelled source fixture before any application output',async()=>{
  const request={schemaVersion:1,name:'rejected-cli-'+process.pid,schema:'afterEndingLife304',sourceFixtureOnly:true,actualApplied:true};
  const reference=await writeNew(OUT+'/rejected-cli-'+process.pid+'.request.json',request);
  const command=[process.execPath,'--stack-trace-limit=0','scripts/worldProgressAfterEndingRootBind.mjs',reference.path,reference.sha256];
  const child=spawnSync(command[0],command.slice(1),{cwd:ROOT,env:{...process.env,WORLD_PROGRESS_AFTER_ENDING_ROOT_BIND:'1'},encoding:'utf8',timeout:15000,maxBuffer:65536});
  assert.equal(child.status,1);assert.equal(child.signal,null);assert.equal(child.stdout,'');assert(child.stderr.includes('fixture admission is forbidden'));
  await assert.rejects(fs.access(path.join(ROOT,OUT,'root-preparations',request.name)),{code:'ENOENT'});
  await writeNew(OUT+'/rejected-cli-'+process.pid+'.child.json',{sourceOnly:true,sourceFixtureOnly:true,request:reference,actualCommand:command,actualChildPID:child.pid,
    actualExitCode:child.status,actualSignal:child.signal,stdout:child.stdout,stderr:child.stderr,expectedRejection:true,actualOutputCreated:false,actualApplication:false,
    actualClientAcceptance:false,actualServiceAcceptance:false,actualGenuineParent:false,actualGame:false,published:false});
});
await test('both exact schema graphs and all frozen ancestors stay private and unchanged',async()=>{
  for(const schema of['nativeEnding300','afterEndingLife304']){
    const source=await sourceKernel(schema),policy=await source.kernel.createWorldProgressAfterEndingPolicy({schema});
    assert.equal(policy.scope.sourceFixture,true);assert.equal(policy.scope.appliedSource,null);
    assert.equal(source.loadedPins['src/data/oasis/journey.js'].sha256,'06415c8d019498bd66b547b712c036aa89ab6eb4f7c43eafbaaaea09d0568d0e');
    assert.equal(source.loadedPins['src/services/saveManager.js'].sha256,policy.scope.sources.publicBackup.afterSHA256||policy.scope.sources.publicBackup.sha256);
    assert(source.loadedPins['retained:src/data/oasis/journey.js'].retainedOriginal);
  }
  const closed=await assertUnchanged();assert.equal(closed.ownerPins,6);assert.equal(closed.unchanged,true);
});
