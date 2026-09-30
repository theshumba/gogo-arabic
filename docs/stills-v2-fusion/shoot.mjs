import { chromium } from 'playwright';
import { mkdirSync } from 'fs';
const dir = new URL('.', import.meta.url).pathname.replace(/\/$/, '');
mkdirSync(`${dir}/png`, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
await page.goto('file://' + dir + '/index.html');
await page.waitForTimeout(1500);
const n = await page.evaluate(() => document.querySelectorAll('#list button').length);
for (let i = 0; i < n; i++) {
  await page.evaluate(i => window.__show(i), i);
  await page.waitForTimeout(500);
  const t = await page.evaluate(() => document.getElementById('title').textContent);
  const slug = t.replace(/^\d+ · /, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  await page.locator('.stage').screenshot({ path: `${dir}/png/${String(i + 1).padStart(2, '0')}-${slug}.png` });
}
await browser.close();
console.log(n);
