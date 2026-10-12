// Source-only fixtures: real installed storage adapter and fake-indexeddb, no player records.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {IDBFactory} from 'fake-indexeddb';
import {worldContentPacksStorage} from '../src/services/worldContentPacksStorage.js';
import {worldContentPacksFresh,worldContentPacksBegin,worldContentPacksProgress,worldContentPacksCommit} from '../src/services/worldContentPacksState.js';
import {worldContentPacksSHA,worldContentPacksStableJSON} from '../src/services/worldContentPacksManifest.js';

const ROOT=path.resolve(import.meta.dirname,'..');
const inputs=JSON.parse(await fs.readFile(path.join(ROOT,'.local/nativePackStorageContinuation/source-inputs.json')));
const sourcePath=process.env.NATIVE_PACK_STORAGE_TEST_CANDIDATE||inputs.priorJourney.path;
assert([inputs.priorJourney.path,'.local/nativePackStorageContinuation/driver-candidates/scripts/nativeStreamingApplicationJourney.mjs','.local/nativePackStorageContinuation/preparation2/driver-candidates/scripts/nativeStreamingApplicationJourney.mjs','.local/nativePackStorageContinuation/preparation3/driver-candidates/scripts/nativeStreamingApplicationJourney.mjs'].includes(sourcePath));
const bytesSource=await fs.readFile(path.join(ROOT,sourcePath));
if(!process.env.NATIVE_PACK_STORAGE_TEST_CANDIDATE)assert.equal(createHash('sha256').update(bytesSource).digest('hex'),inputs.priorJourney.sha256);
assert.equal(createHash('sha256').update(await fs.readFile(path.join(ROOT,inputs.storageAdapter.path))).digest('hex'),inputs.storageAdapter.sha256);
const source=bytesSource.toString(),begin='async function packReadiness(){return page.evaluate(',end=',cohort.sourceCohort);}';
assert.equal(source.split(begin).length,2);assert.equal(source.split(end).length,2);
const read=Function('return ('+source.slice(source.indexOf(begin)+begin.length,source.indexOf(end))+');')();
const sourceCohort='a'.repeat(64);
async function fixture(){
 const idb=new IDBFactory(),storage=worldContentPacksStorage(idb),bytes=new TextEncoder().encode('source-only raw pack bytes').buffer,hash=await worldContentPacksSHA(bytes);
 const body={schema:1,id:'coastal_port:arrival:reader',world:'coastal_port',district:'coastal_port:arrival',sourceCohort,maps:['quay'],assets:[{path:'assets/opening/people.png',sha256:hash,bytes:bytes.byteLength,kind:'image',key:'opening:people',width:256,height:24,frameWidth:16,frameHeight:24,maps:['*']}],models:[],bytes:bytes.byteLength,nativePeopleAtlas:{frameWidth:16,frameHeight:24,columns:16,rows:['source-fixture-cast']}};
 const manifest={...body,version:await worldContentPacksSHA(new TextEncoder().encode(worldContentPacksStableJSON(body)))};
 let state=worldContentPacksBegin(worldContentPacksFresh(),manifest);
 state=worldContentPacksProgress(state,manifest.id,manifest.version,manifest.assets[0].path);
 state=worldContentPacksCommit(state,manifest.id,manifest.version);
 await storage.atomic(()=>({state,put:[{sha256:hash,bytes}]}));
 return{idb,storage,bytes,hash,manifest};
}
async function alter(idb,hash,value,remove=false){
 const request=idb.open('worldContentPacks-v1',1),db=await new Promise((resolve,reject)=>{request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});
 try{await new Promise((resolve,reject)=>{const transaction=db.transaction('blobs','readwrite'),store=transaction.objectStore('blobs');if(remove)store.delete(hash);else store.put(value,hash);transaction.oncomplete=resolve;transaction.onabort=()=>reject(transaction.error);transaction.onerror=()=>reject(transaction.error);});}finally{db.close();}
}
async function run(callback){const f=await fixture(),old=globalThis.indexedDB;globalThis.indexedDB=f.idb;try{await callback(f);}finally{globalThis.indexedDB=old;await f.storage.close();}}
test('accepts the raw ArrayBuffer that the actual storage adapter commits',()=>run(async f=>{
 const raw=await f.storage.bytes(f.hash);assert(raw instanceof ArrayBuffer);assert.equal(raw.byteLength,f.bytes.byteLength);assert.equal(raw.bytes,undefined);
 const rows=await read(sourceCohort);assert.equal(rows.length,1);assert.equal(rows[0].id,f.manifest.id);assert.equal(rows[0].actualBytesVerified,true);assert.equal(rows[0].files,1);
}));
test('missing raw pack bytes remain a failure',()=>run(async f=>{await alter(f.idb,f.hash,null,true);await assert.rejects(read(sourceCohort),/Actual pack file missing/);}));
test('wrong byte length remains a failure',()=>run(async f=>{await alter(f.idb,f.hash,new Uint8Array(1).buffer);await assert.rejects(read(sourceCohort),/Actual pack file missing/);}));
test('changed same-length bytes remain a failure',()=>run(async f=>{await alter(f.idb,f.hash,new Uint8Array(f.bytes.byteLength).buffer);await assert.rejects(read(sourceCohort),/Actual pack bytes changed/);}));
test('an undeclared wrapped record remains a failure',()=>run(async f=>{await alter(f.idb,f.hash,{bytes:f.bytes});await assert.rejects(read(sourceCohort),/Actual pack file missing/);}));
