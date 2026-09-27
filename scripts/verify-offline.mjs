/* global caches */
// Checks the production build plays with no internet after one online visit.
//   npm run build && npx vite preview --port 3132   then   node scripts/verify-offline.mjs
import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const base = process.env.GOGO_PREVIEW_URL || 'http://localhost:3132';
const browser = await chromium.launch({ channel: 'chrome' });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));

try {
  await page.goto(base + '/');
  await page.waitForFunction(() => navigator.serviceWorker?.controller, {}, { timeout: 60000 }).catch(() => {});
  if (!(await page.evaluate(() => !!navigator.serviceWorker.controller))) await page.reload();
  // Wait until the whole game has been downloaded into the cache.
  const cached = await page.waitForFunction(async () => {
    const keys = await caches.keys();
    const name = keys.find((k) => k.startsWith('gogo-arabic-') && k.endsWith('-static'));
    if (!name) return false;
    const n = (await (await caches.open(name)).keys()).length;
    return n > 1500 ? n : false;
  }, {}, { timeout: 180000, polling: 1000 });
  console.log('CACHED FILES', await cached.jsonValue());

  await context.setOffline(true);
  await page.reload();
  await page.getByRole('button', { name: 'Start a new game', exact: true }).waitFor({ timeout: 20000 });
  const audio = page.getByRole('button', { name: 'Start', exact: true });
  if (await audio.isVisible()) await audio.click();
  await page.getByRole('button', { name: 'Start a new game', exact: true }).click();
  await page.getByRole('textbox', { name: "Enter your character's name" }).fill('Offline Test');
  await page.getByRole('button', { name: 'Begin your Arabic learning journey' }).click();
  await page.waitForSelector('canvas', { timeout: 30000 });
  await page.waitForTimeout(8000);
  await page.screenshot({ path: '/tmp/gogo-offline-world.png' });
  const failed = await page.evaluate(() => performance.getEntriesByType('resource').filter((r) => r.responseStatus >= 400).map((r) => r.name));
  console.log('FAILED REQUESTS OFFLINE', failed.length, failed.slice(0, 5));
  assert.deepEqual(errors, [], 'no browser exceptions offline');
  console.log('OFFLINE CHECK PASSED');
} finally {
  await browser.close();
}
