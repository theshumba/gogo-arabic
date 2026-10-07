import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { freshOpeningLearning } from '../src/data/opening/learning.js';
import { NATIVE_WORDS as WORDS,NATIVE_LETTERS as LETTERS } from '../src/data/oasis/roadCurriculum.js';
import { freshOasisJourney } from '../src/data/oasis/journey.js';
import { MARKET_GOODS,MARKET_WORDS,MARKET_LINES,marketPrice } from '../src/data/oasis/soukMarket.js';
import { buildBackup } from '../src/services/saveManager.js';
import { openingBrowser } from './opening-browser-helpers.mjs';
const base=process.env.GOGO_BASE_URL||'http://127.0.0.1:3131',profile=process.env.GOGO_PROFILE||'beginner',out=`/tmp/gogo-souk-prices-${profile}`;
assert.ok(['beginner','reader'].includes(profile));await fs.mkdir(out,{recursive:true});
const browser=await firefox.launch({headless:true,firefoxUserPrefs:{'webgl.disabled':true}}),page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
page.setDefaultTimeout(20000);page.on('pageerror',(e)=>errors.push(e.message));
await page.addInitScript(()=>{
  Date.now=()=>1700000000000;
  if(window.AudioContext)window.AudioContext.prototype.resume=()=>Promise.resolve();
  HTMLMediaElement.prototype.play=function(){if(sessionStorage.getItem('price-fail')&&this.src.includes('marketQuote_'))return Promise.reject(new Error('Disposable quote failure'));setTimeout(()=>this.dispatchEvent(new Event('ended')),5);return Promise.resolve();};
  Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{getUserMedia:()=>Promise.reject(new DOMException('Disposable microphone denial','NotAllowedError'))}});
});
const h=openingBrowser(page),{state,flush,approach,moment,close,travel}=h,dialog=()=>page.getByRole('dialog',{name:'Opening moment'}),click=(name)=>dialog().getByRole('button',{name,exact:true}).click(),market=async()=>(await state()).oasisJourney.souk.market;
const ready=async(map)=>{await h.ready(map);await page.waitForTimeout(100);await page.evaluate(()=>{window.__OPENING_GAME__.scene.getScene('OpeningScene').nextReviewAt=Infinity;});};
async function importFixture(complete){
  await page.goto(`${base}/game?mode=normal`);await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.getByRole('button',{name:'Save / Load',exact:true}).click();
  const j=freshOasisJourney();if(complete)Object.assign(j.souk,{introduced:true,phase:'placed',talkIndex:6,coins:2,key:true,weave:3,bake:'placed',bakeReadyAt:1,honeyPlaced:true,clothPlaced:true,breadPlaced:true,complete:true});delete j.souk.market;
  const opening={...freshOpeningLearning(),started:true,profile,map:'spiceshop',position:{x:8,y:9,dir:'up'},facts:{delivered:true,roadOpen:true,grovesPassed:true,springPassed:true}};
  const saved={...(await state()),opening,oasisJourney:j};await page.getByLabel('Choose a backup file to restore').setInputFiles({name:'explicit-earlier-meal-fixture.json',mimeType:'application/json',buffer:Buffer.from(buildBackup(saved))});
  await page.waitForURL((url)=>/\/(game|opening)$/.test(url.pathname));if(new URL(page.url()).pathname.endsWith('/game'))await page.getByRole('button',{name:'Open menu',exact:true}).waitFor();
  await page.goto(`${base}/opening?mode=normal`);await ready('spiceshop');
}
async function learn(id){
  await click(`Learn ${WORDS[id].en}`);await click('Learn this word');await click('Hear the word');await click('Choose the word');const q=dialog().locator('[data-opening-question]');await q.waitFor();
  const mode=await q.getAttribute('data-modality');if(mode==='listen')await q.getByRole('button',{name:'Hear the question',exact:true}).click();await q.getByRole('button',{name:mode==='read'?WORDS[id].ar:WORDS[id].en,exact:true}).click();await q.getByRole('button',{name:'Continue',exact:true}).click();await click('Continue');
  if(await dialog().getByRole('button',{name:'Hear this letter',exact:true}).count()){const step=LETTERS.find((l)=>l.word===id);await click('Hear this letter');await click(step.letter);await click('Continue');}
}
async function cardSprites(){return page.evaluate(()=>window.__OPENING_GAME__.scene.getScene('OpeningScene').map.sprites.filter((p)=>p.objectId.startsWith('market-card:')).map((p)=>({asset:p.asset,on:p.supportId})));}
try{
  await page.goto(`${base}/?mode=normal`);await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Disposable price learner');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready('bedroom');
  await importFixture(false);await approach('soukspicer',true);await moment();await dialog().getByText('Prepare the travellers’ shared meal first. Afterwards, Yasir needs clear price cards beside these goods.',{exact:true}).waitFor();await close();
  await importFixture(true);assert.equal((await market()).stage,'idle');assert.equal((await state()).oasisJourney.souk.coins,2);
  await approach('soukspicer',true);await moment();await click('Check the price cards');
  await page.evaluate(()=>sessionStorage.setItem('price-fail','1'));await click('Ask Yasir the price');await dialog().getByText(/model voice could not play/).waitFor();assert.equal((await market()).heard.includes('asal'),false);await page.evaluate(()=>sessionStorage.removeItem('price-fail'));
  await click('Ask Yasir the price');await page.waitForFunction(()=>window.__GOGO_STORE__.getState().oasisJourney.souk.market.heard.includes('asal'));assert.equal(await dialog().getByRole('button',{name:'4 dirhams',exact:true}).isEnabled(),false);
  for(const id of MARKET_WORDS)await learn(id);const learning=structuredClone((await state()).opening);console.log(`${profile}: actual price words taught`);
  for(let round=0;round<3;round++){
    if(round){await approach('produce-front:door:27');await ready('spiceshop');await approach('soukspicer',true);await moment();await click('Check the next quotes');assert.equal((await market()).round,round);}
    for(const [index,good] of MARKET_GOODS.entries()){
      await click(WORDS[good].en);assert.equal(await dialog().getByText(MARKET_LINES[`marketQuote_${good}_${marketPrice(await market(),good)}`].en,{exact:true}).count(),0);
      await click('Ask Yasir the price');await page.waitForFunction((good)=>window.__GOGO_STORE__.getState().oasisJourney.souk.market.heard.includes(good),good);const amount=marketPrice(await market(),good);
      if(profile==='beginner'&&round===0&&index===0){await page.evaluate(()=>sessionStorage.setItem('price-fail','1'));await click('Ask Yasir to repeat');await dialog().getByText(/model voice could not play/).waitFor();assert.equal((await market()).repetitions.asal,0);await page.evaluate(()=>sessionStorage.removeItem('price-fail'));await click('Ask Yasir to repeat');await page.waitForFunction(()=>window.__GOGO_STORE__.getState().oasisJourney.souk.market.repetitions.asal===1);await click('5 dirhams');assert.equal((await market()).confirmed.includes(good),false);await click(`${amount} dirhams`);}
      else if(profile==='reader'){await dialog().getByLabel('Write the practised dirham reply.').fill(MARKET_LINES[`marketReply_${amount}`].ar.replace(/[\u064B-\u065F]/g,''));if(round===0&&index===0)await page.screenshot({path:`${out}/written-price-phone.png`});await click('Use my written price');}
      else await click(`${amount} dirhams`);
      assert.equal((await market()).confirmed.includes(good),true);
      if(round===0&&index===0){await click('Practise saying this price');await click('Record my voice');await dialog().getByText(/microphone/).waitFor();await click('Continue');await close();await flush();await page.reload();await ready('spiceshop');assert.equal((await market()).confirmed.length,1);assert.equal((await cardSprites()).filter((p)=>p.asset!=='souk-price-blank').length,1);await approach('soukspicer',true);await moment();}
    }
    assert.equal((await market()).stage,'ready');await close();await page.screenshot({path:`${out}/price-cards-${round}-phone.png`});assert.equal((await cardSprites()).every((p)=>p.on==='spice-counter'),true);
    await approach('spice-exit');await ready('souksquare');await approach('hassan',true);await moment();await click('Tell Hassan about the price cards');await dialog().getByText('Hassan remembers the clear price cards. Yasir has more quotes for a later visit.',{exact:true}).waitFor();await close();await flush();assert.equal((await market()).reports,round+1);console.log(`${profile}: quote set ${round+1} reported`);
  }
  assert.deepEqual((await state()).opening.words,learning.words);assert.deepEqual((await state()).opening.letters,learning.letters);assert.deepEqual((await state()).opening.facts,learning.facts);assert.equal((await state()).oasisJourney.souk.coins,2);
  const records=(await market()).attempts;assert.ok(records.every((a)=>!('text'in a)));if(profile==='reader')assert.equal(records.filter((a)=>a.mode==='written'&&!a.supported).length,9);
  await page.reload();await ready('souksquare');await approach('hassan',true);await moment();await dialog().getByText('Hassan remembers the clear price cards. Yasir has more quotes for a later visit.',{exact:true}).waitFor();await close();await flush();const normal=await h.normalSave();
  await page.goto(`${base}/opening?mode=demo`);await ready('bedroom');await travel('spiceshop');await page.waitForTimeout(100);await approach('soukspicer',true);await moment();await click('Skip practice');assert.equal((await market()).stage,'ready');assert.deepEqual((await market()).attempts,[]);assert.equal((await state()).oasisJourney.souk.complete,false);assert.equal((await state()).oasisJourney.souk.coins,10);
  await travel('souksquare');await page.waitForTimeout(100);await approach('hassan',true);await moment();await click('Tell Hassan about the price cards');await close();await travel('spiceshop');await page.waitForTimeout(100);await approach('soukspicer',true);await moment();await click('Check the next quotes');await click('Reveal answer');await click('Continue after reveal');assert.equal((await market()).round,1);assert.equal((await market()).stage,'ready');
  await flush();await page.reload();await ready('spiceshop');await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset this Souk',exact:true}).click();await ready('souksquare');assert.equal((await market()).stage,'idle');assert.deepEqual((await market()).attempts,[]);assert.deepEqual(await h.normalSave(),normal);
  await page.route('**/assets/opening/souk-price-8.png',(route)=>route.abort());await page.reload();await page.getByText(/Opening art could not load/).waitFor();await page.getByRole('button',{name:'Return to the campaign',exact:true}).click();await page.getByRole('button',{name:'Open menu',exact:true}).waitFor();assert.deepEqual(errors,[]);
  const result={browser:'Firefox',profile,viewport:{width:390,height:844},explicitEarlierMealBackupFixture:true,oldMealBackupDefaultsPriceLeaf:true,mealAndTaughtWordsGateNormalCards:true,actualNineWordTeaching:true,allNineGoodsPriceVariationsThroughWorldInteractions:true,quoteTextInitiallyHiddenForAllProfiles:true,failedQuoteDoesNotGiveFirstHearing:true,failedActualRepeatDoesNotCount:profile==='beginner',wrongThenCorrectSupportedChoice:profile==='beginner',nineWrittenPricesBeforeAnswerModels:profile==='reader',partialCardReloadAndRememberedReport:true,visibleSupportedCardVariants:true,threeReportsNoDuplicatePurchaseOrLearning:true,microphoneDenialContinues:true,arbitraryDemoSkipRevealReportReturnAndScopedReset:true,noFabricatedDemoAttemptsOrEarlierMeal:true,normalLocalStorageAndIndexedDBUnchanged:true,failedNewCardArtReturnsToDemoCampaign:true,controlledModelEndsAndClock:true,unfamiliarTransferOrAssessedSpeech:false,nativeLanguageAudioAndOwnerSceneReview:'pending',errors};await fs.writeFile(`${out}/result.json`,JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}catch(error){await page.screenshot({path:`${out}/failure.png`}).catch(()=>{});console.error('Price cards failed:',error.message,'Page errors:',errors,await h.sceneState().catch(()=>null));throw error;}finally{await browser.close();}
