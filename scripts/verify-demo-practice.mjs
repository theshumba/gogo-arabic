import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { READING_PASSAGES } from '../src/data/readingPassages.js';
import { conversationScenarios, ZONES, ZONE_LABELS } from '../src/data/conversationScenarios.js';
import { POEMS } from '../src/data/poems.js';
import { POETRY_DEMO_PREVIEWS } from '../src/services/poetryPreview.js';
import { SKILL_TREES, SKILL_TREE_ORDER } from '../src/data/skillTrees.js';

const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const output = '/tmp/gogo-demo-practice';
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
async function ready() { await page.waitForFunction(() => window.__PHASER_GAME__?.scene.getScene('WorldScene')?.playerController?.getPlayer()?.active); }
async function openPractice(activity) {
  await page.getByRole('button', { name: 'Explore everything', exact: true }).click();
  await page.getByRole('button', { name: `Open ${activity} practice`, exact: true }).click();
  await page.waitForURL(new RegExp(`demo-practice\\?activity=${activity}&mode=demo`));
}
async function goto(path) { await flush(); await page.goto(`${base}/${path}${path.includes('?') ? '&' : '?'}mode=demo`); }
try {
  await page.goto(`${base}/?mode=normal`);
  await page.getByRole('button', { name: 'Play normally', exact: true }).waitFor();
  await page.evaluate(() => window.__GOGO_STORE__.dispatch({ type: 'player/setName', payload: 'Normal practice sentinel' }));
  await flush();
  const normalBefore = await normalSave();
  await page.getByRole('button', { name: 'Explore everything', exact: true }).click();
  await page.getByText('Demo save. Revealed answers and skips never count as learning.').waitFor();
  await page.getByRole('button', { name: 'Explore everything', exact: true }).click();
  await ready();
  await openPractice('reading');
  await page.getByText(READING_PASSAGES[0].title, { exact: true }).waitFor();
  assert.equal(await page.getByRole('button').filter({ has: page.locator('[class*="passageTitle_"]') }).count(), READING_PASSAGES.length);
  const readings = [];
  for (const level of ['A1', 'B2']) {
    const passage = READING_PASSAGES.find((entry) => entry.cefrLevel === level);
    await page.getByRole('button').filter({ has: page.getByText(passage.title, { exact: true }) }).click();
    await page.getByRole('button', { name: 'Continue to Questions' }).click();
    await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
    await page.getByText(passage.questions[0].options[passage.questions[0].correctIndex], { exact: true }).last().waitFor();
    await page.getByRole('button', { name: 'Continue after reveal' }).click();
    await page.getByRole('button', { name: 'Complete this reading for the demo' }).click();
    await page.getByText('Demo reading visited', { exact: true }).waitFor();
    assert.ok((await state()).demo.completedChecks[`reading:${passage.id}`]);
    readings.push(passage.id);
    await page.getByRole('button', { name: 'Back to Passages' }).click();
  }
  await page.getByRole('button', { name: 'Close', exact: true }).click(); await ready();
  await openPractice('writing');
  const writingLevels = [];
  for (const level of ['isolated', 'connected', 'phrases']) {
    await page.getByTestId(`level-${level}`).click();
    await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
    await page.getByRole('button', { name: 'Continue after reveal' }).click();
    await page.getByRole('button', { name: 'Skip practice', exact: true }).click();
    if (level === 'connected') await page.screenshot({ path: `${output}/writing-phone.png` });
    await page.getByRole('button', { name: 'Complete this writing session for the demo' }).click();
    await page.getByText('Demo writing session ended', { exact: true }).waitFor();
    assert.ok((await state()).demo.completedChecks[`writing-session:${level}`]);
    writingLevels.push(level);
    await page.getByRole('button', { name: 'Change Level', exact: true }).click();
  }
  await page.getByRole('button', { name: 'Close writing practice' }).click(); await ready();
  await openPractice('conversation');
  const conversations = [];
  for (const zone of ZONES) {
    await page.getByRole('button', { name: ZONE_LABELS[zone].english, exact: true }).click();
    const scenario = conversationScenarios.find((entry) => entry.zone === zone);
    await page.getByRole('button').filter({ has: page.getByText(scenario.title, { exact: true }) }).click();
    await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
    await page.getByRole('button', { name: 'Continue after reveal' }).click();
    if (zone === ZONES[0]) {
      await page.screenshot({ path: `${output}/conversation-phone.png` });
      await page.reload(); // A partial demo exchange safely returns to the browse view.
      await page.getByRole('button').filter({ has: page.getByText(scenario.title, { exact: true }) }).click();
      await page.getByRole('button', { name: 'Skip practice', exact: true }).click();
    }
    await page.getByRole('button', { name: 'Complete this conversation for the demo' }).click();
    await page.getByText('Demo conversation visited', { exact: true }).waitFor();
    assert.ok((await state()).demo.completedChecks[`conversation:${scenario.id}`]);
    conversations.push(scenario.id);
    await page.getByRole('button', { name: 'All Scenarios', exact: true }).click();
  }
  await page.getByRole('button', { name: 'Close conversation practice' }).click(); await ready();
  await openPractice('poetry');
  await page.getByRole('heading', { name: 'Existing poetry exercises', exact: true }).waitFor();
  assert.equal(await page.getByRole('button', { name: /held for content review/ }).count(), 6);
  const poetry = [];
  for (const id of POETRY_DEMO_PREVIEWS) {
    const poem = POEMS.find((entry) => entry.id === id);
    await page.getByRole('button', { name: `${poem.titleEnglish}, draft preview`, exact: true }).click();
    await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
    await page.getByRole('button', { name: 'Continue after reveal' }).click();
    await page.getByRole('button', { name: 'Complete this trial for the demo' }).click();
    await page.getByRole('button', { name: `${poem.titleEnglish}, visited in demo`, exact: true }).waitFor();
    assert.ok((await state()).demo.completedChecks[`poetry:${id}`]);
    poetry.push(id);
  }
  await page.getByRole('button', { name: 'Return to the world' }).click(); await ready();
  await page.getByRole('button', { name: 'Explore everything', exact: true }).click();
  await page.getByRole('button', { name: 'Open mini-games', exact: true }).click();
  const miniGames = [];
  for (const [title, start, result] of [
    ['Number Challenge', 'Level 1', 'Demo number game ended'],
    ['Memory Match', 'Easy (4x4)', 'Demo memory game ended'],
    ['Crossword', null, 'Demo crossword ended'],
    ['Word Search', null, 'Demo word search ended'],
  ]) {
    await page.getByRole('button', { name: `Open ${title}`, exact: true }).click();
    if (start) await page.getByRole('button', { name: new RegExp(start.replace(/[()]/g, '\\$&')) }).first().click();
    else await page.getByRole('button').filter({ has: page.locator('[class*="puzzleTitle_"]') }).first().click();
    await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
    if (title === 'Number Challenge') await page.getByRole('button', { name: 'Continue after reveal' }).click();
    await page.getByRole('button', { name: 'Complete this game for the demo' }).click();
    await page.getByText(result, { exact: true }).waitFor();
    miniGames.push(title);
    await goto('mini-games/arcade');
  }
  await goto('mini-games/reading');
  await page.getByRole('button', { name: 'Level 1 (15 passages)' }).click();
  await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
  await page.getByRole('button', { name: 'Continue after reveal' }).click();
  await page.getByRole('button', { name: 'Complete this reading for the demo' }).click();
  await page.getByText('Demo reading visited', { exact: true }).waitFor();
  await goto('mini-games/word-search');
  await page.getByRole('button', { name: /EASY/ }).click();
  await page.getByRole('button', { name: 'animals', exact: true }).click();
  await page.getByRole('button', { name: 'Start Game', exact: true }).click();
  await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
  await page.getByRole('button', { name: 'Continue after reveal' }).click();
  await page.getByText('Demo generated word search ended', { exact: true }).waitFor();
  await goto('skill-tree');
  const skillDescriptions = [];
  for (const id of SKILL_TREE_ORDER) {
    const tree = SKILL_TREES[id];
    await page.getByRole('tab', { name: new RegExp(tree.name) }).click();
    const nodes = page.getByRole('button', { name: /, demo preview$/ });
    await nodes.first().waitFor();
    assert.equal(await nodes.count(), tree.nodes.length);
    await nodes.first().click();
    skillDescriptions.push(tree.nodes.length);
  }
  const final = await state();
  assert.deepEqual(final.reading.completedPassages, {});
  assert.deepEqual(final.conversation.completedScenarios, {});
  assert.deepEqual(final.writing.letterScores, {});
  assert.deepEqual(final.writing.wordScores, {});
  assert.deepEqual(final.writing.phraseScores, {});
  assert.equal(final.writing.totalPracticeTime, 0);
  assert.equal(final.miniGame.stats.totalGamesPlayed, 0);
  assert.ok(Object.values(final.skillTree.unlockedNodes).every((nodes) => nodes.length === 0));
  assert.ok(Object.values(final.skillTree.skillXP).every((xp) => xp === 0));
  assert.deepEqual(final.poetry.completedBattles, []);
  assert.deepEqual(final.vocabulary.fsrsCards, {});
  assert.equal(final.player.xp, 0);
  assert.deepEqual(await normalSave(), normalBefore);
  assert.deepEqual(errors, []);
  const result = { browser: 'Firefox', viewport: [390, 844], readings, writingLevels, conversations, poetry, poetryHeldForReview: 6, miniGames, legacyReadingRoute: true, generatedWordSearch: true, skillDescriptions, reloadMidConversation: true, noLearningEvidence: true, normalSaveUnchanged: true, errors, screenshots: output };
  await fs.writeFile(`${output}/result.json`, JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify(result));
} catch (error) {
  await page.screenshot({ path: `${output}/failure.png` }).catch(() => {});
  console.error('Firefox practice journey failed:', error.message, 'Page errors:', errors);
  throw error;
} finally { await browser.close(); }
