// Labelled Node/DOM fixtures. No application, save, browser, build or network is loaded.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {MessageChannel} from 'node:worker_threads';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {JSDOM} from 'jsdom';
import {nativeRestoreIntegrationResolveOffer} from './nativeRestoreIntegrationUpdateFlow.mjs';
const baseURL='http://127.0.0.1:3200/',expected={sourceCohort:'a'.repeat(64),shellVersion:'b'.repeat(64)},other={sourceCohort:'c'.repeat(64),shellVersion:'d'.repeat(64)};
const phase=process.env.NATIVE_UPDATE_SETTLEMENT_PHASE||'after',pins=JSON.parse(await fs.readFile('.local/nativeUpdateSettlement/protected-before.json'));
const registrationFile='.local/nativeRestoreIntegration/root-preparations/root-native-restore-v2-20261012T031932Z/source/src/services/nativeWorkerEditionRegistration.js';
assert.equal(createHash('sha256').update(await fs.readFile(registrationFile)).digest('hex'),pins.pins[registrationFile]);
const {createNativeWorkerEditionRegistration}=await import(pathToFileURL(path.resolve(registrationFile)).href);
const flow=phase==='after'?await import('./nativeUpdateSettlementFlow.mjs'):null;
const observation=phase==='after'?await import('./nativeUpdateSettlementObserve.mjs'):null;
const delay=milliseconds=>new Promise(resolve=>setTimeout(resolve,milliseconds));
async function fixture({current=expected,waiting=expected,alreadyWaiting=false,unknownDialog=false}={}){
 let dom,app,registration,controller,showResolve,shown,registerResolve,registerReject,registerPromise;
 const initializers=[],events=[],calls=[],clicks=[],requestedWaits=[],documents=[];
 const learning=Object.freeze({words:['fixture previously learned word'],trialHistory:['fixture retained trial'],credited:false});
 function locator(role,options={},scope=()=>dom.window.document){
  const nodes=()=>[...scope().querySelectorAll(role==='button'?'button':'[role="'+role+'"]')].filter(node=>{const name=node.getAttribute('aria-label')||node.textContent.trim();return options.name instanceof RegExp?options.name.test(name):name===options.name;});
  const selected=()=>{const found=nodes();assert.equal(found.length,1,'Only one exact fixture control');return found[0];};
  return {isVisible:async()=>nodes().length===1,getByRole:(child,opts)=>locator(child,opts,selected),getByText:(text)=>({waitFor:async()=>wait(()=>selected().textContent.includes(text),500)}),click:async()=>{const node=selected();clicks.push(node.textContent.trim());node.dispatchEvent(new dom.window.MouseEvent('click',{bubbles:true}));},waitFor:async options=>wait(()=>options?.state==='hidden'?nodes().length===0:nodes().length===1,500)};
 }
 async function wait(callback,timeout){const start=performance.now();while(performance.now()-start<timeout){if(await callback())return;await delay(5);}throw Error('Labelled DOM fixture bounded wait expired');}
 function evaluate(fn,arg){return dom.window.eval('('+fn.toString()+')')(arg);}
 const page={addInitScript:async(fn,arg)=>{initializers.push({fn,arg});},evaluate:async(fn,arg)=>evaluate(fn,arg),waitForFunction:async(fn,arg,options)=>{assert(Number.isFinite(options?.timeout)&&options.timeout>0&&options.timeout<=60000);requestedWaits.push(options.timeout);let found;await wait(async()=>Boolean(found=await evaluate(fn,arg)),700);return{jsonValue:async()=>JSON.parse(JSON.stringify(found)),dispose:async()=>{}};},getByRole:(role,options)=>locator(role,options),waitForEvent:async(type)=>new Promise(resolve=>{assert.equal(type,'framenavigated');events.push(resolve);}),mainFrame:()=>page,waitForLoadState:async()=>{},isClosed:()=>false};
 function worker(status,state='activated'){
  const value=new dom.window.EventTarget();value.scriptURL=new URL('sw.js',baseURL).href;value.state=state;
  value.postMessage=(request,ports)=>{assert.equal(request.type,'NATIVE_WORKER_EDITION_STATUS');ports[0].postMessage({type:request.type,schema:1,requestID:request.requestID,...status});};return value;
 }
 function offer(){
  if(dom.window.document.querySelector('[aria-label="Keep the updated place"]'))return;
  const section=dom.window.document.createElement('section');section.setAttribute('role','dialog');section.setAttribute('aria-label','Keep the updated place');section.innerHTML='<h2>An offline update is available</h2><button>Prepare the updated place</button><button>Keep playing this edition</button>';
  const buttons=section.querySelectorAll('button');buttons[1].addEventListener('click',()=>section.remove());
  buttons[0].addEventListener('click',()=>{const region=dom.window.document.createElement('section');region.setAttribute('role','region');region.setAttribute('aria-label','Download this place');region.innerHTML='<button>Download this place</button>';region.querySelector('button').addEventListener('click',()=>{region.innerHTML='<p>This edition is ready offline.</p><button>Continue</button>';region.querySelector('button').addEventListener('click',async()=>{await newDocument({current:expected,waiting:null,alreadyWaiting:false});const registered=app.register();registerResolve(registration);await registered;for(const resolve of events.splice(0))resolve(page);});});section.append(region);});
  dom.window.document.body.append(section);showResolve();
 }
 async function newDocument(settings={current,waiting,alreadyWaiting}){
  dom?.window.close();dom=new JSDOM('<!doctype html><html><body></body></html>',{url:baseURL+'opening?mode=normal',runScripts:'outside-only',pretendToBeVisual:true});documents.push(dom.window.performance.timeOrigin);
  for(const name of ['setItem','removeItem','clear'])Object.defineProperty(dom.window.Storage.prototype,name,{value:()=>assert.fail('The fixture must not write learning or save storage')});
  dom.window.MessageChannel=MessageChannel;controller=worker(settings.current||other);
  registration=new dom.window.EventTarget();registration.scope=baseURL;registration.active=controller;registration.waiting=settings.alreadyWaiting&&settings.waiting?worker(settings.waiting,'installed'):null;registration.installing=settings.alreadyWaiting?null:settings.waiting?worker(settings.waiting,'installing'):null;
  shown=new Promise(resolve=>showResolve=resolve);registerPromise=new Promise((resolve,reject)=>{registerResolve=resolve;registerReject=reject;});
  const serviceWorker={controller,getRegistration:async()=>registration,register:function(...args){calls.push({receiver:this,args,promise:registerPromise});return registerPromise;}};
  Object.defineProperty(dom.window.navigator,'serviceWorker',{value:serviceWorker});
  if(unknownDialog){const node=dom.window.document.createElement('section');node.setAttribute('role','dialog');node.setAttribute('aria-label','Fixture teaching or trial');node.textContent='Leave this actual fixture dialog alone';dom.window.document.body.append(node);}
  for(const init of initializers)await evaluate(init.fn,init.arg);
  app=createNativeWorkerEditionRegistration({baseURL,sourceCohort:settings.current?.sourceCohort||other.sourceCohort,beforeActivate:async()=>false,navigator:dom.window.navigator,window:dom.window,MessageChannel,onUpdate:()=>dom.window.requestAnimationFrame(()=>dom.window.requestAnimationFrame(offer)),onError:error=>events.push({registrationError:String(error)})});
  return serviceWorker;
 }
 await newDocument();
 return{page,events,calls,clicks,requestedWaits,documents,learning,newDocument,window:()=>dom.window,registration:()=>registration,offer,shown:()=>shown,startRegistration:()=>app.register(),resolveRegistration:()=>registerResolve(registration),rejectRegistration:error=>registerReject(error),finishInstallation:()=>{const value=registration.installing;if(!value)return;registration.waiting=value;registration.installing=null;value.state='installed';value.dispatchEvent(new dom.window.Event('statechange'));},close:()=>dom.window.close()};
}
async function prepare(f,evidence){
 if(phase==='before')return()=>nativeRestoreIntegrationResolveOffer(f.page,{cohort:expected,baseURL,evidence});
 await observation.nativeUpdateSettlementObserveRegistration(f.page,{baseURL});await f.newDocument();
 return flow.createNativeUpdateSettlement({page:()=>f.page,cohort:expected,baseURL,evidence});
}
test('late registration and installer completion must settle the real offered DOM prompt before a pointer',async()=>{
 const f=await fixture(),evidence=[];try{const settle=await prepare(f,evidence);const running=settle('first-cold-pointer');let returned=false;running.then(()=>returned=true,()=>{});await delay(10);const registration=f.startRegistration();await delay(10);assert.equal(f.calls.length,1);f.resolveRegistration();await registration;await delay(10);if(phase==='after')assert.equal(returned,false,'A matching controller does not mean its new installation has settled');f.finishInstallation();await f.shown();await running;assert.equal(await f.page.getByRole('dialog',{name:'Keep the updated place',exact:true}).isVisible(),false,'A late real offered prompt must not cover the pointer');assert.deepEqual(f.clicks,['Keep playing this edition']);assert.equal(evidence.filter(row=>row.actualPublicChoice).length,1);}finally{f.close();}
});
test('a waiting worker in a fresh document must wait for its later rendered offer',async()=>{
 const f=await fixture({alreadyWaiting:true}),evidence=[];try{const settle=await prepare(f,evidence);const running=settle('new-document');await delay(10);const registration=f.startRegistration();f.resolveRegistration();await registration;await f.shown();await running;assert.equal(await f.page.getByRole('dialog',{name:'Keep the updated place',exact:true}).isVisible(),false,'A waiting worker is not proof that its offer was already dismissed');assert.equal(f.clicks.length,1);}finally{f.close();}
});
if(phase==='after'){
 test('register observation forwards the exact receiver, arguments and original promise without initiating registration',async()=>{
  const f=await fixture();try{await observation.nativeUpdateSettlementObserveRegistration(f.page,{baseURL});const sw=await f.newDocument(),options={type:'module',scope:'/',updateViaCache:'none'},promise=sw.register(new URL('sw.js',baseURL).href,options);assert.equal(f.calls.length,1);assert.equal(f.calls[0].receiver,sw);assert.equal(f.calls[0].args[1],options);assert.equal(promise,f.calls[0].promise);assert.equal(f.window().__NATIVE_UPDATE_SETTLEMENT_OBSERVATION__.pending,1);f.resolveRegistration();await promise;}finally{f.close();}
 });
 test('a genuinely dismissed waiting signature is remembered only within the same real document',async()=>{
  const f=await fixture({alreadyWaiting:true}),evidence=[];try{const settle=await prepare(f,evidence);const first=settle('first');const registered=f.startRegistration();f.resolveRegistration();await registered;await first;assert.equal(f.clicks.length,1);await settle('later-travel');assert.equal(f.clicks.length,1);const firstOrigin=f.documents.at(-1);await f.newDocument({current:expected,waiting:expected,alreadyWaiting:true});assert.notEqual(f.documents.at(-1),firstOrigin);const next=settle('new-document');const second=f.startRegistration();f.resolveRegistration();await second;await next;assert.equal(f.clicks.length,2);assert.equal(evidence.filter(row=>row.actualPublicChoice).length,2);}finally{f.close();}
 });
 test('an unmatched edition is rejected before any public update button is pressed',async()=>{
  const f=await fixture({current:other,waiting:other,alreadyWaiting:true}),evidence=[];try{const settle=await prepare(f,evidence);const running=settle('mismatch');running.catch(()=>{});const registered=f.startRegistration();f.resolveRegistration();await registered;await assert.rejects(running,/matching pinned/);assert.deepEqual(f.clicks,[]);}finally{f.close();}
 });
 test('a real registration failure is preserved and bounded instead of being treated as installation',async()=>{
  const f=await fixture(),evidence=[];try{const settle=await prepare(f,evidence);const running=settle('registration-failure');running.catch(()=>{});const registered=f.startRegistration();registered.catch(()=>{});f.rejectRegistration(Error('Fixture actual registration rejection'));await assert.rejects(registered,/actual registration rejection/);await assert.rejects(running,/actual registration rejection/);assert.deepEqual(f.clicks,[]);}finally{f.close();}
 });
 test('no real application registration cannot be accepted and cannot trigger registration itself',async()=>{
  const f=await fixture(),evidence=[];try{const settle=await prepare(f,evidence);await assert.rejects(settle('missing-app-registration'),/bounded wait expired/);assert.equal(f.calls.length,0);assert.equal(f.clicks.length,0);}finally{f.close();}
 });
 test('settling a matching update leaves an unrelated teaching or trial DOM dialog and fixture learning intact',async()=>{
  const f=await fixture({alreadyWaiting:true,unknownDialog:true}),evidence=[];try{const before=JSON.stringify(f.learning),settle=await prepare(f,evidence),running=settle('unknown-dialog');const registered=f.startRegistration();f.resolveRegistration();await registered;await running;assert.equal(await f.page.getByRole('dialog',{name:'Fixture teaching or trial',exact:true}).isVisible(),true);assert.equal(JSON.stringify(f.learning),before);assert.deepEqual(f.clicks,['Keep playing this edition']);assert(evidence.every(row=>row.learningEvidenceGranted===false));}finally{f.close();}
 });
 test('a different active edition requires the unchanged public completed download and real new-document commit',async()=>{
  const f=await fixture({current:other,waiting:expected,alreadyWaiting:true}),evidence=[];try{const settle=await prepare(f,evidence),running=settle('pinned-waiting-download');const registered=f.startRegistration();f.resolveRegistration();await registered;await running;assert.deepEqual(f.clicks,['Prepare the updated place','Download this place','Continue']);const choice=evidence.find(row=>row.actualPublicChoice);assert.equal(choice.choice,'download-pinned-update');assert.equal(choice.actualCompletedDownloadRequired,true);assert.equal(choice.actualNewDocumentCommit,true);assert.equal(choice.after.current.sourceCohort,expected.sourceCohort);assert(f.documents.length>=3);}finally{f.close();}
 });
}
