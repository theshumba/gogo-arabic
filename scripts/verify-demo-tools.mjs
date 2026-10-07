import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import paths from '../src/data/calligraphyPaths.json' with { type: 'json' };
import { MINIMAL_PAIRS } from '../src/data/arabicPhonetics.js';

const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const output = '/tmp/gogo-demo-tools';
await fs.mkdir(output, { recursive: true });
const browser = await firefox.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.addInitScript(() => {
  if (window.AudioContext) window.AudioContext.prototype.resume = () => Promise.resolve();
  HTMLMediaElement.prototype.play = () => Promise.resolve();
  if (window.speechSynthesis) window.speechSynthesis.speak = () => {};
});
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));
const state = () => page.evaluate(() => window.__GOGO_STORE__.getState());
const flush = () => page.evaluate(() => window.__GOGO_PERSISTOR__.flush());
async function normalSave() {
  return page.evaluate(async () => {
    const local = Object.fromEntries(Object.keys(localStorage).filter((key) => !key.startsWith('gogo-demo:')).sort().map((key) => [key, localStorage.getItem(key)]));
    const idb = await new Promise((resolve, reject) => {
      const request = indexedDB.open('gogo-arabic-idb', 1);
      request.onsuccess = () => {
        const db = request.result;
        const transaction = db.transaction('redux-state', 'readonly');
        const get = transaction.objectStore('redux-state').getAll();
        get.onsuccess = () => resolve(get.result);
        get.onerror = () => reject(get.error);
        transaction.oncomplete = () => db.close();
      };
      request.onerror = () => reject(request.error);
    });
    return { local, idb };
  });
}

async function ready() { await page.waitForFunction(() => window.__PHASER_GAME__?.scene.isActive('WorldScene') && window.__PHASER_GAME__.scene.getScene('WorldScene')?.playerController?.getPlayer()?.active); }
async function tools() { await page.getByRole('button', { name: 'Explore everything', exact: true }).click(); }
async function openPractice(activity) {
  await tools(); await page.getByRole('button', { name: `Open ${activity} practice`, exact: true }).click();
  await page.waitForURL(new RegExp(`demo-practice\\?activity=${activity}&mode=demo`));
}
try {
  await page.goto(`${base}/?mode=normal`);
  await page.getByRole('button', { name: 'Play normally', exact: true }).waitFor();
  await page.evaluate(() => window.__GOGO_STORE__.dispatch({ type: 'player/setName', payload: 'Normal tools sentinel' }));
  await flush(); const before = await normalSave();
  await page.getByRole('button', { name: 'Explore everything', exact: true }).click();
  await page.getByText('Demo save. Revealed answers and skips never count as learning.').waitFor();
  await page.getByRole('button', { name: 'Explore everything', exact: true }).click(); await ready();
  const tracing = [];
  for (const [id, entry] of Object.entries(paths)) {
    await tools(); await page.getByRole('button', { name: 'Open tracing practice' }).click();
    await page.getByLabel('Trace letter', { exact: true }).selectOption(id);
    await page.waitForFunction((id) => window.__PHASER_GAME__.scene.getScene('CalligraphyScene')?._letterId === id, id);
    await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
    await page.getByText(entry.unicode, { exact: true }).waitFor();
    if (id === 'alif') await page.screenshot({ path: `${output}/tracing-phone.png` });
    if (tracing.length % 3 === 0) await page.getByRole('button', { name: 'Continue after reveal' }).click();
    else if (tracing.length % 3 === 1) await page.getByRole('button', { name: 'Skip practice', exact: true }).click();
    else await page.getByRole('button', { name: 'Complete this tracing for the demo' }).click();
    await ready(); assert.ok((await state()).demo.completedChecks[`calligraphy:${id}`]);
    assert.equal(await page.evaluate(() => window.__PHASER_GAME__.scene.getScene('WorldScene').sceneStackManager.depth), 0);
    tracing.push(id);
  }
  console.log(`Visited ${tracing.length} tracing letters and resumed the world each time`);
  await openPractice('listening');
  await page.getByRole('button', { name: 'Open sound guide' }).click();
  await page.getByLabel('Arabic Phonetics Guide', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Close phonetics guide' }).click();
  await page.getByRole('button', { name: "Identify a word's first letter" }).click();
  for (let index = 0; index < 5; index++) {
    await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
    if (index === 0) await page.screenshot({ path: `${output}/letter-listening-phone.png` });
    await page.getByRole('button', { name: 'Continue after reveal' }).click();
  }
  await page.getByText('Demo listening session ended', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Choose another listening activity' }).click();
  const pairs = [];
  for (const pair of MINIMAL_PAIRS) {
    await page.getByLabel('Sound pair', { exact: true }).selectOption(pair.id);
    await page.getByLabel('Listening difficulty', { exact: true }).selectOption(String(pair.difficulty));
    await page.getByRole('button', { name: 'Distinguish two sounds' }).click();
    await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
    await page.getByRole('button', { name: 'Continue after reveal' }).click();
    await page.getByRole('button', { name: 'Skip practice', exact: true }).click();
    if (pairs.length === 0) {
      await page.getByRole('button', { name: 'Skip practice', exact: true }).click();
      await page.getByRole('button', { name: 'Skip practice', exact: true }).click();
      await page.getByRole('button', { name: 'Skip practice', exact: true }).click();
    } else await page.getByRole('button', { name: 'Complete this listening session for the demo' }).click();
    await page.getByText('Demo sound session ended', { exact: true }).waitFor();
    pairs.push(pair.id);
    await page.getByRole('button', { name: 'Choose another listening activity' }).click();
  }
  await page.getByRole('button', { name: 'Return to the world' }).click(); await ready();
  await openPractice('idiom');
  await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
  await page.getByRole('button', { name: 'Continue after reveal' }).click();
  await page.getByRole('button', { name: 'Skip practice', exact: true }).click();
  await page.reload();
  await page.getByRole('button', { name: 'Complete this idiom session for the demo' }).click();
  await page.getByText('Demo idiom session ended', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Return to the world' }).click(); await ready();
  await tools();
  await page.getByLabel('Story moment', { exact: true }).selectOption('ancient_library');
  await page.getByRole('button', { name: 'Prepare story moment' }).click();
  await page.getByText('Story route prepared. Your place has not changed.').waitFor();
  const oasisBefore = (await state()).quests.quests.words_of_oasis;
  assert.equal(oasisBefore.status, 'completed');
  await page.getByLabel('Travel to', { exact: true }).selectOption('ancient_library');
  await page.getByRole('button', { name: 'Travel', exact: true }).click(); await ready();
  await tools(); await page.getByRole('button', { name: 'Complete this quest for the demo' }).click();
  await page.getByText('Quest bypass recorded for the demo.').waitFor();
  const fixtures = await page.evaluate(async () => {
    const { ZONES } = await import('/src/data/zones.js');
    const npcId = ZONES.ancient_library.npcs[0].id;
    const objectId = ZONES.ancient_library.interactables.find((entry) => entry.type !== 'door').id;
    const store = window.__GOGO_STORE__;
    // Saved object and dialogue fixtures exercise rebuilding after a local reset.
    store.dispatch({ type: 'narrative/setWorldObjectState', payload: { objectId, objectState: 'inspected' } });
    store.dispatch({ type: 'npc/updateDialogueState', payload: { npcId, updates: { met: true } } });
    return { npcId, objectId };
  });
  await page.getByRole('button', { name: 'Reset this place' }).click(); await ready();
  const afterReset = await state();
  assert.deepEqual(afterReset.quests.quests.words_of_oasis, oasisBefore);
  assert.equal(afterReset.player.currentZone, 'ancient_library');
  assert.equal(afterReset.npc.dialogueState[fixtures.npcId], undefined);
  assert.equal(afterReset.narrative.worldObjectStates[fixtures.objectId], undefined);
  assert.equal(Object.entries(afterReset.quests.quests).some(([id, quest]) => id.startsWith('library') && quest.status === 'completed'), false);
  assert.ok(afterReset.demo.completedChecks['calligraphy:alif']);
  await page.screenshot({ path: `${output}/library-after-reset.png` });
  assert.equal(afterReset.player.xp, 0); assert.deepEqual(afterReset.vocabulary.fsrsCards, {});
  assert.deepEqual(afterReset.phonetics.practiceScores, {});
  assert.deepEqual(afterReset.phonetics.minimalPairScores, {});
  assert.deepEqual(afterReset.idiom.quizHistory, []);
  assert.deepEqual(await normalSave(), before); assert.deepEqual(errors, []);
  const result = { browser: 'Firefox', viewport: [390, 844], tracing, pairs, listeningFiveRounds: true, idiomReload: true, placeReset: 'ancient_library', dependentQuestReset: true, worldResumedAfterEveryTrace: true, normalSaveUnchanged: true, noLearningEvidence: true, errors, screenshots: output };
  await fs.writeFile(`${output}/result.json`, JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify(result));
} catch (error) {
  await page.screenshot({ path: `${output}/failure.png` }).catch(() => {});
  console.error('Firefox tools journey failed:', error.message, 'Page errors:', errors); throw error;
} finally { await browser.close(); }
