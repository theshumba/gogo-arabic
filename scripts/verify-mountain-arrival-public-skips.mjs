import {firefox} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {bedouinStoriesProduction} from './bedouin-stories-public-helpers.mjs';
import {openingBrowser} from './opening-browser-helpers.mjs';
import {validateMountainArrival} from '../src/data/oasis/mountainArrival.js';
const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3166/gogo-arabic';
const out=process.env.GOGO_ARRIVAL_SKIP_OUT||'.local/complete-game-evidence/gogo-mountain-arrival-public-skips';
await fs.mkdir(out,{recursive:true});
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true,'dom.serviceWorkers.enabled':false}});
const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[],routes=[];
page.setDefaultTimeout(30000);page.on('pageerror',e=>errors.push(e.message));
await page.addInitScript(()=>{const OriginalAudio=window.Audio;window.Audio=function(src){const audio=new OriginalAudio(src);audio.muted=true;audio.playbackRate=4;return audio;};});
const world=bedouinStoriesProduction(page,{interactionRetryMs:3000});
const normalSave=openingBrowser(page).normalSave,dialog=()=>page.getByRole('dialog',{name:'Opening moment'});
const click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the arrival story');
const entry=async()=>(await world.journey()).mountainArrival;
async function ready(){await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});await page.waitForTimeout(300);}
async function phase(expected){await page.waitForFunction(expected=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainArrival.phase===expected,expected,{timeout:5000});}
async function skip(id,next,steps){const before=await entry();await dialog().locator('[data-arrival-check="'+id+'"]').getByRole('button',{name:'Skip practice',exact:true}).click();await page.waitForFunction(before=>JSON.stringify(JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainArrival)!==before,JSON.stringify(before),{timeout:5000});await phase(next);const after=await entry();assert.deepEqual(after.attempts,[]);assert.deepEqual(after.practised,[]);steps.push({id,before:before.phase,after:after.phase,revision:after.revision});console.log('Arrival full demo skip',id,next);}
async function meet(person){await world.approach(person,true);await dialog().locator('[data-arrival-meet="'+person+'"]').click();}
try{
 const sw=await fs.readFile('dist/sw.js','utf8'),build=JSON.parse(sw.slice(sw.indexOf('{'),sw.indexOf(';\n'))),remote=await(await page.request.get(base+'/sw.js')).text();assert.equal(JSON.parse(remote.slice(remote.indexOf('{'),remote.indexOf(';\n'))).version,build.version);
 await page.goto(base+'/?mode=normal');await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable demo skip sentinel');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready();
 await page.goto(base+'/game?mode=normal');await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByText('Paused',{exact:true}).waitFor();await page.waitForTimeout(800);const normal=await normalSave();assert(normal.idb.length>0);
 await page.goto(base+'/opening?mode=demo');await ready();assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false);
 const earlier=structuredClone(await world.journey());
 for(const situation of ['heat','cold']){
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Arrival',exact:true}).click();await ready();await world.travel('ridgeentry');
  const steps=[];await world.approach('ridgezaynacoordinator',true);await dialog().getByLabel('Arrival weather',{exact:true}).selectOption(situation);await dialog().locator('[data-arrival-start]').click();await phase('welcome-talk');await skip('welcome','find-guest',steps);await back();
  await world.travel('ridgesquare');await meet('ridgekamaltraveller');await skip('request','clarify-talk',steps);
  // Consecutive exchanges stay in the same open conversation, as they do for a player.
  await skip('clarification','plan-talk',steps);await skip('plan','escort',steps);await skip('escort','escort',steps);assert.equal((await entry()).work.phase,'await-rest');await back();
  const destination=situation==='heat'?'restcourtyard':'travellerslodge';await world.travel(destination);await meet('ridgekamaltraveller');await skip('rest','account-talk',steps);await page.screenshot({path:out+'/'+situation+'-seated-account.png'});
  await back();await page.reload();await ready();assert.equal((await entry()).phase,'account-talk');await world.approach('ridgekamaltraveller',true);await skip('account','returning',steps);await skip('returning','find-watch',steps);await back();
  await world.travel('lowerlookout');await meet('ridgelatifawatcher');await skip('weather','find-guide',steps);await back();
  await world.travel('ridgeguidehouse');await meet('ridgemahirteacher');await skip('guide','find-coordinator',steps);await back();
  await world.travel('ridgeentry');await meet('ridgezaynacoordinator');await skip('report','reported',steps);await back();await world.approach('ridge-entry-rest-card');await skip('reading','reported',steps);assert.equal((await entry()).readings.length,4);await back();
  const remembered=await entry();assert.equal(remembered.situation,situation);assert.equal(remembered.work.destination,situation==='heat'?'shade':'inside');assert(remembered.reported&&remembered.work.reported);assert.deepEqual(validateMountainArrival(remembered,{demo:true}),remembered);
  await world.travel('ridgeguidehouse');assert.deepEqual(await entry(),remembered);await page.reload();await ready();assert.deepEqual(await entry(),remembered);await world.approach('ridgemahirteacher',true);await click('Try the Arrival word trial');await click('Complete this trial for the demo');await click('Close');assert.equal((await world.opening()).facts.mountainArrivalPassed,true);assert.deepEqual(await entry(),remembered);
  const journey=await world.journey();for(const[k,v]of Object.entries(earlier))if(k!=='mountainArrival')assert.deepEqual(journey[k],v);assert.equal(steps.length,12);await page.waitForTimeout(800);assert.deepEqual(await normalSave(),normal);routes.push({situation,steps,remembered,consecutiveConversationSkips:true,restoredSeatedAccount:true,arbitraryTravelReloadExact:true,earlierJourneysExact:true,normalLocalAndIndexedDbExact:true});
 }
 await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Arrival',exact:true}).click();await ready();assert.equal((await entry()).phase,'idle');assert.equal((await world.opening()).facts.mountainArrivalPassed,undefined);for(const[k,v]of Object.entries(earlier))if(k!=='mountainArrival')assert.deepEqual((await world.journey())[k],v);await page.waitForTimeout(800);assert.deepEqual(await normalSave(),normal);assert.deepEqual(errors,[]);
 const sourceHashes={};for(const path of ['src/components/Opening/MountainArrivalMoment.jsx','src/components/Opening/DistrictTrial.jsx','src/game/scenes/OpeningScene.js','src/data/opening/safeArrival.js','src/store/slices/oasisJourneySlice.js','src/data/oasis/mountainArrivalDemo.js','scripts/opening-browser-helpers.mjs','scripts/verify-mountain-arrival-public-skips.mjs','scripts/bedouin-stories-public-helpers.mjs'])sourceHashes[path]=createHash('sha256').update(await fs.readFile(path)).digest('hex');
 await fs.writeFile(out+'/result.json',JSON.stringify({browser:'Firefox',build:build.version,sourceHashes,publicControlsOnly:true,developmentHooksAbsent:true,backgroundServiceWorkerDisabled:true,routes,scopedResetExact:true,errors,limits:'Authored demo skips include explicit traveller route consequences, not physically walked escort or learning evidence. Human scene, language, voice and learner outcomes remain pending.',releaseReady:false},null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');
}catch(e){await page.screenshot({path:out+'/failure.png'}).catch(()=>{});await fs.writeFile(out+'/failure-state.json',JSON.stringify(await world.journey().catch(()=>null)));await fs.writeFile(out+'/failure-dialog.json',JSON.stringify(await page.locator('[role="dialog"]').allTextContents()));await fs.writeFile(out+'/failure.txt',e.stack);await fs.writeFile(out+'/exit-code.txt','1\n');console.error(e.stack);throw e;}finally{await browser.close();}
