import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {createHash,webcrypto,randomUUID} from 'node:crypto';
import {IDBFactory} from 'fake-indexeddb';
import {compileNativeWorkerEdition} from './nativeWorkerEditionCompile.mjs';
import {worldContentPacksStableJSON} from '../src/services/worldContentPacksManifest.js';
import {worldContentPacksStorage} from '../src/services/worldContentPacksStorage.js';
import {createWorldContentPacksDownload} from '../src/services/worldContentPacksDownload.js';
import {createNativeWorkerEditionRegistration} from '../src/services/nativeWorkerEditionRegistration.js';

const ROOT=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const sha=bytes=>createHash('sha256').update(Buffer.from(bytes)).digest('hex');
const base='http://127.0.0.1:3131/gogo-arabic/';
const directory=path.join(ROOT,'.local/nativeWorkerEdition','check-'+randomUUID());
await fs.mkdir(directory);
const transcript=[];
const save=async(name,value)=>fs.writeFile(path.join(directory,name),JSON.stringify(value,null,2)+'\n');
try {
  const originalWorkerSHA256=sha(await fs.readFile(path.join(ROOT,'public/sw.js')));
  const cohortFile=process.argv[2]||'.local/worldContentPacks/manifest.json';
  const sourceDocument=JSON.parse(await fs.readFile(path.resolve(ROOT,cohortFile),'utf8'));
  const pack=sourceDocument.manifest||sourceDocument;
  const shellRoot=process.argv[3]||'dist';
  const indexBytes=await fs.readFile(path.resolve(ROOT,shellRoot,'index.html'));
  const oldFiles=[{path:'index.html',bytes:indexBytes.length,sha256:sha(indexBytes)}];
  const oldShell={schema:1,files:oldFiles,version:sha(worldContentPacksStableJSON(oldFiles))};
  await save('retained-shell-fixture.json',oldShell);
  const compiled=await compileNativeWorkerEdition({cohortFile,shellRoot,output:path.relative(ROOT,path.join(directory,'worker')),previousShell:path.relative(ROOT,path.join(directory,'retained-shell-fixture.json'))});
  const configuration=JSON.parse(await fs.readFile(path.join(directory,'worker/configuration.json'),'utf8'));
  const cachesByName=new Map();
  const cacheObject=()=>({values:new Map(),async match(request){return this.values.get(typeof request==='string'?request:request.url)?.clone();},async put(request,response){this.values.set(typeof request==='string'?request:request.url,response.clone());}});
  const caches={async keys(){return [...cachesByName.keys()];},async open(name){if(!cachesByName.has(name))cachesByName.set(name,cacheObject());return cachesByName.get(name);},async delete(){throw Error('Worker fixture forbids automatic cache deletion');}};
  const oldCache=await caches.open('worldContentPacks-shell-'+oldShell.version);
  await oldCache.put(new URL('index.html',base).href,new Response(indexBytes));
  const unrelated=await caches.open('legacy-cache-must-survive');
  await unrelated.put(base+'legacy',new Response('unchanged'));
  let corrupt=true,offline=false,fetchCount=0;
  const localFetch=async url=>{
    fetchCount++;if(offline)throw Error('Explicit offline fixture');
    const pathname=new URL(typeof url==='string'?url:url.url).pathname;
    assert(pathname.startsWith(new URL(base).pathname));
    const relative=pathname.slice(new URL(base).pathname.length);
    const filename=path.resolve(ROOT,shellRoot,relative);
    assert(filename.startsWith(path.resolve(ROOT,shellRoot)+path.sep));
    const bytes=await fs.readFile(filename);
    if(corrupt&&relative===configuration.shellManifest.files[0].path){const bad=Buffer.from(bytes);bad[0]^=1;return new Response(bad);}
    return new Response(bytes);
  };
  const indexedDB=new IDBFactory(),listeners=new Map();let claims=0;
  const scope={indexedDB,caches,registration:{scope:base},fetch:localFetch,clients:{async claim(){claims++;}},skipWaiting(){},addEventListener(type,callback){if(!listeners.has(type))listeners.set(type,[]);listeners.get(type).push(callback);}};
  const workerBytes=await fs.readFile(path.join(directory,'worker/sw.js'));
  vm.runInContext(workerBytes.toString(),vm.createContext({self:scope,indexedDB,caches,crypto:webcrypto,URL,Response,Request,Headers,DOMException,TextEncoder,TextDecoder,structuredClone,AbortController,console}),{filename:'actual-bundled-native-worker.js'});
  for(const type of ['install','activate','fetch'])assert.equal(listeners.get(type)?.length,1,type+' must have exactly one selective handler');
  const dispatchWait=async type=>{
    const pending=[];for(const callback of listeners.get(type)||[])callback({waitUntil(promise){pending.push(promise);}});
    return Promise.all(pending);
  };
  await assert.rejects(dispatchWait('install'),/bytes changed/);
  assert.equal(sha(await (await oldCache.match(new URL('index.html',base).href)).arrayBuffer()),sha(indexBytes));
  assert.equal(await (await unrelated.match(base+'legacy')).text(),'unchanged');
  transcript.push('Damaged shell bytes reject while prior shell and unrelated cache remain exact');
  corrupt=false;await dispatchWait('install');await dispatchWait('activate');assert.equal(claims,1);
  const newCache=await caches.open('worldContentPacks-shell-'+configuration.shellManifest.version);
  for(const file of configuration.shellManifest.files){const response=await newCache.match(new URL(file.path,base).href);assert(response);assert.equal(sha(await response.arrayBuffer()),file.sha256);}
  transcript.push('Actual compiled shell file bytes verified in selective cache fixture');
  const storage=worldContentPacksStorage(indexedDB);
  const download=createWorldContentPacksDownload({storage,baseURL:base,locks:{request:async(_name,_options,callback)=>callback()},fetch:async url=>{
    const relative=new URL(url).pathname.slice(new URL(base).pathname.length),file=path.resolve(ROOT,'public',relative);
    assert(file.startsWith(path.join(ROOT,'public')+path.sep));
    return new Response(await fs.readFile(file));
  }});
  await download.run(pack);
  const state=await storage.read();assert.equal(state.packs[pack.id].active.version,pack.version);
  const fetchEvent=async pathname=>{
    let response;for(const callback of listeners.get('fetch'))callback({request:new Request(new URL(pathname,base)),respondWith(promise){response=promise;}});
    return response;
  };
  offline=true;const before=fetchCount;
  const offlineIndex=await fetchEvent('index.html');assert.equal(sha(await offlineIndex.arrayBuffer()),sha(indexBytes));
  for(const asset of pack.assets){const response=await fetchEvent(asset.path);assert.equal(response.status,200);assert.equal(sha(await response.arrayBuffer()),asset.sha256);}
  assert.equal((await fetchEvent('assets/opening/not-downloaded.png')).status,503);
  assert.equal(fetchCount,before,'Saved shell and verified pack require no network fixture');
  transcript.push('Real registered picture/model bytes served from complete fake IndexedDB pack, unknown files reject503');
  const statuses=[];for(const callback of listeners.get('message'))callback({data:{type:'NATIVE_WORKER_EDITION_STATUS',requestID:'source-fixture'},ports:[{postMessage(value){statuses.push(value);}}]});
  assert.equal(statuses.length,1);assert.equal(statuses[0].sourceCohort,pack.sourceCohort);assert.equal(statuses[0].shellVersion,configuration.shellManifest.version);
  await storage.close();

  class Service extends EventTarget {}
  const service=new Service();let skipped=0,reloads=0,permit=false;
  const info={type:'NATIVE_WORKER_EDITION_STATUS',schema:1,sourceCohort:pack.sourceCohort,shellVersion:configuration.shellManifest.version};
  const waiting={scriptURL:new URL('sw.js',base).href,postMessage(data,ports){if(data.type==='NATIVE_WORKER_EDITION_STATUS')ports[0].postMessage({...info,requestID:data.requestID});else if(data.type==='SKIP_WAITING'){skipped++;queueMicrotask(()=>{service.controller=waiting;service.dispatchEvent(new Event('controllerchange'));});}}};
  const registration=new EventTarget();registration.waiting=waiting;registration.installing=null;
  service.register=async(url,options)=>{assert.equal(url,new URL('sw.js',base).href);assert.equal(options.type,'module');return registration;};
  service.controller={scriptURL:new URL('sw.js',base).href,postMessage(data,ports){ports[0].postMessage({...info,sourceCohort:'0'.repeat(64),requestID:data.requestID});}};
  const adapter=createNativeWorkerEditionRegistration({baseURL:base,sourceCohort:pack.sourceCohort,beforeActivate:async observed=>{assert.equal(observed.shellVersion,info.shellVersion);return permit;},navigator:{serviceWorker:service},window:{location:{origin:new URL(base).origin,reload(){reloads++;}}},timeoutMilliseconds:1000});
  await adapter.register();await assert.rejects(adapter.current(),/matching offline edition/);
  await assert.rejects(adapter.applyUpdate(),/complete updated place/);assert.equal(skipped,0);assert.equal(reloads,0);
  permit=true;await adapter.applyUpdate();assert.equal(skipped,1);assert.equal(reloads,1);assert.equal((await adapter.current()).sourceCohort,pack.sourceCohort);adapter.close();
  let releaseGuard;
  const delayedGuard=new Promise(resolve=>{releaseGuard=resolve;});
  let enteredGuard;
  const guardStarted=new Promise(resolve=>{enteredGuard=resolve;});
  const stale=createNativeWorkerEditionRegistration({baseURL:base,sourceCohort:pack.sourceCohort,beforeActivate:()=>{enteredGuard();return delayedGuard;},navigator:{serviceWorker:service},window:{location:{origin:new URL(base).origin,reload(){reloads++;}}},timeoutMilliseconds:1000});
  await stale.register();const lateUpdate=stale.applyUpdate();await guardStarted;stale.close();releaseGuard(true);await assert.rejects(lateUpdate,/document changed/);assert.equal(skipped,1);assert.equal(reloads,1);
  transcript.push('Real MessageChannel status guard, denied incomplete update and controllerchange-before-reload fixture pass');
  assert.equal(sha(await fs.readFile(path.join(ROOT,'public/sw.js'))),originalWorkerSHA256);
  const result={schema:1,sourceOnly:true,actualBundledWorkerExecuted:true,actualBrowser:false,actualNetwork:false,actualOfflineAcceptance:false,installed:false,shellFiles:compiled.shellFiles,shellBytes:compiled.shellBytes,actualRegisteredPackFiles:pack.assets.length,sourceCohort:pack.sourceCohort,workerSHA256:sha(workerBytes),actualBundleTerminal:compiled.bundleTerminal,fixtureDeclaration:'Node VM, local file responses, in-memory Cache API, fake IndexedDB, controlled locks and navigator; no worker was installed in Firefox and no models were played',transcript,originalBulkWorkerUnchanged:true,releaseReady:false,published:false};
  await save('result.json',result);console.log(JSON.stringify({...result,transcript:undefined,privateEvidence:path.relative(ROOT,directory)}));
} catch(error) {
  await save('failure.json',{message:error.message,stack:error.stack,transcript,actualBrowser:false,published:false});throw error;
}
