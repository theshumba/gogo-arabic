import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { firefox } from 'playwright';
import { baghdadSHA } from './baghdad-shared-proposal.mjs';
import { baghdadPreflight, baghdadRuntimePreflight, assertBaghdadEarlierPreserved, BAGHDAD_BROWSER_LIMITS } from './baghdad-browser-evidence.mjs';
import { baghdadPublicControls } from './baghdad-browser-helpers.mjs';
import { runBaghdadNormalJourney } from './baghdad-normal-journey.mjs';
export async function runBaghdadFirefox({ mode, profile = process.env.GOGO_PROFILE || 'reader', variant = process.env.GOGO_BAGHDAD_VARIANT || 'page-number', predecessorDir = process.env.GOGO_BAGHDAD_PREDECESSOR, base = process.env.GOGO_BAGHDAD_BASE_URL || 'http://127.0.0.1:3133' }) {
  assert.equal(mode, 'normal'); assert(['page-number', 'reader-name'].includes(variant));
  const url = new URL(base); assert(['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname), 'Use a disposable local preview');
  // These must finish before Firefox, any network request, or result directories.
  const predecessor = await baghdadPreflight(profile, predecessorDir), sourceAndMediaHashes = await baghdadRuntimePreflight();
  const out = '.local/complete-game-evidence/baghdad/firefox-' + mode + '-' + profile + '-' + variant; await fs.mkdir(out, { recursive: true });
  const browser = await firefox.launch({ headless: true, firefoxUserPrefs: { 'webgl.disabled': true, 'dom.serviceWorkers.enabled': false } });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, acceptDownloads: true }), errors = [], failed = [];
  page.setDefaultTimeout(60000); page.on('pageerror', e => errors.push(e.message)); page.on('requestfailed', request => failed.push({ url: request.url(), error: request.failure()?.errorText }));
  await page.addInitScript(() => {
    // Delegate unchanged to the real media operation. Observe genuine ended events only.
    const realPlay = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function (...args) {
      this.addEventListener('ended', () => { const values = JSON.parse(sessionStorage.getItem('baghdad-actual-media-ends') || '[]'); values.push({ src: this.currentSrc, duration: this.duration, ended: this.ended, at: Date.now() }); sessionStorage.setItem('baghdad-actual-media-ends', JSON.stringify(values)); }, { once: true });
      return realPlay.apply(this, args);
    };
  });
  const h = baghdadPublicControls(page, { mode });
  const importActual = async bytes => {
    await page.goto(base + '/game?mode=' + mode); await page.getByRole('button', { name: 'Open menu', exact: true }).click(); await page.getByRole('button', { name: 'Save / Load', exact: true }).click();
    await page.getByLabel('Choose a backup file to restore').setInputFiles({ name: 'actual-predecessor.json', mimeType: 'application/json', buffer: bytes }); await page.waitForURL(u => /\/(game|opening)$/.test(u.pathname));
    await page.goto(base + '/opening?mode=' + mode);
  };
  const exportRestore = async name => {
    const held = await h.state(); await page.goto(base + '/game?mode=' + mode); await page.getByRole('button', { name: 'Open menu', exact: true }).click(); await page.getByRole('button', { name: 'Save / Load', exact: true }).click();
    const download = page.waitForEvent('download'); await page.getByRole('button', { name: 'Download backup file', exact: true }).click(); const d = await download; await d.saveAs(out + '/' + name);
    const bytes = await fs.readFile(out + '/' + name), backup = JSON.parse(bytes), decoded = JSON.parse(Buffer.from(backup.data, 'base64').toString('utf8')); assert.equal(backup.mode, mode); assert.deepEqual(decoded.oasisJourney, held.oasisJourney);
    await page.getByLabel('Choose a backup file to restore').setInputFiles(out + '/' + name); await page.waitForURL(u => /\/(game|opening)$/.test(u.pathname)); await page.goto(base + '/opening?mode=' + mode); await h.ready(mode === 'demo' ? held.demo.opening.map : held.opening.map);
    return { path: out + '/' + name, sha256: baghdadSHA(bytes) };
  };
  try {
    const servedSW = await page.request.get(base + '/sw.js'); assert.equal(servedSW.status(), 200); assert.equal(baghdadSHA(await servedSW.body()), sourceAndMediaHashes['dist/sw.js'], 'Serve the exact already built preview');
    await page.goto(base + '/?mode=normal'); await page.getByRole('button', { name: 'Play normally', exact: true }).click(); await page.getByPlaceholder('Enter name').fill('Disposable Baghdad learner'); await page.getByRole('button', { name: 'Begin your Arabic learning journey', exact: true }).click(); await h.ready('bedroom');
    await importActual(predecessor.backupBytes);
    let journey;
    if (mode === 'normal') {
      await h.ready(predecessor.prior.opening.map); const initial = await h.state(); assert.deepEqual(initial.opening.words, predecessor.prior.opening.words); assert.deepEqual(initial.oasisJourney.campaign, predecessor.prior.oasisJourney.campaign);
      journey = await runBaghdadNormalJourney(page, h, { variant, out, exportRestore }); const final = await h.state(); assertBaghdadEarlierPreserved(final, predecessor.prior); await fs.writeFile(out + '/final-state.json', JSON.stringify(final, null, 2) + '\n');
    }
    const actualMediaEnds = await page.evaluate(() => JSON.parse(sessionStorage.getItem('baghdad-actual-media-ends') || '[]')); assert(actualMediaEnds.length >= 62); assert(actualMediaEnds.every(m => m.ended && Number.isFinite(m.duration) && m.duration > 0));
    assert.deepEqual(await baghdadRuntimePreflight(), sourceAndMediaHashes); assert.deepEqual(errors, []); assert.deepEqual(failed, []); assert.equal(await page.evaluate(() => Boolean(window.__GOGO_STORE__ || window.__OPENING_GAME__)), false, 'Use the actual public production preview');
    const result = { browser: 'Firefox', mode, profile, variant, predecessorFixture: false, predecessorStateSHA256: predecessor.stateSHA256, predecessorResultSHA256: predecessor.resultSHA256, sourceAndMediaHashes, journey, actualMediaEnds, errors, failed, limits: BAGHDAD_BROWSER_LIMITS, humanAcceptance: 'pending', releaseReady: false };
    await fs.writeFile(out + '/result.json', JSON.stringify(result, null, 2) + '\n'); await fs.writeFile(out + '/exit-code.txt', '0\n'); return result;
  } catch (error) { await fs.writeFile(out + '/failure.txt', error.stack + '\n'); await fs.writeFile(out + '/exit-code.txt', '1\n'); await page.screenshot({ path: out + '/failure.png' }).catch(() => {}); throw error; }
  finally { await browser.close(); }
}
