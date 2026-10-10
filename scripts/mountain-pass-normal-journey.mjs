import assert from 'node:assert/strict';
import {mountainPassConversation,mountainPassTurn,mountainPassReadings,PASS_RETURNS,passTalkOrder,MOUNTAIN_PASS_LINES} from '../src/data/oasis/mountainPass.js';
import {mountainPassCanWrite} from '../src/data/oasis/mountainPassCommands.js';
import {MOUNTAIN_PASS_CAST,MOUNTAIN_PASS_IDS,MOUNTAIN_PASS_SPACES} from '../src/data/oasis/mountainPassPlaces.js';
import {getOpeningMap} from '../src/data/opening/placements.js';
import {passLedger} from '../src/data/oasis/mountainPassWork.js';

// Pointer journeys and actual guide ticks. The caller identifies its media/recall fixtures.
export async function runMountainPassNormal(page,world,{profile,out}){
 const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the Departure story');
 const entry=async()=>(await world.state()).oasisJourney.mountainPass,names=Object.fromEntries(MOUNTAIN_PASS_CAST.map(([id,name])=>[id,name]));
 const turns=[],restores=[],shots=[],replyPositions=[];
 async function conversation(){
  const c=mountainPassConversation(await entry());assert(c);console.log(profile+': Departure '+c.id);await world.learnNeeded();
  for(let n=0;n<c.turns.length;n++){
   const before=await entry(),t=mountainPassTurn(before);
   if(c.id==='welcome'&&n===0){await page.evaluate(id=>sessionStorage.setItem('pass-audio-fail',id),t.prompt);await click('Hear '+names[c.person]);await dialog().getByRole('status').filter({hasText:/could not play/}).waitFor();assert.equal((await entry()).heard,false);await page.evaluate(()=>sessionStorage.removeItem('pass-audio-fail'));}
   await click('Hear '+names[c.person]);let written=mountainPassCanWrite((await world.state()).opening,await entry());
   if(!written){
    await click('Show the meaning and reply models');for(const i of [1,2])await click('Hear reply model '+i);await dialog().locator('[data-pass-reply]').first().waitFor();
    const displayed=await dialog().locator('[data-pass-reply]').evaluateAll(items=>items.map(el=>el.dataset.passReply));assert.deepEqual([...displayed].sort(),[...t.choices].sort());replyPositions.push({id:c.id,turn:n,answerIndex:displayed.indexOf(t.answer),displayed});
    if(n===0&&['welcome','weather','retelling'].includes(c.id)){await dialog().locator('[data-pass-reply="'+t.choices.find(id=>id!==t.answer)+'"]').click();assert.equal((await entry()).turn,0);}
    written=mountainPassCanWrite((await world.state()).opening,await entry());
   }
   if(written){await dialog().getByLabel('Write the reply you have practised.').fill(MOUNTAIN_PASS_LINES[t.answer].ar);await click('Use my written reply');}
   else{assert.equal(profile==='beginner'&&t.familiarWrite?await dialog().getByLabel('Write the reply you have practised.').count():0,0);await dialog().locator('[data-pass-reply="'+t.answer+'"]').click();}
   await page.waitForFunction(({phase,n,last})=>{const s=window.__GOGO_STORE__.getState().oasisJourney.mountainPass;return last?s.phase!==phase:s.turn===n+1;},{phase:before.phase,n,last:n===c.turns.length-1});
   turns.push({role:c.id,turn:n,answer:t.answer,repeat:t.repeat||null,mode:written?'written':'selected'});
   if(n===0&&n<c.turns.length-1){await back();await world.reload(c.map);await world.approach(c.person,true);assert.equal((await entry()).turn,1);restores.push({role:c.id,turn:1,reload:true});if(c.id==='correction'){const partial=await world.state();await world.restore(partial,'actual-partial-Departure-correction.json');assert.deepEqual(await entry(),partial.oasisJourney.mountainPass);await world.approach(c.person,true);restores.push({role:c.id,turn:1,publicBackup:true});}}
  }
  if(['meeting','walking','onward','returning'].includes((await entry()).phase)){const held=structuredClone((await entry()).work);await page.waitForTimeout(1000);assert.deepEqual((await entry()).work,held);restores.push({phase:(await entry()).phase,panelHoldsMeasuredGuide:true});}
  await back();
 }
 async function awaitGuide(){
  let s=await entry();if(!['meeting','walking','onward','returning'].includes(s.phase))return;
  const during=s.phase;let restored=false;
  for(let n=0;n<1500;n++){
   s=await entry();if(!['meeting','walking','onward','returning'].includes(s.phase))break;
   if(n===15&&!restored){const before=await entry();await world.reload((await world.sceneState()).map);const after=await entry();assert.equal(after.work.route,before.work.route);assert.deepEqual(after.work.checked,before.work.checked);restores.push({phase:during,partialMeasuredGuideReload:true});restored=true;}
   await page.waitForTimeout(200);
  }
  assert(!['meeting','walking','onward','returning'].includes(s.phase),'The real guide reaches its next stage without a bypass');
 }
 for(const id of passTalkOrder((await entry()).route)){
  await awaitGuide();let s=await entry();
  if(s.phase.startsWith('check-')){
   const stop=s.phase.slice(6),map={shelter:'passshelter',station:'passstation',pass:'highpass'}[stop],card=MOUNTAIN_PASS_SPACES[map].objects.find(o=>o.activity==='pass-stop-check'&&o.stop===stop);assert(card);assert(!s.work.checked.includes(stop));
   await world.travel(map);await world.approach(card.id);await dialog().locator('[data-pass-stop="'+stop+'"]').click();assert((await entry()).work.checked.includes(stop));await back();const checked=await entry();await page.screenshot({path:out+'/actual-'+stop+'-checked.png'});shots.push(out+'/actual-'+stop+'-checked.png');
   await world.reload(map);assert.deepEqual((await entry()).work.checked,checked.work.checked);restores.push({phase:'check-'+stop,separateSupportedCardCheck:true,reload:true});await awaitGuide();s=await entry();
  }
  let c=mountainPassConversation(s);
  if(!c){const next=mountainPassConversation({...s,phase:id+'-talk'});assert(next,s.phase);await world.travel(next.map);await world.approach(next.person,true);await dialog().locator('[data-pass-meet="'+next.person+'"]').click();c=mountainPassConversation(await entry());}
  else if(!await dialog().isVisible()){await world.travel(c.map);await world.approach(c.person,true);}
  assert.equal(c.id,id);await conversation();
  if(id==='correction'){const corrected=await entry();assert(corrected.work.checked.length===3&&corrected.oldRetellingRetained&&corrected.corrected);await page.screenshot({path:out+'/actual-retelling-and-correction.png'});shots.push(out+'/actual-retelling-and-correction.png');await world.reload('passlanding');assert.deepEqual(await entry(),corrected);restores.push({phase:'correction',reload:true});}
 }
 for(const r of mountainPassReadings(await entry())){await world.travel(r.map);await world.approach(r.object);await world.learnNeeded();for(const k of [1,2])await click('Hear complete model '+k);await dialog().locator('[data-pass-reading="'+r.models.find(line=>line!==r.answer)+'"]').click();assert(!(await entry()).readings.includes(r.id));await dialog().locator('[data-pass-reading="'+r.answer+'"]').click();await back();}
 for(const[id,person]of Object.entries(PASS_RETURNS)){
  const journey=(await world.state()).oasisJourney,map=Object.keys(MOUNTAIN_PASS_IDS).find(map=>getOpeningMap(map,{},null,undefined,journey).people.some(p=>p.id===person));assert(map);await world.travel(map);await world.approach(person,true);await dialog().locator('[data-pass-return="'+id+'"]').click();
  if(['planner','attendant'].includes(id)){await world.learnNeeded();await dialog().locator('[data-pass-personal="'+(id==='planner'?'plan-memory':'rest-memory')+'"]').click();}await back();
 }
 await world.travel('passcouncil');await world.approach('pass-council-earlier-card');await world.learnNeeded();await dialog().locator('[data-pass-discover]').click();await back();await world.travel('passshelter');await world.approach('pass-shelter-rest');await click('Rest on the supported bench');await back();
 await world.drainWorkSamples();const sampled=world.workSamples(),s=await entry();assert.equal(turns.length,47);assert.equal(s.attempts.filter(a=>!a.correct).length,3);assert.equal(s.attempts.filter(a=>a.mode==='written').length,profile==='beginner'?0:2);assert.equal(s.repetitions,3);assert.equal(s.readings.length,4);assert.equal(s.returns.length,6);assert.equal(s.personal,'rest-memory');assert(s.discovery&&s.rested&&s.reported&&s.work.reported&&s.oldRetellingRetained&&s.corrected&&s.conditionAgreed);assert.equal(s.work.checked.length,3);assert.deepEqual([...new Set(replyPositions.map(p=>p.answerIndex))].sort(),[0,1]);
 const ledgers=sampled.map(v=>({phase:v.phase,workPhase:v.work.phase,guide:v.work.guide,ledger:passLedger(v.work)}));assert(ledgers.some(v=>v.ledger.routeBook==='guide'));assert(ledgers.some(v=>['meeting','walking','onward','returning'].includes(v.workPhase)));assert.equal(passLedger(s.work).routeBook,'guide');
 return {turns,restores,shots,replyPositions,workSamples:ledgers,actualMeasuredGuideWithoutBypasses:true,oneDedicatedRouteBookObserved:true,threeIndependentSupportedCardChecks:true,retainedRetellingCorrectionAndCondition:true,readOnlyGuideSubscription:true,failedPromptDoesNotAdvance:true,correctReplyPositionVaries:true};
}
