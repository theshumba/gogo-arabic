import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { nativeOfflineIntegrationTransport, nativeOfflineIntegrationAllowlist, nativeOfflineIntegrationNetwork, NATIVE_OFFLINE_SOURCE_HEADER } from '../src/services/nativeOfflineIntegrationTransport.js';
import { nativeOfflineIntegrationCompletedPlace, nativeOfflineIntegrationUpdateManifest } from '../src/services/nativeOfflineIntegrationActivation.js';
import { registerNativeOfflineIntegrationWorker } from '../src/services/nativeOfflineIntegrationWorker.js';
import { worldContentPacksSHA } from '../src/services/worldContentPacksManifest.js';
const a = 'a'.repeat(64), b = 'b'.repeat(64), body = new Uint8Array([4,5,6]);
const hash = await worldContentPacksSHA(body), asset = {path:'assets/opening/check.png',sha256:hash,bytes:3,kind:'image'};
const edition = sourceCohort => ({sourceCohort,packs:{one:{assets:[asset]}},models:{}});
const request = (path='assets/opening/check.png',source,signal) => new Request('http://localhost:3199/'+path,{headers:source?{[NATIVE_OFFLINE_SOURCE_HEADER]:source}:{},signal});
const cold = () => new Response('no completed pack',{status:503});
test('cold empty store transport verifies exact bytes without claiming or writing a completed pack',async()=>{
  let calls=0;const transport=nativeOfflineIntegrationTransport({baseURL:'http://localhost:3199/',sourceCohort:a,editions:[edition(a)],network:async(url,options)=>{calls++;assert.equal(options.credentials,'omit');assert.equal(options.redirect,'error');return new Response(body);}});
  const response=await transport.resolve(request(),Promise.resolve(cold()));assert.equal(response.status,200);assert.equal(response.headers.get('X-Gogo-Content-SHA256'),hash);assert.deepEqual(new Uint8Array(await response.arrayBuffer()),body);assert.equal(calls,1);
});
test('complete same-source offline response does not request online bytes',async()=>{
  const original=new Response(body);const transport=nativeOfflineIntegrationTransport({baseURL:'http://localhost:3199/',sourceCohort:a,editions:[edition(a)],network:()=>assert.fail('No online fetch')});assert.equal(await transport.resolve(request(),Promise.resolve(original)),original);
});
test('an offered new-source response is checked against new bytes and never relabels old completion',async()=>{
  const changed=new Uint8Array([7,8,9]),updated={sourceCohort:b,packs:{one:{assets:[{...asset,sha256:await worldContentPacksSHA(changed)}]}},models:{}};
  const transport=nativeOfflineIntegrationTransport({baseURL:'http://localhost:3199/',sourceCohort:a,editions:[edition(a),updated],network:async()=>new Response(changed)});const response=await transport.resolve(request(undefined,b),Promise.resolve(new Response(body)));assert.deepEqual(new Uint8Array(await response.arrayBuffer()),changed);assert.equal(response.headers.get('X-Gogo-Native-Source'),b);
});
test('interrupted, truncated, changed, oversized, redirected and unavailable updates retain failure',async()=>{
  for(const network of [async()=>{throw Error('offline');},async()=>new Response(body.slice(1)),async()=>new Response(new Uint8Array([0,0,0])),async()=>new Response(new Uint8Array(4)),async()=>({ok:true,redirected:true,headers:new Headers()}),async()=>new Response(body,{status:404})]){
    const t=nativeOfflineIntegrationTransport({baseURL:'http://localhost:3199/',sourceCohort:a,editions:[edition(a),edition(b)],network});assert.equal((await t.resolve(request(undefined,b),Promise.resolve(cold()))).status,503);
  }
  const controller=new AbortController();controller.abort();const t=nativeOfflineIntegrationTransport({baseURL:'http://localhost:3199/',sourceCohort:a,editions:[edition(a)],network:()=>assert.fail('Aborted first')});assert.equal((await t.resolve(request(undefined,undefined,controller.signal),Promise.resolve(cold()))).status,503);
});
test('API, auth, escaped, external, queried and unknown source paths never receive transport fallback',async()=>{
  const t=nativeOfflineIntegrationTransport({baseURL:'http://localhost:3199/game/',sourceCohort:a,editions:[edition(a)],network:()=>assert.fail('No native fallback')});
  for(const req of [new Request('http://localhost:3199/game/api/save'),new Request('https://other.test/game/assets/opening/check.png'),new Request('http://localhost:3199/assets/opening/check.png'),new Request('http://localhost:3199/game/assets/opening/check.png?cache=1'),new Request('http://localhost:3199/game/assets/opening/check.png',{headers:{[NATIVE_OFFLINE_SOURCE_HEADER]:b}}),new Request('http://localhost:3199/game/auth/login')])assert.equal((await t.resolve(req,Promise.resolve(cold()))).status,503);
});
test('conflicting exact paths and source cohorts are rejected; download wrapper binds offered source',async()=>{
  assert.throws(()=>nativeOfflineIntegrationAllowlist([edition(a),edition(a)]));assert.throws(()=>nativeOfflineIntegrationAllowlist([{...edition(a),models:{one:{...asset,bytes:4}}}]));
  let actual;await nativeOfflineIntegrationNetwork(a,async(url,options)=>{actual=options;return new Response();})('http://localhost/asset',{credentials:'omit'});assert.equal(actual.headers.get(NATIVE_OFFLINE_SOURCE_HEADER),a);assert.equal(actual.credentials,'omit');
});
test('the real frozen worker is composed with exactly one fetch listener and existing IDB/shell APIs',()=>{
  const events=[],scope={registration:{scope:'http://localhost:3199/'},indexedDB:{},caches:{},fetch:async()=>cold(),addEventListener:name=>events.push(name),clients:{claim:async()=>{}}};registerNativeOfflineIntegrationWorker(scope,{sourceCohort:a,shellManifest:{schema:1}},[edition(a)]);assert.deepEqual(events,['install','activate','fetch']);
});
test('actual native catalogue selection and complete-byte activation fail closed on missing, damaged or wrong-source bytes',async()=>{
  const raw=JSON.parse(await fs.readFile(new URL('../.local/nativeRuntimeEdition/editions/current231/nativeRuntimeEdition.json',import.meta.url))),map='backlanes',state={opening:{map,profile:'reader',facts:{}},oasisJourney:{campaign:{pages:[]}}};
  const selected=await nativeOfflineIntegrationUpdateManifest(raw,state,false,map,raw.maps[map].models.slice(0,1));assert.equal(selected.sourceCohort,raw.sourceCohort);assert.equal(selected.models.length,1);
  const store={read:async()=>({packs:{[selected.id]:{active:selected}}}),bytes:async()=>null};assert.equal(await nativeOfflineIntegrationCompletedPlace({edition:raw,storage:store,state,demo:false,map}),false);
  const pins=JSON.parse(await fs.readFile(new URL('../.local/nativeRuntimeEdition/editions/current231/nativeRuntimeEdition-media-pins.json',import.meta.url)));store.bytes=async hash=>{const pin=Object.values(pins).find(p=>p.sha256===hash);return pin?(await fs.readFile(new URL('../'+pin.actual,import.meta.url))).buffer.slice(0):null;};
  // Buffer views require exact byte offsets, not Node's pooled backing array.
  store.bytes=async hash=>{const pin=Object.values(pins).find(p=>p.sha256===hash);if(!pin)return null;const bytes=await fs.readFile(new URL('../'+pin.actual,import.meta.url));return bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);};
  assert.equal(await nativeOfflineIntegrationCompletedPlace({edition:raw,storage:store,state,demo:false,map}),true);
  store.read=async()=>({packs:{[selected.id]:{active:{...selected,sourceCohort:b}}}});assert.equal(await nativeOfflineIntegrationCompletedPlace({edition:raw,storage:store,state,demo:false,map}),false);
});
