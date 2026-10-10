// Future registered public actions. These functions create no positive parent or fixture save.
import assert from 'node:assert/strict';
import {COASTAL_BOATYARD_DEMO_MOMENTS,coastalBoatyardDemoMoment,coastalBoatyardDemoPose} from '../src/data/oasis/coastalBoatyardDemo.js';
import {freshCoastalBoatyard,coastalBoatyardConversation,coastalBoatyardTurn,coastalBoatyardReadings} from '../src/data/oasis/coastalBoatyard.js';
import {COASTAL_BOATYARD_CAST,COASTAL_BOATYARD_IDS,COASTAL_BOATYARD_WORK_TARGETS} from '../src/data/oasis/coastalBoatyardPlaces.js';
import {COASTAL_BOATYARD_WORDS,COASTAL_BOATYARD_STUDIES} from '../src/data/oasis/coastalBoatyardCurriculum.js';
import {COASTAL_BOATYARD_WORK_STEPS,coastalBoatyardStock} from '../src/data/oasis/coastalBoatyardWork.js';
import {WORDS} from '../src/data/opening/learning.js';

const names=Object.fromEntries(COASTAL_BOATYARD_CAST.map(([id,name])=>[id,name]));
const meets={'find-carpenter':['coastalBoatyardTimber','coastalBoatyardBilal'],'find-inspector':['coastalBoatyardSlip','coastalBoatyardRuqayya'],'find-sailmaker':['coastalBoatyardLoft','coastalBoatyardDana'],'find-clerk':['coastalBoatyardRecords','coastalBoatyardYasir'],'find-final-inspector':['coastalBoatyardSlip','coastalBoatyardRuqayya'],'find-mentor':['coastalBoatyardLaunch','coastalBoatyardMarwan'],'find-coordinator':['coastalBoatyardGate','coastalBoatyardSawsan']};
const checks={'check-original':['coastalBoatyardTimber','coastalBoatyard-original-card','Check the unchanged one-piece estimate','original'],'inspect-hull':['coastalBoatyardSlip','coastalBoatyard-hull-check-card','Check the actual hull repair separately','hull-check'],'measure-sail':['coastalBoatyardLoft','coastalBoatyard-measurement-card','Measure the actual cloth amount','measure'],'confirm-revised':['coastalBoatyardRecords','coastalBoatyard-record-current-card','Check the revised amount and keep the old account','revision'],'inspect-sail':['coastalBoatyardSlip','coastalBoatyard-sail-check-card','Check the mounted sail and remaining cloth','sail-check']};
export function coastalBoatyardPublicAction(id,state){
 if(coastalBoatyardConversation(state))return 'exchange';
 if(meets[state.phase])return 'meet';
 if(checks[state.phase])return 'check';
 if(['hull-work','sail-work','attach-sail'].includes(state.phase))return 'work';
 if(state.phase==='reported')return id==='remembered'?'return':'reading';
 throw Error('Every built Boatyard chapter needs a real action: '+id);
}
export async function runCoastalBoatyardPublicJourney(page,h,{world,out,profile,exportRestore,normalStores,normalSentinel}){
 const chapters=[],continuous=[],study=[],work=[],modelEnds=[];
 async function persisted(check){for(let n=0;n<500;n++){if(await check())return;await page.waitForTimeout(100);}throw Error('The actual public Boatyard consequence was not saved');}
 async function close(){if(await h.dialog().isVisible())await h.dialog().getByRole('button',{name:'Close',exact:true}).click();}
 const tools=()=>page.getByRole('button',{name:'Explore the opening',exact:true}).click();
 async function at(map,id,person=false){await close();if((await h.opening()).map!==map)await world.travel(map);await h.ready(map);await h.approach(id,person);await h.dialog().waitFor();}
 async function check(id,kind){const scope=h.dialog().locator('[data-boatyard-check="'+id+'"]');await scope.waitFor();if(kind==='reveal'){await scope.getByRole('button',{name:'Reveal answer',exact:true}).click();await scope.getByRole('button',{name:'Continue after reveal',exact:true}).click();}else await scope.getByRole('button',{name:'Skip practice',exact:true}).click();}
 async function reset(){await close();await tools();await page.getByRole('button',{name:'Reset boatyard',exact:true}).click();await h.ready('coastalBoatyardGate');await persisted(async()=>JSON.stringify(await h.leaf())===JSON.stringify(freshCoastalBoatyard()));}
 async function enter(id,variant){await close();await tools();await page.getByLabel('Boatyard moment',{exact:true}).selectOption(id);await page.getByLabel('Boatyard measured patch',{exact:true}).selectOption(variant);await page.getByRole('button',{name:'Enter boatyard moment',exact:true}).click();const pose=coastalBoatyardDemoPose(id,variant);await h.ready(pose.map);await persisted(async()=>JSON.stringify(await h.leaf())===JSON.stringify(coastalBoatyardDemoMoment(id,variant)));assert.deepEqual((await h.opening()).position,pose.position);}
 await tools();await page.getByLabel('Learning support',{exact:true}).selectOption(profile);await page.getByRole('button',{name:'Close',exact:true}).click();await persisted(async()=>(await h.state()).demo.profile===profile);
 const original=structuredClone(await h.state());
 async function isolation(){const current=await h.state();for(const[id,value]of Object.entries(original.oasisJourney))if(id!=='coastalBoatyard')assert.deepEqual(current.oasisJourney[id],value,'Earlier actual demo journey '+id);for(const[id,value]of Object.entries(original.demo.completedChecks||{}))if(!id.startsWith('coastalBoatyard:'))assert.deepEqual(current.demo.completedChecks[id],value);assert.deepEqual(await normalStores(),normalSentinel);assert.equal(current.opening,undefined);assert.equal(current.demo.opening.words,undefined);assert.deepEqual((await h.leaf()).attempts,[]);assert.deepEqual((await h.leaf()).practised,[]);}
 for(const variant of ['two-piece','three-piece'])for(const id of Object.keys(COASTAL_BOATYARD_DEMO_MOMENTS)){
  await enter(id,variant);const before=await h.leaf(),action=coastalBoatyardPublicAction(id,before),completion=chapters.length%2?'reveal':'skip';
  if(action==='exchange'){
   const conversation=coastalBoatyardConversation(before);await at(conversation.map,conversation.person,true);await h.click('Hear '+names[conversation.person]);await persisted(async()=>(await h.leaf()).heard);
   for(const n of [1,2]){await h.click('Hear reply model '+n);await persisted(async()=>(await h.leaf()).models.length>=n);}assert((await h.leaf()).models.includes(coastalBoatyardTurn(before).answer));modelEnds.push({id,variant,actualPromptAndBothModelsEnded:true});const heard=await h.leaf();await check(conversation.id,completion);await h.changed(heard);
  }else if(action==='meet'){const[map,person]=meets[before.phase];await at(map,person,true);await h.click('Speak to '+names[person]);await h.changed(before);}
  else if(action==='check'){const[map,object,label]=checks[before.phase];await at(map,object);await h.click(label);await h.changed(before);}
  else if(action==='work'){
   const task=COASTAL_BOATYARD_WORK_STEPS[before.work.tasks.length],target=COASTAL_BOATYARD_WORK_TARGETS[task];await at(target.map,target.object);await h.dialog().locator('[data-boatyard-work="'+task+'"]').click();await h.changed(before);const current=await h.leaf();assert.equal(current.work.tasks.length,before.work.tasks.length+1);const stock=coastalBoatyardStock(current.work);for(const[key,total]of Object.entries({plank:1,pegs:2,wax:1,cloth:3,thread:1}))assert.equal(Object.values(stock[key]).reduce((a,b)=>a+b),total);work.push({id,variant,task,actualPublicFiniteWork:true,stock});
  }else if(action==='reading'){
   const reading=coastalBoatyardReadings(before)[0];assert(reading);await at(reading.map,reading.object);for(const n of [1,2]){await h.click('Hear work account model '+n);await persisted(async()=>(await h.leaf()).readingModels[reading.id]?.length>=n);}const heard=await h.leaf();await check('readings',completion);await h.changed(heard);
  }else{await at('coastalBoatyardLaunch','coastalBoatyardMarwan',true);await h.click('Visit '+names.coastalBoatyardMarwan+' again');await h.changed(before);assert((await h.leaf()).returns.includes('mentor'));}
  await close();await isolation();chapters.push({id,variant,action,completion,actualPublicPreset:true,actualConsequentAction:true,initialPhase:before.phase,finalPhase:(await h.leaf()).phase});await page.screenshot({path:out+'/chapter-'+variant+'-'+id+'.png'});
 }
 assert.equal(chapters.length,Object.keys(COASTAL_BOATYARD_DEMO_MOMENTS).length*2);
 for(const variant of ['two-piece','three-piece']){
  await reset();await at('coastalBoatyardGate','coastalBoatyardSawsan',true);await h.dialog().getByLabel('Sail inspection',{exact:true}).selectOption(variant);const idle=await h.leaf();await h.click('Ask what needs repair');await h.changed(idle);const steps=[];
  for(let n=0;n<80;n++){
   const before=await h.leaf();if(before.phase==='reported'&&before.readings.length===4)break;const conversation=coastalBoatyardConversation(before);let id;
   if(conversation){await at(conversation.map,conversation.person,true);id=conversation.id;}
   else if(meets[before.phase]){const[map,person]=meets[before.phase];await at(map,person,true);await h.click('Speak to '+names[person]);await h.changed(before);await close();await isolation();steps.push({phase:before.phase,actualMeet:true});continue;}
   else if(checks[before.phase]){const[map,object,,skip]=checks[before.phase];await at(map,object);id=skip;}
   else if(['hull-work','sail-work','attach-sail'].includes(before.phase)){const target=COASTAL_BOATYARD_WORK_TARGETS[COASTAL_BOATYARD_WORK_STEPS[before.work.tasks.length]];await at(target.map,target.object);id=before.phase==='hull-work'?'hull-work':before.phase==='sail-work'?'sail-work':'mount';}
   else if(before.phase==='reported'){const reading=coastalBoatyardReadings(before)[0];assert(reading);await at(reading.map,reading.object);id='readings';}
   else throw Error('No actual continuous Boatyard public action '+before.phase);
   const completion=n%2?'reveal':'skip';await check(id,completion);await h.changed(before);await close();await isolation();steps.push({phase:before.phase,id,completion});
  }
  const current=await h.leaf();assert.equal(current.phase,'reported');assert.equal(current.readings.length,4);assert.deepEqual(current.work.tasks,COASTAL_BOATYARD_WORK_STEPS);assert(current.retainedOld&&current.work.hullChecked&&current.work.sailChecked);continuous.push({variant,steps,actualBoundedConsequences:true});
 }
 for(const[id,word]of Object.entries(COASTAL_BOATYARD_WORDS)){
  const map=Object.keys(COASTAL_BOATYARD_STUDIES).find(map=>COASTAL_BOATYARD_STUDIES[map].words.includes(id));await at(map,'coastalBoatyard-study:'+map+'-card');await h.click('Learn '+word.en);assert.equal(await h.dialog().locator('[data-word-context="'+id+'"]').textContent(),WORDS[id].teachingContext);
  const before=await page.evaluate(()=>JSON.parse(sessionStorage.getItem('coastalBoatyard-actual-media-ends')||'[]').length);await h.click('Hear the word');await persisted(async()=>page.evaluate(before=>JSON.parse(sessionStorage.getItem('coastalBoatyard-actual-media-ends')||'[]').length>before,before));await h.click('Skip practice');
  if(await h.dialog().getByRole('heading',{name:'One new letter',exact:true}).count())await h.click('Skip practice');study.push({id,map,actualNativeWordAndEnd:true,dictionaryForm:WORDS[id].ar,context:WORDS[id].teachingContext});await close();await isolation();
 }
 const retained=structuredClone(await h.state());await page.reload();await h.ready(retained.demo.opening.map);assert.deepEqual((await h.state()).oasisJourney,retained.oasisJourney);const backup=await exportRestore('actual-coastal-boatyard-public-demo-backup.json');await isolation();
 const travel=[];for(const map of [...Object.keys(COASTAL_BOATYARD_IDS),'harbourlookout','mountainscholarroom','counciltent']){await close();await world.travel(map);await h.ready(map);assert.deepEqual((await h.state()).oasisJourney,retained.oasisJourney);travel.push(map);}await isolation();
 await at('coastalBoatyardLaunch','coastalBoatyardMarwan',true);await h.click('Try the boatyard word trial');await h.click('Complete this trial for the demo');await persisted(async()=>(await h.opening()).facts.coastalBoatyardPassed===true);await close();await isolation();
 await reset();await isolation();assert.equal((await h.opening()).facts.coastalBoatyardPassed,undefined);for(const id of Object.keys((await h.state()).demo.completedChecks))assert(!id.startsWith('coastalBoatyard:'));
 return {profile,chapters,continuous,study,work,modelEnds,actualChapterCount:chapters.length,actualPublicBackupReceipt:backup,actualDemoTrialCompletion:true,arbitraryTravel:travel,scopedResetPreservesEarlier:true,normalLocalAndIndexedDbExact:true,normalLearningEvidenceCreated:false};
}
