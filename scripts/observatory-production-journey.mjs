import assert from 'node:assert/strict';
import {freshObservatory,observatoryTurn,observatoryLine,OBSERVATIONS} from '../src/data/oasis/observatory.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
export async function runObservatoryProduction(page,world){
 const moment=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>moment().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the Observatory');
 const confirmationPositions=[];
 await world.travel('observatorycourt');await world.approach('haniobserver',true);await click('Help check the observation records');await back();
 await world.travel('instrumentworkshop');await world.approach('observation-comparison-frame');await click('Uncover the comparison frame');await click('Line up the centre marks');await back();
 for(const[index,o]of OBSERVATIONS.entries()){
  await world.travel('observationroof');await world.approach(`observatory-view:${o.id}`);await click('Inspect and remember this drawing');await back();await world.approach('munirreader',true);
  for(let turn=0;turn<4;turn++){
   console.log('Production Observatory',o.id,turn);
   const spec=observatoryTurn((await world.journey()).observatory);await click('Hear Munir');await moment().getByRole('button',{name:'Show the meaning and reply models',exact:true}).waitFor();
   if(turn===3){await moment().getByLabel('Write the reply you have practised.').fill(observatoryLine(spec.answer,NATIVE_WORDS).ar);await click('Use my written reply');}
   else{for(let i=0;i<2;i++)await click(`Hear reply model ${i+1}`);if(turn===1){await moment().locator('[data-observatory-reply]').first().waitFor();const shown=await moment().locator('[data-observatory-reply]').evaluateAll(items=>items.map(item=>item.dataset.observatoryReply));assert.deepEqual(shown,spec.choices);confirmationPositions.push(shown.indexOf(spec.answer));}await moment().locator(`[data-observatory-reply="${spec.answer}"]`).click();}
   await page.waitForFunction(({turn,index})=>{const s=JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).observatory;return turn===3?s.confirmed.length===index+1:s.turn===turn+1;},{turn,index});
  }
  await back();
 }
 assert.deepEqual((await world.journey()).observatory.attempts,[]);assert.deepEqual((await world.journey()).observatory.practised,[]);assert.equal((await world.journey()).observatory.repetitions,3);
 await world.travel('observationrecords');await world.approach('sawsanscribe',true);for(const o of OBSERVATIONS){await click(`Hear the ${o.id} claim`);await moment().locator(`[data-observatory-record="${o.id}:${o.observed}"]`).click();}await back();
 await world.travel('observatorycourt');await world.approach('haniobserver',true);await click('Publish the checked observations');await back();await page.screenshot({path:'/tmp/gogo-observatory-production-published.png'});
 for(const[map,id,text]of [['observationroof','munirreader','Discuss the recorded views with Munir again'],['observationrecords','sawsanscribe','Read the checked records with Sawsan again']]){await world.travel(map);await world.approach(id,true);await click(text);await back();}
 await world.travel('roofstairs');await world.approach('stairs-diagram');await click('Remember the margin note');await back();await world.approach('hamza-study-page');await click('Reveal answer');await click('Continue after reveal');await back();
 await world.travel('readerlodging');await world.approach('observer-personal-drawing');await click('Hear and choose sky');await back();
 await world.travel('observatorycourt');await world.approach('haniobserver',true);await click('Try the Observatory word trial');await click('Complete this trial for the demo');await back();
 await page.reload();await page.getByRole('button',{name:'Explore the opening',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});
 assert.equal((await world.journey()).observatory.phase,'reported');assert.equal((await world.journey()).observatory.personal,'sky');assert.deepEqual((await world.journey()).observatory.returns,['roof','records']);assert.equal((await world.journey()).observatory.discovery,true);assert.equal((await world.opening()).facts.observatoryPassed,true);
 await world.travel('scriptcourt');await world.approach('tasnimteacher',true);await click('Try the Script School word trial');await click('Complete this trial for the demo');await click('Back to Script School');
 const reset=async()=>{await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset this Observatory',exact:true}).click();};
 await reset();assert.deepEqual((await world.journey()).observatory,freshObservatory());assert.deepEqual((await world.journey()).campaign.pages,['oasis_village']);assert.equal((await world.opening()).facts.observatoryPassed,undefined);assert.equal((await world.opening()).facts.scriptPassed,true);
 for(const[map,id,phase]of [['instrumentworkshop','ridamaker','looking'],['observationroof','munirreader','checking'],['observationrecords','sawsanscribe','ready']]){await world.travel(map);await world.approach(id,true);await click('Skip practice');await back();assert.equal((await world.journey()).observatory.phase,phase);await reset();}
 assert.equal(await page.evaluate(()=>localStorage.getItem('persist:gogo-arabic')),null);assert.deepEqual(confirmationPositions,[1,0,1]);
 return {confirmationPositions};
}
