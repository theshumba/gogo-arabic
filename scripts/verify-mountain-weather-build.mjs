import {firefox} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {bedouinStoriesProduction} from './bedouin-stories-public-helpers.mjs';
import {openingBrowser} from './opening-browser-helpers.mjs';
import {readCompletedNormalCheckpoint} from './normal-evidence-paths.mjs';
import {buildBackup} from '../src/services/saveManager.js';
import {MOUNTAIN_WEATHER_DEMO_MOMENTS,mountainWeatherDemoPose} from '../src/data/oasis/mountainWeatherDemo.js';
import {mountainWeatherConversation,mountainWeatherTurn,validateMountainWeather} from '../src/data/oasis/mountainWeather.js';
const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3166/gogo-arabic',out=process.env.GOGO_WEATHER_PUBLIC_OUT||'.local/complete-game-evidence/gogo-mountain-weather-public';
await fs.mkdir(out,{recursive:true});
const sourcePaths=['scripts/verify-mountain-weather-build.mjs','scripts/bedouin-stories-public-helpers.mjs','scripts/opening-browser-helpers.mjs','src/components/Opening/MountainWeatherMoment.jsx','src/components/Opening/DistrictTrial.jsx','src/components/Opening/OpeningWorld.jsx','src/game/scenes/OpeningScene.js','src/data/opening/safeArrival.js','src/data/opening/placements.js','src/data/oasis/roadCurriculum.js','src/data/oasis/districtTrials.js','src/store/slices/oasisJourneySlice.js','src/store/slices/demoSlice.js','src/services/openingAudio.js','src/data/opening/mountainWeatherAudioModels.json','src/data/oasis/mountainWeatherProjection.js','src/game/systems/MountainWeatherWorkers.js'],sourceHashes={};for(const path of sourcePaths)sourceHashes[path]=createHash('sha256').update(await fs.readFile(path)).digest('hex');
await fs.writeFile(out+'/source-hashes-at-start.json',JSON.stringify(sourceHashes,null,2));
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true,'dom.serviceWorkers.enabled':false}}),page=await browser.newPage({viewport:{width:390,height:844}}),errors=[],failed=[],responses=[],textureWarnings=[];
page.setDefaultTimeout(90000);
await page.addInitScript(()=>{const OriginalAudio=window.Audio;window.Audio=function(src){const a=new OriginalAudio(src);a.muted=true;a.playbackRate=4;return a;};});
page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(/texture.*(not found|missing)|missing.*texture/i.test(m.text()))textureWarnings.push(m.text());});page.on('requestfailed',r=>{if(r.url().includes('/assets/opening/'))failed.push({url:r.url(),error:r.failure()?.errorText});});page.on('response',r=>{if(r.url().includes('/assets/opening/'))responses.push({url:r.url(),status:r.status()});});
const world=bedouinStoriesProduction(page,{interactionRetryMs:3000}),normalSave=openingBrowser(page).normalSave,dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click();
async function ready(){await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});await page.waitForTimeout(300);}
async function preset(id,situation,order='messenger-first'){await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByLabel('Weather moment',{exact:true}).selectOption(id);await page.getByLabel('Observation side',{exact:true}).selectOption(situation);await page.getByLabel('Weather work order',{exact:true}).selectOption(order);await page.getByRole('button',{name:'Enter Weather moment',exact:true}).click();await ready();}
try{
 const sw=await fs.readFile('dist/sw.js','utf8'),build=JSON.parse(sw.slice(sw.indexOf('{'),sw.indexOf(';\n'))),remote=await(await page.request.get(base+'/sw.js')).text();assert.equal(JSON.parse(remote.slice(remote.indexOf('{'),remote.indexOf(';\n'))).version,build.version);
 const bytes=await readCompletedNormalCheckpoint('mountain-hearth','reader'),prior=JSON.parse(bytes);
 await page.goto(base+'/?mode=normal',{waitUntil:'domcontentloaded'});await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable Weather reader');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready();
 await page.goto(base+'/game?mode=normal',{waitUntil:'domcontentloaded'});await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();await page.getByLabel('Choose a backup file to restore').setInputFiles({name:'actual-Hearth-reader-trial-backup.json',mimeType:'application/json',buffer:Buffer.from(buildBackup(prior))});await page.waitForURL(url=>/\/(game|opening)$/.test(url.pathname));
 await page.goto(base+'/game?mode=normal',{waitUntil:'domcontentloaded'});await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByText('Paused',{exact:true}).waitFor();await page.waitForTimeout(800);const normal=await normalSave();assert(normal.idb.length>0);
 await page.goto(base+'/opening?mode=demo',{waitUntil:'domcontentloaded'});await ready();assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false);
 const voices=JSON.parse(await fs.readFile('src/data/opening/mountainWeatherAudioModels.json','utf8')),clipEnds=[];
 for(const[id,m]of Object.entries(voices)){
  const decoded=await page.evaluate(async url=>{const a=new Audio(url);await new Promise((resolve,reject)=>{a.onended=resolve;a.onerror=()=>reject(new Error('Weather clip cannot decode/end'));a.play().catch(reject);});return {duration:a.duration,ended:a.ended};},base+'/assets/opening/audio/'+m.file);assert(decoded.ended&&decoded.duration>0);clipEnds.push({id,...decoded});
 }
 assert.equal(clipEnds.length,87);console.log('Weather decoded development clips',clipEnds.length);
 const earlier=structuredClone(await world.journey()),chapters=[],turns=[];
 for(const situation of ['east-wet','west-wet'])for(const order of ['messenger-first','observer-first'])for(const id of Object.keys(MOUNTAIN_WEATHER_DEMO_MOMENTS)){
  await preset(id,situation,order);const saved=await world.opening(),journey=await world.journey(),s=journey.mountainWeather,p=mountainWeatherDemoPose(id,situation,order);
  assert.equal(saved.map,p.map);assert.deepEqual(validateMountainWeather(s,{demo:true}),s);assert.equal(s.variant,situation);assert.deepEqual(s.attempts,[]);assert.deepEqual(s.practised,[]);
  for(const[k,v]of Object.entries(earlier))if(k!=='mountainWeather')assert.deepEqual(journey[k],v,k);
  if(['welcome','working','work-ready','comparison','report','remembered'].includes(id))await page.screenshot({path:out+'/'+situation+'-'+order+'-'+id+'.png'});
  const c=mountainWeatherConversation(s);
  if(c){
   await world.approach(c.person,true);
   for(let n=0;n<c.turns.length;n++){
    const current=(await world.journey()).mountainWeather,t=mountainWeatherTurn(current),phase=current.phase;
    await dialog().getByRole('button',{name:/^Hear (Nadir|Lamia|Aziz|Widad|Husam|Bushra)$/}).click();await dialog().getByRole('button',{name:'Hear reply model 1',exact:true}).waitFor({state:'visible'});
    for(let k=1;k<=2;k++){await dialog().getByRole('button',{name:'Hear reply model '+k,exact:true}).click();await page.waitForFunction(k=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainWeather.models.length===k,k);}
    await dialog().locator('[data-weather-reply="'+t.answer+'"]').click();await page.waitForFunction(({phase,n})=>{const s=JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainWeather;return s.phase!==phase||s.turn===n+1;},{phase,n});turns.push({variant:situation,order,id,turn:n,repeat:Boolean(t.repeat)});
   }
   await click('Back to the Weather story');assert.notEqual((await world.journey()).mountainWeather.phase,s.phase);
   await preset(id,situation,order);await world.approach(c.person,true);await dialog().locator('[data-weather-check="'+c.id+'"]').getByRole('button',{name:'Skip practice',exact:true}).click();await click('Back to the Weather story');assert.notEqual((await world.journey()).mountainWeather.phase,s.phase);
  }
  chapters.push({variant:situation,order,id,map:saved.map,phase:s.phase,workPhase:s.work.phase,conversationAnsweredAndSkipped:Boolean(c),strictDemoLeafValidation:true,earlierLeavesExact:true});console.log('Weather chapter',situation,id);
 }
 assert.equal(chapters.length,72);assert.equal(turns.length,140);assert.equal(turns.filter(t=>t.repeat).length,12);
 await preset('remembered','east-wet','observer-first');const selected=await world.journey();await world.travel('weatherridge');assert.deepEqual((await world.journey()).mountainWeather,selected.mountainWeather);await page.reload();await ready();assert.deepEqual((await world.journey()).mountainWeather,selected.mountainWeather);
 await world.approach('weathernadircoordinator',true);await click('Try the Weather word trial');await click('Complete this trial for the demo');await click('Close');assert.equal((await world.opening()).facts.mountainWeatherPassed,true);assert.deepEqual((await world.journey()).mountainWeather.attempts,[]);
 const beforeBackup=structuredClone(await world.journey());
 await page.goto(base+'/game?mode=demo',{waitUntil:'domcontentloaded'});await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();
 const downloaded=page.waitForEvent('download');await page.getByRole('button',{name:'Back up to a file',exact:true}).click();const backup=await downloaded;await backup.saveAs(out+'/actual-demo-backup.json');
 const exported=JSON.parse(await fs.readFile(out+'/actual-demo-backup.json','utf8'));assert.equal(exported.mode,'demo');const payload=JSON.parse(Buffer.from(exported.data,'base64').toString('utf8'));assert.deepEqual(payload.oasisJourney,beforeBackup);
 await page.getByLabel('Choose a backup file to restore').setInputFiles(out+'/actual-demo-backup.json');await page.waitForURL(url=>/\/(game|opening)$/.test(url.pathname));await page.goto(base+'/opening?mode=demo',{waitUntil:'domcontentloaded'});await ready();assert.deepEqual(await world.journey(),beforeBackup);
 await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Weather',exact:true}).click();await ready();const reset=await world.journey();assert.equal(reset.mountainWeather.phase,'idle');assert.equal((await world.opening()).facts.mountainWeatherPassed,undefined);for(const[k,v]of Object.entries(earlier))if(k!=='mountainWeather')assert.deepEqual(reset[k],v);
 await page.waitForTimeout(800);assert.deepEqual(await normalSave(),normal);assert.deepEqual(textureWarnings,[]);assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);assert(responses.every(r=>[200,304].includes(r.status)||r.status===206&&r.url.endsWith('.wav')));
 for(const path of sourcePaths)assert.equal(createHash('sha256').update(await fs.readFile(path)).digest('hex'),sourceHashes[path],'Source changed during replay: '+path);
 const result={browser:'Firefox',build:build.version,precacheFiles:build.files.length,backgroundServiceWorkerDisabled:true,publicControlsOnly:true,developmentHooksAbsent:true,sourceHashes,actualHearthPredecessorSha256:createHash('sha256').update(bytes).digest('hex'),normalLocalStorageAndIndexedDbExact:true,actualPublicDemoBackupExportAndRestore:true,normalStorageEnumeration:'Web Storage length/key and direct values, plus every Redux IndexedDB row',chapters,turns,clipEnds,responses:responses.length,failed,errors,textureWarnings,limits:'Authored demo chapter probes, actual public controls and decoded accelerated development media. These probes do not establish a complete normal or demo journey. Real learner outcomes, qualified language/voice, owner scene, offline/device/controller/duration and transfer work remain pending.',releaseReady:false};
 await fs.writeFile(out+'/result.json',JSON.stringify(result,null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');console.log(JSON.stringify({build:build.version,chapters:chapters.length,turns:turns.length,clips:clipEnds.length,normalStoresExact:true}));
}catch(e){console.error(e.stack);await fs.writeFile(out+'/failure.txt',e.stack+'\n');await fs.writeFile(out+'/failure-errors.json',JSON.stringify({errors,failed,responses,textureWarnings,body:await page.locator('body').innerText().catch(()=>''),url:page.url()},null,2));await page.screenshot({path:out+'/failure.png'}).catch(()=>{});await fs.writeFile(out+'/failure-dialog.json',JSON.stringify(await page.locator('[role="dialog"]').allTextContents()));await fs.writeFile(out+'/failure-state.json',JSON.stringify(await world.journey().catch(()=>null)));await fs.writeFile(out+'/exit-code.txt','1\n');throw e;}finally{await browser.close();}
