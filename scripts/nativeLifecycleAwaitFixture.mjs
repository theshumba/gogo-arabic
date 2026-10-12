// A small real Firefox DOM fixture, with explicitly synthetic registration and worker objects.
// This grants no game, installed-worker, offline, save, learning or player evidence.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';
import {registerHooks} from 'node:module';
import {pathToFileURL} from 'node:url';
import {firefox} from 'playwright';
import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';
import {ROOT,sha,nativeLifecycleAwaitPaths,nativeLifecycleAwaitProtected} from './nativeLifecycleAwaitPrepare.mjs';
import * as original from './nativeUpdateSettlementObserve.mjs';
await nativeLifecycleAwaitProtected();
const relative=process.env.NATIVE_LIFECYCLE_FIXTURE_DIR||'.local/nativeLifecycleAwait/actual-firefox-fixture';assert(relative.startsWith('.local/nativeLifecycleAwait/')&&!relative.split('/').includes('..'));const directory=path.resolve(ROOT,relative);assert(directory.startsWith(path.join(ROOT,'.local/nativeLifecycleAwait')+path.sep));await assert.rejects(fs.access(directory));await fs.mkdir(directory,{recursive:true});
const plan=JSON.parse(await fs.readFile(path.resolve(ROOT,nativeLifecycleAwaitPaths.retainedPlan))),manifest=JSON.parse(await fs.readFile(path.resolve(ROOT,nativeLifecycleAwaitPaths.manifest))),row=manifest.rows[0],candidate=await fs.readFile(path.resolve(ROOT,row.candidate));assert.equal(sha(candidate),row.loadedSHA256);
assert.equal(JSON.parse(await fs.readFile(path.resolve(ROOT,'node_modules/playwright/package.json'))).version,'1.60.0');assert.equal(sha(await fs.readFile(plan.firefoxExecutablePin.path)),plan.firefoxExecutablePin.sha256);
const browser=await firefox.launch({headless:true,executablePath:plan.firefoxExecutable,firefoxUserPrefs:silentFirefoxPrefs()}),errors=[],checks=[],documents=[],loaded=[];let hook,context;
const baseURL='http://127.0.0.1:53311/native-lifecycle-fixture/';
const write=async(name,value)=>fs.writeFile(path.join(directory,name),JSON.stringify(value,null,2)+'\n',{flag:'wx'});
async function fixture(mode){
 const page=await context.newPage();await silenceFirefoxPage(page);page.on('pageerror',error=>errors.push(String(error)));
 await page.route('**/*',async route=>{const request=route.request();documents.push({url:request.url(),method:request.method(),locallyFulfilled:true,actualExternalNetwork:false});assert.equal(request.url(),baseURL);await route.fulfill({status:200,contentType:'text/html',body:'<!doctype html><title>Synthetic lifecycle fixture</title><p>Muted source fixture</p>'});});
 await page.goto(baseURL);await page.evaluate(({baseURL,mode})=>{
  const worker={scriptURL:new URL('sw.js',baseURL).href,state:'activated'},registration={scope:baseURL,active:mode==='delayed'||mode==='rejected'?null:worker,waiting:null,installing:mode==='installing'?{...worker,state:'installing'}:null};
  const record={syntheticRegistration:true,syntheticWorker:true,mode,registerCalls:0,getRegistrationCalls:0,forwarding:null,callerRejection:null,registration,worker,learningMarker:'synthetic unchanged',saveMarker:'synthetic unchanged'};
  const serviceWorker={controller:mode==='delayed'||mode==='rejected'?null:worker,async getRegistration(url){record.getRegistrationCalls++;if(url!==baseURL)throw Error('Fixture scope argument changed');return mode==='missing'?undefined:registration;},register(...args){record.registerCalls++;record.receiver=this;record.args=args;record.promise=new Promise((resolve,reject)=>{record.resolve=resolve;record.reject=reject;});return record.promise;}};
  Object.defineProperty(navigator,'serviceWorker',{value:serviceWorker,configurable:true});window.__SYNTHETIC_LIFECYCLE_FIXTURE__=record;
 },{baseURL,mode});
 // Execute the unchanged observation init callback in this synthetic real document.
 // The fixture does not claim an actual application addInitScript/registration installation.
 await original.nativeUpdateSettlementObserveRegistration({addInitScript:(fn,arg)=>page.evaluate(fn,arg)},{baseURL});
 return page;
}
async function register(page,{delay=0,reject=false,removeInstaller=false}={}){
 await page.evaluate(({delay,reject,removeInstaller})=>{
  const f=window.__SYNTHETIC_LIFECYCLE_FIXTURE__,sw=navigator.serviceWorker,options={scope:location.href},returned=sw.register('sw.js',options);f.forwarding={samePromise:returned===f.promise,sameReceiver:f.receiver===sw,sameArguments:f.args[0]==='sw.js'&&f.args[1]===options};returned.catch(error=>{f.callerRejection=String(error);});
  const finish=()=>{if(reject){f.reject(Error('Synthetic actual registration rejection'));return;}sw.controller=f.worker;f.registration.active=f.worker;f.resolve(f.registration);};
  if(delay)setTimeout(finish,delay);else finish();if(removeInstaller)setTimeout(()=>{f.registration.installing=null;},450);
 },{delay,reject,removeInstaller});
}
const summary=async page=>page.evaluate(()=>{const f=window.__SYNTHETIC_LIFECYCLE_FIXTURE__;return{syntheticRegistration:f.syntheticRegistration,syntheticWorker:f.syntheticWorker,registerCalls:f.registerCalls,getRegistrationCalls:f.getRegistrationCalls,forwarding:f.forwarding,callerRejection:f.callerRejection,learningMarker:f.learningMarker,saveMarker:f.saveMarker};});
try{
 context=await browser.newContext({viewport:{width:480,height:320},serviceWorkers:'block'});
 const canonicalURL=pathToFileURL(path.resolve(ROOT,nativeLifecycleAwaitPaths.observe)).href;
 // Original helper was loaded first for the real negative probe; a query gives a fresh private module.
 hook=registerHooks({load(url,ctx,next){const u=new URL(url);u.search='';u.hash='';if(u.href!==canonicalURL||!url.includes('?lifecycle-private-fixture'))return next(url,ctx);loaded.push({canonical:nativeLifecycleAwaitPaths.observe,canonicalSHA256:row.canonicalSHA256,candidate:row.candidate,actualLoadedSHA256:sha(candidate)});return{format:'module',source:candidate.toString(),shortCircuit:true};}});
 const corrected=await import(canonicalURL+'?lifecycle-private-fixture');
 {
  const page=await fixture('delayed');await register(page,{delay:700});const start=performance.now(),oldValue=await original.nativeUpdateSettlementLifecycle(page,baseURL,{wait:true}),elapsed=performance.now()-start,afterOld=await summary(page);assert.equal(oldValue,false);assert.equal(afterOld.getRegistrationCalls,1);let desiredReadinessAssertionFailed=false;try{assert.equal(oldValue?.complete,true);}catch{desiredReadinessAssertionFailed=true;}assert(desiredReadinessAssertionFailed);await write('original-async-false-probe.json',{sourceFixture:true,actualFirefox:true,syntheticRegistration:true,syntheticWorker:true,actualOldValue:oldValue,elapsedMilliseconds:elapsed,getRegistrationCalls:afterOld.getRegistrationCalls,desiredReadinessAssertionFailed,gameProof:false});
  const ready=await corrected.nativeUpdateSettlementLifecycle(page,baseURL,{wait:true}),s=await summary(page);assert.equal(ready.complete,true);assert(s.getRegistrationCalls>1);assert.deepEqual(s.forwarding,{samePromise:true,sameReceiver:true,sameArguments:true});checks.push({name:'delayed readiness and original receiver arguments promise',passed:true,synthetic:true,realElapsedMilliseconds:performance.now()-start,registrationReads:s.getRegistrationCalls});await page.close();
 }
 {
  const page=await fixture('installing');await register(page,{removeInstaller:true});const start=performance.now(),ready=await corrected.nativeUpdateSettlementLifecycle(page,baseURL,{wait:true}),s=await summary(page);assert.equal(ready.complete,true);assert.equal(ready.installing,null);assert(performance.now()-start>=350);assert(s.getRegistrationCalls>1);checks.push({name:'installer blocks despite activated current and active workers',passed:true,synthetic:true,realElapsedMilliseconds:performance.now()-start});await page.close();
 }
 {
  const page=await fixture('rejected');await register(page,{delay:150,reject:true});await assert.rejects(corrected.nativeUpdateSettlementLifecycle(page,baseURL,{wait:true}),/actual application registration failed: Error: Synthetic actual registration rejection/);const s=await summary(page);assert.match(s.callerRejection,/Synthetic actual registration rejection/);assert.equal(s.registerCalls,1);checks.push({name:'original registration rejection preserved',passed:true,synthetic:true});await page.close();
 }
 {
  const page=await fixture('ready');await register(page);const before=await summary(page),a=await original.nativeUpdateSettlementLifecycle(page,baseURL),b=await corrected.nativeUpdateSettlementLifecycle(page,baseURL);assert.deepEqual(a,b);assert.equal(b.complete,true);const render=await corrected.nativeUpdateSettlementRenderTurn(page);assert.equal(render.actualRenderTurn,true);assert.equal(render.timeOrigin,b.timeOrigin);const after=await summary(page);assert.equal(after.learningMarker,before.learningMarker);assert.equal(after.saveMarker,before.saveMarker);assert.equal(after.registerCalls,1);checks.push({name:'unchanged read render turn and synthetic save learning markers',passed:true,synthetic:true});await page.close();
 }
 {
  const page=await fixture('ready');await register(page);await page.evaluate(()=>window.__SYNTHETIC_LIFECYCLE_FIXTURE__.registration.scope+='changed');await assert.rejects(corrected.nativeUpdateSettlementLifecycle(page,baseURL,{wait:true}),/registration scope changed/);await page.evaluate(baseURL=>{const f=window.__SYNTHETIC_LIFECYCLE_FIXTURE__;f.registration.scope=baseURL;f.worker.scriptURL+='changed';},baseURL);await assert.rejects(corrected.nativeUpdateSettlementLifecycle(page,baseURL,{wait:true}),/another worker script/);checks.push({name:'scope and worker script errors remain errors',passed:true,synthetic:true});await page.close();
 }
 {
  const page=await fixture('missing'),start=performance.now();console.log(JSON.stringify({sourceFixture:true,phase:'missing-registration-real-60000ms-timeout',actualGame:false}));await assert.rejects(corrected.nativeUpdateSettlementLifecycle(page,baseURL,{wait:true}),/did not complete within 60000 milliseconds/);const elapsed=performance.now()-start,s=await summary(page);assert(elapsed>=59000&&elapsed<70000);assert(s.getRegistrationCalls>1);assert.equal(s.registerCalls,0);checks.push({name:'missing registration real60s timeout with no helper registration',passed:true,synthetic:true,realElapsedMilliseconds:elapsed,registrationReads:s.getRegistrationCalls});await page.close();
 }
 const expectedSyntheticPageerrors=['Error: The actual application registration failed: Error: Synthetic actual registration rejection','Error: The actual native registration scope changed','Error: The actual native registration has another worker script'];assert.deepEqual(errors,expectedSyntheticPageerrors);assert.equal(loaded.length,1);await nativeLifecycleAwaitProtected();await write('observations.json',{sourceFixture:true,actualFirefox:true,actualDisposableFirefoxLaunches:1,syntheticRegistration:true,syntheticWorkers:true,realServiceWorkersInstalled:0,installedPlaywright:'1.60.0',firefoxExecutable:plan.firefoxExecutablePin,silent:{processVolumeScale:'0.0',mediaCreated:0,microphoneUsed:false},checks,loaded,documents,pageerrors:errors,expectedSyntheticPageerrors,unexpectedPageerrors:[],gamePageerrorHandlingChanged:false,actualGame:false,actualGameBrowser:0,actualInstalled:false,actualOffline:false,actualWholeJourney:false,actualPlayerAcceptance:false,published:false});console.log(JSON.stringify({sourceFixture:true,actualFirefox:true,passed:checks.length,failed:0,originalAsyncFalseReproduced:true,realTimeoutMilliseconds:60000,syntheticPageerrorsRetained:errors.length,actualGame:false,actualInstalled:false,published:false}));
}catch(error){await write('fixture-failure.json',{sourceFixture:true,error:String(error),stack:error.stack,checks,pageerrors:errors,loaded,actualGame:false,published:false});throw error;}
finally{hook?.deregister();await context?.close();await browser.close();}
