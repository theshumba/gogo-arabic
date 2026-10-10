import assert from 'node:assert/strict';
import {mountainShelterConversation,mountainShelterTurn,mountainShelterReadings,mountainShelterInspections,SHELTER_RETURNS,shelterTalkOrder,MOUNTAIN_SHELTER_LINES} from '../src/data/oasis/mountainShelter.js';
import {mountainShelterCanWrite} from '../src/data/oasis/mountainShelterCommands.js';
import {MOUNTAIN_SHELTER_IDS,MOUNTAIN_SHELTER_CAST} from '../src/data/oasis/mountainShelterPlaces.js';
import {shelterLedger,shelterWorkComplete} from '../src/data/oasis/mountainShelterWork.js';
import {getOpeningMap} from '../src/data/opening/placements.js';
// Actual pointer travel and work, with the caller's explicit controlled model-end/clock fixtures.
export async function runMountainShelterNormal(page,world,{profile,out}={}){
 const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the Shelter story'),entry=async()=>(await world.state()).oasisJourney.mountainShelter;
 const names=Object.fromEntries(MOUNTAIN_SHELTER_CAST.map(([id,name])=>[id,name])),turns=[],restores=[],shots=[],replyPositions=[];
 async function conversation(){
  const c=mountainShelterConversation(await entry());assert(c);console.log(profile+': Shelter '+c.id);await world.learnNeeded();
  for(let n=0;n<c.turns.length;n++){
   const before=await entry(),t=mountainShelterTurn(before);
   if(c.id==='welcome'&&n===0){await page.evaluate(id=>sessionStorage.setItem('shelter-audio-fail',id),t.prompt);await click('Hear '+names[c.person]);await dialog().getByRole('status').filter({hasText:/could not play/}).waitFor();assert.equal((await entry()).heard,false);await page.evaluate(()=>sessionStorage.removeItem('shelter-audio-fail'));}
   await click('Hear '+names[c.person]);let written=mountainShelterCanWrite((await world.state()).opening,await entry());
   if(!written){
    await click('Show the meaning and reply models');for(const i of [1,2])await click('Hear reply model '+i);await dialog().locator('[data-shelter-reply]').first().waitFor();
    const displayed=await dialog().locator('[data-shelter-reply]').evaluateAll(items=>items.map(el=>el.dataset.shelterReply));assert.deepEqual([...displayed].sort(),[...t.choices].sort());replyPositions.push({id:c.id,turn:n,answerIndex:displayed.indexOf(t.answer),displayed});
    if(n===0&&['sami-request','assignment','promise'].includes(c.id)){await dialog().locator('[data-shelter-reply="'+t.choices.find(id=>id!==t.answer)+'"]').click();assert.equal((await entry()).turn,0);}
    written=mountainShelterCanWrite((await world.state()).opening,await entry());
   }
   if(written){await dialog().getByLabel('Write the reply you have practised.').fill(MOUNTAIN_SHELTER_LINES[t.answer].ar);await click('Use my written reply');}
   else{assert.equal(profile==='beginner'&&t.familiarWrite?await dialog().getByLabel('Write the reply you have practised.').count():0,0);await dialog().locator('[data-shelter-reply="'+t.answer+'"]').click();}
   await page.waitForFunction(({phase,n,last})=>{const s=window.__GOGO_STORE__.getState().oasisJourney.mountainShelter;return last?s.phase!==phase:s.turn===n+1;},{phase:before.phase,n,last:n===c.turns.length-1});
   turns.push({role:c.id,turn:n,answer:t.answer,repeat:t.repeat||null,mode:written?'written':'selected'});
   if(n===0&&n<c.turns.length-1){await back();await world.reload(c.map);await world.approach(c.person,true);assert.equal((await entry()).turn,1);restores.push({role:c.id,turn:1,reload:true});if(c.id==='correction'){const partial=await world.state();await world.restore(partial,'actual-partial-Shelter-corrected-record.json');assert.deepEqual(await entry(),partial.oasisJourney.mountainShelter);await world.approach(c.person,true);restores.push({role:c.id,turn:1,publicBackup:true});}}
  }
  if(c.id.endsWith('-start')&&(await entry()).phase==='working'){
   const held=structuredClone((await entry()).work);await page.waitForTimeout(1200);assert.deepEqual((await entry()).work,held);restores.push({phase:'working',panelHoldsTwoWorkers:true});
  }
  await back();
 }
 const order=(await entry()).order;
 for(const id of shelterTalkOrder(order)){
  let s=await entry();
  if(s.phase==='working'){
   // Actual native walking and finite work, without a task-clock fixture or demo bypass.
   await world.travel('sheltercourt');await world.walkToCell(80,48);
   for(let n=0;n<1200;n++){
    s=await entry();const ledger=shelterLedger(s.work);
    assert(ledger.clothStock>=1&&ledger.patchStock>=1&&ledger.boardStock>=2&&ledger.fastenerStock>=2);for(const id of ['curtain','cover','bench','shelf'])assert(['unmade','material','bench','carried','quiet-bay','dry-bay'].includes(ledger[id]));
    if(s.phase!=='working')break;await page.waitForTimeout(200);
   }
   assert.equal(s.phase,'find-quiet-explain','Both finite repair routines finish without bypass');assert(shelterWorkComplete(s.work));
  }
  if(s.phase.startsWith('inspect-')){
   const r=mountainShelterInspections().find(r=>s.phase==='inspect-'+r.id);assert(r,s.phase);
   await world.travel(r.map);await world.approach(r.object);await world.learnNeeded();
   assert.equal((await entry()).work[r.id+'Checked'],false);
   for(const i of [1,2])await click('Hear complete inspection model '+i);
   await dialog().locator('[data-shelter-inspection="'+r.models.find(line=>line!==r.answer)+'"]').click();assert.equal((await entry()).phase,'inspect-'+r.id);
   await dialog().locator('[data-shelter-inspection="'+r.answer+'"]').click();assert.equal((await entry()).work[r.id+'Checked'],true);await back();
   const checked=await entry();await page.screenshot({path:out+'/actual-'+r.id+'-bay-checked.png'});shots.push(out+'/actual-'+r.id+'-bay-checked.png');
   await world.reload(r.map);assert.deepEqual(await entry(),checked);restores.push({phase:'inspect-'+r.id,separatePhysicalBayCheck:true,reload:true});s=await entry();
  }
  let c=mountainShelterConversation(s);
  if(!c){const next=mountainShelterConversation({...s,phase:id+'-talk'});assert(next,s.phase);await world.travel(next.map);await world.approach(next.person,true);await dialog().locator('[data-shelter-meet="'+next.person+'"]').click();c=mountainShelterConversation(await entry());}
  else if(!await dialog().isVisible()){await world.travel(c.map);await world.approach(c.person,true);}
  assert.equal(c.id,id);await conversation();
  if(id==='correction'){
   await page.screenshot({path:out+'/actual-retained-assignment-correction.png'});shots.push(out+'/actual-retained-assignment-correction.png');
   const corrected=await entry();assert(corrected.work.quietChecked&&corrected.work.dryChecked&&corrected.oldAssignmentRetained);assert(shelterWorkComplete(corrected.work));await world.reload('shelterstore');assert.deepEqual(await entry(),corrected);restores.push({phase:'correction',reload:true});
  }

 }
 for(const r of mountainShelterReadings(await entry())){await world.travel(r.map);await world.approach(r.object);await world.learnNeeded();for(const i of [1,2])await click('Hear complete model '+i);await dialog().locator('[data-shelter-reading="'+r.answer+'"]').click();await back();}
 for(const[id,person]of Object.entries(SHELTER_RETURNS)){
  const journey=(await world.state()).oasisJourney,map=Object.keys(MOUNTAIN_SHELTER_IDS).find(map=>getOpeningMap(map,{},null,undefined,journey).people.some(p=>p.id===person));assert(map);await world.travel(map);await world.approach(person,true);await dialog().locator('[data-shelter-return="'+id+'"]').click();
  if(id==='sami'||id==='rana'){await world.learnNeeded();await dialog().locator('[data-shelter-personal="'+(id==='sami'?'work-memory':'quiet-memory')+'"]').click();}await back();
 }
 await world.travel('shelterstore');await world.approach('shelter-store-old-card');await world.learnNeeded();await dialog().locator('[data-shelter-discover]').click();await back();
 await world.travel('sheltercourt');await world.approach('shelter-court-rest');await click('Rest on the supported bench');await back();
 await world.drainWorkSamples();const observed=world.workSamples();
 const sampled=observed.map(value=>({phase:value.phase,workPhase:value.work.phase,ledger:shelterLedger(value.work),actors:value.work.actors}));
 const carried=Object.fromEntries(['curtain','cover','bench','shelf'].map(id=>[id,sampled.some(v=>v.ledger[id]==='carried')]));
 const s=await entry(),ledger=shelterLedger(s.work);assert.equal(turns.length,38);assert.equal(s.attempts.filter(a=>!a.correct).length,3);assert.equal(s.attempts.filter(a=>a.mode==='written').length,profile==='beginner'?0:2);assert.equal(s.repetitions,3);assert.equal(s.readings.length,4);assert.equal(s.returns.length,6);assert.equal(s.personal,'quiet-memory');assert(s.discovery&&s.rested&&s.reported&&s.work.reported&&s.oldAssignmentRetained&&s.promiseClarified);assert(s.work.quietChecked&&s.work.dryChecked&&s.work.assignmentsCorrected&&s.work.promiseKept);assert.deepEqual([...new Set(replyPositions.map(p=>p.answerIndex))].sort(),[0,1]);assert(Object.values(carried).every(Boolean));assert.deepEqual([ledger.clothStock,ledger.patchStock,ledger.boardStock,ledger.fastenerStock],[1,1,2,2]);assert(ledger.quietPrepared&&ledger.dryPrepared);assert.equal(ledger.sewingTools,'table');assert.equal(ledger.carpentryTools,'table');
 return {turns,restores,shots,replyPositions,workSamples:sampled,observedDedicatedCarryOutputs:carried,readOnlyWorkSubscription:true,failedPromptDoesNotAdvance:true,panelHoldsTwoWorkers:true,actualFiniteClothAndCarpentryWork:true,twoSeparatePhysicalBayChecks:true,finiteRemainingStock:ledger,olderAssignmentAndCorrectionRetained:true,clarifiedFuturePromise:true,correctReplyPositionVaries:true};
}
