import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {firefox} from 'playwright';
import {silentFirefoxPrefs,silenceFirefoxPage} from './silent-firefox.mjs';
import {trackFirefoxOpeningRequests,assertFirefoxOpeningRequestsRecovered} from './firefox-art-recovery-requests.mjs';
import {assertScholarHTTPResponses} from './mountainScholar-http-responses.mjs';
import {openingBrowser} from './opening-browser-helpers.mjs';
import {normalEvidenceDir} from './normal-evidence-paths.mjs';
import {withMountainScholarArtFault} from './mountainScholar-art-fault-server.mjs';
import {mountainScholarNormalControls} from './mountainScholar-browser-helpers.mjs';
import {mountainScholarPreflight,mountainScholarSourceHashes,mountainScholarAssetHashes,assertMountainScholarEarlierPreserved,MOUNTAIN_SCHOLAR_BROWSER_LIMITS} from './mountainScholar-browser-evidence.mjs';
import {MOUNTAIN_SCHOLAR_WORDS,MOUNTAIN_SCHOLAR_FACTS,MOUNTAIN_SCHOLAR_PREVIOUS_PAGES,MOUNTAIN_SCHOLAR_TRIAL} from '../src/data/oasis/mountainScholarCurriculum.js';
import {MOUNTAIN_SCHOLAR_MAP,MOUNTAIN_SCHOLAR_FOLIO} from '../src/data/oasis/mountainScholarPlaces.js';
import {NATIVE_WORDS as WORDS} from '../src/data/oasis/roadCurriculum.js';
import {wordModality,openingProgress} from '../src/data/opening/learning.js';
import {mountainScholarReadiness} from '../src/data/oasis/mountainScholarReadiness.js';

// Future actual continuation. A complete real Pass checkpoint is required before launch.
export async function runMountainScholarNormal({profile=process.env.GOGO_PROFILE||'reader',upstream=process.env.GOGO_MOUNTAIN_SCHOLAR_UPSTREAM||'http://127.0.0.1:3133'}={}){
 const predecessor=await mountainScholarPreflight(profile),prior=predecessor.prior,out=normalEvidenceDir('mountain-scholar',profile),sourceHashes=await mountainScholarSourceHashes(),assetHashes=await mountainScholarAssetHashes(),httpGuardSource=await fs.readFile('scripts/mountainScholar-http-responses.mjs');
 assert.equal(WORDS.miad.teachingContext,'The supported card records a time set for the meeting.');assert.equal(WORDS.jadwal.teachingContext,'The planning table puts several stops and times into a schedule.');
 await fs.mkdir(out,{recursive:true});await fs.writeFile(out+'/source-hashes-at-start.json',JSON.stringify(sourceHashes,null,2)+'\n');
 const times=[...prior.opening.trialHistory.map(t=>t.completedAt),...Object.values(prior.opening.words).flatMap(w=>[w.taughtAt,...Object.values(w.modalities||{}).flatMap(m=>[m.taughtAt,m.lastSupportAt,m.lastIndependentAt])])].filter(Number.isFinite),clockStart=Math.max(1700000000000,...times)+120000;
 return withMountainScholarArtFault(async({base,control,hits})=>{
  const browser=await firefox.launch({headless:true,firefoxUserPrefs:silentFirefoxPrefs({'webgl.disabled':true,'dom.serviceWorkers.enabled':false})}),page=await browser.newPage({viewport:{width:390,height:844}}),errors=[],textures=[],requests=trackFirefoxOpeningRequests(page),{failed,responses}=requests;
  await silenceFirefoxPage(page);page.setDefaultTimeout(60000);page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(/texture.*(not found|missing)|missing.*texture/i.test(m.text()))textures.push(m.text());});
  await page.addInitScript(at=>{
   Date.now=()=>Number(sessionStorage.getItem('mountainScholar-clock')||at);
   if(window.AudioContext)window.AudioContext.prototype.resume=()=>Promise.resolve();
   Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{getUserMedia:()=>Promise.reject(new DOMException('Disposable microphone denial','NotAllowedError'))}});
   // Explicit ended-callback fixture, not proof of real decoding, voice or listening.
   HTMLMediaElement.prototype.play=function(){setTimeout(()=>this.dispatchEvent(new Event('ended')),5);return Promise.resolve();};
  },clockStart);
  const h=openingBrowser(page,{settleTimeout:60000,readyTimeout:60000}),c=mountainScholarNormalControls(page,h,{base,out,profile}),{dialog,click,ready,restore,walkTo,scholar,question,exportRestore}=c;
  const state=h.state,save=async(name,value=undefined)=>fs.writeFile(out+'/'+name,JSON.stringify(value??await state(),null,2)+'\n');
  try{
   await page.goto(base+'/?mode=normal');await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable Mountain scholar learner');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready('bedroom');
   await restore(prior,'actual-same-profile-completed-Pass-and-five-pages.json');const entryRoute=await walkTo(MOUNTAIN_SCHOLAR_MAP);await scholar();
   const initial=structuredClone(await state());assert.deepEqual(initial.oasisJourney.campaign.pages,MOUNTAIN_SCHOLAR_PREVIOUS_PAGES);assert.equal(initial.opening.facts.mountainMasterPassed,undefined);assert.deepEqual(initial.opening.words,prior.opening.words);await h.close();await h.flush();await save('initial-state.json',initial);
   const gateFixtures=[];
   for(const kind of ['fact','page'])for(const key of kind==='fact'?MOUNTAIN_SCHOLAR_FACTS:MOUNTAIN_SCHOLAR_PREVIOUS_PAGES){
    const fixture=structuredClone(initial);if(kind==='fact')delete fixture.opening.facts[key];else fixture.oasisJourney.campaign.pages=fixture.oasisJourney.campaign.pages.filter(id=>id!==key);
    await restore(fixture,'actual-checkpoint-with-'+key+'-removed-negative-gate-fixture.json');await scholar();assert(await dialog().getByRole('button',{name:'Try the Mountain scholar challenge',exact:true}).isDisabled());assert.equal(await dialog().getByRole('button',{name:'Collect the Mountain page',exact:true}).count(),0);assert.equal((await state()).opening.facts.mountainMasterPassed,undefined);await h.close();gateFixtures.push({kind,key,removedEvidenceOnly:true});
   }
   const taughtOnly=structuredClone(initial);for(const id of MOUNTAIN_SCHOLAR_WORDS)for(const r of Object.values(taughtOnly.opening.words[id]?.modalities||{}))delete r.delayedRecallAt;
   await restore(taughtOnly,'actual-checkpoint-with-delayed-recall-removed-negative-fixture.json');await scholar(true);assert.equal(await dialog().getByRole('button',{name:'Start calm Mountain scholar trial',exact:true}).count(),0);await h.close();
   const modalityFixture=structuredClone(initial);for(const id of ['miad','jadwal'])if(modalityFixture.opening.words[id])delete modalityFixture.opening.words[id].modalities[wordModality(modalityFixture.opening,id)];
   await restore(modalityFixture,'actual-checkpoint-with-two-modalities-removed-label-fixture.json');await scholar();await click('Study the remaining Mountain words');
   for(const[id,label]of [['miad','Learn schedule, a time set for the meeting'],['jadwal','Learn schedule, several stops and times']]){
    const button=dialog().locator('[data-mountain-scholar-study-word="'+id+'"]');assert.equal(await button.textContent(),label);await button.click();assert.equal(await dialog().locator('[data-word-context="'+id+'"]').textContent(),WORDS[id].teachingContext);await click('Leave for now');
   }await h.close();
   // Restore the unaltered played checkpoint before any counted teaching or recall.
   await restore(initial,'actual-unaltered-Mountain-scholar-entry.json');await scholar();await click('Study the remaining Mountain words');const lessons=[];
   for(let n=0;n<MOUNTAIN_SCHOLAR_WORDS.length;n++){
    const buttons=dialog().locator('[data-mountain-scholar-study-word]');if(!await buttons.count())break;
    const id=await buttons.first().getAttribute('data-mountain-scholar-study-word');await buttons.first().click();await click('Learn this word');await click('Hear the word');await click('Choose the word');assert.equal(await question({assisted:true}),id);await click('Continue');lessons.push(id);
   }
   assert.equal(await dialog().locator('[data-mountain-scholar-study-word]').count(),0);await h.close();const taught=structuredClone(await state());
   for(const id of MOUNTAIN_SCHOLAR_WORDS)assert(taught.opening.words[id]?.taughtAt&&taught.opening.words[id].modalities?.[wordModality(taught.opening,id)]?.taughtAt);
   assert.equal(openingProgress(taught.opening,clockStart,MOUNTAIN_SCHOLAR_TRIAL).taught,189);for(const[id,v]of Object.entries(prior.opening.words))if(!lessons.includes(id))assert.deepEqual(taught.opening.words[id],v);await save('taught-state.json',taught);
   await page.evaluate(at=>sessionStorage.setItem('mountainScholar-clock',String(at)),clockStart+120000);await page.getByRole('button',{name:'Word book',exact:true}).click();const recalled=[];
   for(const[index,id]of MOUNTAIN_SCHOLAR_WORDS.entries()){
    if(index%25===0)console.log(profile+': actual Mountain independent recall '+(index+1)+' of 189');
    const row=page.getByRole('dialog',{name:'Opening word book'}).locator('div > div').filter({has:page.getByText(WORDS[id].ar,{exact:true})}).last();await row.getByRole('button',{name:'Practise from memory',exact:true}).click();assert.equal(await question(),id);recalled.push(id);await page.getByRole('button',{name:'Word book',exact:true}).click();
   }
   await page.getByRole('dialog',{name:'Opening word book'}).getByRole('button',{name:'Close',exact:true}).click();const recalledState=structuredClone(await state());assert.equal(mountainScholarReadiness(recalledState,clockStart+120000).ready,true);assert.equal(mountainScholarReadiness(recalledState,clockStart+120000).strong,189);
   for(const id of MOUNTAIN_SCHOLAR_WORDS){const m=wordModality(taught.opening,id);assert.equal(recalledState.opening.words[id].modalities[m].independent,(taught.opening.words[id].modalities[m].independent||0)+1);}await save('recalled-state.json',recalledState);
   await scholar(true);assert.deepEqual((await state()).oasisJourney.mountainScholar.readings,[]);await click('Start calm Mountain scholar trial');const answered=[],restores=[];
   for(let index=0;index<189;index++){
    if(index===48){await h.flush();const partial=structuredClone(await state());await save('partial-state.json',partial);await page.reload();await ready(MOUNTAIN_SCHOLAR_MAP);await h.moment();assert.deepEqual((await state()).opening.trial,partial.opening.trial);restores.push({index,reload:true});}
    if(index===73){const partial=structuredClone(await state());await exportRestore('actual-Mountain-scholar-73-answer-public-backup.json',partial);await h.moment();assert.equal((await state()).opening.trial.index,73);restores.push({index,actualPublicBackupExportAndImport:true});}
    answered.push(await question());
   }
   const passed=structuredClone(await state());assert.equal(new Set(answered).size,189);assert.equal(passed.opening.facts.mountainMasterPassed,true);assert.equal(passed.opening.trialHistory.filter(t=>t.district==='mountainMaster').length,1);assert.deepEqual(passed.oasisJourney.campaign.pages,MOUNTAIN_SCHOLAR_PREVIOUS_PAGES);await click('Continue');await h.close();await save('trial-state.json');
   const beforePage=structuredClone(await state());await h.approach(MOUNTAIN_SCHOLAR_FOLIO);await h.moment();await click('Collect the Mountain page');assert.deepEqual((await state()).oasisJourney.campaign.pages,[...MOUNTAIN_SCHOLAR_PREVIOUS_PAGES,'mountain_village']);await page.screenshot({path:out+'/sixth-page-phone.png'});await h.close();await h.approach(MOUNTAIN_SCHOLAR_FOLIO);await h.moment();assert.equal(await dialog().getByRole('button',{name:'Collect the Mountain page',exact:true}).count(),0);await h.close();
   const earned=structuredClone(await state());for(const key of ['words','letters','trialHistory'])assert.deepEqual(earned.opening[key],beforePage.opening[key]);await h.flush();await page.reload();await ready(MOUNTAIN_SCHOLAR_MAP);assert.equal(await page.evaluate(id=>window.__OPENING_GAME__.scene.getScene('OpeningScene').map.sprites.find(s=>s.objectId===id).asset,MOUNTAIN_SCHOLAR_FOLIO),'mountain-scholar-folio-open');
   await exportRestore('actual-earned-sixth-page-public-backup.json',earned);await page.getByRole('button',{name:'Word book',exact:true}).click();await page.getByRole('button',{name:'View the eight-page journey',exact:true}).click();await dialog().getByText('6 of 8 manuscript pages collected.',{exact:true}).waitFor();await click('Read the Mountain page');await dialog().getByText('Page 6 of 8: the checked plan.',{exact:true}).waitFor();await h.close();
   const returnRoute=await walkTo('sheltercourt'),earlierWorldRoute=await walkTo('counciltent');await h.flush();const final=structuredClone(await state());assertMountainScholarEarlierPreserved(final,prior);await save('page-state.json',final);
   const normal=await h.normalSave();assert(normal.idb.length>0);await page.goto(base+'/opening?mode=demo');await ready('bedroom');await h.travel(MOUNTAIN_SCHOLAR_MAP);await h.approach(MOUNTAIN_SCHOLAR_FOLIO);await h.moment();await click('Skip practice');await h.close();await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Mountain scholar',exact:true}).click();await ready(MOUNTAIN_SCHOLAR_MAP);await h.flush();assert.deepEqual(await h.normalSave(),normal);
   requests.beginArtFault();await page.request.post(control);await page.reload();await page.getByText(/Opening art could not load/).waitFor();assert(hits.length>0);await page.getByRole('button',{name:'Return to the campaign',exact:true}).click();await page.getByRole('button',{name:'Open menu',exact:true}).waitFor();const recovered=await h.campaignReady();assert.equal(recovered.renderer,1);await h.flush();assert.deepEqual(await h.normalSave(),normal);await page.request.delete(control);requests.beginRecoveredOpening();await page.goto(base+'/opening?mode=demo');await ready(MOUNTAIN_SCHOLAR_MAP);assert.deepEqual(await h.normalSave(),normal);
   const requestRecovery=await assertFirefoxOpeningRequestsRecovered(page,requests,'/mountain-scholar-folio-open.png');
   assert.deepEqual(errors,[]);assert.deepEqual(textures,[]);const httpResponseGuard=await assertScholarHTTPResponses(page,responses);assert.deepEqual(await fs.readFile('scripts/mountainScholar-http-responses.mjs'),httpGuardSource);assert.deepEqual(await mountainScholarSourceHashes(),sourceHashes);assert.deepEqual(await mountainScholarAssetHashes(),assetHashes);
   const result={browser:'Firefox',profile,actualPassCheckpoint:predecessor.path,actualPassCheckpointSHA256:predecessor.sha256,actualPassResultSHA256:predecessor.resultSHA256,sourceHashes,assetHashes,gateFixtures,negativeFixturesNotUsedToEarnPage:true,lessons,currentTaughtModalityWords:189,currentDelayedIndependentRecalls:recalled.length,perfectTrialAnswers:answered.length,restores,entryRoute,returnRoute,earlierWorldRoute,separateNearbyPageCollection:true,idempotentSixthPage:true,oldPagesAndUnrelatedWordsPreserved:true,pagePreservesWordsLettersAndTrialHistory:true,recapsRequired:false,normalLocalAndIndexedDbExactAcrossDemoAndRecovery:true,actualHTTPArtFailures:hits,artFailureRemovedAndOpeningRecovered:true,canvasRecovery:recovered,explicitModelEndedCallbacks:true,explicitRecallClock:{clockStart,recallAt:clockStart+120000},unrelatedScheduledReviewSuppressed:true,microphone:'denial fixture, not invoked',responses:responses.length,errors,limits:MOUNTAIN_SCHOLAR_BROWSER_LIMITS,humanAcceptance:'pending',releaseReady:false};
   Object.assign(result,{requestRecovery,httpResponseGuard,httpGuardSourceSHA256:await import('node:crypto').then(({createHash})=>createHash('sha256').update(httpGuardSource).digest('hex')),failed:requestRecovery.unexpectedFailures});await save('result.json',result);await fs.writeFile(out+'/exit-code.txt','0\n');console.log(JSON.stringify({profile,recalls:189,perfectAnswers:189,page:6,actualPassPredecessor:predecessor.sha256}));return result;
  }catch(e){await save('network-at-failure.json',{responses,failed,errors,textures});await fs.writeFile(out+'/exit-code.txt','1\n');await fs.writeFile(out+'/failure.txt',e.stack+'\n');await page.screenshot({path:out+'/failure.png'}).catch(()=>{});await save('failure-state.json').catch(()=>{});await save('failure-dialogs.json',await page.locator('[role="dialog"]').allTextContents()).catch(()=>{});throw e;}
  finally{await browser.close();}
 },{upstream});
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await runMountainScholarNormal();
