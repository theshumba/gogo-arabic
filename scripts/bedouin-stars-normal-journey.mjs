import assert from 'node:assert/strict';
import {bedouinStarsConversation,bedouinStarsTurn,bedouinStarsLine,bedouinStarsReadings,STARS_RETURNS} from '../src/data/oasis/bedouinStars.js';
import {getOpeningMap} from '../src/data/opening/placements.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
export async function runBedouinStarsNormal(page,world,{profile,out}={}){
 const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the ridge story'),entry=async()=>(await world.state()).oasisJourney.campStars;
 const wait=phase=>page.waitForFunction(phase=>window.__GOGO_STORE__.getState().oasisJourney.campStars.work.phase===phase,phase,{timeout:240000}),turns=[],restores=[],shots=[];
 async function conversation(){
  const c=bedouinStarsConversation(await entry());assert(c);const name={nafisasurveyor:'Nafisa',mahdiguide:'Mahdi',lamisobserver:'Lamis',sihamchartkeeper:'Siham',nawfaltraveller:'Nawfal'}[c.person];console.log(profile+': Stars '+c.id);
  for(let n=0;n<c.turns.length;n++){
   const before=await entry(),t=bedouinStarsTurn(before),written=t.familiarWrite&&profile!=='beginner';
   await click('Hear '+name);
   if(written){assert.equal((await entry()).supported,false);await dialog().getByLabel('Write the reply you have practised.').fill(bedouinStarsLine(t.answer,NATIVE_WORDS).ar);await click('Use my written reply');}
   else{await click('Show the meaning and reply models');for(const i of [1,2])await click('Hear reply model '+i);if(n===0&&['comparison','correction'].includes(c.id)){await dialog().locator('[data-stars-reply="'+t.choices.find(id=>id!==t.answer)+'"]').click();assert.equal((await entry()).turn,0);}await dialog().locator('[data-stars-reply="'+t.answer+'"]').click();}
   await page.waitForFunction(({turn,last,phase})=>{const s=window.__GOGO_STORE__.getState().oasisJourney.campStars;return s.turn===turn&&(!last||s.phase!==phase);},{turn:n===c.turns.length-1?0:n+1,last:n===c.turns.length-1,phase:before.phase});turns.push({role:c.id,turn:n,answer:t.answer,repeat:t.repeat||null,mode:written?'written':'selected'});
   if(n===1&&n<c.turns.length-1){await back();await world.reload(c.map);await world.approach(c.person,true);assert.equal((await entry()).turn,2);restores.push({role:c.id,turn:2,reload:true});if(c.id==='correction'){const partial=await world.state();await world.restore(partial,'actual-partial-Stars-correction.json');assert.deepEqual(await entry(),partial.oasisJourney.campStars);await world.approach(c.person,true);restores.push({role:c.id,turn:2,publicBackup:true});}}
  }
  await back();
 }
 await conversation();await world.approach('nafisasurveyor',true);await dialog().locator('[data-stars-guide]').click();await back();
 // The same actual controller runs offscreen. A normal open panel pauses it.
 await world.travel('charttent');await world.approach('sihamchartkeeper',true);const held=structuredClone((await entry()).work);await page.waitForTimeout(1400);assert.deepEqual((await entry()).work,held);await back();
 const partial=await world.state();await world.restore(partial,'actual-partial-Stars-guide-walk.json');restores.push({phase:partial.oasisJourney.campStars.work.phase,publicBackup:true});await wait('await-plan');
 await world.travel('watchground');await world.approach('mahdiguide',true);await dialog().locator('[data-stars-meet]').click();await conversation();
 for(let i=0;i<3;i++){
  await world.travel('guidetent');await wait('await-observation');await world.travel('ridgeroute');await world.approach('mahdiguide',true);await dialog().locator('[data-stars-meet]').click();await conversation();
  const path=out+'/actual-stop-'+i+'.png';await page.screenshot({path});shots.push(path);
 }
 for(const[map,person]of [['observationshelter','lamisobserver'],['charttent','sihamchartkeeper'],['travellerstop','nawfaltraveller']]){await world.travel(map);await world.approach(person,true);await dialog().locator('[data-stars-meet]').click();await conversation();}
 await world.travel('guidetent');await wait('await-report');await world.travel('watchground');await world.approach('nafisasurveyor',true);await dialog().locator('[data-stars-meet]').click();await conversation();
 for(const r of bedouinStarsReadings(await entry())){await world.travel(r.map);await world.approach(r.object);for(const i of [1,2])await click('Hear complete model '+i);await dialog().locator('[data-stars-reading="'+r.answer+'"]').click();await back();}
 for(const[id,person]of Object.entries(STARS_RETURNS)){
  const journey=(await world.state()).oasisJourney,map=['watchground','ridgeroute','observationshelter','charttent','travellerstop','guidetent'].find(map=>getOpeningMap(map,{},null,undefined,journey).people.some(p=>p.id===person));assert(map);await world.travel(map);await world.approach(person,true);await dialog().locator('[data-stars-return="'+id+'"]').click();
  if(id==='observer'){for(const view of ['horizon','peak'])await dialog().locator('[data-stars-personal="'+view+'"]').click();}await back();
 }
 await world.travel('travellerstop');await world.approach('stars-traveller-discovery-card');await dialog().locator('[data-stars-discover]').click();await back();
 await world.travel('watchground');await world.approach('stars-watch-rest');await click('Rest on the supported bench');await back();
 const s=await entry();assert.equal(turns.length,31);assert.equal(s.attempts.filter(a=>!a.correct).length,2);assert.equal(s.attempts.filter(a=>a.mode==='written').length,profile==='beginner'?0:5);assert.equal(s.repetitions,3);assert.equal(s.readings.length,4);assert.equal(s.returns.length,6);assert.equal(s.personal,'peak');assert(s.discovery&&s.rested&&s.reported);return{turns,restores,shots,panelHoldsGuide:true,actualReservedGuideWalking:true};
}
