import {firefox} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {bedouinStoriesProduction} from './bedouin-stories-public-helpers.mjs';
import {openingBrowser} from './opening-browser-helpers.mjs';
import {weatherLedger,weatherWorkComplete} from '../src/data/oasis/mountainWeatherWork.js';
import {mountainWeatherConversation,weatherTalkOrder,validateMountainWeather} from '../src/data/oasis/mountainWeather.js';
const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3166/gogo-arabic',out=process.env.GOGO_WEATHER_SKIP_OUT||'.local/complete-game-evidence/gogo-mountain-weather-public-skips';
await fs.mkdir(out,{recursive:true});
const paths=['scripts/verify-mountain-weather-public-skips.mjs','scripts/bedouin-stories-public-helpers.mjs','src/components/Opening/MountainWeatherMoment.jsx','src/components/Opening/OpeningWorld.jsx','src/game/scenes/OpeningScene.js','src/data/oasis/mountainWeather.js','src/store/slices/oasisJourneySlice.js','src/store/slices/demoSlice.js'],sourceHashes={};
for(const path of paths)sourceHashes[path]=createHash('sha256').update(await fs.readFile(path)).digest('hex');
await fs.writeFile(out+'/source-hashes-at-start.json',JSON.stringify(sourceHashes,null,2));
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true,'dom.serviceWorkers.enabled':false}}),page=await browser.newPage({viewport:{width:390,height:844}}),errors=[],failed=[],textures=[],responses=[],routes=[];
page.setDefaultTimeout(30000);
page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(/texture.*(not found|missing)|missing.*texture/i.test(m.text()))textures.push(m.text());});page.on('requestfailed',r=>{if(r.url().includes('/assets/opening/'))failed.push({url:r.url(),error:r.failure()?.errorText});});page.on('response',r=>{if(r.url().includes('/assets/opening/'))responses.push({url:r.url(),status:r.status()});});
await page.addInitScript(()=>{const OriginalAudio=window.Audio;window.Audio=function(src){const audio=new OriginalAudio(src);audio.muted=true;audio.playbackRate=4;return audio;};});
const world=bedouinStoriesProduction(page,{interactionRetryMs:3000}),normalSave=openingBrowser(page).normalSave,dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the Weather story'),entry=async()=>(await world.journey()).mountainWeather;
async function ready(){await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});await page.waitForTimeout(300);}
async function skip(id,steps){const before=await entry();await dialog().locator('[data-weather-check="'+id+'"]').getByRole('button',{name:'Skip practice',exact:true}).click();await page.waitForFunction(before=>JSON.stringify(JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainWeather)!==before,JSON.stringify(before),{timeout:5000});const after=await entry();assert.deepEqual(after.attempts,[]);assert.deepEqual(after.practised,[]);assert.deepEqual(validateMountainWeather(after,{demo:true}),after);steps.push({id,before:before.phase,after:after.phase,revision:after.revision});console.log('Weather full demo skip',id,after.phase);}

try{
 const sw=await fs.readFile('dist/sw.js','utf8'),build=JSON.parse(sw.slice(sw.indexOf('{'),sw.indexOf(';\n'))),remote=await(await page.request.get(base+'/sw.js')).text();assert.equal(JSON.parse(remote.slice(remote.indexOf('{'),remote.indexOf(';\n'))).version,build.version);
 await page.goto(base+'/?mode=normal');await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable Weather skip sentinel');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready();
 await page.goto(base+'/game?mode=normal');await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByText('Paused',{exact:true}).waitFor();await page.waitForTimeout(800);const normal=await normalSave();assert(normal.idb.length>0);
 await page.goto(base+'/opening?mode=demo');await ready();assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false);const earlier=structuredClone(await world.journey());
 for(const variant of ['east-wet','west-wet'])for(const order of ['messenger-first','observer-first']){
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Weather',exact:true}).click();await ready();
  // The public welcome preset selects the authored situation and order only. No later step is jumped.
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByLabel('Weather moment',{exact:true}).selectOption('welcome');await page.getByLabel('Observation side',{exact:true}).selectOption(variant);await page.getByLabel('Weather work order',{exact:true}).selectOption(order);await page.getByRole('button',{name:'Enter Weather moment',exact:true}).click();await ready();
  const steps=[],reloads=[];let compared=false,activePerson=null;
  for(const id of weatherTalkOrder(order)){
   let s=await entry();
   if(s.phase==='working'){
    if(!await dialog().isVisible())throw new Error('The third work agreement remains open for its observation bypass.');
    await skip('work-ready',steps);s=await entry();
   }
   let c=mountainWeatherConversation(s);
   if(!c){if(await dialog().isVisible())await back();const next=mountainWeatherConversation({...s,phase:id+'-talk'});assert(next,s.phase);await world.travel(next.map);await world.approach(next.person,true);await dialog().locator('[data-weather-meet="'+next.person+'"]').click();c=mountainWeatherConversation(await entry());}
   else if(!await dialog().isVisible()||activePerson!==c.person){if(await dialog().isVisible())await back();await world.travel(c.map);await world.approach(c.person,true);}
   activePerson=c.person;assert.equal(c.id,id);
   if(id==='welcome'&&variant==='east-wet'&&order==='messenger-first'){
    await click('Hear Nadir');await click('Hear reply model 1');await click('Hear reply model 2');await dialog().locator('[data-weather-reply="'+c.turns[0].answer+'"]').click();await page.waitForFunction(()=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainWeather.turn===1);const partial=await entry();await back();await page.reload();await ready();assert.deepEqual(await entry(),partial);await world.approach(c.person,true);reloads.push({during:id,turn:1,skipThenContinueFromAnsweredTurn:true});
   }
   await skip(id,steps);
   if(id==='comparison'){
    const confirmed=await entry();assert(confirmed.work.comparisonChecked&&weatherWorkComplete(confirmed.work));const ledger=weatherLedger(confirmed.work);assert.equal(ledger.delivered,2);assert.equal(ledger.waterUnits,1);assert.equal(ledger.westVessel,'table');assert.equal(ledger.eastVessel,'table');await page.screenshot({path:out+'/'+variant+'-'+order+'-confirmed-panel.png'});await back();await page.screenshot({path:out+'/'+variant+'-'+order+'-completed-observations-world.png'});await page.reload();await ready();assert.deepEqual(await entry(),confirmed);reloads.push({after:id,observationAccountExact:true});compared=true;
   }else if(id==='correction'){
    const partial=await entry();await back();await page.reload();await ready();assert.deepEqual(await entry(),partial);reloads.push({after:id,retainedCorrectionExact:true});
   }
  }
  if(await dialog().isVisible())await back();await world.travel('weatherrecords');await world.approach('weather-record-old-card');await skip('reading',steps);await back();
  const remembered=await entry();assert.equal(remembered.variant,variant);assert.equal(remembered.order,order);assert(remembered.reported&&remembered.work.reported&&remembered.oldAccountRetained&&remembered.uncertaintyExplained&&remembered.meetingConfirmed);assert.equal(remembered.routeChosen,'covered');assert(weatherWorkComplete(remembered.work));assert.equal(remembered.readings.length,4);assert.deepEqual(validateMountainWeather(remembered,{demo:true}),remembered);
  await world.travel('weatherridge');assert.deepEqual(await entry(),remembered);await page.reload();await ready();assert.deepEqual(await entry(),remembered);await world.approach('weathernadircoordinator',true);await click('Try the Weather word trial');await click('Complete this trial for the demo');await click('Close');assert.equal((await world.opening()).facts.mountainWeatherPassed,true);assert.deepEqual(await entry(),remembered);
  for(const[k,v]of Object.entries(earlier))if(k!=='mountainWeather')assert.deepEqual((await world.journey())[k],v);assert.deepEqual(steps.filter(step=>weatherTalkOrder(order).includes(step.id)).map(step=>step.id),weatherTalkOrder(order));assert.equal(steps.filter(step=>step.id==='reading').length,1);assert.equal(steps.length,16);assert(compared);await page.waitForTimeout(800);assert.deepEqual(await normalSave(),normal);routes.push({variant,order,steps,reloads,remembered,consecutiveConversationSkips:true,workBypassesOnlyWhileNeeded:'The third work agreement stays open until the work-ready bypass. No worker or story consequence is repeated.',arbitraryTravelReloadExact:true,twoNotesAndTwoReturnedVessels:true,olderExpectationAndCorrectionRetained:true,earlierJourneysExact:true,normalStoresExact:true});
 }
 await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Weather',exact:true}).click();await ready();assert.equal((await entry()).phase,'idle');assert.equal((await world.opening()).facts.mountainWeatherPassed,undefined);for(const[k,v]of Object.entries(earlier))if(k!=='mountainWeather')assert.deepEqual((await world.journey())[k],v);await page.waitForTimeout(800);assert.deepEqual(await normalSave(),normal);assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);assert.deepEqual(textures,[]);assert(responses.every(r=>[200,304].includes(r.status)||r.status===206&&r.url.endsWith('.wav')));
 for(const path of paths)assert.equal(createHash('sha256').update(await fs.readFile(path)).digest('hex'),sourceHashes[path]);
 await fs.writeFile(out+'/result.json',JSON.stringify({browser:'Firefox',build:build.version,sourceHashes,publicControlsOnly:true,developmentHooksAbsent:true,backgroundServiceWorkerDisabled:true,routes,scopedResetExact:true,errors,failed,textures,successfulOpeningResponses:responses.length,limits:'Four sequential public demo skip routes from a selected authored welcome situation. Explicit work bypasses do not establish physically walked observation work or normal learning. Human scene, language, voice and learner outcomes remain pending.',releaseReady:false},null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');
}catch(e){console.error(e.stack);await fs.writeFile(out+'/failure.txt',e.stack);await page.screenshot({path:out+'/failure.png'}).catch(()=>{});await fs.writeFile(out+'/failure-state.json',JSON.stringify(await world.journey().catch(()=>null)));await fs.writeFile(out+'/failure-dialog.json',JSON.stringify(await page.locator('[role="dialog"]').allTextContents()));await fs.writeFile(out+'/exit-code.txt','1\n');throw e;}finally{await browser.close();}
