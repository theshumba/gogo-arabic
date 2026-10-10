import {firefox} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {bedouinStoriesProduction} from './bedouin-stories-public-helpers.mjs';
import {openingBrowser} from './opening-browser-helpers.mjs';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {buildBackup,readBackup} from '../src/services/saveManager.js';
import {BEDOUIN_DEPARTURE_DEMO_MOMENTS} from '../src/data/oasis/bedouinDepartureDemo.js';
import {bedouinDepartureConversation,validateBedouinDeparture} from '../src/data/oasis/bedouinDeparture.js';
const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3166/gogo-arabic',out=process.env.GOGO_DEPARTURE_PUBLIC_OUT||'.local/complete-game-evidence/gogo-bedouin-departure-public';
await fs.mkdir(out,{recursive:true});
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true,'dom.serviceWorkers.enabled':false}}),page=await browser.newPage({viewport:{width:390,height:844}}),errors=[],failed=[],responses=[];
page.setDefaultTimeout(90000);
await page.addInitScript(()=>{const OriginalAudio=window.Audio;window.Audio=function(src){const a=new OriginalAudio(src);a.muted=true;a.playbackRate=4;return a;};});
page.on('pageerror',e=>{errors.push(e.message);console.error(e.stack);});page.on('requestfailed',r=>{if(r.url().includes('/assets/opening/'))failed.push({url:r.url(),error:r.failure()?.errorText});});page.on('response',r=>{if(r.url().includes('/assets/opening/'))responses.push({url:r.url(),status:r.status()});});
const world=bedouinStoriesProduction(page,{interactionRetryMs:3000}),normalSave=openingBrowser(page).normalSave,dialog=()=>page.getByRole('dialog',{name:'Opening moment'});
async function ready(){await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});await page.waitForTimeout(300);}
async function preset(id,order,lastLandmark){await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByLabel('Departure moment',{exact:true}).selectOption(id);await page.getByLabel('Departure bundle',{exact:true}).selectOption(order);await page.getByLabel('Remembered Stars landmark',{exact:true}).selectOption(lastLandmark);await page.getByRole('button',{name:'Enter Departure moment',exact:true}).click();await ready();}
try{
 const sw=await fs.readFile('dist/sw.js','utf8'),build=JSON.parse(sw.slice(sw.indexOf('{'),sw.indexOf(';\n'))),remote=await(await page.request.get(base+'/sw.js')).text();assert.equal(JSON.parse(remote.slice(remote.indexOf('{'),remote.indexOf(';\n'))).version,build.version);
 const bytes=await readCompletedNormalCheckpoint('bedouin-stars','reader'),prior=JSON.parse(bytes);
 await page.goto(base+'/?mode=normal',{waitUntil:'domcontentloaded'});await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable Departure reader');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready();
 await page.goto(base+'/game?mode=normal',{waitUntil:'domcontentloaded'});await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();await page.getByLabel('Choose a backup file to restore').setInputFiles({name:'actual-Stars-reader-backup.json',mimeType:'application/json',buffer:Buffer.from(buildBackup(prior))});await page.waitForURL(url=>/\/(game|opening)$/.test(url.pathname));
 await page.goto(base+'/game?mode=normal',{waitUntil:'domcontentloaded'});await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByText('Paused',{exact:true}).waitFor();await page.waitForTimeout(800);const normal=await normalSave();assert(normal.idb.length>0);
 await page.goto(base+'/opening?mode=demo',{waitUntil:'domcontentloaded'});await ready();assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false);
 const voices=JSON.parse(await fs.readFile('public/assets/opening/audio/bedouin-departure-manifest.json','utf8')),clipEnds=[];
 for(const[id,m]of Object.entries(voices)){const decoded=await page.evaluate(async url=>{const a=new Audio(url);await new Promise((resolve,reject)=>{a.onended=resolve;a.onerror=()=>reject(new Error('Departure clip cannot decode/end'));a.play().catch(reject);});return {duration:a.duration,ended:a.ended};},base+'/assets/opening/audio/'+m.file);assert(decoded.ended&&decoded.duration>0);clipEnds.push({id,...decoded});}
 assert.equal(clipEnds.length,77);console.log('Departure decoded development clips',clipEnds.length);
 const earlier=structuredClone(await world.journey()),chapters=[];
 for(const order of ['blue','green'])for(const lastLandmark of ['hill','valley'])for(const[id,p]of Object.entries(BEDOUIN_DEPARTURE_DEMO_MOMENTS)){
  await preset(id,order,lastLandmark);const saved=await world.opening(),journey=await world.journey(),s=journey.campDeparture;
  assert.equal(saved.map,p.map);assert.deepEqual(validateBedouinDeparture(s,{demo:true}),s);assert.equal(s.order,order);assert.equal(s.lastLandmark,lastLandmark);assert.deepEqual(s.attempts,[]);assert.deepEqual(s.practised,[]);
  for(const[k,v]of Object.entries(earlier))if(k!=='campDeparture')assert.deepEqual(journey[k],v,k);assert.deepEqual(readBackup(buildBackup({opening:prior.opening,oasisJourney:journey}),{demo:true}).data.oasisJourney.campDeparture,s);
  if(order==='blue'&&lastLandmark==='valley'&&['plan','carrying','loaded','store','route','council','road','remembered'].includes(id))await page.screenshot({path:out+'/'+order+'-'+lastLandmark+'-'+id+'.png'});
  const c=bedouinDepartureConversation(s);
  if(c){await world.approach(c.person,true);await dialog().locator('[data-departure-check="'+c.id+'"]').getByRole('button',{name:'Skip practice',exact:true}).click();await dialog().getByRole('button',{name:'Back to the departure story',exact:true}).click();await page.waitForTimeout(300);assert.notEqual((await world.journey()).campDeparture.phase,s.phase);}
  chapters.push({order,lastLandmark,id,map:saved.map,phase:s.phase,workPhase:s.work.phase,skipChecked:Boolean(c),parserRoundTrip:true,earlierLeavesExact:true});console.log('Departure chapter',order,lastLandmark,id);
 }
 await preset('personal','green','hill');const selected=await world.journey();await world.travel('maptent');assert.deepEqual((await world.journey()).campDeparture,selected.campDeparture);await page.reload();await ready();assert.deepEqual((await world.journey()).campDeparture,selected.campDeparture);
 await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Departure',exact:true}).click();await ready();const reset=await world.journey();assert.equal(reset.campDeparture.phase,'idle');for(const[k,v]of Object.entries(earlier))if(k!=='campDeparture')assert.deepEqual(reset[k],v);
 await page.waitForTimeout(800);assert.deepEqual(await normalSave(),normal);assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);await fs.writeFile(out+'/response-diagnostic.json',JSON.stringify(responses,null,2)+'\n');assert(responses.every(r=>[200,304].includes(r.status)||r.status===206&&r.url.endsWith('.wav')));
 const sourceHashes={};for(const p of ['scripts/verify-bedouin-departure-build.mjs','scripts/bedouin-stories-public-helpers.mjs','src/components/Opening/BedouinDepartureMoment.jsx','src/components/Opening/ModelledExchange.jsx','src/data/opening/modelledReplyChoices.js','src/components/Opening/OpeningWorld.jsx','src/game/scenes/OpeningScene.js','src/data/opening/placements.js','src/store/slices/oasisJourneySlice.js','src/store/slices/demoSlice.js'])sourceHashes[p]=createHash('sha256').update(await fs.readFile(p)).digest('hex');
 const result={browser:'Firefox',build:build.version,precacheFiles:build.files.length,backgroundServiceWorkerDisabled:true,sourceHashes,actualStarsPredecessorSha256:createHash('sha256').update(bytes).digest('hex'),normalLocalStorageAndIndexedDbExact:true,chapters,clipEnds,responses:responses.length,failed,errors,limits:'Authored demo chapters/skips and actual public controls/media decoding only. No complete normal Departure journey, human speech, learning, duration, qualified review or owner approval claim.',releaseReady:false};await fs.writeFile(out+'/result.json',JSON.stringify(result,null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');console.log(JSON.stringify({build:build.version,chapters:chapters.length,clips:clipEnds.length,normalStoresExact:true}));
}catch(e){console.error(e.stack);await fs.writeFile(out+'/failure.txt',e.stack+'\n');await page.screenshot({path:out+'/failure.png'}).catch(()=>{});await fs.writeFile(out+'/exit-code.txt','1\n');throw e;}finally{await browser.close();}
