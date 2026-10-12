import test from 'node:test';
import assert from 'node:assert/strict';
import {sourceKernel,baseline} from './worldProgressAfterEndingSources.mjs';
import {rawBackup,completeEndingFixture} from './worldProgressAfterEndingFixtures.mjs';

await baseline();
const source=await sourceKernel('afterEndingLife304'),k=source.kernel;
const policy=await k.createWorldProgressAfterEndingPolicy({schema:'afterEndingLife304'});
const fresh=()=>({opening:{profile:'reader',facts:{},words:{},trialHistory:[]},oasisJourney:k.freshOasisJourney(),continuingLife:k.freshContinuingLife('normal','reader')});
for(const page of k.PALACE_ENDING_PAGES.slice(0,6))await test('unearned old manuscript flag is refused '+page,async()=>{
  const data=fresh();data.oasisJourney.campaign.met=[page];data.oasisJourney.campaign.pages=[page];
  await assert.rejects(policy.prepare(rawBackup(data),{confirmed:true}),/earned|page|manuscript/i);
});
await test('unknown meaningful slices, journey fields and life keys cannot be silently dropped',async()=>{
  for(const change of[d=>d.futureWorld={earned:true},d=>d.oasisJourney.futureWorld={earned:true},d=>d.continuingLife.futureActivity={earned:true}]){
    const data=fresh();change(data);await assert.rejects(policy.prepare(rawBackup(data),{confirmed:true}));
  }
});
await test('meaningful life before the real ending is refused even when event replay is valid',async()=>{
  const data=fresh();assert(k.applyContinuingLife(data.continuingLife,{type:'hear',path:'home',line:'clHomeQuestion',revision:0},data));
  await assert.rejects(policy.prepare(rawBackup(data),{confirmed:true}),/earned eight pages|played ending/);
});
await test('an exact normal completed ending and replayed life retain eight pages and every original field',async()=>{
  const fixture=await completeEndingFixture(k),data=fixture.data;data.continuingLife=k.freshContinuingLife('normal','reader');
  assert(k.applyContinuingLife(data.continuingLife,{type:'hear',path:'home',line:'clHomeQuestion',revision:0},data));
  const before=structuredClone(data);const result=await policy.prepare(rawBackup(data),{confirmed:true});
  assert.deepEqual(k.readBackup(result.payload).data,before);assert.equal(result.receipt.sourceOnly,true);
  assert.equal(data.oasisJourney.campaign.pages.length,8);assert.equal(data.oasisJourney.palaceEnding.phase,'complete');
  assert.equal(data.continuingLife.events.length,1);assert.equal(data.continuingLife.revision,1);
  assert.equal(fixture.actualEndingPlayed,false);assert.equal(fixture.actualGenuineParent,false);
});
await test('forged scholar, page and ending records reject without a snapshot',async()=>{
  const{data:base}=await completeEndingFixture(k);base.continuingLife=k.freshContinuingLife('normal','reader');
  for(const change of[d=>d.oasisJourney.palaceScholar.pageReceipt.trialId='different-trial',d=>d.opening.trialHistory=d.opening.trialHistory.filter(t=>t.district!=='palaceMaster'),d=>d.oasisJourney.campaign.pages.reverse(),d=>d.oasisJourney.palaceEnding.receipts[0].demo=true,d=>d.oasisJourney.campaign.ending.pagesObserved.reverse()]){
    const data=structuredClone(base);change(data);await assert.rejects(policy.prepare(rawBackup(data),{confirmed:true}));
  }
});
await test('schema changes and demo uploads have no optional count or validator escape',async()=>{
  await assert.rejects(k.createWorldProgressAfterEndingPolicy({schema:'future305',targetMaps:305,validators:{validateOasisJourney:v=>v}}));
  const native=await k.createWorldProgressAfterEndingPolicy({schema:'nativeEnding300'});
  await assert.rejects(native.prepare(rawBackup(fresh()),{confirmed:true}));
  const prepared=await policy.prepare(rawBackup(fresh()),{confirmed:true});
  await assert.rejects(native.plan(prepared.payload));
  await assert.rejects(policy.plan(prepared.payload,{mode:'demo'}));
  const demo=JSON.parse(rawBackup(fresh()));demo.mode='demo';await assert.rejects(policy.prepare(JSON.stringify(demo),{confirmed:true}));
});
