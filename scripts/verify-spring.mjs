import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { DISTRICT, LETTERS } from '../experiments/five/shared/data.js';
import { freshSpring } from '../src/data/oasis/spring.js';
import { openingBrowser } from './opening-browser-helpers.mjs';
const profile = process.env.GOGO_PROFILE || 'beginner', base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert.ok(['beginner','reader'].includes(profile)); const output = `/tmp/gogo-spring-${profile}`; await fs.mkdir(output,{ recursive:true });
const browser = await firefox.launch({ headless:true }), page = await browser.newPage({ viewport:{ width:390,height:844 } }); page.setDefaultTimeout(30000);
const errors = []; page.on('pageerror',(e) => errors.push(e.message));
const original = { space:'village',x:20,y:10,dir:'right', flags:{ metMum:true,gotErrand:true,hasBread:true,gaveBread:true,tariqOpen:true },carrying:null,level:profile === 'beginner' ? 'new' : 'reads', words:Object.fromEntries(DISTRICT.words.map((id) => [id,'learned'])), letters:profile === 'beginner' ? Object.fromEntries(LETTERS.map(({letter}) => [letter,'learned'])) : {}, strong:{},how:Object.fromEntries(DISTRICT.words.map((id) => [id,profile === 'beginner' ? 'listen':'read'])),due:{} };
await page.addInitScript((original) => {
  Date.now = () => 1700000000000;
  if (window.AudioContext) window.AudioContext.prototype.resume = () => Promise.resolve();
  HTMLMediaElement.prototype.play = function () {
    const fail = sessionStorage.getItem('spring-fail-model');
    if (fail && this.src.includes(fail)) { sessionStorage.removeItem('spring-fail-model'); setTimeout(() => this.dispatchEvent(new Event('error')),5); }
    else setTimeout(() => this.dispatchEvent(new Event('ended')),5);
    return Promise.resolve();
  };
  Object.defineProperty(navigator,'mediaDevices',{ configurable:true,value:{ getUserMedia:() => Promise.reject(new DOMException('Disposable microphone denial','NotAllowedError')) } });
  if (!localStorage.getItem('gogo-five-learning-v1-pixel')) localStorage.setItem('gogo-five-learning-v1-pixel',JSON.stringify(original));
},original);
const h = openingBrowser(page), { state,flush,approach,travel,close,moment,normalSave } = h;
const ready = async (map) => { await h.ready(map); await page.evaluate(() => { window.__OPENING_GAME__.scene.getScene('OpeningScene').nextReviewAt = Infinity; }); };
const dialog = () => page.getByRole('dialog',{ name:'Opening moment' }); const click = (name) => dialog().getByRole('button',{ name,exact:true }).click();
const spring = async () => (await state()).oasisJourney.spring;
const objects = async (id) => page.evaluate((id) => window.__OPENING_GAME__.scene.getScene('OpeningScene').map.sprites.filter((p) => p.objectId === id),id);
try {
  await page.goto(`${base}/?mode=normal`); await page.getByRole('button',{ name:'Play normally',exact:true }).click(); await page.getByPlaceholder('Enter name').fill('Spring learner'); await page.getByRole('button',{ name:'Begin your Arabic learning journey',exact:true }).click(); await ready('bedroom');
  await page.getByRole('button',{ name:'Word book',exact:true }).click(); await page.getByRole('button',{ name:'Bring over an original opening',exact:true }).click(); await page.getByRole('button',{ name:'DS pixel save',exact:true }).click(); await page.getByRole('button',{ name:'Use this opening save',exact:true }).click(); await ready('village');
  const baseline = await state();
  await approach('exit'); await ready('northroad'); await approach('grove-gate'); await ready('groveentry'); await approach('channel-path'); await ready('grovechannel');
  assert.equal((await state()).oasisLife.town.channelRepaired,false); assert.equal(Boolean((await state()).opening.facts.grovesPassed),false);
  await approach('spring-path'); await ready('springpool'); console.log('Spring reached before Groves repair or trial');
  await approach('khadija',true); await moment(); await click('Help Khadija');
  await page.evaluate(() => sessionStorage.setItem('spring-fail-model','wantWater')); await click('Hear Khadija’s request'); await dialog().getByText(/model voice could not play/).waitFor(); assert.equal((await spring()).requestHeard,false);
  await click('Hear Khadija’s request'); await page.waitForFunction(() => window.__GOGO_STORE__.getState().oasisJourney.spring.requestHeard);
  await close(); await approach('reed-path'); await ready('reedbanks');
  await approach('reed-plant'); await moment(); await click('Choose this supply'); assert.equal((await spring()).supply,'requested'); await close();
  await approach('spring-water-jar'); await moment(); await page.screenshot({ path:`${output}/water-choice-phone.png` }); await click('Choose this supply'); await close();
  assert.equal((await spring()).supply,'carrying'); await page.waitForFunction(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').waterArt.visible); assert.equal((await objects('spring-water-jar')).length,0);
  await flush(); await page.reload(); await ready('reedbanks'); assert.equal((await spring()).supply,'carrying'); assert.equal((await objects('spring-water-jar')).length,0); await page.screenshot({ path:`${output}/carried-water-phone.png` });
  await approach('spring-return'); await ready('springpool'); await approach('khadija-table'); await moment(); await click('Place the water on Khadija’s table');
  await page.waitForFunction(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').map.sprites.some((p) => p.objectId === 'spring-delivered-jar')); assert.equal((await spring()).supply,'delivered'); assert.equal((await objects('spring-delivered-jar')).length,1);
  await approach('khadija',true); await moment(); assert.ok(await dialog().getByText(/remembers your help/).count()); await close(); assert.equal((await spring()).attempts.length,2);
  const beforeWords = (await state()).opening.words; assert.deepEqual(beforeWords,baseline.opening.words);
  await approach('stone-route'); await ready('waterfallledge'); await page.screenshot({ path:`${output}/ledge-phone.png` });
  await approach('ledge-view'); await moment(); await click('Remember this place'); await approach('cave-door'); await ready('caveentry'); await approach('behind-falls-notes'); await moment(); await click('Remember this place');
  await flush(); await page.reload(); await ready('caveentry'); assert.deepEqual((await spring()).discoveries,['ledge','cave']);
  await approach('inner-cave-door'); await ready('cavepool'); await page.screenshot({ path:`${output}/echo-pool-phone.png` });
  await approach('echo-notes'); await moment(); await click('water'); await click('Record my voice'); await dialog().getByText(/microphone is unavailable/).waitFor(); await click('Continue'); assert.equal((await spring()).echoVisited,true); assert.deepEqual((await spring()).recorded,{}); await close();
  await approach('outer-cave-return'); await ready('caveentry'); await approach('ledge-return'); await ready('waterfallledge'); await approach('pool-return'); await ready('springpool');
  const frames = await page.evaluate(async () => { const scene=window.__OPENING_GAME__.scene.getScene('OpeningScene'), id=scene.map.sprites.find((p) => p.objectId==='double-waterfall').id, found=new Set(); for(let i=0;i<8;i++){ found.add(scene.objectArts.get(id).frame.name); await new Promise((r) => setTimeout(r,100)); } return [...found]; }); assert.ok(frames.length>1);
  await page.emulateMedia({ reducedMotion:'reduce' }); await page.waitForFunction(() => { const scene=window.__OPENING_GAME__.scene.getScene('OpeningScene'), item=scene.map.sprites.find((p) => p.objectId==='double-waterfall'); return scene.objectArts.get(item.id).frame.name === 0; }); await page.emulateMedia({ reducedMotion:'no-preference' });
  await approach('channel-return'); await ready('grovechannel'); assert.equal((await state()).oasisLife.town.channelRepaired,false); assert.deepEqual((await state()).opening.words,beforeWords);
  const normalResult = await spring(); await flush(); const normalBefore = await normalSave(); console.log('Normal finite work, caves and return complete');
  await page.goto(`${base}/opening?mode=demo`); await ready('bedroom');
  for (const map of ['springpool','waterfallledge','reedbanks','caveentry','cavepool']) { await travel(map); await page.screenshot({ path:`${output}/demo-${map}-phone.png` }); }
  await travel('springpool'); await approach('khadija-table'); await moment(); await click('Reveal answer'); await click('Continue after reveal'); assert.equal((await spring()).supply,'delivered'); assert.equal((await spring()).requestHeard,false); assert.deepEqual((await spring()).attempts,[]);
  await travel('reedbanks'); assert.equal((await objects('spring-water-jar')).length,0); await travel('cavepool'); await approach('echo-notes'); await moment(); await click('Skip practice'); assert.equal((await spring()).echoVisited,true); assert.deepEqual((await spring()).recorded,{});
  const demoBeforeReset = await state(); await page.getByRole('button',{ name:'Explore the opening',exact:true }).click(); await page.getByRole('button',{ name:'Reset this Spring',exact:true }).click(); await ready('springpool'); assert.deepEqual(await spring(),freshSpring());
  const reset = await state(); for(const leaf of ['opening','oasisLife','villageLife']) assert.deepEqual(reset[leaf],demoBeforeReset[leaf]); assert.deepEqual(reset.oasisJourney.groves,demoBeforeReset.oasisJourney.groves); assert.deepEqual(reset.oasisJourney.road,demoBeforeReset.oasisJourney.road);
  await travel('reedbanks'); await approach('spring-water-jar'); await moment(); await click('Skip practice'); assert.equal((await spring()).supply,'carrying'); assert.equal((await spring()).requestHeard,false); await travel('springpool'); await approach('khadija-table'); await moment(); await click('Skip practice'); assert.equal((await spring()).supply,'delivered');
  await flush(); await page.reload(); await ready('springpool'); assert.equal((await spring()).supply,'delivered'); assert.deepEqual((await spring()).attempts,[]); assert.deepEqual(await normalSave(),normalBefore);
  await page.route('**/assets/opening/ground-cavepool.png',(route) => route.abort()); await page.reload(); await page.getByText(/Opening art could not load/).waitFor(); await page.getByRole('button',{ name:'Return to the campaign',exact:true }).click(); await page.waitForURL('**/game?mode=demo');
  assert.deepEqual(errors,[]);
  const result = { browser:'Firefox',profile,viewport:{ width:390,height:844 }, fiveConnectedSpringPlaces:true, villageTrialRequiredButNoGrovesRepairOrTrial:true, failedRequestDoesNotCountAsHeard:true, wrongPlantThenCorrectWater:true, carriedJarReloadAndSingleTableConsequence:true, normalWorldCuedAttempts:normalResult.attempts, contextWorkDoesNotStrengthenWords:true, originalOpeningFixture:true, modelPlaybackMocked:true, actualHumanAssessment:false, nativeVoiceReview:'pending', discoveries:normalResult.discoveries, optionalEchoWithoutMicrophone:true, speechEvidenceNotAwarded:true, actualAnimatedFallsFrames:frames,reducedMotionStopsFalls:true, walkedAllCaveReturnRoutes:true, arbitraryDemoTravel:true, demoDeliveryWithoutEarlierFacts:true, demoSkipCollectThenDelivery:true, scopedResetPreservesOtherDistricts:true, normalLocalStorageAndIndexedDBUnchangedInDemo:true, failedArtRecoveryToCampaign:true, errors };
  await fs.writeFile(`${output}/result.json`,JSON.stringify(result,null,2)+'\n'); console.log(JSON.stringify(result));
} catch(e) { await page.screenshot({ path:`${output}/failure.png` }).catch(()=>{}); console.error('Spring journey failed:',e.message,'Page errors:',errors); console.error(await h.sceneState().catch(()=>null)); throw e; }
finally { await browser.close(); }
