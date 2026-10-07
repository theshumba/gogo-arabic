import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const original = { space: 'village', x: 6, y: 10, dir: 'down', flags: { metMum: true, gotErrand: true, hasBread: true, greetedFatima: true }, words: { khubz: 'learned' }, carrying: 'bread', npcPos: {}, level: 'new', letters: { 'خ': 'learned', 'ب': 'learned', 'ز': 'learned' }, strong: { khubz: true }, how: { khubz: 'listen' }, due: { khubz: 1700000000 } };
const browser = await firefox.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = []; page.on('pageerror', (error) => errors.push(error.message));
try {
  await page.addInitScript((original) => {
    localStorage.setItem('gogo-five-learning-v1-pixel', JSON.stringify(original));
    localStorage.setItem('gogo-five-learning-v5-storybook', 'malformed original kept');
  }, original);
  await page.goto(`${base}/?mode=normal`);
  await page.getByRole('button', { name: 'Play normally', exact: true }).click();
  await page.getByPlaceholder('Enter name').fill('Import learner');
  await page.getByRole('button', { name: 'Begin your Arabic learning journey', exact: true }).click();
  await page.waitForFunction(() => window.__OPENING_GAME__?.scene.getScene('OpeningScene')?.walker);
  const before = await page.evaluate(() => {
    const state = window.__GOGO_STORE__.getState();
    return { opening: state.opening, player: state.player, vocabulary: state.vocabulary, originals: Object.fromEntries(Object.keys(localStorage).filter((key) => key.startsWith('gogo-five-learning-')).map((key) => [key, localStorage.getItem(key)])) };
  });
  const book = () => page.getByRole('dialog', { name: 'Opening word book' });
  await page.getByRole('button', { name: 'Word book', exact: true }).click();
  await book().getByRole('button', { name: 'Bring over an original opening', exact: true }).click();
  await book().getByRole('button', { name: 'DS pixel save', exact: true }).click();
  await book().getByRole('button', { name: 'Use this opening save', exact: true }).click();
  await page.waitForFunction(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').map.id === 'village');
  const copied = await page.evaluate(() => window.__GOGO_STORE__.getState().opening);
  assert.equal(copied.facts.bread, true); assert.equal(copied.words.khubz.primary, 'listen');
  assert.equal(copied.words.khubz.modalities.listen.independent, 0); assert.equal(copied.words.khubz.modalities.listen.card, undefined);
  assert.deepEqual(copied.importBackup, before.opening);
  await page.evaluate(() => window.__GOGO_PERSISTOR__.flush()); await page.reload();
  await page.waitForFunction(() => window.__OPENING_GAME__?.scene.getScene('OpeningScene')?.map?.id === 'village');
  assert.equal(await page.evaluate(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').breadArt.visible), true);
  await page.getByRole('button', { name: 'Word book', exact: true }).click();
  await book().getByRole('button', { name: 'Restore opening from before import', exact: true }).click();
  await page.waitForFunction(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').map.id === 'bedroom');
  assert.deepEqual(await page.evaluate(() => window.__GOGO_STORE__.getState().opening), before.opening);
  await page.getByRole('button', { name: 'Word book', exact: true }).click();
  await book().getByRole('button', { name: 'Bring over an original opening', exact: true }).click();
  const input = book().getByLabel('Original opening progress file');
  await input.setInputFiles({ name: 'invalid.json', mimeType: 'application/json', buffer: Buffer.from('{"invented":true}') });
  await book().getByRole('alert').waitFor();
  assert.deepEqual(await page.evaluate(() => window.__GOGO_STORE__.getState().opening), before.opening);
  await input.setInputFiles({ name: 'opening.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ format: 'gogo-opening-experiment', variant: 'v2-hd2d', data: original })) });
  await book().getByRole('button', { name: 'Use this opening save', exact: true }).click();
  await page.waitForFunction(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').map.id === 'village');
  const after = await page.evaluate(() => {
    const state = window.__GOGO_STORE__.getState();
    return { player: state.player, vocabulary: state.vocabulary, originals: Object.fromEntries(Object.keys(localStorage).filter((key) => key.startsWith('gogo-five-learning-')).map((key) => [key, localStorage.getItem(key)])) };
  });
  assert.deepEqual(after, { player: before.player, vocabulary: before.vocabulary, originals: before.originals }); assert.deepEqual(errors, []);
  await page.goto(`${base}/experiments/five/index.html`);
  const downloadEvent = page.waitForEvent('download');
  await page.locator('.v').filter({ has: page.getByRole('heading', { name: 'DS pixel', exact: true }) }).getByRole('button', { name: 'Keep progress file', exact: true }).click();
  const download = await downloadEvent, exported = JSON.parse(await fs.readFile(await download.path(), 'utf8'));
  assert.deepEqual(exported, { format: 'gogo-opening-experiment', variant: 'v1-pixel', data: original });
  assert.equal(await page.evaluate(() => localStorage.getItem('gogo-five-learning-v1-pixel')), JSON.stringify(original));
  const result = { browser: 'Firefox', directOriginalImport: true, fileImport: true, originalProgressFileDownload: true, invalidFileLeavesProgressUnchanged: true, restoresPreviousOpening: true, reloadWhileCarryingImportedBread: true, importedStrongFlagsCreateNoFSRS: true, campaignAndOriginalSavesUnchanged: true, errors };
  await fs.writeFile('/tmp/gogo-opening-import-evidence.json', JSON.stringify(result, null, 2) + '\n'); console.log(JSON.stringify(result));
} catch (error) { await page.screenshot({ path: '/tmp/gogo-opening-import-failure.png' }).catch(() => {}); throw error; }
finally { await browser.close(); }
