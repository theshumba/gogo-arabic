import assert from 'node:assert/strict';
import {farmWorkshopsTurn,farmWorkshopsLine,FARM_WORKSHOPS_READING,FARM_WORKSHOPS_CASES,farmWorkshopsStock} from '../src/data/oasis/farmWorkshops.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
import {FARM_WORKSHOPS_MAKER_STATIONS} from '../src/data/oasis/farmWorkshopsPlaces.js';

// Shared public-control journey. Normal callers supply physical travel, actual lessons and their own save.
export async function runFarmWorkshopsProduction(page,world,{demo=true,out='/tmp'}={}){
 const moment=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>moment().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to Farm Workshops'),entry=async()=>(await world.journey()).farmWorkshops;
 const ready=async()=>{await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});};
 const wait=async(condition,value)=>page.waitForFunction(({condition,value,demo})=>{const prefix=demo?'gogo-demo:':'';const s=JSON.parse(JSON.parse(localStorage.getItem(prefix+'persist:gogo-arabic')||'{}').oasisJourney||'{}').farmWorkshops;return condition==='turn'?s.turn===value:condition==='confirmed'?s.confirmed.includes(value):s[condition]===value;},{condition,value,demo});
 const waitMaker=async id=>page.waitForFunction(({id,t,demo})=>{const prefix=demo?'gogo-demo:':'';const p=JSON.parse(JSON.parse(localStorage.getItem(prefix+'persist:gogo-arabic')||'{}').oasisJourney||'{}').farmWorkshops?.makers?.[id];return p&&p.map===t.map&&p.x===t.x&&p.y===t.y&&p.dir===t.dir;},{id,t:FARM_WORKSHOPS_MAKER_STATIONS[id].site,demo});
 await world.travel('workshopcourt');await world.approach('sadiqcoordinator',true);await click('Help coordinate the two orders');await back();
 for(const [map,id,inspection]of [['workshopseedstore','farm-workshops-wheat-stock','wheat-stock'],['farmjoinery','farm-workshops-plank-rack','plank-rack'],['farmmill','farm-workshops-mill-station','mill-table'],['farmjoinery','farm-workshops-joinery-station','joinery-bench'],['workshopcourt','farm-workshops-flour-receiving-table','flour-receiving-table'],['workshopseedstore','farm-workshops-tray-receiving-table','tray-receiving-table']]){
  await world.travel(map);await world.approach(id);await moment().locator(`[data-farm-workshops-inspect="${inspection}"]`).click();await back();
 }
 assert.equal((await entry()).inspected.length,6);const turns=[],production=[];
 for(const job of FARM_WORKSHOPS_CASES){
  console.log('Workshop order',job.id);await world.travel('workshopcourt');await world.approach('sadiqcoordinator',true);
  for(let i=0;i<7;i++){
   const s=await entry(),t=farmWorkshopsTurn(s);assert.equal(s.turn,i);await click('Hear Sadiq');await click('Show the meaning and reply models');
   if(i===0){for(let n=1;n<=2;n++)await click('Hear reply model '+n);await moment().locator(`[data-farm-workshops-reply="${t.choices.find(x=>x!==t.answer)}"]`).click();assert.equal((await entry()).turn,0);await click('Hear Sadiq');}
   if(i===6){await moment().getByLabel('Write the reply you have practised.').fill(farmWorkshopsLine(t.answer,NATIVE_WORDS).ar);await click('Use my written reply');}
   else{for(let n=1;n<=2;n++)await click('Hear reply model '+n);await moment().locator(`[data-farm-workshops-reply="${t.answer}"]`).click();}
   await wait(i===6?'confirmed':'turn',i===6?job.id:i+1);turns.push({id:job.id,turn:i,reply:t.answer});
   if(i===1){await page.reload();await ready();await world.approach('sadiqcoordinator',true);assert.equal((await entry()).turn,2);}
  }
  await back();await world.travel(job.source);await world.approach(job.id==='mill'?'farm-workshops-wheat-stock':'farm-workshops-plank-rack');
  const wrong=job.id==='mill'?'plank':'wheat-parcel',before=structuredClone(await entry());await moment().locator(`[data-farm-workshops-input="${wrong}"]`).click();await moment().getByRole('status').filter({hasText:'Stock is unchanged.'}).waitFor();assert.deepEqual((await entry()).reserved,before.reserved);
  await moment().locator(`[data-farm-workshops-input="${job.input}"]`).click();await wait('phase','input-ready');assert.equal(farmWorkshopsStock(await entry(),job.id).atSource,job.initial);
  await back();await page.reload();await ready();await world.approach(job.id==='mill'?'farm-workshops-wheat-stock':'farm-workshops-plank-rack');assert.equal((await entry()).phase,'input-ready');
  await moment().locator(`[data-farm-workshops-input="${job.input}"]`).click();await wait('phase','input-carrying');await back();await page.reload();await ready();assert.equal((await entry()).phase,'input-carrying');
  await world.travel(job.site);await waitMaker(job.id);await world.approach(`farm-workshops-${job.id}-station`);await page.screenshot({path:`${out}/gogo-workshops-${job.id}-input-public.png`});
  await moment().locator(`[data-farm-workshops-place="${job.id}"]`).click();await wait('phase','producing');const placed=await entry();assert.equal(placed.progress[job.id],0);await back();
  // Actual world clock, no payload time or production dispatch. Reload after the first shared-clock beat.
  await page.waitForFunction(({id,demo})=>{const prefix=demo?'gogo-demo:':'';return JSON.parse(JSON.parse(localStorage.getItem(prefix+'persist:gogo-arabic')||'{}').oasisJourney||'{}').farmWorkshops.progress[id]>=1;},{id:job.id,demo});
  const partial=await entry();await page.reload();await ready();await wait('phase','output-ready');const produced=await entry();assert.equal(produced.progress[job.id],3);assert.equal(farmWorkshopsStock(produced,job.id).consumed,job.quantity);production.push({id:job.id,placedMinute:placed.productionMinute[job.id],partialProgress:partial.progress[job.id],finishedMinute:produced.productionMinute[job.id]});
  await world.approach(`farm-workshops-${job.id}-station`);await page.screenshot({path:`${out}/gogo-workshops-${job.id}-output-public.png`});await moment().locator(`[data-farm-workshops-output="${job.output}"]`).click();await wait('phase','output-carrying');await back();await page.reload();await ready();assert.equal((await entry()).phase,'output-carrying');
  const other=job.id==='mill'?{map:'workshopseedstore',id:'farm-workshops-tray-receiving-table',case:'joinery'}:{map:'workshopcourt',id:'farm-workshops-flour-receiving-table',case:'mill'};
  await world.travel(other.map);await world.approach(other.id);await moment().locator(`[data-farm-workshops-deliver="${other.case}"]`).click();await moment().getByRole('status').filter({hasText:'Keep carrying it there.'}).waitFor();assert.equal((await entry()).phase,'output-carrying');await back();
  await world.travel(job.destination);await world.approach(job.id==='mill'?'farm-workshops-flour-receiving-table':'farm-workshops-tray-receiving-table');await moment().locator(`[data-farm-workshops-deliver="${job.id}"]`).click();await wait('phase','returning');await back();
  await world.travel('workshopcourt');await world.approach('sadiqcoordinator',true);await moment().locator(`[data-farm-workshops-report="${job.id}"]`).click();await back();
 }
 assert.equal((await entry()).reported,true);assert.equal((await entry()).repetitions,2);assert.deepEqual((await entry()).delivered,['mill','joinery']);
 await world.travel('apprenticehome');await world.approach('nuhapprentice',true);
 for(const r of FARM_WORKSHOPS_READING){await click('Study '+r.id);for(let n=1;n<=2;n++)await click('Hear complete model '+n);await moment().locator(`[data-farm-workshops-reading="${r.answer}"]`).click();}await back();
 await world.approach('farm-workshops-personal-card');await click('Hear and choose milling');await click('Hear and choose carpenter’s work');await back();
 await world.travel('millroute');await world.approach('farm-workshops-discovery');await click('Remember the sequence note');await back();
 for(const [map,id,who]of [['farmmill','marwanmiller','miller'],['farmjoinery','imranjoiner','joiner'],['workshopseedstore','samiraseedkeeper','store'],['workshopcourt','sadiqcoordinator','court']]){await world.travel(map);await world.approach(id,true);await moment().locator(`[data-farm-workshops-return="${who}"]`).click();if(who!=='court')await back();}
 assert.equal((await entry()).readings.length,4);assert.equal((await entry()).returns.length,4);assert.equal((await entry()).personal,'joinery');assert.equal((await entry()).discovery,true);
 if(demo){
  await click('Try the Farm Workshops word trial');await click('Complete this trial for the demo');await back();assert.equal((await world.opening()).facts.farmWorkshopsPassed,true);
  const before=await world.journey(),openingBefore=await world.opening();await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Farm Workshops',exact:true}).click();assert.equal((await entry()).phase,'idle');assert.equal((await world.opening()).facts.farmWorkshopsPassed,undefined);
  for(const [key,value]of Object.entries(before))if(key!=='farmWorkshops')assert.deepEqual((await world.journey())[key],value);assert.equal((await world.opening()).facts.animalCarePassed,openingBefore.facts.animalCarePassed);
  await world.approach('sadiqcoordinator',true);await moment().locator('[data-farm-workshops-check="mill"]').getByRole('button',{name:'Skip practice',exact:true}).click();assert.equal((await entry()).phase,'talking');
  await moment().locator('[data-farm-workshops-check="joinery-plan"]').getByRole('button',{name:'Reveal answer',exact:true}).click();await moment().locator('[data-farm-workshops-check="joinery-plan"]').getByRole('button',{name:'Continue after reveal',exact:true}).click();assert.equal((await entry()).phase,'reserving');
  await moment().locator('[data-farm-workshops-check="work"]').getByRole('button',{name:'Skip practice',exact:true}).click();await back();await world.travel('apprenticehome');await world.approach('nuhapprentice',true);await moment().locator('[data-farm-workshops-check="reading"]').getByRole('button',{name:'Skip practice',exact:true}).click();await back();await page.reload();await ready();assert.equal((await entry()).reported,true);assert.deepEqual((await entry()).attempts,[]);assert.deepEqual((await entry()).practised,[]);
 }
 return {turns,production,twoActualRepetitions:true,twoFamiliarWrites:true,twoFiniteInputsAndProducedOutputs:true,actualClockProductionAndPartialReload:true,wrongMaterialAndRecipientRecovery:true,sourceReservationAndCargoReload:true,fourSupportedReadingsReturnsDiscoveryAndChangeableCard:true};
}
