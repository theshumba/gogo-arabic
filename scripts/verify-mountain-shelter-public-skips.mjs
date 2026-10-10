import {firefox} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {bedouinStoriesProduction} from './bedouin-stories-public-helpers.mjs';
import {openingBrowser} from './opening-browser-helpers.mjs';
import {shelterLedger,shelterWorkComplete} from '../src/data/oasis/mountainShelterWork.js';
import {mountainShelterConversation,mountainShelterInspections,shelterTalkOrder,validateMountainShelter} from '../src/data/oasis/mountainShelter.js';
const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3166/gogo-arabic',out=process.env.GOGO_SHELTER_SKIP_OUT||'.local/complete-game-evidence/gogo-mountain-shelter-public-skips';
await fs.mkdir(out,{recursive:true});
const paths=['src/data/opening/questionChoices.js','src/components/Opening/OpeningLesson.jsx','scripts/verify-mountain-shelter-public-skips.mjs','scripts/bedouin-stories-public-helpers.mjs','src/components/Opening/MountainShelterMoment.jsx','src/components/Opening/OpeningWorld.jsx','src/game/scenes/OpeningScene.js','src/data/oasis/mountainShelter.js','src/store/slices/oasisJourneySlice.js','src/store/slices/demoSlice.js'],sourceHashes={};
for(const path of paths)sourceHashes[path]=createHash('sha256').update(await fs.readFile(path)).digest('hex');
await fs.writeFile(out+'/source-hashes-at-start.json',JSON.stringify(sourceHashes,null,2));
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true,'dom.serviceWorkers.enabled':false}}),page=await browser.newPage({viewport:{width:390,height:844}}),errors=[],failed=[],textures=[],responses=[],routes=[];
page.setDefaultTimeout(30000);
page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(/texture.*(not found|missing)|missing.*texture/i.test(m.text()))textures.push(m.text());});page.on('requestfailed',r=>{if(r.url().includes('/assets/opening/'))failed.push({url:r.url(),error:r.failure()?.errorText});});page.on('response',r=>{if(r.url().includes('/assets/opening/'))responses.push({url:r.url(),status:r.status()});});
await page.addInitScript(()=>{const OriginalAudio=window.Audio;window.Audio=function(src){const audio=new OriginalAudio(src);audio.muted=true;audio.playbackRate=4;return audio;};});
const world=bedouinStoriesProduction(page,{interactionRetryMs:3000}),normalSave=openingBrowser(page).normalSave,dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the Shelter story'),entry=async()=>(await world.journey()).mountainShelter;
async function ready(){await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});await page.waitForTimeout(300);}
async function skip(id,steps){const before=await entry();await dialog().locator('[data-shelter-check="'+id+'"]').getByRole('button',{name:'Skip practice',exact:true}).click();await page.waitForFunction(before=>JSON.stringify(JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainShelter)!==before,JSON.stringify(before),{timeout:5000});const after=await entry();assert.deepEqual(after.attempts,[]);assert.deepEqual(after.practised,[]);assert.deepEqual(validateMountainShelter(after,{demo:true}),after);steps.push({id,before:before.phase,after:after.phase,revision:after.revision});console.log('Shelter full demo skip',id,after.phase);}

try{
 const sw=await fs.readFile('dist/sw.js','utf8'),build=JSON.parse(sw.slice(sw.indexOf('{'),sw.indexOf(';\n'))),remote=await(await page.request.get(base+'/sw.js')).text();assert.equal(JSON.parse(remote.slice(remote.indexOf('{'),remote.indexOf(';\n'))).version,build.version);
 await page.goto(base+'/?mode=normal');await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable Shelter skip sentinel');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready();
 await page.goto(base+'/game?mode=normal');await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByText('Paused',{exact:true}).waitFor();await page.waitForTimeout(800);const normal=await normalSave();assert(normal.idb.length>0);
 await page.goto(base+'/opening?mode=demo');await ready();assert.equal(await page.evaluate(()=>Boolean(window.__GOGO_STORE__||window.__OPENING_GAME__)),false);const earlier=structuredClone(await world.journey());
 for(const variant of ['sami-quiet','rana-quiet'])for(const order of ['cloth-first','carpentry-first']){
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Shelter',exact:true}).click();await ready();
  // The public welcome preset selects the authored situation and order only. No later step is jumped.
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByLabel('Shelter moment',{exact:true}).selectOption('welcome');await page.getByLabel('Visitor requests',{exact:true}).selectOption(variant);await page.getByLabel('Shelter work order',{exact:true}).selectOption(order);await page.getByRole('button',{name:'Enter Shelter moment',exact:true}).click();await ready();
  const steps=[],reloads=[];let compared=false,activePerson=null;
  for(const id of shelterTalkOrder(order)){
   let s=await entry();
   if(s.phase==='working'){
    if(!await dialog().isVisible())throw new Error('The second work agreement remains open for the finite-work bypass.');
    await skip('work-ready',steps);s=await entry();
   }
   if(s.phase.startsWith('inspect-')){
    if(await dialog().isVisible())await back();
    const inspection=mountainShelterInspections().find(r=>s.phase==='inspect-'+r.id);assert(inspection,s.phase);
    await world.travel(inspection.map);await world.approach(inspection.object);await skip('inspect-'+inspection.id,steps);
    const checked=await entry();assert(checked.work[inspection.id+'Checked']);await back();
    await page.screenshot({path:out+'/'+variant+'-'+order+'-'+inspection.id+'-checked-world.png'});
    await page.reload();await ready();assert.deepEqual(await entry(),checked);reloads.push({after:'inspect-'+inspection.id,independentBayCheckExact:true});
    s=await entry();
   }
   let c=mountainShelterConversation(s);
   if(!c){if(await dialog().isVisible())await back();const next=mountainShelterConversation({...s,phase:id+'-talk'});assert(next,s.phase);await world.travel(next.map);await world.approach(next.person,true);await dialog().locator('[data-shelter-meet="'+next.person+'"]').click();c=mountainShelterConversation(await entry());}
   else if(!await dialog().isVisible()||activePerson!==c.person){if(await dialog().isVisible())await back();await world.travel(c.map);await world.approach(c.person,true);}
   activePerson=c.person;assert.equal(c.id,id);
   if(id==='welcome'&&variant==='sami-quiet'&&order==='cloth-first'){
    await click('Hear Basim');await click('Hear reply model 1');await click('Hear reply model 2');await dialog().locator('[data-shelter-reply="'+c.turns[0].answer+'"]').click();await page.waitForFunction(()=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).mountainShelter.turn===1);const partial=await entry();await back();await page.reload();await ready();assert.deepEqual(await entry(),partial);await world.approach(c.person,true);reloads.push({during:id,turn:1,skipThenContinueFromAnsweredTurn:true});
   }
   await skip(id,steps);
   if(id==='correction'){
    const corrected=await entry();assert(corrected.work.quietChecked&&corrected.work.dryChecked&&corrected.oldAssignmentRetained&&corrected.work.assignmentsCorrected);assert(shelterWorkComplete(corrected.work));
    await page.screenshot({path:out+'/'+variant+'-'+order+'-retained-correction-panel.png'});await back();await page.reload();await ready();assert.deepEqual(await entry(),corrected);reloads.push({after:id,retainedCorrectionAndBothChecksExact:true});compared=true;
   }

  }
  if(await dialog().isVisible())await back();await world.travel('shelterstore');await world.approach('shelter-store-old-card');await skip('reading',steps);await back();
  const remembered=await entry();assert.equal(remembered.variant,variant);assert.equal(remembered.order,order);assert(remembered.reported&&remembered.work.reported&&remembered.oldAssignmentRetained&&remembered.promiseClarified&&remembered.work.quietChecked&&remembered.work.dryChecked);assert(shelterWorkComplete(remembered.work));assert.equal(remembered.readings.length,4);assert.deepEqual(validateMountainShelter(remembered,{demo:true}),remembered);
  await world.travel('sheltercourt');assert.deepEqual(await entry(),remembered);await page.reload();await ready();assert.deepEqual(await entry(),remembered);await world.approach('shelterbasimcoordinator',true);await click('Try the Shelter word trial');await click('Complete this trial for the demo');await click('Close');assert.equal((await world.opening()).facts.mountainShelterPassed,true);assert.deepEqual(await entry(),remembered);
  for(const[k,v]of Object.entries(earlier))if(k!=='mountainShelter')assert.deepEqual((await world.journey())[k],v);assert.deepEqual(steps.filter(step=>shelterTalkOrder(order).includes(step.id)).map(step=>step.id),shelterTalkOrder(order));assert.equal(steps.filter(step=>step.id==='reading').length,1);assert.equal(steps.length,19);assert(compared);await page.waitForTimeout(800);assert.deepEqual(await normalSave(),normal);routes.push({variant,order,steps,reloads,remembered,consecutiveConversationSkips:true,workBypassesOnlyWhileNeeded:'The second work agreement stays open until the work-ready bypass. No worker or story consequence is repeated.',arbitraryTravelReloadExact:true,twoIndependentPhysicalBayChecks:true,finiteRemainingStock:shelterLedger(remembered.work),olderAssignmentAndCorrectionRetained:true,earlierJourneysExact:true,normalStoresExact:true});
 }
 await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Shelter',exact:true}).click();await ready();assert.equal((await entry()).phase,'idle');assert.equal((await world.opening()).facts.mountainShelterPassed,undefined);for(const[k,v]of Object.entries(earlier))if(k!=='mountainShelter')assert.deepEqual((await world.journey())[k],v);await page.waitForTimeout(800);assert.deepEqual(await normalSave(),normal);assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);assert.deepEqual(textures,[]);assert(responses.every(r=>[200,304].includes(r.status)||r.status===206&&r.url.endsWith('.wav')));
 for(const path of paths)assert.equal(createHash('sha256').update(await fs.readFile(path)).digest('hex'),sourceHashes[path]);
 await fs.writeFile(out+'/result.json',JSON.stringify({browser:'Firefox',build:build.version,sourceHashes,publicControlsOnly:true,developmentHooksAbsent:true,backgroundServiceWorkerDisabled:true,routes,scopedResetExact:true,errors,failed,textures,successfulOpeningResponses:responses.length,limits:'Four sequential public demo skip routes from a selected authored welcome situation. Explicit work bypasses do not establish physically walked repair work or normal learning. Human scene, language, voice and learner outcomes remain pending.',releaseReady:false},null,2)+'\n');await fs.writeFile(out+'/exit-code.txt','0\n');
}catch(e){console.error(e.stack);await fs.writeFile(out+'/failure.txt',e.stack);await page.screenshot({path:out+'/failure.png'}).catch(()=>{});await fs.writeFile(out+'/failure-state.json',JSON.stringify(await world.journey().catch(()=>null)));await fs.writeFile(out+'/failure-dialog.json',JSON.stringify(await page.locator('[role="dialog"]').allTextContents()));await fs.writeFile(out+'/exit-code.txt','1\n');throw e;}finally{await browser.close();}
