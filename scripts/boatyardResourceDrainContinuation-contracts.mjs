// Real muted Firefox, local fixture documents and response bodies. No game or earned save.
import http from 'node:http';import fs from 'node:fs/promises';import path from 'node:path';import assert from 'node:assert/strict';
import {firefox} from 'playwright';
import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';
import {trackFirefoxOpeningRequests,assertFirefoxOpeningRequestsRecovered} from './firefox-art-recovery-requests.mjs';
import {installBoatyardResourceDrainContinuation,boatyardResourceDrainNavigation,boatyardResourceDrainNavigate,boatyardResourceDrainReload,boatyardResourceDrainRestoreFile,boatyardResourceDrainEvidence,boatyardResourceRequestEvidence} from './boatyardResourceDrainContinuation.mjs';
import {ROOT,OUT,sha,protectBoatyardResourceDrainContinuation} from './boatyardResourceDrainContinuation-bootstrap.mjs';
const output=process.env.BOATYARD_RESOURCE_DRAIN_CONTRACT_OUTPUT;assert(output?.startsWith(OUT+'/contracts/')&&!output.includes('..'));assert.equal(await fs.stat(path.join(ROOT,output)).catch(()=>null),null);await protectBoatyardResourceDrainContinuation();await fs.mkdir(path.join(ROOT,output),{recursive:true});
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=','base64'),hold=new Map(),counts=new Map(),checks=[];
let caseID=0;
const leaf=JSON.stringify({sourceFixtureOnly:true,neverPlayedParent:true,opening:{words:{},letters:{},trial:null,trialHistory:[]},oasisJourney:{synthetic:true}});
const html=`<!doctype html><meta charset="utf-8"><canvas width="390" height="844"></canvas><button id="start">Start picture batch</button><button id="leave">Save / Load</button><input type="file" aria-label="Choose a backup file to restore"><script>
if(!localStorage.getItem('resource-fixture-unearned'))localStorage.setItem('resource-fixture-unearned',${JSON.stringify(leaf)});
window.fixtureXHR=[];window.fixtureLoadEnds=[];
document.querySelector('#start').onclick=()=>{const xhr=new XMLHttpRequest();xhr.open('GET','/assets/kenmi/base/buildings/buildings/houses/wood/house-1-wood-base-blue.png?case='+new URLSearchParams(location.search).get('case'));xhr.responseType='blob';window.fixtureXHR.push(xhr);xhr.onload=()=>window.fixtureLoadEnds.push({status:xhr.status,bytes:xhr.response.size});xhr.send();};
document.querySelector('#leave').onclick=()=>{for(const xhr of window.fixtureXHR)if(xhr.readyState!==4)xhr.abort();document.querySelector('canvas')?.remove();history.pushState({},'', '/save-load?mode=normal');};
document.querySelector('input').onchange=()=>location.assign('/game?mode=normal&case='+new URLSearchParams(location.search).get('case'));
</script>`;
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1');
 if(url.pathname.endsWith('.png')){
  const id=url.searchParams.get('case'),count=(counts.get(id)||0)+1;counts.set(id,count);
  const payload=id==='bad-recovery'?Buffer.from('Fixture corrupt response, not PNG data'):png;
  res.writeHead(200,{'content-type':'image/png','content-length':payload.length,'cache-control':'no-store'});
  if(count===1){hold.set(id,res);res.write(payload.subarray(0,8));res.on('close',()=>{if(hold.get(id)===res)hold.delete(id);});}
  else res.end(payload);return;
 }
 res.writeHead(200,{'content-type':'text/html','cache-control':'no-store'});res.end(html);
});
await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});const base='http://127.0.0.1:'+server.address().port;
const browser=await firefox.launch({headless:true,firefoxUserPrefs:silentFirefoxPrefs({'webgl.disabled':true,'dom.serviceWorkers.enabled':false})});
let active;
async function fixture({controlled=false,id=String(++caseID),installed=true}={}){
 const page=await browser.newPage({viewport:{width:390,height:844}});await silenceFirefoxPage(page);
 const requests=trackFirefoxOpeningRequests(page,{includeCampaignImages:true});if(installed)installBoatyardResourceDrainContinuation(page);
 await page.goto(base+'/game?mode=normal&case='+id);await page.waitForLoadState('networkidle',{timeout:60000});
 const before=await page.evaluate(()=>localStorage.getItem('resource-fixture-unearned'));
 const driftBefore=boatyardResourceDrainEvidence.length,ledgerBefore=boatyardResourceRequestEvidence.length;
 if(controlled)requests.beginArtFault();
 const response=page.waitForResponse(row=>new URL(row.url()).searchParams.get('case')===id&&row.url().endsWith('case='+id));await page.getByRole('button',{name:'Start picture batch',exact:true}).click();await response;
 assert(hold.has(id));return{page,requests,id,before,driftBefore,ledgerBefore};
}
function release(id){const res=hold.get(id);assert(res&&!res.writableFinished);const body=id==='bad-recovery'?Buffer.from('Fixture corrupt response, not PNG data'):png;res.end(body.subarray(8));}
async function boundedAction(f,action){const result=action();await new Promise(resolve=>setTimeout(resolve,40));assert(hold.has(f.id));assert.equal(boatyardResourceDrainEvidence.at(-1).status,'pending');release(f.id);return result;}
async function observe(name,body){
 active=null;try{const facts=await body();checks.push({name,passed:true,...facts});}
 catch(error){checks.push({name,passed:false,error:error.stack});if(active)await active.page.screenshot({path:path.join(ROOT,output+'/'+checks.length+'-failure.png')}).catch(()=>{});throw error;}
 finally{if(active)await active.page.close();}
}
try{
 await observe('A document navigation waits for the current old PNG body without cancellation',async()=>{const f=active=await fixture();const response=await boundedAction(f,()=>boatyardResourceDrainNavigate(f.page,base+'/opening?mode=normal&case='+f.id));assert.equal(response.status(),200);assert(new URL(f.page.url()).pathname==='/opening');assert.deepEqual(f.requests.failed,[]);assert.equal(await f.page.evaluate(()=>localStorage.getItem('resource-fixture-unearned')),f.before);return{drains:structuredClone(boatyardResourceDrainEvidence.slice(f.driftBefore)),learningUnchanged:true};});
 await observe('Reload holds until requestfinished, preserving the original reload result',async()=>{const f=active=await fixture();const response=await boundedAction(f,()=>boatyardResourceDrainReload(f.page));assert.equal(response.status(),200);assert.deepEqual(f.requests.failed,[]);assert.equal(await f.page.evaluate(()=>localStorage.getItem('resource-fixture-unearned')),f.before);return{drains:structuredClone(boatyardResourceDrainEvidence.slice(f.driftBefore)),learningUnchanged:true};});
 await observe('A same-URL public file restore retains the real main-frame navigation guard',async()=>{const f=active=await fixture();await boundedAction(f,()=>boatyardResourceDrainRestoreFile(f.page,{name:'unearned-source-fixture.json',mimeType:'application/json',buffer:Buffer.from(f.before)}));assert.equal(new URL(f.page.url()).pathname,'/game');assert.deepEqual(f.requests.failed,[]);assert.equal(await f.page.evaluate(()=>localStorage.getItem('resource-fixture-unearned')),f.before);return{drains:structuredClone(boatyardResourceDrainEvidence.slice(f.driftBefore)),sameURLDocumentActuallyNavigated:true,sourceFixtureOnly:true,learningUnchanged:true};});
 await observe('The shorter declared fixture timeout retains the pending body and refuses to leave',async()=>{const f=active=await fixture(),beforeURL=f.page.url();await assert.rejects(()=>boatyardResourceDrainNavigation(f.page,{maximumWaitMilliseconds:600}),/Current resource bodies did not drain/);assert.equal(f.page.url(),beforeURL);assert(hold.has(f.id));const failure=structuredClone(boatyardResourceDrainEvidence.at(-1));assert.equal(failure.status,'error');assert.equal(failure.pendingRequestSequencesAtEnd.length,1);assert.equal(failure.maximumWaitMilliseconds,600);release(f.id);await boatyardResourceDrainNavigation(f.page);return{refusedPendingBody:true,retainedFailure:failure,productionMaximumWaitMilliseconds:60000,noForcedRoute:true};});
 await observe('An unexpected abort remains recorded and rejected by the unchanged original guard',async()=>{const f=active=await fixture();const failed=f.page.waitForEvent('requestfailed',{predicate:r=>r.url().includes('case='+f.id)});await f.page.getByRole('button',{name:'Save / Load',exact:true}).click();await failed;await boatyardResourceDrainNavigation(f.page);await assert.rejects(()=>assertFirefoxOpeningRequestsRecovered(f.page,f.requests,'/coastalBoatyard-kit-held.png'),/Unexpected opening request failures remain failures/);assert.equal(f.requests.failed.length,1);const ledger=boatyardResourceRequestEvidence.slice(f.ledgerBefore).filter(row=>row.outcome==='failed');assert.equal(ledger.length,1);assert.equal(ledger[0].failure,'NS_BINDING_ABORTED');assert.equal(ledger[0].bodyCompletionObserved,false);return{actualStrictFailureRetained:true,failedRequests:f.requests.failed,requestLedger:structuredClone(ledger)};});
 await observe('The original controlled cancellation still requires real recovered 200 PNG bytes',async()=>{const f=active=await fixture({controlled:true});const failed=f.page.waitForEvent('requestfailed',{predicate:r=>r.url().includes('case='+f.id)});await f.page.getByRole('button',{name:'Save / Load',exact:true}).click();await failed;f.requests.beginRecoveredOpening();await boatyardResourceDrainNavigation(f.page);const recovered=await assertFirefoxOpeningRequestsRecovered(f.page,f.requests,'/coastalBoatyard-kit-held.png');assert.equal(recovered.controlledSceneCancellations.length,1);assert.equal(recovered.controlledSceneCancellations[0].recoveryHTTPStatus,200);assert.equal(recovered.controlledSceneCancellations[0].recoverySHA256,sha(png));return{recovery:recovered,originalByteGuardExact:true};});
 await observe('A corrupt recovered response cannot satisfy the original PNG-byte check',async()=>{const f=active=await fixture({controlled:true,id:'bad-recovery'});const failed=f.page.waitForEvent('requestfailed',{predicate:r=>r.url().includes('case=bad-recovery')});await f.page.getByRole('button',{name:'Save / Load',exact:true}).click();await failed;await boatyardResourceDrainNavigation(f.page);await assert.rejects(()=>assertFirefoxOpeningRequestsRecovered(f.page,f.requests,'/coastalBoatyard-kit-held.png'),/actual PNG data/);return{invalidResponseBytesRejected:true,originalByteGuardExact:true};});
 await observe('An unenrolled public page forwards the exact old navigation behavior',async()=>{const f=active=await fixture({installed:false});await boatyardResourceDrainNavigation(f.page);assert(hold.has(f.id));assert.equal(boatyardResourceDrainEvidence.length,f.driftBefore);release(f.id);await f.page.waitForFunction(()=>window.fixtureLoadEnds.length===1);assert.deepEqual(f.requests.failed,[]);return{publicFallbackOldBehaviorExact:true,noPublicLedgerInstalled:true};});
 const proof={sourceOnly:true,sourceFixtureOnly:true,checks,passed:checks.length,failed:0,skipped:0,actualSilentFirefox:true,actualHTTPResponseBodies:true,actualCompiledGame:false,actualPlayer:false,actualWholeParent:false,actualWholeRetry:false,originalUnexpectedRequestAndPNGGuardsExact:true,productionQuietMilliseconds:500,productionMaximumWaitMilliseconds:60000,published:false};await fs.writeFile(path.join(ROOT,output+'/observations.json'),JSON.stringify(proof,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify({sourceOnly:true,passed:checks.length,failed:0,skipped:0,observations:output+'/observations.json',actualGame:false,actualWholeRetry:false,published:false}));
}catch(error){await fs.writeFile(path.join(ROOT,output+'/failure.txt'),error.stack+'\n',{flag:'wx'});await fs.writeFile(path.join(ROOT,output+'/observations.json'),JSON.stringify({sourceOnly:true,sourceFixtureOnly:true,checks,passed:checks.filter(row=>row.passed).length,failed:1,skipped:0,actualWholeParent:false,published:false},null,2)+'\n',{flag:'wx'});throw error;}
finally{await browser.close();server.closeAllConnections();await new Promise(resolve=>server.close(resolve));await protectBoatyardResourceDrainContinuation();}
