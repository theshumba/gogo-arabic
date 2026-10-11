import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const graph=process.env.NATIVE_OFFLINE_TEST_GRAPH;
assert(graph?.startsWith('.local/nativeOfflineIntegration/')&&!graph.includes('..'), 'Require the concrete guarded private successor graph');
const load=name=>import(new URL('../'+graph+'/src/services/'+name,import.meta.url));
const {nativeOfflineIntegrationTransport,nativeOfflineIntegrationAllowlist,nativeOfflineIntegrationNetwork,NATIVE_OFFLINE_SOURCE_HEADER}=await load('nativeOfflineIntegrationTransport.js');
const {nativeOfflineIntegrationCompletedPlace,nativeOfflineIntegrationUpdateManifest}=await load('nativeOfflineIntegrationActivation.js');
const {registerNativeOfflineIntegrationWorker}=await load('nativeOfflineIntegrationWorker.js');
const {worldContentPacksSHA,worldContentPacksPath}=await load('worldContentPacksManifest.js');
const {worldContentPacksResponse}=await load('worldContentPacksDownload.js');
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

test('exact m4a container path remains canonical and packed/online responses use audio/mp4',async()=>{
  assert.equal(worldContentPacksPath('assets/opening/audio/bab.m4a'),'assets/opening/audio/bab.m4a');
  assert.throws(()=>worldContentPacksPath('assets/opening/../auth/bab.m4a'));
  const raw=JSON.parse(await fs.readFile(new URL('../.local/nativeRuntimeEdition/editions/current231/nativeRuntimeEdition.json',import.meta.url)));
  const manifest=await nativeOfflineIntegrationUpdateManifest(raw,{opening:{map:'backlanes'}},false,'backlanes',['bab']);
  const row=manifest.models[0],bytes=await fs.readFile(new URL('../public/'+row.path,import.meta.url));assert.equal(row.path,'assets/opening/audio/bab.m4a');
  const store={read:async()=>({packs:{[manifest.id]:{active:manifest}}}),bytes:async hash=>hash===row.sha256?bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength):null};
  const packed=await worldContentPacksResponse(store,row.path,{version:manifest.version,sourceCohort:manifest.sourceCohort});assert.equal(packed.headers.get('Content-Type'),'audio/mp4');
  const transport=nativeOfflineIntegrationTransport({baseURL:'http://localhost:3199/',sourceCohort:raw.sourceCohort,editions:[raw],network:async()=>new Response(bytes)});
  const online=await transport.resolve(request(row.path),Promise.resolve(cold()));assert.equal(online.headers.get('Content-Type'),'audio/mp4');assert.equal(online.headers.get('X-Gogo-Content-SHA256'),row.sha256);
});

test('actual frozen download/storage transactions retain completed old source on failed/interrupted new source',async()=>{
  const {IDBFactory}=await import('fake-indexeddb'),{worldContentPacksStorage}=await load('worldContentPacksStorage.js'),{createWorldContentPacksDownload}=await load('worldContentPacksDownload.js');
  const current=JSON.parse(await fs.readFile(new URL('../.local/nativeRuntimeEdition/editions/current231/nativeRuntimeEdition.json',import.meta.url))),future=JSON.parse(await fs.readFile(new URL('../.local/nativeRuntimeEdition/editions/futureBoatyard237/nativeRuntimeEdition.json',import.meta.url)));
  const old=await nativeOfflineIntegrationUpdateManifest(current,{opening:{map:'backlanes'}},false,'backlanes',['bab']),next=await nativeOfflineIntegrationUpdateManifest(future,{opening:{map:'backlanes'}},false,'backlanes',['bab']);
  const storage=worldContentPacksStorage(new IDBFactory()),locks={request:async(_name,_options,action)=>action()},seen=[];
  const pins=JSON.parse(await fs.readFile(new URL('../.local/nativeRuntimeEdition/editions/current231/nativeRuntimeEdition-media-pins.json',import.meta.url)));
  const initial=createWorldContentPacksDownload({storage,baseURL:'http://localhost:3199/',locks,fetch:async url=>{const asset=old.assets.find(a=>url.endsWith(a.path)),pin=Object.values(pins).find(p=>p.sha256===asset.sha256);return new Response(await fs.readFile(new URL('../'+pin.actual,import.meta.url)));},onChange:s=>seen.push(s),isPackInUse:()=>true});
  await initial.run(old);assert.equal((await storage.read()).packs[old.id].active.version,old.version);
  const failed=createWorldContentPacksDownload({storage,baseURL:'http://localhost:3199/',locks,fetch:async()=>new Response('interrupted',{status:503}),isPackInUse:()=>true});await assert.rejects(failed.run(next));
  const snapshot=await storage.read();assert.deepEqual(snapshot.packs[old.id].active,old);assert.equal(snapshot.packs[old.id].pending.manifest.sourceCohort,future.sourceCohort);assert.equal(snapshot.packs[old.id].pending.phase,'failed');
  await failed.cancel(old.id);assert.deepEqual((await storage.read()).packs[old.id].active,old);assert.equal((await storage.read()).packs[old.id].pending,null);
  let resolveRead;const paused=createWorldContentPacksDownload({storage,baseURL:'http://localhost:3199/',locks,fetch:(_url,options)=>new Promise((resolve,reject)=>{resolveRead=()=>{paused.pause(old.id);};options.signal.addEventListener('abort',()=>reject(new DOMException('Interrupted','AbortError')),{once:true});}),isPackInUse:()=>true});const running=paused.run(next);while(!resolveRead)await new Promise(resolve=>setTimeout(resolve,1));resolveRead();await assert.rejects(running);assert.deepEqual((await storage.read()).packs[old.id].active,old);assert.equal((await storage.read()).packs[old.id].pending.phase,'paused');
  assert.equal(seen.at(-1).packs[old.id].active.version,old.version);
});

test('genuine-parent runner gate rejects missing evidence before output creation or browser import',async()=>{
  const {nativeOfflineIntegrationPreflight}=await import('./nativeOfflineIntegrationPreflight.mjs');
  await assert.rejects(nativeOfflineIntegrationPreflight({profile:'reader'}));
});
