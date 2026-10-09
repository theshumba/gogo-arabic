import {firefox}from'playwright';
import fs from'node:fs/promises';
import assert from'node:assert/strict';
import {createHash}from'node:crypto';
import {withStarsArtFault}from'./stars-art-fault-server.mjs';
import {openingBrowser}from'./opening-browser-helpers.mjs';
import {buildBackup}from'../src/services/saveManager.js';
const out='.local/complete-game-evidence/stars-art-http-recovery',priorPath='.local/complete-game-evidence/gogo-bedouin-stars-reader/trial-state.json';await fs.mkdir(out,{recursive:true});
const bytes=await fs.readFile(priorPath),prior=JSON.parse(bytes);assert.equal(prior.opening.facts.campStarsPassed,true);assert.equal(prior.opening.trialHistory.length,12);
await withStarsArtFault(async({base,control,hits})=>{
 const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true,'dom.serviceWorkers.enabled':false}}),page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];page.setDefaultTimeout(90000);page.on('pageerror',e=>errors.push(e.message));const h=openingBrowser(page,{readyTimeout:90000});
 try{
  await page.goto(base+'/?mode=normal');await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable Stars recovery learner');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await h.ready('bedroom');
  await page.goto(base+'/game?mode=normal');await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();await page.getByLabel('Choose a backup file to restore').setInputFiles({name:'actual-earned-Stars-trial-checkpoint.json',mimeType:'application/json',buffer:Buffer.from(buildBackup(prior))});await page.waitForURL(url=>/\/(game|opening)$/.test(url.pathname));
  await page.goto(base+'/game?mode=normal');await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByText('Paused',{exact:true}).waitFor();await page.waitForTimeout(800);const normal=await h.normalSave();assert(normal.idb.length>0);
  await page.request.post(control);await page.goto(base+'/opening?mode=demo');await page.getByText(/Opening art could not load/).waitFor();assert(hits.length>0);await page.screenshot({path:out+'/actual-http-missing-art.png'});
  await page.getByRole('button',{name:'Return to the campaign',exact:true}).click();await page.getByRole('button',{name:'Open menu',exact:true}).waitFor();const canvas=await h.campaignReady();assert.equal(canvas.renderer,1);await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByText('Paused',{exact:true}).waitFor();await page.waitForTimeout(800);assert.deepEqual(await h.normalSave(),normal);assert.deepEqual(errors,[]);
  const result={browser:'Firefox',ownedPassedReaderCheckpoint:priorPath,checkpointSha256:createHash('sha256').update(bytes).digest('hex'),sourceNormalAttempt:47751,sourceNormalAttemptExit:1,doesNotConvertFailedFullRunToAccepted:true,actualHttp404ImageRequests:hits,actualMissingArtScreen:true,canvasCampaignRecovery:canvas,seededNormalLocalStorageAndIndexedDbExact:true,errors,limits:'Final missing-art recovery checked separately through a local HTTP fault after the actual passed reader checkpoint. Full normal same-profile replays remain pending. No offline or human review claim.',releaseReady:false};await fs.writeFile(out+'/result.json',JSON.stringify(result,null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');console.log(JSON.stringify({http404:hits.length,canvas,normalStoresExact:true,errors}));
 }catch(e){console.error(e.stack);await page.screenshot({path:out+'/failure.png'}).catch(()=>{});await fs.writeFile(out+'/exit-code.txt','1\n');throw e;}finally{await browser.close();}
});
