// A disposable HTTP/XHR lifecycle fixture, never the compiled game or a played parent.
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {firefox} from 'playwright';
import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';
import {coastalArrivalDrainNavigation} from './coastalArrival-browser-navigation.mjs';
import {trackFirefoxOpeningRequests,assertFirefoxOpeningRequestsRecovered} from './firefox-art-recovery-requests.mjs';
import {ROOT,OUT,sha,protectBoatyardResourceDrainContinuation} from './boatyardResourceDrainContinuation-bootstrap.mjs';

const phase=process.env.BOATYARD_RESOURCE_DRAIN_FIXTURE_PHASE;
assert(['before','after'].includes(phase));
const output=process.env.BOATYARD_RESOURCE_DRAIN_FIXTURE_OUTPUT;
assert(output?.startsWith(OUT+'/fixtures/')&&!output.includes('..'));
assert.equal(await fs.stat(path.join(ROOT,output)).catch(()=>null),null);
await protectBoatyardResourceDrainContinuation();await fs.mkdir(path.join(ROOT,output),{recursive:true});
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=','base64');
const fixtureLeaf={sourceFixtureOnly:true,neverPlayedParent:true,opening:{map:'synthetic-campaign',words:{},trial:null,trialHistory:[]},oasisJourney:{synthetic:true}};
const pending=new Map(),closed=[],checks=[];let next=0;
const html=`<!doctype html><meta charset="utf-8"><title>Disposable resource lifecycle fixture</title>
<canvas width="390" height="844"></canvas><button id="start">Start picture batch</button><button id="leave">Save / Load</button>
<script>
localStorage.setItem('resource-fixture-unearned',${JSON.stringify(JSON.stringify(fixtureLeaf))});
window.fixtureXHR=[];window.fixtureLoadEnds=[];
document.querySelector('#start').onclick=()=>{const xhr=new XMLHttpRequest();xhr.open('GET','/assets/kenmi/base/buildings/buildings/houses/wood/house-1-wood-base-blue.png?hold=1&sequence='+Date.now());xhr.responseType='blob';window.fixtureXHR.push(xhr);xhr.onload=()=>window.fixtureLoadEnds.push({status:xhr.status,bytes:xhr.response.size});xhr.send();};
document.querySelector('#leave').onclick=()=>{for(const xhr of window.fixtureXHR)if(xhr.readyState!==4)xhr.abort();document.querySelector('canvas')?.remove();history.pushState({},'', '/save-load?mode=normal');};
</script>`;
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1');
 if(url.pathname.endsWith('.png')){
  res.writeHead(200,{'content-type':'image/png','content-length':png.length,'cache-control':'no-store'});
  if(url.searchParams.has('hold')){const id=++next;pending.set(id,{res,url:url.href,bodyFinished:false});res.write(png.subarray(0,8));res.on('close',()=>{closed.push({id,bodyFinished:res.writableFinished});pending.delete(id);});}
  else res.end(png);return;
 }
 res.writeHead(200,{'content-type':'text/html','cache-control':'no-store'});res.end(html);
});
await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
const base='http://127.0.0.1:'+server.address().port;
const browser=await firefox.launch({headless:true,firefoxUserPrefs:silentFirefoxPrefs({'webgl.disabled':true,'dom.serviceWorkers.enabled':false})});
let current;
async function pageFixture(){
 const page=await browser.newPage({viewport:{width:390,height:844}});await silenceFirefoxPage(page);
 const requests=trackFirefoxOpeningRequests(page,{includeCampaignImages:true});
 const continuation=phase==='after'?await import('./boatyardResourceDrainContinuation.mjs'):null;
 if(continuation)continuation.installBoatyardResourceDrainContinuation(page);
 await page.goto(base+'/game?mode=normal');await page.waitForLoadState('networkidle',{timeout:60000});
 const original=(await page.evaluate(()=>({value:localStorage.getItem('resource-fixture-unearned'),developerStore:Boolean(window.__GOGO_STORE__),developerGame:Boolean(window.__PHASER_GAME__)})));
 assert.equal(original.developerStore,false);assert.equal(original.developerGame,false);
 const response=page.waitForResponse(r=>r.url().includes('hold=1'));
 await page.getByRole('button',{name:'Start picture batch',exact:true}).click();await response;
 assert.equal(pending.size,1);assert.equal(await page.evaluate(()=>window.fixtureLoadEnds.length),0);
 return{page,requests,continuation,original};
}
async function retained(record){
 const proof={sourceOnly:true,sourceFixtureOnly:true,phase,checks,actualHTTPServer:true,actualSilentFirefox:true,actualCompiledGame:false,actualPlayer:false,actualWholeRetry:false,actualWholeParent:false,originalRequestGuardUnchanged:true,originalPNGBytesSHA256:sha(png),published:false,...record};
 await fs.writeFile(path.join(ROOT,output+'/observations.json'),JSON.stringify(proof,null,2)+'\n',{flag:'wx'});
 return proof;
}
try{
 current=await pageFixture();const {page,requests,original}=current;
 const began=performance.now();
 if(phase==='before'){
  await coastalArrivalDrainNavigation(page);
  const drainElapsedMilliseconds=Math.round(performance.now()-began),stillPending=pending.size===1;
  assert(stillPending,'The historical networkidle milestone must reproduce the live pending response body');
  const failedEvent=page.waitForEvent('requestfailed',{predicate:r=>r.url().includes('hold=1')});
  await page.getByRole('button',{name:'Save / Load',exact:true}).click();await failedEvent;
  assert.equal(requests.failed.length,1);assert.equal(requests.failed[0].error,'NS_BINDING_ABORTED');
  let rejection;try{await assertFirefoxOpeningRequestsRecovered(page,requests,'/coastalBoatyard-kit-held.png');}catch(error){rejection=error.stack;}
  assert(rejection?.includes('Unexpected opening request failures remain failures.'));
  assert.equal(await page.evaluate(()=>localStorage.getItem('resource-fixture-unearned')),original.value);
  checks.push({name:'New response bodies complete before client-side Save / Load leaves the old loader',passed:false,originalDrainReturnedWithPendingBody:true,drainElapsedMilliseconds,actualUnexpectedCancellations:requests.failed,originalStrictGuardRejected:true,rejection,learningUnchanged:true});
  console.log(JSON.stringify(await retained({actualFailureReproduced:true,exactHistoricalWholeTransitionKnown:false,failed:1,passed:0})));
  assert.fail('Original navigation admitted an unfinished fresh picture body after a historical networkidle milestone');
 }
 const {continuation}=current;
 const drain=continuation.boatyardResourceDrainNavigation(page);
 await new Promise(resolve=>setTimeout(resolve,40));
 assert.equal(pending.size,1);assert.equal(continuation.boatyardResourceDrainEvidence.at(-1).status,'pending');
 for(const {res}of pending.values())res.end(png.subarray(8));
 await drain;
 assert.equal(await page.evaluate(()=>window.fixtureLoadEnds.length),1);
 await page.getByRole('button',{name:'Save / Load',exact:true}).click();
 assert.deepEqual(requests.failed,[]);assert.deepEqual(await assertFirefoxOpeningRequestsRecovered(page,requests,'/coastalBoatyard-kit-held.png'),{unexpectedFailures:[],controlledSceneCancellations:[],eachCancelledImageRecovered:true});
 assert.equal(await page.evaluate(()=>localStorage.getItem('resource-fixture-unearned')),original.value);
 checks.push({name:'Current requestfinished body plus fresh quiet precedes the client route',passed:true,resourceDrains:structuredClone(continuation.boatyardResourceDrainEvidence),actualFailedRequests:requests.failed,actualLoadedPNGBytes:await page.evaluate(()=>window.fixtureLoadEnds),learningUnchanged:true,developerHooksAbsent:true});
 console.log(JSON.stringify(await retained({actualLifecycleGapCorrectedInFixture:true,exactHistoricalWholeTransitionKnown:false,failed:0,passed:checks.length})));
}catch(error){
 await fs.writeFile(path.join(ROOT,output+'/failure.txt'),error.stack+'\n',{flag:'wx'});
 if(!await fs.stat(path.join(ROOT,output+'/observations.json')).catch(()=>null))await retained({failure:error.stack,failed:1,passed:checks.filter(row=>row.passed).length});
 if(current)await current.page.screenshot({path:path.join(ROOT,output+'/failure.png')}).catch(()=>{});
 throw error;
}finally{
 await browser.close();server.closeAllConnections();await new Promise(resolve=>server.close(resolve));
 await protectBoatyardResourceDrainContinuation();
}
