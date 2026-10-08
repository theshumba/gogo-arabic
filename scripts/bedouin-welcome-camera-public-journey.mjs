import assert from 'node:assert/strict';
import {bedouinWelcomeConversation,bedouinWelcomeTurn,BEDOUIN_WELCOME_READING} from '../src/data/oasis/bedouinWelcome.js';
import {BEDOUIN_WELCOME_STATIONS as stations} from '../src/data/oasis/bedouinWelcomePlaces.js';
export async function runBedouinWelcomeCameraProduction(page,world,{demo=true}={}){
 const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the Camp'),entry=async()=>(await world.journey()).campWelcome;
 const wait=async(key,value)=>page.waitForFunction(({key,value,demo})=>JSON.parse(JSON.parse(localStorage.getItem((demo?'gogo-demo:':'')+'persist:gogo-arabic')||'{}').oasisJourney||'{}').campWelcome?.[key]===value,{key,value,demo},{timeout:90000});
 const turns=[];
 for(const[role,map,person,actor]of [['host','hosttent','sahmhost','Sahm'],['guest','guesttent',null,null],['custodian','supplytent','nahlacustodian','Nahla'],['maker','tentlane','qudamamaker','Qudama']]){
  await world.travel(map);const before=await entry(),guest=before.variant;await world.approach(person||stations[guest].person,true);
  if(role==='host'&&before.phase==='idle')await dialog().locator('[data-camp-start]').click();
  if(role!=='host')await dialog().locator('[data-camp-meet]').click();
  const c=bedouinWelcomeConversation(await entry());assert.equal(c.id,role);console.log('Camp conversation',c.id,guest||'starting');
  for(let n=0;n<c.turns.length;n++){
   const t=bedouinWelcomeTurn(await entry());await click('Hear '+(actor||(guest==='rania'?'Rania':'Munira')));
   for(const i of [1,2])await click('Hear reply model '+i);
   if(n===0){await dialog().locator('[data-camp-reply="'+t.choices.find(id=>id!==t.answer)+'"]').click();assert.equal((await entry()).turn,0);}
   await dialog().locator('[data-camp-reply="'+t.answer+'"]').click();
   await wait('turn',n===c.turns.length-1?0:n+1);turns.push({role,turn:n,answer:t.answer,repeat:t.repeat||null});
  }
  await back();
 }
 const variant=(await entry()).variant,other=variant==='rania'?'munira':'rania';
 await world.travel('meetingshelter');await world.approach('camp-meeting-shade');await back();await wait('phase','shade-work');await world.approach('camp-meeting-shade');const held=await entry();assert(held.shadeProgress<2);assert.equal(held.phase,'shade-work');await page.waitForTimeout(1400);assert.equal((await entry()).shadeProgress,held.shadeProgress);assert.equal((await entry()).workMinute,held.workMinute);await back();
 await wait('phase','seated');assert.deepEqual((await entry()).workers[variant],stations[variant].seat);assert.deepEqual((await entry()).workers[other],stations[other].home);assert.equal((await entry()).reported,false);
 await world.approach(stations[variant].person,true);await back();await page.screenshot({path:'/tmp/gogo-bedouin-welcome-camera-public/'+variant+'-at-mat.png'});
 await page.reload();await page.getByRole('button',{name:'Look or talk',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});assert.equal((await entry()).phase,'seated');
 await world.approach('firyalscribe',true);await dialog().locator('[data-camp-report]').click();await wait('reported',true);await back();
 const targets={scarves:'camp-scarf-notes',availability:'camp-quiet-reading-notes',agreement:'camp-shelter-reading-notes',introduction:'camp-guest-introduction-card'};
 for(const r of BEDOUIN_WELCOME_READING){console.log('Camp comparison',variant,r.id);await world.travel(r.map);await world.approach(targets[r.id]);for(const n of [1,2])await click('Hear complete model '+n);await dialog().locator('[data-camp-reading="'+r.answer+'"]').click();await back();}
 for(const[role,map,person]of [['host','hosttent','sahmhost'],['guest','meetingshelter',stations[variant].person],['custodian','supplytent','nahlacustodian'],['scribe','meetingshelter','firyalscribe']]){await world.travel(map);await world.approach(person,true);await dialog().locator('[data-camp-return="'+role+'"]').click();await back();}
 await world.travel('tentlane');await page.waitForFunction(demo=>{const p=JSON.parse(JSON.parse(localStorage.getItem((demo?'gogo-demo:':'')+'persist:gogo-arabic')).oasisJourney).campWelcome.workers.maker;return p.map==='tentlane'&&p.x===36&&p.y===26;},demo);await world.approach('qudamamaker',true);await dialog().locator('[data-camp-return="maker"]').click();await back();
 await world.travel('welcomecircle');await world.approach('camp-arrival-notes');await click('Hear and choose tired');await click('Hear and choose ready');await back();await world.approach('camp-arrival-rest-bench');await click('Rest after the road');await back();
 await world.travel('meetingshelter');await world.approach('camp-discovery-card');await click('Remember the gathering note');await back();
 const s=await entry();assert.equal(s.readings.length,4);assert.equal(s.returns.length,5);assert.equal(s.repetitions,4);assert.equal(s.personal,'ready');assert(s.rested&&s.discovery);
 if(demo){assert.deepEqual(s.attempts,[]);assert.deepEqual(s.practised,[]);await world.travel('hosttent');await world.approach('sahmhost',true);await click('Try the Camp welcome word trial');await click('Complete this trial for the demo');await back();if(await dialog().isVisible())await back();assert.equal((await world.opening()).facts.campWelcomePassed,true);}
 return {variant,turns,wrongChoiceRecoveredInEachConversation:true,fourRepeatModels:true,actualMakerRouteAndSharedClockShadeWork:true,openPanelHoldsWork:true,heldWork:{phase:held.phase,progress:held.shadeProgress,minute:held.workMinute},onlySelectedGuestWalksThroughDoors:true,guestArrivalReloadAndSeparateReport:true,fourSupportedComparisons:true,fiveRememberedReturns:true,changeableIntroductionRestAndDiscovery:true,normalLearningOrSpokenOutcome:false};
}
