import assert from 'node:assert/strict';
import {bedouinWeaversConversation,bedouinWeaversTurn,bedouinWeaversLine,bedouinWeaversReadings} from '../src/data/oasis/bedouinWeavers.js';
import {weaversSame} from '../src/data/oasis/bedouinWeaversWork.js';
import {BEDOUIN_WEAVERS_STATIONS as stations} from '../src/data/oasis/bedouinWeaversPlaces.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';

export async function runBedouinWeaversNormal(page,world,{profile,out}={}){
 const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the cloth route'),entry=async()=>(await world.state()).oasisJourney.campWeavers;
 const wait=async(key,value)=>page.waitForFunction(({key,value})=>window.__GOGO_STORE__.getState().oasisJourney.campWeavers[key]===value,{key,value},{timeout:240000});
 const restores=[],turns=[],shots=[],shot=async id=>{const path=out+'/'+id+'.png';await page.screenshot({path});shots.push({id,path});};
 async function models(name,t,fail=false){
  if(fail){await page.evaluate(id=>sessionStorage.setItem('weavers-audio-fail',id),t.prompt);await click('Hear '+name);await dialog().getByRole('status').filter({hasText:/could not play/}).waitFor();assert.equal((await entry()).heard,false);await page.evaluate(()=>sessionStorage.removeItem('weavers-audio-fail'));}
  await click('Hear '+name);await click('Show the meaning and reply models');
  if(fail){await page.evaluate(id=>sessionStorage.setItem('weavers-audio-fail',id),t.choices[0]);await click('Hear reply model 1');await dialog().getByRole('status').filter({hasText:/could not play/}).waitFor();assert.deepEqual((await entry()).models,[]);await page.evaluate(()=>sessionStorage.removeItem('weavers-audio-fail'));}
  for(const i of [1,2])await click('Hear reply model '+i);
 }
 // Change an unstarted order through its real button, retaining the original attempts.
 await world.approach('munimcoordinator',true);let t=bedouinWeaversTurn(await entry());await models('Munim',t,true);
 await dialog().locator('[data-weavers-reply="'+t.choices.find(id=>id!==t.answer)+'"]').click();await dialog().locator('[data-weavers-reply="'+t.answer+'"]').click();await wait('turn',1);
 const original=await entry();await dialog().locator('[data-weavers-change]').click();await wait('turn',0);const changed=await entry();assert.notEqual(changed.variant,original.variant);assert.equal(changed.revision,original.revision+1);assert.deepEqual(changed.attempts,original.attempts);await back();
 async function conversation(role,person,name){
  const c=bedouinWeaversConversation(await entry());assert.equal(c.id,role);console.log(profile+': Weavers conversation '+role);
  for(let n=0;n<c.turns.length;n++){
   const t=bedouinWeaversTurn(await entry()),written=t.familiarWrite&&profile!=='beginner';
   if(written){await click('Hear '+name);assert.equal((await entry()).supported,false);await dialog().getByLabel('Write the reply you have practised.').fill(bedouinWeaversLine(t.answer,NATIVE_WORDS).ar);await click('Use my written reply');}
   else{await models(name,t);if(n===0){await dialog().locator('[data-weavers-reply="'+t.choices.find(id=>id!==t.answer)+'"]').click();assert.equal((await entry()).turn,0);}await dialog().locator('[data-weavers-reply="'+t.answer+'"]').click();}
   await wait('turn',n===c.turns.length-1?0:n+1);turns.push({role,turn:n,answer:t.answer,repeat:t.repeat||null,mode:written?'written':'selected',supportBeforeWritten:written?false:undefined});
   if(n===1){await back();await world.reload(c.map);await world.approach(person,true);assert.equal((await entry()).turn,2);restores.push({role,turn:2,reload:true});if(role==='thread'){const actual=await world.state();await world.restore(actual,'actual-partial-Weavers-thread-conversation.json');assert.deepEqual(await entry(),actual.oasisJourney.campWeavers);await world.approach(person,true);restores.push({role,turn:2,publicBackup:true});}}
  }
  await back();
 }
 for(const[role,map,person,name]of [['order','weaverscourt','munimcoordinator','Munim'],['pattern','weavingtent','rabiapatternkeeper','Rabia'],['thread','clothshelter','jalalthreadkeeper','Jalal'],['dyer','dyerslane','sundusdyer','Sundus'],['weaver','weaverscourt','haniyaweaver','Haniya']]){
  await world.travel(map);await world.approach(person,true);if(role!=='order')await dialog().locator('[data-weavers-meet]').click();await conversation(role,person,name);
 }
 await world.approach('haniyaweaver',true);await dialog().locator('[data-weavers-production]').click();await back();
 await world.travel('weavertent');await world.approach('weavers-home-bench');const held=await entry();await page.waitForTimeout(1400);assert.deepEqual((await entry()).work,held.work);await back();
 await page.waitForFunction(()=>{const w=window.__GOGO_STORE__.getState().oasisJourney.campWeavers.work;return w.phase==='weave'&&w.progress>=3&&w.progress<12;},null,{timeout:240000});
 await world.openMoment();const partial=await world.state();assert(partial.oasisJourney.campWeavers.work.progress<12);await world.restore(partial,'actual-partial-Weavers-loom.json');const resumed=await entry();assert(resumed.work.progress>=partial.oasisJourney.campWeavers.work.progress);assert.deepEqual(resumed.work.stock,partial.oasisJourney.campWeavers.work.stock);restores.push({phase:'weave',progress:partial.oasisJourney.campWeavers.work.progress,resumedProgress:resumed.work.progress,publicBackup:true});
 await page.waitForFunction(()=>window.__GOGO_STORE__.getState().oasisJourney.campWeavers.work.phase==='await-inspection',null,{timeout:180000});const dried=await entry(),variant=dried.variant,stock=variant==='stripes'?{wool:0,cotton:2,red:2,blue:1}:{wool:2,cotton:1,red:1,blue:2};assert.deepEqual(dried.work.stock,stock);
 await world.travel('dyerslane');await world.approach('weavers-drying-frame');await dialog().locator('[data-weavers-inspect]').click();await back();
 await page.waitForFunction(()=>{const w=window.__GOGO_STORE__.getState().oasisJourney.campWeavers.work;return w.phase==='return-report'&&w.maker.map==='weaverscourt'&&w.maker.x===39&&w.maker.y===27;},null,{timeout:180000});
 await world.travel('weaverscourt');await world.approach('munimcoordinator',true);await dialog().locator('[data-weavers-meet]').click();await conversation('report','munimcoordinator','Munim');
 await world.approach('weavers-court-display');await back();await shot('actual-finished-court-display');
 for(const r of bedouinWeaversReadings(await entry())){await world.travel(r.map);await world.approach(r.object);for(const i of [1,2])await click('Hear complete model '+i);await dialog().locator('[data-weavers-reading="'+r.answer+'"]').click();await back();}
 await page.waitForFunction(home=>{const p=window.__GOGO_STORE__.getState().oasisJourney.campWeavers.work.maker;return p.map===home.map&&p.x===home.x&&p.y===home.y;},stations.weaver.home,{timeout:180000});assert(weaversSame((await entry()).work.maker,stations.weaver.home));
 for(const[role,map,person]of [['coordinator','weaverscourt','munimcoordinator'],['pattern','weavingtent','rabiapatternkeeper'],['thread','clothshelter','jalalthreadkeeper'],['dyer','dyerslane','sundusdyer'],['weaver','weaverscourt','haniyaweaver'],['host','weavertent','humaydhost']]){await world.travel(map);await world.approach(person,true);await dialog().locator('[data-weavers-return="'+role+'"]').click();if(role==='host'){await click('Hear and choose smooth cloth');await click('Hear and choose rough cloth');}await back();}
 await world.approach('weavers-home-bench');await click('Rest on the supported bench');await back();await world.approach('weavers-memory-record');await click('Remember the finished request');await back();await shot('finished-request-remembered');
 const done=await entry(),current=done.attempts.filter(a=>a.revision===done.revision);assert.equal(turns.length,25);assert.equal(current.filter(a=>a.correct).length,25);assert.equal(done.repetitions,5);assert.equal(done.readings.length,5);assert.equal(done.returns.length,6);assert.equal(done.personal,'rough');assert(done.rested&&done.discovery);assert.deepEqual(done.work.stock,stock);assert.equal(current.filter(a=>a.mode==='written').length,profile==='beginner'?0:6);assert.equal(done.attempts.filter(a=>a.revision<done.revision).length,2);
 return {variant,turns,restores,stock,shots,changedRequestRetainsTwoOriginalAttempts:true,failedPromptAndReplyAudioCreateNoProgress:true,wrongChoicesRecovered:true,twentyFiveCurrentCorrectRepliesAndFiveRepetitions:true,sixFamiliarWritesBeforeCurrentHelp:profile!=='beginner',beginnerSelectedRepliesThroughout:profile==='beginner',actualConservedProductionAndFiniteStock:true,openPanelHoldsWork:true,partialLoomPublicBackupAndReload:true,actualArrivalInspectionAndSeparateReport:true,fiveSupportedComparisons:true,sixRememberedReturns:true,changeablePersonalReplyRestAndDiscovery:true,normalLearningOrSpokenOutcome:false};
}
