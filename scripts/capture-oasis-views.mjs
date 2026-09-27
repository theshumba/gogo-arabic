/* global localStorage, window */
// Screenshots of the oasis with a disposable seeded profile (never the owner's saves).
// Usage: node scripts/capture-oasis-views.mjs '[["full",0,0,0],["souk",10,17,1]]'
// Each view is [name, centreTileX, centreTileY, zoom]; zoom 0 fits the whole map.

import { chromium } from 'playwright';
import fs from 'node:fs';
import { buildSeed, waitForWorldScene, suppressDomOverlays, suppressWorldWeather, suppressDayNightLighting } from './world-capture-helpers.mjs';
const BASE = process.env.GOGO_BASE_URL || 'http://localhost:3131';
const OUT = process.env.OUT_DIR || '/tmp/oasis-shots';
fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const page = await (await browser.newContext({ viewport: { width: 1600, height: 900 } })).newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
page.on('console', m => { if (m.type() === 'error' || /Failed to load|not found in Phaser/.test(m.text())) errors.push(m.text()); });
await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
await page.evaluate(([k, d]) => localStorage.setItem(k, JSON.stringify(d)), ['persist:gogo-arabic', buildSeed(['oasis_village'])]);
await page.goto(BASE + '/game', { waitUntil: 'domcontentloaded' });
await waitForWorldScene(page);
await page.waitForTimeout(3000);
await suppressDomOverlays(page); await suppressWorldWeather(page); await suppressDayNightLighting(page);
const views = JSON.parse(process.argv[2] || '[["full",0,0,0]]');
for (const [name, cx, cy, zoom] of views) {
  await page.evaluate(([cx, cy, zoom]) => {
    const s = window.__PHASER_GAME__.scene.getScene('WorldScene'); const cam = s.cameras.main;
    cam.stopFollow?.();
    if (!zoom) { zoom = Math.min(1280 / (s.currentMapW * 64 * 1.02), 720 / (s.currentMapH * 64 * 1.02)); cx = s.currentMapW / 2; cy = s.currentMapH / 2; }
    cam.setZoom(zoom); cam.centerOn(cx * 64, cy * 64);
  }, [cx, cy, zoom]);
  await page.waitForTimeout(700);
  fs.writeFileSync(`${OUT}/${name}.png`, await page.locator('canvas').first().screenshot());
}
console.log('errors', JSON.stringify(errors.slice(0, 10)));
await browser.close();
