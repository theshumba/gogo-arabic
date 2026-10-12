// Eight actual public demo presets and consequent actions. No normal learning or earned-page credit.
import assert from 'node:assert/strict';
import {PALACE_ENDING_DEMO_MOMENTS,palaceEndingDemoMoment} from '../src/data/oasis/palaceEndingDemo.js';
import {palaceEndingConversation,freshPalaceEnding} from '../src/data/oasis/palaceEnding.js';
import {palaceEndingRegistrationDemoPose} from '../src/data/oasis/PalaceEndingRegistrationBridge.js';

export async function runPalaceEndingRegistrationPublicJourney(page,h,{profile,out,exportRestore,reload,normalStores,normalSentinel}={}){
 const chapters=[],continuous=[];const tools=()=>page.getByRole('button',{name:'Explore the opening',exact:true}).click();
 const close=async()=>{if(await h.dialog().isVisible())await h.dialog().getByRole('button',{name:'Close',exact:true}).click();};
 await tools();await page.getByLabel('Learning support',{exact:true}).selectOption(profile);await close();
 const original=structuredClone(await h.state());
 async function isolation(){
  const root=await h.state();for(const[key,value]of Object.entries(original.oasisJourney))if(!['palaceEnding','campaign'].includes(key))assert.deepEqual(root.oasisJourney[key],value,key);
  for(const key of ['met','pages','arrivals'])assert.deepEqual(root.oasisJourney.campaign[key],original.oasisJourney.campaign[key]);
  assert.equal(root.opening,undefined);assert.equal(root.demo.opening.words,undefined);assert.deepEqual(await normalStores(),normalSentinel);
 }
 async function enter(chapter){
  await close();await tools();await page.getByRole('group',{name:'Palace ending demo moments',exact:true}).getByRole('button',{name:'Palace ending '+PALACE_ENDING_DEMO_MOMENTS[chapter].title,exact:true}).click();
  await h.ready(palaceEndingRegistrationDemoPose(chapter).map);assert.deepEqual(await h.leaf(),palaceEndingDemoMoment(chapter));
 }
 async function action(){
  const before=await h.leaf(),talk=palaceEndingConversation(before);let id,person=false,name;
  if(talk){id=talk.person;person=true;}else if(before.phase==='idle'||before.phase==='complete'){id='palaceEndingSakina';person=true;}
  else id={assemble:'palaceEnding-assembly-card',take:'palaceEnding-manuscript',place:'palaceEnding-presentation-table'}[before.phase];
  assert(id);await h.approach(id,person);
  if(before.phase==='idle'){await h.click('Begin the final recounting');await h.changed(before);name='actual-demo-start';}
  else if(before.phase==='complete'){await h.click('Return to the people and their work');await h.ready('palaceAudienceHomeward');name='actual-native-continuing-world-walk';}
  else if(talk){
   let old=await h.leaf();await h.click('Hear Sakina');await h.changed(old);await h.click('Show the meaning and reply models');
   for(const n of [1,2]){old=await h.leaf();await h.click('Hear reply model '+n);await h.changed(old);}
   await h.click('Reveal answer for this demo');await h.dialog().locator('[data-palace-ending-demo-reveal]').waitFor();old=await h.leaf();
   await h.click('Continue the '+before.phase+' ending moment in demo');await h.changed(old);name='actual-silent-model-reveal-and-labelled-demo-continuation';
  }else if(before.phase==='assemble'){
   for(const n of [1,2]){const old=await h.leaf();await h.click('Hear assembly model '+n);await h.changed(old);}
   const keep=h.dialog().getByLabel('Keep the original and correction',{exact:true});assert.equal(await keep.isChecked(),false);await keep.check();const old=await h.leaf();
   await h.dialog().locator('[data-palace-ending-assembly="peAssembly"]').click();await h.changed(old);name='actual-demo-existing-reference-assembly';
  }else{const old=await h.leaf();await h.click(before.phase==='take'?'Take the prepared manuscript':'Place the manuscript on this desk');await h.changed(old);name='actual-demo-single-manuscript-'+before.phase;}
  await close();await isolation();return name;
 }
 for(const chapter of Object.keys(PALACE_ENDING_DEMO_MOMENTS)){
  await enter(chapter);const next=await action();await page.screenshot({path:out+'/chapter-'+chapter+'.png'});
  chapters.push({id:chapter,actualPublicPreset:true,actualConsequentAction:true,action:next,normalEarnedPagesAdded:0,normalLearningEvidenceCreated:false});
 }
 await enter('idle');for(let n=0;n<10&&(await h.leaf()).phase!=='complete';n++)continuous.push(await action());assert.equal((await h.leaf()).phase,'complete');
 await action();const retained=structuredClone(await h.state());await reload(page);await h.ready(retained.demo.opening.map);assert.deepEqual((await h.state()).oasisJourney,retained.oasisJourney);
 const backup=await exportRestore('actual-palace-ending-public-demo-backup.json');await isolation();await tools();await page.getByRole('button',{name:'Reset Palace ending',exact:true}).click();await h.ready('palaceScholarRoom');
 assert.deepEqual(await h.leaf(),freshPalaceEnding());assert.equal((await h.state()).oasisJourney.campaign.ending,undefined);await isolation();
 return{profile,chapters,continuous,actualChapterCount:8,actualFiniteEndingDemoCompletion:true,actualReset:true,actualReload:true,normalLocalAndIndexedDbExact:true,normalLearningEvidenceCreated:false,normalEarnedPageCountAdded:0,actualPublicBackupReceipt:backup,speakingAssessed:false};
}
