import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { DISTRICT, LETTERS as FIRST_LETTERS } from '../experiments/five/shared/data.js';
import { SPRING_ROUTE_TALK, SPRING_ROUTE_LINES, SPRING_ROUTE_WORDS } from '../src/data/oasis/springRoute.js';
import { NATIVE_WORDS as WORDS } from '../src/data/oasis/roadCurriculum.js';
import { openingBrowser } from './opening-browser-helpers.mjs';
const profile=process.env.GOGO_PROFILE || 'beginner', base=process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert.ok(['beginner','reader'].includes(profile));
const out=`/tmp/gogo-spring-route-${profile}`; await fs.mkdir(out,{ recursive:true });
const original={ space:'village',x:20,y:10,dir:'right',flags:{ metMum:true,gotErrand:true,hasBread:true,gaveBread:true,tariqOpen:true },carrying:null,level:profile === 'beginner' ? 'new' : 'reads',words:Object.fromEntries(DISTRICT.words.map((id) => [id,'learned'])),letters:profile === 'beginner' ? Object.fromEntries(FIRST_LETTERS.map(({letter}) => [letter,'learned'])) : {},strong:{},how:Object.fromEntries(DISTRICT.words.map((id) => [id,profile === 'beginner' ? 'listen' : 'read'])),due:{} };
const browser=await firefox.launch({ headless:true,firefoxUserPrefs:{ 'webgl.disabled':true } }),page=await browser.newPage({ viewport:{ width:390,height:844 } });
page.setDefaultTimeout(20000); const errors=[];page.on('pageerror',(e) => errors.push(e.message));
await page.addInitScript((original) => {
  Date.now=() => 1700000000000;
  if(window.AudioContext)window.AudioContext.prototype.resume=() => Promise.resolve();
  HTMLMediaElement.prototype.play=function(){ if(sessionStorage.getItem('route-fail-model') && this.src.includes('springRouteBehind.wav'))return Promise.reject(new Error('Disposable model failure'));setTimeout(() => this.dispatchEvent(new Event('ended')),5);return Promise.resolve(); };
  Object.defineProperty(navigator,'mediaDevices',{ configurable:true,value:{ getUserMedia:() => Promise.reject(new DOMException('Disposable microphone denial','NotAllowedError')) } });
  if(!localStorage.getItem('gogo-five-learning-v1-pixel'))localStorage.setItem('gogo-five-learning-v1-pixel',JSON.stringify(original));
},original);
const h=openingBrowser(page), {state,flush,approach,moment,close,travel}=h;
const ready=async (map) => {await h.ready(map);await page.evaluate(() => {window.__OPENING_GAME__.scene.getScene('OpeningScene').nextReviewAt=Infinity;});};
const dialog=() => page.getByRole('dialog',{name:'Opening moment'}), click=(name) => dialog().getByRole('button',{name,exact:true}).click();
const route=async () => (await state()).oasisJourney.spring.route;
async function khadija(){await approach('khadija',true);await moment();await click('Find the missing water route');}
async function learn(id){
  await click(`Learn ${WORDS[id].en}`);await click('Learn this word');await click('Hear the word');await click('Choose the word');
  const q=page.locator('[data-opening-question]');await q.waitFor();assert.equal(await q.getAttribute('data-opening-question'),id);const modality=await q.getAttribute('data-modality');
  if(modality==='listen')await q.getByRole('button',{name:'Hear the question',exact:true}).click();
  await q.getByRole('button',{name:modality==='read'?WORDS[id].ar:WORDS[id].en,exact:true}).click();await q.getByRole('button',{name:'Continue',exact:true}).click();await click('Continue');
  if(await dialog().getByRole('button',{name:'Hear this letter',exact:true}).count()){assert.equal(id,'taht');await click('Hear this letter');await click('ح');await click('Continue');}
}
async function outlet(id){await approach(`route-outlet:${id}`);await moment();await click('Hear this place and colour');await page.waitForFunction((id) => window.__GOGO_STORE__.getState().oasisJourney.spring.route.surveyed.includes(id),id);}
try{
  await page.goto(`${base}/?mode=normal`);await page.getByRole('button',{name:'Play normally',exact:true}).click();await page.getByPlaceholder('Enter name').fill('Spring route learner');await page.getByRole('button',{name:'Begin your Arabic learning journey',exact:true}).click();await ready('bedroom');
  await page.getByRole('button',{name:'Word book',exact:true}).click();await page.getByRole('button',{name:'Bring over an original opening',exact:true}).click();await page.getByRole('button',{name:'DS pixel save',exact:true}).click();await page.getByRole('button',{name:'Use this opening save',exact:true}).click();await ready('village');
  await approach('exit');await ready('northroad');await approach('grove-gate');await ready('groveentry');await approach('channel-path');await ready('grovechannel');await approach('spring-path');await ready('springpool');await khadija();await click('Hear what happened');
  for(const [i,t] of SPRING_ROUTE_TALK.entries()){
    if(i===1){await close();await flush();await page.reload();await ready('springpool');assert.equal((await route()).talkIndex,1);await khadija();}
    await click('Hear Khadija');for(const id of t.choices)await click(`Hear reply: ${(SPRING_ROUTE_LINES[id]||WORDS[id]).en}`);
    if(i===0){await click('Choose reply: No, thank you.');assert.equal((await route()).talkIndex,0);assert.equal((await route()).attempts[0].correct,false);}
    if(i===2){await page.evaluate(() => sessionStorage.setItem('route-fail-model','1'));await click('Choose reply: Repeat, please.');await dialog().getByText('The model voice could not play. Try Hear again.',{exact:true}).waitFor();assert.equal((await route()).talkIndex,2);assert.equal((await route()).repetitions,0);await page.evaluate(() => sessionStorage.removeItem('route-fail-model'));}
    await click(`Choose reply: ${(SPRING_ROUTE_LINES[t.answer]||WORDS[t.answer]).en}`);
    if(SPRING_ROUTE_LINES[t.answer]){if(i===0){await click('Record my voice');await dialog().getByText('The microphone is unavailable. You can say it to yourself and continue.',{exact:true}).waitFor();}await click('Continue');}
  }
  console.log(`${profile}: four-turn conversation complete`);
  assert.equal((await route()).phase,'searching');assert.equal((await route()).repetitions,1);assert.deepEqual((await route()).recorded,{});
  for(const id of SPRING_ROUTE_WORDS)if(!(await state()).opening.words[id]?.taughtAt)await learn(id);
  console.log(`${profile}: required words taught`);
  const before=structuredClone((await state()).opening);await page.screenshot({path:`${out}/route-clue-phone.png`});await close();
  await outlet('stones');assert.equal(await dialog().getByRole('button',{name:'Open this route',exact:true}).isDisabled(),true);await close();
  await approach('stone-route');await ready('waterfallledge');await outlet('ledge');await close();await approach('cave-door');await ready('caveentry');await approach('inner-cave-door');await ready('cavepool');await outlet('cave');await close();
  console.log(`${profile}: three outlets compared`);
  await flush();await page.reload();await ready('cavepool');assert.deepEqual((await route()).surveyed,['stones','ledge','cave']);
  await approach('outer-cave-return');await ready('caveentry');await approach('ledge-return');await ready('waterfallledge');await approach('pool-return');await ready('springpool');await outlet('stones');await click('Open this route');assert.equal((await route()).phase,'searching');await close();
  await approach('stone-route');await ready('waterfallledge');await approach('cave-door');await ready('caveentry');await approach('inner-cave-door');await ready('cavepool');await outlet('cave');await click('Open this route');assert.equal((await route()).phase,'opened');await close();
  const opened=await route();await page.screenshot({path:`${out}/blue-source-open-phone.png`});await approach('route-outlet:cave');await moment();await dialog().getByText('This gate is open. Water is flowing to the reed-bank planting bed.',{exact:true}).waitFor();await close();assert.equal((await route()).openedAt,opened.openedAt);
  await approach('outer-cave-return');await ready('caveentry');await approach('ledge-return');await ready('waterfallledge');await approach('pool-return');await ready('springpool');await approach('reed-path');await ready('reedbanks');await approach('reed-route-bed');await moment();await dialog().getByText('Water flows from the pool into the planting bed. The seedlings stand in watered soil.',{exact:true}).waitFor();await close();await page.screenshot({path:`${out}/watered-bed-phone.png`});assert.equal(await page.evaluate(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').map.groundState),'wet');
  await approach('spring-return');await ready('springpool');await khadija();assert.equal(await dialog().getByRole('button',{name:'Report: behind',exact:true}).isDisabled(),true);await click('Hear Khadija’s question');await click('Report: above');assert.equal((await route()).phase,'opened');await click('Report: behind');assert.equal((await route()).phase,'returned');await page.screenshot({path:`${out}/khadija-remembers-phone.png`});await close();await flush();await page.reload();await ready('springpool');await khadija();await dialog().getByRole('heading',{name:'Khadija remembers the route',exact:true}).waitFor();await close();
  const normal=(await state());assert.deepEqual(normal.opening.words,before.words);assert.deepEqual(normal.opening.letters,before.letters);assert.deepEqual(normal.opening.facts,before.facts);assert.equal(normal.oasisJourney.spring.supply,'idle');assert.equal(normal.oasisJourney.spring.route.attempts.length,9); // wrong offer, four right turns, wrong gate, right gate, wrong report, right report
  await flush();const normalBefore=await h.normalSave();await page.goto(`${base}/opening?mode=demo`);await ready('bedroom');await travel('cavepool');await approach('route-outlet:cave');await moment();await click('Reveal answer');await click('Continue after reveal');assert.equal((await route()).phase,'idle');assert.deepEqual((await route()).surveyed,['cave']);
  await approach('route-outlet:cave');await moment();await click('Open this source for the demo');assert.equal((await route()).phase,'opened');assert.equal((await route()).talkIndex,0);assert.deepEqual((await route()).attempts,[]);await flush();await page.reload();await ready('cavepool');
  await travel('reedbanks');await approach('reed-route-bed');await moment();await dialog().getByText('Water flows from the pool into the planting bed. The seedlings stand in watered soil.',{exact:true}).waitFor();await close();
  await travel('springpool');await khadija();await click('Skip practice');assert.equal((await route()).phase,'returned');await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset this Spring',exact:true}).click();await ready('springpool');assert.equal((await route()).phase,'idle');assert.deepEqual((await route()).surveyed,[]);
  await khadija();await click('Reveal answer');await click('Continue after reveal');assert.equal((await route()).phase,'searching');assert.equal((await route()).talkIndex,4);assert.deepEqual((await route()).attempts,[]);assert.deepEqual((await state()).opening.words,{});assert.deepEqual((await state()).opening.letters,{});assert.deepEqual(await h.normalSave(),normalBefore);assert.deepEqual(errors,[]);
  await page.route('**/assets/opening/spring-outlet-blue-open.png',(r) => r.abort()); await page.reload(); await page.getByText(/Opening art could not load/).waitFor(); await page.getByRole('button',{ name:'Return to the campaign',exact:true }).click(); await page.waitForURL('**/game?mode=demo'); assert.deepEqual(errors,[]);
  const result={ browser:'Firefox',profile,viewport:{width:390,height:844},completedOriginalOpeningFixture:true,controlledReviewClock:true,selectedModelConversation:true,followUpAndActualRepeatedClarification:true,failedClarificationDoesNotAdvance:true,microphoneDenialContinues:true,actualRequiredWordTeaching:true,allThreeActualMapComparisons:true,wrongSourceAndReportRecover:true,sourceAndGardenProjection:true,conversationSurveyAndOutcomeReload:true,finiteRememberedOutcome:true,storyDoesNotAlterWordLettersOrTrial:true,optionalJarAndGrovesNotRequired:true,arbitraryDemoSurveyOpenReportResetAndTalkSkip:true,noFabricatedDemoAttemptsOrLearning:true,failedRouteArtRecoveryToCampaign:true,normalLocalStorageAndIndexedDBUnchanged:true,modelPlaybackMocked:true,disposableFirefoxSoftwareCanvas:true,nativeLanguageAudioAndSceneReview:'pending',assessedSpeech:false,errors};await fs.writeFile(`${out}/result.json`,JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}catch(e){await page.screenshot({path:`${out}/failure.png`}).catch(()=>{});console.error('Spring route failed:',e.message,'Page errors:',errors,await h.sceneState().catch(()=>null));throw e;}finally{await browser.close();}
