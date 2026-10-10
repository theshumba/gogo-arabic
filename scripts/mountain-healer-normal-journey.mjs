import assert from 'node:assert/strict';
import {mountainHealerConversation,mountainHealerTurn,mountainHealerLine,mountainHealerReadings,HEALER_RETURNS,healerTalkOrder} from '../src/data/oasis/mountainHealer.js';
import {mountainHealerCanWrite} from '../src/data/oasis/mountainHealerCommands.js';
import {MOUNTAIN_HEALER_IDS} from '../src/data/oasis/mountainHealerPlaces.js';
import {getOpeningMap} from '../src/data/opening/placements.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
export async function runMountainHealerNormal(page,world,{profile,out}={}){
 const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the Court story'),entry=async()=>(await world.state()).oasisJourney.mountainHealer;
 const turns=[],restores=[],shots=[],replyPositions=[],workSamples=[];
 const names={courtsihamsteward:'Siham',courtbadrvisitor:'Badr',courtruqayyavisitor:'Ruqayya',courtanwarhealer:'Anwar',courtmunaaccompanier:'Muna'};
 async function waitFor(predicate,label){for(let n=0;n<1200;n++){const s=await entry();if(predicate(s))return s;workSamples.push({phase:s.phase,towel:s.work.towel,actors:s.work.actors});await page.waitForTimeout(200);}throw new Error('Court did not reach '+label);}
 async function conversation(){
  const c=mountainHealerConversation(await entry());assert(c);console.log(profile+': Court '+c.id);await world.learnNeeded();
  for(let n=0;n<c.turns.length;n++){
   const before=await entry(),t=mountainHealerTurn(before),written=mountainHealerCanWrite((await world.state()).opening,before);
   if(c.id==='welcome'&&n===0){await page.evaluate(id=>sessionStorage.setItem('healer-audio-fail',id),t.prompt);await click('Hear '+names[c.person]);await dialog().getByRole('status').filter({hasText:/could not play/}).waitFor();assert.equal((await entry()).heard,false);await page.evaluate(()=>sessionStorage.removeItem('healer-audio-fail'));}
   await click('Hear '+names[c.person]);
   if(written){assert.equal((await entry()).supported,false);await dialog().getByLabel('Write the reply you have practised.').fill(mountainHealerLine(t.answer,NATIVE_WORDS).ar);await click('Use my written reply');}
   else{
    await click('Show the meaning and reply models');for(const i of [1,2])await click('Hear reply model '+i);await dialog().locator('[data-healer-reply]').first().waitFor();const displayed=await dialog().locator('[data-healer-reply]').evaluateAll(items=>items.map(el=>el.dataset.healerReply));assert.deepEqual([...displayed].sort(),[...t.choices].sort());replyPositions.push({id:c.id,turn:n,answerIndex:displayed.indexOf(t.answer),displayed});
    if(n===0&&['quiet','family','revision'].includes(c.id)){await dialog().locator('[data-healer-reply="'+t.choices.find(id=>id!==t.answer)+'"]').click();assert.equal((await entry()).turn,0);}
    await dialog().locator('[data-healer-reply="'+t.answer+'"]').click();
   }
   await waitFor(s=>s.turn===(n===c.turns.length-1?0:n+1)&&(n!==c.turns.length-1||s.phase!==before.phase),'reply');turns.push({role:c.id,turn:n,answer:t.answer,repeat:t.repeat||null,mode:written?'written':'selected'});
   if(n===0&&n<c.turns.length-1){await back();await world.reload(c.map);await world.approach(c.person,true);assert.equal((await entry()).turn,1);restores.push({role:c.id,turn:1,reload:true});if(c.id==='revision'){const partial=await world.state();await world.restore(partial,'actual-partial-Court-revised-request.json');assert.deepEqual(await entry(),partial.oasisJourney.mountainHealer);await world.approach(c.person,true);restores.push({role:c.id,turn:1,publicBackup:true});}}
  }
  await back();
 }
 const expected={'find-quiet':'courtbadrvisitor','find-family':'courtruqayyavisitor','find-steward':'courtsihamsteward','find-healer':'courtanwarhealer','find-plan':'courtsihamsteward','find-relative':'courtmunaaccompanier','find-help':'courtbadrvisitor','find-report':'courtsihamsteward'};
 let sawCarriedTowel=false,seated;
 const order=(await entry()).order;
 for(const id of healerTalkOrder(order)){
  let s=await entry();
  if(['helping','waiting'].includes(s.phase)){
   // Opening an ordinary panel must pause all three actors without losing their actual position.
   const actor=s.work.actors.steward;await world.travel(actor.map);await world.approach('courtsihamsteward',true);const held=structuredClone((await entry()).work);await page.waitForTimeout(1200);assert.deepEqual((await entry()).work,held);const partial=await world.state();await world.restore(partial,'actual-partial-Court-helper-work.json');assert.deepEqual((await entry()).work,partial.oasisJourney.mountainHealer.work);restores.push({phase:s.phase,publicBackup:true,panelHoldsAllHelpers:true});
   s=await waitFor(v=>!['helping','waiting'].includes(v.phase),'finite helper completion');
  }
  let c=mountainHealerConversation(s);
  if(!c){const person=expected[s.phase];assert(person,s.phase);const map=person==='courtbadrvisitor'?s.work.actors.visitor.map:person==='courtmunaaccompanier'?s.work.actors.relative.map:'healerreception';await world.travel(map);await world.approach(person,true);await dialog().locator('[data-healer-meet="'+person+'"]').click();c=mountainHealerConversation(await entry());}
  else if(!await dialog().isVisible()){await world.travel(c.map);await world.approach(c.person,true);}
  assert.equal(c.id,id);await conversation();
  if(id==='plan'){
   // Stay at reception while the measured walker collects the single towel.
   const carrying=await waitFor(v=>v.work.towel.carried,'actual towel pickup');sawCarriedTowel=true;workSamples.push({phase:carrying.phase,towel:carrying.work.towel,actors:carrying.work.actors});await page.screenshot({path:out+'/actual-carried-towel.png'});shots.push(out+'/actual-carried-towel.png');
  }
  if(id==='help'){
   const s=await entry();await world.approach('courtbadrvisitor',true);await page.screenshot({path:out+'/actual-seated-confirmation.png'});shots.push(out+'/actual-seated-confirmation.png');seated=await page.evaluate(()=>{const scene=window.__OPENING_GAME__.scene.getScene('OpeningScene'),p=scene.map.people.find(p=>p.id==='courtbadrvisitor'),art=scene.peopleArts.get(p.id);return {map:scene.map.id,x:p.x,y:p.y,asset:art.texture.key,yPx:art.y};});assert.equal(seated.asset,'opening:healer-seated-badr');await back();await world.tap(seated.x,seated.yPx/16);await dialog().getByRole('heading',{name:'Badr',exact:true}).waitFor();await back();assert.equal(s.work.actors.visitor.phase,'settled');
  }
 }
 for(const r of mountainHealerReadings(await entry())){await world.travel(r.map);await world.approach(r.object);await world.learnNeeded();for(const i of [1,2])await click('Hear complete model '+i);await dialog().locator('[data-healer-reading="'+r.answer+'"]').click();await back();}
 for(const[id,person]of Object.entries(HEALER_RETURNS)){
  const journey=(await world.state()).oasisJourney,map=Object.keys(MOUNTAIN_HEALER_IDS).find(map=>getOpeningMap(map,{},null,undefined,journey).people.some(p=>p.id===person));assert(map);await world.travel(map);await world.approach(person,true);await dialog().locator('[data-healer-return="'+id+'"]').click();if(id==='gardener'){await world.learnNeeded();for(const choice of ['names','remembered-visit'])await dialog().locator('[data-healer-personal="'+choice+'"]').click();}await back();
 }
 await world.travel('healerspringwalk');await world.approach('healer-spring-pool');await world.learnNeeded();await dialog().locator('[data-healer-discover]').click();await back();await world.approach('healer-spring-bench');await click('Rest on the supported bench');await back();
 const s=await entry();assert.equal(turns.length,30);assert.equal(s.attempts.filter(a=>!a.correct).length,3);assert.equal(s.attempts.filter(a=>a.mode==='written').length,profile==='beginner'?0:2);assert.equal(s.repetitions,3);assert.equal(s.readings.length,4);assert.equal(s.returns.length,6);assert.equal(s.personal,'remembered-visit');assert(s.discovery&&s.rested&&s.reported&&s.work.reported);assert.deepEqual([...new Set(replyPositions.map(p=>p.answerIndex))].sort(),[0,1]);assert(sawCarriedTowel);assert.equal(s.work.towel.store,0);assert.equal(s.work.towel.carried,false);assert.equal(s.work.towel.placed,s.variant);assert.equal(s.work.actors.relative.phase,'joined');return {turns,restores,shots,replyPositions,workSamples,seated,failedPromptDoesNotAdvance:true,panelHoldsAllHelpers:true,actualTowelCollectionAndFiniteHelp:true,seatedPicturePointerOpensLogicalVisitor:true,correctReplyPositionVaries:true};
}
