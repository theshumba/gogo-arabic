import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { freshOpeningLearning } from '../src/data/opening/learning.js';
import { NATIVE_WORDS as WORDS,NATIVE_LETTERS as LETTERS } from '../src/data/oasis/roadCurriculum.js';
import { freshOasisJourney } from '../src/data/oasis/journey.js';
import { buildBackup } from '../src/services/saveManager.js';
import { openingBrowser } from './opening-browser-helpers.mjs';
import { SCHOLARS_STUDY,SCHOLARS_DISTRICT } from '../src/data/oasis/scholarsCurriculum.js';
import { OPENING_PLACEMENTS } from '../src/data/opening/placements.js';
const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3131',profile=process.env.GOGO_PROFILE||'beginner',out=`/tmp/gogo-scholars-trial-${profile}`;
await fs.mkdir(out,{recursive:true});
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true}}),page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
page.setDefaultTimeout(20000);page.on('pageerror',(e) => errors.push(e.message));
await page.addInitScript(() => {
  Date.now=() => Number(sessionStorage.getItem('quarter-clock')||1700000000000);
  if(window.AudioContext)window.AudioContext.prototype.resume=() => Promise.resolve();
  HTMLMediaElement.prototype.play=function(){if(sessionStorage.getItem('quarter-audio-fail')&&this.src.includes(sessionStorage.getItem('quarter-audio-fail')))return Promise.reject(new Error('Disposable failed label'));setTimeout(() => this.dispatchEvent(new Event('ended')),5);return Promise.resolve();};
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
async function learnCore(id) {
  await click('Learn this word');await click('Hear the word');await click('Choose the word');const q=dialog().locator('[data-opening-question]');await q.waitFor();
  const mode=await q.getAttribute('data-modality');if(mode==='listen')await q.getByRole('button',{name:'Hear the question',exact:true}).click();await q.getByRole('button',{name:mode==='read'?WORDS[id].ar:WORDS[id].en,exact:true}).click();await q.getByRole('button',{name:'Continue',exact:true}).click();await click('Continue');
  if(await dialog().getByRole('button',{name:'Hear this letter',exact:true}).count()){const step=LETTERS.find((l) => l.word===id);await click('Hear this letter');await click(step.letter);await click('Continue');}
}


async function learn(id,name=WORDS[id].en){await click(name);await learnCore(id);}
async function walkTo(target) {
  const from=(await h.sceneState()).map,queue=[[from,[]]],seen=new Set([from]);let path;
  while(queue.length){const [map,steps]=queue.shift();if(map===target){path=steps;break;}for(const door of OPENING_PLACEMENTS.maps[map].interactions.filter((o)=>o.warp)){if(!seen.has(door.warp.to)){seen.add(door.warp.to);queue.push([door.warp.to,[...steps,{id:door.id,to:door.warp.to}]]);}}}
  assert.ok(path,`Connected path ${from} to ${target}`);for(const step of path){await approach(step.id);await ready(step.to);}
}
async function study(map,ids){await walkTo(map);await approach(`notes:${map}`);await moment();for(const id of ids)await learn(id);await close();}

async function question(){const q=page.locator('[data-opening-question]');await q.waitFor();const id=await q.getAttribute('data-opening-question'),modality=await q.getAttribute('data-modality');assert.equal(modality,profile==='beginner'?'listen':'read');if(modality==='listen')await q.getByRole('button',{name:'Hear the question',exact:true}).click();await q.getByRole('button',{name:modality==='read'?WORDS[id].ar:WORDS[id].en,exact:true}).click();await q.getByRole('button',{name:'Continue',exact:true}).click();return id;}
async function frames(){const result=[];for(let i=0;i<4;i++){result.push(await page.evaluate(()=>{const scene=window.__OPENING_GAME__.scene.getScene('OpeningScene'),sprite=scene.map.sprites.find((p)=>p.objectId==='garden-gazelle');return Number(scene.objectArts.get(sprite.id).frame.name);}));await page.waitForTimeout(700);}return result;}
async function trial(){await walkTo('ibrahimlibrary');await approach('ibrahim',true);await moment();await click('Try the Scholars’ Quarter word trial');}
try {
  await page.goto(`${base}/?mode=normal`);await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable Quarter learner');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready('bedroom');
  await importFixture(false);await approach('scholars-path');await moment();assert.equal((await state()).opening.map,'souksquare');await close();await importFixture(true);
  await study('kuttab',SCHOLARS_STUDY.kuttab.words);await study('ibrahimlibrary',['dhahab','maktaba','bir','khubz']);await study('scholarscourtyard',SCHOLARS_STUDY.scholarscourtyard.words);await study('ibrahimlibrary',['ard']);await study('schoolgarden',['nakhla']);await study('scholarhome',['bayt']);await study('writingroom',['waraqa','taht']);
  assert.equal(SCHOLARS_DISTRICT.words.length,20);assert.equal(Object.values((await state()).opening.words).filter((w)=>w.taughtAt).length,19);
  await trial();await dialog().getByText('19 of 20 words taught. 0 strong in independent review.',{exact:true}).waitFor();assert.equal(await dialog().getByRole('button',{name:'Start calm Quarter trial',exact:true}).count(),0);await close();
  await walkTo('schoolgarden');await approach('garden-gazelle');await moment();await page.screenshot({path:`${out}/gazelle-word-phone.png`});
  await page.evaluate(()=>sessionStorage.setItem('quarter-audio-fail','ghazal'));await click('Hear the word');await dialog().getByText(/model voice could not play/).waitFor();assert.equal((await state()).opening.words.ghazal?.heardAt,undefined);await page.evaluate(()=>sessionStorage.removeItem('quarter-audio-fail'));
  await learnCore('ghazal');const letters=(await state()).opening.letters;assert.equal(Boolean(letters['غ']?.recognized),profile==='beginner');
  for(const id of SCHOLARS_DISTRICT.words)assert.ok((await state()).opening.words[id]?.taughtAt,id);console.log(`${profile}: all twenty Quarter words taught; final garden letter ${profile==='beginner'?'practised':'not granted by reading support'}`);
  const motion=await frames();assert.ok(new Set(motion).size>1,`Gazelle pose changes: ${motion}`);await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(100);assert.ok((await frames()).every((frame)=>frame===0));await page.emulateMedia({reducedMotion:'no-preference'});await page.screenshot({path:`${out}/gazelle-world-phone.png`});
  await walkTo('kuttab');await approach('letter-board');await moment();await dialog().getByText(`${profile==='beginner'?28:0} of 28 letters found through letter practice. Hamza and ta marbuta are separate discoveries.`,{exact:true}).waitFor();await page.screenshot({path:`${out}/completed-letter-board-phone.png`});await close();
  await trial();await dialog().getByText('20 of 20 words taught. 0 strong in independent review.',{exact:true}).waitFor();assert.equal(await dialog().getByRole('button',{name:'Start calm Quarter trial',exact:true}).count(),0);await close();
  await page.evaluate(()=>sessionStorage.setItem('quarter-clock',String(Date.now()+120000)));await page.getByRole('button',{name:'Word book',exact:true}).click();
  for(const id of SCHOLARS_DISTRICT.words){const row=page.getByRole('dialog',{name:'Opening word book'}).locator('div > div').filter({has:page.locator('span[lang="ar"]',{hasText:WORDS[id].ar})}).last();await row.getByRole('button',{name:'Practise from memory',exact:true}).click();assert.equal(await question(),id);await page.getByRole('button',{name:'Word book',exact:true}).click();}
  await page.getByRole('dialog',{name:'Opening word book'}).getByRole('button',{name:'Close',exact:true}).click();await trial();await click('Start calm Quarter trial');
  for(let i=0;i<20;i++){if(i===7){await flush();await page.reload();await ready('ibrahimlibrary');await moment();assert.equal((await state()).opening.trial.district,'scholars');assert.equal((await state()).opening.trial.index,7);}await question();}
  assert.equal((await state()).opening.facts.scholarsPassed,true);assert.equal((await state()).opening.trialHistory.filter((t)=>t.district==='scholars').length,1);await page.screenshot({path:`${out}/quarter-trial-phone.png`});await close();await flush();await page.reload();await ready('ibrahimlibrary');assert.equal((await state()).opening.facts.scholarsPassed,true);await trial();await dialog().getByText(/The Quarter word trial is complete/).waitFor();await click('Continue');assert.equal((await state()).opening.trialHistory.filter((t)=>t.district==='scholars').length,1);
  const normal=await h.normalSave();await page.goto(`${base}/opening?mode=demo`);await ready('bedroom');const demoWords=structuredClone((await state()).opening.words);await travel('schoolgarden');await ready('schoolgarden');await approach('garden-gazelle');await moment();await click('Skip practice');await dialog().getByText('One new letter',{exact:true}).waitFor();await click('Reveal answer');await dialog().getByText('غ: ghayn',{exact:true}).waitFor();await click('Continue after reveal');assert.ok((await state()).demo.completedChecks['scholars:letter:غ']);assert.deepEqual((await state()).opening.words,demoWords);assert.deepEqual(await h.normalSave(),normal);
  await travel('ibrahimlibrary');await ready('ibrahimlibrary');await approach('ibrahim',true);await moment();await click('Try the Scholars’ Quarter word trial');await click('Complete this trial for the demo');assert.equal((await state()).demo.opening.facts.scholarsPassed,true);assert.equal((await state()).demo.opening.facts.soukPassed,undefined);assert.deepEqual((await scholars()).attempts,[]);assert.deepEqual((await scholars()).townRecords.attempts,[]);
  await flush();await page.reload();await ready('ibrahimlibrary');assert.equal((await state()).demo.opening.facts.scholarsPassed,true);await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset this Scholars’ Quarter',exact:true}).click();await ready('scholarscourtyard');assert.equal((await state()).demo.opening.facts.scholarsPassed,undefined);assert.equal((await state()).demo.completedChecks['scholars:letter:غ'],undefined);assert.deepEqual(await h.normalSave(),normal);
  await page.route('**/assets/opening/scholars-gazelle.png',(r)=>r.abort());await page.reload();await page.getByText(/Opening art could not load/).waitFor();await page.getByRole('button',{name:'Return to the campaign',exact:true}).click();await page.getByRole('button',{name:'Open menu',exact:true}).waitFor();assert.deepEqual(errors,[]);
  const result={browser:'Firefox',profile,viewport:{width:390,height:844},explicitEarlierFoundationBackupFixture:true,freshTitleEntryBeforeFixture:true,actualSoukFactGate:true,twentyActualQuarterWordLessons:true,actualGardenAnimalEncounter:true,originalFourPoseAnimalAndReducedMotion:true,failedGazelleVoiceDoesNotGrantHearing:true,beginnerActualTwentyEightAlphabetLetters:profile==='beginner',readingProfileDoesNotGrantLetterPractice:profile==='reader',nineteenWordsCannotStartTrial:true,newFsrsCardsCannotStartTrial:true,twentyWordBookRecallsInPractisedModality:true,perfectCalmTwentyWordQuarterTrial:true,reloadAfterSevenTrialAnswers:true,trialRestoreOpensOwnLibrarian:true,rememberedTrialAndNoDuplicateHistory:true,arbitraryDemoWordAndGhaynSkipWithoutEarlierFoundations:true,arbitraryDemoTrialSkipWithoutEarlierSoukFacts:true,demoReloadAndScopedReset:true,normalLocalStorageAndIndexedDBUnchangedThroughDemoControls:true,failedNewArtReturnsToCampaign:true,controlledReviewClockAndMediaEnds:true,humanDurationUnfamiliarTransferAndSpeechAssessment:false,animalOwnerAndNativeLanguageAudioReview:'pending',errors};await fs.writeFile(`${out}/result.json`,JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}catch(e){await page.screenshot({path:`${out}/failure.png`}).catch(()=>{});console.error('Quarter trial journey failed:',e.message,errors,await h.sceneState().catch(()=>null));throw e;}finally{await browser.close();}
