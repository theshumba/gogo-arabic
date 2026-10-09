import {firefox} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {bedouinStoriesProduction} from './bedouin-stories-public-helpers.mjs';
import {publicCampCameraPortal} from './bedouin-welcome-camera-public-portals.mjs';
import {openingBrowser} from './opening-browser-helpers.mjs';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {buildBackup} from '../src/services/saveManager.js';
import {bedouinStarsConversation,bedouinStarsTurn,bedouinStarsReadings,validateBedouinStars,STARS_RETURNS} from '../src/data/oasis/bedouinStars.js';
import {BEDOUIN_STARS_ROUTES} from '../src/data/oasis/bedouinStarsPlaces.js';
import {getOpeningMap} from '../src/data/opening/placements.js';

const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3166/gogo-arabic';
const out=process.env.GOGO_STARS_PUBLIC_OUT||'.local/complete-game-evidence/gogo-bedouin-stars-public-journeys';
await fs.mkdir(out,{recursive:true});
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true,'dom.serviceWorkers.enabled':false}});
const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[],failed=[],responses=[];
page.setDefaultTimeout(90000);
await page.addInitScript(()=>{
 const OriginalAudio=window.Audio;
 window.Audio=function(src){const a=new OriginalAudio(src);a.muted=true;a.playbackRate=4;return a;};
 Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{getUserMedia:()=>Promise.reject(new DOMException('Disposable microphone denial','NotAllowedError'))}});
});
page.on('pageerror',e=>errors.push(e.message));
page.on('requestfailed',r=>{if(r.url().includes('/assets/opening/'))failed.push({url:r.url(),error:r.failure()?.errorText});});
page.on('response',r=>{if(r.url().includes('/assets/opening/'))responses.push({url:r.url(),status:r.status()});});
const world=bedouinStoriesProduction(page,{interactionRetryMs:3000}),normalSave=openingBrowser(page).normalSave;
const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click();
const back=()=>click('Back to the ridge story'),entry=async()=>(await world.journey()).campStars;
const ready=async()=>{await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});};
const portal=publicCampCameraPortal(page,world,ready);
const waitWork=phase=>page.waitForFunction(phase=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).campStars.work.phase===phase,phase,{timeout:240000});
const waitTurn=(turn,phase,last)=>page.waitForFunction(({turn,phase,last})=>{const s=JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).campStars;return s.turn===turn&&(!last||s.phase!==phase);},{turn,phase,last});

async function conversation(turns,{speech=false}={}){
 const c=bedouinStarsConversation(await entry());assert(c);
 const name={nafisasurveyor:'Nafisa',mahdiguide:'Mahdi',lamisobserver:'Lamis',sihamchartkeeper:'Siham',nawfaltraveller:'Nawfal'}[c.person];
 console.log('Stars public conversation',c.id);
 for(let n=0;n<c.turns.length;n++){
  const before=await entry(),t=bedouinStarsTurn(before);
  await click('Hear '+name);
  if(speech&&n===0){
   await click('Practise saying this request');await click('Record my voice');
   await dialog().getByText('The microphone is unavailable. You can say it to yourself and continue.',{exact:true}).waitFor();
   await click('Continue');assert.equal((await entry()).turn,n);
   assert.deepEqual((await entry()).attempts,[]);
  }
  for(const i of [1,2])await click('Hear reply model '+i);
  if(n===0&&['comparison','correction'].includes(c.id)){
   await dialog().locator('[data-stars-reply="'+t.choices.find(id=>id!==t.answer)+'"]').click();assert.equal((await entry()).turn,0);
  }
  await dialog().locator('[data-stars-reply="'+t.answer+'"]').click();
  await waitTurn(n===c.turns.length-1?0:n+1,before.phase,n===c.turns.length-1);
  turns.push({role:c.id,turn:n,answer:t.answer,repeat:t.repeat||null});
  if(c.id==='correction'&&n===1){
   await back();await page.reload();await ready();await world.approach(c.person,true);
   assert.equal((await entry()).turn,2);assert.deepEqual((await entry()).attempts,[]);
  }
 }
 await back();
}

try{
 const sw=await fs.readFile('dist/sw.js','utf8'),build=JSON.parse(sw.slice(sw.indexOf('{'),sw.indexOf(';\n')));
 const remote=await(await page.request.get(base+'/sw.js')).text();assert.equal(JSON.parse(remote.slice(remote.indexOf('{'),remote.indexOf(';\n'))).version,build.version);
 const bytes=await readCompletedNormalCheckpoint('bedouin-stars','reader'),prior=JSON.parse(bytes);
 await page.goto(base+'/?mode=normal',{waitUntil:'domcontentloaded'});
 await page.getByRole('button',{name:'Play normally',exact:true}).click();
 await page.getByPlaceholder('Enter name').fill('Disposable public Stars journey');
 await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready();
 await page.goto(base+'/game?mode=normal',{waitUntil:'domcontentloaded'});
 await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();
 await page.getByLabel('Choose a backup file to restore').setInputFiles({name:'actual-completed-Stars-reader.json',mimeType:'application/json',buffer:Buffer.from(buildBackup(prior))});
 await page.waitForURL(url=>/\/(game|opening)$/.test(url.pathname));
 await page.goto(base+'/game?mode=normal',{waitUntil:'domcontentloaded'});await page.getByRole('button',{name:'Open menu',exact:true}).click();
 await page.getByText('Paused',{exact:true}).waitFor();await page.waitForTimeout(800);const normal=await normalSave();assert(normal.idb.length>0);
 await page.goto(base+'/opening?mode=demo',{waitUntil:'domcontentloaded'});await ready();
 assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false);
 const journeys=[];
 for(const route of ['outward','return']){
  const started=Date.now(),turns=[];
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Stars',exact:true}).click();await ready();
  await world.travel('watchground');const earlier=await world.journey();
  await world.approach('nafisasurveyor',true);await dialog().getByLabel('First landmark',{exact:true}).selectOption(route);
  await dialog().locator('[data-stars-start]').click();await conversation(turns,{speech:true});
  await world.approach('nafisasurveyor',true);await dialog().locator('[data-stars-guide]').click();await back();
  await world.travel('charttent');await world.approach('sihamchartkeeper',true);
  const held=structuredClone((await entry()).work);await page.waitForTimeout(1400);assert.deepEqual((await entry()).work,held);await back();
  await world.travel('guidetent');const partial=await entry();await page.reload();await ready();
  assert.equal((await entry()).route,route);await waitWork('await-plan');
  await world.travel('watchground');await world.approach('mahdiguide',true);await dialog().locator('[data-stars-meet]').click();await conversation(turns);
  const stopViews=[];
  for(const stop of BEDOUIN_STARS_ROUTES[route]){
   await world.travel('guidetent');await waitWork('await-observation');await world.travel('ridgeroute');
   await world.approach('mahdiguide',true);await dialog().locator('[data-stars-meet]').click();await conversation(turns);
   const path=out+'/'+route+'-'+stop+'.png';await page.screenshot({path});stopViews.push(path);
  }
  for(const[map,person]of [['observationshelter','lamisobserver'],['charttent','sihamchartkeeper'],['travellerstop','nawfaltraveller']]){
   await world.travel(map);await world.approach(person,true);await dialog().locator('[data-stars-meet]').click();await conversation(turns);
  }
  await world.travel('guidetent');await waitWork('await-report');await world.travel('watchground');
  await world.approach('nafisasurveyor',true);await dialog().locator('[data-stars-meet]').click();await conversation(turns);
  for(const r of bedouinStarsReadings(await entry())){
   await world.travel(r.map);await world.approach(r.object);for(const i of [1,2])await click('Hear complete model '+i);
   await dialog().locator('[data-stars-reading="'+r.answer+'"]').click();await back();
  }
  for(const[id,person]of Object.entries(STARS_RETURNS)){
   const journey=await world.journey(),map=['watchground','ridgeroute','observationshelter','charttent','travellerstop','guidetent'].find(map=>getOpeningMap(map,{},null,undefined,journey).people.some(p=>p.id===person));assert(map);
   await world.travel(map);await world.approach(person,true);await dialog().locator('[data-stars-return="'+id+'"]').click();
   if(id==='observer')for(const view of ['horizon','peak'])await dialog().locator('[data-stars-personal="'+view+'"]').click();await back();
  }
  await world.travel('travellerstop');await world.approach('stars-traveller-discovery-card');await dialog().locator('[data-stars-discover]').click();await back();
  await world.travel('watchground');await world.approach('stars-watch-rest');await click('Rest on the supported bench');await back();
  await world.approach('nafisasurveyor',true);await click('Try the Stars word trial');await click('Complete this trial for the demo');await back();
  if(await dialog().isVisible())await back();
  const done=await entry();validateBedouinStars(done,{demo:true});assert.equal(turns.length,31);assert.equal(done.repetitions,3);
  assert.equal(done.readings.length,4);assert.equal(done.returns.length,6);assert.equal(done.personal,'peak');assert(done.discovery&&done.rested&&done.reported);
  assert.deepEqual(done.attempts,[]);assert.deepEqual(done.practised,[]);assert((await world.opening()).facts.campStarsPassed);
  for(const[k,v]of Object.entries(earlier))if(k!=='campStars')assert.deepEqual((await world.journey())[k],v);
  assert.deepEqual(await normalSave(),normal);
  journeys.push({route,turns,stopViews,guideReload:partial.work,correctionTurnTwoReload:true,panelHoldsGuide:true,actualWalkingNotChapterCompletion:true,readings:done.readings,returns:done.returns,optionalMicrophoneDenialPreservesTurnAndAttempts:true,normalStoresExact:true,elapsedMs:Date.now()-started});
  console.log('Stars public completed',route);
 }
 await world.travel('storycircle');await portal('camp-stars-arrival-path','watchground');await portal('stars-stories-return','storycircle');await page.reload();await ready();assert.equal((await world.opening()).map,'storycircle');
 const before=await world.journey();await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Stars',exact:true}).click();await ready();
 assert.equal((await entry()).phase,'idle');for(const[k,v]of Object.entries(before))if(k!=='campStars')assert.deepEqual((await world.journey())[k],v);
 assert.deepEqual(await normalSave(),normal);assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);
 assert(responses.every(r=>[200,304].includes(r.status)||r.status===206&&r.url.endsWith('.wav')));
 const sourceHashes={};for(const p of ['scripts/verify-bedouin-stars-public-journeys.mjs','scripts/bedouin-stories-public-helpers.mjs','scripts/bedouin-welcome-camera-public-portals.mjs','src/components/Opening/BedouinStarsMoment.jsx','src/components/Opening/ModelledExchange.jsx','src/game/scenes/OpeningScene.js','src/game/systems/BedouinStarsGuide.js','src/data/oasis/bedouinStars.js','src/data/opening/placements.js','src/store/slices/oasisJourneySlice.js','src/store/slices/demoSlice.js'])sourceHashes[p]=createHash('sha256').update(await fs.readFile(p)).digest('hex');
 const result={browser:'Firefox',build:build.version,precacheFiles:build.files.length,developmentHooksAbsent:true,backgroundServiceWorkerDisabled:true,sourceHashes,actualCompletedNormalStarsPredecessorSha256:createHash('sha256').update(bytes).digest('hex'),journeys,physicalStarsEntryReturnReload:true,scopedResetPreservesEarlierLeaves:true,normalLocalStorageAndIndexedDbExact:true,actualMutedMediaAtFourTimesSpeed:true,microphone:'explicit disposable denial fixture; no captured speech or assessment',clock:'Unmodified real clock',responses:responses.length,errors,failed,humanLanguageAudioSceneLearnerDeviceControllerDurationTransfer:'pending',releaseReady:false};
 await fs.writeFile(out+'/result.json',JSON.stringify(result,null,2)+'\n');await fs.writeFile(out+'/responses.json',JSON.stringify(responses,null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');
 console.log(JSON.stringify({build:build.version,journeys:journeys.length,normalStoresExact:true}));
}catch(e){
 await fs.writeFile(out+'/exit-code.txt','1\n');await fs.writeFile(out+'/failure.txt',e.stack+'\n');await page.screenshot({path:out+'/failure.png'}).catch(()=>{});
 await fs.writeFile(out+'/failure-state.json',JSON.stringify(await world.journey().catch(()=>null))).catch(()=>{});await fs.writeFile(out+'/failure-dialog.json',JSON.stringify(await dialog().allTextContents())).catch(()=>{});throw e;
}finally{await browser.close();}
