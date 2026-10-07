import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { DISTRICT, LETTERS } from '../experiments/five/shared/data.js';
import { NATIVE_WORDS } from '../src/data/oasis/roadCurriculum.js';
import { GROVE_DISTRICT, GROVE_NUMBERS } from '../src/data/oasis/groveCurriculum.js';
import { GROVE_ARTICLES, GROVE_REPLIES, GROVE_TALK } from '../src/data/oasis/groveReading.js';
import { openingBrowser } from './opening-browser-helpers.mjs';
const profile = process.env.GOGO_PROFILE || 'beginner'; assert.ok(['beginner','reader'].includes(profile));
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131', output = `/tmp/gogo-palm-groves-${profile}`;
await fs.mkdir(output, { recursive: true });
const browser = await firefox.launch({ headless: true }), page = await browser.newPage({ viewport: { width: 390, height: 844 } });
page.setDefaultTimeout(30000); const errors = []; page.on('pageerror', (error) => errors.push(error.message));
const source = { space: 'village', x: 20, y: 10, dir: 'right', flags: { metMum: true, gotErrand: true, hasBread: true, gaveBread: true, tariqOpen: true, greetedFatima: true }, carrying: null, level: profile === 'beginner' ? 'new' : 'reads', words: Object.fromEntries(DISTRICT.words.map((id) => [id,'learned'])), letters: profile === 'beginner' ? Object.fromEntries(LETTERS.map(({ letter }) => [letter,'learned'])) : {}, strong: {}, how: Object.fromEntries(DISTRICT.words.map((id) => [id,profile === 'beginner' ? 'listen' : 'read'])), due: {} };
await page.addInitScript((source) => {
  Date.now = () => Number(sessionStorage.getItem('groves-review-clock') || 1700000000000);
  if (window.AudioContext) window.AudioContext.prototype.resume = () => Promise.resolve();
  HTMLMediaElement.prototype.play = function () {
    const missing = sessionStorage.getItem('groves-fail-model');
    if (missing && this.src.includes(missing)) { sessionStorage.removeItem('groves-fail-model'); setTimeout(() => this.dispatchEvent(new Event('error')),5); }
    else setTimeout(() => this.dispatchEvent(new Event('ended')),5);
    return Promise.resolve();
  };
  Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: () => Promise.reject(new DOMException('Disposable denial simulation', 'NotAllowedError')) } });
  if (!localStorage.getItem('gogo-five-learning-v1-pixel')) localStorage.setItem('gogo-five-learning-v1-pixel',JSON.stringify(source));
}, source);
const h = openingBrowser(page), { state, flush, approach, moment, travel, close, normalSave } = h;
const ready = async (map) => { await h.ready(map); await page.evaluate(() => { window.__OPENING_GAME__.scene.getScene('OpeningScene').nextReviewAt = Infinity; }); };
const dialog = () => page.getByRole('dialog',{ name:'Opening moment' });
const click = (name) => dialog().getByRole('button',{ name,exact:true }).click();
const chooseTalk = (meaning) => dialog().getByRole('button').filter({ has:page.getByText(`Choose ${meaning}`,{ exact:true }) }).click();
const g = async () => (await state()).oasisJourney.groves;
const continueVisit = () => click('Continue');
async function lesson(id) {
  await click('Hear the word'); await click('Choose the word');
  if (profile === 'beginner') await click('Hear the question');
  await dialog().locator(`[data-opening-question="${id}"]`).getByRole('button',{ name:profile === 'beginner' ? NATIVE_WORDS[id].en : NATIVE_WORDS[id].ar,exact:true }).click();
  await click('Continue'); await click('Continue');
}
async function letter(shape) {
  if (profile !== 'beginner') return;
  await click('Hear this letter'); await click(shape); await click('Continue');
  assert.equal((await state()).opening.letters[shape].recognized,true);
}
async function wordBook(id, review = false) {
  await page.getByRole('button',{ name:'Word book',exact:true }).click();
  const row = page.getByRole('dialog',{ name:'Opening word book' }).locator('div').filter({ has:page.locator('span[lang="ar"]').filter({ hasText:NATIVE_WORDS[id].ar }) });
  // Select the exact word row, excluding the containing list.
  await row.filter({ has:page.getByRole('button',{ name:review ? 'Practise from memory' : 'Look and practise',exact:true }) }).last().getByRole('button',{ name:review ? 'Practise from memory' : 'Look and practise',exact:true }).click();
}
try {
  await page.goto(`${base}/?mode=normal`); await page.getByRole('button',{ name:'Play normally',exact:true }).click();
  await page.getByPlaceholder('Enter name').fill('Groves learner'); await page.getByRole('button',{ name:'Begin your Arabic learning journey',exact:true }).click(); await ready('bedroom');
  await page.getByRole('button',{ name:'Word book',exact:true }).click(); await page.getByRole('button',{ name:'Bring over an original opening',exact:true }).click();
  await page.getByRole('button',{ name:'DS pixel save',exact:true }).click(); await page.getByRole('button',{ name:'Use this opening save',exact:true }).click(); await ready('village');
  const baseline = await state(); console.log('Imported original opening fixture');
  await approach('workyard-path'); await ready('backlanes'); await approach('salma-house:door:23'); await ready('salmahome');
  await approach('visitors-table'); await moment(); await click('Hear the complete prompt'); await click('Choose And upon you peace'); await continueVisit();
  await click('Hear the complete prompt'); await click('Choose water');
  await click('Hear a model offering'); await click('Choose Here you are'); await continueVisit();
  await click('Hear the complete prompt'); await click('Finish the visit'); await continueVisit();
  await approach('jaddah',true); await moment(); await click('Remember the ring in my journal'); assert.equal((await g()).request,true); console.log('Host visit and ring request complete');
  await page.getByRole('button',{ name:'Word book',exact:true }).click(); await page.getByRole('heading',{ name:'Your journal',exact:true }).waitFor(); await page.getByRole('dialog',{ name:'Opening word book' }).getByRole('button',{ name:'Close',exact:true }).click();
  await approach('mat'); await ready('backlanes');
  await approach('well'); await moment(); await click('Draw a jug of water'); await click('Continue');
  await approach('worktable'); await moment(); await click('Hear what Yasmin needs'); await click('Hear the request'); await click('Give the water'); await click('Continue');
  await page.waitForFunction(() => window.__GOGO_STORE__.getState().oasisLife.town.stock.bread >= 3);
  await approach('bread-counter'); await moment(); await click('Collect three loaves'); await click('Continue');
  await approach('stall'); await moment(); await click('Hear what Hassan needs'); await click('Hear the request'); await click('Give the bread'); await click('Continue');
  console.log('Bread order delivered'); await approach('groves-path'); await ready('northroad'); await approach('gate-straw'); await moment(); await click('Learn the word for straw'); await lesson('tibn'); await letter('ن');
  await approach('grove-gate'); await ready('groveentry'); await approach('farm-path'); await ready('datefarm');
  await approach('watering-gate'); await moment(); assert.equal((await g()).watered,false); assert.ok(await dialog().getByText(/branch is dry/).count()); await close();
  await approach('seedling'); await moment(); await click('Learn this word'); await lesson('nabta'); await letter('ة');
  await approach('farm-palm:0'); await moment(); await click('Learn this word'); await lesson('nakhla'); await letter('ل');
  await approach('palm-label'); await moment(); assert.ok(await dialog().getByText(/Meet palm, dates and sand/).count()); await close();
  await approach('shelter-path'); await ready('groveshelter'); await approach('lost-ring'); await moment(); await click('Learn this word'); await lesson('khatam');
  if (profile === 'beginner') { await flush(); await page.reload(); await ready('groveshelter'); await wordBook('khatam'); await moment(); await click('Look at one new letter'); await letter('م'); }
  assert.equal((await g()).ring,'carried'); console.log('Ring found');
  await approach('farm-return'); await ready('datefarm'); await approach('grove-return'); await ready('groveentry'); await approach('channel-path'); await ready('grovechannel');
  await approach('sluice'); await moment(); await click('Clear the sluice together'); await click('Continue'); assert.equal((await state()).oasisLife.town.channelRepaired,true);
  await approach('grove-path'); await ready('groveentry'); await approach('farm-path'); await ready('datefarm');
  await approach('watering-gate'); await moment(); await click('Open the watering gate'); assert.equal((await g()).watered,true);
  await page.waitForFunction(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').map.groundState === 'wet');
  await approach('order-basket'); await moment(); await click('Look at the word for dates'); await click('Learn this word'); await lesson('tamr'); await letter('ر');
  await approach('farm-sand'); await moment(); await click('Learn this word'); await lesson('raml');
  const wordsBeforeStudy = (await state()).opening.words;
  for (const [index, [object, id]] of [['palm-label','nakhla'],['dates-label','tamr'],['sand-label','raml']].entries()) {
    await approach(object); await moment();
    assert.equal(await dialog().getByRole('button',{ name:NATIVE_WORDS[id].ar,exact:true }).count(),0);
    assert.equal(await dialog().locator(`[data-grove-label="${id}"] img`).count(),3);
    if (index === 0) {
      await click(NATIVE_WORDS.tamr.en); assert.ok(!(await g()).reading.labels.includes(id));
      await click('Hear the label'); await page.screenshot({ path:`${output}/normal-label-phone.png` }); await close(); await flush(); await page.reload(); await ready('datefarm'); await approach(object); await moment();
    }
    await click(NATIVE_WORDS[id].en); await close();
  }
  assert.deepEqual((await g()).reading.labels,['nakhla','tamr','raml']); assert.deepEqual((await state()).opening.words,wordsBeforeStudy);
  await approach('grove-return'); await ready('groveentry'); await approach('farm-hut:door:23'); await ready('farmerhut'); await approach('number-notes'); await moment();
  for (const id of GROVE_NUMBERS) { await dialog().getByRole('button').filter({ has:page.getByText(NATIVE_WORDS[id].en,{ exact:true }) }).click(); await lesson(id); }
  await close();
  await flush(); await page.reload(); await ready('farmerhut');
  console.log('Counting notes taught'); const learned = await state(); assert.ok(GROVE_NUMBERS.every((id) => learned.opening.words[id].taughtAt));
  await approach('article-board'); await moment();
  for (const [index, item] of GROVE_ARTICLES.entries()) {
    await click('Hear the noun');
    if (index === 1) { await close(); await flush(); await page.reload(); await ready('farmerhut'); await approach('article-board'); await moment(); assert.deepEqual((await g()).reading.articleHeard,['noun']); }
    await click('Hear the definite form');
    if (index === 0) await page.screenshot({ path:`${output}/normal-article-phone.png` });
    if (index === 0) { await click(NATIVE_WORDS[item.id].ar); assert.equal((await g()).reading.articleIndex,0); }
    await click(item.ar);
  }
  await close(); assert.equal((await g()).reading.articleIndex,3);
  await approach('article-board'); await moment(); assert.ok(await dialog().getByText(/You studied/).count()); await close();
  await approach('farmer-exit'); await ready('groveentry'); await approach('farm-path'); await ready('datefarm'); await approach('order-basket'); await moment(); await click('Talk to Omar about the order');
  const wordsBeforeTalk = (await state()).opening.words;
  for (let index = 0; index < 4; index++) {
    const turn = GROVE_TALK[index];
    if (index === 3) {
      await close(); await flush(); await page.reload(); await ready('datefarm'); await approach('order-basket'); await moment(); await click('Talk to Omar about the order'); assert.equal((await g()).reading.talkStage,3);
      await page.evaluate(() => sessionStorage.setItem('groves-fail-model','grove_countDates.wav')); await click('Hear Omar’s complete prompt');
      await dialog().getByText('The model voice could not play.',{ exact:true }).waitFor(); assert.equal((await g()).reading.talkHeard,false);
    }
    await click('Hear Omar’s complete prompt');
    if (index === 3) { if (profile === 'beginner') await click('Show the prompt and meaning'); await page.screenshot({ path:`${output}/normal-clarification-phone.png` }); }
    if (index === 1) { await chooseTalk('water'); assert.equal((await g()).reading.talkStage,1); }
    await chooseTalk(GROVE_REPLIES[turn.answer].en);
    if (['yes','whatDo','repeat'].includes(turn.answer)) {
      if (index === 3) { await click('Record my voice'); await dialog().getByText('The microphone is unavailable. You can say it to yourself and continue.',{ exact:true }).waitFor(); }
      await click('Continue');
    }
  }
  await click('Return to the counting bench'); assert.deepEqual((await state()).opening.words,wordsBeforeTalk); assert.deepEqual((await g()).reading.recorded,{}); await click('Begin the order');
  const wordsBeforeCount = (await state()).opening.words;
  await click('Hear Omar’s quantity'); const repeatedTarget = (await g()).harvest.order[0]; await click('Ask Omar to repeat');
  await page.waitForFunction(() => window.__GOGO_STORE__.getState().oasisJourney.groves.reading.repetitions === 1);
  assert.equal((await g()).harvest.order[0],repeatedTarget); assert.equal((await g()).reading.repetitions,1);
  await click('Show Omar the basket'); assert.equal((await g()).harvest.index,0); assert.equal((await g()).attempts[0].correct,false);
  await click('Add a date'); await close(); await flush(); await page.reload(); await ready('datefarm'); await approach('order-basket'); await moment(); assert.equal((await g()).harvest.filled,1);
  for (let index = 0; index < 10; index++) {
    const harvest = (await g()).harvest, target = harvest.order[harvest.index];
    await click('Hear Omar’s quantity'); for (let n = harvest.filled; n < target; n++) await click('Add a date');
    await click('Show Omar the basket'); assert.equal((await g()).harvest.index,index + 1);
  }
  await click('Take the counted basket'); assert.deepEqual((await state()).opening.words,wordsBeforeCount);
  await page.waitForFunction(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').harvestArt.visible); await page.screenshot({ path:`${output}/normal-carry-phone.png` });
  await approach('grove-return'); await ready('groveentry'); await approach('farm-store:door:37'); await ready('datestore'); await approach('order-shelf'); await moment(); await click('Place the basket on the shelf');
  await approach('order-shelf'); await moment(); await close(); assert.equal((await g()).harvest.delivered,true); assert.equal((await g()).attempts.length,11);
  await flush(); await page.reload(); await ready('datestore'); await page.waitForFunction(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').map.sprites.some((p) => p.objectId === 'finished-basket'));
  await approach('store-exit'); await ready('groveentry'); await approach('workyard-road'); await ready('backlanes'); await approach('salma-house:door:23'); await ready('salmahome'); await approach('jaddah',true); await moment(); await click('Return Jaddah’s ring');
  await approach('jaddah',true); await moment(); await click('Hear Jaddah’s thanks'); await close(); assert.equal((await g()).ring,'returned');
  await page.waitForFunction(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').map.sprites.some((p) => p.objectId === 'returned-ring'));
  await page.screenshot({ path:`${output}/normal-returned-ring-phone.png` });
  // Delayed review clock is test controlled; every answer still uses the real word-book question.
  await page.evaluate(() => sessionStorage.setItem('groves-review-clock','1700000100000'));
  for (const id of GROVE_DISTRICT.words) {
    await wordBook(id,true); await moment(); if (profile === 'beginner') await click('Hear the question');
    await dialog().locator(`[data-opening-question="${id}"]`).getByRole('button',{ name:profile === 'beginner' ? NATIVE_WORDS[id].en : NATIVE_WORDS[id].ar,exact:true }).click(); await click('Continue');
  }
  await approach('mat'); await ready('backlanes'); await approach('groves-path'); await ready('northroad'); await approach('grove-gate'); await ready('groveentry'); await approach('farm-path'); await ready('datefarm'); await approach('omar',true); await moment(); await click('Talk about the Groves trial'); await click('Start calm Groves trial');
  for (let index = 0; index < 20; index++) {
    const id = (await state()).opening.trial.words[index]; if (profile === 'beginner') await click('Hear the question');
    await dialog().locator(`[data-opening-question="${id}"]`).getByRole('button',{ name:profile === 'beginner' ? NATIVE_WORDS[id].en : NATIVE_WORDS[id].ar,exact:true }).click(); await click('Continue');
    if (index === 6) { await close(); await flush(); await page.reload(); await ready('datefarm'); await moment(); assert.equal((await state()).opening.trial.index,7); }
  }
  await click('Continue'); const normal = await state(); assert.equal(normal.opening.facts.grovesPassed,true); assert.equal(normal.opening.trialHistory.filter((t) => t.district === 'groves').length,1);
  if (profile === 'reader') assert.deepEqual(normal.opening.letters,{});
  assert.equal(await page.evaluate(() => localStorage.getItem('gogo-five-learning-v1-pixel')),JSON.stringify(source));
  for (const key of ['player','alphabet','vocabulary','quests']) if (baseline[key]) assert.deepEqual(normal[key],baseline[key]);
  await flush(); const normalSnapshot = await normalSave(); console.log('Normal Groves story, quantity work, letters and calm trial complete');
  await page.goto(`${base}/opening?mode=demo`); await ready('bedroom'); const facts = (await state()).demo.opening.facts;
  for (const map of ['datefarm','groveshelter','farmerhut','datestore']) { await travel(map); assert.deepEqual((await state()).demo.opening.facts,facts); assert.equal((await g()).harvest.delivered,false); }
  await travel('farmerhut'); await approach('article-board'); await moment(); await click('Reveal answer'); await click('Continue after reveal'); assert.equal((await g()).reading.articleIndex,3);
  await travel('datefarm');
  for (const object of ['palm-label','dates-label','sand-label']) { await approach(object); await moment(); await click('Skip practice'); }
  await approach('order-basket'); await moment(); await click('Talk to Omar about the order'); await click('Skip practice'); await close();
  assert.equal((await g()).reading.talkStage,4); assert.equal((await g()).reading.labels.length,3); assert.deepEqual((await g()).reading.attempts,[]); assert.deepEqual((await state()).opening.words,{}); assert.equal((await state()).oasisLife.town.channelRepaired,false);
  await travel('datestore'); await approach('order-shelf'); await moment(); await click('Reveal answer'); await click('Continue after reveal'); assert.equal((await g()).harvest.delivered,true); assert.equal((await state()).oasisLife.town.channelRepaired,false);
  await travel('datefarm'); await approach('watering-gate'); await moment(); await click('Skip practice'); assert.equal((await g()).watered,true);
  await approach('seedling'); await moment(); await click('Skip practice'); assert.equal((await g()).seedlingSeen,true); assert.ok(!Object.keys((await state()).demo.completedChecks).some((key) => key.startsWith('groves:letter:')));
  await travel('groveshelter'); await approach('lost-ring'); await moment(); await click('Skip practice'); assert.equal((await g()).ring,'carried');
  await travel('salmahome'); await approach('visitors-table'); await moment(); await click('Skip practice'); await approach('jaddah',true); await moment(); await click('Return Jaddah’s ring'); assert.equal((await g()).ring,'returned');
  await travel('farmerhut'); await approach('number-notes'); await moment(); await click('Skip practice');
  await approach('trial-notes'); await moment(); await click('Complete this trial for the demo'); assert.equal((await state()).demo.opening.facts.grovesPassed,true);
  const beforeReset = await state(); await page.evaluate(() => window.__GOGO_STORE__.dispatch({ type:'demo/completeDemoCheck',payload:'reading:groves-sentinel' }));
  await page.getByRole('button',{ name:'Explore the opening',exact:true }).click(); await page.getByRole('button',{ name:'Freeze time',exact:true }).click();
  const frozenBefore = await state(); await page.getByRole('button',{ name:'Reset these Groves',exact:true }).click(); await ready('datefarm');
  assert.equal((await g()).ring,'missing'); assert.equal((await g()).harvest.delivered,false); assert.deepEqual((await g()).attempts,[]);
  assert.deepEqual((await g()).reading,{ articleIndex:0, articleHeard:[], articleSupported:false, labels:[], talkStage:0, talkHeard:false, talkSupported:false, repetitions:0, attempts:[], recorded:{} });
  assert.deepEqual((await state()).oasisJourney.road,beforeReset.oasisJourney.road); assert.deepEqual((await state()).villageLife,beforeReset.villageLife); assert.deepEqual((await state()).oasisLife,frozenBefore.oasisLife); assert.deepEqual((await state()).demo.opening.facts,facts);
  assert.ok((await state()).demo.completedChecks['reading:groves-sentinel']); assert.ok(!Object.keys((await state()).demo.completedChecks).some((id) => id.startsWith('groves:')));
  await travel('datefarm'); await approach('order-basket'); await moment(); await click('Skip practice'); assert.equal((await g()).harvest.carried,true); await travel('datestore'); await approach('order-shelf'); await moment(); await click('Place the basket on the shelf'); assert.equal((await g()).harvest.delivered,true);
  await flush(); assert.deepEqual(await normalSave(),normalSnapshot); assert.deepEqual(errors,[]);
  const result = { browser:'Firefox', viewport:[390,844], profile, normalFromExplicitCompletedOriginalFixture:true, realPriorHostVisit:true, journalRequestAndReturn:true, realBreadWorkAndChannelRepair:true, dryGateRefusedThenWatered:true, oneUnknownLetters:profile === 'beginner' ? ['ن','ة','ل','م','ر'] : [], ringReloadBeforeLetter:profile === 'beginner' ? true : null, contextualLabelsRefusedBeforeWordsAndShapes:true, labelAnswerTask:"Arabic label to pictures/meanings", threeContextualLabels:true, wrongLabelAndReload:true, threeMoonArticleExamples:true, bothFormsHeardAndMidStudyReload:true, fourTurnRequestFollowupClarification:true, wrongReplyRetained:true, failedPromptDoesNotUnlockReply:true, dialogueReloadBeforeClarification:true, microphoneDenial:'simulated getUserMedia rejection, no real microphone/device assessment', repeatedSameQuantity:true, studyAndDialogueDidNotStrengthenWords:true, boundedStudyAttempts:normal.oasisJourney.groves.reading.attempts.length, tenNumbersTaughtInPrimaryModality:true, wrongCountRetained:true, halfBasketReload:true, realFiniteCountAttempts:normal.oasisJourney.groves.attempts.length, countDidNotStrengthenWords:true, carriedNativeBasketAndStoredOnce:true, delayedWordBookRecall:'test controlled clock, real UI questions', perfectTwentyWordCalmTrial:true, reloadMidTrial:true, normalSourceAndLegacyPreserved:true, arbitraryDemoTravelWithoutFacts:true, demoStudyWithoutEarlierFactsOrEvidence:true, arbitraryStoreDeliveryWithoutEarlierWork:true, skipThenNormalConsequences:true, scopedResetAndNoDemoAttempts:true, normalStorageUnchangedThroughDemo:true, storyAudio:'mocked end/error events; not audio-quality evidence', errors };
  await fs.writeFile(`${output}/result.json`,JSON.stringify(result,null,2)+'\n'); console.log(JSON.stringify(result));
} catch (error) { await page.screenshot({ path:`${output}/failure.png` }).catch(() => {}); console.error('Groves journey failed:',error.message,await h.sceneState().catch(() => null),await g().catch(() => null),errors); throw error; }
finally { await browser.close(); }
