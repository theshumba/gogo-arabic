import assert from 'node:assert/strict';
import {bedouinWelcomeConversation,bedouinWelcomeTurn,bedouinWelcomeLine,BEDOUIN_WELCOME_READING} from '../src/data/oasis/bedouinWelcome.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
import {BEDOUIN_WELCOME_STATIONS as stations} from '../src/data/oasis/bedouinWelcomePlaces.js';
export async function runBedouinWelcomeNormal(page,world,{profile,out}={}){
 const demo=false,restores=[],work=[],shots=[],shot=async id=>{const path=out+'/'+id+'.png';await page.screenshot({path});shots.push({id,path});};
 const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the Camp'),entry=async()=>(await world.journey()).campWelcome;
 const wait=async(key,value)=>page.waitForFunction(({key,value,demo})=>JSON.parse(JSON.parse(localStorage.getItem((demo?'gogo-demo:':'')+'persist:gogo-arabic')||'{}').oasisJourney||'{}').campWelcome?.[key]===value,{key,value,demo},{timeout:90000});
 const turns=[];
 for(const[role,map,person,actor]of [['host','hosttent','sahmhost','Sahm'],['guest','guesttent',null,null],['custodian','supplytent','nahlacustodian','Nahla'],['maker','tentlane','qudamamaker','Qudama']]){
  await world.travel(map);const before=await entry(),guest=before.variant;await world.approach(person||stations[guest].person,true);
  if(role==='host'&&before.phase==='idle')await dialog().locator('[data-camp-start]').click();
  if(role!=='host')await dialog().locator('[data-camp-meet]').click();
  const c=bedouinWelcomeConversation(await entry());assert.equal(c.id,role);console.log('Camp conversation',c.id,guest||'starting');
  for(let n=0;n<c.turns.length;n++){
   const t=bedouinWelcomeTurn(await entry());assert.equal((await entry()).turn,n);
   if(role==='host'&&n===0){await page.evaluate(()=>sessionStorage.setItem('camp-audio-fail','cwWhoVisitor'));await click('Hear Sahm');await dialog().getByRole('status').filter({hasText:/could not play/}).waitFor();assert.equal((await entry()).heard,false);await page.evaluate(()=>sessionStorage.removeItem('camp-audio-fail'));}
   await click('Hear '+(actor||(guest==='rania'?'Rania':'Munira')));
   const written=t.familiarWrite&&profile!=='beginner';
   if(written){assert.equal((await entry()).supported,false);await dialog().getByLabel('Write the reply you have practised.').fill(bedouinWelcomeLine(t.answer,NATIVE_WORDS).ar);await click('Use my written reply');}
   else{await click('Show the meaning and reply models');
    if(role==='host'&&n===0){await page.evaluate(id=>sessionStorage.setItem('camp-audio-fail',id),t.choices[0]);await click('Hear reply model 1');await dialog().getByRole('status').filter({hasText:/could not play/}).waitFor();assert.deepEqual((await entry()).models,[]);await page.evaluate(()=>sessionStorage.removeItem('camp-audio-fail'));}
    for(const i of [1,2])await click('Hear reply model '+i);
   if(n===0){await dialog().locator('[data-camp-reply="'+t.choices.find(id=>id!==t.answer)+'"]').click();assert.equal((await entry()).turn,0);}
   await dialog().locator('[data-camp-reply="'+t.answer+'"]').click();}
   await wait('turn',n===c.turns.length-1?0:n+1);turns.push({role,turn:n,answer:t.answer,repeat:t.repeat||null,mode:written?'written':'selected',supportBeforeWritten:written?false:undefined});
   if(n===1){await back();await world.reload(c.map);await world.approach(person||stations[guest].person,true);assert.equal((await entry()).turn,2);restores.push({role,turn:2,reload:true});
    if(role==='guest'){const actual=await world.state();await world.restore(actual,'actual-partial-Camp-guest-conversation.json');assert.deepEqual((await entry()),actual.oasisJourney.campWelcome);await world.approach(stations[guest].person,true);restores.push({role,turn:2,publicBackup:true});}}
  }
  await back();
 }
 await shot('maker-agreement');
 const variant=(await entry()).variant,other=variant==='rania'?'munira':'rania';
 await world.travel('meetingshelter');await world.approach('camp-meeting-shade');await back();await wait('phase','shade-work');await world.approach('camp-meeting-shade');const held=await entry();assert.equal(held.shadeProgress,0);await page.waitForTimeout(1400);assert.equal((await entry()).shadeProgress,held.shadeProgress);assert.equal((await entry()).workMinute,held.workMinute);await back();
 await page.waitForFunction(()=>window.__GOGO_STORE__.getState().oasisJourney.campWelcome.shadeProgress===1,undefined,{timeout:90000});const partial=await entry();await world.reload('meetingshelter');await wait('phase','seated');const finished=await entry();assert(finished.workMinute>partial.workMinute&&partial.workMinute>held.workMinute);work.push({heldMinute:held.workMinute,partialMinute:partial.workMinute,finishedMinute:finished.workMinute});await shot('selected-guest-at-mat');assert.deepEqual((await entry()).workers[variant],stations[variant].seat);assert.deepEqual((await entry()).workers[other],stations[other].home);assert.equal((await entry()).reported,false);
 // Capture the real arrival beside the guest, rather than only from the shade entrance.
 await world.approach(stations[variant].person,true);await back();await shot('selected-guest-close-arrival');assert.equal((await entry()).phase,'seated');assert.equal((await entry()).reported,false);
 await page.reload();await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});assert.equal((await entry()).phase,'seated');
 await world.approach('firyalscribe',true);await dialog().locator('[data-camp-report]').click();await wait('reported',true);await back();
 const targets={scarves:'camp-scarf-notes',availability:'camp-quiet-reading-notes',agreement:'camp-shelter-reading-notes',introduction:'camp-guest-introduction-card'};
 for(const r of BEDOUIN_WELCOME_READING){await world.travel(r.map);await world.approach(targets[r.id]);for(const n of [1,2])await click('Hear complete model '+n);await dialog().locator('[data-camp-reading="'+r.answer+'"]').click();await back();}
 for(const[role,map,person]of [['host','hosttent','sahmhost'],['guest','meetingshelter',stations[variant].person],['custodian','supplytent','nahlacustodian'],['scribe','meetingshelter','firyalscribe']]){await world.travel(map);await world.approach(person,true);await dialog().locator('[data-camp-return="'+role+'"]').click();await back();}
 await world.travel('tentlane');await page.waitForFunction(demo=>{const p=JSON.parse(JSON.parse(localStorage.getItem((demo?'gogo-demo:':'')+'persist:gogo-arabic')).oasisJourney).campWelcome.workers.maker;return p.map==='tentlane'&&p.x===36&&p.y===26;},demo);await world.approach('qudamamaker',true);await dialog().locator('[data-camp-return="maker"]').click();await back();
 await world.travel('welcomecircle');await world.approach('camp-arrival-notes');await click('Hear and choose tired');await click('Hear and choose ready');await back();await world.approach('camp-arrival-rest-bench');await click('Rest after the road');await back();
 await world.travel('meetingshelter');await world.approach('camp-discovery-card');await click('Remember the gathering note');await back();
 const s=await entry();assert.equal(s.readings.length,4);assert.equal(s.returns.length,5);assert.equal(s.repetitions,4);assert.equal(s.personal,'ready');assert(s.rested&&s.discovery);
 if(demo){assert.deepEqual(s.attempts,[]);assert.deepEqual(s.practised,[]);await world.travel('hosttent');await world.approach('sahmhost',true);await click('Try the Camp welcome word trial');await click('Complete this trial for the demo');await back();if(await dialog().isVisible())await back();assert.equal((await world.opening()).facts.campWelcomePassed,true);}
 return {variant,turns,wrongChoiceRecoveredInEachConversation:true,fourRepeatModels:true,actualMakerRouteAndSharedClockShadeWork:true,partialConversationsReloadAndBackup:restores,partialWorkReload:work,shots,failedPromptAndReplyAudioCreateNoProgress:true,threeFamiliarWritesBeforeCurrentHelp:profile!=='beginner',beginnerSelectedRepliesThroughout:profile==='beginner',openPanelHoldsWork:true,onlySelectedGuestWalksThroughDoors:true,guestArrivalReloadAndSeparateReport:true,fourSupportedComparisons:true,fiveRememberedReturns:true,changeableIntroductionRestAndDiscovery:true,normalLearningOrSpokenOutcome:false};
}
