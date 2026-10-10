// Actual public presets and assistance controls. Demo consequences never become learning.
import assert from 'node:assert/strict';
import {COASTAL_ARRIVAL_DEMO_MOMENTS,coastalArrivalDemoMoment,coastalArrivalDemoPose} from '../src/data/oasis/coastalArrivalDemo.js';
import {freshCoastalArrival,coastalArrivalConversation,coastalArrivalTurn,coastalArrivalReadings,coastalArrivalRecipient} from '../src/data/oasis/coastalArrival.js';
import {COASTAL_ARRIVAL_CAST,COASTAL_ARRIVAL_IDS,COASTAL_ARRIVAL_DESTINATIONS} from '../src/data/oasis/coastalArrivalPlaces.js';
import {COASTAL_ARRIVAL_WORDS,COASTAL_ARRIVAL_STUDIES} from '../src/data/oasis/coastalArrivalCurriculum.js';
import {COASTAL_ARRIVAL_PREVIOUS_PAGES} from '../src/data/oasis/coastalArrivalConnection.js';
import {MOUNTAIN_SCHOLAR_MAP,MOUNTAIN_SCHOLAR_FOLIO} from '../src/data/oasis/mountainScholarPlaces.js';
import {coastalArrivalCargoLocation} from '../src/data/oasis/coastalArrivalWork.js';
import {WORDS} from '../src/data/opening/learning.js';
const names=Object.fromEntries(COASTAL_ARRIVAL_CAST.map(([id,n])=>[id,n]));
export function coastalArrivalPublicChapterAction(id,state){
 if(coastalArrivalConversation(state))return 'exchange';
 if(['first-work','second-work'].includes(state.phase))return 'work';
 if(id.endsWith('-reading'))return 'reading';
 if(state.phase.startsWith('find-'))return 'meet';
 if(state.phase==='check-manifest')return 'manifest';
 if(id==='remembered')return 'return';
 if(id==='personal')return 'personal';
 throw Error('No actual public chapter action for '+id);
}
export async function runCoastalArrivalPublicJourney(c,{normalSentinel,out,bindings,profile}){
 const chapters=[],continuous=[],study=[],turnModels=[],work=[];
 const tools=()=>c.page.getByRole('button',{name:'Explore the opening',exact:true}).click();
 async function reset(){await c.close();await tools();await c.page.getByRole('button',{name:'Reset Arrival Quay',exact:true}).click();await c.ready('harbourarrival');await c.persisted(async()=>JSON.stringify(await c.leaf())===JSON.stringify(freshCoastalArrival()));}
 async function enter(id,variant){await c.close();await tools();const options=await c.page.getByLabel('Arrival Quay moment',{exact:true}).locator('option').evaluateAll(es=>es.map(e=>e.value));assert.deepEqual(options.sort(),Object.keys(COASTAL_ARRIVAL_DEMO_MOMENTS).sort());await c.page.getByLabel('Arrival Quay moment',{exact:true}).selectOption(id);await c.page.getByLabel('Arrival Quay account',{exact:true}).selectOption(variant);await c.page.getByRole('button',{name:'Enter Arrival Quay moment',exact:true}).click();const pose=coastalArrivalDemoPose(id,variant);await c.ready(pose.map);await c.persisted(async()=>JSON.stringify(await c.leaf())===JSON.stringify(coastalArrivalDemoMoment(id,variant)));assert.deepEqual((await c.opening()).position,pose.position);}
 async function check(id,completion){const scope=c.dialog().locator('[data-coastal-check="'+id+'"]');await scope.waitFor();if(completion==='reveal'){await scope.getByRole('button',{name:'Reveal answer',exact:true}).click();await scope.getByRole('button',{name:'Continue after reveal',exact:true}).click();}else await scope.getByRole('button',{name:'Skip practice',exact:true}).click();}
 async function isolation(earlier,checks){const current=await c.state();for(const[id,v]of Object.entries(earlier))if(id!=='coastalArrival')assert.deepEqual(current.oasisJourney[id],v,'Unrelated public journey '+id);for(const[id,v]of Object.entries(checks))if(!id.startsWith('coastalArrival:'))assert.deepEqual(current.demo.completedChecks[id],v,'Earlier demo check '+id);assert.deepEqual(await c.normalSave(),normalSentinel,'Exact normal localStorage and IndexedDB');assert.equal(current.demo.opening.words,undefined);assert.equal(current.opening,undefined);assert.deepEqual((await c.leaf()).practised,[]);assert.deepEqual((await c.leaf()).attempts,[]);}
 assert(['reader','letters','beginner'].includes(profile));await tools();await c.page.getByLabel('Learning support',{exact:true}).selectOption(profile);await c.page.getByRole('button',{name:'Close',exact:true}).click();await c.persisted(async()=>(await c.state()).demo.profile===profile);assert.deepEqual(await c.normalSave(),normalSentinel);
 // Earlier pages are deliberate demo assistance through their existing public controls.
 for(const[map,id]of [['libraryborder','master-folio'],['archivestudy','library-master-folio'],['contractroom','market-master-folio'],['seedlibrary','harvest-scholar-folio']]){await c.at(map,id);await c.click('Skip practice');await c.close();}
  await c.at('counciltent','sufyanscholar',true);await c.click('Meet the Camp master scholar');await c.click('Skip practice');await c.close();await c.at(MOUNTAIN_SCHOLAR_MAP,MOUNTAIN_SCHOLAR_FOLIO);await c.click('Skip practice');await c.close();await c.persisted(async()=>JSON.stringify((await c.state()).oasisJourney.campaign.pages)===JSON.stringify(COASTAL_ARRIVAL_PREVIOUS_PAGES));
 const earlier=structuredClone((await c.state()).oasisJourney),checks=structuredClone((await c.state()).demo.completedChecks);
 for(const variant of ['warehouse-first','court-first'])for(const[id]of Object.entries(COASTAL_ARRIVAL_DEMO_MOMENTS)){
  await enter(id,variant);const before=await c.leaf(),conv=coastalArrivalConversation(before),action=coastalArrivalPublicChapterAction(id,before),strategy=(chapters.length%2?'reveal':'skip');let completion=action;
  if(action==='exchange'){completion=strategy;await c.at(conv.map,conv.person,true);await c.click('Hear '+names[conv.person]);await c.persisted(async()=>(await c.leaf()).heard);for(const i of [1,2]){await c.click('Hear reply model '+i);await c.persisted(async()=>(await c.leaf()).models.length>=i);}assert((await c.leaf()).models.includes(coastalArrivalTurn(before).answer));turnModels.push({chapter:id,variant,promptAndBothModelsActuallyEnded:true});const heard=await c.leaf();await check(conv.id,completion);await c.changed(heard);await c.close();}
  else if(action==='work'){
   completion='finite-work';const crate=before.phase==='first-work'?'one':'two';if(!before.work.held){await c.at('arrivalquay','quay-crate-'+crate);await c.click('Collect the '+(crate==='one'?'first':'second')+' labelled crate');}else{const to=COASTAL_ARRIVAL_DESTINATIONS[crate==='one'?before.original:before.current];await c.at(to.map,to.object);await c.click('Place the carried crate on this delivery bench');}await c.changed(before);const actual=await c.leaf();assert.equal(actual.work.tasks.length,before.work.tasks.length+1);assert.equal(actual.original,before.original);assert.equal(actual.current,before.current);assert.equal(['one','two'].filter(id=>coastalArrivalCargoLocation(actual.work,id)==='held').length,actual.work.held?1:0);work.push({chapter:id,variant,task:actual.work.tasks.at(-1),actualPublicFiniteWork:true});await c.close();
  }else if(action==='reading'){
   completion=strategy;const r=coastalArrivalReadings(before).find(r=>({'arrival-reading':'arrival','first-reading':'first-delivery','correction-reading':'correction','second-reading':'second-delivery'})[id]===r.id);await c.at(r.map,r.object);for(const i of [1,2]){await c.click('Hear reading model '+i);await c.persisted(async()=>(await c.leaf()).readingModels[r.id]?.length>=i);}const heard=await c.leaf();await check('reading',completion);await c.changed(heard);await c.close();
  }else if(action==='meet'){
   const meet={'find-sailor':['arrivalquay','quayadilsailor'],'find-keeper':['quaywarehouse','quaybasmakeeper'],'find-clerk':['receiptroom','quayfadilclerk'],'find-recipient':[coastalArrivalRecipient(before).map,coastalArrivalRecipient(before).person],'find-mentor':['harbourlookout','quayaminmentor'],'find-coordinator':['harbourarrival','quayhudacoordinator']}[before.phase];assert(meet);await c.at(meet[0],meet[1],true);await c.click('Speak to '+names[meet[1]]);await c.changed(before);await c.close();
  }else if(action==='manifest'){
   await c.at('arrivalquay','quay-original-manifest-card');await c.click('Check the two crates and original destination');await c.changed(before);await c.close();assert.equal((await c.leaf()).work.tasks.length,before.work.tasks.length);
  }else if(action==='return'){
   await c.at('harbourlookout','quayaminmentor',true);await c.click('Visit '+names.quayaminmentor+' again');await c.changed(before);await c.close();assert((await c.leaf()).returns.includes('mentor'));
  }else if(action==='personal'){
   await c.at('harbourlookout','quayaminmentor',true);await c.click('Remember my preference to recount');await c.changed(before);await c.close();assert.equal((await c.leaf()).personal,'recount');
  }
  await isolation(earlier,checks);const actual=await c.leaf();chapters.push({id,variant,actualPublicPreset:true,pose:coastalArrivalDemoPose(id,variant),initialPhase:before.phase,finalPhase:actual.phase,action,completion});await c.page.screenshot({path:out+'/chapter-'+variant+'-'+id+'.png'});
 }
 assert.equal(chapters.length,Object.keys(COASTAL_ARRIVAL_DEMO_MOMENTS).length*2);
 // Two continuous public assistance routes exercise actual skip/reveal closures and carry stages.
 for(const variant of ['warehouse-first','court-first']){
  await reset();await c.at('harbourarrival','quayhudacoordinator',true);await c.dialog().getByLabel('Arrival account',{exact:true}).selectOption(variant);const initial=await c.leaf();await c.click('Ask about the arrival');await c.changed(initial);const steps=[];
  for(let n=0;n<60;n++){
   const s=await c.leaf();if(s.phase==='reported'&&s.readings.length===4)break;const conv=coastalArrivalConversation(s);let skip;
   if(conv){await c.at(conv.map,conv.person,true);skip=conv.id;}
   else if(s.phase==='check-manifest'){await c.at('arrivalquay','quay-original-manifest-card');skip='manifest-check';}
   else if(['first-work','second-work'].includes(s.phase)){await c.at('arrivalquay','quay-cargo-rack');skip=s.phase==='first-work'?'first-delivery':'second-delivery';}
   else if(s.phase==='reported'){const r=coastalArrivalReadings(s)[0];await c.at(r.map,r.object);skip='reading';}
   else{const meet={'find-sailor':['arrivalquay','quayadilsailor'],'find-keeper':['quaywarehouse','quaybasmakeeper'],'find-clerk':['receiptroom','quayfadilclerk'],'find-recipient':[coastalArrivalRecipient(s).map,coastalArrivalRecipient(s).person],'find-mentor':['harbourlookout','quayaminmentor'],'find-coordinator':['harbourarrival','quayhudacoordinator']}[s.phase];assert(meet,'Continuous public authored phase '+s.phase);await c.at(meet[0],meet[1],true);await c.click('Speak to '+names[meet[1]]);await c.changed(s);await c.close();steps.push({phase:s.phase,actualPublicMeet:true});continue;}
   const completion=n%2?'reveal':'skip';await check(skip,completion);await c.changed(s);await c.close();steps.push({phase:s.phase,check:skip,completion});await isolation(earlier,checks);
  }
  const held=await c.leaf();assert.equal(held.phase,'reported');assert.equal(held.readings.length,4);assert.equal(held.work.tasks.length,4);assert(held.retainedOld);assert.equal(coastalArrivalCargoLocation(held.work,'one'),held.original);assert.equal(coastalArrivalCargoLocation(held.work,'two'),held.current);continuous.push({variant,steps,explicitDemoBypasses:true,actualTwoCrateConsequences:true});
 }
 // Exact contextual diagrams and word voices through NativeWord, with explicit demo checks.
 for(const[id]of Object.entries(COASTAL_ARRIVAL_WORDS)){const map=Object.keys(COASTAL_ARRIVAL_STUDIES).find(m=>COASTAL_ARRIVAL_STUDIES[m].words.includes(id));await c.at(map,'quay-study:'+map+'-card');await c.dialog().locator('[data-coastal-study-word="'+id+'"]').click();assert.equal(await c.dialog().locator('[data-word-context="'+id+'"]').textContent(),WORDS[id].teachingContext);const before=await c.page.evaluate(()=>JSON.parse(sessionStorage.getItem('coastalArrival-real-media-ends')||'[]').length);await c.click('Hear the word');await c.persisted(async()=>c.page.evaluate(({before,file})=>JSON.parse(sessionStorage.getItem('coastalArrival-real-media-ends')||'[]').slice(before).some(r=>r.ended&&r.src.endsWith('/'+file)),{before,file:bindings[id].file}));if(study.length%2){await c.click('Reveal answer');await c.click('Continue after reveal');}else await c.click('Skip practice');study.push({id,map,dictionaryForm:WORDS[id].ar,context:WORDS[id].teachingContext,actualNativeWordDemo:true,actualWordEnd:true});await c.close();await isolation(earlier,checks);}
 const retained=structuredClone(await c.state());await c.page.reload();await c.ready(retained.demo.opening.map);assert.deepEqual((await c.state()).oasisJourney,retained.oasisJourney);const backup=await c.exportRestore('actual-coastal-arrival-public-demo-backup.json',retained);await isolation(earlier,checks);
 const travel=[];for(const map of [...Object.keys(COASTAL_ARRIVAL_IDS),'sheltercourt','counciltent','mountainscholarroom']){await c.close();await c.world.travel(map);await c.ready(map);assert.deepEqual((await c.state()).oasisJourney,retained.oasisJourney);travel.push(map);}await c.page.reload();await c.ready('mountainscholarroom');assert.deepEqual((await c.state()).oasisJourney,retained.oasisJourney);
 await c.at('harbourlookout','quayaminmentor',true);await c.click('Try the Arrival Quay word trial');await c.click('Complete this trial for the demo');await c.persisted(async()=>(await c.opening()).facts.coastalArrivalPassed===true);await c.close();await isolation(earlier,checks);
 await reset();await isolation(earlier,checks);assert.equal((await c.opening()).facts.coastalArrivalPassed,undefined);for(const id of Object.keys((await c.state()).demo.completedChecks))assert(!id.startsWith('coastalArrival:'));
 assert.equal((await c.state()).demo.profile,profile);return {profile,actualPublicSupportSelection:true,chapters,continuous,study,turnModels,work,arbitraryTravel:travel,actualPublicBackup:{path:backup.path,sha256:backup.sha256},scopedResetPreservesEarlier:true,normalLocalAndIndexedDbExact:true,actualChapterCount:chapters.length,actualDemoTrialCompletion:true,noNormalWordLeaf:true,demoLearning:false};
}
