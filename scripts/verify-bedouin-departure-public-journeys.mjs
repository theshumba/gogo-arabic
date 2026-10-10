import {firefox} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {bedouinStoriesProduction} from './bedouin-stories-public-helpers.mjs';
import {publicCampCameraPortal} from './bedouin-welcome-camera-public-portals.mjs';
import {openingBrowser} from './opening-browser-helpers.mjs';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {buildBackup} from '../src/services/saveManager.js';
import {bedouinDepartureConversation,bedouinDepartureTurn,bedouinDepartureReadings,validateBedouinDeparture,DEPARTURE_RETURNS} from '../src/data/oasis/bedouinDeparture.js';
import {BEDOUIN_DEPARTURE_LOADS} from '../src/data/oasis/bedouinDeparturePlaces.js';
import {getOpeningMap} from '../src/data/opening/placements.js';

const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3166/gogo-arabic';
const out=process.env.GOGO_DEPARTURE_PUBLIC_OUT||'.local/complete-game-evidence/gogo-bedouin-departure-public-journeys';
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
const world=bedouinStoriesProduction(page,{interactionRetryMs:3000}),rawNormalSave=openingBrowser(page).normalSave;
let previousNormalKeys=[];
async function normalSave(){
 const snapshot=await rawNormalSave();
 const observed=await page.evaluate(previous=>{
  const keys=new Set(previous);for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(key&&!key.startsWith('gogo-demo:'))keys.add(key);}
  const local=Object.fromEntries([...keys].sort().map(key=>[key,localStorage.getItem(key)]).filter(([,value])=>value!==null));
  return {local,keys:[...keys].sort(),objectKeys:Object.keys(localStorage).filter(key=>!key.startsWith('gogo-demo:')).sort()};
 },previousNormalKeys);
 previousNormalKeys=observed.keys;await fs.writeFile(out+'/last-normal-storage-enumeration.json',JSON.stringify(observed,null,2)+'\n');
 return {...snapshot,local:observed.local};
}
const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click();
const back=()=>click('Back to the departure story'),entry=async()=>(await world.journey()).campDeparture;
const ready=async()=>{await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});};
const portal=publicCampCameraPortal(page,world,ready);
const waitWork=phase=>page.waitForFunction(phase=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).campDeparture.work.phase===phase,phase,{timeout:240000});
const waitTurn=(turn,phase,last)=>page.waitForFunction(({turn,phase,last})=>{const s=JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).campDeparture;return s.turn===turn&&(!last||s.phase!==phase);},{turn,phase,last});

async function conversation(turns,{speech=false,restores,positions}={}){
 const c=bedouinDepartureConversation(await entry());assert(c);
 const name={azizacoordinator:'Aziza',muradcompanion:'Murad',tamimstorekeeper:'Tamim',nuhaplanner:'Nuha',sufyanscholar:'Sufyan',hafsatraveller:'Hafsa'}[c.person];
 console.log('Departure public conversation',c.id);
 for(let n=0;n<c.turns.length;n++){
  const before=await entry(),t=bedouinDepartureTurn(before);
  await click('Hear '+name);
  if(speech&&n===0){
   await click('Practise saying this request');await click('Record my voice');
   await dialog().getByText('The microphone is unavailable. You can say it to yourself and continue.',{exact:true}).waitFor();
   await click('Continue');assert.equal((await entry()).turn,n);assert.deepEqual((await entry()).attempts,[]);
  }
  for(const i of [1,2])await click('Hear reply model '+i);
  await dialog().locator('[data-departure-reply]').first().waitFor();
  const displayed=await dialog().locator('[data-departure-reply]').evaluateAll(items=>items.map(el=>el.dataset.departureReply));
  assert.deepEqual([...displayed].sort(),[...t.choices].sort());positions.push({id:c.id,turn:n,answerIndex:displayed.indexOf(t.answer),displayed});
  if(n===0&&['plan','council'].includes(c.id)){
   await dialog().locator('[data-departure-reply="'+t.choices.find(id=>id!==t.answer)+'"]').click();assert.equal((await entry()).turn,0);
  }
  await dialog().locator('[data-departure-reply="'+t.answer+'"]').click();
  await waitTurn(n===c.turns.length-1?0:n+1,before.phase,n===c.turns.length-1);
  turns.push({role:c.id,turn:n,answer:t.answer,repeat:t.repeat||null});
  if(n===0&&n<c.turns.length-1){
   await back();await page.reload();await ready();await world.approach(c.person,true);
   assert.equal((await entry()).turn,1);assert.deepEqual((await entry()).attempts,[]);restores.push({id:c.id,turn:1,reload:true});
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
 await page.getByPlaceholder('Enter name').fill('Disposable public Departure journey');
 await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready();
 await page.goto(base+'/game?mode=normal',{waitUntil:'domcontentloaded'});
 await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();
 await page.getByLabel('Choose a backup file to restore').setInputFiles({name:'actual-completed-Departure-reader.json',mimeType:'application/json',buffer:Buffer.from(buildBackup(prior))});
 await page.waitForURL(url=>/\/(game|opening)$/.test(url.pathname));
 await page.goto(base+'/game?mode=normal',{waitUntil:'domcontentloaded'});await page.getByRole('button',{name:'Open menu',exact:true}).click();
 await page.getByText('Paused',{exact:true}).waitFor();await page.waitForTimeout(800);const normal=await normalSave();assert(normal.idb.length>0);await fs.writeFile(out+'/normal-before-demo.json',JSON.stringify(normal));
 await page.goto(base+'/opening?mode=demo',{waitUntil:'domcontentloaded'});await ready();
 assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false);
 const journeys=[];
 for(const order of ['blue','green']){
  const started=Date.now(),turns=[],restores=[],positions=[],pictures=[];
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Departure',exact:true}).click();await ready();
  await world.travel('departurecircle');const earlier=await world.journey();
  await world.approach('azizacoordinator',true);await dialog().getByLabel('Your bundle',{exact:true}).selectOption(order);
  await dialog().locator('[data-departure-start]').click();await conversation(turns,{speech:true,restores,positions});
  await world.travel('packingroute');await world.approach('muradcompanion',true);await dialog().locator('[data-departure-meet]').click();await conversation(turns,{restores,positions});
  await world.approach('muradcompanion',true);await dialog().locator('[data-departure-packing]').click();
  const held=structuredClone((await entry()).work);await page.waitForTimeout(1400);assert.deepEqual((await entry()).work,held);await back();
  const bundle=BEDOUIN_DEPARTURE_LOADS[order];await world.approach(bundle.id);await dialog().locator('[data-departure-take="'+order+'"]').click();assert.equal((await entry()).work.loads[order],'player');
  const carried=out+'/'+order+'-carrying.png';await page.screenshot({path:carried});pictures.push(carried);await back();await page.reload();await ready();assert.equal((await entry()).work.loads[order],'player');restores.push({playerCarrying:true,reload:true});
  await world.approach(bundle.destination.on);await dialog().locator('[data-departure-load="'+order+'"]').click();assert.equal((await entry()).work.loads[order],'loaded');assert.equal((await entry()).loadingReported,false);await back();
  await waitWork('await-inspection');await world.approach('departure-load-manifest-card');await dialog().locator('[data-departure-inspect]').click();assert.equal((await entry()).work.inspected,true);assert.equal((await entry()).work.reported,false);await back();
  await page.reload();await ready();assert.equal((await entry()).work.phase,'await-report');restores.push({phase:'await-report',reload:true});
  await world.approach('muradcompanion',true);await dialog().locator('[data-departure-meet]').click();await conversation(turns,{restores,positions});
  for(const[map,person]of [['caravanstore','tamimstorekeeper'],['maptent','nuhaplanner'],['counciltent','sufyanscholar'],['mountainroad','hafsatraveller']]){
   await world.travel(map);await world.approach(person,true);await dialog().locator('[data-departure-meet]').click();await conversation(turns,{restores,positions});
   const path=out+'/'+order+'-'+map+'.png';await page.screenshot({path});pictures.push(path);
  }
  for(const r of bedouinDepartureReadings(await entry())){
   await world.travel(r.map);await world.approach(r.object);for(const i of [1,2])await click('Hear complete model '+i);
   await dialog().locator('[data-departure-reading="'+r.answer+'"]').click();await back();
  }
  for(const[id,person]of Object.entries(DEPARTURE_RETURNS)){
   const journey=await world.journey(),map=['departurecircle','packingroute','counciltent','maptent','caravanstore','mountainroad'].find(map=>getOpeningMap(map,{},null,undefined,journey).people.some(p=>p.id===person));assert(map);
   await world.travel(map);await world.approach(person,true);await dialog().locator('[data-departure-return="'+id+'"]').click();
   if(id==='scholar')for(const choice of ['rest','companionship'])await dialog().locator('[data-departure-personal="'+choice+'"]').click();await back();
  }
  await world.travel('maptent');await world.approach('departure-destination-picture');await dialog().locator('[data-departure-discover]').click();await back();
  await world.travel('departurecircle');await world.approach('departure-circle-rest');await click('Rest on the supported bench');await back();
  await world.approach('azizacoordinator',true);await click('Try the Departure word trial');await click('Complete this trial for the demo');await back();if(await dialog().isVisible())await back();
  const done=await entry();validateBedouinDeparture(done,{demo:true});assert.equal(turns.length,26);assert.equal(done.repetitions,3);
  assert.equal(done.readings.length,5);assert.equal(done.returns.length,6);assert.equal(done.personal,'companionship');assert(done.discovery&&done.rested&&done.reported&&done.work.reported);
  assert.deepEqual(done.work.loads,{blue:'loaded',green:'loaded'});assert.deepEqual(done.attempts,[]);assert.deepEqual(done.practised,[]);assert((await world.opening()).facts.campDeparturePassed);
  assert.deepEqual([...new Set(positions.map(p=>p.answerIndex))].sort(),[0,1]);
  for(const[k,v]of Object.entries(earlier))if(k!=='campDeparture')assert.deepEqual((await world.journey())[k],v);
  const after=await normalSave();await fs.writeFile(out+'/normal-after-'+order+'.json',JSON.stringify(after));assert.deepEqual(after,normal);
  journeys.push({order,lastLandmark:done.lastLandmark,turns,restores,positions,pictures,partialPackingReload:true,panelHoldsCompanion:true,actualPlayerAndCompanionLoadingNotChapterCompletion:true,readings:done.readings,returns:done.returns,optionalMicrophoneDenialPreservesTurnAndAttempts:true,normalStoresExact:true,elapsedMs:Date.now()-started});
  console.log('Departure public completed',order);
 }
 await world.travel('watchground');await portal('camp-departure-arrival-path','departurecircle');await portal('departure-stars-return','watchground');await page.reload();await ready();assert.equal((await world.opening()).map,'watchground');
 const before=await world.journey();await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Departure',exact:true}).click();await ready();
 assert.equal((await entry()).phase,'idle');for(const[k,v]of Object.entries(before))if(k!=='campDeparture')assert.deepEqual((await world.journey())[k],v);
 const finalNormal=await normalSave();await fs.writeFile(out+'/normal-after-reset.json',JSON.stringify(finalNormal));assert.deepEqual(finalNormal,normal);assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);
 assert(responses.every(r=>[200,304].includes(r.status)||r.status===206&&r.url.endsWith('.wav')));
 const sourceHashes={};for(const p of ['scripts/verify-bedouin-departure-public-journeys.mjs','scripts/bedouin-stories-public-helpers.mjs','scripts/bedouin-welcome-camera-public-portals.mjs','src/components/Opening/BedouinDepartureMoment.jsx','src/components/Opening/ModelledExchange.jsx','src/game/scenes/OpeningScene.js','src/game/systems/BedouinDepartureCompanion.js','src/data/opening/modelledReplyChoices.js','src/data/oasis/bedouinDeparture.js','src/data/opening/placements.js','src/store/slices/oasisJourneySlice.js','src/store/slices/demoSlice.js'])sourceHashes[p]=createHash('sha256').update(await fs.readFile(p)).digest('hex');
 const result={browser:'Firefox',build:build.version,precacheFiles:build.files.length,developmentHooksAbsent:true,backgroundServiceWorkerDisabled:true,sourceHashes,actualCompletedNormalStarsPredecessorSha256:createHash('sha256').update(bytes).digest('hex'),journeys,physicalStarsEntryDepartureReturnReload:true,scopedResetPreservesEarlierLeaves:true,normalLocalStorageAndIndexedDbExact:true,actualMutedMediaAtFourTimesSpeed:true,microphone:'explicit disposable denial fixture; no captured speech or assessment',clock:'Unmodified real clock',normalStorageEnumeration:'Storage.length/key plus every baseline key queried with getItem; missing values are still failures',responses:responses.length,errors,failed,humanLanguageAudioSceneLearnerDeviceControllerDurationTransfer:'pending',releaseReady:false};
 await fs.writeFile(out+'/result.json',JSON.stringify(result,null,2)+'\n');await fs.writeFile(out+'/responses.json',JSON.stringify(responses,null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');
 console.log(JSON.stringify({build:build.version,journeys:journeys.length,normalStoresExact:true}));
}catch(e){
 await fs.writeFile(out+'/exit-code.txt','1\n');await fs.writeFile(out+'/failure.txt',e.stack+'\n');await page.screenshot({path:out+'/failure.png'}).catch(()=>{});
 await fs.writeFile(out+'/failure-state.json',JSON.stringify(await world.journey().catch(()=>null))).catch(()=>{});await fs.writeFile(out+'/failure-dialog.json',JSON.stringify(await dialog().allTextContents())).catch(()=>{});throw e;
}finally{await browser.close();}
