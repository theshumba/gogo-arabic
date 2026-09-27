/* global window, localStorage, indexedDB */
// Real browser check of saving on a disposable profile (never reads user saves). Needs the dev server:
//   npx vite --port 3131   then   GOGO_BASE_URL=http://localhost:3131 node scripts/verify-saves.mjs
// Covers: save to a slot, change progress, load the slot back, back up to a file, wipe the browser,
// restore from the file, and a large save that used to crash.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const base = process.env.GOGO_BASE_URL || 'http://localhost:3131';
const browser = await chromium.launch({ channel: 'chrome' });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.stack || e.message));
const state = () => page.evaluate(() => window.__GOGO_STORE__.getState());
const dispatch = (a) => page.evaluate((a) => window.__GOGO_STORE__.dispatch(a), a);
const inWorld = () => page.waitForFunction(() => window.__PHASER_GAME__?.scene.getScene('WorldScene')?.sys.isActive() && window.__GOGO_STORE__, {}, { timeout: 60000 });
async function openSaveMenu() {
  await page.getByRole('button', { name: 'Open menu', exact: true }).click();
  await page.getByRole('button', { name: 'Save / Load', exact: true }).click();
  await page.getByRole('dialog', { name: 'Save / Load' }).waitFor();
}

try {
  await page.goto(base + '/');
  await page.getByRole('button', { name: 'Start a new game', exact: true }).waitFor();
  const audio = page.getByRole('button', { name: 'Start', exact: true });
  if (await audio.isVisible()) await audio.click();
  await page.getByRole('button', { name: 'Start a new game', exact: true }).click();
  await page.getByRole('textbox', { name: "Enter your character's name" }).fill('Save Test');
  await page.getByRole('button', { name: 'Begin your Arabic learning journey' }).click();
  await inWorld();
  await page.waitForTimeout(1500);

  // 1. Save to slot 1 with a known amount of XP and dirhams.
  await dispatch({ type: 'player/addDirhams', payload: 77 });
  const saved = (await state()).player;
  await openSaveMenu();
  await page.getByRole('option').filter({ hasText: 'Slot 1' }).click();
  await page.getByRole('button', { name: 'Save Here', exact: true }).click();
  await page.getByRole('status').filter({ hasText: 'Saved to Slot 1' }).waitFor();

  // 2. Progress moves on after the save.
  await dispatch({ type: 'player/addDirhams', payload: 500 });
  await dispatch({ type: 'player/addXP', payload: 400 });
  assert.notEqual((await state()).player.dirhams, saved.dirhams);

  // 3. Load slot 1: the game restarts with the saved progress.
  await page.getByRole('button', { name: 'Load', exact: true }).click();
  await page.waitForURL(/\/game$/, { timeout: 20000 });
  await inWorld();
  let now = (await state()).player;
  assert.equal(now.dirhams, saved.dirhams, 'dirhams restored from slot');
  assert.equal(now.xp, saved.xp, 'xp restored from slot');
  assert.equal(now.name, 'Save Test');
  console.log('SLOT LOAD OK', JSON.stringify({ dirhams: now.dirhams, xp: now.xp }));

  // 4. Back up to a file.
  await page.waitForTimeout(1000);
  await openSaveMenu();
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Back up to a file' }).click()]);
  const backupPath = '/tmp/gogo-verify-backup.json';
  await download.saveAs(backupPath);
  assert.equal(JSON.parse(await fs.readFile(backupPath, 'utf8')).format, 'gogo-arabic-save');

  // 5. Wipe everything the browser stored, as if on a new computer.
  await page.evaluate(async () => {
    localStorage.clear();
    for (const db of await indexedDB.databases()) indexedDB.deleteDatabase(db.name);
  });
  await page.goto(base + '/');
  await page.getByRole('button', { name: 'Start a new game', exact: true }).waitFor();

  // 6. Restore from the file via the save screen.
  await page.goto(base + '/save-load');
  await page.getByRole('dialog', { name: 'Save / Load' }).waitFor();
  await page.getByLabel('Choose a backup file to restore').setInputFiles(backupPath);
  await page.waitForURL(/\/game$/, { timeout: 20000 });
  await inWorld();
  now = (await state()).player;
  assert.equal(now.name, 'Save Test', 'restored player name');
  assert.equal(now.dirhams, saved.dirhams, 'restored dirhams');
  console.log('BACKUP RESTORE OK', JSON.stringify({ name: now.name, dirhams: now.dirhams }));

  // 7. A save with thousands of learned words no longer crashes.
  const size = await page.evaluate(async () => {
    const { saveToSlot, loadSlot } = await import('/src/services/saveManager.js');
    const s = window.__GOGO_STORE__.getState();
    const fsrsCards = {};
    for (let i = 0; i < 5000; i++) fsrsCards[`w${i}`] = { due: Date.now(), stability: 3, difficulty: 5, reps: 4, note: 'كِتَابٌ' };
    await saveToSlot(3, { getState: () => ({ ...s, vocabulary: { ...s.vocabulary, fsrsCards } }) });
    return Object.keys(loadSlot(3).data.vocabulary.fsrsCards).length;
  });
  assert.equal(size, 5000);
  console.log('LARGE SAVE OK', size);

  assert.deepEqual(errors, [], 'no browser exceptions');
  console.log('ALL SAVE CHECKS PASSED');
} catch (error) {
  console.error('ERRORS', errors);
  await page.screenshot({ path: '/tmp/gogo-verify-saves-failure.png' });
  throw error;
} finally {
  await browser.close();
}
