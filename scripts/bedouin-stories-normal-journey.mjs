import assert from 'node:assert/strict';
import {bedouinStoriesConversation,bedouinStoriesTurn,bedouinStoriesLine,bedouinStoriesReadings} from '../src/data/oasis/bedouinStories.js';
import {BEDOUIN_STORIES_STATIONS as stations} from '../src/data/oasis/bedouinStoriesPlaces.js';
import {NATIVE_WORDS} from '../src/data/oasis/roadCurriculum.js';
export async function runBedouinStoriesNormal(page,world,{profile,out}={}){
 const dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=name=>dialog().getByRole('button',{name,exact:true}).click(),back=()=>click('Back to the story circle'),entry=async()=>(await world.state()).oasisJourney.campStories;
 const wait=async(key,value)=>page.waitForFunction(({key,value})=>window.__GOGO_STORE__.getState().oasisJourney.campStories[key]===value,{key,value},{timeout:240000});
 const restores=[],turns=[],shots=[],shot=async id=>{const path=out+'/'+id+'.png';await page.screenshot({path});shots.push({id,path});};
 const priorCloth=structuredClone((await world.state()).oasisJourney.campWeavers);
 async function models(name,t,fail=false){
  if(fail){await page.evaluate(id=>sessionStorage.setItem('stories-audio-fail',id),t.prompt);await click('Hear '+name);await dialog().getByRole('status').filter({hasText:/could not play/}).waitFor();assert.equal((await entry()).heard,false);await page.evaluate(()=>sessionStorage.removeItem('stories-audio-fail'));}
  await click('Hear '+name);await click('Show the meaning and reply models');
  if(fail){await page.evaluate(id=>sessionStorage.setItem('stories-audio-fail',id),t.choices[0]);await click('Hear reply model 1');await dialog().getByRole('status').filter({hasText:/could not play/}).waitFor();assert.deepEqual((await entry()).models,[]);await page.evaluate(()=>sessionStorage.removeItem('stories-audio-fail'));}
  for(const i of [1,2])await click('Hear reply model '+i);
 }
 async function conversation(role,person,name){
  const c=bedouinStoriesConversation(await entry());assert.equal(c.id,role);console.log(profile+': Stories conversation '+role);
  for(let n=0;n<c.turns.length;n++){
   const t=bedouinStoriesTurn(await entry()),written=t.familiarWrite&&profile!=='beginner';
   if(written){await click('Hear '+name);assert.equal((await entry()).supported,false);await dialog().getByLabel('Write the reply you have practised.').fill(bedouinStoriesLine(t.answer,NATIVE_WORDS).ar);await click('Use my written reply');}
   else{await models(name,t,role==='plan'&&n===0);if(n===0&&['storyteller','comparison'].includes(role)){await dialog().locator('[data-stories-reply="'+t.choices.find(id=>id!==t.answer)+'"]').click();assert.equal((await entry()).turn,0);}await dialog().locator('[data-stories-reply="'+t.answer+'"]').click();}
   await wait('turn',n===c.turns.length-1?0:n+1);turns.push({role,turn:n,answer:t.answer,repeat:t.repeat||null,mode:written?'written':'selected',supportBeforeWritten:written?false:undefined});
   if(n===1){await back();await world.reload(c.map);await world.approach(person,true);assert.equal((await entry()).turn,2);restores.push({role,turn:2,reload:true});if(role==='witness'){const actual=await world.state();await world.restore(actual,'actual-partial-Stories-witness-conversation.json');assert.deepEqual(await entry(),actual.oasisJourney.campStories);await world.approach(person,true);restores.push({role,turn:2,publicBackup:true});}}
  }
  await back();
 }
 for(const[role,map,person,name]of [['plan','storycircle','husamcirclehost','Husam'],['storyteller','storytellertent','yusrastoryteller','Yusra'],['witness','storyguestshelter','arwawitness','Arwa'],['recorder','recordtent','burhanrecorder','Burhan']]){
  await world.travel(map);await world.approach(person,true);if(role!=='plan')await dialog().locator('[data-stories-meet]').click();await conversation(role,person,name);
 }
 await world.travel('storycircle');await world.approach('husamcirclehost',true);await dialog().locator('[data-stories-gather]').click();await back();
 await world.travel('quietstorytent');await world.approach('stories-quiet-bench');const held=await entry();await page.waitForTimeout(1400);assert.deepEqual((await entry()).work,held.work);await back();
 await page.waitForFunction(()=>{const w=window.__GOGO_STORE__.getState().oasisJourney.campStories.work;return w.phase==='gathering'&&Object.values(w.actors).some(p=>p.map==='storycircle');},null,{timeout:180000});
 await world.reload('quietstorytent');const partial=await world.state();assert.equal(partial.oasisJourney.campStories.work.phase,'gathering');await world.restore(partial,'actual-partial-Stories-gathering.json');restores.push({phase:'gathering',actors:partial.oasisJourney.campStories.work.actors,publicBackup:true});
 await page.waitForFunction(()=>window.__GOGO_STORE__.getState().oasisJourney.campStories.work.phase==='await-comparison',null,{timeout:180000});
 for(const[actor,station]of Object.entries(stations)){const p=(await entry()).work.actors[actor];assert.deepEqual(p,station.meeting||station.work);}
 await world.travel('storycircle');await world.approach('burhanrecorder',true);await dialog().locator('[data-stories-meet]').click();await conversation('comparison','burhanrecorder','Burhan');
 await page.waitForFunction(()=>{const w=window.__GOGO_STORE__.getState().oasisJourney.campStories.work;return w.phase==='recording'&&w.progress===1;},null,{timeout:180000});
 await world.openMoment();const record=await world.state();assert.equal(record.oasisJourney.campStories.work.progress,1);await world.restore(record,'actual-partial-Stories-record.json');assert((await entry()).work.progress>=1);restores.push({phase:'recording',progress:1,resumedProgress:(await entry()).work.progress,publicBackup:true});
 await page.waitForFunction(()=>window.__GOGO_STORE__.getState().oasisJourney.campStories.work.phase==='await-check',null,{timeout:180000});
 await world.approach('stories-shared-account-card');await dialog().locator('[data-stories-inspect]').click();await back();
 await page.waitForFunction(()=>{const w=window.__GOGO_STORE__.getState().oasisJourney.campStories.work;return w.phase==='return-report'&&w.actors.recorder.x===36&&w.actors.recorder.y===27;},null,{timeout:180000});
 await world.approach('husamcirclehost',true);await dialog().locator('[data-stories-meet]').click();await conversation('report','husamcirclehost','Husam');
 await world.approach('stories-shared-account-card');await back();await shot('actual-checked-shared-account');
 for(const r of bedouinStoriesReadings(await entry())){await world.travel(r.map);await world.approach(r.object);for(const i of [1,2])await click('Hear complete model '+i);await dialog().locator('[data-stories-reading="'+r.answer+'"]').click();if(r.id==='material')await click('Remember this overlooked detail');await back();}
 for(const[role,map,person]of [['host','storycircle','husamcirclehost'],['storyteller','storycircle','yusrastoryteller'],['witness','storycircle','arwawitness'],['recorder','storycircle','burhanrecorder'],['path','memorypath','safwanpathkeeper'],['reflection','quietstorytent','nabilareflector']]){
  await world.travel(map);await world.approach(person,true);await dialog().locator('[data-stories-return="'+role+'"]').click();if(role==='reflection'){await click('Hear and remember the colour');await click('Hear and remember the material');}await back();
 }
 await world.travel('recordtent');await world.approach('stories-personal-account-card');await back();await shot('actual-personal-material-card');
 await world.travel('memorypath');await world.approach('stories-path-bench');await click('Rest on the supported bench');await back();
 const s=await entry();assert.equal(turns.length,24);assert.equal(s.repetitions,3);assert.equal(s.readings.length,4);assert.equal(s.returns.length,6);assert.equal(s.personal,'material');assert(s.rested&&s.discovery&&s.reported&&s.work.reported&&s.work.inspected);assert.equal(s.work.progress,2);assert.deepEqual((await world.state()).oasisJourney.campWeavers,priorCloth);assert.equal(s.variant,priorCloth.work.design);
 return {turns,restores,shots,variant:s.variant,priorCompletedClothUnchanged:true,complementaryAccountOwnersAndWrongOwnerRecovery:true,actualReservedWitnessWalksAndPartialBackup:true,twoNewRecordClockMinutesAndPartialBackup:true,comparisons:s.readings,returns:s.returns,panelHoldsWork:true,personalMaterialCard:true};
}
