import assert from 'node:assert/strict';
import {COUNCIL_ORDERS,COUNCIL_READING,councilTurn,councilLine,councilAvailable,councilCargo} from '../src/data/oasis/council.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
export async function runCouncilProduction(page,world,{demo=true,resumeReported=false}={}){
 const moment=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>moment().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to Trade Council'),entry=async()=>(await world.journey()).council;
 const ready=async()=>{await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});};
 const written=async(actor,expectedPhase)=>{const spec=councilTurn(await entry());await click('Hear '+actor);await moment().getByRole('button',{name:'Show the meaning and reply models',exact:true}).waitFor();assert.equal((await entry()).supported,false);await moment().getByLabel('Write the reply you have practised.').fill(councilLine(spec.answer,NATIVE_WORDS).ar);await click('Use my written reply');if(expectedPhase)assert.equal((await entry()).phase,expectedPhase);};
 const positions=[];
 if(!resumeReported){
 await world.travel('councilcourt');await world.approach('sabircouncil',true);await click('Help negotiate the two deliveries');await back();
 await world.travel('warehouse');for(const [id,label]of [['council-actual-stock','the actual stock'],['council-loading-cart','the cart capacity']]){await world.approach(id);await click('Inspect and remember '+label);await back();}
 for(const [index,o]of COUNCIL_ORDERS.entries()){
  console.log('Council recipient',o.id);await world.travel('councilroom');await world.approach(index===0?'fadilabuyer':'basirabuyer',true);
  for(let turn=0;turn<7;turn++){
   const spec=councilTurn(await entry());console.log('Council heard turn',index,turn);await click('Hear '+o.actor);await moment().getByRole('button',{name:'Show the meaning and reply models',exact:true}).waitFor();
   if(turn===6){assert.equal((await entry()).supported,false);await moment().getByLabel('Write the reply you have practised.').fill(councilLine(spec.answer,NATIVE_WORDS).ar);await click('Use my written reply');}
   else{for(let i=0;i<2;i++)await click('Hear reply model '+(i+1));await moment().locator('[data-council-reply]').first().waitFor();const shown=await moment().locator('[data-council-reply]').evaluateAll(items=>items.map(x=>x.dataset.councilReply));assert.deepEqual(shown,spec.choices);positions.push(shown.indexOf(spec.answer));if(index===0&&turn===0){if(world.microphone)await world.microphone();await moment().locator('[data-council-reply="cRiceTwo"]').click();assert.equal((await entry()).turn,0);}await moment().locator(`[data-council-reply="${spec.answer}"]`).click();}
   await page.waitForFunction(({demo,turn})=>{const root=JSON.parse(localStorage.getItem(demo?'gogo-demo:persist:gogo-arabic':'persist:gogo-arabic')||'{}'),s=JSON.parse(root.oasisJourney||'{}').council;return turn===6?s?.phase==='proposing':s?.turn===turn+1;},{demo,turn});
   assert.equal((await entry()).phase,turn===6?'proposing':'talking');
  }
  for(const id of o.alternatives){await moment().locator(`[data-council-proposal="${id}"]`).click();await moment().getByRole('status').filter({hasText:'This offer does not fit'}).waitFor();assert.equal((await entry()).phase,'proposing');}
  await moment().locator(`[data-council-proposal="${o.proposal}"]`).click();await moment().getByRole('button',{name:'Hear '+o.actor,exact:true}).waitFor();await written(o.actor,'confirming');await back();
  if(index===0){await page.reload();await ready();assert.deepEqual((await entry()).agreements[0].confirmed,['buyer']);}
  await world.travel('traderoad');await world.approach('mazharcarrier',true);await written('Mazhar','recording');await back();
  await world.travel('contractroom');await world.approach('council-written-record');await written('Rim','loading');await back();
  for(let trip=0;trip<o.trips;trip++){
   await world.travel('warehouse');await world.approach('council-loading-cart');
   if(index===0&&trip===0){for(const id of ['adas:2','ruzz:4']){await moment().locator(`[data-council-load="${id}"]`).click();await moment().getByRole('status').filter({hasText:'This load does not match'}).waitFor();assert.equal(councilAvailable(await entry()),6);}}
   await moment().locator('[data-council-load="ruzz:2"]').click();await moment().getByRole('status').filter({hasText:'Two rice bags move'}).waitFor();await back();assert.equal(councilCargo(await entry()),2);
   if(index===0&&trip===0){await page.reload();await ready();assert.equal((await entry()).phase,'sending');assert.equal(councilAvailable(await entry()),4);if(world.restoreLoad)await world.restoreLoad();}
   await world.travel('traderoad');await world.approach('mazharcarrier',true);await click('Dispatch the loaded two-bag trip');await moment().getByRole('status').filter({hasText:'This loaded trip is dispatched once'}).waitFor();await back();assert.equal(councilCargo(await entry()),0);console.log('Council dispatched',o.id,trip+1);
  }
  assert.equal(councilAvailable(await entry()),index===0?2:0);
 }
 }else {assert.equal((await entry()).phase,'reported');assert.deepEqual((await entry()).agreements.map(a=>[a.loaded,a.sent]),[[4,4],[2,2]]);}
 console.log('Council both deliveries fulfilled');assert.equal((await entry()).repetitions,2);await world.travel('councilcourt');await world.approach('sabircouncil',true);if((await entry()).phase==='ready')await click('Report both fulfilled agreements');await click('Visit the council again');await back();
 await world.travel('warehouse');await world.approach('suhaylwarehouse',true);await click('Visit the warehouse again');await back();
 for(const[map,id]of [['provisionkitchen','council-kitchen-delivery'],['inncourt','council-court-delivery']]){await world.travel(map);await world.approach(id);await click('Visit the delivery again');await back();}
 console.log('Council returns remembered');await world.travel('farmlandroad');await world.approach('council-distance-note');await click('Remember the carrier’s note');await back();
 await world.travel('contractroom');await world.approach('council-example-cards');for(const r of COUNCIL_READING){await click('Study '+r.id);for(let i=0;i<2;i++)await click('Hear complete model '+(i+1));await moment().locator(`[data-council-reading="${r.answer}"]`).click();}await back();
 console.log('Council four supported studies complete');await world.approach('council-personal-note');await click('Hear and choose blue');await click('Hear and choose green');await back();assert.deepEqual((await entry()).returns,['council','warehouse','kitchen','court']);assert.equal((await entry()).readings.length,4);assert.equal((await entry()).discovery,true);assert.equal((await entry()).personal,'green');
 await world.travel('councilcourt');await world.approach('sabircouncil',true);await click('Try the Trade Council word trial');
 if(demo){
  console.log('Council trial and independent demo resets');
  await click('Complete this trial for the demo');await click('Back to Trade Council');await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Trade Council',exact:true}).click();
  await world.approach('sabircouncil',true);const check=id=>moment().locator(`[data-council-check="${id}"]`);await check('second').getByRole('button',{name:'Skip practice',exact:true}).click();assert.equal((await entry()).phase,'ready');await click('Report both fulfilled agreements');await back();
  await world.travel('contractroom');await world.approach('council-example-cards');await check('reading').getByRole('button',{name:'Reveal answer',exact:true}).click();await check('reading').getByRole('button',{name:'Continue after reveal',exact:true}).click();await back();await page.reload();await ready();assert.equal((await entry()).phase,'reported');assert.equal((await entry()).readings.length,4);assert.equal(councilAvailable(await entry()),0);
 }
 return {positions};
}
