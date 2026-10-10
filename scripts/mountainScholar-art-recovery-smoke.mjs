// Real compiled recovery only, using an intact earned checkpoint from a rejected run.
// This neither earns another page nor converts the rejected journey into acceptance.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {firefox} from 'playwright';
import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';
import {trackFirefoxOpeningRequests,assertFirefoxOpeningRequestsRecovered} from './firefox-art-recovery-requests.mjs';
import {withMountainScholarArtFault} from './mountainScholar-art-fault-server.mjs';
import {bedouinStoriesProduction} from './bedouin-stories-public-helpers.mjs';
import {openingBrowser} from './opening-browser-helpers.mjs';
import {mountainScholarPublicCanvas} from './mountainScholar-browser-helpers.mjs';
import {mountainScholarSourceHashes,mountainScholarAssetHashes,mountainScholarSHA} from './mountainScholar-browser-evidence.mjs';
import {buildBackup} from '../src/services/saveManager.js';

const root='.local/complete-game-evidence',out=root+'/mountain-scholar-art-recovery-smoke';
const original=root+'/mountain-scholar-fault-navigation-rejected/gogo-mountain-scholar-reader';
const bytes=await fs.readFile(original+'/page-state.json'),prior=JSON.parse(bytes);
assert.equal(prior.oasisJourney.campaign.pages.length,6);assert.equal(prior.opening.facts.mountainMasterPassed,true);
assert.equal(prior.opening.trialHistory.filter(row=>row.district==='mountainMaster'&&row.status==='passed').length,1);
const oldHashes=JSON.parse(await fs.readFile(original+'/source-hashes-at-start.json','utf8')),sourceHashes=await mountainScholarSourceHashes(),assetHashes=await mountainScholarAssetHashes();
for(const[file,hash]of Object.entries(oldHashes))if(file.startsWith('src/'))assert.equal(sourceHashes[file],hash,'The real checkpoint production source stays exact: '+file);
await fs.mkdir(out,{recursive:true});
await withMountainScholarArtFault(async({base,control,hits})=>{
 const browser=await firefox.launch({headless:true,firefoxUserPrefs:silentFirefoxPrefs({'webgl.disabled':true,'dom.serviceWorkers.enabled':false})}),page=await browser.newPage({viewport:{width:390,height:844}});
 await silenceFirefoxPage(page);page.setDefaultTimeout(60000);
 const requests=trackFirefoxOpeningRequests(page),errors=[];page.on('pageerror',error=>errors.push(error.message));
 const world=bedouinStoriesProduction(page,{interactionRetryMs:3000}),normalSave=openingBrowser(page).normalSave;
 let sentinel;
 const ready=async()=>{await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});await page.waitForTimeout(300);};
 try{
  await page.goto(base+'/?mode=normal');await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable silent recovery checkpoint');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready();
  await page.goto(base+'/game?mode=normal');await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();await page.getByLabel('Choose a backup file to restore').setInputFiles({name:'actual-rejected-run-earned-six-page-checkpoint.json',mimeType:'application/json',buffer:Buffer.from(buildBackup(prior))});await page.waitForURL(url=>/\/(game|opening)$/.test(url.pathname));
  await page.goto(base+'/game?mode=normal');await mountainScholarPublicCanvas(page);await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByText('Paused',{exact:true}).waitFor();await page.waitForTimeout(800);sentinel=await normalSave();assert(sentinel.idb.length>0);await fs.writeFile(out+'/normal-sentinel.json',JSON.stringify(sentinel,null,2)+'\n');
  await page.goto(base+'/opening?mode=demo');await ready();await world.travel('mountainscholarroom');assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false);
  requests.beginArtFault();await page.request.post(control);await page.reload();await page.getByText(/Opening art could not load: opening:mountain-scholar-folio-open/).waitFor();assert(hits.length>0);await page.getByRole('button',{name:'Return to the campaign',exact:true}).click();await page.getByRole('button',{name:'Open menu',exact:true}).waitFor();const recoveredCanvas=await mountainScholarPublicCanvas(page);await page.screenshot({path:out+'/actual-recovered-campaign.png'});assert.deepEqual(await normalSave(),sentinel);
  await page.request.delete(control);requests.beginRecoveredOpening();await page.goto(base+'/opening?mode=demo');await ready();await world.travel('mountainscholarroom');assert.deepEqual(await normalSave(),sentinel);
  const requestRecovery=await assertFirefoxOpeningRequestsRecovered(page,requests,'/mountain-scholar-folio-open.png');assert.deepEqual(errors,[]);assert.deepEqual(await mountainScholarSourceHashes(),sourceHashes);assert.deepEqual(await mountainScholarAssetHashes(),assetHashes);
  const result={browser:'Firefox',compiledPublicControlsOnly:true,actualCheckpoint:original+'/page-state.json',actualCheckpointSHA256:mountainScholarSHA(bytes),rejectedJourneyRemainsRejected:true,sourceHashes,assetHashes,actualHTTPArtFailures:hits,recoveredCanvas,requestRecovery,normalStoresExact:true,errors,silent:{firefoxVolume:'0.0',elementsMuted:true,volume:0},newPageEarned:false,acceptedDistricts:35,acceptedPages:5,releaseReady:false};await fs.writeFile(out+'/result.json',JSON.stringify(result,null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');console.log(JSON.stringify({recoveredCanvas,controlledCancellations:requestRecovery.controlledSceneCancellations.length,normalStoresExact:true}));
 }catch(error){await fs.writeFile(out+'/failure.txt',error.stack+'\n');await fs.writeFile(out+'/exit-code.txt','1\n');await fs.writeFile(out+'/normal-at-failure.json',JSON.stringify(await normalSave(),null,2)+'\n').catch(()=>{});await page.screenshot({path:out+'/failure.png'}).catch(()=>{});throw Error(error.message.slice(0,200)+' Full source and store evidence retained in '+out);}finally{await browser.close();}
},{upstream:process.env.GOGO_MOUNTAIN_SCHOLAR_PUBLIC_UPSTREAM||'http://127.0.0.1:3167/gogo-arabic'});
