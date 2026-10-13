import {registerNativeOfflineIntegrationRecoveryWorker} from "./nativeOfflineIntegrationRecoveryWorker.js";
import {createNativeRuntimeEditionCatalogLifecycle} from "./nativeRuntimeEditionCatalogLifecycle.js";
import {worldContentPacksSHA} from "./worldContentPacksManifest.js";
import {worldContentPacksReadResponseBytes} from "./worldContentPacksDownload.js";
import {indexes} from "./campaignCompleteNextNativeWorkerIndexes.js";
import * as binding from "./campaignCompleteNativeEditionIndex.js";
import * as parentBinding from "./campaignCompletePocketRecitationsParent.js";
import * as fifthBinding from "./campaignCompletePocketRecitationsStoryFifth.js";
import * as sixthBinding from "./campaignCompleteNextNativeSixth.js";
import * as binding0 from "./campaignCompleteNativeEditionLegacy0.js";
import * as binding1 from "./campaignCompleteNativeEditionLegacy1.js";
import * as binding2 from "./campaignCompleteNativeEditionLegacy2.js";
const [old0,old1,old2,edition]=indexes;
const rows=[{edition:indexes[0],sourceCohort:"13507fb0b92c8a2a7869bdaeac0942a91725e2610b7a526be6cd1c50b9e53fd4",indexSHA256:"3b0d8cc3f7d77585f937b2ce67a09de94a035e2cefd6d90673f8d7bf62c29ed0",...binding0},{edition:indexes[1],sourceCohort:"fb0eb6bd094f81b2c0b76879d274f592230b757287919033848a93a50cf97015",indexSHA256:"9ed3a24898d41992023d1f800bbda244ee8c2e49ce53f356db0d62a27b3e1f0c",...binding1},{edition:indexes[2],sourceCohort:"97b9c50f079f4bbab3616bfe33d371b57431c3015d7839946d550093a585133c",indexSHA256:"20722fddbfe6905b0f5e87fe834498d2576fee8b78d9a600a6a6b1ef46701738",...binding2},{edition:indexes[3],sourceCohort:"ad0f07ea3f2c5cb2fb24dcdd82b87bb508c1585db238e055958bfa14e808d6e7",indexSHA256:"4d6e8ea46fd495beb06af5f1a546fa24ec833c079f590a4083e6a15783e5656a",...parentBinding},{edition:indexes[4],sourceCohort:"57a4ffe71ccf44f5817df18cc7e7d00c296c5135ec17f16ec744928d2521e988",indexSHA256:"cba1fce95ea50cf422de0f4cb50db2ac91845fb35e45d591f3d000fc250d5291",...fifthBinding},{edition:indexes[5],sourceCohort:"05725afaf1dcd46b2da534e4889d6a6aef298ddea64cb740df02cbab9b1a9858",indexSHA256:"aebaa500c437462faf73833680bc254089b28e4286dedbbbeb8275bdcdec4dae",...sixthBinding},{edition:indexes[6],sourceCohort:"c07c8f3b08004d72244c2629aa706ca68038b65cad45bec56f5a764e39eda308",indexSHA256:"a1a4b4b9a109a74e610fbc3965ef0ed8f84a332195c8e34b972061dcc59a1b4b",...binding}];
const pending=Object.freeze(rows.map(r=>r.edition));let admitted=null;
const ready=createNativeRuntimeEditionCatalogLifecycle(rows).then(c=>{admitted=c;return c;});
// Index bytes exist before listener registration; admission hashes complete inside request work.
const workerCatalog=Object.freeze({get entries(){return admitted?.entries||pending;},resolve:async source=>(await ready).resolve(source),verifyManifest:async(e,raw,version)=>(await ready).verifyManifest(e,raw,version)});
import configuration from 'local-game-worker-config';

// Two declared PWA metadata files have their own tiny verified cache, outside the unchanged shell budget.
const auxiliaryCachePrefix='gogo-campaign-native-aux-';
async function auxiliaryBytes(response,row){
  if(!response.ok||response.redirected||response.type==='opaque')throw Error('Native metadata unavailable');
  const length=response.headers.get('content-length');
  if(length&&Number(length)!==row.bytes)throw Error('Native metadata size changed');
  const bytes=await worldContentPacksReadResponseBytes(response,row.bytes);
  if(bytes.byteLength!==row.bytes||await worldContentPacksSHA(bytes)!==row.sha256)throw Error('Native metadata bytes changed');
  return bytes;
}
async function installAuxiliary(){
  const allowed=new Set([configuration.shellManifest.version,configuration.previousShellVersion,configuration.olderShellVersion].filter(Boolean).map(v=>auxiliaryCachePrefix+v));
  if((await self.caches.keys()).some(k=>k.startsWith(auxiliaryCachePrefix)&&!allowed.has(k)))throw Error('An earlier metadata edition is retained; keep its usable game');
  const cache=await self.caches.open(auxiliaryCachePrefix+configuration.shellManifest.version);
  for(const row of configuration.auxiliaryFiles){
    const url=new URL(row.path,self.registration.scope).href,old=await cache.match(url);
    if(old){try{await auxiliaryBytes(old,row);continue;}catch{}}
    const response=await self.fetch(url,{cache:'no-store',credentials:'omit',redirect:'error'}),bytes=await auxiliaryBytes(response,row);
    await cache.put(url,new Response(bytes,{headers:{'Content-Type':row.contentType}}));
  }
}
async function auxiliaryResponse(request,row){
  const cache=await self.caches.open(auxiliaryCachePrefix+configuration.shellManifest.version),old=await cache.match(new URL(row.path,self.registration.scope).href);
  if(old){try{return new Response(await auxiliaryBytes(old,row),{headers:{'Content-Type':row.contentType}});}catch{}}
  try{return new Response(await auxiliaryBytes(await self.fetch(request,{cache:'no-store',credentials:'omit',redirect:'error'}),row),{headers:{'Content-Type':row.contentType}});}
  catch{return new Response('Verified native metadata unavailable',{status:503});}
}
let nativeFetchListeners=0;
const nativeScope=new Proxy(self,{get(target,key){
  if(key==='addEventListener')return(name,listener,options)=>{
    if(name==='install')return target.addEventListener(name,event=>{
      const joined=new Proxy(event,{get(original,field){if(field==='waitUntil')return task=>original.waitUntil(Promise.all([task,installAuxiliary()]));const value=Reflect.get(original,field,original);return typeof value==='function'?value.bind(original):value;}});
      listener(joined);
    },options);
    if(name==='fetch'){
      if(++nativeFetchListeners!==1)throw Error('Exactly one native fetch listener is required');
      return target.addEventListener(name,event=>{
        const url=new URL(event.request.url),base=new URL(target.registration.scope);
        const row=event.request.method==='GET'&&url.origin===base.origin&&url.pathname.startsWith(base.pathname)&&configuration.auxiliaryFiles.find(r=>r.path===url.pathname.slice(base.pathname.length));
        if(row)event.respondWith(auxiliaryResponse(event.request,row));else listener(event);
      },options);
    }
    return target.addEventListener(name,listener,options);
  };
  const value=Reflect.get(target,key,target);return typeof value==='function'?value.bind(target):value;
}});

registerNativeOfflineIntegrationRecoveryWorker(nativeScope,configuration,workerCatalog);
if(nativeFetchListeners!==1)throw Error('The native fetch listener must be registered synchronously');
self.addEventListener('message',event=>{if(event.data?.type==='NATIVE_WORKER_EDITION_STATUS'&&event.ports?.[0])event.ports[0].postMessage({type:'NATIVE_WORKER_EDITION_STATUS',schema:1,requestID:event.data.requestID,sourceCohort:configuration.sourceCohort,shellVersion:configuration.shellManifest.version});});
const SYNC_DB_NAME = 'gogo-arabic-offline-sync';
const SYNC_STORE = 'review-queue';

function openSyncDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(SYNC_DB_NAME, 1);
    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(SYNC_STORE)) {
        db.createObjectStore(SYNC_STORE, { keyPath: 'id', autoIncrement: true });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function enqueueReview(data) {
  const db = await openSyncDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(SYNC_STORE, 'readwrite');
    const store = tx.objectStore(SYNC_STORE);
    store.add({ ...data, timestamp: Date.now() });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function getQueuedReviews() {
  const db = await openSyncDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(SYNC_STORE, 'readonly');
    const store = tx.objectStore(SYNC_STORE);
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function clearQueue() {
  const db = await openSyncDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(SYNC_STORE, 'readwrite');
    const store = tx.objectStore(SYNC_STORE);
    store.clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

// Handle messages from the app
self.addEventListener('message', (event) => {
  const { type, payload } = event.data || {};

  if (type === 'QUEUE_REVIEW') {
    enqueueReview(payload).then(() => {
      event.source?.postMessage({ type: 'REVIEW_QUEUED', payload });
    });
  }

  if (type === 'GET_QUEUED_REVIEWS') {
    getQueuedReviews().then((reviews) => {
      event.source?.postMessage({ type: 'QUEUED_REVIEWS', payload: reviews });
    });
  }

  if (type === 'CLEAR_REVIEW_QUEUE') {
    clearQueue().then(() => {
      event.source?.postMessage({ type: 'QUEUE_CLEARED' });
    });
  }

  if (type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
