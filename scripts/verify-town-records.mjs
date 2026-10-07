import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { freshOpeningLearning } from '../src/data/opening/learning.js';
import { NATIVE_WORDS as WORDS,NATIVE_LETTERS as LETTERS } from '../src/data/oasis/roadCurriculum.js';
import { SCHOLARS_QURAN } from '../src/data/oasis/scholarsQuran.js';
import { freshOasisJourney } from '../src/data/oasis/journey.js';
import { CATALOGUE_LABELS } from '../src/data/oasis/scholars.js';
import { buildBackup } from '../src/services/saveManager.js';
import { openingBrowser } from './opening-browser-helpers.mjs';
import { SCHOLARS_STUDY,SCHOLARS_DISTRICT } from '../src/data/oasis/scholarsCurriculum.js';
import { RECORD_LINES,RECORD_TALK,TOWN_RECORDS } from '../src/data/oasis/townRecords.js';
import { OPENING_PLACEMENTS } from '../src/data/opening/placements.js';
const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3131',profile=process.env.GOGO_PROFILE||'beginner',out=`/tmp/gogo-town-records-${profile}`;
await fs.mkdir(out,{recursive:true});
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true}}),page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
page.setDefaultTimeout(20000);page.on('pageerror',(e) => errors.push(e.message));
await page.addInitScript(() => {
  Date.now=() => 1700000000000;
  if(window.AudioContext)window.AudioContext.prototype.resume=() => Promise.resolve();
  HTMLMediaElement.prototype.play=function(){if(sessionStorage.getItem('town-audio-fail')&&this.src.includes(sessionStorage.getItem('town-audio-fail')))return Promise.reject(new Error('Disposable failed label'));setTimeout(() => this.dispatchEvent(new Event('ended')),5);return Promise.resolve();};
  Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{getUserMedia:() => Promise.reject(new DOMException('Disposable microphone denial','NotAllowedError'))}});
});
const h=openingBrowser(page),{state,flush,approach,moment,close,travel}=h,dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=(name)=>dialog().getByRole('button',{name,exact:true}).click(),scholars=async()=>(await state()).oasisJourney.scholars;
const ready=async(map)=>{await h.ready(map);await page.waitForTimeout(100);await page.evaluate(()=>{window.__OPENING_GAME__.scene.getScene('OpeningScene').nextReviewAt=Infinity;});};
async function importFixture(passed) {
  await page.goto(`${base}/game?mode=normal`);await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();
  const j=freshOasisJourney();delete j.scholars.townRecords;
  const opening={...freshOpeningLearning(),started:true,profile,map:'souksquare',position:{x:30,y:31,dir:'down'},facts:{delivered:true,roadOpen:true,grovesPassed:true,springPassed:true,...(passed?{soukPassed:true}:{})},letters:profile==='beginner'?Object.fromEntries(LETTERS.slice(0,24).map((l) => [l.letter,{recognized:true,practice:'explicit-earlier-foundation-fixture'}])):{}};
  await page.getByLabel('Choose a backup file to restore').setInputFiles({name:'explicit-earlier-foundations.json',mimeType:'application/json',buffer:Buffer.from(buildBackup({...await state(),opening,oasisJourney:j}))});
  await page.waitForURL((url) => /\/(game|opening)$/.test(url.pathname));await page.goto(`${base}/opening?mode=normal`);await ready('souksquare');
}
async function learn(id,name=WORDS[id].en) {
  await click(name);await click('Learn this word');await click('Hear the word');await click('Choose the word');const q=dialog().locator('[data-opening-question]');await q.waitFor();
  const mode=await q.getAttribute('data-modality');if(mode==='listen')await q.getByRole('button',{name:'Hear the question',exact:true}).click();await q.getByRole('button',{name:mode==='read'?WORDS[id].ar:WORDS[id].en,exact:true}).click();await q.getByRole('button',{name:'Continue',exact:true}).click();await click('Continue');
  if(await dialog().getByRole('button',{name:'Hear this letter',exact:true}).count()){const step=LETTERS.find((l) => l.word===id);await click('Hear this letter');await click(step.letter);await click('Continue');}
}

const records=async()=>(await scholars()).townRecords;
const pages=()=>page.evaluate(()=>window.__OPENING_GAME__.scene.getScene('OpeningScene').map.sprites.filter((p)=>p.objectId.startsWith('record-page:')).map((p)=>({asset:p.asset,support:p.supportId})));
async function walkTo(target) {
  const from=(await h.sceneState()).map,queue=[[from,[]]],seen=new Set([from]);let path;
  while(queue.length){const [map,steps]=queue.shift();if(map===target){path=steps;break;}for(const door of OPENING_PLACEMENTS.maps[map].interactions.filter((o)=>o.warp)){if(!seen.has(door.warp.to)){seen.add(door.warp.to);queue.push([door.warp.to,[...steps,{id:door.id,to:door.warp.to}]]);}}}
  assert.ok(path,`Connected path ${from} to ${target}`);for(const step of path){await approach(step.id);await ready(step.to);}
}
async function study(map,ids){await walkTo(map);await approach(`notes:${map}`);await moment();for(const id of ids)await learn(id);await close();}
async function openTalk(){await walkTo('kuttab');await approach('samira',true);await moment();await click('Prepare paper for the town records');}
try {
  await page.goto(`${base}/?mode=normal`);await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable town reader');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready('bedroom');
  await importFixture(false);await approach('scholars-path');await moment();assert.equal((await state()).opening.map,'souksquare');await close();
  await importFixture(true);assert.equal((await records()).phase,'idle');await walkTo('writingroom');assert.deepEqual(await pages(),[]);await approach('record-desk:well');await moment();await dialog().getByText('Ask Samira in the school for paper. The library stairs lead back to these desks.',{exact:true}).waitFor();await close();
  await study('kuttab',SCHOLARS_STUDY.kuttab.words);await study('ibrahimlibrary',['dhahab','maktaba','bir','khubz']);await study('scholarscourtyard',SCHOLARS_STUDY.scholarscourtyard.words);await study('ibrahimlibrary',['ard']);await study('schoolgarden',['nakhla','ghazal']);await study('scholarhome',['bayt']);await study('writingroom',['waraqa','taht']);
  assert.equal(SCHOLARS_DISTRICT.words.length,20);for(const id of SCHOLARS_DISTRICT.words)assert.ok((await state()).opening.words[id]?.taughtAt);console.log(`${profile}: twenty actual Quarter study words taught`);
  await openTalk();await learn('shukran','Learn thank you');await click('Ask Samira for paper');const learning=structuredClone((await state()).opening);
  await page.evaluate(()=>sessionStorage.setItem('town-audio-fail','recordsNeed'));await click('Hear Samira');await dialog().getByText(/model voice could not play/).waitFor();assert.equal((await records()).heard,false);await page.evaluate(()=>sessionStorage.removeItem('town-audio-fail'));
  for(const [index,spec] of RECORD_TALK.entries()) {
    await click('Hear Samira');await page.waitForFunction(()=>window.__GOGO_STORE__.getState().oasisJourney.scholars.townRecords.heard);
    if(profile==='reader'){await dialog().getByLabel('Write the familiar reply.').fill((RECORD_LINES[spec.answer]||WORDS[spec.answer]).ar.replace(/[\u064B-\u065F]/g,''));if(index===0)await page.screenshot({path:`${out}/written-request-phone.png`});}
    else {
      if(index===0){await page.evaluate(()=>sessionStorage.setItem('town-audio-fail','recordsPen'));await click('Hear reply 1');await dialog().getByText(/model voice could not play/).waitFor();assert.equal((await records()).supported,false);await page.evaluate(()=>sessionStorage.removeItem('town-audio-fail'));}
      for(const [i] of spec.choices.entries())await click(`Hear reply ${i+1}`);
      if(index===0){await click(RECORD_LINES.recordsPen.ar);assert.equal((await records()).turn,0);}
    }
    if(index===2){await page.evaluate(()=>sessionStorage.setItem('town-audio-fail','recordsInstruction'));await click(profile==='reader'?'Use my written reply':RECORD_LINES.recordsRepeat.ar);await dialog().getByText(/model voice could not play/).waitFor();assert.equal((await records()).turn,2);assert.equal((await records()).repetitions,0);await page.evaluate(()=>sessionStorage.removeItem('town-audio-fail'));}
    await click(profile==='reader'?'Use my written reply':(RECORD_LINES[spec.answer]||WORDS[spec.answer]).ar);await page.waitForFunction((turn)=>window.__GOGO_STORE__.getState().oasisJourney.scholars.townRecords.turn===turn,index+1);
    if(index===0){await click('Practise the previous reply');await click('Record my voice');await dialog().getByText(/microphone is unavailable/).waitFor();await click('Continue');}
    if(index===1){await close();await flush();await page.reload();await ready('kuttab');assert.equal((await records()).turn,2);await openTalk();}
  }
  await close();assert.equal((await records()).phase,'searching');assert.equal((await records()).repetitions,1);await walkTo('writingroom');assert.equal((await pages()).length,3);console.log(`${profile}: four-turn paper exchange and actual clarification callback complete`);
  for(const [index,spec] of TOWN_RECORDS.entries()) {
    await walkTo(spec.map);await approach(`town-record:${spec.id}`);await moment();await click('Read this place word');await page.waitForFunction((id)=>window.__GOGO_STORE__.getState().oasisJourney.scholars.townRecords.observed.includes(id),spec.id);await close();
    await walkTo('writingroom');await approach(`record-desk:${spec.id}`);await moment();
    if(profile==='reader'){await dialog().getByLabel('Write the familiar place word.').fill(WORDS[spec.word].ar.replace(/[\u064B-\u065F]/g,''));if(index===0)await page.screenshot({path:`${out}/written-place-phone.png`});await click('Use my written place word');}
    else{await click('Show place choices');if(index===0){await click(WORDS.suq.ar);assert.equal((await records()).confirmed.length,0);}await click(WORDS[spec.word].ar);}
    await close();assert.equal((await records()).confirmed.includes(spec.id),true);
    if(index===0){await flush();await page.reload();await ready('writingroom');assert.equal((await records()).confirmed.length,1);assert.equal((await pages()).filter((p)=>p.asset==='scholars-record-well').length,1);}
  }
  assert.equal((await records()).phase,'ready');assert.ok((await pages()).every((p)=>p.support.startsWith('record-desk:')));await page.screenshot({path:`${out}/records-ready-phone.png`});await walkTo('ibrahimlibrary');await approach('ibrahim',true);await moment();await click('Tell Ibrahim the town records are written');await dialog().getByText('Ibrahim remembers the three town records: water at the well, bread at the market and pens at the school.',{exact:true}).waitFor();await close();const count=(await records()).attempts.length;await flush();await page.reload();await ready('ibrahimlibrary');assert.equal((await records()).phase,'reported');assert.equal((await records()).attempts.length,count);assert.deepEqual((await scholars()).labels,[]);
  assert.deepEqual((await state()).opening.words,learning.words);assert.deepEqual((await state()).opening.letters,learning.letters);assert.deepEqual((await state()).opening.facts,learning.facts);if(profile==='reader')assert.equal((await records()).attempts.filter((a)=>a.mode==='written'&&!a.supported).length,7);console.log(`${profile}: three observed records, paper props, reload and librarian memory complete`);
  await flush();const normal=await h.normalSave();await page.goto(`${base}/opening?mode=demo`);await ready('bedroom');await travel('writingroom');await ready('writingroom');await approach('record-desk:school');await moment();await click('Skip practice');assert.equal((await records()).phase,'ready');assert.deepEqual((await records()).attempts,[]);assert.deepEqual((await scholars()).labels,[]);
  await travel('ibrahimlibrary');await ready('ibrahimlibrary');await approach('ibrahim',true);await moment();await click('Tell Ibrahim the town records are written');await close();await flush();await page.reload();await ready('ibrahimlibrary');assert.equal((await records()).phase,'reported');await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset this Scholars’ Quarter',exact:true}).click();await ready('scholarscourtyard');assert.equal((await records()).phase,'idle');
  await travel('village');await ready('village');await approach('town-record:well');await moment();await click('Reveal answer');await click('Continue after reveal');assert.deepEqual((await records()).observed,['well']);assert.equal((await records()).phase,'searching');await travel('kuttab');await ready('kuttab');await approach('samira',true);await moment();await click('Prepare paper for the town records');await click('Skip practice');assert.deepEqual((await records()).observed,['well']);await travel('writingroom');await ready('writingroom');await approach('record-desk:market');await moment();await click('Reveal answer');await click('Continue after reveal');assert.equal((await records()).phase,'ready');assert.deepEqual((await records()).attempts,[]);assert.deepEqual(await h.normalSave(),normal);
  await page.route('**/assets/opening/scholars-record-market.png',(r)=>r.abort());await page.reload();await page.getByText(/Opening art could not load/).waitFor();await page.getByRole('button',{name:'Return to the campaign',exact:true}).click();await page.getByRole('button',{name:'Open menu',exact:true}).waitFor();assert.deepEqual(errors,[]);
  const result={browser:'Firefox',profile,viewport:{width:390,height:844},explicitEarlierFoundationBackupFixture:true,oldScholarsLeafDefaultsTownRecords:true,freshTitleEntryBeforeFixture:true,actualSoukFactGate:true,sixQuarterPlacesThroughNormalWalking:true,twentyActualQuarterWordLessonsAndReusedThanksLesson:true,quarterTrialNotExercisedByThisRecordJourney:true,fourTurnPaperRequestWithFollowUpAndActualRepeatedInstruction:true,failedPromptOrModelDoesNotAdvanceOrGiveHelp:true,failedClarificationReplayDoesNotAdvance:true,partialTalkAndRecordReload:true,allThreeActualPlacesObservedBeforeWriting:true,threeVisibleSupportedPaperToCompletedRecordProps:true,sevenCanonicalRepliesWrittenBeforeHelp:profile==='reader',wrongBeginnerReplyAndPlaceAreFixable:profile==='beginner',microphoneDenialContinues:true,rememberedLibrarianReturnWithoutDuplicateAttempts:true,catalogueWordsLettersFactsAndMasteryUnchangedByRecordStory:true,arbitraryDemoPaperSiteRevealWritingSkipReportReloadAndScopedReset:true,normalLocalStorageAndIndexedDBUnchangedThroughDemoControls:true,failedNewArtReturnsToCampaign:true,controlledModelEndsAndClock:true,unfamiliarTransferAssessedSpeechOrMeasuredLearning:false,nativeLanguageAudioAndOwnerSceneReview:'pending',errors};await fs.writeFile(`${out}/result.json`,JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}catch(e){await page.screenshot({path:`${out}/failure.png`}).catch(()=>{});console.error('Town records journey failed:',e.message,errors,await h.sceneState().catch(()=>null));throw e;}finally{await browser.close();}
