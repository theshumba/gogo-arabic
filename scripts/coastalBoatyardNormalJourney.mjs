import {coastalArrivalReload} from './coastalArrival-browser-navigation.mjs';
// Future actual public actions. Never create teaching, work, pose or ended records directly.
import {getOpeningMap,openingBlocked} from '../src/data/opening/placements.js';
import {coastalBoatyardPlayerCarry} from '../src/data/oasis/coastalBoatyardProjection.js';
import assert from 'node:assert/strict';
async function actualBoatyardCarryDirections(page,h,out,task){
 const work=structuredClone((await h.leaf()).work);assert(work.held,'A real finite item must already be carried');const rows=[];
 for(const[direction,dx,dy]of[['up',0,-1],['left',-1,0],['right',1,0],['down',0,1]]){
  const root=await h.state(),o=await h.opening(),map=getOpeningMap(o.map,o.facts||{},root.oasisLife,root.villageLife,root.oasisJourney),people=new Set(map.people.map(p=>p.x+','+p.y));let pair;
  for(let radius=0;radius<=4&&!pair;radius++)for(let y=o.position.y-radius;y<=o.position.y+radius&&!pair;y++)for(let x=o.position.x-radius;x<=o.position.x+radius;x++){
   const end={x:x+dx,y:y+dy};if(openingBlocked(map,x,y)||openingBlocked(map,end.x,end.y)||people.has(x+','+y)||people.has(end.x+','+end.y)||map.interactions.some(t=>t.warp&&(Math.abs(t.x-x)+Math.abs(t.y-y)<=1||Math.abs(t.x-end.x)+Math.abs(t.y-end.y)<=1)))continue;pair={base:{x,y},end};break;
  }
  assert(pair,'A local clear pair for each actual carry direction');await h.moveTo(pair.base);await h.moveTo(pair.end);const actual=await h.opening();assert.equal(actual.position.dir,direction);assert.deepEqual((await h.leaf()).work,work);
  const expectedNativeCarry=coastalBoatyardPlayerCarry(work,direction);assert(expectedNativeCarry);const screenshot=out+'/actual-'+task+'-carry-'+direction+'.png';await page.screenshot({path:screenshot});
  rows.push({direction,map:actual.map,actualPosition:actual.position,actualPublicPointerSteps:true,actualHeldItem:work.held,finiteStockUnchanged:true,expectedNativeCarry,screenshot,ownerNativeVisualAcceptance:'pending'});
 }
 return rows;
}
import {coastalBoatyardConversation,coastalBoatyardTurn,coastalBoatyardLine,coastalBoatyardReadings,COASTAL_BOATYARD_RETURNS} from '../src/data/oasis/coastalBoatyard.js';
import {coastalBoatyardCanWrite} from '../src/data/oasis/coastalBoatyardCommands.js';
import {COASTAL_BOATYARD_WORDS,COASTAL_BOATYARD_STUDIES,COASTAL_BOATYARD_DISTRICT} from '../src/data/oasis/coastalBoatyardCurriculum.js';
import {COASTAL_BOATYARD_SPACES,COASTAL_BOATYARD_CAST,COASTAL_BOATYARD_WORK_TARGETS} from '../src/data/oasis/coastalBoatyardPlaces.js';
import {COASTAL_BOATYARD_WORK_STEPS,coastalBoatyardPatchUnits,coastalBoatyardStock} from '../src/data/oasis/coastalBoatyardWork.js';
import {coastalBoatyardReadiness,coastalBoatyardStoryReady} from '../src/data/oasis/coastalBoatyardReadiness.js';
import {WORDS,wordModality,modalityStrength,OPENING_REVIEW_DELAY} from '../src/data/opening/learning.js';

export async function runCoastalBoatyardNormalJourney(page,h,{variant,out,exportRestore}){
 const names=Object.fromEntries(COASTAL_BOATYARD_CAST.map(([id,n])=>[id,n])),lessons=[],turns=[],work=[],restores=[],carry=[];
 const close=async()=>{if(await h.dialog().isVisible())await h.dialog().getByRole('button',{name:'Close',exact:true}).click();};
 async function at(map,id,person=false){await close();await h.walkTo(map);await h.approach(id,person);await h.learnNeeded();}
 await h.walkTo('coastalBoatyardGate');assert.equal((await h.leaf()).phase,'idle');
 for(const[id,word]of Object.entries(COASTAL_BOATYARD_WORDS)){
  const map=Object.keys(COASTAL_BOATYARD_STUDIES).find(map=>COASTAL_BOATYARD_STUDIES[map].words.includes(id));await at(map,'coastalBoatyard-study:'+map+'-card');await h.click('Learn '+word.en);await h.finishWord(id);lessons.push({id,map,actualPublicLesson:true,assisted:true});
 }
 await at('coastalBoatyardGate','coastalBoatyardSawsan',true);await h.dialog().getByLabel('Sail inspection',{exact:true}).selectOption(variant);let before=await h.leaf();await h.click('Ask what needs repair');await h.changed(before);
 for(let step=0;step<130;step++){
  const s=await h.leaf();if(s.phase==='reported')break;const c=coastalBoatyardConversation(s);
  if(c){
   await at(c.map,c.person,true);
   for(let n=s.turn;n<c.turns.length;n++){
    const before=await h.leaf(),t=coastalBoatyardTurn(before);assert.equal(before.turn,n);await h.click('Hear '+names[c.person]);await h.dialog().getByRole('button',{name:'Hear reply model 1',exact:true}).waitFor();await h.click('Show the meaning and reply models');
    for(const i of [1,2]){await h.click('Hear reply model '+i);await page.waitForFunction(({expected})=>{const s=JSON.parse(JSON.parse(localStorage.getItem('persist:gogo-arabic')||'{}').oasisJourney||'{}').coastalBoatyard;return s?.models.length>=expected;},{expected:i});}
    if(n===0){const wrong=t.choices.find(id=>id!==t.answer),beforeWrong=await h.leaf();await h.dialog().locator('[data-boatyard-reply="'+wrong+'"]').click();await page.waitForFunction(({attempts})=>JSON.parse(JSON.parse(localStorage.getItem('persist:gogo-arabic')||'{}').oasisJourney||'{}').coastalBoatyard?.attempts.length>attempts,{attempts:beforeWrong.attempts.length});const recovered=await h.leaf();assert.equal(recovered.turn,n);assert.equal(recovered.attempts.at(-1).correct,false);}
    const current=await h.leaf(),written=coastalBoatyardCanWrite(await h.opening(),current);
    if(written){await h.dialog().getByLabel('Write the reply you have practised.').fill(coastalBoatyardLine(t.answer).ar);await h.click('Use my written reply');}else await h.dialog().locator('[data-boatyard-reply="'+t.answer+'"]').click();
    await page.waitForFunction(({phase,turn})=>{const s=JSON.parse(JSON.parse(localStorage.getItem('persist:gogo-arabic')||'{}').oasisJourney||'{}').coastalBoatyard;return s&&(s.phase!==phase||s.turn!==turn);},{phase:current.phase,turn:current.turn});turns.push({conversation:c.id,turn:n,model:t.answer,mode:written?'written':'selected',actualEndedModels:true,assisted:true,speakingAssessed:false});
   }
   await close();continue;
  }
  const meets={'find-carpenter':['coastalBoatyardTimber','coastalBoatyardBilal'],'find-inspector':['coastalBoatyardSlip','coastalBoatyardRuqayya'],'find-sailmaker':['coastalBoatyardLoft','coastalBoatyardDana'],'find-clerk':['coastalBoatyardRecords','coastalBoatyardYasir'],'find-final-inspector':['coastalBoatyardSlip','coastalBoatyardRuqayya'],'find-mentor':['coastalBoatyardLaunch','coastalBoatyardMarwan'],'find-coordinator':['coastalBoatyardGate','coastalBoatyardSawsan']}[s.phase];
  if(meets){await at(meets[0],meets[1],true);await h.click('Speak to '+names[meets[1]]);await h.changed(s);continue;}
  const checks={'check-original':['coastalBoatyardTimber','coastalBoatyard-original-card','Check the unchanged one-piece estimate'],'inspect-hull':['coastalBoatyardSlip','coastalBoatyard-hull-check-card','Check the actual hull repair separately'],'measure-sail':['coastalBoatyardLoft','coastalBoatyard-measurement-card','Measure the actual cloth amount'],'confirm-revised':['coastalBoatyardRecords','coastalBoatyard-record-current-card','Check the revised amount and keep the old account'],'inspect-sail':['coastalBoatyardSlip','coastalBoatyard-sail-check-card','Check the mounted sail and remaining cloth']}[s.phase];
  if(checks){await at(checks[0],checks[1]);await h.click(checks[2]);await h.changed(s);if(s.phase==='confirm-revised'){const held=await h.leaf();await close();await coastalArrivalReload(page);await h.ready(checks[0]);assert.deepEqual(await h.leaf(),held);restores.push({phase:s.phase,actualReload:true});}continue;}
  if(['hull-work','sail-work','attach-sail'].includes(s.phase)){
   const id=COASTAL_BOATYARD_WORK_STEPS[s.work.tasks.length],target=COASTAL_BOATYARD_WORK_TARGETS[id];await at(target.map,target.object);await h.dialog().locator('[data-boatyard-work="'+id+'"]').click();await h.changed(s);const current=await h.leaf(),stock=coastalBoatyardStock(current.work);for(const[key,total]of Object.entries({plank:1,pegs:2,wax:1,cloth:3,thread:1}))assert.equal(Object.values(stock[key]).reduce((a,b)=>a+b),total);work.push({id,stock,held:current.work.held,actualPublicWork:true});await close();await page.screenshot({path:out+'/actual-'+id+'.png'});if(current.work.held)carry.push({task:id,item:current.work.held,directions:await actualBoatyardCarryDirections(page,h,out,id)});
   if(['take-kit','cut-patch','mount-sail'].includes(id)){const held=await h.leaf(),backup=await exportRestore('actual-'+id+'-backup.json');assert.deepEqual(await h.leaf(),held);restores.push({work:id,actualPublicBackupRestored:true,...backup});}continue;
  }
  throw Error('Unhandled current actual Boatyard phase '+s.phase);
 }
 assert.equal((await h.leaf()).phase,'reported');assert.equal(turns.length,26);assert.equal(work.length,7);
 for(const r of coastalBoatyardReadings(await h.leaf())){
  await at(r.map,r.object);for(const i of [1,2]){await h.click('Hear work account model '+i);await page.waitForFunction(({id,expected})=>JSON.parse(JSON.parse(localStorage.getItem('persist:gogo-arabic')||'{}').oasisJourney||'{}').coastalBoatyard?.readingModels[id]?.length>=expected,{id:r.id,expected:i});}const before=await h.leaf();await h.dialog().locator('[data-boatyard-reading="'+r.answer+'"]').click();await h.changed(before);
 }
 for(const[id,person]of Object.entries(COASTAL_BOATYARD_RETURNS)){const map=Object.keys(COASTAL_BOATYARD_SPACES).find(map=>COASTAL_BOATYARD_SPACES[map].people.some(p=>p.id===person));await at(map,person,true);const s=await h.leaf();await h.click('Visit '+names[person]+' again');await h.changed(s);}
 await at('coastalBoatyardLaunch','coastalBoatyard-launch-samples-card');let s=await h.leaf();await h.click('Compare the supported coating samples');await h.changed(s);await at('coastalBoatyardLaunch','coastalBoatyardMarwan',true);s=await h.leaf();await h.click('Remember my interest in careful checking');await h.changed(s);await at('coastalBoatyardGate','coastalBoatyard-gate-rest');s=await h.leaf();await h.click('Rest on the supported bench');await h.changed(s);await close();
 const final=await h.leaf();assert(coastalBoatyardStoryReady(final));assert.equal(final.returns.length,6);assert.equal(final.readings.length,4);assert.deepEqual(final.demoSkips,[]);assert(final.retainedOld&&final.work.hullChecked&&final.work.sailChecked&&final.discovery&&final.rested&&final.personal==='careful-check');assert.equal(coastalBoatyardStock(final.work).cloth.remnant,3-coastalBoatyardPatchUnits(variant));
 return {variant,lessons,turns,work,restores,carry,actualPublicStory:true,humanAcceptance:'pending',speakingAssessed:false};
}

export async function runCoastalBoatyardActualTrial(page,h,{out,exportRestore}){
 const recalls=[];
 for(const id of COASTAL_BOATYARD_DISTRICT.words){
  const o=await h.opening(),r=o.words[id]?.modalities?.[wordModality(o,id)];assert(r?.taughtAt,'Actual taught trial word '+id);if(modalityStrength(r,Date.now())>=.97)continue;
  const remaining=Math.max(0,Math.max(o.words[id].taughtAt,r.lastSupportAt||0,r.lastIndependentAt||0)+OPENING_REVIEW_DELAY+250-Date.now());assert(remaining<120000,'The real review time is too far ahead; no clock override is allowed');if(remaining)await page.waitForTimeout(remaining);
  await page.getByRole('button',{name:'Word book',exact:true}).click();const tools=page.getByRole('dialog',{name:'Opening word book'}),row=tools.locator('div > div').filter({has:page.getByText(WORDS[id].ar,{exact:true})}).last();await row.getByRole('button',{name:'Practise from memory',exact:true}).click();
  const q=h.dialog().locator('[data-opening-question="'+id+'"]');await q.waitFor();if(wordModality(await h.opening(),id)==='listen')await h.click('Hear the question');await q.locator('[data-opening-choice="'+id+'"]').click();await h.click('Continue');if(await h.dialog().isVisible())await h.dialog().getByRole('button',{name:'Close',exact:true}).click();const now=await h.opening(),record=now.words[id].modalities[wordModality(now,id)];assert(record.delayedRecallAt&&record.lastCorrect);recalls.push({id,actualDelayedRecall:true,assistedSelection:true,speakingAssessed:false});
 }
 assert(coastalBoatyardReadiness(await h.state()).ready,'Actual Boatyard readiness must be earned through reviewed words');await h.walkTo('coastalBoatyardLaunch');await h.approach('coastalBoatyardMarwan',true);await h.click('Try the boatyard word trial');await h.dialog().getByRole('button',{name:/^Start calm .*trial$/}).click();
 const answers=[],restores=[];for(let n=0;n<COASTAL_BOATYARD_DISTRICT.words.length;n++){
  if(n===7){await h.settle();const before=structuredClone(await h.state());await coastalArrivalReload(page);await h.ready('coastalBoatyardLaunch');await h.dialog().locator('[data-opening-question]').waitFor();assert.deepEqual((await h.state()).opening.trial,before.opening.trial);restores.push({index:n,actualPartialTrialReload:true,activeTrialPreserved:true});}
  if(n===11){const before=structuredClone(await h.state()),receipt=await exportRestore('actual-eleven-answer-trial-backup.json');await h.dialog().locator('[data-opening-question]').waitFor();assert.deepEqual((await h.state()).opening.trial,before.opening.trial);restores.push({index:n,actualPublicBackupRestored:true,activeTrialPreserved:true,...receipt});}
 const trial=(await h.opening()).trial;assert.equal(trial.status,'active');assert.equal(trial.district,'coastalBoatyard');const id=trial.words[trial.index];await h.dialog().locator('[data-opening-question="'+id+'"]').waitFor();if(wordModality(await h.opening(),id)==='listen')await h.click('Hear the question');await h.dialog().locator('[data-opening-choice="'+id+'"]').click();await h.click('Continue');answers.push({id,actualTrialAnswer:true,assistedSelection:true});}
 assert.equal((await h.opening()).facts.coastalBoatyardPassed,true);assert((await h.opening()).trialHistory.some(t=>t.district==='coastalBoatyard'&&t.status==='passed'));await h.click('Continue');if(await h.dialog().isVisible())await h.dialog().getByRole('button',{name:'Close',exact:true}).click();return {recalls,answers,restores,actualTrialPassed:true,noClockOverride:true,humanAcceptance:'pending'};
}
