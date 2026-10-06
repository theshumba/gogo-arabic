import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const output = '/tmp/gogo-owner-demo';
await fs.mkdir(output, { recursive: true });
const browser = await firefox.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('dialog', (dialog) => dialog.accept());
async function ready() {
  await page.waitForFunction(() => window.__PHASER_GAME__?.scene.getScene('WorldScene')?.playerController?.getPlayer()?.active, null, { timeout: 30000 });
}
async function unlockAudio() {
  const button = page.getByRole('button', { name: 'Tap to enable audio' });
  if (await button.isVisible()) await button.click();
}
async function state() {
  return page.evaluate(() => window.__GOGO_STORE__.getState());
}
async function openControls() {
  await page.getByRole('button', { name: 'Explore everything', exact: true }).click();
  await page.getByRole('dialog', { name: 'Explore everything controls' }).waitFor();
}
async function normalStorage() {
  return page.evaluate(async () => {
    const local = Object.fromEntries(Object.keys(localStorage).filter((k) => !k.startsWith('gogo-demo:')).sort().map((k) => [k, localStorage.getItem(k)]));
    const idb = await new Promise((resolve, reject) => {
      const request = indexedDB.open('gogo-arabic-idb', 1);
      request.onsuccess = () => {
        const db = request.result;
        const tx = db.transaction('redux-state', 'readonly');
        const get = tx.objectStore('redux-state').getAll();
        get.onsuccess = () => resolve(get.result);
        get.onerror = () => reject(get.error);
        tx.oncomplete = () => db.close();
      };
      request.onerror = () => reject(request.error);
    });
    return { local, idb };
  });
}
try {
  await page.goto(`${base}/?mode=normal`);
  await page.getByRole('button', { name: 'Play normally', exact: true }).waitFor();
  await unlockAudio();
  await page.evaluate(async () => {
    const store = window.__GOGO_STORE__, persistor = window.__GOGO_PERSISTOR__;
    store.dispatch({ type: 'player/setName', payload: 'Normal save sentinel' });
    localStorage.setItem('gogo_save_1', 'normal slot sentinel');
    const { newTown } = await import('/src/game/living/simulation.js');
    localStorage.setItem('gogo-living-courtyard-v1', JSON.stringify({ ...newTown(), deliveries: 7, helpedYasmin: true }));
    await persistor.flush();
  });
  const normalBefore = await normalStorage();
  await page.getByRole('button', { name: 'Explore everything', exact: true }).click();
  await page.getByText('Demo save. Revealed answers and skips never count as learning.').waitFor();
  await unlockAudio();
  await page.getByRole('button', { name: 'Explore everything', exact: true }).click();
  await ready();
  assert.equal((await state()).player.wordsLearned, 0);
  await page.screenshot({ path: `${output}/oasis.png` });

  const worlds = ['royal_palace', 'ancient_library', 'desert_marketplace', 'farmland', 'bedouin_camp', 'mountain_village', 'coastal_port', 'oasis_village'];
  const travelled = [];
  const questsBefore = JSON.stringify((await state()).quests.quests);
  for (const id of worlds) {
    await openControls();
    await page.getByLabel('Travel to', { exact: true }).selectOption(id);
    await page.getByRole('button', { name: 'Travel', exact: true }).click();
    await page.getByRole('dialog', { name: 'Explore everything controls' }).waitFor({ state: 'hidden' });
    const s = await state();
    assert.equal(s.player.currentZone, id);
    assert.equal(s.player.wordsLearned, 0);
    const blocked = await page.evaluate(() => {
      const scene = window.__PHASER_GAME__.scene.getScene('WorldScene');
      const player = scene.playerController.getPlayer();
      const tile = scene.currentCollisionLayer?.getTileAt(Math.floor(player.x / 64), Math.floor(player.y / 64));
      return !!tile?.collides;
    });
    assert.equal(blocked, false, `${id} safe spawn`);
    travelled.push(id);
    console.log(`Travelled to ${id}`);
  }
  // Travel itself does not complete the route quests.
  const beforeMoment = await state();
  assert.notEqual(beforeMoment.quests.quests.words_of_oasis?.status, 'completed');
  assert.notEqual(beforeMoment.quests.quests.port_of_knowledge?.status, 'completed');

  await openControls();
  const notBuilt = await page.getByLabel('Travel to', { exact: true }).locator('option:disabled').count();
  assert.equal(notBuilt, 16);
  await page.getByLabel('Story moment', { exact: true }).selectOption('ancient_library');
  await page.getByRole('button', { name: 'Prepare story moment' }).click();
  await page.getByText('Story route prepared. Your place has not changed.').waitFor();
  const prepared = await state();
  assert.equal(prepared.player.currentZone, 'oasis_village');
  assert.equal(prepared.quests.quests.words_of_oasis.status, 'completed');
  assert.equal(prepared.player.wordsLearned, 0);
  assert.deepEqual(prepared.vocabulary.fsrsCards, {});
  await page.getByRole('button', { name: 'Prepare story moment' }).click();
  assert.deepEqual((await state()).demo.completedChecks, prepared.demo.completedChecks);
  await page.getByLabel('Learning support', { exact: true }).selectOption('reader');
  await page.getByRole('button', { name: 'Freeze time', exact: true }).click();
  const minutes = (await state()).time.totalGameMinutes;
  await page.getByRole('button', { name: 'Advance six hours' }).click();
  assert.equal((await state()).time.totalGameMinutes, minutes + 360);
  await page.getByRole('button', { name: 'Close', exact: true }).click();

  await page.evaluate(async () => {
    const store = window.__GOGO_STORE__;
    const vocab = (await import('/src/data/vocabularyAll.js')).default;
    store.dispatch({ type: 'ui/openQuiz', payload: { words: vocab.slice(0, 3), quizType: 'ar-to-en', context: 'demo-safety' } });
  });
  console.log('Opened demo quiz');
  await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
  await page.getByRole('button', { name: 'Continue after reveal' }).click();
  await page.getByRole('button', { name: 'Skip practice', exact: true }).click();
  assert.deepEqual((await state()).vocabulary.fsrsCards, {});
  assert.equal((await state()).player.wordsLearned, 0);

  for (const [profile, quizType] of [['beginner', 'listen'], ['letters', 'ar-to-en'], ['reader', 'en-to-type-ar']]) {
    await openControls();
    await page.getByLabel('Learning support', { exact: true }).selectOption(profile);
    await page.getByRole('button', { name: 'Close', exact: true }).click();
    await page.evaluate(async () => {
      const store = window.__GOGO_STORE__;
      const vocab = (await import('/src/data/vocabularyAll.js')).default;
      store.dispatch({ type: 'ui/openQuiz', payload: { words: vocab.slice(0, 3), context: 'profile-practice' } });
    });
    await page.getByRole('button', { name: 'Skip practice', exact: true }).waitFor();
    const label = await page.evaluate(async (type) => (await import('/src/data/quizTypes.js')).QUIZ_TYPE_REGISTRY[type].label, quizType);
    assert.equal(await page.getByLabel(`Quiz type: ${label}`, { exact: true }).count(), 1, `profile ${profile} format`);
    await page.getByRole('button', { name: 'Skip practice', exact: true }).click();
    console.log(`Profile practice ${profile}`);
  }

  await openControls();
  const interiors = await page.getByLabel('Travel to', { exact: true }).locator('option').evaluateAll((options) => options.filter((o) => o.value.endsWith('_interior') && !o.disabled).map((o) => o.value));
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  for (const id of interiors) {
    await openControls();
    await page.getByLabel('Travel to', { exact: true }).selectOption(id);
    await page.getByRole('button', { name: 'Travel', exact: true }).click();
    await page.getByRole('dialog', { name: 'Explore everything controls' }).waitFor({ state: 'hidden' });
    await page.waitForFunction((id) => window.__PHASER_GAME__.scene.getScene('InteriorScene')?.interiorId === id, id);
    console.log(`Entered ${id}`);
  }

  await openControls();
  await page.getByLabel('Travel to', { exact: true }).selectOption('royal_palace');
  await page.getByRole('button', { name: 'Travel', exact: true }).click();
  await page.getByRole('dialog', { name: 'Explore everything controls' }).waitFor({ state: 'hidden' });
  await page.evaluate(async () => { const persistor = window.__GOGO_PERSISTOR__; await persistor.flush(); });
  await page.reload();
  await unlockAudio();
  await ready();
  assert.equal((await state()).player.currentZone, 'royal_palace');
  assert.equal((await state()).demo.profile, 'reader');
  assert.equal((await state()).time.isPaused, true);
  await openControls();
  await page.getByLabel('Travel to', { exact: true }).selectOption('living_courtyard');
  await page.getByRole('button', { name: 'Travel', exact: true }).click();
  await page.getByRole('button', { name: 'Return to campaign' }).waitFor();
  await page.waitForFunction(() => window.__COURTYARD__?.scene);
  assert.equal(await page.evaluate(() => window.__COURTYARD__.scene.town.deliveries), 0);
  await page.getByRole('button', { name: 'Return to campaign' }).click();
  await ready();
  assert.equal((await state()).player.currentZone, 'royal_palace');

  await page.setViewportSize({ width: 390, height: 844 });
  await openControls();
  await page.screenshot({ path: `${output}/phone-controls.png` });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  assert.equal(overflow, false);
  await page.getByRole('button', { name: 'Title and recovery' }).click();
  await page.getByRole('button', { name: 'Recover demo at the Oasis' }).click();
  await ready();
  assert.equal((await state()).player.currentZone, 'oasis_village');
  await openControls();
  await page.getByRole('button', { name: 'Title and recovery' }).click();
  await page.getByRole('button', { name: 'Reset demo', exact: true }).click();
  await page.getByText('Demo save. Revealed answers and skips never count as learning.').waitFor();
  const fresh = await page.evaluate(async () => { const store = window.__GOGO_STORE__; return store.getState(); });
  assert.deepEqual(fresh.demo.completedChecks, {});
  assert.equal(fresh.player.name, 'Owner explorer');
  assert.deepEqual(await normalStorage(), normalBefore, 'normal save unchanged');
  assert.deepEqual(errors, []);
  const result = { browser: 'Firefox', worlds: travelled, interiors, disabledPlaceholders: notBuilt, normalSaveUnchanged: true, travelSeparateFromStory: true, revealSkipNoLearningEvidence: true, reloadRecoveryReset: true, phoneWidth: 390, profileFormats: ['listen', 'ar-to-en', 'en-to-type-ar'], separateCourtyardSave: true, errors, screenshots: output, runtimeQuestsBeforeTravel: Object.keys(JSON.parse(questsBefore)).length };
  await fs.writeFile(`${output}/result.json`, JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify(result));
} catch (error) {
  await page.screenshot({ path: `${output}/failure.png` }).catch(() => {});
  console.error('Firefox demo journey failed:', error.message, '\nPage errors:', errors);
  throw error;
} finally { await browser.close(); }
