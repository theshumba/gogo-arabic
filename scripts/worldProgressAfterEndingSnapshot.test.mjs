import test from 'node:test';
import assert from 'node:assert/strict';
import {sourceKernel,baseline,read,sha} from './worldProgressAfterEndingSources.mjs';
import {rawBackup} from './worldProgressAfterEndingFixtures.mjs';
import {worldProgressMigrationHistoricalProject} from '../src/services/worldProgressMigrationPolicy.js';
import {cloudContinuityDecode,cloudContinuityEncode} from '../src/services/cloudContinuityPolicy.js';

await baseline();const source=await sourceKernel('nativeEnding300'),k=source.kernel,policy=await k.createWorldProgressAfterEndingPolicy({schema:'nativeEnding300'});
const data=()=>({opening:{profile:'letters',facts:{},words:{retained:{ar:'بَيْتٌ'}},trialHistory:[]},oasisJourney:k.freshOasisJourney(),player:{name:'Retained player',level:3},inventory:{items:[{id:'earned',quantity:2}]}});
await test('an actual retained historical backup keeps its immutable whole comparison and public validation',async()=>{
  const file='.local/complete-game-evidence/coastal-arrival-delivery-reruns/resumed-after-checkpoint-d9a1b01-20261011T111358Z/evidence/gogo-coastal-arrival-reader-warehouse-first/actual-coastal-arrival-backup.json';
  const raw=(await read(file)).toString(),digest=sha(raw),expected=worldProgressMigrationHistoricalProject(raw);
  assert.equal(sha(expected),'0e57ac0ecfb7d40b51b7d47e2b54585a78858deb25d733f3695e0032c3f2eb8b');
  assert.equal(policy.compare(raw),expected);assert.deepEqual(policy.validatePublicBackup(raw),cloudContinuityDecode(JSON.parse(raw).data));
  await assert.rejects(policy.prepare(raw,{confirmed:true}),/canonical|exact|ending/);assert.equal(sha(await read(file)),digest);
});
await test('prepared ending snapshots are idempotent and keep all normal fields outside frozen transient exclusions',async()=>{
  const root=data();root._persist={rehydrated:true};root.inventory._persist={version:0};root.demo={normalAward:false};root.ui={open:true};
  const raw=rawBackup(root),first=await policy.prepare(raw,{confirmed:true}),second=await policy.prepare(first.payload,{confirmed:true});
  assert.equal(second.payload,first.payload);assert.equal(second.receipt.idempotent,true);assert.equal(first.original,raw);
  assert.deepEqual(cloudContinuityDecode(JSON.parse(first.payload).data),root);
  const projected=cloudContinuityDecode(JSON.parse(policy.project(first.payload)).data);assert(!Object.hasOwn(projected,'ui'));assert(!Object.hasOwn(projected,'demo'));
  const{_persist:ignored,demo:ignoredDemo,ui:ignoredUi,...normal}=root;delete normal.inventory._persist;assert.deepEqual(projected,normal);
});
await test('every complete segmented source snapshot rejects missing, changed and reordered bytes',async()=>{
  const root=data();root.inventory.notes='existing-normal-'.repeat(24000);
  const first=await policy.prepare(rawBackup(root),{confirmed:true}),plan=await policy.plan(first.payload);assert(plan.chunks.length>2);
  await assert.rejects(policy.assemble(plan.manifest,plan.chunks.slice(1)),/Missing/);
  const reordered=[...plan.chunks];[reordered[0],reordered[1]]=[reordered[1],reordered[0]];await assert.rejects(policy.assemble(plan.manifest,reordered),/reordered/);
  const changed=structuredClone(plan.chunks);changed[0].data='AAAA'+changed[0].data.slice(4);await assert.rejects(policy.assemble(plan.manifest,changed),/Changed/);
  const wrong=structuredClone(plan.manifest);wrong.progressSchema.sourceOnly=false;assert.throws(()=>policy.manifest(wrong),/binding/);
  assert.equal(await policy.assemble(plan.manifest,plan.chunks),policy.project(first.payload));
});
await test('unknown backup headers, hidden secrets and future nested journey fields cannot escape projection',async()=>{
  const raw=JSON.parse(rawBackup(data()));raw.futureProtocol='unknown';await assert.rejects(policy.prepare(JSON.stringify(raw),{confirmed:true}));
  for(const modify of[d=>d.oasisJourney.road.claimedReward=true,d=>d.player.credentials='private-secret']){
    const root=data();modify(root);let migration;try{migration=await policy.prepare(rawBackup(root),{confirmed:true});}catch{continue;}
    assert.throws(()=>policy.project(migration.payload),/secrets|noncanonical|fields/i);
  }
});
