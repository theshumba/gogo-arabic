import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3132/gogo-arabic';
const browser = await firefox.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = [], art = [], failed = [];
page.on('pageerror', (error) => errors.push(error.message));
page.on('response', (response) => {
  if (response.url().includes('/assets/opening/')) art.push({ url: new URL(response.url()).pathname, status: response.status() });
});
page.on('requestfailed', (request) => { if (request.url().includes('/assets/opening/')) failed.push(request.url()); });
try {
  await page.goto(`${base}/opening?mode=demo`);
  await page.getByRole('button', { name: 'Explore the opening', exact: true }).waitFor();
  await page.getByText('Opening the village...', { exact: true }).waitFor({ state: 'hidden' });
  assert.ok(art.length > 20); assert.deepEqual(failed, []);
  assert.ok(art.every((entry) => entry.status === 200 && entry.url.startsWith('/gogo-arabic/assets/opening/')));
  for (const map of ['bedroom', 'downstairs', 'village', 'bakery']) {
    await page.getByRole('button', { name: 'Explore the opening', exact: true }).click();
    await page.getByLabel('Opening place', { exact: true }).selectOption(map);
    await page.getByRole('button', { name: 'Travel', exact: true }).click();
    await page.waitForFunction((map) => {
      const root = JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic') || '{}');
      return root.demo && JSON.parse(root.demo).opening.map === map;
    }, map);
  }
  await page.screenshot({ path: '/tmp/gogo-opening-demo/production-prefix-phone.png' });
  assert.deepEqual(errors, []);
  const result = { browser: 'Firefox', localProductionBuild: true, basePath: '/gogo-arabic/', openingArtRequests: art.length, allOpeningArt200: true, fourPlacesVisited: true, errors };
  await fs.writeFile('/tmp/gogo-opening-demo/build-result.json', JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify(result));
} catch (error) {
  await page.screenshot({ path: '/tmp/gogo-opening-demo/build-failure.png' }).catch(() => {});
  console.error('Firefox opening build failed:', error.message, 'Page errors:', errors, 'Failed art:', failed);
  throw error;
} finally { await browser.close(); }
