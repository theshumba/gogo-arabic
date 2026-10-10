import assert from 'node:assert/strict';
import {mountainWeatherConversation,mountainWeatherTurn,mountainWeatherReadings,WEATHER_RETURNS,weatherTalkOrder,MOUNTAIN_WEATHER_LINES} from '../src/data/oasis/mountainWeather.js';
import {mountainWeatherCanWrite} from '../src/data/oasis/mountainWeatherCommands.js';
import {MOUNTAIN_WEATHER_IDS,MOUNTAIN_WEATHER_CAST} from '../src/data/oasis/mountainWeatherPlaces.js';
import {weatherLedger,weatherWorkComplete} from '../src/data/oasis/mountainWeatherWork.js';
import {getOpeningMap} from '../src/data/opening/placements.js';
// Actual pointer travel and work, with the caller's explicit controlled model-end/clock fixtures.
export async function runMountainWeatherNormal(page,world,{profile,out}={}){
 const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the Weather story'),entry=async()=>(await world.state()).oasisJourney.mountainWeather;
 const names=Object.fromEntries(MOUNTAIN_WEATHER_CAST.map(([id,name])=>[id,name])),turns=[],restores=[],shots=[],replyPositions=[];
 async function conversation(){
  const c=mountainWeatherConversation(await entry());assert(c);console.log(profile+': Weather '+c.id);await world.learnNeeded();
  for(let n=0;n<c.turns.length;n++){
   const before=await entry(),t=mountainWeatherTurn(before);
   if(c.id==='welcome'&&n===0){await page.evaluate(id=>sessionStorage.setItem('weather-audio-fail',id),t.prompt);await click('Hear '+names[c.person]);await dialog().getByRole('status').filter({hasText:/could not play/}).waitFor();assert.equal((await entry()).heard,false);await page.evaluate(()=>sessionStorage.removeItem('weather-audio-fail'));}
   await click('Hear '+names[c.person]);let written=mountainWeatherCanWrite((await world.state()).opening,await entry());
   if(!written){
    await click('Show the meaning and reply models');for(const i of [1,2])await click('Hear reply model '+i);await dialog().locator('[data-weather-reply]').first().waitFor();
    const displayed=await dialog().locator('[data-weather-reply]').evaluateAll(items=>items.map(el=>el.dataset.weatherReply));assert.deepEqual([...displayed].sort(),[...t.choices].sort());replyPositions.push({id:c.id,turn:n,answerIndex:displayed.indexOf(t.answer),displayed});
    if(n===0&&['visitor','comparison','uncertainty'].includes(c.id)){await dialog().locator('[data-weather-reply="'+t.choices.find(id=>id!==t.answer)+'"]').click();assert.equal((await entry()).turn,0);}
    written=mountainWeatherCanWrite((await world.state()).opening,await entry());
   }
   if(written){await dialog().getByLabel('Write the reply you have practised.').fill(MOUNTAIN_WEATHER_LINES[t.answer].ar);await click('Use my written reply');}
   else{assert.equal(profile==='beginner'&&t.familiarWrite?await dialog().getByLabel('Write the reply you have practised.').count():0,0);await dialog().locator('[data-weather-reply="'+t.answer+'"]').click();}
   await page.waitForFunction(({phase,n,last})=>{const s=window.__GOGO_STORE__.getState().oasisJourney.mountainWeather;return last?s.phase!==phase:s.turn===n+1;},{phase:before.phase,n,last:n===c.turns.length-1});
   turns.push({role:c.id,turn:n,answer:t.answer,repeat:t.repeat||null,mode:written?'written':'selected'});
   if(n===0&&n<c.turns.length-1){await back();await world.reload(c.map);await world.approach(c.person,true);assert.equal((await entry()).turn,1);restores.push({role:c.id,turn:1,reload:true});if(c.id==='correction'){const partial=await world.state();await world.restore(partial,'actual-partial-Weather-corrected-record.json');assert.deepEqual(await entry(),partial.oasisJourney.mountainWeather);await world.approach(c.person,true);restores.push({role:c.id,turn:1,publicBackup:true});}}
  }
  if(c.id.endsWith('-start')&&(await entry()).phase==='working'){
   const held=structuredClone((await entry()).work);await page.waitForTimeout(1200);assert.deepEqual((await entry()).work,held);restores.push({phase:'working',panelHoldsThreeWorkers:true});
  }
  await back();
 }
 const order=(await entry()).order;
 for(const id of weatherTalkOrder(order)){
  let s=await entry();
  if(s.phase==='working'){
   // Actual native walking and finite work, without a task-clock fixture or demo bypass.
   await world.travel('weatherridge');await world.walkToCell(80,40);
   for(let n=0;n<1200;n++){
    s=await entry();const ledger=weatherLedger(s.work);
    assert.equal(ledger.waterUnits,1);assert(['table','carried'].includes(ledger.westVessel));assert(['table','carried'].includes(ledger.eastVessel));assert(ledger.delivered<=2);
    if(s.phase!=='working')break;await page.waitForTimeout(200);
   }
   assert.equal(s.phase,'find-comparison','All three finite observation routines finish without bypass');assert(weatherWorkComplete(s.work));
  }
  let c=mountainWeatherConversation(s);
  if(!c){const next=mountainWeatherConversation({...s,phase:id+'-talk'});assert(next,s.phase);await world.travel(next.map);await world.approach(next.person,true);await dialog().locator('[data-weather-meet="'+next.person+'"]').click();c=mountainWeatherConversation(await entry());}
  else if(!await dialog().isVisible()){await world.travel(c.map);await world.approach(c.person,true);}
  assert.equal(c.id,id);await conversation();
  if(id==='comparison'){
   await page.screenshot({path:out+'/actual-delivered-observation-comparison.png'});shots.push(out+'/actual-delivered-observation-comparison.png');
   const compared=await entry();assert.equal(weatherLedger(compared.work).delivered,2);assert(weatherWorkComplete(compared.work));await world.reload('weatherrecords');assert.deepEqual(await entry(),compared);restores.push({phase:'comparison',reload:true});
  }
 }
 for(const r of mountainWeatherReadings(await entry())){await world.travel(r.map);await world.approach(r.object);await world.learnNeeded();for(const i of [1,2])await click('Hear complete model '+i);await dialog().locator('[data-weather-reading="'+r.answer+'"]').click();await back();}
 for(const[id,person]of Object.entries(WEATHER_RETURNS)){
  const journey=(await world.state()).oasisJourney,map=Object.keys(MOUNTAIN_WEATHER_IDS).find(map=>getOpeningMap(map,{},null,undefined,journey).people.some(p=>p.id===person));assert(map);await world.travel(map);await world.approach(person,true);await dialog().locator('[data-weather-return="'+id+'"]').click();
  if(id==='visitor'){await world.learnNeeded();for(const choice of ['record-memory','shelter-memory'])await dialog().locator('[data-weather-personal="'+choice+'"]').click();}await back();
 }
 await world.travel('weatherrecords');await world.approach('weather-record-old-card');await world.learnNeeded();await dialog().locator('[data-weather-discover]').click();await back();
 await world.travel('weatherridge');await world.approach('weather-ridge-rest');await click('Rest on the supported bench');await back();
 await world.drainWorkSamples();const observed=world.workSamples();
 const sampled=observed.map(value=>({phase:value.phase,workPhase:value.work.phase,ledger:weatherLedger(value.work),actors:value.work.actors}));
 const sawWestVessel=sampled.some(v=>v.ledger.westVessel==='carried'),sawEastVessel=sampled.some(v=>v.ledger.eastVessel==='carried'),sawCarriedNote=sampled.some(v=>v.ledger.westNote==='carried'||v.ledger.eastNote==='carried');
 const s=await entry();assert.equal(turns.length,35);assert.equal(s.attempts.filter(a=>!a.correct).length,3);assert.equal(s.attempts.filter(a=>a.mode==='written').length,profile==='beginner'?0:2);assert.equal(s.repetitions,3);assert.equal(s.readings.length,4);assert.equal(s.returns.length,6);assert.equal(s.personal,'shelter-memory');assert(s.discovery&&s.rested&&s.reported&&s.work.reported&&s.oldAccountRetained&&s.uncertaintyExplained&&s.meetingConfirmed);assert.equal(s.routeChosen,'covered');assert.deepEqual([...new Set(replyPositions.map(p=>p.answerIndex))].sort(),[0,1]);assert(sawWestVessel&&sawEastVessel&&sawCarriedNote);assert.equal(weatherLedger(s.work).delivered,2);assert.equal(weatherLedger(s.work).westVessel,'table');assert.equal(weatherLedger(s.work).eastVessel,'table');
 return {turns,restores,shots,replyPositions,workSamples:sampled,sawWestVessel,sawEastVessel,sawCarriedNote,readOnlyWorkSubscription:true,failedPromptDoesNotAdvance:true,panelHoldsThreeWorkers:true,actualFiniteObservationAndMessengerWork:true,twoNotesAndReturnedVessels:true,olderExpectationAndCorrectionRetained:true,correctReplyPositionVaries:true};
}
