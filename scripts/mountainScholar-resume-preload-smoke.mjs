import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {firefox} from 'playwright';
import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';
import {withMountainScholarArtFault} from './mountainScholar-art-fault-server.mjs';
import {openingBrowser} from './opening-browser-helpers.mjs';
import {mountainScholarNormalControls} from './mountainScholar-browser-helpers.mjs';
import {mountainScholarSourceHashes,mountainScholarAssetHashes} from './mountainScholar-browser-evidence.mjs';
import {MOUNTAIN_SCHOLAR_MAP} from '../src/data/oasis/mountainScholarPlaces.js';
import {COASTAL_ARRIVAL_ART_CONTRACT} from '../src/data/oasis/coastalArrivalPlaces.js';

const root='.local/complete-game-evidence',out=root+'/mountain-scholar-preload-trial-resume-fix';
const checkpoint=root+'/shelter-distinct-choices/gogo-mountain-scholar-reader';
const prior=JSON.parse(await fs.readFile(checkpoint+'/partial-state.json','utf8'));
assert.equal(prior.opening.trial.district,'mountainMaster');assert.equal(prior.opening.trial.index,48);assert.equal(prior.opening.trial.status,'active');
const oldHashes=JSON.parse(await fs.readFile(checkpoint+'/source-hashes-at-start.json','utf8'));
const sourceHashes=await mountainScholarSourceHashes(),assetHashes=await mountainScholarAssetHashes();
const changed=['src/game/scenes/OpeningScene.js','scripts/mountainScholar-browser-helpers.mjs'];
for(const [path,hash]of Object.entries(oldHashes)){
 if(changed.includes(path)){const bytes=await fs.readFile(out+'/before/'+path);assert.equal(createHash('sha256').update(bytes).digest('hex'),hash);}
 else assert.equal(sourceHashes[path],hash,'The actual partial checkpoint source remains unchanged: '+path);
}
await withMountainScholarArtFault(async({base,control,hits})=>{
 const browser=await firefox.launch({headless:true,firefoxUserPrefs:silentFirefoxPrefs({'webgl.disabled':true,'dom.serviceWorkers.enabled':false})});
 const page=await browser.newPage({viewport:{width:390,height:844}});await silenceFirefoxPage(page);page.setDefaultTimeout(60000);
 const errors=[],responses=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.url().includes('/assets/opening/'))responses.push({url:r.url(),status:r.status()});});
 const h=openingBrowser(page,{readyTimeout:60000}),c=mountainScholarNormalControls(page,h,{base,out,profile:'reader'});
 try{
  await page.goto(base+'/?mode=normal');await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable actual trial-resume continuation');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await c.ready('bedroom');
  await c.restore(prior,'actual-failed-run-48-answer-checkpoint.json');await h.moment();await page.locator('[data-opening-question]').waitFor();
  assert.deepEqual((await h.state()).opening.trial,prior.opening.trial);
  const loaded=await page.evaluate(ids=>{const s=window.__OPENING_GAME__.scene.getScene('OpeningScene');return Object.fromEntries(ids.map(id=>[id,s.textures.exists('opening:'+id)]));},['mountain-scholar-folio-open',...Object.keys(COASTAL_ARRIVAL_ART_CONTRACT.pieces)]);
  assert(Object.values(loaded).every(Boolean));
  await h.flush();await page.reload();await c.ready(MOUNTAIN_SCHOLAR_MAP);await h.moment();await page.locator('[data-opening-question]').waitFor();assert.deepEqual((await h.state()).opening.trial,prior.opening.trial);
  await page.request.post(control);await page.reload();await page.getByText(/Opening art could not load: opening:mountain-scholar-folio-open/).waitFor();assert(hits.length>0);
  await page.request.delete(control);await page.reload();await c.ready(MOUNTAIN_SCHOLAR_MAP);await h.moment();assert.deepEqual((await h.state()).opening.trial,prior.opening.trial);assert.deepEqual(errors,[]);
  assert.deepEqual(await mountainScholarSourceHashes(),sourceHashes);assert.deepEqual(await mountainScholarAssetHashes(),assetHashes);
  const result={browser:'Firefox',silence:{processVolumePreference:'0.0',elementsMuted:true,elementVolume:0},actualCheckpoint:checkpoint+'/partial-state.json',actualTrialIndex:48,trialUnchangedAcrossRestoreReloadAndArtRecovery:true,loadedAlternateArt:loaded,realHTTPArtFailures:hits,sourceHashes,assetHashes,responses:responses.length,errors,actualPlayedPage:false,acceptedPages:5,releaseReady:false};
  await fs.writeFile(out+'/smoke-result.json',JSON.stringify(result,null,2)+'\n');await fs.writeFile(out+'/smoke-exit-code.txt','0\n');console.log(JSON.stringify({actualTrialIndex:48,activeTrialRetained:true,alternateArt:Object.keys(loaded).length,realHTTPFailures:hits.length}));
 }catch(e){await fs.writeFile(out+'/smoke-exit-code.txt','1\n');await fs.writeFile(out+'/smoke-failure.txt',e.stack+'\n');await page.screenshot({path:out+'/smoke-failure.png'}).catch(()=>{});throw e;}
 finally{await browser.close();}
},{upstream:process.env.GOGO_MOUNTAIN_SCHOLAR_UPSTREAM||'http://127.0.0.1:3178'});
