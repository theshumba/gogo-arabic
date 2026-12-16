// Test the actual release bundle. Hold just the walking game behind the sky,
// then drop it once, check a real save, retry and take the unskipped path.
import { firefox } from '../silent-firefox.mjs';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
assert(process.argv[2]);
const dir = resolve(process.argv[2]);
const base = 'http://127.0.0.1:3259/gogo-arabic/';
const browser = await firefox.launch();
const faults = [];
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 780 }, hasTouch: true });
  page.setDefaultTimeout(22000);
  page.on('pageerror', (e) => faults.push(e.message));
  let mode = 'slow',
    loadWorld;
  const wait = new Promise((done) => {
    loadWorld = done;
  });
  const calls = [];
  await page.route('**/*', async (route) => {
    const url = route.request().url();
    assert.ok(url.startsWith(base), 'Only game files are allowed');
    const file = resolve(dir, url.slice(base.length).split('?')[0].replace(/\/$/, '/index.html'));
    if (!file.startsWith(dir + '/') || !existsSync(file)) {
      faults.push([404, file]);
      return route.fulfill({ status: 404 });
    }
    if (file.endsWith('.js')) calls.push(file);
    if (/\/RevampWorld-[^/]+\.js$/.test(file)) {
      if (mode === 'slow') await wait;
      if (mode === 'drop') return route.abort();
    }
    return route.fulfill({ path: file });
  });
  const btn = (name) => page.getByRole('button', { name }).first();
  const local = () =>
    page.evaluate(() =>
      ['gogo-revamp:place', 'gogo-revamp:story-v1', 'gogo-revamp:library-v1'].map((k) =>
        localStorage.getItem(k)
      )
    );
  await page.goto(base + 'play/?quiet', { waitUntil: 'commit' });
  await btn('Skip').waitFor();
  await page.keyboard.press('Space');
  await page.getByRole('status').filter({ hasText: 'Opening the pond' }).waitFor();
  loadWorld();
  await btn(/new game/i).tap();
  assert(!calls.some((f) => /\/(Expedition|Town|Trials|Cistern|Room|Character)-/.test(f)));
  await btn(/begin/i).tap();
  await page.waitForFunction(() => localStorage.getItem('gogo-revamp:place'));
  await page.waitForTimeout(700);
  const snapshot = await local();
  assert.equal(JSON.parse(snapshot[0]).id, 'bedroom');
  mode = 'drop';
  await page.reload({ waitUntil: 'commit' });
  await btn('Skip').tap();
  await page.getByRole('alert').filter({ hasText: 'save' }).waitFor();
  assert.deepEqual(await local(), snapshot);
  mode = 'retry';
  await btn('Try again').tap();
  await btn('Skip').waitFor();
  await btn(/continue/i).waitFor();
  assert.equal(await btn('Skip').count(), 0);
  await btn(/continue/i).tap();
  await page.locator('.revamp canvas').first().waitFor();
  await page.waitForTimeout(600);
  assert.deepEqual(JSON.parse((await local())[0]).id, JSON.parse(snapshot[0]).id);
  assert.deepEqual(faults, []);
  console.log(
    'The film opened before the game, Space skipped, a dropped file preserved the save. Retry reached Continue after the full film.'
  );
} finally {
  await browser.close();
}
