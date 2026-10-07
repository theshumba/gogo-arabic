import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { SOUK_TALK,SOUK_LINES,SOUK_SHOP_WORDS } from '../src/data/oasis/souk.js';
import { SOUK_DISTRICT,SOUK_STUDY } from '../src/data/oasis/soukCurriculum.js';
import { freshOpeningLearning } from '../src/data/opening/learning.js';
import { NATIVE_WORDS as WORDS,NATIVE_LETTERS as LETTERS } from '../src/data/oasis/roadCurriculum.js';
import { freshOasisJourney } from '../src/data/oasis/journey.js';
import { buildBackup } from '../src/services/saveManager.js';
import { openingBrowser } from './opening-browser-helpers.mjs';
const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3131',profile=process.env.GOGO_PROFILE||'beginner',out=`/tmp/gogo-souk-${profile}`;
await fs.mkdir(out,{recursive:true});assert.ok(['beginner','reader'].includes(profile));
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true}}),page=await browser.newPage({viewport:{width:390,height:844}});
page.setDefaultTimeout(20000);const errors=[];page.on('pageerror',(e)=>errors.push(e.message));
await page.addInitScript(()=>{
  Date.now=()=>Number(sessionStorage.getItem('souk-clock')||1700000000000);
  if(window.AudioContext)window.AudioContext.prototype.resume=()=>Promise.resolve();
  HTMLMediaElement.prototype.play=function(){if(sessionStorage.getItem('souk-fail')&&this.src.includes('soukFive.wav'))return Promise.reject(new Error('Disposable quote failure'));setTimeout(()=>this.dispatchEvent(new Event('ended')),5);return Promise.resolve();};
  Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{getUserMedia:()=>Promise.reject(new DOMException('Disposable microphone denial','NotAllowedError'))}});
});
const h=openingBrowser(page),{state,flush,approach,moment,close,travel}=h,dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=(name)=>dialog().getByRole('button',{name,exact:true}).click(),souk=async()=>(await state()).oasisJourney.souk;
const ready=async(map)=>{await h.ready(map);await page.waitForTimeout(100);await page.evaluate(()=>{window.__OPENING_GAME__.scene.getScene('OpeningScene').nextReviewAt=Infinity;});};
async function importFixture(facts,map='datefarm'){
  await page.goto(`${base}/game?mode=normal`);await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();
  const o={...freshOpeningLearning(),started:true,profile,facts:{delivered:true,roadOpen:true,...facts},map,position:{x:19,y:5,dir:'up'},letters:profile==='beginner'?Object.fromEntries(LETTERS.filter((l)=>!['س','ش','ع','د','ه','ص'].includes(l.letter)).map((l)=>[l.letter,{recognized:true}])):{}};
  const saved={...(await state()),opening:o,oasisJourney:freshOasisJourney()};
  await page.getByLabel('Choose a backup file to restore').setInputFiles({name:'explicit-earlier-district-fixture.json',mimeType:'application/json',buffer:Buffer.from(buildBackup(saved))});
  await page.waitForURL((url)=>/\/(game|opening)$/.test(url.pathname));
  if(new URL(page.url()).pathname.endsWith('/game'))await page.getByRole('button',{name:'Open menu',exact:true}).waitFor();
  await page.goto(`${base}/opening?mode=normal`);await ready(map);
}
async function answerQuestion(wrong=false){const q=page.locator('[data-opening-question]');await q.waitFor();const id=await q.getAttribute('data-opening-question'),modality=await q.getAttribute('data-modality');if(modality==='listen')await q.getByRole('button',{name:'Hear the question',exact:true}).click();const wanted=modality==='read'?WORDS[id].ar:WORDS[id].en;if(wrong)await q.locator('button').filter({has:page.locator('[lang="ar"], img')}).filter({hasNotText:wanted}).first().click();else await q.getByRole('button',{name:wanted,exact:true}).click();await q.getByRole('button',{name:'Continue',exact:true}).click();return id;}
async function learn(id,button=`Learn ${WORDS[id].en}`){await click(button);await click('Learn this word');await click('Hear the word');await click('Choose the word');assert.equal(await answerQuestion(),id);await click('Continue');if(await dialog().getByRole('button',{name:'Hear this letter',exact:true}).count()){const step=LETTERS.find((l)=>l.word===id);await click('Hear this letter');await click(step.letter);await click('Continue');}}
async function learnMissing(ids){for(const id of ids)if(!(await state()).opening.words[id]?.taughtAt)await learn(id);}
async function craft(map,id,kind,words,sequence){await approach(id,true);await moment();await learnMissing(words);for(const target of sequence){await click(`Hear the ${kind==='weave'?'next colour':'needed object'}`);await click(WORDS[target].en);}await close();}
try{
  await page.goto(`${base}/?mode=normal`);await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable Souk learner');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready('bedroom');
  await importFixture({grovesPassed:true});await approach('souk-path');await moment();await dialog().getByText(/The Souk opens after/).waitFor();assert.equal((await state()).opening.map,'datefarm');await close();
  await importFixture({springPassed:true},'reedbanks');await approach('souk-path');await moment();await dialog().getByText(/The Souk opens after/).waitFor();assert.equal((await state()).opening.map,'reedbanks');await close();
  await importFixture({grovesPassed:true,springPassed:true});await approach('souk-path');await ready('souksquare');await approach('hassan',true);await moment();await click('Help the traders prepare the meal');await close();console.log(`${profile}: both-trial join reached`);
  await approach('produce-lane');await ready('producelane');await approach('zahra',true);await moment();await learnMissing(SOUK_SHOP_WORDS);await click('Talk about the price');
  for(const [index,t] of SOUK_TALK.entries()){
    await click('Hear Zahra');
    if(profile==='reader'&&t.writing){await dialog().getByLabel('Write a reply in Arabic, or hear the reply models below.').fill(SOUK_LINES[t.answer].ar.replace(/[\u064B-\u065F]/g,''));await click('Use my written reply');}
    else{
      for(const id of t.choices)await click(`Hear reply: ${(SOUK_LINES[id]||WORDS[id]).en}`);
      if(index===0){await click('Choose reply: thank you');assert.equal((await souk()).talkIndex,0);}
      if(index===1){await page.evaluate(()=>sessionStorage.setItem('souk-fail','1'));await click('Choose reply: Please repeat.');await dialog().getByText(/model voice could not play/).waitFor();assert.equal((await souk()).talkIndex,1);await page.evaluate(()=>sessionStorage.removeItem('souk-fail'));await flush();await page.reload();await ready('producelane');await approach('zahra',true);await moment();}
      await click(`Choose reply: ${(SOUK_LINES[t.answer]||WORDS[t.answer]).en}`);
    }
    await page.waitForFunction((index)=>window.__GOGO_STORE__.getState().oasisJourney.souk.talkIndex===index+1,index);
    if(SOUK_LINES[t.answer]){if(index===0){await click('Record my voice');await dialog().getByText(/microphone/).waitFor();}await click('Continue');}
  }
  assert.equal((await souk()).coins,2);await page.screenshot({path:`${out}/purchase-phone.png`});await close();await flush();await page.reload();await ready('producelane');assert.equal((await souk()).phase,'carrying');assert.equal(await page.evaluate(()=>window.__OPENING_GAME__.scene.getScene('OpeningScene').honeyArt.visible),true);await page.screenshot({path:`${out}/carried-purchase-phone.png`});await approach('zahra',true);await moment();await dialog().getByRole('heading',{name:'Zahra remembers the purchase',exact:true}).waitFor();await close();console.log(`${profile}: finite purchase complete`);
  await approach('fountain-return');await ready('souksquare');await approach('makers-lane');await ready('makerslane');await approach('smith-house:door:26');await ready('smithworkshop');await craft('smithworkshop','souksmith','key',['miftah','sabun'],['miftah']);
  await approach('smith-exit');await ready('makerslane');await approach('weaver-house:door:9');await ready('weaverworkshop');await craft('weaverworkshop','maryam','weave',['color_red','color_blue','khayt','qumash'],['color_red','color_blue','color_red']);await page.screenshot({path:`${out}/woven-cloth-phone.png`});
  await approach('weaver-exit');await ready('makerslane');await approach('fountain-return');await ready('souksquare');await approach('market-bakery:door:15');await ready('soukbakery');await craft('soukbakery','soukbaker','bake',['daqiq','sabun'],['daqiq']);assert.equal((await souk()).bake,'baking');
  const before=structuredClone((await state()).opening);await page.waitForFunction(()=>window.__GOGO_STORE__.getState().oasisJourney.souk.bake==='ready',undefined,{timeout:20000});
  await approach('bakery-exit');await ready('souksquare');await approach('yard-lane');await ready('soukyard');await approach('meal-table');await moment();for(const name of ['Place the honey jars','Lay the woven cloth','Place the bread'])await click(name);assert.equal((await souk()).complete,true);await close();await page.screenshot({path:`${out}/shared-meal-phone.png`});await flush();await page.reload();await ready('soukyard');assert.equal((await souk()).complete,true);assert.deepEqual((await state()).opening.words,before.words);assert.deepEqual((await state()).opening.letters,before.letters);assert.deepEqual((await state()).opening.facts,before.facts);console.log(`${profile}: shared meal persisted`);
  // Teach the remaining district words through their actual study notes.
  await approach('fountain-return');await ready('souksquare');await approach('notes:souksquare');await moment();for(const id of SOUK_STUDY.souksquare.words)if(!(await state()).opening.words[id]?.taughtAt)await learn(id,WORDS[id].en);await close();
  await approach('market-bakery:door:15');await ready('soukbakery');await approach('notes:soukbakery');await moment();for(const id of SOUK_STUDY.soukbakery.words)if(!(await state()).opening.words[id]?.taughtAt)await learn(id,WORDS[id].en);await close();await approach('bakery-exit');await ready('souksquare');
  await approach('inn-front:door:42');await ready('travellersinn');await approach('notes:travellersinn');await moment();await learn('dayf',WORDS.dayf.en);await close();await approach('inn-exit');await ready('souksquare');
  await approach('makers-lane');await ready('makerslane');await approach('smith-house:door:26');await ready('smithworkshop');await approach('notes:smithworkshop');await moment();for(const id of SOUK_STUDY.smithworkshop.words)if(!(await state()).opening.words[id]?.taughtAt)await learn(id,WORDS[id].en);await close();await approach('smith-exit');await ready('makerslane');await approach('weaver-house:door:9');await ready('weaverworkshop');await approach('notes:weaverworkshop');await moment();for(const id of SOUK_STUDY.weaverworkshop.words)if(!(await state()).opening.words[id]?.taughtAt)await learn(id,WORDS[id].en);await close();await approach('weaver-exit');await ready('makerslane');await approach('fountain-return');await ready('souksquare');
  await approach('produce-lane');await ready('producelane');await approach('notes:producelane');await moment();for(const id of SOUK_STUDY.producelane.words)if(!(await state()).opening.words[id]?.taughtAt)await learn(id,WORDS[id].en);await close();await approach('fountain-return');await ready('souksquare');
  await approach('hassan',true);await moment();await click('Try the Souk word trial');await dialog().getByText(/words taught/).waitFor();assert.equal(await dialog().getByRole('button',{name:'Start calm Souk trial',exact:true}).count(),0);await close();
  for(const id of SOUK_DISTRICT.words)assert.ok((await state()).opening.words[id]?.taughtAt,id);
  await page.evaluate(()=>sessionStorage.setItem('souk-clock',String(Date.now()+120000)));
  await page.getByRole('button',{name:'Word book',exact:true}).click();
  for(const id of SOUK_DISTRICT.words){const row=page.getByRole('dialog',{name:'Opening word book'}).locator('div > div').filter({has:page.locator('span[lang="ar"]',{hasText:WORDS[id].ar})}).last();await row.getByRole('button',{name:'Practise from memory',exact:true}).click();assert.equal(await answerQuestion(),id);await page.getByRole('button',{name:'Word book',exact:true}).click();}
  await page.getByRole('dialog',{name:'Opening word book'}).getByRole('button',{name:'Close',exact:true}).click();await approach('hassan',true);await moment();await click('Try the Souk word trial');await click('Start calm Souk trial');
  for(let i=0;i<20;i++){if(i===5){await flush();await page.reload();await ready('souksquare');await moment();}await answerQuestion();}
  assert.equal((await state()).opening.facts.soukPassed,true);await page.screenshot({path:`${out}/trial-phone.png`});await close();
  await flush();const normal=await h.normalSave();await page.goto(`${base}/opening?mode=demo`);await ready('bedroom');
  await travel('producelane');await approach('zahra',true);await moment();await click('Skip practice');assert.equal((await souk()).phase,'carrying');assert.deepEqual((await souk()).attempts,[]);
  await travel('weaverworkshop');await approach('maryam',true);await moment();await click('Skip practice');await travel('soukbakery');await approach('soukbaker',true);await moment();await click('Skip practice');await travel('soukyard');await approach('meal-table');await moment();for(const name of ['Place the honey jars','Lay the woven cloth','Place the bread'])await click(name);await close();assert.equal((await souk()).complete,true);
  await flush();await page.reload();await ready('soukyard');await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset this Souk',exact:true}).click();await ready('souksquare');assert.equal((await souk()).phase,'idle');assert.deepEqual((await souk()).attempts,[]);assert.deepEqual(await h.normalSave(),normal);assert.deepEqual(errors,[]);
  const result={browser:'Firefox',profile,viewport:{width:390,height:844},explicitEarlierDistrictBackupFixture:true,onlyOneTrialRefusesSouk:true,bothTrialsOpenSouk:true,actualRequiredWholeWordTeaching:true,sixTurnPriceQuantityAndThanks:true,failedActualRepeatDoesNotAdvance:profile==='beginner',actualRepeatedClarification:true,constrainedWrittenRepliesBeforeModels:profile==='reader',allTwentyDistrictWordsTaughtAndPerfectCalmTrialWithMidTrialReload:true,singleEightCoinDebit:true,carriedJarOrderVisibleAfterReload:true,purchaseReloadAndRemembered:true,repairedKeyThreeStripWeavingAndFiveMinuteBake:true,finiteSharedMealProjectionAndReload:true,storyDoesNotChangeWordsLettersOrTrialFacts:true,arbitraryDemoPurchaseCraftMealAndScopedReset:true,noFabricatedDemoAttempts:true,normalLocalStorageAndIndexedDBUnchanged:true,microphoneDenialContinues:true,modelEndsAndRecallClockControlled:true,nativeLanguageAudioAndSceneReview:'pending',trueUnfamiliarTransfer:false,assessedSpeech:false,errors};await fs.writeFile(`${out}/result.json`,JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}catch(e){await page.screenshot({path:`${out}/failure.png`}).catch(()=>{});console.error('Souk failed:',e.message,'Page errors:',errors,await h.sceneState().catch(()=>null));throw e;}finally{await browser.close();}
