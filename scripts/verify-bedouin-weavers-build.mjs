import {firefox} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {bedouinWeaversProduction} from './bedouin-weavers-public-helpers.mjs';
import {publicCampCameraPortal} from './bedouin-welcome-camera-public-portals.mjs';
import {bedouinWeaversConversation,bedouinWeaversTurn,bedouinWeaversReadings,validateBedouinWeavers} from '../src/data/oasis/bedouinWeavers.js';

const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3166/gogo-arabic';
const out=process.env.GOGO_WEAVERS_PUBLIC_OUT||fileURLToPath(new URL('../.local/complete-game-evidence/gogo-bedouin-weavers-public-trial-history/',import.meta.url));
await fs.mkdir(out,{recursive:true});
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true}});
const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[],failed=[],responses=[];
page.setDefaultTimeout(90000);
// Actual locally generated clips decode and end, muted and at four times speed.
await page.addInitScript(()=>{const OriginalAudio=window.Audio;window.Audio=function(src){const a=new OriginalAudio(src);a.muted=true;a.playbackRate=4;return a;};});
page.on('pageerror',e=>errors.push(e.message));
page.on('requestfailed',r=>{if(r.url().includes('/assets/opening/'))failed.push({url:r.url(),error:r.failure()?.errorText});});
page.on('response',r=>{if(r.url().includes('/assets/opening/'))responses.push(r.status());});
const world=bedouinWeaversProduction(page,{interactionRetryMs:3000});
const dialog=()=>page.getByRole('dialog',{name:'Opening moment'});
const click=name=>dialog().getByRole('button',{name,exact:true}).click();
const back=()=>click('Back to the cloth route');
const entry=async()=>(await world.journey()).campWeavers;
const ready=async()=>{await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});};
const portal=publicCampCameraPortal(page,world,ready);
const wait=async(key,value)=>page.waitForFunction(({key,value})=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).campWeavers[key]===value,{key,value},{timeout:240000});
async function preset(id,variant){
 await page.getByRole('button',{name:'Explore the opening',exact:true}).click();
 await page.getByLabel('Learning support',{exact:true}).selectOption('reader');
 await page.getByLabel('Weavers moment',{exact:true}).selectOption(id);
 await page.getByLabel('Cloth request',{exact:true}).selectOption(variant);
 await page.getByRole('button',{name:'Enter Weavers moment',exact:true}).click();await ready();
 await page.waitForFunction(({id,variant})=>{const s=JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).campWeavers;return s.variant===variant&&s.phase===(id==='order'?'order-talk':'reported');},{id,variant});
}
async function conversation(role,name,turns){
 const c=bedouinWeaversConversation(await entry());assert.equal(c.id,role);
 for(let n=0;n<c.turns.length;n++){
  const t=bedouinWeaversTurn(await entry());await click('Hear '+name);
  for(const i of [1,2])await click('Hear reply model '+i);
  if(n===0){await dialog().locator('[data-weavers-reply="'+t.choices.find(id=>id!==t.answer)+'"]').click();assert.equal((await entry()).turn,0);}
  await dialog().locator('[data-weavers-reply="'+t.answer+'"]').click();
  await wait('turn',n===c.turns.length-1?0:n+1);
  turns.push({role,turn:n,answer:t.answer,repeat:t.repeat||null});
 }
 await back();
}
try{
 const sw=await fs.readFile('dist/sw.js','utf8'),build=JSON.parse(sw.slice(sw.indexOf('{'),sw.indexOf(';\n')));
 const remote=await (await page.request.get(base+'/sw.js')).text();assert.equal(JSON.parse(remote.slice(remote.indexOf('{'),remote.indexOf(';\n'))).version,build.version);
 await page.goto(base+'/opening?mode=demo');await ready();
 assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false);
 const normal=await page.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(k=>!k.startsWith('gogo-demo:')).map(k=>[k,localStorage.getItem(k)]))),journeys=[];
 for(const variant of ['stripes','checks']){
  const started=Date.now(),turns=[],workSamples=[];
  await preset('order',variant);
  for(const [role,map,person,name]of [['order','weaverscourt','munimcoordinator','Munim'],['pattern','weavingtent','rabiapatternkeeper','Rabia'],['thread','clothshelter','jalalthreadkeeper','Jalal'],['dyer','dyerslane','sundusdyer','Sundus'],['weaver','weaverscourt','haniyaweaver','Haniya']]){
   console.log('Weavers conversation',role,variant);await world.travel(map);await world.approach(person,true);
   if(role!=='order')await dialog().locator('[data-weavers-meet]').click();
   await conversation(role,name,turns);
  }
  await world.approach('haniyaweaver',true);await dialog().locator('[data-weavers-production]').click();await back();
  await world.travel('weavertent');await world.approach('weavers-home-bench');
  const held=await entry();await page.waitForTimeout(1400);assert.deepEqual((await entry()).work,held.work);await back();
  // Read the public save without changing the player, worker or clock.
  let reloaded=false,last=null;
  for(let n=0;n<420;n++){
   const s=await entry(),w=s.work;
   const key=[w.phase,w.maker.map,w.taken.thread,w.delivered.thread,w.taken.dye,w.delivered.dye,w.progress,w.dryProgress,w.output].join(':');
   if(key!==last){workSamples.push({elapsedMs:Date.now()-started,...w});last=key;console.log('Weavers work',variant,key);}
   if(!reloaded&&w.phase==='weave'&&w.progress>=3&&w.progress<12){
    await page.reload();await ready();const restored=await entry();assert(restored.work.progress>=w.progress);assert.equal(restored.variant,variant);reloaded={phase:w.phase,progress:w.progress,maker:w.maker,stock:w.stock};
   }
   if(w.phase==='await-inspection')break;
   await page.waitForTimeout(1000);
  }
  let s=await entry();assert.equal(s.work.phase,'await-inspection');assert(reloaded,'Actual partial loom reload');
  assert.equal(s.work.progress,12);assert.equal(s.work.dryProgress,4);
  assert.deepEqual(s.work.stock,variant==='stripes'?{wool:0,cotton:2,red:2,blue:1}:{wool:2,cotton:1,red:1,blue:2});
  await world.travel('dyerslane');await world.approach('weavers-drying-frame');await dialog().locator('[data-weavers-inspect]').click();await back();
  await page.waitForFunction(()=>{const w=JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).campWeavers.work;return w.phase==='return-report'&&w.maker.map==='weaverscourt'&&w.maker.x===39&&w.maker.y===27;},null,{timeout:180000});
  await world.travel('weaverscourt');await world.approach('munimcoordinator',true);await dialog().locator('[data-weavers-meet]').click();await conversation('report','Munim',turns);
  assert.equal((await entry()).reported,true);
  for(const r of bedouinWeaversReadings(await entry())){
   console.log('Weavers comparison',r.id,variant);await world.travel(r.map);await world.approach(r.object);
   for(const i of [1,2])await click('Hear complete model '+i);
   await dialog().locator('[data-weavers-reading="'+r.answer+'"]').click();await back();
  }
  for(const[role,map,person]of [['pattern','weavingtent','rabiapatternkeeper'],['thread','clothshelter','jalalthreadkeeper'],['dyer','dyerslane','sundusdyer'],['weaver','weaverscourt','haniyaweaver']]){await world.travel(map);await world.approach(person,true);await dialog().locator('[data-weavers-return="'+role+'"]').click();await back();}
  await world.travel('weavertent');await world.approach('humaydhost',true);await click('Hear and choose smooth cloth');await click('Hear and choose rough cloth');await dialog().locator('[data-weavers-return="host"]').click();await back();
  await world.approach('weavers-home-bench');await click('Rest on the supported bench');await back();
  await world.approach('weavers-memory-record');await click('Remember the finished request');await back();
  await world.travel('weaverscourt');await world.approach('munimcoordinator',true);await dialog().locator('[data-weavers-return="coordinator"]').click();await click('Try the Weavers word trial');await click('Complete this trial for the demo');await back();if(await dialog().isVisible())await back();
  const done=await entry();validateBedouinWeavers(done,{demo:true});
  assert.equal(turns.length,25);assert.equal(done.repetitions,5);assert.equal(done.readings.length,5);assert.equal(done.personal,'rough');assert.equal(done.returns.length,6);assert(done.rested&&done.discovery);assert.deepEqual(done.attempts,[]);assert.deepEqual(done.practised,[]);assert.equal((await world.opening()).facts.campWeaversPassed,true);
  assert.deepEqual(done.work.stock,s.work.stock);assert.equal(done.work.reported,true);assert.equal(done.work.output,'displayed');
  await page.getByText('Your cloth work and trial are remembered. Revisit the samples or return along the Herds road.',{exact:true}).waitFor();
  journeys.push({variant,turns,workSamples,midTaskReload:reloaded,panelHoldsWork:true,stock:done.work.stock,comparisons:done.readings,returns:done.returns,elapsedMs:Date.now()-started,normalLearningOrSpeech:false});
  await page.screenshot({path:out+'/'+variant+'-complete.png'});
 }
 await world.travel('herdgate');await portal('herds-gate-weavers-road','weaverscourt');await portal('weavers-court-herds-return','herdgate');await page.reload();await ready();assert.equal((await world.opening()).map,'herdgate');
 const previous=await world.journey();await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Weavers',exact:true}).click();await ready();assert.equal((await entry()).phase,'idle');for(const [key,value]of Object.entries(previous))if(key!=='campWeavers')assert.deepEqual((await world.journey())[key],value);assert.equal((await world.opening()).facts.campWeaversPassed,undefined);
 await preset('remembered','checks');await world.travel('weaverscourt');await world.approach('munimcoordinator',true);const before=await entry();await dialog().locator('[data-weavers-check="work"]').getByRole('button',{name:'Skip practice',exact:true}).click();await back();const after=await entry();assert.equal(after.reported,true);assert.deepEqual(after.work.stock,before.work.stock);assert.deepEqual(after.readings,before.readings);
 assert.deepEqual(await page.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(k=>!k.startsWith('gogo-demo:')).map(k=>[k,localStorage.getItem(k)]))),normal);assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);assert(responses.every(s=>s===200||s===304));
 const paths=['scripts/verify-bedouin-weavers-build.mjs','scripts/bedouin-weavers-public-helpers.mjs','src/components/Opening/BedouinWeaversMoment.jsx','src/components/Opening/OpeningWorld.jsx','src/components/Opening/NativeWord.jsx','src/data/oasis/bedouinWeavers.js','src/data/oasis/bedouinWeaversDemo.js','src/data/oasis/bedouinWeaversWork.js','src/data/oasis/bedouinWeaversCommands.js','src/data/oasis/bedouinHerdsPlaces.js','src/game/systems/BedouinWeaversWorkers.js','src/game/scenes/OpeningScene.js','src/store/slices/openingSlice.js','src/data/opening/trialHistory.js','src/data/opening/placements.js','public/assets/opening/placements.json'];
 const sourceHashes=Object.fromEntries(await Promise.all(paths.map(async p=>[p,createHash('sha256').update(await fs.readFile(p)).digest('hex')])));
 const result={browser:'Firefox',canvas:true,publicBuild:true,buildVersion:build.version,precacheFiles:build.files.length,developmentHooksAbsent:true,journeys,scopedResetPreservesEarlierJourney:true,lateSkipDoesNotRegress:true,physicalHerdsRoadReturnAndReload:true,normalLocalStorageUnchanged:true,normalIndexedDBPreservation:'not exercised',actualMutedMediaAtFourTimesSpeed:true,clock:'Unmodified public world clock, one real second per local minute',requests:responses.length,errors,failed,sourceHashes,normalJourneys:0,humanLanguageAudioSceneLearnerDurationTransfer:'pending',releaseReady:false};
 await fs.writeFile(out+'/result.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({build:build.version,journeys:journeys.length,turns:journeys.map(j=>j.turns.length),requests:responses.length,errors,failed}));
}catch(e){
 await page.screenshot({path:out+'/failure.png'}).catch(()=>{});await fs.writeFile(out+'/failure-state.json',JSON.stringify(await world.journey().catch(()=>null))).catch(()=>{});await fs.writeFile(out+'/failure-opening.json',JSON.stringify(await world.opening())).catch(()=>{});await fs.writeFile(out+'/failure-dialog.json',JSON.stringify(await dialog().allTextContents())).catch(()=>{});console.error('Weavers public journey failed:',e.message,errors);throw e;
}finally{await browser.close();}
