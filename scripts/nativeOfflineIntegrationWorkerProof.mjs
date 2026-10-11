// Execute the actual private worker bundle with explicit Node Cache/IndexedDB fixtures, never Firefox.
import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {IDBFactory} from 'fake-indexeddb';
import {worldRuntimeEvidenceRoot as ROOT,worldRuntimeEvidenceSHA as sha} from './worldRuntimeEvidencePreflight.mjs';
export async function nativeOfflineIntegrationWorkerProof(cohortFile) {
  const cohort=JSON.parse(await fs.readFile(path.resolve(ROOT,cohortFile))),site=path.resolve(ROOT,cohort.copyRoot),worker=await fs.readFile(path.join(site,'sw.js'));assert.equal(sha(worker),cohort.worker.sha256);
  const cachesByName=new Map(),handlers=new Map(),requests=[];let online=true;
  const caches={keys:async()=>[...cachesByName.keys()],delete:async key=>cachesByName.delete(key),open:async name=>{if(!cachesByName.has(name)){const items=new Map();cachesByName.set(name,{match:async request=>items.get(typeof request==='string'?request:request.url)?.clone(),put:async(request,response)=>items.set(typeof request==='string'?request:request.url,response.clone()),keys:async()=>[...items.keys()].map(url=>new Request(url))});}return cachesByName.get(name);}};
  const base='http://localhost:3199/',scope={registration:{scope:base},indexedDB:new IDBFactory(),caches,clients:{claim:async()=>{}},skipWaiting:async()=>{},fetch:async(url,options)=>{const requestURL=typeof url==='string'?url:url.url;requests.push({url:requestURL,online,credentials:options?.credentials,redirect:options?.redirect});if(!online)throw Error('Explicit offline fixture');const location=new URL(requestURL);assert.equal(location.origin,new URL(base).origin);const file=path.resolve(site,location.pathname.slice(1));assert(file.startsWith(site+path.sep));return new Response(await fs.readFile(file));},addEventListener:(type,handler)=>{if(!handlers.has(type))handlers.set(type,[]);handlers.get(type).push(handler);}};
  const context=vm.createContext({self:scope,crypto:webcrypto,TextEncoder,TextDecoder,URL,Request,Response,Headers,DOMException,AbortController,console,setTimeout,clearTimeout});vm.runInContext(worker.toString(),context,{timeout:15000});assert.equal(handlers.get('fetch')?.length,1,'Exactly one actual composed fetch listener');
  let installation;for(const listener of handlers.get('install'))listener({waitUntil:promise=>installation=promise});await installation;
  let status;for(const listener of handlers.get('message'))listener({data:{type:'NATIVE_WORKER_EDITION_STATUS',requestID:'source-fixture-status'},ports:[{postMessage:value=>status=value}]});assert.equal(status.sourceCohort,cohort.sourceCohort);assert.equal(status.shellVersion,cohort.shellVersion);
  const receive=async request=>{let response;handlers.get('fetch')[0]({request,respondWith:value=>response=value});return response;};
  const index=JSON.parse(await fs.readFile(path.join(ROOT,cohort.nativeIndex))),row=index.models.bab,asset=index.packs[index.maps.backlanes.district].assets.find(a=>a.path.endsWith('.png'));
  const cold=await receive(new Request(new URL(asset.path,base)));assert.equal(cold.status,200);assert.equal(sha(Buffer.from(await cold.arrayBuffer())),asset.sha256);
  const audio=await receive(new Request(new URL(row.path,base)));assert.equal(audio.status,200);assert.equal(audio.headers.get('Content-Type'),'audio/mp4');assert.equal(sha(Buffer.from(await audio.arrayBuffer())),row.sha256);
  online=false;const unavailable=await receive(new Request(new URL(asset.path,base)));assert.equal(unavailable.status,503);
  const navigation=new Request(base+'opening?mode=normal');Object.defineProperty(navigation,'mode',{value:'navigate'});const shell=await receive(navigation);assert.equal(shell.status,200);assert.equal(sha(Buffer.from(await shell.arrayBuffer())),cohort.files.find(file=>file.file==='index.html').sha256);
  const unknown=await receive(new Request(base+'assets/opening/not-allowlisted.png'));assert.equal(unknown.status,503);
  const result={schema:1,cohortFile,cohortSHA256:sha(await fs.readFile(path.resolve(ROOT,cohortFile))),sourceCohort:cohort.sourceCohort,workerSHA256:sha(worker),actualNodeVMExecuted:true,fixtures:'In-memory fake-indexeddb6.2.5, CacheStorage and file-only network fixture; no installed service worker/browser',fetchHandlers:handlers.get('fetch').length,retainedReviewQueue:worker.includes(Buffer.from('QUEUE_REVIEW')),coldEmptyStoreExactPicture:true,coldCanonicalM4AExactBytes:true,offlineIncompleteRejected:true,actualShellFilesInstalledIntoFixture:cohort.shellFiles,fixtureRequests:requests.length,actualInstalled:false,actualOfflineAcceptance:false};return result;
}
if(process.argv[1]===new URL(import.meta.url).pathname){const result=await nativeOfflineIntegrationWorkerProof(process.argv[2]);console.log(JSON.stringify(result));}
