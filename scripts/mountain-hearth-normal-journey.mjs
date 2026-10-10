import assert from 'node:assert/strict';
import {mountainHearthConversation,mountainHearthTurn,mountainHearthReadings,HEARTH_RETURNS,hearthTalkOrder,MOUNTAIN_HEARTH_LINES} from '../src/data/oasis/mountainHearth.js';
import {mountainHearthCanWrite} from '../src/data/oasis/mountainHearthCommands.js';
import {MOUNTAIN_HEARTH_IDS,MOUNTAIN_HEARTH_CAST} from '../src/data/oasis/mountainHearthPlaces.js';
import {hearthLedger} from '../src/data/oasis/mountainHearthWork.js';
import {getOpeningMap} from '../src/data/opening/placements.js';
// Actual pointer travel and work, with the caller's explicit controlled model-end/clock fixtures.
export async function runMountainHearthNormal(page,world,{profile,out}={}){
 const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the Hearth story'),entry=async()=>(await world.state()).oasisJourney.mountainHearth;
 const names=Object.fromEntries(MOUNTAIN_HEARTH_CAST.map(([id,name])=>[id,name])),turns=[],restores=[],shots=[],replyPositions=[],workSamples=[];
 async function conversation(){
  const c=mountainHearthConversation(await entry());assert(c);console.log(profile+': Hearth '+c.id);await world.learnNeeded();
  for(let n=0;n<c.turns.length;n++){
   const before=await entry(),t=mountainHearthTurn(before);
   if(c.id==='welcome'&&n===0){await page.evaluate(id=>sessionStorage.setItem('hearth-audio-fail',id),t.prompt);await click('Hear '+names[c.person]);await dialog().getByRole('status').filter({hasText:/could not play/}).waitFor();assert.equal((await entry()).heard,false);await page.evaluate(()=>sessionStorage.removeItem('hearth-audio-fail'));}
   await click('Hear '+names[c.person]);let written=mountainHearthCanWrite((await world.state()).opening,await entry());
   if(!written){
    await click('Show the meaning and reply models');for(const i of [1,2])await click('Hear reply model '+i);await dialog().locator('[data-hearth-reply]').first().waitFor();
    const displayed=await dialog().locator('[data-hearth-reply]').evaluateAll(items=>items.map(el=>el.dataset.hearthReply));assert.deepEqual([...displayed].sort(),[...t.choices].sort());replyPositions.push({id:c.id,turn:n,answerIndex:displayed.indexOf(t.answer),displayed});
    if(n===0&&['family','household','revision'].includes(c.id)){await dialog().locator('[data-hearth-reply="'+t.choices.find(id=>id!==t.answer)+'"]').click();assert.equal((await entry()).turn,0);}
    written=mountainHearthCanWrite((await world.state()).opening,await entry());
   }
   if(written){await dialog().getByLabel('Write the reply you have practised.').fill(MOUNTAIN_HEARTH_LINES[t.answer].ar);await click('Use my written reply');}
   else{assert.equal(profile==='beginner'&&t.familiarWrite?await dialog().getByLabel('Write the reply you have practised.').count():0,0);await dialog().locator('[data-hearth-reply="'+t.answer+'"]').click();}
   await page.waitForFunction(({phase,n,last})=>{const s=window.__GOGO_STORE__.getState().oasisJourney.mountainHearth;return last?s.phase!==phase:s.turn===n+1;},{phase:before.phase,n,last:n===c.turns.length-1});
   turns.push({role:c.id,turn:n,answer:t.answer,repeat:t.repeat||null,mode:written?'written':'selected'});
   if(n===0&&n<c.turns.length-1){await back();await world.reload(c.map);await world.approach(c.person,true);assert.equal((await entry()).turn,1);restores.push({role:c.id,turn:1,reload:true});if(c.id==='revision'){const partial=await world.state();await world.restore(partial,'actual-partial-Hearth-revised-request.json');assert.deepEqual(await entry(),partial.oasisJourney.mountainHearth);await world.approach(c.person,true);restores.push({role:c.id,turn:1,publicBackup:true});}}
  }
  if(c.id.endsWith('-start')&&(await entry()).phase==='working'){
   const held=structuredClone((await entry()).work);await page.waitForTimeout(1200);assert.deepEqual((await entry()).work,held);restores.push({phase:'working',panelHoldsBothWorkers:true});
  }
  await back();
 }
 let sawIngredients=false,sawTray=false;
 const order=(await entry()).order;
 for(const id of hearthTalkOrder(order)){
  let s=await entry();
  if(s.phase==='working'){
   // Real work runs while the player stays out of worker routes. No skip or simulated task clock.
   await world.travel('hearthcourtyard');await world.walkToCell(60,28);
   for(let n=0;n<1200;n++){
    s=await entry();const ledger=hearthLedger(s.work);sawIngredients ||= ledger.rawCarried>0;sawTray ||= ledger.tray==='carried';
    const sample={phase:s.phase,ledger,actors:s.work.actors};if(!workSamples.length||JSON.stringify(sample)!==JSON.stringify(workSamples.at(-1)))workSamples.push(sample);
    assert.equal(ledger.rawReserve+ledger.rawCarried+ledger.potRaw+ledger.potCooked+ledger.trayFood+ledger.served,8);assert.equal(ledger.woodReserve+ledger.woodUsed,2);
    if(s.phase!=='working')break;await page.waitForTimeout(200);
   }
   assert.equal(s.phase,'find-meal','Actual finite cook and baker finish without demo bypass');
  }
  let c=mountainHearthConversation(s);
  if(!c){const next=mountainHearthConversation({...s,phase:id+'-talk'});assert(next,s.phase);await world.travel(next.map);await world.approach(next.person,true);await dialog().locator('[data-hearth-meet="'+next.person+'"]').click();c=mountainHearthConversation(await entry());}
  else if(!await dialog().isVisible()){await world.travel(c.map);await world.approach(c.person,true);}
  assert.equal(c.id,id);await conversation();
  if(id==='meal'){
   await page.screenshot({path:out+'/actual-four-servings.png'});shots.push(out+'/actual-four-servings.png');
   const picture=await page.evaluate(()=>{const s=window.__OPENING_GAME__.scene.getScene('OpeningScene');return {map:s.map.id,servedPictures:s.map.sprites.filter(p=>p.id.startsWith('hearth-served:')).length,people:s.map.people.filter(p=>p.id==='hearthharuncook').length};});assert.deepEqual(picture,{map:'hearthkitchen',servedPictures:4,people:1});
   const served=await entry();await world.reload('hearthkitchen');assert.deepEqual(await entry(),served);restores.push({phase:'served',reload:true});
  }
 }
 for(const r of mountainHearthReadings()){await world.travel(r.map);await world.approach(r.object);await world.learnNeeded();for(const i of [1,2])await click('Hear complete model '+i);await dialog().locator('[data-hearth-reading="'+r.answer+'"]').click();await back();}
 for(const[id,person]of Object.entries(HEARTH_RETURNS)){
  const journey=(await world.state()).oasisJourney,map=Object.keys(MOUNTAIN_HEARTH_IDS).find(map=>getOpeningMap(map,{},null,undefined,journey).people.some(p=>p.id===person));assert(map);await world.travel(map);await world.approach(person,true);await dialog().locator('[data-hearth-return="'+id+'"]').click();
  if(id==='neighbour'){await world.learnNeeded();for(const choice of ['meal-memory','rest-memory'])await dialog().locator('[data-hearth-personal="'+choice+'"]').click();}await back();
 }
 await world.travel('hearthterrace');await world.approach('hearth-terrace-remembered-card');await world.learnNeeded();await dialog().locator('[data-hearth-discover]').click();await back();
 await world.travel('hearthcourtyard');await world.approach('hearth-family-rest-bench');await click('Rest on the supported bench');await back();
 const s=await entry();assert.equal(turns.length,34);assert.equal(s.attempts.filter(a=>!a.correct).length,3);assert.equal(s.attempts.filter(a=>a.mode==='written').length,profile==='beginner'?0:2);assert.equal(s.repetitions,3);assert.equal(s.readings.length,4);assert.equal(s.returns.length,6);assert.equal(s.personal,'rest-memory');assert(s.discovery&&s.rested&&s.reported&&s.work.reported&&s.afterWorkRest&&s.morningRestRequested);assert.deepEqual([...new Set(replyPositions.map(p=>p.answerIndex))].sort(),[0,1]);assert(sawTray);assert.equal(hearthLedger(s.work).served,4);
 return {turns,restores,shots,replyPositions,workSamples,sawIngredients,sawTray,failedPromptDoesNotAdvance:true,panelHoldsBothWorkers:true,actualFiniteCookAndBakerWork:true,fourSupportedServingsAndOneCook:true,bothRestRequestsRetained:true,correctReplyPositionVaries:true};
}
