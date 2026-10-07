import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import alphabet from '../src/data/alphabet.json' with { type: 'json' };
import { grammarLessons } from '../src/data/grammar.js';
import { BOSSES } from '../src/data/bosses.js';
import { PROFESSIONS } from '../src/data/professions.js';
import { RECIPES } from '../src/data/recipes.js';

const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const output = '/tmp/gogo-demo-learning';
await fs.mkdir(output, { recursive: true });
const browser = await firefox.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));
const state = () => page.evaluate(() => window.__GOGO_STORE__.getState());
const flush = () => page.evaluate(() => window.__GOGO_PERSISTOR__.flush());
const normalSave = () => page.evaluate(async () => {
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
async function goto(path) {
  await flush();
  await page.goto(`${base}/${path}${path.includes('?') ? '&' : '?'}mode=demo`);
}
async function ready() {
  await page.waitForFunction(() => window.__PHASER_GAME__?.scene.getScene('WorldScene')?.playerController?.getPlayer()?.active, null, { timeout: 30000 });
}
async function enterChecks() {
  await page.getByRole('button', { name: 'Continue to Examples' }).click();
  await page.getByRole('button', { name: 'Continue to Rules' }).click();
  await page.getByRole('button', { name: 'Start Exercises' }).click();
}
async function settledScreenshot(path) {
  await page.waitForFunction(() => {
    const heading = document.querySelector('[data-testid="grammar-module"], [data-testid="crafting-minigame"]');
    if (!heading) return false;
    for (let element = heading; element; element = element.parentElement) {
      if (Number(getComputedStyle(element).opacity) < 0.999) return false;
    }
    return true;
  });
  await page.screenshot({ path: `${output}/${path}` });
}
try {
  await page.goto(`${base}/?mode=normal`);
  await page.getByRole('button', { name: 'Play normally', exact: true }).waitFor();
  await page.evaluate(() => window.__GOGO_STORE__.dispatch({ type: 'player/setName', payload: 'Normal learning sentinel' }));
  await flush();
  const normalBefore = await normalSave();
  await page.getByRole('button', { name: 'Explore everything', exact: true }).click();
  await page.getByText('Demo save. Revealed answers and skips never count as learning.').waitFor();
  await page.getByRole('button', { name: 'Explore everything', exact: true }).click();
  await ready();
  await page.getByRole('button', { name: 'Explore everything', exact: true }).click();
  await page.getByRole('button', { name: 'Open alphabet' }).click();
  let lettersVisited = 0;
  for (const group of alphabet.groups) {
    await page.getByRole('button').filter({ has: page.getByText(`Group ${group.id}: ${group.name}`, { exact: true }) }).click();
    for (const letter of alphabet.letters.filter((entry) => entry.group === group.id)) {
      await page.getByRole('button', { name: 'Next: Four Forms' }).click();
      await page.getByRole('button', { name: 'Next: Vowel Sounds' }).click();
      await page.getByRole('button', { name: 'Next: Recognition Quiz' }).click();
      await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
      await page.getByRole('button', { name: 'Continue after reveal' }).click();
      await page.getByRole('button', { name: 'Skip practice', exact: true }).click();
      assert.ok((await state()).demo.completedChecks[`alphabet:${letter.id}`]);
      lettersVisited++;
    }
  }
  console.log(`Visited ${lettersVisited} letter lessons through real controls`);
  await page.getByRole('button', { name: 'Open handwriting practice mode', exact: true }).click();
  await page.getByRole('button', { name: 'Rate accuracy as Perfect (100%)', exact: true }).click();
  await page.getByText('Demo preview, no handwriting record saved').waitFor();
  assert.equal(await page.evaluate(() => Object.keys(localStorage).some((key) => /handwriting/.test(key))), false);
  await page.getByRole('button', { name: 'Skip practice', exact: true }).click();
  await goto('grammar');
  await page.getByText('All lessons are available. Demo visits do not record grammar mastery.').waitFor();
  const lessonCards = page.getByRole('button').filter({ hasText: 'Explore lesson' });
  assert.equal(await lessonCards.count(), grammarLessons.length);
  assert.equal(await lessonCards.filter({ has: page.locator(':disabled') }).count(), 0);
  const visitedGrammar = [];
  for (const id of ['al-definite', 'verb-forms-2-5', 'style-variety']) {
    const lesson = grammarLessons.find((entry) => entry.id === id);
    await page.getByRole('button').filter({ has: page.getByText(lesson.title, { exact: true }) }).click();
    await enterChecks();
    for (let index = 0; index < lesson.exercises.length + lesson.quiz.length; index++) {
      await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
      await page.getByRole('button', { name: 'Continue after reveal' }).click();
    }
    await page.getByText('Demo lesson visited', { exact: true }).waitFor();
    assert.ok((await state()).demo.completedChecks[`grammar:${id}`]);
    assert.deepEqual((await state()).grammar.completedLessons, []);
    await page.getByRole('button', { name: 'Back to Grammar' }).click();
    visitedGrammar.push(id);
  }
  await page.getByTestId('grammar-module').evaluate((element) => { element.scrollTop = 0; });
  await settledScreenshot('grammar.png');
  console.log('Visited introductory, verb and advanced grammar without mastery');
  for (const boss of BOSSES) {
    await goto(`battle?boss=${boss.id}`);
    await page.getByRole('button', { name: 'Complete this trial for the demo' }).click();
    await page.getByText('Demo trial ended', { exact: true }).waitFor();
    const snapshot = await state();
    assert.ok(snapshot.demo.completedChecks[`battle:${boss.id}`]);
    assert.equal(snapshot.battle.activeBattle, null);
    assert.deepEqual(snapshot.battle.battleHistory, []);
    assert.deepEqual(snapshot.vocabulary.fsrsCards, {});
    console.log(`Demo consequence: ${boss.id}`);
  }
  console.log('Completed all eight legacy word duels in demo');
  await page.setViewportSize({ width: 390, height: 844 });
  await goto('grammar');
  await page.getByText('All lessons are available. Demo visits do not record grammar mastery.').waitFor();
  await settledScreenshot('phone-grammar.png');
  await goto('game');
  await ready();
  const craftsVisited = [];
  for (const profession of Object.values(PROFESSIONS)) {
    await page.getByRole('button', { name: 'Explore everything', exact: true }).click();
    await page.getByRole('button', { name: 'Open craft activities' }).click();
    await page.getByRole('button', { name: `${profession.nameEnglish} profession`, exact: true }).click();
    const recipe = Object.values(RECIPES).find((entry) => entry.professionId === profession.id);
    const before = await state();
    const quantity = (snapshot) => recipe.result.resourceId
      ? snapshot.crafting.resources.find((entry) => entry.resourceId === recipe.result.resourceId)?.quantity || 0
      : snapshot.inventory.items.find((entry) => entry.itemId === recipe.result.itemId)?.quantity || 0;
    const previousQuantity = quantity(before);
    await page.getByRole('button', { name: `${recipe.nameEnglish} - unlocked`, exact: true }).click();
    await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
    if (profession.id === 'cook') await settledScreenshot('craft-reveal.png');
    await page.getByRole('button', { name: 'Continue after reveal' }).click();
    await page.getByText('Demo item prepared', { exact: true }).waitFor();
    const after = await state();
    const consumedOutputResource = recipe.ingredients.find((entry) => entry.resourceId === recipe.result.resourceId)?.quantity || 0;
    assert.equal(quantity(after), previousQuantity + recipe.result.quantity - consumedOutputResource);
    assert.ok(after.demo.completedChecks[`craft:${recipe.id}`]);
    assert.deepEqual(after.crafting.professions, {});
    await page.getByRole('button', { name: 'Continue', exact: true }).click();
    craftsVisited.push(profession.id);
    console.log(`Craft activity: ${profession.id}`);
  }
  await page.getByRole('button', { name: 'Explore everything', exact: true }).click();
  await page.getByRole('button', { name: 'Replenish demo supplies' }).click();
  const supplied = await state();
  assert.ok(supplied.crafting.resources.every((entry) => entry.quantity >= 99 && entry.quantity <= 999));
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  // Use the real scene and its actual completion control, twice, to catch stale listeners.
  for (let index = 0; index < 2; index++) {
    await page.evaluate(() => window.__PHASER_GAME__.scene.getScene('WorldScene').sceneStackManager.pushScene('BattleScene', { enemyParty: ['sand-scarab'], zone: 'oasis_village', encounterType: 'random' }));
    await page.getByRole('button', { name: 'Complete this trial for the demo' }).click();
    await page.getByText('Demo trial ended', { exact: true }).waitFor();
    assert.ok((await state()).demo.completedChecks['battle:sand-scarab']);
    await page.getByRole('button', { name: 'Continue', exact: true }).click();
    assert.equal(await page.evaluate(() => window.__PHASER_GAME__.scene.isActive('WorldScene')), true);
  }
  const final = await state();
  assert.equal(final.player.xp, 0);
  assert.equal(final.player.wordsLearned, 0);
  assert.deepEqual(final.vocabulary.fsrsCards, {});
  assert.deepEqual(final.grammar.completedLessons, []);
  assert.deepEqual(final.battle.battleHistory, []);
  assert.deepEqual(await normalSave(), normalBefore);
  assert.deepEqual(errors, []);
  const result = { browser: 'Firefox', letterLessonsVisited: lettersVisited, grammarAvailable: grammarLessons.length, grammarVisited: visitedGrammar, wordDuelsCompleted: BOSSES.map((boss) => boss.id), craftsVisited, suppliesReplenished: true, phaserEncounterRepeat: true, noLearningEvidence: true, normalSaveUnchanged: true, errors, screenshots: output };
  await fs.writeFile(`${output}/result.json`, JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify(result));
} catch (error) {
  await page.screenshot({ path: `${output}/failure.png` }).catch(() => {});
  console.error('Firefox learning journey failed:', error.message, 'Page errors:', errors);
  throw error;
} finally { await browser.close(); }
