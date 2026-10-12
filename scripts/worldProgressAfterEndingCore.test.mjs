import test from 'node:test';
import assert from 'node:assert/strict';
import {baseline,sourceKernel,sha} from './worldProgressAfterEndingSources.mjs';
import {cloudContinuityDecode,cloudContinuityEncode} from '../src/services/cloudContinuityPolicy.js';

await baseline();
for(const schema of['nativeEnding300','afterEndingLife304'])await test('exact supplied '+schema+' save schema preserves all normal bytes without awarding state',async()=>{
  const source=await sourceKernel(schema),k=source.kernel;
  const data={opening:{profile:'reader',words:{retained:{ar:'كِتَابٌ',count:3}},facts:{},trialHistory:[]},
    oasisJourney:k.freshOasisJourney(),player:{name:'Existing learner',level:4},inventory:{items:[{id:'earned-record',quantity:2}]},stats:{totalPlayTime:317}};
  if(schema==='afterEndingLife304')data.continuingLife=k.freshContinuingLife('normal','reader');
  const raw=JSON.stringify({mode:'normal',version:1,timestamp:123,data:cloudContinuityEncode(data)});
  const create=source.createWorldProgressAfterEndingPolicy||k.createWorldProgressAfterEndingPolicy;
  const policy=await create({schema}),prepared=await policy.prepare(raw,{confirmed:true});
  assert.equal(prepared.original,raw);assert.equal(prepared.receipt.originalSHA256,sha(raw));
  assert.equal(prepared.receipt.schema,schema+'-v1');
  assert.equal(prepared.receipt.delta,'none');assert.equal(prepared.receipt.earnedStateAdded,false);
  assert.deepEqual(cloudContinuityDecode(JSON.parse(prepared.payload).data),data);
  assert.deepEqual(k.readBackup(prepared.payload).data,data);
  const plan=await policy.plan(prepared.payload),restored=await policy.assemble(plan.manifest,plan.chunks);
  assert.equal(restored,policy.project(prepared.payload));assert.equal(plan.manifest.progressSchema.sourceOnly,true);
  assert.equal(source.actualApplied,false);assert.equal(source.actualClientAcceptance,false);
});
