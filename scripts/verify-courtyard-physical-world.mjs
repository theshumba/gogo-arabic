/* global window */
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const base = process.env.GOGO_COURTYARD_URL || 'http://127.0.0.1:3141';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  await page.goto(`${base}/courtyard.html`);
  await page.waitForFunction(() => window.__COURTYARD__?.scene?.ready);
  // Isolated fixture in a disposable profile. The separate journey tests earn these items.
  await page.evaluate(() => {
    const s = window.__COURTYARD__.scene;
    s.minuteMs = 0;
    s.town.stock.bread = 3;
    s.town.bag.bread = 3;
    s.refresh();
  });
  const putPlayer = async (tile) =>
    page.evaluate((tile) => {
      const s = window.__COURTYARD__.scene,
        p = s.player;
      p.tile = [...tile];
      p.from = [...tile];
      p.target = null;
      s.path = [];
      s.pendingStation = null;
      p.sprite.setPosition(tile[0] * 16 + 8, tile[1] * 16 + 16).setDepth(tile[1] * 16 + 16);
      p.shade.setPosition(p.sprite.x, p.sprite.y - 1);
      s.town.player = [...tile];
      s.updateCarriedItems();
    }, tile);
  await putPlayer([17, 16]);
  await page.waitForTimeout(300);
  await page.screenshot({ path: '/tmp/courtyard-physical-bread.png' });
  // Feet cannot enter the tea table from any reachable adjacent square, including its right edge.
  const approaches = await page.evaluate(() => {
    const s = window.__COURTYARD__.scene;
    const p = s.world.props.find((p) => p.role === 'rest');
    const [x, y, w, h] = p.footprint;
    const result = [];
    for (let yy = y; yy < y + h; yy++)
      for (let xx = x; xx < x + w; xx++) {
        for (const [dx, dy, key] of [
          [-1, 0, 'ArrowRight'],
          [1, 0, 'ArrowLeft'],
          [0, -1, 'ArrowDown'],
          [0, 1, 'ArrowUp'],
        ]) {
          const at = [xx + dx, yy + dy];
          if (!s.grid.blocked.has(at.join(','))) result.push({ at, key });
        }
      }
    return result;
  });
  assert.ok(approaches.length >= 4);
  for (const { at, key } of approaches) {
    await putPlayer(at);
    await page.keyboard.down(key);
    await page.waitForTimeout(400);
    await page.keyboard.up(key);
    assert.deepEqual(await page.evaluate(() => window.__COURTYARD__.scene.player.tile), at);
  }
  await putPlayer([12, 20]);
  await page.waitForTimeout(200);
  await page.screenshot({ path: '/tmp/courtyard-physical-tea.png' });
  // Direction and movement must preserve one native pixel size and a hand-level attachment.
  for (const [direction, key] of [
    ['left', 'ArrowLeft'],
    ['right', 'ArrowRight'],
    ['up', 'ArrowUp'],
    ['down', 'ArrowDown'],
  ]) {
    await putPlayer([17, 13]);
    await page.keyboard.down(key);
    await page.waitForTimeout(100);
    const pose = await page.evaluate(() => {
      const p = window.__COURTYARD__.scene.player;
      return {
        direction: p.direction,
        width: p.carried.displayWidth,
        height: p.carried.displayHeight,
        dx: p.carried.x - p.sprite.x,
        dy: p.carried.y - p.sprite.y,
        behind: p.carried.depth < p.sprite.depth,
      };
    });
    assert.equal(pose.direction, direction);
    assert.ok(pose.width <= 10 && pose.height <= 8);
    assert.equal(pose.dy, -3);
    assert.equal(pose.behind, direction === 'up');
    await page.keyboard.up(key);
    await page.waitForTimeout(300);
    await page.screenshot({ path: `/tmp/courtyard-carry-${direction}.png` });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(300);
  const gaps = await page.evaluate(() => {
    const host = window.document.getElementById('world').getBoundingClientRect();
    const canvas = window.__COURTYARD__.game.canvas.getBoundingClientRect();
    return [host.width - canvas.width, host.height - canvas.height];
  });
  assert.ok(gaps.every((gap) => gap >= 0 && gap < 2), `Empty screen bands: ${gaps}`);
  await page.screenshot({ path: '/tmp/courtyard-physical-phone.png' });
  await page.setViewportSize({ width: 1440, height: 960 });
  await putPlayer([17, 13]);
  await page.evaluate(() => {
    const s = window.__COURTYARD__.scene;
    s.town.minute = 1260;
    s.refresh();
  });
  await page.waitForTimeout(300);
  await page.screenshot({ path: '/tmp/courtyard-physical-night.png' });
  console.log(
    `PASS: tea table resisted ${approaches.length} keyboard approaches; all four carried poses stay at hand height and native size.`
  );
} finally {
  await browser.close();
}
