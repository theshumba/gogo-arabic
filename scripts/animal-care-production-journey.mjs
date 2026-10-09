import assert from 'node:assert/strict';
import {animalCareTurn,animalCareLine,ANIMAL_CARE_READING,ANIMAL_CARE_CASES} from '../src/data/oasis/animalCare.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';

// Public controls only; normal callers supply physical travel, actual teaching and their own save.
export async function runAnimalCareProduction(page,world,{demo=true,out='/tmp'}={}){
 const moment=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>moment().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to Animal care'),entry=async()=>(await world.journey()).animalCare;
 const ready=async()=>{await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});};
 const waitKeeper=async(id,station)=>{const t=station==='source'?id==='water'?{map:'animalfeedstore',x:12,y:10,dir:'left'}:{map:'animalcareroom',x:12,y:10,dir:'left'}:id==='water'?{map:'pastureroute',x:37,y:23,dir:'left'}:{map:'animalstable',x:14,y:18,dir:'up'};
  await page.waitForFunction(({id,t,demo})=>{const prefix=demo?'gogo-demo:':'';const s=JSON.parse(JSON.parse(localStorage.getItem(prefix+'persist:gogo-arabic')||'{}').oasisJourney||'{}'),p=s.animalCare?.keepers?.[id];return p&&p.map===t.map&&p.x===t.x&&p.y===t.y&&p.dir===t.dir;},{id,t,demo},{timeout:120000});
 };
 await world.travel('keepersyard');await world.approach('yahyaheadkeeper',true);await click('Help observe the trough and gate');await back();
 for(const [map,id,inspection]of [['pastureroute','animal-care-trough','sheep-trough'],['pastureroute','animal-care-pasture-sign','pasture-sign'],['animalfeedstore','animal-care-water-store','water-store'],['animalstable','animal-care-stable-gate','stable-gate'],['animalstable','animal-care-cow-inspection','cow-pen'],['animalcareroom','animal-care-repair-bench','repair-bench']]){
  await world.travel(map);await world.approach(id);await moment().locator(`[data-animal-care-inspect="${inspection}"]`).click();await back();
 }
 assert.equal((await entry()).inspected.length,6);
 const turns=[];
 const exchange=async id=>{for(let i=0;i<7;i++){
  const s=await entry(),t=animalCareTurn(s);assert.equal(s.turn,i);await click('Hear Yahya');await click('Show the meaning and reply models');
  if(i===0){for(let n=1;n<=2;n++)await click('Hear reply model '+n);const wrong=t.choices.find(x=>x!==t.answer);await moment().locator(`[data-animal-care-reply="${wrong}"]`).click();assert.equal((await entry()).turn,0);await click('Hear Yahya');}
  if(i===6){await moment().getByLabel('Write the reply you have practised.').fill(animalCareLine(t.answer,NATIVE_WORDS).ar);await click('Use my written reply');}
  else{for(let n=1;n<=2;n++)await click('Hear reply model '+n);await moment().locator(`[data-animal-care-reply="${t.answer}"]`).click();}
  await page.waitForFunction(({turn,id,demo})=>{const prefix=demo?'gogo-demo:':'';const s=JSON.parse(JSON.parse(localStorage.getItem(prefix+'persist:gogo-arabic')||'{}').oasisJourney||'{}').animalCare;return turn===6?s.confirmed.includes(id):s.turn===turn+1;},{turn:i,id,demo});turns.push({id,turn:i,reply:t.answer});
  if(i===1){await page.reload();await ready();await world.approach('yahyaheadkeeper',true);assert.equal((await entry()).turn,2);}
 }};
 for(const job of ANIMAL_CARE_CASES){
  console.log('Animal care response',job.id);await world.travel('keepersyard');await world.approach('yahyaheadkeeper',true);await exchange(job.id);await back();
  await world.travel(job.source);await waitKeeper(job.id,'source');await world.approach(job.id==='water'?'animal-care-water-store':'animal-care-repair-bench');
  const before=(await entry()).collected;const wrong=job.id==='water'?'repair-kit':'water-jar';await moment().locator(`[data-animal-care-collect="${wrong}"]`).click();await moment().getByRole('status').filter({hasText:'Stored stock is unchanged.'}).waitFor();assert.deepEqual((await entry()).collected,before);
  await moment().locator(`[data-animal-care-collect="${job.supply}"]`).click();await moment().getByRole('status').filter({hasText:'The keeper carries the supply'}).waitFor();await back();
  await world.travel(job.site);await page.reload();await ready();assert.equal((await entry()).phase,'working');await waitKeeper(job.id,'site');await world.approach(job.id==='water'?'animal-care-trough':'animal-care-stable-gate');
  await page.screenshot({path:`${out}/gogo-animal-care-${job.id}-cargo-public.png`});await moment().locator(`[data-animal-care-work="${job.id}"]`).click();await moment().locator(`[data-animal-care-verify="${job.observation}"]`).waitFor();await moment().locator(`[data-animal-care-verify="${job.observation}"]`).click();await moment().getByRole('status').filter({hasText:'Look at the changed place again'}).waitFor();assert.equal((await entry()).phase,'checking');
  await moment().locator(`[data-animal-care-verify="${job.result}"]`).click();await moment().getByRole('status').filter({hasText:'The changed condition is checked.'}).waitFor();await back();await world.travel('keepersyard');await world.approach('yahyaheadkeeper',true);await moment().locator(`[data-animal-care-report="${job.id}"]`).click();await back();
 }
 assert.equal((await entry()).reported,true);assert.equal((await entry()).repetitions,2);assert.deepEqual((await entry()).collected,['water','gate']);
 await world.travel('keeperhome');await world.approach('lubnahouseholder',true);
 for(const r of ANIMAL_CARE_READING){await click('Study '+r.id);for(let n=1;n<=2;n++)await click('Hear complete model '+n);await moment().locator(`[data-animal-care-reading="${r.answer}"]`).click();}await back();
 await world.approach('animal-care-personal-card');await click('Hear and choose care');await click('Hear and choose repair');await back();
 await world.travel('pastureroute');await world.approach('animal-care-discovery');await click('Remember the pasture note');await moment().locator('[data-animal-care-return="pasture"]').click();await back();
 await world.approach('animal-care-trough');await moment().locator('[data-animal-care-return="pasture"]').click();await back();await world.travel('animalstable');await world.approach('dawudstablekeeper',true);await moment().locator('[data-animal-care-return="stable"]').click();await back();await world.travel('animalfeedstore');await world.approach('aymanfeedkeeper',true);await moment().locator('[data-animal-care-return="store"]').click();await back();await world.travel('keepersyard');await world.approach('yahyaheadkeeper',true);await moment().locator('[data-animal-care-return="keeper"]').click();assert.equal((await entry()).readings.length,4);assert.equal((await entry()).personal,'repair');assert.equal((await entry()).discovery,true);
 if(demo){
  await click('Try the Animal care word trial');await click('Complete this trial for the demo');await back();assert.equal((await world.opening()).facts.animalCarePassed,true);
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset Animal care',exact:true}).click();assert.equal((await entry()).phase,'idle');assert.equal((await world.opening()).facts.animalCarePassed,undefined);await world.approach('yahyaheadkeeper',true);
  await moment().locator('[data-animal-care-check="water"]').getByRole('button',{name:'Skip practice',exact:true}).click();assert.equal((await entry()).phase,'talking');await moment().locator('[data-animal-care-check="gate-plan"]').getByRole('button',{name:'Reveal answer',exact:true}).click();await moment().locator('[data-animal-care-check="gate-plan"]').getByRole('button',{name:'Continue after reveal',exact:true}).click();assert.equal((await entry()).phase,'dispatch');await moment().locator('[data-animal-care-check="work"]').getByRole('button',{name:'Skip practice',exact:true}).click();await back();
  await world.travel('keeperhome');await world.approach('lubnahouseholder',true);await moment().locator('[data-animal-care-check="reading"]').getByRole('button',{name:'Skip practice',exact:true}).click();await back();await page.reload();await ready();assert.equal((await entry()).reported,true);assert.deepEqual((await entry()).attempts,[]);assert.deepEqual((await entry()).practised,[]);
 }
 return {turns,twoActualRepetitions:true,twoFamiliarWrites:true,twoFiniteResponses:true,physicalConditionChecks:true,keeperArrivalGuards:true};
}
