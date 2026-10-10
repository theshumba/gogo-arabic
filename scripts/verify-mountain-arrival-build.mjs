import {firefox} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {bedouinStoriesProduction} from './bedouin-stories-public-helpers.mjs';
import {openingBrowser} from './opening-browser-helpers.mjs';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {buildBackup,readBackup} from '../src/services/saveManager.js';
import {MOUNTAIN_ARRIVAL_DEMO_MOMENTS,mountainArrivalDemoPose} from '../src/data/oasis/mountainArrivalDemo.js';
import {mountainArrivalConversation,mountainArrivalTurn,validateMountainArrival} from '../src/data/oasis/mountainArrival.js';
const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3166/gogo-arabic',out=process.env.GOGO_ARRIVAL_PUBLIC_OUT||'.local/complete-game-evidence/gogo-mountain-arrival-public';
await fs.mkdir(out,{recursive:true});
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true,'dom.serviceWorkers.enabled':false}}),page=await browser.newPage({viewport:{width:390,height:844}}),errors=[],failed=[],responses=[];
page.setDefaultTimeout(90000);
await page.addInitScript(()=>{const OriginalAudio=window.Audio;window.Audio=function(src){const a=new OriginalAudio(src);a.muted=true;a.playbackRate=4;return a;};});
page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>{if(r.url().includes('/assets/opening/'))failed.push({url:r.url(),error:r.failure()?.errorText});});page.on('response',r=>{if(r.url().includes('/assets/opening/'))responses.push({url:r.url(),status:r.status()});});
const world=bedouinStoriesProduction(page,{interactionRetryMs:3000}),normalSave=openingBrowser(page).normalSave,dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click();
async function ready(){await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});await page.waitForTimeout(300);}
async function preset(id,situation){await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByLabel('Arrival moment',{exact:true}).selectOption(id);await page.getByLabel('Arrival weather',{exact:true}).selectOption(situation);await page.getByRole('button',{name:'Enter Arrival moment',exact:true}).click();await ready();}
try{
 const sw=await fs.readFile('dist/sw.js','utf8'),build=JSON.parse(sw.slice(sw.indexOf('{'),sw.indexOf(';\n'))),remote=await(await page.request.get(base+'/sw.js')).text();assert.equal(JSON.parse(remote.slice(remote.indexOf('{'),remote.indexOf(';\n'))).version,build.version);
 const bytes=await readCompletedNormalCheckpoint('bedouin-scholar','reader','page-state.json'),prior=JSON.parse(bytes);
 await page.goto(base+'/?mode=normal',{waitUntil:'domcontentloaded'});await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable Arrival reader');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready();
 await page.goto(base+'/game?mode=normal',{waitUntil:'domcontentloaded'});await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();await page.getByLabel('Choose a backup file to restore').setInputFiles({name:'actual-Camp-reader-page-backup.json',mimeType:'application/json',buffer:Buffer.from(buildBackup(prior))});await page.waitForURL(url=>/\/(game|opening)$/.test(url.pathname));
 await page.goto(base+'/game?mode=normal',{waitUntil:'domcontentloaded'});await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByText('Paused',{exact:true}).waitFor();await page.waitForTimeout(800);const normal=await normalSave();assert(normal.idb.length>0);
 await page.goto(base+'/opening?mode=demo',{waitUntil:'domcontentloaded'});await ready();assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false);
 const voices=JSON.parse(await fs.readFile('public/assets/opening/audio/mountain-arrival-manifest.json','utf8')),clipEnds=[];
 for(const[id,m]of Object.entries(voices)){
  const decoded=await page.evaluate(async url=>{const a=new Audio(url);await new Promise((resolve,reject)=>{a.onended=resolve;a.onerror=()=>reject(new Error('Arrival clip cannot decode/end'));a.play().catch(reject);});return {duration:a.duration,ended:a.ended};},base+'/assets/opening/audio/'+m.file);assert(decoded.ended&&decoded.duration>0);clipEnds.push({id,...decoded});
 }
 assert.equal(clipEnds.length,80);console.log('Arrival decoded development clips',clipEnds.length);
 const earlier=structuredClone(await world.journey()),chapters=[],turns=[];
 for(const situation of ['heat','cold'])for(const id of Object.keys(MOUNTAIN_ARRIVAL_DEMO_MOMENTS)){
  await preset(id,situation);const saved=await world.opening(),journey=await world.journey(),s=journey.mountainArrival,p=mountainArrivalDemoPose(id,situation);
  assert.equal(saved.map,p.map);assert.deepEqual(validateMountainArrival(s,{demo:true}),s);assert.equal(s.situation,situation);assert.deepEqual(s.attempts,[]);assert.deepEqual(s.practised,[]);
  for(const[k,v]of Object.entries(earlier))if(k!=='mountainArrival')assert.deepEqual(journey[k],v,k);
  assert.deepEqual(readBackup(buildBackup({opening:prior.opening,oasisJourney:journey}),{demo:true}).data.oasisJourney.mountainArrival,s);
  if(['welcome','escort','rest','account','weather','remembered'].includes(id))await page.screenshot({path:out+'/'+situation+'-'+id+'.png'});
  const c=mountainArrivalConversation(s);
  if(c){
   await world.approach(c.person,true);
   for(let n=0;n<c.turns.length;n++){
    const current=(await world.journey()).mountainArrival,t=mountainArrivalTurn(current),phase=current.phase;
    await dialog().getByRole('button',{name:/^Hear (Zayna|Kamal|Latifa|Mahir)$/}).click();await dialog().getByRole('button',{name:'Hear reply model 1',exact:true}).waitFor({state:'visible'});
    for(let k=1;k<=2;k++){await dialog().getByRole('button',{name:'Hear reply model '+k,exact:true}).click();await page.waitForFunction(k=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainArrival.models.length===k,k);}
    await dialog().locator('[data-arrival-reply="'+t.answer+'"]').click();await page.waitForFunction(({phase,n})=>{const s=JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainArrival;return s.phase!==phase||s.turn===n+1;},{phase,n});turns.push({situation,id,turn:n,repeat:Boolean(t.repeat)});
   }
   await click('Back to the arrival story');assert.notEqual((await world.journey()).mountainArrival.phase,s.phase);
   await preset(id,situation);await world.approach(c.person,true);await dialog().locator('[data-arrival-check="'+c.id+'"]').getByRole('button',{name:'Skip practice',exact:true}).click();await click('Back to the arrival story');assert.notEqual((await world.journey()).mountainArrival.phase,s.phase);
  }
  chapters.push({situation,id,map:saved.map,phase:s.phase,workPhase:s.work.phase,conversationAnsweredAndSkipped:Boolean(c),parserRoundTrip:true,earlierLeavesExact:true});console.log('Arrival chapter',situation,id);
 }
 assert.equal(chapters.length,34);assert.equal(turns.length,52);assert.equal(turns.filter(t=>t.repeat).length,6);
 await preset('personal','cold');const selected=await world.journey();await world.travel('ridgeguidehouse');assert.deepEqual((await world.journey()).mountainArrival,selected.mountainArrival);await page.reload();await ready();assert.deepEqual((await world.journey()).mountainArrival,selected.mountainArrival);
 await world.approach('ridgemahirteacher',true);await click('Try the Arrival word trial');await click('Complete this trial for the demo');await click('Close');assert.equal((await world.opening()).facts.mountainArrivalPassed,true);assert.deepEqual((await world.journey()).mountainArrival.attempts,[]);
 await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Arrival',exact:true}).click();await ready();const reset=await world.journey();assert.equal(reset.mountainArrival.phase,'idle');assert.equal((await world.opening()).facts.mountainArrivalPassed,undefined);for(const[k,v]of Object.entries(earlier))if(k!=='mountainArrival')assert.deepEqual(reset[k],v);
 await page.waitForTimeout(800);assert.deepEqual(await normalSave(),normal);assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);assert(responses.every(r=>[200,304].includes(r.status)||r.status===206&&r.url.endsWith('.wav')));
 const paths=['scripts/verify-mountain-arrival-build.mjs','scripts/bedouin-stories-public-helpers.mjs','scripts/opening-browser-helpers.mjs','src/components/Opening/MountainArrivalMoment.jsx','src/components/Opening/DistrictTrial.jsx','src/components/Opening/OpeningWorld.jsx','src/game/scenes/OpeningScene.js','src/data/opening/safeArrival.js','src/data/opening/placements.js','src/data/oasis/roadCurriculum.js','src/data/oasis/districtTrials.js','src/store/slices/oasisJourneySlice.js','src/store/slices/demoSlice.js','scripts/opening-audio-manifest.mjs'],sourceHashes={};for(const path of paths)sourceHashes[path]=createHash('sha256').update(await fs.readFile(path)).digest('hex');
 const result={browser:'Firefox',build:build.version,precacheFiles:build.files.length,backgroundServiceWorkerDisabled:true,publicControlsOnly:true,developmentHooksAbsent:true,sourceHashes,actualCampPredecessorSha256:createHash('sha256').update(bytes).digest('hex'),normalLocalStorageAndIndexedDbExact:true,normalStorageEnumeration:'Web Storage length/key and direct values, plus every Redux IndexedDB row',chapters,turns,clipEnds,responses:responses.length,failed,errors,limits:'Authored demo chapter probes, actual public controls and decoded accelerated development media. These probes do not establish a complete normal or demo journey. Real learner outcomes, qualified language/voice, owner scene, offline/device/controller/duration and transfer work remain pending.',releaseReady:false};
 await fs.writeFile(out+'/result.json',JSON.stringify(result,null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');console.log(JSON.stringify({build:build.version,chapters:chapters.length,turns:turns.length,clips:clipEnds.length,normalStoresExact:true}));
}catch(e){console.error(e.stack);await fs.writeFile(out+'/failure.txt',e.stack+'\n');await page.screenshot({path:out+'/failure.png'}).catch(()=>{});await fs.writeFile(out+'/failure-dialog.json',JSON.stringify(await page.locator('[role="dialog"]').allTextContents()));await fs.writeFile(out+'/failure-state.json',JSON.stringify(await world.journey().catch(()=>null)));await fs.writeFile(out+'/exit-code.txt','1\n');throw e;}finally{await browser.close();}
