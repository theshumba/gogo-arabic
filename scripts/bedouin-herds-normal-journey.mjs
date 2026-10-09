import assert from 'node:assert/strict';
import {bedouinHerdsConversation,bedouinHerdsTurn,bedouinHerdsLine,bedouinHerdsReadings} from '../src/data/oasis/bedouinHerds.js';
import {bedouinHerdsAnimals,herdSamePlace} from '../src/data/oasis/bedouinHerdsWork.js';
import {BEDOUIN_HERDS_STATIONS as stations} from '../src/data/oasis/bedouinHerdsPlaces.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';

export async function runBedouinHerdsNormal(page,world,{profile,out}={}){
 const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the herd route'),entry=async()=>(await world.state()).oasisJourney.campHerds;
 const wait=async(key,value)=>page.waitForFunction(({key,value})=>window.__GOGO_STORE__.getState().oasisJourney.campHerds[key]===value,{key,value},{timeout:180000});
 const restores=[],turns=[],work=[],shots=[],shot=async id=>{const path=out+'/'+id+'.png';await page.screenshot({path});shots.push({id,path});};
 async function conversation(role,person,name){
  const c=bedouinHerdsConversation(await entry());assert.equal(c.id,role);console.log(profile+': Herds conversation '+role);
  for(let n=0;n<c.turns.length;n++){
   const t=bedouinHerdsTurn(await entry());assert.equal((await entry()).turn,n);
   if(role==='gate'&&n===0){await page.evaluate(id=>sessionStorage.setItem('herds-audio-fail',id),t.prompt);await click('Hear '+name);await dialog().getByRole('status').filter({hasText:/could not play/}).waitFor();assert.equal((await entry()).heard,false);await page.evaluate(()=>sessionStorage.removeItem('herds-audio-fail'));}
   await click('Hear '+name);const written=t.familiarWrite&&profile!=='beginner';
   if(written){assert.equal((await entry()).supported,false);await dialog().getByLabel('Write the reply you have practised.').fill(bedouinHerdsLine(t.answer,NATIVE_WORDS).ar);await click('Use my written reply');}
   else{
    await click('Show the meaning and reply models');
    if(role==='gate'&&n===0){await page.evaluate(id=>sessionStorage.setItem('herds-audio-fail',id),t.choices[0]);await click('Hear reply model 1');await dialog().getByRole('status').filter({hasText:/could not play/}).waitFor();assert.deepEqual((await entry()).models,[]);await page.evaluate(()=>sessionStorage.removeItem('herds-audio-fail'));}
    for(const i of [1,2])await click('Hear reply model '+i);
    if(n===0){await dialog().locator('[data-herds-reply="'+t.choices.find(id=>id!==t.answer)+'"]').click();assert.equal((await entry()).turn,0);}
    await dialog().locator('[data-herds-reply="'+t.answer+'"]').click();
   }
   await wait('turn',n===c.turns.length-1?0:n+1);turns.push({role,turn:n,answer:t.answer,repeat:t.repeat||null,mode:written?'written':'selected',supportBeforeWritten:written?false:undefined});
   if(n===1){await back();await world.reload(c.map);await world.approach(person,true);assert.equal((await entry()).turn,2);restores.push({role,turn:2,reload:true});
    if(role==='scribe'){const actual=await world.state();await world.restore(actual,'actual-partial-Herds-scribe-conversation.json');assert.deepEqual(await entry(),actual.oasisJourney.campHerds);await world.approach(person,true);restores.push({role,turn:2,publicBackup:true});}}
  }
  await back();
 }
 for(const[role,map,person,name]of [['gate','herdgate','rafiherdkeeper','Rafi'],['scribe','keeperstent','burhanroutescribe','Burhan'],['supply','feedshelter','anisfeedkeeper','Anis'],['herder','grazingroute','sahlaherder','Sahla']]){
  await world.travel(map);await world.approach(person,true);if(role==='gate'){if((await entry()).phase==='idle')await dialog().locator('[data-herds-start]').click();else assert.equal((await entry()).phase,'gate-talk');}else await dialog().locator('[data-herds-meet]').click();await conversation(role,person,name);
 }
 await world.travel('resttent');await world.approach('herds-rest-bench');const held=await entry();await page.waitForTimeout(1400);assert.deepEqual((await entry()).herder,held.herder);assert.equal((await entry()).progress,held.progress);assert.equal((await entry()).workMinute,held.workMinute);await back();
 await page.waitForFunction(()=>window.__GOGO_STORE__.getState().oasisJourney.campHerds.progress>=35,null,{timeout:180000});await world.openMoment();const partial=await world.state();assert(partial.oasisJourney.campHerds.progress>=35&&partial.oasisJourney.campHerds.progress<51);await world.restore(partial,'actual-partial-Herds-escort.json');const resumedPartial=await entry();assert(resumedPartial.progress>=partial.oasisJourney.campHerds.progress);assert.deepEqual(resumedPartial.stock,partial.oasisJourney.campHerds.stock);assert.equal(resumedPartial.variant,partial.oasisJourney.campHerds.variant);restores.push({phase:'escort',progress:partial.oasisJourney.campHerds.progress,resumedProgress:resumedPartial.progress,publicBackup:true});
 await page.waitForFunction(()=>{const s=window.__GOGO_STORE__.getState().oasisJourney.campHerds;return s.progress>=51&&s.progress<57;},null,{timeout:90000});await world.openMoment();const split=await world.state(),animals=bedouinHerdsAnimals(split.oasisJourney.campHerds).filter(a=>a.group===split.oasisJourney.campHerds.variant);assert.equal(new Set(animals.map(a=>a.map)).size,2);await world.restore(split,'actual-Herds-members-in-different-worlds.json');const resumedSplit=await entry();assert(resumedSplit.progress>=split.oasisJourney.campHerds.progress);assert.deepEqual(resumedSplit.stock,split.oasisJourney.campHerds.stock);assert.equal(resumedSplit.variant,split.oasisJourney.campHerds.variant);restores.push({phase:'escort',progress:split.oasisJourney.campHerds.progress,resumedProgress:resumedSplit.progress,membersInTwoWorlds:animals,publicBackup:true});await world.reload('resttent');
 await wait('phase','inspect-herd');const watered=await entry();assert.deepEqual(watered.stock,{feed:3,water:1});work.push({heldMinute:held.workMinute,partialProgress:partial.oasisJourney.campHerds.progress,splitProgress:split.oasisJourney.campHerds.progress,wateredMinute:watered.workMinute});
 const variant=watered.variant,other=variant==='tree'?'rock':'tree';await world.travel('waterstop');await shot('chosen-herd-at-water');await world.approach('herds-'+variant+'-front');await dialog().locator('[data-herds-inspect]').click();await back();assert.equal((await entry()).phase,'find-report');await shot('chosen-herd-close-inspection');await world.approach('suadwaterkeeper',true);await dialog().locator('[data-herds-meet]').click();await conversation('report','suadwaterkeeper','Suad');
 const targets={shapes:'herds-keeper-confirm',position:'herds-'+other+'-front',comparison:'herds-request-record',water:'herds-'+variant+'-front'};
 for(const r of bedouinHerdsReadings(await entry())){await world.travel(r.map);await world.approach(targets[r.id]);for(const i of [1,2])await click('Hear complete model '+i);await dialog().locator('[data-herds-reading="'+r.answer+'"]').click();await back();}
 await page.waitForFunction(home=>{const p=window.__GOGO_STORE__.getState().oasisJourney.campHerds.herder;return p.map===home.map&&p.x===home.x&&p.y===home.y;},stations.herder.home,{timeout:180000});assert(herdSamePlace((await entry()).herder,stations.herder.home));
 for(const[role,map,person]of [['keeper','herdgate','rafiherdkeeper'],['scribe','keeperstent','burhanroutescribe'],['supply','feedshelter','anisfeedkeeper'],['herder','grazingroute','sahlaherder'],['water','waterstop','suadwaterkeeper'],['host','resttent','madihahost']]){await world.travel(map);await world.approach(person,true);await dialog().locator('[data-herds-return="'+role+'"]').click();if(role==='host'){await click('Hear and choose following the herder');await click('Hear and choose needing shade');}await back();}
 await world.approach('herds-rest-bench');await click('Rest in the tent');await back();await world.travel('keeperstent');await world.approach('herds-keeper-discovery');await click('Remember the keeper’s note');await back();await shot('keeper-note-remembered');
 const done=await entry();assert.equal(turns.length,21);assert.equal(done.attempts.filter(a=>a.correct).length,21);assert.equal(done.repetitions,4);assert.equal(done.readings.length,4);assert.equal(done.returns.length,6);assert.equal(done.personal,'shade');assert(done.rested&&done.discovery);assert.deepEqual(done.stock,{feed:3,water:1});assert.equal(done.attempts.filter(a=>a.mode==='written').length,profile==='beginner'?0:4);
 return {variant,turns,partialConversationsAndEscortRestored:restores,work,shots,failedPromptAndReplyAudioCreateNoProgress:true,wrongChoicesRecovered:true,twentyOneCorrectRepliesAndFourRepetitions:true,fourFamiliarWritesBeforeCurrentHelp:profile!=='beginner',beginnerSelectedRepliesThroughout:profile==='beginner',actualConservedEscortAndFiniteStock:true,openPanelHoldsWork:true,splitWorldBackupAndReload:true,actualArrivalInspectionAndSeparateReport:true,fourSupportedComparisons:true,sixRememberedReturns:true,changeablePersonalReplyRestAndDiscovery:true,normalLearningOrSpokenOutcome:false};
}
