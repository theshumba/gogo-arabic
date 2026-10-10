import {firefox} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {bedouinStoriesProduction} from './bedouin-stories-public-helpers.mjs';
import {openingBrowser} from './opening-browser-helpers.mjs';
import {mountainHealerConversation,healerTalkOrder,validateMountainHealer} from '../src/data/oasis/mountainHealer.js';
const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3166/gogo-arabic',out=process.env.GOGO_HEALER_SKIP_OUT||'.local/complete-game-evidence/gogo-mountain-healer-public-skips';
await fs.mkdir(out,{recursive:true});
const paths=['scripts/verify-mountain-healer-public-skips.mjs','scripts/bedouin-stories-public-helpers.mjs','src/components/Opening/MountainHealerMoment.jsx','src/components/Opening/OpeningWorld.jsx','src/game/scenes/OpeningScene.js','src/data/oasis/mountainHealer.js','src/store/slices/oasisJourneySlice.js','src/store/slices/demoSlice.js'],sourceHashes={};
for(const path of paths)sourceHashes[path]=createHash('sha256').update(await fs.readFile(path)).digest('hex');
await fs.writeFile(out+'/source-hashes-at-start.json',JSON.stringify(sourceHashes,null,2));
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true,'dom.serviceWorkers.enabled':false}}),page=await browser.newPage({viewport:{width:390,height:844}}),errors=[],failed=[],textures=[],responses=[],routes=[];
page.setDefaultTimeout(30000);
page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(/texture.*(not found|missing)|missing.*texture/i.test(m.text()))textures.push(m.text());});page.on('requestfailed',r=>{if(r.url().includes('/assets/opening/'))failed.push({url:r.url(),error:r.failure()?.errorText});});page.on('response',r=>{if(r.url().includes('/assets/opening/'))responses.push({url:r.url(),status:r.status()});});
await page.addInitScript(()=>{const OriginalAudio=window.Audio;window.Audio=function(src){const audio=new OriginalAudio(src);audio.muted=true;audio.playbackRate=4;return audio;};});
const world=bedouinStoriesProduction(page,{interactionRetryMs:3000}),normalSave=openingBrowser(page).normalSave,dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the Court story'),entry=async()=>(await world.journey()).mountainHealer;
async function ready(){await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});await page.waitForTimeout(300);}
async function skip(id,steps){const before=await entry();await dialog().locator('[data-healer-check="'+id+'"]').getByRole('button',{name:'Skip practice',exact:true}).click();await page.waitForFunction(before=>JSON.stringify(JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainHealer)!==before,JSON.stringify(before),{timeout:5000});const after=await entry();assert.deepEqual(after.attempts,[]);assert.deepEqual(after.practised,[]);assert.deepEqual(validateMountainHealer(after,{demo:true}),after);steps.push({id,before:before.phase,after:after.phase,revision:after.revision});console.log('Court full demo skip',id,after.phase);}
const expected={'find-quiet':'courtbadrvisitor','find-family':'courtruqayyavisitor','find-steward':'courtsihamsteward','find-healer':'courtanwarhealer','find-plan':'courtsihamsteward','find-relative':'courtmunaaccompanier','find-help':'courtbadrvisitor','find-report':'courtsihamsteward'};
try{
 const sw=await fs.readFile('dist/sw.js','utf8'),build=JSON.parse(sw.slice(sw.indexOf('{'),sw.indexOf(';\n'))),remote=await(await page.request.get(base+'/sw.js')).text();assert.equal(JSON.parse(remote.slice(remote.indexOf('{'),remote.indexOf(';\n'))).version,build.version);
 await page.goto(base+'/?mode=normal');await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable Court skip sentinel');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready();
 await page.goto(base+'/game?mode=normal');await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByText('Paused',{exact:true}).waitFor();await page.waitForTimeout(800);const normal=await normalSave();assert(normal.idb.length>0);
 await page.goto(base+'/opening?mode=demo');await ready();assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false);const earlier=structuredClone(await world.journey());
 for(const variant of ['inside','shade'])for(const order of ['chair-first','message-first']){
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Court',exact:true}).click();await ready();
  // The public welcome preset selects the authored situation and order only. No later step is jumped.
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByLabel('Court moment',{exact:true}).selectOption('welcome');await page.getByLabel('Revised waiting place',{exact:true}).selectOption(variant);await page.getByLabel('Court help order',{exact:true}).selectOption(order);await page.getByRole('button',{name:'Enter Court moment',exact:true}).click();await ready();
  const steps=[],reloads=[];let seated=false;
  for(const id of healerTalkOrder(order)){
   let s=await entry();
   if(s.phase==='helping'||s.phase==='waiting'){
    if(!await dialog().isVisible())throw new Error('The plan/message panel must remain open for its work bypass.');
    if(s.phase==='helping'){await skip('prepared',steps);s=await entry();}
    if(s.phase==='waiting'){await skip('help-ready',steps);s=await entry();}
   }
   let c=mountainHealerConversation(s);
   if(!c){if(await dialog().isVisible())await back();const person=expected[s.phase];assert(person,s.phase);const map=person==='courtbadrvisitor'?(s.helpConfirmed||s.planConfirmed?s.work.actors.visitor.map:'healercourt'):person==='courtmunaaccompanier'?s.work.actors.relative.map:'healerreception';await world.travel(map);await world.approach(person,true);await dialog().locator('[data-healer-meet="'+person+'"]').click();c=mountainHealerConversation(await entry());}
   else if(!await dialog().isVisible())await world.approach(c.person,true);
   assert.equal(c.id,id);
   if(id==='welcome'&&variant==='inside'&&order==='chair-first'){
    await click('Hear Siham');await click('Hear reply model 1');await click('Hear reply model 2');await dialog().locator('[data-healer-reply="'+c.turns[0].answer+'"]').click();await page.waitForFunction(()=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainHealer.turn===1);const partial=await entry();await back();await page.reload();await ready();assert.deepEqual(await entry(),partial);await world.approach(c.person,true);reloads.push({during:id,turn:1,skipThenContinueFromAnsweredTurn:true});
   }
   await skip(id,steps);
   if(id==='help'){
    const confirmed=await entry();assert(confirmed.work.accepted);assert.equal(confirmed.work.actors.visitor.phase,'settled');await page.screenshot({path:out+'/'+variant+'-'+order+'-confirmed-panel.png'});await back();await page.screenshot({path:out+'/'+variant+'-'+order+'-seated-world.png'});await page.reload();await ready();assert.deepEqual(await entry(),confirmed);reloads.push({after:id,seatedAccountExact:true});seated=true;
   }else if(id==='record'){
    const partial=await entry();await back();await page.reload();await ready();assert.deepEqual(await entry(),partial);reloads.push({after:id,twoRequestsExact:true});
   }
  }
  if(await dialog().isVisible())await back();await world.travel('healerquietroom');await world.approach('healer-quiet-account-card');await skip('reading',steps);await back();
  const remembered=await entry();assert.equal(remembered.variant,variant);assert.equal(remembered.order,order);assert.equal(remembered.recipient,'courtmunaaccompanier');assert(remembered.reported&&remembered.work.reported);assert.equal(remembered.work.towel.store,0);assert.equal(remembered.work.towel.carried,false);assert.equal(remembered.work.towel.placed,variant);assert.equal(remembered.readings.length,4);assert.deepEqual(validateMountainHealer(remembered,{demo:true}),remembered);
  await world.travel('healerreception');assert.deepEqual(await entry(),remembered);await page.reload();await ready();assert.deepEqual(await entry(),remembered);await world.approach('courtanwarhealer',true);await click('Try the Court word trial');await click('Complete this trial for the demo');await click('Close');assert.equal((await world.opening()).facts.mountainHealerPassed,true);assert.deepEqual(await entry(),remembered);
  for(const[k,v]of Object.entries(earlier))if(k!=='mountainHealer')assert.deepEqual((await world.journey())[k],v);assert.deepEqual(steps.filter(step=>healerTalkOrder(order).includes(step.id)).map(step=>step.id),healerTalkOrder(order));assert.equal(steps.filter(step=>step.id==='reading').length,1);assert(steps.length>=12&&steps.length<=14);assert(seated);await page.waitForTimeout(800);assert.deepEqual(await normalSave(),normal);routes.push({variant,order,steps,reloads,remembered,consecutiveConversationSkips:true,workBypassesOnlyWhileNeeded:'Muna may finish her finite walk during message-first travel. A completed helper task is retained instead of skipped twice.',arbitraryTravelReloadExact:true,oneTowelConserved:true,recipientRetained:true,earlierJourneysExact:true,normalStoresExact:true});
 }
 await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Court',exact:true}).click();await ready();assert.equal((await entry()).phase,'idle');assert.equal((await world.opening()).facts.mountainHealerPassed,undefined);for(const[k,v]of Object.entries(earlier))if(k!=='mountainHealer')assert.deepEqual((await world.journey())[k],v);await page.waitForTimeout(800);assert.deepEqual(await normalSave(),normal);assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);assert.deepEqual(textures,[]);assert(responses.every(r=>[200,304].includes(r.status)||r.status===206&&r.url.endsWith('.wav')));
 for(const path of paths)assert.equal(createHash('sha256').update(await fs.readFile(path)).digest('hex'),sourceHashes[path]);
 await fs.writeFile(out+'/result.json',JSON.stringify({browser:'Firefox',build:build.version,sourceHashes,publicControlsOnly:true,developmentHooksAbsent:true,backgroundServiceWorkerDisabled:true,routes,scopedResetExact:true,errors,failed,textures,successfulOpeningResponses:responses.length,limits:'Four sequential public demo skip routes from a selected authored welcome situation. Explicit work bypasses do not establish physically walked help or normal learning. Human scene, language, voice and learner outcomes remain pending.',releaseReady:false},null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');
}catch(e){console.error(e.stack);await fs.writeFile(out+'/failure.txt',e.stack);await page.screenshot({path:out+'/failure.png'}).catch(()=>{});await fs.writeFile(out+'/failure-state.json',JSON.stringify(await world.journey().catch(()=>null)));await fs.writeFile(out+'/failure-dialog.json',JSON.stringify(await page.locator('[role="dialog"]').allTextContents()));await fs.writeFile(out+'/exit-code.txt','1\n');throw e;}finally{await browser.close();}
