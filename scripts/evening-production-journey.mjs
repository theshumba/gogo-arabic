import assert from 'node:assert/strict';
import {EVENING_GROUPS,EVENING_READING,eveningTurn,eveningLine,eveningAvailable} from '../src/data/oasis/evening.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
export async function runEveningProduction(page,world,{demo=true}={}){
 const moment=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>moment().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the Evening Market'),entry=async()=>(await world.journey()).evening;
 await world.travel('eveningsquare');await world.approach('safwanhost',true);await click('Help arrange the two meetings');await back();
 for(const room of ['coffeeroom','storyroom','inncourt']){console.log('Evening inspection',room);await world.travel(room);await world.approach('evening-room-board:'+room);await click('Inspect and remember this room');await back();}
 const positions=[];
 for(const [index,g]of EVENING_GROUPS.entries()){
  await world.travel('inncourt');await world.approach(g.members[0],true);
  for(let turn=0;turn<7;turn++){
   console.log('Evening conversation',index,turn);const spec=eveningTurn(await entry());await click('Hear '+g.actor);await moment().getByRole('button',{name:'Show the meaning and reply models',exact:true}).waitFor();
   if(turn===6){assert.equal((await entry()).supported,false);await moment().getByLabel('Write the reply you have practised.').fill(eveningLine(spec.answer,NATIVE_WORDS).ar);await click('Use my written reply');}
   else{for(let i=0;i<2;i++)await click('Hear reply model '+(i+1));await moment().locator('[data-evening-reply]').first().waitFor();const shown=await moment().locator('[data-evening-reply]').evaluateAll(items=>items.map(item=>item.dataset.eveningReply));assert.deepEqual(shown,spec.choices);positions.push(shown.indexOf(spec.answer));if(index===0&&turn===0){if(world.microphone)await world.microphone();await moment().locator('[data-evening-reply="nWideWant"]').click();assert.equal((await entry()).turn,0);}await moment().locator(`[data-evening-reply="${spec.answer}"]`).click();}
   await page.waitForFunction(({index,turn})=>{const root=JSON.parse(localStorage.getItem(location.search.includes('demo')?'gogo-demo:persist:gogo-arabic':'persist:gogo-arabic')||'{}'),s=JSON.parse(root.oasisJourney||'{}').evening;return turn===6?s?.confirmed.length===index+1:s?.turn===turn+1;},{index,turn});
  }
  await back();
  for(const room of index===0?['coffeeroom','inncourt']:['storyroom']){await world.travel(room);await world.approach('evening-room-board:'+room);await click('Reserve this room for the group');assert.equal((await entry()).phase,'choosing');await back();}
  await world.travel(g.room);await world.approach('evening-room-board:'+g.room);await click('Reserve this room for the group');assert.equal((await entry()).phase,'inviting');assert.equal((await entry()).reserved.length,index+1);assert.equal((await entry()).invited.length,index);await back();
  if(index===0){await page.reload();await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});assert.equal((await entry()).phase,'inviting');assert.equal(eveningAvailable(await entry(),'storyroom'),2);if(world.restoreReservation)await world.restoreReservation();}
  await world.travel('inncourt');await world.approach(g.members[0],true);await click('Invite this group to the agreed room');console.log('Evening invited',g.id);await back();assert.equal((await entry()).invited.length,index+1);
 }
 assert.equal((await entry()).repetitions,2);assert.equal(eveningAvailable(await entry(),'storyroom'),2);assert.equal(eveningAvailable(await entry(),'inncourt'),0);
 await world.travel('eveningsquare');await world.approach('safwanhost',true);await click('Record both completed meetings');await click('Visit the meeting desk again');await back();
 await world.travel('coffeeroom');await world.approach('maysunhost',true);await click('Visit the coffee room again');await back();
 for(const g of EVENING_GROUPS){await world.travel(g.room);await world.approach(g.members[0],true);await click('Visit this group again');await back();}
 await world.travel('lanternlane');await world.approach('evening-note');await click('Remember the meeting margin');await back();await world.approach('evening-alternative-cards');
 for(const r of EVENING_READING){await click('Study '+r.id);for(let i=0;i<2;i++)await click('Hear card model '+(i+1));await moment().locator(`[data-evening-reading="${r.answer}"]`).click();}await back();
 await world.travel('guestroom');await world.approach('evening-personal-note');await click('Hear and choose blue');await click('Hear and choose green');await back();
 assert.deepEqual((await entry()).returns,['court','coffee','quiet','larger']);assert.equal((await entry()).readings.length,4);assert.equal((await entry()).discovery,true);assert.equal((await entry()).personal,'green');
 await world.travel('eveningsquare');await world.approach('safwanhost',true);await click('Try the Evening Market word trial');
 if(demo){await click('Complete this trial for the demo');await click('Back to the Evening Market');await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset the Evening Market',exact:true}).click();await world.approach('safwanhost',true);const check=id=>moment().locator(`[data-evening-check="${id}"]`);await check('larger').getByRole('button',{name:'Skip practice',exact:true}).click();assert.equal((await entry()).phase,'ready');await click('Record both completed meetings');await back();await world.travel('lanternlane');await world.approach('evening-alternative-cards');await check('reading').getByRole('button',{name:'Reveal answer',exact:true}).click();await check('reading').getByRole('button',{name:'Continue after reveal',exact:true}).click();await back();await page.reload();await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();assert.equal((await entry()).phase,'reported');assert.equal((await entry()).readings.length,4);}
 return {positions};
}
