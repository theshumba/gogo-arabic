/* global window,document */
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const BASE = process.env.GOGO_COURTYARD_URL || 'http://127.0.0.1:3141';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('response', (r) => {
  if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
});
try {
  await page.goto(`${BASE}/courtyard.html`);
  await page.waitForFunction(() => window.__COURTYARD__?.scene?.ready, null, { timeout: 20000 });
  async function snapshot() {
    return page.evaluate(() => structuredClone(window.__COURTYARD__.scene.town));
  }
  async function close() {
    await page.getByRole('button', { name: 'Continue', exact: true }).click();
    await page.waitForTimeout(150);
  }
  async function visit(id) {
    // Use actual pointer input. Remote destinations use the same navigation entry as a world click.
    for (let tries = 0; tries < 60; tries++) {
      const p = await page.evaluate((id) => {
        const s = window.__COURTYARD__.scene,
          station = s.world.stations.find((x) => x.id === id),
          at = s.stationTile(station),
          c = s.cameras.main;
        const r = s.game.canvas.getBoundingClientRect(),
          x = ((at[0] * 16 + 8 - c.scrollX) * r.width) / c.width + r.x,
          y = ((at[1] * 16 + 8 - c.scrollY) * r.height) / c.height + r.y;
        return {
          x,
          y,
          visible: x > r.x + 15 && x < r.right - 15 && y > r.y + 15 && y < r.bottom - 15,
          player: s.player.tile,
          at,
        };
      }, id);
      if (p.visible) {
        console.log('Visiting', id, p);
        await page.mouse.click(p.x, p.y);
        try {
          await page.waitForFunction(() => document.querySelector('dialog').open, null, {
            timeout: 15000,
          });
        } catch (e) {
          console.log(
            await page.evaluate(() => {
              const s = window.__COURTYARD__.scene;
              return {
                player: s.player.tile,
                path: s.path,
                target: s.player.target,
                pending: s.pendingStation,
                people: s.people.map((a) => ({ id: a.id, tile: a.tile, target: a.target })),
                paused: s.pausedForDialogue,
                body: document.body.innerText,
              };
            })
          );
          await page.screenshot({ path: '/tmp/courtyard-failure.png' });
          throw e;
        }
        return;
      }
      // For a destination outside the camera, use the same navigation entry as a world click.
      await page.evaluate((id) => {
        const s = window.__COURTYARD__.scene;
        const station = s.world.stations.find((x) => x.id === id);
        s.walkTo(s.stationTile(station), id);
      }, id);
      await page.waitForFunction(() => document.querySelector('dialog').open, null, {
        timeout: 15000,
      });
      return;
    }
    throw new Error(`Could not visit ${id}`);
  }
  await visit('well');
  assert.equal((await snapshot()).bag.water, 1);
  assert.equal(await page.locator('#arabic').innerText(), 'مَاءٌ');
  await close();
  await visit('bakery');
  assert.equal((await snapshot()).helpedYasmin, true);
  await close();
  await page.waitForFunction(() => window.__COURTYARD__.scene.town.stock.bread === 3, null, {
    timeout: 22000,
  });
  await page.screenshot({ path: '/tmp/courtyard-bread-on-table.png' });
  await visit('counter');
  assert.equal((await snapshot()).bag.bread, 3);
  assert.equal(await page.locator('#arabic').innerText(), 'خُبْزٌ');
  await close();
  await page.screenshot({ path: '/tmp/courtyard-carrying-bread.png' });
  await visit('market');
  assert.equal((await snapshot()).deliveries, 1);
  await close();
  await visit('store');
  assert.equal((await snapshot()).channelRepaired, true);
  await close();
  await page.screenshot({ path: '/tmp/courtyard-complete.png' });
  const before = await snapshot();
  await page.reload();
  await page.waitForFunction(() => window.__COURTYARD__?.scene?.ready);
  const after = await snapshot();
  assert.equal(after.deliveries, 1);
  assert.equal(after.channelRepaired, true);
  assert.deepEqual(after.player, before.player);
  await visit('rest');
  await page.getByRole('button', { name: 'Stay until morning' }).click();
  assert.ok((await snapshot()).minute >= 1800);
  await close();
  await visit('counter');
  await close();
  await visit('market');
  assert.equal((await snapshot()).deliveries, 2);
  await close();
  // Keyboard collision: walk against a building, never through its footprint.
  await page.keyboard.down('ArrowUp');
  await page.waitForTimeout(1800);
  await page.keyboard.up('ArrowUp');
  assert.equal(
    await page.evaluate(() => {
      const s = window.__COURTYARD__.scene;
      return s.grid.blocked.has(s.player.tile.join(','));
    }),
    false
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  await page.screenshot({ path: '/tmp/courtyard-mobile.png' });
  assert.equal(
    await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth),
    false
  );
  assert.deepEqual(errors, []);
  console.log(
    JSON.stringify({
      result: 'PASS',
      journey:
        'water, supply, bake, collect, deliver, repair, reload, next-day delivery, collision, mobile',
      state: await snapshot(),
      errors,
    })
  );
} finally {
  await browser.close();
}
