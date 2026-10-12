// Local source-only account/storage fixtures exercise the real whole-snapshot primitives.
import test from 'node:test';
import assert from 'node:assert/strict';
import {IDBFactory} from 'fake-indexeddb';
import {sourceKernel,baseline,OUT,writeNew,sha} from './worldProgressAfterEndingSources.mjs';
import {rawBackup} from './worldProgressAfterEndingFixtures.mjs';
import {cloudSnapshotContinuationStorage} from '../src/services/worldProgressMigrationProtocolStorage.js';
import {cloudSnapshotContinuationController} from '../src/services/worldProgressMigrationProtocolController.js';
import {cloudSnapshotContinuationBackend} from '../src/services/worldProgressMigrationProtocolBackend.js';
import {cloudDurableRepositoryValidate} from '../src/services/worldProgressMigrationProtocolValidate.js';
import {cloudContinuityBytes,cloudContinuityLimits as L} from '../src/services/cloudContinuityPolicy.js';

await baseline();const source=await sourceKernel('afterEndingLife304'),k=source.kernel;
const policy=await k.createWorldProgressAfterEndingPolicy({schema:'afterEndingLife304'}),account='a'.repeat(24);
function data(name){return{opening:{profile:'reader',words:{existing:{ar:'بَيْتٌ',taughtAt:19}},facts:{},trialHistory:[]},oasisJourney:k.freshOasisJourney(),continuingLife:k.freshContinuingLife('normal','reader'),player:{name,level:2},inventory:{items:[{id:'retained',quantity:3}]}};}
async function harness(name){
  assert.equal(typeof k.worldProgressAfterEndingSave,'function','Concrete successor manual-slot binding is missing');
  const rows=new Map(),archives=[];let tail=Promise.resolve();
  const repository={transaction(a,mutate){const run=async()=>{const before=JSON.parse(rows.get(a)||JSON.stringify({account:a,slots:{}})),row=structuredClone(before),out=mutate?mutate(row):row;
    assert(!out?.then);await cloudDurableRepositoryValidate(row,{before,allowedSourceCohorts:[policy.scope.registrySHA256],validatePublicBackup:policy.validatePublicBackup,progressPolicy:policy});
    if(mutate){const text=JSON.stringify(row);assert(cloudContinuityBytes(text)<=L.dbBytes);archives.push(JSON.stringify(before));rows.set(a,text);}return structuredClone(out);};
    const next=tail.catch(()=>{}).then(run);tail=next;return next;}};
  const backend=cloudSnapshotContinuationBackend({repository,validatePublicBackup:policy.validatePublicBackup,progressPolicy:policy});
  const original=rawBackup(data(name)),slotRows=new Map([['gogo_save_1',original]]),writes=[];
  const scopedSlots={getItem:key=>slotRows.get(key)??null,setItem:(key,value)=>{writes.push({key,value});slotRows.set(key,value);},removeItem:key=>slotRows.delete(key)};
  const indexedDB=new IDBFactory(),storage=cloudSnapshotContinuationStorage({mode:'normal',indexedDB,name:'cloudSnapshotContinuation-ending-source-'+name,progressPolicy:policy});
  const prepared=new Map(),save=k.worldProgressAfterEndingSave({mode:'normal',storage:scopedSlots,policy,prepared});
  const transport={verify:async()=>({success:true,data:{authenticated:true,user:{_id:account}}}),begin:async(r,m)=>(await backend.begin(account,r,m)).body,chunk:async(r,c)=>(await backend.chunk(account,r,c)).body,commit:async r=>(await backend.commit(account,r)).body,cancel:async r=>(await backend.cancel(account,r)).body,manifest:async n=>(await backend.manifest(account,n)).body,pullChunk:async(n,i)=>(await backend.pullChunk(account,n,i)).body};
  const controller=cloudSnapshotContinuationController({mode:'normal',storage,save,transport,sourceCohort:policy.scope.registrySHA256,progressPolicy:policy});
  await controller.connect({consent:true});
  async function prepare(raw=save.read(1)){const migration=await policy.prepare(raw,{confirmed:true}),row=await storage.migrationPrepare(account,1,raw,migration.payload,migration.receipt);prepared.set(raw,row);return migration;}
  return{repository,backend,original,slotRows,writes,storage,prepared,save,controller,prepare,rows,archives,sourceOnly:true,actualClientAcceptance:false,actualServiceAcceptance:false};
}
await test('whole source snapshot queues and commits while original manual bytes and preparation survive',async()=>{
  const h=await harness('queue');try{
    await assert.rejects(h.controller.queue(1,{confirmed:true}),/prepare/i);await h.prepare();
    await h.controller.queue(1,{confirmed:true});const before=await h.storage.read(account);
    assert.equal(before.slots[1].pending.original,h.original);assert.equal(before.migrationOriginals[0].original,h.original);
    await h.controller.drain();assert.equal(h.controller.snapshot().status,'synced');assert.equal(h.save.read(1),h.original);assert.deepEqual(h.writes,[]);
    const committed=JSON.parse(h.rows.get(account)).slots[1].current;
    assert.equal(committed.manifest.progressSchema.sourceOnly,true);assert.deepEqual(policy.validatePublicBackup(committed.payload),data('queue'));
    assert.equal((await h.storage.read(account)).migrationOriginals[0].original,h.original);assert.equal(h.actualClientAcceptance,false);
    await writeNew(OUT+'/protocol-source-'+process.pid+'.json',{sourceOnly:true,sourceFixtureOnly:true,serializedRowSHA256:sha(h.rows.get(account)),serializedRow:JSON.parse(h.rows.get(account)),originalSHA256:sha(h.original),retainedOriginal:true,actualClientAcceptance:false,actualServiceAcceptance:false,actualApplied:false,actualGenuineParent:false,actualGame:false,published:false});
  }finally{h.controller.stop();await h.storage.close();}
});
await test('compare and explicit keep-cloud retain the displaced exact whole local record',async()=>{
  const h=await harness('remote');try{
    await h.prepare();await h.controller.queue(1,{confirmed:true});await h.controller.drain();
    const old=rawBackup(data('local-other'));h.slotRows.set('gogo_save_1',old);await h.prepare(old);
    await h.controller.inspect(1);assert.equal(h.controller.snapshot().status,'conflict');assert.equal(h.save.read(1),old);
    await assert.rejects(h.controller.keepCloud(1),/explicitly choose/);await h.controller.keepCloud(1,{confirmed:true});
    const ledger=await h.storage.read(account);assert.equal(ledger.slots[1].backup,old);assert.equal(ledger.migrationOriginals[0].original,h.original);
    assert.equal(h.save.read(1),JSON.parse(h.rows.get(account)).slots[1].current.payload);assert.deepEqual(policy.validatePublicBackup(h.save.read(1)),data('remote'));
  }finally{h.controller.stop();await h.storage.close();}
});
await test('explicit keep-local uses observed remote revision and never merges fields',async()=>{
  const h=await harness('remote-before');try{
    await h.prepare();await h.controller.queue(1,{confirmed:true});await h.controller.drain();
    const before=h.rows.get(account),local=rawBackup(data('local-after'));h.slotRows.set('gogo_save_1',local);await h.prepare(local);
    await h.controller.inspect(1);await h.controller.keepLocal(1,{confirmed:true});await h.controller.drain();
    const current=JSON.parse(h.rows.get(account)).slots[1].current;assert.equal(current.revision,2);assert.equal(h.save.read(1),local);
    assert.deepEqual(policy.validatePublicBackup(current.payload),data('local-after'));assert(h.archives.includes(before));
  }finally{h.controller.stop();await h.storage.close();}
});
await test('pending promotion refuses a changed manual slot and keeps the saved original',async()=>{
  const h=await harness('promotion');try{
    const migration=await h.prepare(),changed=rawBackup(data('changed-after-comparison'));h.slotRows.set('gogo_save_1',changed);
    assert.throws(()=>h.save.write(1,policy.project(migration.payload),h.original),/changed/);assert.equal(h.save.read(1),changed);
    assert.equal((await h.storage.read(account)).migrationOriginals[0].original,h.original);
  }finally{h.controller.stop();await h.storage.close();}
});
await test('source-only preparation and caller-supplied readiness flags cannot enable product clients or services',async()=>{
  assert.equal(typeof k.createWorldProgressAfterEndingClient,'function');assert.equal(typeof k.createWorldProgressAfterEndingBackend,'function');
  await assert.rejects(k.createWorldProgressAfterEndingClient({schema:'afterEndingLife304',actualApplied:true,sourceOnly:false,policy}),/actual|applied|source/i);
  await assert.rejects(k.createWorldProgressAfterEndingBackend({schema:'afterEndingLife304',actualApplied:true,sourceOnly:false,policy}),/actual|applied|source/i);
  await assert.rejects(k.createWorldProgressAfterEndingClient({schema:'afterEndingLife304',mode:'demo'}),/demo/);
});
await test('a storage quota failure before promotion keeps the original complete normal slot',async()=>{
  const h=await harness('quota');try{
    const migration=await h.prepare(),storage={getItem:key=>h.slotRows.get(key)??null,setItem(){throw Error('Local source quota fixture');},removeItem:key=>h.slotRows.delete(key)};
    const save=k.worldProgressAfterEndingSave({mode:'normal',storage,policy,prepared:h.prepared});
    assert.throws(()=>save.write(1,policy.project(migration.payload),h.original),/quota/);assert.equal(save.read(1),h.original);
    assert.equal((await h.storage.read(account)).migrationOriginals[0].original,h.original);
  }finally{h.controller.stop();await h.storage.close();}
});
