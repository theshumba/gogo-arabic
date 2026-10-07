import {runObservatoryProduction} from './observatory-production-journey.mjs';
import {runScriptProduction} from './script-production-journey.mjs';
import {runCatalogueProduction} from './catalogue-production-journey.mjs';
import { freshBinders,binderTurn,binderLine } from '../src/data/oasis/binders.js';
import { NATIVE_WORDS } from '../src/data/oasis/roadCurriculum.js';
import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { OPENING_PLACEMENTS } from '../src/data/opening/placements.js';
import { LIBRARY_LINES, freshLibraryEntrance } from '../src/data/oasis/libraryEntrance.js';
import { DEPARTURE_LINES } from '../src/data/oasis/caravanDeparture.js';
import { openingProduction } from './opening-production-helpers.mjs';

const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3132/gogo-arabic';
const browser = await firefox.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = [], art = [], failed = [];
await page.addInitScript(() => {
  Object.defineProperty(navigator, 'mediaDevices', { configurable:true, value:{ getUserMedia:() => Promise.reject(new DOMException('Disposable microphone denial', 'NotAllowedError')) } });
  const NativeAudio = window.Audio; window.Audio = function (src) { const audio = new NativeAudio(src); audio.muted = true; return audio; };
});
page.on('console',message=>{if(/Texture.*opening:.*not found/.test(message.text()))errors.push(message.text());});
page.on('pageerror', (error) => errors.push(error.message));
page.on('response', (response) => {
  if (response.url().includes('/assets/opening/')) art.push({ url: new URL(response.url()).pathname, status: response.status() });
});
page.on('requestfailed', (request) => { if (request.url().includes('/assets/opening/')) failed.push(request.url()); });
try {
  await page.goto(`${base}/opening?mode=demo`);
  const buildVersion=await page.evaluate(async()=>{const response=await fetch(new URL('sw.js',location.href),{cache:'no-store'});if(!response.ok)throw new Error('Build version could not load');const header=(await response.text()).split('\n')[0];return JSON.parse(header.replace(/^self\.__GOGO_BUILD__ = /,'').replace(/;$/,'')).version;});
  await page.getByRole('button', { name: 'Explore the opening', exact: true }).waitFor();
  await page.getByText('Opening the village...', { exact: true }).waitFor({ state: 'hidden' });
  assert.ok(art.length > 20); assert.deepEqual(failed, []);
  assert.ok(art.every((entry) => entry.status === 200 && entry.url.startsWith('/gogo-arabic/assets/opening/')));
  for (const map of Object.keys(OPENING_PLACEMENTS.maps)) {
    await page.getByRole('button', { name: 'Explore the opening', exact: true }).click();
    await page.getByLabel('Opening place', { exact: true }).selectOption(map);
    await page.getByRole('button', { name: 'Travel', exact: true }).click();
    await page.waitForFunction((map) => {
      const root = JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic') || '{}');
      return root.demo && JSON.parse(root.demo).opening.map === map;
    }, map);
  }
  await page.screenshot({ path: '/tmp/gogo-opening-demo/production-prefix-phone.png' });
  console.log('Production: all native places reached through demo travel.');
  const publicWorld = openingProduction(page), moment = () => page.getByRole('dialog', { name: 'Opening moment' });
  const click = (name) => moment().getByRole('button', { name, exact: true }).click();
  assert.equal(await page.evaluate(() => Boolean(window.__GOGO_STORE__ || window.__OPENING_GAME__)), false);
  await publicWorld.travel('farmerhut'); await publicWorld.approach('article-board'); await click('Reveal answer'); await click('Continue after reveal');
  assert.equal((await publicWorld.journey()).groves.reading.articleIndex, 3);
  for (const [object, id] of [['palm-label','nakhla'],['dates-label','tamr'],['sand-label','raml']]) {
    await publicWorld.travel('datefarm'); await publicWorld.approach(object); await moment().locator(`[data-grove-label="${id}"]`).waitFor(); await click('Skip practice');
  }
  await publicWorld.travel('datefarm'); await publicWorld.approach('order-basket'); await click('Talk to Omar about the order'); await click('Skip practice'); await click('Close');
  const study = (await publicWorld.journey()).groves; assert.equal(study.reading.talkStage,4); assert.equal(study.reading.labels.length,3); assert.deepEqual(study.reading.attempts,[]); assert.equal(study.watered,false); assert.equal(study.harvest.delivered,false);
  await page.getByRole('button',{ name:'Explore the opening',exact:true }).click(); await page.getByRole('button',{ name:'Reset these Groves',exact:true }).click();
  await page.waitForFunction(() => JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).groves.reading.articleIndex === 0);
  await publicWorld.travel('springpool'); await publicWorld.approach('khadija-table'); await click('Reveal answer'); await click('Continue after reveal');
  assert.equal((await publicWorld.journey()).spring.supply, 'delivered'); assert.equal((await publicWorld.journey()).spring.requestHeard, false); assert.deepEqual((await publicWorld.journey()).spring.attempts, []);
  await publicWorld.travel('cavepool'); await publicWorld.approach('echo-notes'); await click('Skip practice'); assert.equal((await publicWorld.journey()).spring.echoVisited, true);
  for (const [map, marker] of [['reedbanks','colour-notes'],['waterfallledge','moon-notes'],['caveentry','behind-falls-notes'],['springpool','bank-notes']]) {
    await publicWorld.travel(map); await publicWorld.approach(marker);
    if (map === 'caveentry') await click('Study the words here');
    await click('Reveal answer'); await click('Continue after reveal');
  }
  await publicWorld.approach('khadija-table'); await click('Talk about the Spring trial'); await click('Complete this trial for the demo');
  await page.waitForFunction(() => JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).demo).opening.facts.springPassed === true);
  assert.deepEqual((await publicWorld.journey()).spring.attempts, []);
  await page.getByRole('button', { name:'Explore the opening', exact:true }).click(); await page.getByRole('button', { name:'Reset this Spring', exact:true }).click();
  await page.waitForFunction(() => JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).spring.supply === 'idle');
  assert.deepEqual((await publicWorld.journey()).spring.attempts, []); assert.equal((await publicWorld.journey()).spring.echoVisited, false);
  assert.equal(await page.evaluate(() => Boolean(JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).demo).opening.facts.springPassed)), false);
  await publicWorld.travel('springpool'); await publicWorld.approach('khadija-table'); await click('Find the missing water route'); await click('Skip practice');
  assert.equal((await publicWorld.journey()).spring.route.phase,'searching'); assert.deepEqual((await publicWorld.journey()).spring.route.attempts,[]);
  await page.getByRole('button',{ name:'Explore the opening',exact:true }).click(); await page.getByRole('button',{ name:'Reset this Spring',exact:true }).click();
  await publicWorld.travel('cavepool'); await publicWorld.approach('route-outlet:cave'); await click('Open this source for the demo');
  const source=(await publicWorld.journey()).spring.route; assert.equal(source.phase,'opened'); assert.equal(source.talkIndex,0); assert.deepEqual(source.surveyed,[]); assert.deepEqual(source.attempts,[]);
  await page.reload(); await page.getByRole('button',{ name:'Explore the opening',exact:true }).waitFor(); await page.getByLabel('Opening world',{ exact:true }).locator('canvas').waitFor(); await page.getByText('Opening the village...',{ exact:true }).waitFor({ state:'hidden' }); await page.waitForTimeout(100);
  await publicWorld.approach('route-outlet:cave'); await moment().getByText('This gate is open. Water is flowing to the reed-bank planting bed.',{ exact:true }).waitFor(); await click('Back to the Spring');
  await publicWorld.travel('reedbanks'); await publicWorld.approach('reed-route-bed'); await moment().getByText('Water flows from the pool into the planting bed. The seedlings stand in watered soil.',{ exact:true }).waitFor(); await click('Back to the Spring');
  await publicWorld.travel('springpool'); await publicWorld.approach('khadija-table'); await click('Find the missing water route'); await click('Skip practice'); assert.equal((await publicWorld.journey()).spring.route.phase,'returned');
  await publicWorld.approach('khadija-table'); await click('Find the missing water route'); await moment().getByRole('heading',{ name:'Khadija remembers the route',exact:true }).waitFor(); await click('Back to the Spring');
  await page.getByRole('button',{ name:'Explore the opening',exact:true }).click(); await page.getByRole('button',{ name:'Reset this Spring',exact:true }).click();
  assert.equal((await publicWorld.journey()).spring.route.phase,'idle');
  await publicWorld.travel('producelane'); await publicWorld.approach('zahra',true); await click('Skip practice');
  assert.equal((await publicWorld.journey()).souk.phase,'carrying'); assert.equal((await publicWorld.journey()).souk.coins,2);
  await publicWorld.travel('weaverworkshop'); await publicWorld.approach('maryam',true); await click('Skip practice');
  await publicWorld.travel('soukbakery'); await publicWorld.approach('soukbaker',true); await click('Skip practice');
  await publicWorld.travel('soukyard'); await publicWorld.approach('meal-table'); for(const name of ['Place the honey jars','Lay the woven cloth','Place the bread']) await click(name); await click('Back to the Souk');
  assert.equal((await publicWorld.journey()).souk.complete,true); assert.deepEqual((await publicWorld.journey()).souk.attempts,[]);
  await page.reload(); await page.getByRole('button',{name:'Explore the opening',exact:true}).waitFor(); await page.getByLabel('Opening world',{exact:true}).locator('canvas').waitFor(); await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'}); await page.waitForTimeout(100);
  await publicWorld.approach('meal-table'); await moment().getByText('The honey, cloth and bread are together. Hassan remembers the shared meal.',{exact:true}).waitFor(); await click('Back to the Souk');
  await publicWorld.travel('souksquare'); await publicWorld.approach('hassan',true); await click('Try the Souk word trial'); await click('Complete this trial for the demo');
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click(); await page.getByRole('button',{name:'Reset this Souk',exact:true}).click();
  assert.equal((await publicWorld.journey()).souk.phase,'idle'); assert.equal((await publicWorld.journey()).souk.coins,10); assert.deepEqual((await publicWorld.journey()).souk.attempts,[]);
  await publicWorld.travel('spiceshop'); await publicWorld.approach('soukspicer',true); await click('Skip practice');
  assert.equal((await publicWorld.journey()).souk.market.stage,'ready'); assert.equal((await publicWorld.journey()).souk.complete,false); assert.deepEqual((await publicWorld.journey()).souk.market.attempts,[]);
  await publicWorld.travel('souksquare'); await publicWorld.approach('hassan',true); await click('Tell Hassan about the price cards'); await click('Go to the traders');
  assert.equal((await publicWorld.journey()).souk.market.reports,1);
  await publicWorld.travel('spiceshop'); await publicWorld.approach('soukspicer',true); await click('Check the next quotes'); await click('Reveal answer'); await click('Continue after reveal');
  assert.equal((await publicWorld.journey()).souk.market.round,1); assert.deepEqual((await publicWorld.journey()).souk.market.confirmed,['asal','qumash','sabun']);
  await page.reload(); await page.getByRole('button',{name:'Explore the opening',exact:true}).waitFor(); await page.getByLabel('Opening world',{exact:true}).locator('canvas').waitFor(); await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'}); await page.waitForTimeout(100);
  await publicWorld.approach('soukspicer',true); await moment().getByText('All three cards are in place. Tell Hassan beside the fountain.',{exact:true}).waitFor(); await click('Pause the price cards');
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click(); await page.getByRole('button',{name:'Reset this Souk',exact:true}).click();
  assert.equal((await publicWorld.journey()).souk.market.stage,'idle'); assert.equal((await publicWorld.journey()).souk.market.reports,0);
  await publicWorld.travel('ibrahimlibrary');await publicWorld.approach('catalogue-table:book');await click('Skip practice');assert.equal((await publicWorld.journey()).scholars.stage,'ready');assert.deepEqual((await publicWorld.journey()).scholars.attempts,[]);
  await publicWorld.approach('ibrahim',true);await click('Work on the catalogue labels');await click('Tell Ibrahim the catalogue is repaired');await click('Back to the Quarter');
  await publicWorld.approach('verse-table');await click('water: 16:10');assert.equal(await moment().locator('mark').innerText(),'مَآءً');await moment().getByText('Quran 16:10',{exact:true}).scrollIntoViewIfNeeded();await page.screenshot({path:'/tmp/gogo-opening-demo/production-scholars-quran-phone.png'});await click('Back to the Quarter');
  await page.reload();await page.getByText('Opening the village...', {exact:true}).waitFor({state:'hidden'});assert.equal((await publicWorld.journey()).scholars.stage,'reported');
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset this Scholars’ Quarter',exact:true}).click();assert.equal((await publicWorld.journey()).scholars.stage,'idle');
  await publicWorld.travel('ibrahimlibrary');await publicWorld.approach('catalogue-table:gold');await click('Reveal answer');await click('Continue after reveal');assert.equal((await publicWorld.journey()).scholars.labels.length,3);
  await publicWorld.travel('kuttab');await publicWorld.approach('writing-desk');const paper=moment().locator('canvas');await paper.click({position:{x:50,y:50}});assert.equal(await paper.evaluate((c)=>Array.from(c.getContext('2d').getImageData(0,0,320,160).data).some((v)=>v>0)),true);await click('Clear this paper');assert.equal(await paper.evaluate((c)=>Array.from(c.getContext('2d').getImageData(0,0,320,160).data).some((v)=>v>0)),false);await click('Back to the Quarter');
  assert.deepEqual(errors, []);
  await publicWorld.travel('writingroom'); await publicWorld.approach('record-desk:well'); await click('Skip practice');
  assert.equal((await publicWorld.journey()).scholars.townRecords.phase,'ready'); assert.deepEqual((await publicWorld.journey()).scholars.townRecords.attempts,[]);
  await publicWorld.travel('ibrahimlibrary'); await publicWorld.approach('ibrahim',true); await click('Tell Ibrahim the town records are written'); await click('Back to the Quarter');
  await page.reload(); await page.getByRole('button',{name:'Explore the opening',exact:true}).waitFor(); await page.getByLabel('Opening world',{exact:true}).locator('canvas').waitFor(); await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'}); await page.waitForTimeout(100); assert.equal((await publicWorld.journey()).scholars.townRecords.phase,'reported');
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click(); await page.getByRole('button',{name:'Reset this Scholars’ Quarter',exact:true}).click();
  assert.equal((await publicWorld.journey()).scholars.townRecords.phase,'idle');
  await publicWorld.travel('village'); await publicWorld.approach('town-record:well'); await click('Reveal answer'); await click('Continue after reveal');
  assert.deepEqual((await publicWorld.journey()).scholars.townRecords.observed,['well']);
  await publicWorld.travel('kuttab'); await publicWorld.approach('samira',true); await click('Prepare paper for the town records'); await click('Skip practice');
  await publicWorld.travel('writingroom'); await publicWorld.approach('record-desk:school'); await click('Reveal answer'); await click('Continue after reveal');
  assert.equal((await publicWorld.journey()).scholars.townRecords.phase,'ready'); assert.deepEqual((await publicWorld.journey()).scholars.townRecords.attempts,[]);
  await page.screenshot({path:'/tmp/gogo-opening-demo/production-town-records-phone.png'});
  await publicWorld.travel('schoolgarden'); await publicWorld.approach('garden-gazelle'); await click('Skip practice');
  await moment().getByText('One new letter',{exact:true}).waitFor(); await click('Reveal answer'); await moment().getByText('غ: ghayn',{exact:true}).waitFor(); await click('Continue after reveal');
  await page.screenshot({path:'/tmp/gogo-opening-demo/production-gazelle-phone.png'});
  await publicWorld.travel('ibrahimlibrary'); await publicWorld.approach('ibrahim',true); await click('Try the Scholars’ Quarter word trial'); await click('Complete this trial for the demo');
  assert.equal(await page.evaluate(()=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).demo).opening.facts.scholarsPassed),true);
  await page.reload(); await page.getByRole('button',{name:'Explore the opening',exact:true}).waitFor(); await page.getByLabel('Opening world',{exact:true}).locator('canvas').waitFor(); await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'}); await page.waitForTimeout(100);
  await publicWorld.approach('ibrahim',true); await click('Try the Scholars’ Quarter word trial'); await moment().getByText(/The Quarter word trial is complete/).waitFor(); await page.screenshot({path:'/tmp/gogo-opening-demo/production-quarter-trial-phone.png'}); await click('Continue');
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click(); await page.getByRole('button',{name:'Reset this Scholars’ Quarter',exact:true}).click();
  assert.equal(await page.evaluate(()=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).demo).opening.facts.scholarsPassed),undefined);
  console.log('Production: earlier district controls complete; Caravan Road next.');
  await publicWorld.travel('fortcellar'); await publicWorld.approach('route-marker:return'); await click('Reveal answer'); await click('Continue after reveal');
  assert.deepEqual((await publicWorld.journey()).caravan.checked,['return']); assert.deepEqual((await publicWorld.journey()).caravan.attempts,[]);
  await publicWorld.travel('dunewest'); await publicWorld.approach('route-marker:camp'); await click('Hear the landmark clue');
  await moment().getByLabel('Write the familiar direction word.').waitFor(); await moment().getByLabel('Write the familiar direction word.').fill('غَرْبٌ');
  await page.screenshot({path:'/tmp/gogo-opening-demo/production-caravan-direction-phone.png'});
  await click('Practise saying the location'); await click('Record my voice');
  await moment().getByText('The microphone is unavailable. You can say it to yourself and continue.',{exact:true}).waitFor(); await click('Continue'); await click('Use my written direction'); await moment().getByText('This marker is checked. Rashid can read it on your return.',{exact:true}).waitFor(); await click('Back to the road');
  assert.deepEqual((await publicWorld.journey()).caravan.checked,['return','camp']); assert.deepEqual((await publicWorld.journey()).caravan.attempts,[]);
  await publicWorld.travel('duneeast'); await publicWorld.approach('route-marker:fort'); await click('Hear the landmark clue'); await moment().getByLabel('Write the familiar direction word.').waitFor();
  await click('Show the meaning and choices'); await click('شَمَالٌ'); await moment().getByText('This marker is checked. Rashid can read it on your return.',{exact:true}).waitFor(); await click('Back to the road');
  assert.deepEqual((await publicWorld.journey()).caravan.checked,['return','camp','fort']); assert.deepEqual((await publicWorld.journey()).caravan.attempts,[]);
  await publicWorld.travel('dunewest'); await publicWorld.approach('captainrashid',true); await click('Skip practice'); await click('Tell Rashid the route is checked');
  assert.equal((await publicWorld.journey()).caravan.phase,'reported'); await page.screenshot({path:'/tmp/gogo-opening-demo/production-caravan-route-phone.png'});
  await click('Try the Caravan Road word trial'); await click('Complete this trial for the demo');
  assert.equal(await page.evaluate(()=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).demo).opening.facts.caravanPassed),true);
  await page.reload(); await page.getByRole('button',{name:'Explore the opening',exact:true}).waitFor(); await page.getByText('Opening the village...', {exact:true}).waitFor({state:'hidden'}); await page.waitForTimeout(100);
  await publicWorld.approach('captainrashid',true); await click('Try the Caravan Road word trial'); await moment().getByText(/Caravan Road word trial is complete/).waitFor(); await page.screenshot({path:'/tmp/gogo-opening-demo/production-caravan-trial-phone.png'}); await click('Continue');
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click(); await page.getByRole('button',{name:'Reset this Caravan Road',exact:true}).click();
  assert.equal((await publicWorld.journey()).caravan.phase,'idle');
  assert.equal(await page.evaluate(()=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).demo).opening.facts.caravanPassed),undefined);
  await publicWorld.travel('travellertent'); await publicWorld.approach('safiya',true); await click('Remember the departure stop');
  await page.getByLabel('Departure note',{exact:true}).selectOption('2'); await click('Skip practice'); await click('Close');
  for (const [round, next] of [[2,['libraryborder','next-world-post']],[0,['duneeast','suhayb']],[1,null]]) {
    await publicWorld.travel('dunewest'); await publicWorld.approach('captainrashid',true); await click('Plan a caravan departure'); await click('Report this travel stop to Rashid');
    if (next) {
      await click('Plan the next travel note');
      if(round===2){
        for(const [index,id] of ['dpOffer','dpWhere','dpRepeat'].entries()){
          await click('Hear Rashid'); await page.getByLabel('Write the practised travel reply.',{exact:true}).fill(DEPARTURE_LINES[id].ar); await click('Use my written travel reply');
          await moment().getByText(`Turn ${index+2} of 6.`,{exact:true}).waitFor();
        }
        const talking=(await publicWorld.journey()).caravan.departure;
        assert.equal(talking.turn,3); assert.equal(talking.repetitions,1); assert.deepEqual(talking.attempts,[]); assert.deepEqual(talking.practised,[]);
        await click('Hear Rashid'); for(let i=1;i<=3;i++)await click(`Hear travel reply ${i}`);
        await moment().locator('[data-departure-choice="dpGoNorth"]').click();
        await moment().getByText('Turn 5 of 6.',{exact:true}).waitFor();
        assert.equal((await publicWorld.journey()).caravan.departure.turn,4);
      }
      await click('Skip practice'); await click('Close');
      await publicWorld.travel(next[0]); await publicWorld.approach(next[1],next[1]==='suhayb'); await click('Remember the departure stop');
      await click('Reveal answer'); await click('Continue after reveal'); await click('Close');
    }
  }
  await page.screenshot({path:'/tmp/gogo-opening-demo/production-departure-reports-phone.png'}); await click('Close');
  let departure = (await publicWorld.journey()).caravan.departure;
  assert.deepEqual(departure.reports,[0,1,2]); assert.deepEqual(departure.attempts,[]); assert.deepEqual(departure.practised,[]);
  assert.equal((await publicWorld.journey()).caravan.phase,'idle');
  await page.reload(); await page.getByRole('button',{name:'Explore the opening',exact:true}).waitFor(); await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'}); await page.waitForTimeout(100);
  assert.deepEqual((await publicWorld.journey()).caravan.departure.reports,[0,1,2]);
  await publicWorld.approach('departure-plan'); await page.screenshot({path:'/tmp/gogo-opening-demo/production-departure-plan-phone.png'}); await click('Close');
  await publicWorld.travel('fortcellar'); await publicWorld.approach('route-marker:return'); await click('Skip practice');
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click(); await page.getByRole('button',{name:'Reset these departure notes',exact:true}).click();
  departure = (await publicWorld.journey()).caravan.departure;
  assert.equal(departure.phase,'idle'); assert.deepEqual(departure.reports,[]); assert.deepEqual((await publicWorld.journey()).caravan.checked,['return']);
  console.log('Production: departure controls complete; first manuscript next.');
  await publicWorld.travel('librarycourt'); await publicWorld.approach('welcome-register'); await click('Reveal answer'); await click('Continue after reveal');
  assert.deepEqual((await publicWorld.journey()).campaign.pages,[]); assert.deepEqual((await publicWorld.journey()).campaign.arrivals,['ancient_library']); await click('Back to the world');
  await publicWorld.travel('libraryborder'); await publicWorld.approach('master-folio'); await click('Skip practice');
  assert.deepEqual((await publicWorld.journey()).campaign.pages,['oasis_village']);
  assert.equal(await page.evaluate(()=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).demo).opening.facts.oasisMasterPassed),undefined);
  await click('Back to the world');
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click(); await page.getByRole('button',{name:'Reset the first scholar and page',exact:true}).click();
  assert.deepEqual((await publicWorld.journey()).campaign,{met:[],pages:[],arrivals:[]}); assert.deepEqual((await publicWorld.journey()).caravan.checked,['return']);
  await publicWorld.approach('nabilmaster',true); await click('Try the Oasis scholar challenge'); await click('Complete this trial for the demo'); await click('Look at Nabil’s folio'); await click('Collect the Oasis page');
  await page.screenshot({path:'/tmp/gogo-opening-demo/production-oasis-page-phone.png'}); await click('Back to the world');
  await page.screenshot({path:'/tmp/gogo-opening-demo/production-oasis-folio-world-phone.png'});
  await page.reload(); await page.getByRole('button',{name:'Explore the opening',exact:true}).waitFor(); await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'}); await page.waitForTimeout(100);
  assert.deepEqual((await publicWorld.journey()).campaign.pages,['oasis_village']);
  await publicWorld.approach('master-folio'); assert.equal(await moment().getByRole('button',{name:'Collect the Oasis page',exact:true}).count(),0); await click('Back to the world');
  await publicWorld.travel('librarycourt'); await publicWorld.approach('hudaregistrar',true); await click('Show the Oasis page'); await click('Back to the world');
  await page.screenshot({path:'/tmp/gogo-opening-demo/production-library-arrival-world-phone.png'});
  await page.reload(); await page.getByRole('button',{name:'Explore the opening',exact:true}).waitFor(); await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'}); await page.waitForTimeout(100);
  assert.deepEqual((await publicWorld.journey()).campaign.arrivals,['ancient_library']);
  assert.equal(await page.evaluate(()=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).demo).opening.facts.caravanPassed),undefined);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).opening),undefined);
  assert.equal(await page.evaluate(()=>localStorage.getItem('persist:gogo-arabic')),null);
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click(); await page.getByRole('button',{name:'Reset the first scholar and page',exact:true}).click();
  assert.deepEqual((await publicWorld.journey()).campaign,{met:[],pages:[],arrivals:[]}); assert.deepEqual((await publicWorld.journey()).caravan.checked,['return']);
  assert.equal(await page.evaluate(()=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).demo).opening.facts.oasisMasterPassed),undefined);
  console.log('Production: first scholar controls complete; Library entrance next.');
  await publicWorld.travel('librarycourt'); await publicWorld.approach('visitor-register'); await click('Help the Library visitors'); await click('Back to the Library');
  await publicWorld.approach('leenreader',true); await click('Hear Leen’s request');
  for(let i=1;i<=3;i++) await click(`Hear room direction ${i}`);
  await moment().locator('[data-library-direction="libToRead"]').click();
  await moment().getByText('Leen is waiting in the welcome reading room.',{exact:true}).waitFor(); await click('Back to the Library');
  await publicWorld.approach('mazinwriter',true); await click('Hear Mazin’s request');
  await moment().getByLabel('Write the practised room direction.').fill(LIBRARY_LINES.libToWrite.ar); await page.screenshot({path:'/tmp/gogo-opening-demo/production-library-writing-phone.png'}); await click('Use my written room direction');
  await moment().getByText('Mazin is waiting in Adil’s writing room at the courier desk.',{exact:true}).waitFor(); await click('Back to the Library');
  let library=(await publicWorld.journey()).libraryEntrance;
  assert.deepEqual(library.assigned,['leenreader','mazinwriter']); assert.deepEqual(library.attempts,[]); assert.deepEqual(library.practised,[]);
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click(); await page.getByRole('button',{name:'Reset this Library entrance',exact:true}).click();
  for(const [map,id] of [['librarycourier','courier-writing-table'],['librarywelcome','reading-table:0'],['librarytearoom','tea-reading-table']]){
    await publicWorld.travel(map); await publicWorld.approach(id); await click('Skip practice'); await click('Back to the Library');
  }
  library=(await publicWorld.journey()).libraryEntrance;
  assert.equal(library.phase,'ready'); assert.deepEqual(library.attempts,[]); assert.deepEqual(library.practised,[]); assert.deepEqual((await publicWorld.journey()).campaign.pages,[]);
  await publicWorld.travel('librarycourt'); await publicWorld.approach('visitor-register'); await click('Report the three arrivals to Huda');
  await page.screenshot({path:'/tmp/gogo-opening-demo/production-library-register-phone.png'});
  await click('Try the Library entrance word trial'); await click('Complete this trial for the demo'); await click('Back to the Library');
  await page.reload(); await page.getByRole('button',{name:'Explore the opening',exact:true}).waitFor(); await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'}); await page.waitForTimeout(100);
  assert.equal((await publicWorld.opening()).facts.libraryEntrancePassed,true); assert.equal((await publicWorld.opening()).facts.oasisMasterPassed,undefined);
  await publicWorld.travel('librarywelcome'); await publicWorld.approach('joined-word-board'); await click('Reveal answer'); await click('Continue after reveal'); await click('Back to the Library');
  assert.equal((await publicWorld.journey()).libraryEntrance.joins.length,3);
  await page.screenshot({path:'/tmp/gogo-opening-demo/production-library-welcome-world-phone.png'});
  await publicWorld.travel('libraryborder'); await publicWorld.approach('master-folio'); await click('Skip practice'); await click('Back to the world');
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click(); await page.getByRole('button',{name:'Reset this Library entrance',exact:true}).click();
  assert.deepEqual((await publicWorld.journey()).libraryEntrance,freshLibraryEntrance()); assert.deepEqual((await publicWorld.journey()).campaign.pages,['oasis_village']);
  assert.equal((await publicWorld.opening()).facts.libraryEntrancePassed,undefined); assert.equal(await page.evaluate(()=>localStorage.getItem('persist:gogo-arabic')),null);
  console.log('Production: Library entrance controls complete.');
  console.log('Production: Binders’ Lane controls next.');
  await publicWorld.travel('dryingroom');await publicWorld.approach('drying-rack');await click('Skip practice');await click('Back to Binders’ Lane');
  assert.equal((await publicWorld.journey()).binders.phase,'binding');
  await publicWorld.travel('bindingworkshop');await publicWorld.approach('binding-book');
  for(let turn=0;turn<6;turn++){
    const spec=binderTurn(turn);await click('Hear Farid');
    await moment().getByRole('button',{name:'Show the meaning and reply models',exact:true}).waitFor();
    if(turn===4){await moment().getByLabel('Write the reply you have practised.').fill(binderLine(spec.answer,NATIVE_WORDS).ar);await click('Use my written reply');}
    else {for(let i=0;i<spec.choices.length;i++)await click(`Hear reply model ${i+1}`);await moment().locator(`[data-binder-reply="${spec.answer}"]`).click();}
    await page.waitForFunction(t=>JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic')).oasisJourney).binders.turn===t,turn+1);
  }
  assert.deepEqual((await publicWorld.journey()).binders.attempts,[]);assert.deepEqual((await publicWorld.journey()).binders.practised,[]);assert.equal((await publicWorld.journey()).binders.repetitions,1);
  await click('Try the Binders’ Lane word trial');await click('Complete this trial for the demo');await click('Back to Binders’ Lane');
  await publicWorld.travel('binderyard');await publicWorld.approach('yard-book');await click('Return the bound book to Rafiq');await click('Read the repaired book with Rafiq');await click('Back to Binders’ Lane');
  await page.screenshot({path:'/tmp/gogo-opening-demo/production-binder-book-world-phone.png'});
  await publicWorld.travel('paperlane');await publicWorld.approach('vowel-board');await click('Reveal answer');await click('Continue after reveal');await click('Back to Binders’ Lane');
  await publicWorld.travel('binderhome');await publicWorld.approach('bookmark-paper');await click('Put ink on the bookmark');await click('Back to Binders’ Lane');
  await page.reload();await page.getByRole('button',{name:'Explore the opening',exact:true}).waitFor();await page.getByText('Opening the village...',{exact:true}).waitFor({state:'hidden'});
  assert.equal((await publicWorld.journey()).binders.phase,'reported');assert.equal((await publicWorld.journey()).binders.bookmark,'hibr');assert.equal((await publicWorld.opening()).facts.bindersPassed,true);assert.equal((await publicWorld.opening()).facts.libraryEntrancePassed,undefined);
  await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset this Binders’ Lane',exact:true}).click();
  assert.deepEqual((await publicWorld.journey()).binders,freshBinders());assert.deepEqual((await publicWorld.journey()).campaign.pages,['oasis_village']);assert.equal((await publicWorld.opening()).facts.bindersPassed,undefined);
  for(const[map,id,phase]of [['bindingworkshop','binding-book','ready'],['paperstore','paper-folios:0','drying']]){
    await publicWorld.travel(map);await publicWorld.approach(id);await click('Skip practice');await click('Back to Binders’ Lane');assert.equal((await publicWorld.journey()).binders.phase,phase);
    await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByRole('button',{name:'Reset this Binders’ Lane',exact:true}).click();
  }
  assert.equal(await page.evaluate(()=>localStorage.getItem('persist:gogo-arabic')),null);
  await runCatalogueProduction(page,publicWorld);
  await runScriptProduction(page,publicWorld);
  await runObservatoryProduction(page,publicWorld);
  const normalProfiles = [];
  for (const profile of ['beginner', 'letters', 'reader']) {
    const normal = await browser.newPage({ viewport: { width: 390, height: 844 } });
    normal.on('pageerror', (error) => errors.push(error.message));
    normal.on('response', (response) => { if (response.url().includes('/assets/opening/')) art.push({ url: new URL(response.url()).pathname, status: response.status(), contentRange: response.headers()['content-range'] || null }); });
    await normal.addInitScript(() => {
      if (window.AudioContext) window.AudioContext.prototype.resume = () => Promise.resolve();
      const NativeAudio = window.Audio; window.Audio = function (src) { const audio = new NativeAudio(src); audio.muted = true; return audio; };
    });
    await normal.goto(`${base}/?mode=normal`);
    await normal.getByRole('button', { name: 'Play normally', exact: true }).click();
    await normal.getByPlaceholder('Enter name').fill('Production opening');
    await normal.getByRole('button', { name: 'Begin your Arabic learning journey', exact: true }).click();
    await normal.getByLabel('Opening world', { exact: true }).locator('canvas').waitFor();
    await normal.getByText('Opening the village...', { exact: true }).waitFor({ state: 'hidden' });
    const room = OPENING_PLACEMENTS.maps.bedroom;
    const tap = async (id) => {
      const root = await normal.evaluate(() => JSON.parse(localStorage.getItem('persist:gogo-arabic') || '{}'));
      const position = root.opening ? JSON.parse(root.opening).position : room.start;
      const item = room.interactions.find((item) => item.id === id), zoom = 2, vw = 390 / zoom, vh = 844 / zoom;
      const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
      const cx = room.width * 16 < vw ? room.width * 8 : clamp(position.x * 16 + 8, vw / 2, room.width * 16 - vw / 2);
      const cy = room.height * 16 < vh ? room.height * 8 : clamp(position.y * 16 + 8, vh / 2, room.height * 16 - vh / 2);
      await normal.mouse.click(195 + (item.x * 16 + 8 - cx) * zoom, 422 + (item.y * 16 + 8 - cy) * zoom);
      try { await normal.getByRole('dialog', { name: 'Opening moment' }).waitFor(); }
      catch (error) { await normal.screenshot({ path: `/tmp/gogo-opening-demo/production-normal-${profile}-failure.png` }); console.error('Normal production tap:', { profile, id, position, cx, cy, item }); throw error; }
    };
    await tap('mumsign');
    await normal.getByRole('button', { name: { beginner: 'Not yet', letters: 'Some letters', reader: 'Yes, my home' }[profile], exact: true }).click();
    await normal.waitForFunction((profile) => JSON.parse(JSON.parse(localStorage.getItem('persist:gogo-arabic')).opening).profile === profile, profile);
    await tap('bed'); await normal.getByRole('button', { name: 'Learn this word', exact: true }).click();
    await normal.getByRole('button', { name: 'Hear the word', exact: true }).click();
    await normal.getByRole('button', { name: 'Choose the word', exact: true }).waitFor();
    await normal.waitForFunction(() => !Array.from(document.querySelectorAll('button')).find((button) => button.textContent === 'Choose the word')?.disabled);
    await normal.getByRole('button', { name: 'Choose the word', exact: true }).click();
    await normal.locator('[data-opening-question="sarir"]').waitFor();
    assert.equal(await normal.locator('[data-opening-question="sarir"]').getAttribute('data-modality'), profile === 'beginner' ? 'listen' : 'read');
    await normal.screenshot({ path: `/tmp/gogo-opening-demo/production-normal-${profile}.png` }); normalProfiles.push(profile);
    await normal.close();
  }
  const unexpected = art.filter((entry, index) => !entry.url.startsWith('/gogo-arabic/assets/opening/') || !(entry.status === 200
    || entry.status === 304 && art.slice(0, index).some((previous) => previous.url === entry.url && previous.status === 200)
    || entry.url.endsWith('.m4a') && entry.status === 206 && /^bytes \d+-\d+\/\d+$/.test(entry.contentRange || '')));
  assert.deepEqual(unexpected, []); assert.deepEqual(errors, []);
  const result = { browser: 'Firefox', localProductionBuild: true, buildVersion, basePath: '/gogo-arabic/', openingArtAndVoiceRequests: art.length, allOpeningRequestsSuccessful: true, audioPartialResponses: art.filter((entry) => entry.status === 206).length, cachedRevalidations: art.filter((entry) => entry.status === 304).length, connectedDemoPlacesVisited: Object.keys(OPENING_PLACEMENTS.maps), productionGrovesStudiesReachedThroughPublicWorldControls:true, productionSpringDeliveryEchoStudyTrialAndResetReachedThroughPublicControls:true, productionSpringRouteTalkSkipArbitrarySourceGardenReportReloadAndReset:true, productionSoukPurchaseCraftMealTrialReloadAndResetThroughPublicControls:true,productionSoukPriceCardsSkipReportChangedQuotesRevealReloadAndReset:true,productionScholarsCatalogueSkipReportQuranPageReloadResetAndReveal:true,productionScholarsWritingDotAndClear:true,productionTownRecordsArbitraryWritingSitePaperSkipReportReloadResetAndReveal:true,productionGazelleGhaynAndQuarterTrialSkipReloadAndReset:true,productionCaravanMarkerRevealRouteSkipReportTrialReloadAndScopedReset:true,productionCaravanDirectionModelAndDeniedRecording:true,productionCorrectDemoWritingChecksMarkerWithoutLearningAttempt:true,productionCorrectDemoSelectionChecksMarkerWithoutLearningAttempt:true,productionDepartureArbitraryRainThenNorthEastSkipsReportsAndReload:true,productionDepartureHasNoPracticeOrEarlierRoadFacts:true,productionDepartureActualDemoWritingClarificationAndSelectionWithoutPractice:true,productionDepartureScopedResetPreservesRouteMarker:true,productionIndependentLibraryArrivalAndPageSkipWithoutEarlierFacts:true,productionOasisMasterDemoPassPageOnceArrivalReloadAndScopedReset:true,productionFirstScholarResetPreservesRoadMarkerAndNoNormalOpeningSave:true,productionLibrarySelectedAndWrittenDemoDirectionsWithoutLearningAttempts:true,productionLibraryArbitraryRoomSkipsReportTrialJoiningRevealReloadAndReset:true,productionLibraryResetPreservesFirstPageAndNoNormalSave:true,productionBindersSelectedWrittenExchangeAndActualRepeatWithoutLearning:true,productionBindersIndependentSkipsTrialReportMarkRevealBookmarkReloadReset:true,productionBindersResetPreservesFirstPageAndNormalSaveAbsent:true,productionCatalogueTwelveTurnsActualRepeatsAndWrittenRepliesWithoutLearning:true,productionCataloguePhysicalCopiesCardsDeliveryReturnAndTextures:true,productionCatalogueIndependentSkipsPointingRevealListTrialReloadReset:true,productionCatalogueResetPreservesBindersFirstPageAndNormalSaveAbsent:true,noDevelopmentSceneOrStoreHooks:true, articleRevealAndThreeLabelSkips:true, orderConversationSkipWithoutEarlierFactsOrAttempts:true, scopedGrovesReset:true, normalFreshEntryProfiles: normalProfiles, actualMutedModelPlayback: true, practiseModalityMatchesProfile: true, errors };
  await fs.writeFile('/tmp/gogo-opening-demo/build-result.json', JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify(result));
} catch (error) {
  await page.screenshot({ path: '/tmp/gogo-opening-demo/build-failure.png' }).catch(() => {});
  console.error('Firefox opening build failed:', error.message, 'Page errors:', errors, 'Failed art:', failed);
  throw error;
} finally { await browser.close(); }
