// A fresh Firefox context, never a player's save. Pass the release directory or --live.
import { firefox } from 'playwright';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
const dir = process.argv[2];
assert(dir);
const live = dir === '--live';
const base = (live ? 'https://theshumba.github.io' : 'http://127.0.0.1:3257') + '/gogo-arabic/';
const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } });
const errors = [];
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 780 } });
  page.setDefaultTimeout(live ? 30000 : 10000);
  page.on('pageerror', (e) => {
    console.error(e);
    errors.push(e.message);
  });
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push([r.status(), r.url()]);
  });
  await page.route('**/*', async (r) => {
    const u = r.request().url();
    if (!u.startsWith(base)) {
      errors.push(u);
      return r.abort();
    }
    if (live) return r.continue();
    const path = resolve(dir, u.slice(base.length).split('?')[0].replace(/\/$/, '/index.html'));
    if (!path.startsWith(dir + '/') || !existsSync(path)) return r.fulfill({ status: 404 });
    return r.fulfill({ path });
  });
  const shot = async (name) => page.screenshot({ path: '/tmp/gogo-release-' + name + '.png' });
  const btn = (name) => page.getByRole('button', { name }).first().click();
  try {
    await page.goto(base + 'play/?build=' + Date.now());
    await btn('Skip');
    await btn(/new game/i);
    await btn(/Begin/i);
    await page.locator('canvas').first().waitFor();
    await page.waitForFunction(() => localStorage.getItem('gogo-revamp:place'));
    await page.waitForTimeout(850);
    await shot('room');
    await page.evaluate(() => {
      const key = 'gogo-revamp:story-v1';
      const o = JSON.parse(localStorage.getItem(key)) || {
        version: 1,
        words: {},
        facts: {},
        trialHistory: [],
        letters: {},
        attempts: [],
        requests: [],
        exchanges: {},
      };
      o.facts = { metMum: true, errand: true, basketKnot: true, roadOpen:true, delivered:true, bread:true };
      localStorage.setItem(key, JSON.stringify(o));
    });
    await page.reload();
    await btn('Skip');
    await btn(/continue/i);
    await page.locator('canvas').first().waitFor();
    await page.waitForTimeout(900);
    for (const label of ['Homestead', 'Expeditions', 'Field guide', 'Town square','Careers','Letters','Beacon trials']) {
      await page.keyboard.press('Escape');
      const item = page.getByRole('menuitem', { name: label, exact: true });
      await item.waitFor();
      if (label === 'Homestead') await shot('menu');
      await item.click();
      await page.getByRole('dialog').first().waitFor();
      await page.waitForTimeout(650);
      await shot(label.replaceAll(' ', '-'));
      if(label==='Homestead'){
        await btn(/^Walk$/);await page.keyboard.press('ArrowRight');await page.waitForTimeout(350);await shot('walking');
      }
      if(label==='Expeditions'){
        await btn('Explore on foot');await page.keyboard.press('ArrowUp');await page.waitForTimeout(350);await shot('paths');
      }
      if(label==='Field guide'){
        await btn('Paddock');await page.waitForTimeout(450);await shot('paddock');
      }
      if(label==='Beacon trials'){
        await btn('Type chart');assert.equal(await page.locator('.relay-table tr').count(),25);
        await btn(/^Back$/);await btn('Start relay');await page.keyboard.press('2');
        await page.getByText(/Round 2\/18/).waitFor();
        await page.waitForTimeout(450);await shot('relay');
        await page.setViewportSize({width:390,height:844});await shot('relay-phone');
        await page.setViewportSize({width:1280,height:780});
        await btn('Leave match');
        await page.locator('.relay-pick select').nth(4).selectOption('2');
        await btn('Start relay');await page.getByRole('button',{name:'Play again'}).waitFor({timeout:22500});
      }
      console.log(label, errors.slice(0, 4));
      await page.keyboard.press('Escape');
      await page.getByRole('dialog').first().waitFor({ state: 'hidden' });
      await page.waitForTimeout(290);
    }
    assert.deepEqual(errors, []);
  } catch (e) {
    await shot('error');
    console.log(errors.slice(0, 8), (await page.locator('body').innerText()).slice(0, 300));
    throw e;
  }
} finally {
  await browser.close();
}
