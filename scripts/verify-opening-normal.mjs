import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {openingBrowser} from './opening-browser-helpers.mjs';
import { WORDS, PHRASES, LETTERS, DISTRICT } from '../experiments/five/shared/data.js';

const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const profile = process.env.GOGO_PROFILE || 'beginner';
assert.ok(['beginner', 'letters', 'reader'].includes(profile));
const output = `/tmp/gogo-opening-normal-${profile}`;
await fs.mkdir(output, { recursive: true });
const browser = await firefox.launch({ headless: true, firefoxUserPrefs: { 'media.navigator.streams.fake': true, 'media.navigator.permission.disabled': true } });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.addInitScript(() => {
  if (window.AudioContext) window.AudioContext.prototype.resume = () => Promise.resolve();
  HTMLMediaElement.prototype.play = function () { setTimeout(() => this.dispatchEvent(new Event('ended')), 5); return Promise.resolve(); };
  window.__MIC_STREAMS__ = [];
  const getMedia = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
  navigator.mediaDevices.getUserMedia = async (...args) => { const stream = await getMedia(...args); window.__MIC_STREAMS__.push(stream); return stream; };
  if (window.speechSynthesis) window.speechSynthesis.speak = () => {};
});
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));
const state = () => page.evaluate(() => window.__GOGO_STORE__.getState());
const flush = () => page.evaluate(() => window.__GOGO_PERSISTOR__.flush());
const sceneState = () => page.evaluate(() => {
  const scene = window.__OPENING_GAME__?.scene.getScene('OpeningScene');
  return scene?.walker ? { map: scene.map.id, position: scene.walker.position, path: scene.walker.path, frozen: scene.frozen, bread: scene.breadArt.visible, zoom: scene.cameras.main.zoom } : null;
});
async function normalSave() {
  return page.evaluate(async () => {
    const local = Object.fromEntries(Object.keys(localStorage).filter((key) => !key.startsWith('gogo-demo:')).sort().map((key) => [key, localStorage.getItem(key)]));
    const idb = await new Promise((resolve, reject) => {
      const request = indexedDB.open('gogo-arabic-idb', 1);
      request.onsuccess = () => {
        const db = request.result;
        const transaction = db.transaction('redux-state', 'readonly');
        const get = transaction.objectStore('redux-state').getAll();
        get.onsuccess = () => resolve(get.result); get.onerror = () => reject(get.error);
        transaction.oncomplete = () => db.close();
      };
      request.onerror = () => reject(request.error);
    });
    return { local, idb };
  });
}
async function ready(map) {
  await page.waitForFunction((map) => {
    const game = window.__OPENING_GAME__, scene = game?.scene.getScene('OpeningScene');
    return scene?.walker && game.loop.frame > 2 && (!map || scene.map.id === map);
  }, map);
}
async function settle() {
  await page.waitForFunction(() => {
    const scene = window.__OPENING_GAME__?.scene.getScene('OpeningScene');
    return scene?.walker && !scene.walker.motion && (scene.frozen || !scene.walker.path.length);
  }, undefined, { timeout: 20000 });
}
async function screenPoint(x, y) {
  return page.evaluate(({ x, y }) => {
    const scene = window.__OPENING_GAME__.scene.getScene('OpeningScene'), camera = scene.cameras.main;
    const point = camera.matrix.transformPoint(x * 16 + 8 - camera.scrollX, y * 16 + 8 - camera.scrollY);
    const bounds = scene.game.canvas.getBoundingClientRect();
    return { x: bounds.x + point.x * bounds.width / scene.scale.width, y: bounds.y + point.y * bounds.height / scene.scale.height };
  }, { x, y });
}
async function tap(x, y) {
  const point = await screenPoint(x, y);
  assert.ok(point.x >= 0 && point.x < 390 && point.y > 70 && point.y < 684, `World point is visible: ${x},${y} => ${JSON.stringify(point)}`);
  await page.mouse.click(point.x, point.y); await settle();
  if (await page.evaluate(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').lastInteraction?.review)) { await answerQuestion(); return false; }
  return true;
}
// Read the actual collision contract to choose on-screen walk targets. Movement itself uses mouse taps.
async function approach(id, person = false) {
  for (let attempt = 0; attempt < 12; attempt++) {
    const target = await page.evaluate(({ id, person }) => {
      const scene = window.__OPENING_GAME__.scene.getScene('OpeningScene');
      const item = (person ? scene.map.people : scene.map.interactions).find((entry) => entry.id === id);
      if (!item) throw new Error(`Missing ${id} in ${scene.map.id}`);
      return { x: item.x, y: item.y, map: scene.map.id };
    }, { id, person });
    const point = await screenPoint(target.x, target.y);
    if (point.x > 8 && point.x < 382 && point.y > 70 && point.y < 684) { if (await tap(target.x, target.y)) return; continue; }
    const waypoint = await page.evaluate(async ({ id, person }) => {
      const { openingBlocked } = await import('/src/data/opening/placements.js');
      const scene = window.__OPENING_GAME__.scene.getScene('OpeningScene'), map = scene.map, camera = scene.cameras.main;
      const item = (person ? map.people : map.interactions).find((entry) => entry.id === id);
      const bounds = item.bounds || { x: item.x, y: item.y, width: 1, height: 1 };
      const start = scene.walker.position, key = (p) => `${p.x},${p.y}`;
      const queue = [{ x: start.x, y: start.y }], previous = new Map([[key(start), null]]);
      const portals = new Set(map.interactions.filter((entry) => entry.warp && entry.id !== id).map(key));
      let end = null;
      for (let index = 0; index < queue.length; index++) {
        const current = queue[index];
        if (Math.abs(current.x - bounds.x) + Math.abs(current.y - bounds.y) <= 1) { end = current; break; }
        for (const [dx, dy] of [[0, 1], [-1, 0], [1, 0], [0, -1]]) {
          const next = { x: current.x + dx, y: current.y + dy }, nextKey = key(next);
          if (previous.has(nextKey) || openingBlocked(map, next.x, next.y) || portals.has(nextKey)) continue;
          previous.set(nextKey, key(current)); queue.push(next);
        }
      }
      if (!end) throw new Error(`No route to ${id}`);
      const path = [];
      for (let cursor = key(end); cursor && cursor !== key(start); cursor = previous.get(cursor)) {
        const [x, y] = cursor.split(',').map(Number); path.unshift({ x, y });
      }
      let visible = null;
      for (const next of path) {
        const screen = camera.matrix.transformPoint(next.x * 16 + 8 - camera.scrollX, next.y * 16 + 8 - camera.scrollY);
        if (screen.x < 24 || screen.x > 366 || screen.y < 80 || screen.y > 670) break;
        visible = next;
      }
      return visible;
    }, { id, person });
    assert.ok(waypoint, `A visible route exists towards ${id}`); await tap(waypoint.x, waypoint.y);
  }
  throw new Error(`Approach did not reach ${id}`);
}
async function moment() { await page.getByRole('dialog', { name: 'Opening moment' }).waitFor(); }
async function skip() { await page.getByRole('button', { name: 'Skip practice', exact: true }).click(); }

const dialog = () => page.getByRole('dialog', { name: 'Opening moment' });
async function answerQuestion({ wrong = false, reveal = false } = {}) {
  const question = page.locator('[data-opening-question]'); await question.waitFor();
  const id = await question.getAttribute('data-opening-question'), modality = await question.getAttribute('data-modality');
  const choices=await question.locator('[data-opening-choice]').evaluateAll(items=>items.map(el=>el.dataset.openingChoice));
  assert.ok(choices.length>0&&choices.includes(id));const learned=(await state()).opening.words;
  assert.ok(choices.every(choice=>learned[choice]?.taughtAt&&learned[choice].modalities?.[modality]?.taughtAt),'Every visible choice has teaching evidence in this modality');
  if (modality === 'listen') await question.getByRole('button', { name: 'Hear the question', exact: true }).click();
  if (reveal) await question.getByRole('button', { name: 'Show the word and meaning', exact: true }).click();
  const correct = question.getByRole('button', { name: modality === 'read' ? WORDS[id].ar : WORDS[id].en, exact: true });
  if (wrong) await question.locator('button').filter({ has: page.locator('[lang="ar"], img') }).filter({ hasNotText: modality === 'read' ? WORDS[id].ar : WORDS[id].en }).first().click();
  else await correct.click();
  if(choices.length===1){await question.getByText('Practised with support.',{exact:true}).waitFor();assert.equal((await state()).opening.words[id].modalities[modality].independent,0);}
  await question.getByRole('button', { name: 'Continue', exact: true }).click();
  return id;
}
async function phrase(id) { await dialog().getByRole('button', { name: new RegExp(PHRASES[id].ar) }).click(); }
async function speech(record = false) {
  if (record) {
    if (profile === 'letters') await page.evaluate(() => { navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException('Permission denied', 'NotAllowedError')); });
    await dialog().getByRole('button', { name: 'Record my voice', exact: true }).click();
    if (profile === 'letters') await dialog().getByText('The microphone is unavailable. You can say it to yourself and continue.').waitFor();
    else {
      await dialog().getByRole('button', { name: 'Stop recording', exact: true }).waitFor();
      await page.waitForTimeout(400);
      await dialog().getByRole('button', { name: 'Stop recording', exact: true }).click();
      await dialog().getByRole('button', { name: 'Replay me, then the model', exact: true }).click();
    }
  }
  await dialog().getByRole('button', { name: 'Continue', exact: true }).click();
}
async function letter(index) {
  await dialog().getByRole('button', { name: 'Hear this letter', exact: true }).click();
  await dialog().getByRole('button', { name: LETTERS[index].letter, exact: true }).click();
  await dialog().getByRole('button', { name: 'Continue', exact: true }).click();
}
async function teachWord() {
  await dialog().getByRole('button', { name: 'Hear the word', exact: true }).click();
  await dialog().getByRole('button', { name: 'Choose the word', exact: true }).click();
  const id = await answerQuestion(); await speech(); return id;
}
async function throughDoor(to) {
  const id = await page.evaluate((to) => window.__OPENING_GAME__.scene.getScene('OpeningScene').map.interactions.find((item) => item.kind === 'door' && item.warp?.to === to).id, to);
  await approach(id);
}
try {
  await page.goto(`${base}/?mode=normal`);
  await page.getByRole('button', { name: 'Play normally', exact: true }).click();
  await page.getByPlaceholder('Enter name').fill('Opening learner');
  await page.getByRole('button', { name: 'Begin your Arabic learning journey', exact: true }).click();
  await ready('bedroom');
  const legacyBefore = await page.evaluate(() => {
    const state = window.__GOGO_STORE__.getState();
    return Object.fromEntries(['player', 'quests', 'npc', 'narrative', 'vocabulary', 'alphabet', 'grammar'].map((key) => [key, state[key]]));
  });
  await approach('mumsign'); await moment(); await dialog().getByRole('button', { name: { beginner: 'Not yet', letters: 'Some letters', reader: 'Yes, my home' }[profile], exact: true }).click();
  assert.equal((await state()).opening.profile, profile);
  assert.equal((await state()).opening.showSupport, profile !== 'reader');
  await approach('stairs'); await ready('downstairs'); await approach('umm', true); await moment();
  await dialog().getByRole('button', { name: 'Answer Mum', exact: true }).click(); await phrase('sabahReply'); await speech(true);
  await dialog().getByRole('button', { name: "I'll bring the bread", exact: true }).click();
  await approach('mat'); await ready('village'); await throughDoor('bakery'); await ready('bakery');
  await approach('loaves'); await moment(); await dialog().getByRole('button', { name: 'Answer her greeting', exact: true }).click(); await phrase('salamReply'); await speech();
  await dialog().getByRole('button', { name: 'Look at the bread', exact: true }).click(); await teachWord();
  if (profile === 'letters') await answerQuestion();
  else { await phrase(profile === 'reader' ? 'shukranJazilan' : 'wantBread'); await speech(); }
  if (profile === 'beginner') { for (let index = 0; index < 3; index++) await letter(index); await answerQuestion(); }
  await dialog().getByRole('button', { name: 'Take the bread home', exact: true }).click();
  assert.equal((await sceneState()).bread, true);
  if (profile !== 'letters') assert.ok(await page.evaluate(() => window.__MIC_STREAMS__.length > 0 && window.__MIC_STREAMS__.every((stream) => stream.getTracks().every((track) => track.readyState === 'ended'))));
  await flush(); await page.reload(); await ready('bakery'); assert.equal((await sceneState()).bread, true);
  await approach('mat'); if (profile === 'beginner') { await moment(); await letter(3); } await ready('village');
  if (profile === 'beginner') { await approach('raisins'); await moment(); await dialog().getByRole('button', { name: 'Look at one new letter', exact: true }).click(); await letter(4); }
  await throughDoor('downstairs'); if (profile === 'beginner') { await moment(); await letter(5); } await ready('downstairs');
  await approach('umm', true); await moment(); await dialog().getByRole('button', { name: 'Give Mum the bread', exact: true }).click();
  assert.equal((await sceneState()).bread, false);
  await approach('stairs'); await ready('bedroom'); await approach('mumsign'); await moment();
  await dialog().getByRole('button', { name: 'My home', exact: true }).click();
  assert.equal((await state()).opening.facts.readSign, true);
  assert.equal(Object.keys((await state()).opening.letters).length, profile === 'beginner' ? 6 : 0);
  assert.equal(Boolean((await state()).opening.exchanges.sabahReply.recorded), profile !== 'letters');
  await page.screenshot({ path: `${output}/after-reading-sign-phone.png` });
  console.log(`Normal ${profile} completed greetings, optional speech, delivery and reading the sign`);
  await approach('stairs'); await ready('downstairs'); await approach('mat'); await ready('village');
  const destinations = { bab: 'bakery:door:16', zabib: 'raisins', bayt: 'home', maa: null, tamr: null, tawila: null, jarra: 'jars', bir: 'well', nakhla: 'palm1', birka: 'pond', zahra: 'flowers1', jamal: 'camel', sakhra: 'rock1', furn: 'oven', daqiq: null };
  const taught = ['khubz'];
  for (const [id, target] of Object.entries(destinations)) {
    if (!target) continue;
    await approach(target); await moment();
    await dialog().getByRole('button', { name: 'Learn this word', exact: true }).click();
    assert.equal(await teachWord(), id); taught.push(id);
  }
  await throughDoor('downstairs'); await ready('downstairs');
  for (const [id, target] of [['maa', 'waterjar'], ['tamr', 'dates'], ['tawila', 'table']]) {
    await approach(target); await moment(); await dialog().getByRole('button', { name: 'Learn this word', exact: true }).click();
    assert.equal(await teachWord(), id); taught.push(id);
  }
  await approach('mat'); await ready('village'); await throughDoor('bakery'); await ready('bakery');
  await approach('loaves'); await moment(); await dialog().getByRole('button', { name: 'Learn the word for flour', exact: true }).click();
  assert.equal(await teachWord(), 'daqiq'); taught.push('daqiq');
  assert.deepEqual(taught.sort(), [...DISTRICT.words].sort());
  await page.getByRole('button', { name: 'Word book', exact: true }).click();
  await page.screenshot({ path: `${output}/word-book-phone.png` });
  // Real gameplay remains paced. This explicit test clock checks persistence/readiness without a long idle wait.
  await page.clock.setFixedTime(new Date(Date.now() + 120000));
  for (const id of DISTRICT.words) {
    const row = page.getByRole('dialog', { name: 'Opening word book' }).locator(`div > div`).filter({ has: page.locator('span[lang="ar"]', { hasText: WORDS[id].ar }) }).last();
    await row.getByRole('button', { name: 'Practise from memory', exact: true }).click(); await answerQuestion();
    await page.getByRole('button', { name: 'Word book', exact: true }).click();
  }
  await page.getByRole('dialog', { name: 'Opening word book' }).getByRole('button', { name: 'Close', exact: true }).click();
  await approach('mat'); await ready('village'); await approach('tariq', true); await moment();
  await dialog().getByRole('button', { name: 'Start calm trial', exact: true }).click();
  for (let index = 0; index < 16; index++) {
    if (index === 3) { await flush(); await page.reload(); await ready('village'); await moment(); }
    await answerQuestion();
  }
  assert.equal((await state()).opening.trial.status, 'passed'); assert.equal((await state()).opening.facts.roadOpen, true);
  await dialog().getByRole('button', { name: 'Continue', exact: true }).click();
  await page.screenshot({ path: `${output}/normal-road-open-phone.png` });
  const completed = (await state()).opening.trialHistory;
  await approach('tariq', true); await moment(); await dialog().getByRole('button', { name: 'Continue', exact: true }).click();
  assert.deepEqual((await state()).opening.trialHistory, completed);
  const legacyAfter = await page.evaluate(() => {
    const state = window.__GOGO_STORE__.getState();
    return Object.fromEntries(['player', 'quests', 'npc', 'narrative', 'vocabulary', 'alphabet', 'grammar'].map((key) => [key, state[key]]));
  });
  assert.deepEqual(legacyAfter, legacyBefore); assert.deepEqual(errors, []);
  assert.ok(await page.evaluate(() => window.__MIC_STREAMS__.every((stream) => stream.getTracks().every((track) => track.readyState === 'ended'))));
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForFunction(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').scale.width === 1280);
  assert.equal((await sceneState()).zoom, 4); await page.screenshot({ path: `${output}/normal-road-open-laptop.png` });
  await flush(); const beforeFailure = (await state()).opening;
  await page.route('**/assets/opening/ground-bedroom.png', (route) => route.abort()); await page.reload();
  await page.getByText('Opening art could not load: opening:ground:bedroom. Your saved progress is unchanged.', { exact: true }).waitFor();
  assert.deepEqual((await state()).opening, beforeFailure);
  await page.getByRole('button', { name: 'Return to the campaign', exact: true }).click();
  await openingBrowser(page).campaignReady();
  assert.deepEqual(errors, []);
  const result = { browser: 'Firefox', viewports: [[390, 844], [1280, 800]], profile, freshTitleEntry: true, realTapJourney: true, taught, sixLetters: profile === 'beginner', readingSign: true, syntheticMicrophoneRecordingAndReplay: profile !== 'letters', microphoneTracksEndedBeforeReload: profile !== 'letters', microphoneDenialAllowsContinue: profile === 'letters', optionalSpeechNeverScored: true, wordModalitiesSeparate: true, onlyTaughtChoicesInPractisedModality: true, onlyWordReviewStaysSupported: true, modelPlaybackMockedForStoryRun: true, delayedReadinessTestClock: true, perfectCalmTrial: true, reloadMidTrial: true, roadOpened: true, duplicateTrialConsequencePrevented: true, legacyCampaignFieldsUnchangedDuringOpening: true, failedArtPreservesOpening: true, returnsAfterFailedArt: true, errors, screenshots: output };
  await fs.writeFile(`${output}/result.json`, JSON.stringify(result, null, 2) + '\n'); console.log(JSON.stringify(result));
} catch (error) {
  await page.screenshot({ path: `${output}/failure.png` }).catch(() => {});
  console.error('Firefox normal opening failed:', error.message, 'Scene:', await sceneState(), 'Page errors:', errors); throw error;
} finally { await browser.close(); }
