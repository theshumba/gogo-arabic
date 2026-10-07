import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { DISTRICT, LETTERS as FIRST_LETTERS } from '../experiments/five/shared/data.js';
import { SPRING_DISTRICT, SPRING_STUDY } from '../src/data/oasis/springCurriculum.js';
import { NATIVE_WORDS as WORDS } from '../src/data/oasis/roadCurriculum.js';
import { openingBrowser } from './opening-browser-helpers.mjs';
const profile = process.env.GOGO_PROFILE || 'beginner', base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert.ok(['beginner','reader'].includes(profile));
const output = `/tmp/gogo-spring-learning-${profile}`; await fs.mkdir(output, { recursive: true });
const original = { space: 'village', x:20,y:10,dir:'right',flags:{ metMum:true,gotErrand:true,hasBread:true,gaveBread:true,tariqOpen:true },carrying:null,level:profile === 'beginner' ? 'new' : 'reads',words:Object.fromEntries(DISTRICT.words.map((id) => [id,'learned'])),letters:profile === 'beginner' ? Object.fromEntries(FIRST_LETTERS.map(({letter}) => [letter,'learned'])) : {},strong:{},how:Object.fromEntries(DISTRICT.words.map((id) => [id,profile === 'beginner' ? 'listen' : 'read'])),due:{} };
const browser = await firefox.launch({ headless:true, firefoxUserPrefs:{ 'webgl.disabled':true } }), page = await browser.newPage({ viewport:{ width:390,height:844 } });
page.setDefaultTimeout(20000); const errors = []; page.on('pageerror',(e) => errors.push(e.message));
await page.addInitScript((original) => {
  Date.now = () => Number(sessionStorage.getItem('spring-learning-clock') || 1700000000000);
  if (window.AudioContext) window.AudioContext.prototype.resume = () => Promise.resolve();
  HTMLMediaElement.prototype.play = function () { setTimeout(() => this.dispatchEvent(new Event('ended')),5); return Promise.resolve(); };
  Object.defineProperty(navigator,'mediaDevices',{ configurable:true,value:{ getUserMedia:() => Promise.reject(new DOMException('Disposable microphone denial','NotAllowedError')) } });
  if (!localStorage.getItem('gogo-five-learning-v1-pixel')) localStorage.setItem('gogo-five-learning-v1-pixel',JSON.stringify(original));
},original);
const h = openingBrowser(page), { state, flush, approach, moment, close, travel } = h;
const ready = async (map) => { await h.ready(map); await page.evaluate(() => { window.__OPENING_GAME__.scene.getScene('OpeningScene').nextReviewAt = Infinity; }); };
const dialog = () => page.getByRole('dialog',{ name:'Opening moment' }), click = (name) => dialog().getByRole('button',{ name,exact:true }).click();
const advance = () => page.evaluate(() => sessionStorage.setItem('spring-learning-clock',String(Date.now()+120000)));
async function answer(wrong = false) {
  const q = page.locator('[data-opening-question]'); await q.waitFor();
  const id = await q.getAttribute('data-opening-question'), modality = await q.getAttribute('data-modality');
  if (modality === 'listen') await q.getByRole('button',{ name:'Hear the question',exact:true }).click();
  const wanted = modality === 'read' ? WORDS[id].ar : WORDS[id].en;
  if (wrong) await q.locator('button').filter({ has: page.locator('[lang="ar"], img') }).filter({ hasNotText:wanted }).first().click();
  else await q.getByRole('button',{ name:wanted,exact:true }).click();
  await q.getByRole('button',{ name:'Continue',exact:true }).click(); return id;
}
async function learn(id) {
  await dialog().getByRole('button',{ name:new RegExp(`^(?:Sample \\d+: )?${WORDS[id].en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}`) }).click();
  await click('Learn this word'); await click('Hear the word'); await click('Choose the word'); assert.equal(await answer(),id);
  await click('Continue');
  if (await dialog().getByRole('button',{ name:'Hear this letter',exact:true }).count()) {
    assert.equal(id,'taht'); await click('Hear this letter'); await click('ح'); await click('Continue');
  }
}
async function study(map, marker) {
  await approach(marker); await moment();
  if (map === 'caveentry') await click('Study the words here');
  for (const id of SPRING_STUDY[map].words) await learn(id);
  await page.screenshot({ path:`${output}/${map}-study-phone.png` }); await close(); console.log(`${profile}: ${map} study complete`);
}
async function recall() {
  await page.getByRole('button',{ name:'Word book',exact:true }).click();
  for (const id of SPRING_DISTRICT.words) {
    const row = page.getByRole('dialog',{ name:'Opening word book' }).locator('div > div').filter({ has: page.locator('span[lang="ar"]',{ hasText:WORDS[id].ar }) }).last();
    await row.getByRole('button',{ name:'Practise from memory',exact:true }).click(); assert.equal(await answer(),id);
    await page.getByRole('button',{ name:'Word book',exact:true }).click();
  }
  await page.getByRole('dialog',{ name:'Opening word book' }).getByRole('button',{ name:'Close',exact:true }).click();
}
async function khadija() { await approach('khadija',true); await moment(); await click('Talk about the Spring trial'); }
try {
  await page.goto(`${base}/?mode=normal`); await page.getByRole('button',{ name:'Play normally',exact:true }).click(); await page.getByPlaceholder('Enter name').fill('Spring study learner'); await page.getByRole('button',{ name:'Begin your Arabic learning journey',exact:true }).click(); await ready('bedroom');
  await page.getByRole('button',{ name:'Word book',exact:true }).click(); await page.getByRole('button',{ name:'Bring over an original opening',exact:true }).click(); await page.getByRole('button',{ name:'DS pixel save',exact:true }).click(); await page.getByRole('button',{ name:'Use this opening save',exact:true }).click(); await ready('village');
  const imported = (await state()).opening;
  await approach('exit'); await ready('northroad'); await approach('grove-gate'); await ready('groveentry'); await approach('channel-path'); await ready('grovechannel'); await approach('spring-path'); await ready('springpool');
  assert.equal(Boolean((await state()).opening.facts.grovesPassed),false); assert.equal((await state()).oasisJourney.spring.supply,'idle');
  await khadija(); assert.equal(await dialog().getByRole('button',{ name:'Start calm Spring trial',exact:true }).count(),0); await close();
  await study('springpool','bank-notes');
  if (profile === 'beginner') { assert.equal(Boolean((await state()).opening.letters['ء']),false); assert.equal((await state()).opening.letters['ح'].recognized,true); }
  await approach('reed-path'); await ready('reedbanks'); await study('reedbanks','colour-notes'); await flush(); await page.reload(); await ready('reedbanks');
  for (const id of SPRING_STUDY.reedbanks.words) assert.ok((await state()).opening.words[id].taughtAt);
  await approach('spring-return'); await ready('springpool'); await approach('stone-route'); await ready('waterfallledge'); await study('waterfallledge','moon-notes'); await approach('cave-door'); await ready('caveentry'); await study('caveentry','behind-falls-notes');
  await approach('ledge-return'); await ready('waterfallledge'); await approach('pool-return'); await ready('springpool');
  await khadija(); await dialog().getByText('20 of 20 words taught. 0 strong in independent review.',{ exact:true }).waitFor(); assert.equal(await dialog().getByRole('button',{ name:'Start calm Spring trial',exact:true }).count(),0); await close();
  await advance(); await recall(); await khadija(); await click('Start calm Spring trial');
  for (let i=0;i<20;i++) await answer(i === 0);
  assert.equal((await state()).opening.trial.status,'not-yet'); assert.equal(Boolean((await state()).opening.facts.springPassed),false); await click('Continue');
  await advance(); await recall(); await khadija(); await click('Start calm Spring trial');
  for (let i=0;i<20;i++) { if (i === 4) { await flush(); await page.reload(); await ready('springpool'); await moment(); await dialog().getByText(/Spring trial: word 5 of 20/).waitFor(); } await answer(); }
  assert.equal((await state()).opening.trial.status,'passed'); assert.equal((await state()).opening.facts.springPassed,true); assert.equal(Boolean((await state()).opening.facts.grovesPassed),false); assert.equal((await state()).oasisJourney.spring.supply,'idle');
  assert.equal((await state()).opening.trialHistory.length,2); await page.screenshot({ path:`${output}/spring-trial-passed-phone.png` }); await click('Continue');
  await khadija(); await dialog().getByText(/Khadija remembers it/).waitFor(); await click('Continue'); assert.equal((await state()).opening.trialHistory.length,2);
  const learning = (await state()).opening; assert.equal(Object.keys(learning.letters).length,Object.keys(imported.letters).length + (profile === 'beginner' ? 1 : 0)); assert.ok(SPRING_DISTRICT.words.every((id) => learning.words[id].primary === (profile === 'beginner' ? 'listen' : 'read')));
  await flush(); const normalBefore = await h.normalSave(); await page.goto(`${base}/opening?mode=demo`); await ready('bedroom');
  for (const [map, marker] of [['reedbanks','colour-notes'],['waterfallledge','moon-notes'],['caveentry','behind-falls-notes'],['springpool','bank-notes']]) {
    await travel(map); await approach(marker); await moment(); if (map === 'caveentry') await click('Study the words here');
    await click('Reveal answer'); await click('Continue after reveal');
  }
  await approach('khadija',true); await moment(); await click('Talk about the Spring trial'); await click('Complete this trial for the demo');
  assert.equal((await state()).demo.opening.facts.springPassed,true); assert.deepEqual((await state()).opening.words,{}); assert.deepEqual((await state()).opening.letters,{}); assert.deepEqual((await state()).opening.trialHistory,[]); assert.equal(Boolean((await state()).demo.opening.facts.roadOpen),false);
  await flush(); await page.reload(); await ready('springpool'); await approach('khadija',true); await moment(); await click('Talk about the Spring trial'); await dialog().getByText(/Khadija remembers it/).waitFor(); await click('Continue');
  await page.getByRole('button',{ name:'Explore the opening',exact:true }).click(); await page.getByRole('button',{ name:'Reset this Spring',exact:true }).click(); await ready('springpool'); assert.equal(Boolean((await state()).demo.opening.facts.springPassed),false); assert.deepEqual(await h.normalSave(),normalBefore);
  assert.deepEqual(errors,[]);
  const result = { browser:'Firefox',profile,viewport:{ width:390,height:844 }, normalOriginalOpeningFixture:true, actualTeachingOfTwentyWords:true, studyPlaces:Object.keys(SPRING_STUDY), springFirstBeforeGrovesAndOptionalWork:true, oneEligibleHaAndNoMultipleUnknownLetters:profile === 'beginner', readerSelfReportGrantsNoLetters:profile === 'reader', freshTeachingNotTrialReady:true, delayedIndependentRecallWithControlledClock:true, failedPerfectTrialDoesNotPass:true, perfectCalmSpringTrial:true,reloadMidSpringTrial:true, duplicateConsequencePrevented:true, modalMatch:profile === 'beginner' ? 'listen' : 'read', arbitraryDemoStudyAndTrialCompletion:true, demoCompletionDoesNotGrantEarlierFactsOrLearning:true, demoReloadAndScopedReset:true, normalLocalStorageAndIndexedDBUnchangedInDemo:true, modelPlaybackMocked:true, disposableFirefoxSoftwareCanvas:true, humanLanguageAndAudioReview:'pending', actualSpokenAssessment:false, errors };
  await fs.writeFile(`${output}/result.json`,JSON.stringify(result,null,2)+'\n'); console.log(JSON.stringify(result));
} catch(e) { await page.screenshot({ path:`${output}/failure.png` }).catch(()=>{}); console.error('Spring learning journey failed:',e.message,'Page errors:',errors); console.error(await h.sceneState().catch(()=>null)); throw e; }
finally { await browser.close(); }
