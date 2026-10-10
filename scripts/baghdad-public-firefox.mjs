import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { firefox } from 'playwright';
import { openingBrowser } from './opening-browser-helpers.mjs';
import { baghdadPublicControls } from './baghdad-browser-helpers.mjs';
import { baghdadSHA } from './baghdad-shared-proposal.mjs';
import { baghdadPreflight, baghdadRuntimePreflight, BAGHDAD_BROWSER_LIMITS } from './baghdad-browser-evidence.mjs';
import { BAGHDAD_DEMO_MOMENTS, baghdadDemoPose, baghdadDemoTarget } from '../src/data/oasis/baghdadDemo.js';
import { freshBaghdad, baghdadTurn, baghdadConversation } from '../src/data/oasis/baghdad.js';
import { BAGHDAD_CAST } from '../src/data/oasis/baghdadPlaces.js';
export async function runBaghdadPublicFirefox({ profile = process.env.GOGO_PROFILE || 'reader', predecessorDir = process.env.GOGO_BAGHDAD_PREDECESSOR, base = process.env.GOGO_BAGHDAD_BASE_URL || 'http://127.0.0.1:3133' } = {}) {
  const url = new URL(base); assert(['localhost', '127.0.0.1', '[::1]'].includes(url.hostname));
  // A real normal sentinel is required. The demo itself never fabricates normal pages.
  const predecessor = await baghdadPreflight(profile, predecessorDir), hashes = await baghdadRuntimePreflight(), out = '.local/complete-game-evidence/baghdad/firefox-public-' + profile;
  await fs.mkdir(out, { recursive: true }); const browser = await firefox.launch({ headless: true, firefoxUserPrefs: { 'webgl.disabled': true, 'dom.serviceWorkers.enabled': false } }), page = await browser.newPage({ viewport: { width: 390, height: 844 }, acceptDownloads: true }), errors = [], failed = [];
  page.setDefaultTimeout(60000); page.on('pageerror', e => errors.push(e.message)); page.on('requestfailed', r => failed.push(r.url()));
  const h = baghdadPublicControls(page, { mode: 'demo' }), normal = baghdadPublicControls(page), names = Object.fromEntries(BAGHDAD_CAST.map(([id, name]) => [id, name])), normalSave = openingBrowser(page).normalSave;
  try {
    const sw = await page.request.get(base + '/sw.js'); assert.equal(sw.status(), 200); assert.equal(baghdadSHA(await sw.body()), hashes['dist/sw.js']);
    await page.goto(base + '/?mode=normal'); await page.getByRole('button', { name: 'Play normally', exact: true }).click(); await page.getByPlaceholder('Enter name').fill('Disposable Baghdad public sentinel'); await page.getByRole('button', { name: 'Begin your Arabic learning journey', exact: true }).click(); await normal.ready('bedroom');
    await page.goto(base + '/game?mode=normal'); await page.getByRole('button', { name: 'Open menu', exact: true }).click(); await page.getByRole('button', { name: 'Save / Load', exact: true }).click();
    await page.getByLabel('Choose a backup file to restore').setInputFiles({ name: 'actual-eight-page-ending.json', mimeType: 'application/json', buffer: predecessor.backupBytes }); await page.waitForURL(u => /\/(game|opening)$/.test(u.pathname));
    await page.goto(base + '/game?mode=normal'); await page.getByRole('button', { name: 'Open menu', exact: true }).click(); await page.getByText('Paused', { exact: true }).waitFor(); await page.waitForTimeout(800); const sentinel = await normalSave(); assert(sentinel.idb.length > 0);
    await page.goto(base + '/opening?mode=demo'); await page.locator('canvas').waitFor(); assert.equal(await page.evaluate(() => Boolean(window.__GOGO_STORE__ || window.__OPENING_GAME__)), false);
    const original = await h.state(), presets = [];
    for (const variant of ['page-number', 'reader-name']) for (const m of BAGHDAD_DEMO_MOMENTS) {
      await page.getByRole('button', { name: 'Explore the opening', exact: true }).click(); await page.getByLabel('Baghdad moment', { exact: true }).selectOption(m.id); await page.getByLabel('Baghdad changed detail', { exact: true }).selectOption(variant); await page.getByRole('button', { name: 'Enter Baghdad moment', exact: true }).click(); await h.ready(baghdadDemoPose(m.id).map);
      const before = (await h.state()).oasisJourney.baghdad, target = baghdadDemoTarget(m.id); await h.approach(target, BAGHDAD_CAST.some(([id]) => id === target));
      if (m.id === 'request') {
        const c = baghdadConversation(before), t = baghdadTurn(before); await h.click('Hear ' + names[c.person]);
        await h.dialog().locator('[data-baghdad-model]').first().waitFor(); for (const id of t.choices) await h.dialog().locator('[data-baghdad-model="' + id + '"]').click();
        await h.dialog().locator('[data-baghdad-reply]').first().waitFor(); assert((await h.state()).oasisJourney.baghdad.heard, 'Actual audio end recorded');
      }
      if (!['idle', 'remembered'].includes(m.id)) { await h.dialog().getByRole('button', { name: /Continue this (exchange|working step) for the demo/ }).click(); const after = (await h.state()).oasisJourney.baghdad; assert.notEqual(after.phase, before.phase); assert(after.demoSkips.includes(before.phase)); }
      await h.close(); presets.push({ id: m.id, variant, realPublicControls: true, beforePhase: before.phase });
      for (const [id, value] of Object.entries(original.oasisJourney)) if (id !== 'baghdad') assert.deepEqual((await h.state()).oasisJourney[id], value, 'Unrelated demo leaf ' + id);
      assert.deepEqual(await normalSave(), sentinel, 'Normal stores exact after demo preset');
    }
    const held = (await h.state()).oasisJourney.baghdad;
    for(const map of ['baghdadarrival','baghdadpaperlane','baghdadcopyroom','baghdadcomparisonroom','baghdadreadingcourt']){await page.getByRole('button',{name:'Explore the opening',exact:true}).click();await page.getByLabel('Opening place',{exact:true}).selectOption(map);await page.getByRole('button',{name:'Travel',exact:true}).click();await h.ready(map);assert.deepEqual((await h.state()).oasisJourney.baghdad,held);await page.screenshot({path:out+'/actual-'+map+'.png'});} await page.reload(); await h.ready((await h.opening()).map); assert.deepEqual((await h.state()).oasisJourney.baghdad, held);
    await page.goto(base + '/game?mode=demo'); await page.getByRole('button', { name: 'Open menu', exact: true }).click(); await page.getByRole('button', { name: 'Save / Load', exact: true }).click();
    const downloading = page.waitForEvent('download'); await page.getByRole('button', { name: 'Download backup file', exact: true }).click(); const download = await downloading; const backupPath = out + '/actual-public-demo-backup.json'; await download.saveAs(backupPath); const backupBytes = await fs.readFile(backupPath); assert.equal(JSON.parse(backupBytes).mode, 'demo');
    await page.getByLabel('Choose a backup file to restore').setInputFiles(backupPath); await page.waitForURL(u => /\/(game|opening)$/.test(u.pathname)); await page.goto(base + '/opening?mode=demo'); await h.ready((await h.opening()).map); assert.deepEqual((await h.state()).oasisJourney.baghdad, held);
    await page.getByRole('button', { name: 'Explore the opening', exact: true }).click(); await page.getByRole('button', { name: 'Reset Baghdad', exact: true }).click(); await h.ready('baghdadarrival'); assert.deepEqual((await h.state()).oasisJourney.baghdad, freshBaghdad()); assert.deepEqual(await normalSave(), sentinel);
    for(const[id,value]of Object.entries(original.oasisJourney))if(id!=='baghdad')assert.deepEqual((await h.state()).oasisJourney[id],value);
    for(const[id,value]of Object.entries(original.demo.completedChecks||{}))assert.deepEqual((await h.state()).demo.completedChecks[id],value);
    assert.deepEqual(await baghdadRuntimePreflight(), hashes); assert.deepEqual(errors, []); assert.deepEqual(failed, []);
    const result = { browser: 'Firefox', mode: 'demo', profile, publicControlsOnly: true, developmentHooksAbsent: true, presets, predecessorStateSHA256: predecessor.stateSHA256, predecessorResultSHA256: predecessor.resultSHA256, sourceAndMediaHashes: hashes, actualPublicBackup: { path: backupPath, sha256: baghdadSHA(backupBytes) }, actualNativeModelPlayback: false, actualGeneratedModelPlayEnds: true, normalLocalAndIndexedStoresExact: true, ownedLeafReloadBackupReset: true, humanAcceptance: 'pending', releaseReady: false, limits: BAGHDAD_BROWSER_LIMITS, errors, failed };
    await fs.writeFile(out + '/result.json', JSON.stringify(result, null, 2) + '\n'); await fs.writeFile(out + '/exit-code.txt', '0\n'); return result;
  } catch (error) { await fs.writeFile(out + '/failure.txt', error.stack + '\n'); await fs.writeFile(out + '/exit-code.txt', '1\n'); await page.screenshot({ path: out + '/failure.png' }).catch(() => {}); throw error; }
  finally { await browser.close(); }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await runBaghdadPublicFirefox();
