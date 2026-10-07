import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const output = '/tmp/gogo-oasis-work';
await fs.mkdir(output, { recursive: true });
const browser = await firefox.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.addInitScript(() => {
  if (window.AudioContext) window.AudioContext.prototype.resume = () => Promise.resolve();
  HTMLMediaElement.prototype.play = function () { setTimeout(() => this.dispatchEvent(new Event('ended')), 5); return Promise.resolve(); };
  if (window.speechSynthesis) window.speechSynthesis.speak = () => {};
});
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));
const state = () => page.evaluate(() => window.__GOGO_STORE__.getState());
const flush = () => page.evaluate(() => window.__GOGO_PERSISTOR__.flush());
const sceneState = () => page.evaluate(() => {
  const scene = window.__OPENING_GAME__?.scene.getScene('OpeningScene');
  return scene?.walker ? { map: scene.map.id, position: scene.walker.position, path: scene.walker.path, frozen: scene.frozen, bread: scene.breadArt.visible, water: scene.waterArt.visible, zoom: scene.cameras.main.zoom } : null;
});
async function normalSave() {
  return page.evaluate(async () => {
    const local = Object.fromEntries(Object.keys(localStorage).filter((key) => !key.startsWith('gogo-demo:')).sort().map((key) => [key, localStorage.getItem(key)]));
    const idb = await new Promise((resolve, reject) => {
      const request = indexedDB.open('gogo-arabic-idb', 1);
      request.onsuccess = () => {
        const db = request.result;
        const transaction = db.transaction('redux-state', 'readonly');
        const get = transaction.objectStore('redux-state').getAll();
        get.onsuccess = () => resolve(get.result); get.onerror = () => reject(get.error);
        transaction.oncomplete = () => db.close();
      };
      request.onerror = () => reject(request.error);
    });
    return { local, idb };
  });
}
async function ready(map) {
  await page.waitForFunction((map) => {
    const game = window.__OPENING_GAME__, scene = game?.scene.getScene('OpeningScene');
    return scene?.walker && game.loop.frame > 2 && (!map || scene.map.id === map);
  }, map);
}
async function settle() {
  await page.waitForFunction(() => {
    const scene = window.__OPENING_GAME__?.scene.getScene('OpeningScene');
    return scene?.walker && !scene.walker.motion && (scene.frozen || !scene.walker.path.length);
  }, undefined, { timeout: 20000 });
}
async function screenPoint(x, y) {
  return page.evaluate(({ x, y }) => {
    const scene = window.__OPENING_GAME__.scene.getScene('OpeningScene'), camera = scene.cameras.main;
    const point = camera.matrix.transformPoint(x * 16 + 8 - camera.scrollX, y * 16 + 8 - camera.scrollY);
    const bounds = scene.game.canvas.getBoundingClientRect();
    return { x: bounds.x + point.x * bounds.width / scene.scale.width, y: bounds.y + point.y * bounds.height / scene.scale.height };
  }, { x, y });
}
async function tap(x, y) {
  const point = await screenPoint(x, y);
  assert.ok(point.x >= 0 && point.x < 390 && point.y > 70 && point.y < 684, `World point is visible: ${x},${y} => ${JSON.stringify(point)}`);
  await page.mouse.click(point.x, point.y); await settle();
}
// Read the actual collision contract to choose on-screen walk targets. Movement itself uses mouse taps.
async function approach(id, person = false) {
  for (let attempt = 0; attempt < 28; attempt++) {
    const target = await page.evaluate(({ id, person }) => {
      const scene = window.__OPENING_GAME__.scene.getScene('OpeningScene');
      const item = (person ? scene.map.people : scene.map.interactions).find((entry) => entry.id === id);
      if (!item) throw new Error(`Missing ${id} in ${scene.map.id}`);
      return { x: item.x, y: item.y, map: scene.map.id };
    }, { id, person });
    const point = await screenPoint(target.x, target.y);
    if (point.x > 8 && point.x < 382 && point.y > 70 && point.y < 684) { await tap(target.x, target.y); return; }
    const waypoint = await page.evaluate(async ({ id, person }) => {
      const { openingBlocked } = await import('/src/data/opening/placements.js');
      const scene = window.__OPENING_GAME__.scene.getScene('OpeningScene'), map = scene.map, camera = scene.cameras.main;
      const item = (person ? map.people : map.interactions).find((entry) => entry.id === id);
      const bounds = item.bounds || { x: item.x, y: item.y, width: 1, height: 1 };
      const start = scene.walker.position, key = (p) => `${p.x},${p.y}`;
      const queue = [{ x: start.x, y: start.y }], previous = new Map([[key(start), null]]);
      const portals = new Set(map.interactions.filter((entry) => entry.warp && entry.id !== id).map(key));
      let end = null;
      for (let index = 0; index < queue.length; index++) {
        const current = queue[index];
        if (Math.abs(current.x - bounds.x) + Math.abs(current.y - bounds.y) <= 1) { end = current; break; }
        for (const [dx, dy] of [[0, 1], [-1, 0], [1, 0], [0, -1]]) {
          const next = { x: current.x + dx, y: current.y + dy }, nextKey = key(next);
          if (previous.has(nextKey) || openingBlocked(map, next.x, next.y) || portals.has(nextKey)) continue;
          previous.set(nextKey, key(current)); queue.push(next);
        }
      }
      if (!end) throw new Error(`No route to ${id}`);
      const path = [];
      for (let cursor = key(end); cursor && cursor !== key(start); cursor = previous.get(cursor)) {
        const [x, y] = cursor.split(',').map(Number); path.unshift({ x, y });
      }
      let visible = null;
      for (const next of path) {
        const screen = camera.matrix.transformPoint(next.x * 16 + 8 - camera.scrollX, next.y * 16 + 8 - camera.scrollY);
        if (screen.x < 24 || screen.x > 366 || screen.y < 80 || screen.y > 670) break;
        visible = next;
      }
      return visible;
    }, { id, person });
    assert.ok(waypoint, `A visible route exists towards ${id}`); await tap(waypoint.x, waypoint.y);
  }
  throw new Error(`Approach did not reach ${id}`);
}
async function moment() { await page.getByRole('dialog', { name: 'Opening moment' }).waitFor(); }
async function skip() { await page.getByRole('button', { name: 'Skip practice', exact: true }).click(); }
async function travel(map) {
  await page.getByRole('button', { name: 'Explore the opening', exact: true }).click();
  await page.getByLabel('Opening place', { exact: true }).selectOption(map);
  await page.getByRole('button', { name: 'Travel', exact: true }).click(); await ready(map);
}
async function reset(profile) {
  await page.getByRole('button', { name: 'Explore the opening', exact: true }).click();
  await page.getByLabel('Learning support', { exact: true }).selectOption(profile);
  await page.getByRole('button', { name: 'Reset this opening', exact: true }).click(); await ready('bedroom');
}
async function openFromCampaign() {
  await page.getByRole('button', { name: 'Explore everything', exact: true }).click();
  await page.getByRole('button', { name: 'Open the opening', exact: true }).click(); await ready('bedroom');
}
const continueMoment = async () => page.getByRole('dialog', { name: 'Opening moment' }).getByRole('button', { name: 'Continue', exact: true }).click();
const life = async () => (await state()).oasisLife;
try {
  await page.goto(`${base}/?mode=normal`);
  await page.getByRole('button', { name: 'Play normally', exact: true }).waitFor();
  await page.evaluate(() => window.__GOGO_STORE__.dispatch({ type: 'player/setName', payload: 'Workyard normal sentinel' }));
  await flush(); const normalBefore = await normalSave();
  await page.goto(`${base}/opening?mode=demo`); await ready('bedroom');
  const originalFacts = (await state()).demo.opening.facts;
  for (const map of ['backlanes', 'groveentry', 'grovechannel', 'bakery', 'village', 'downstairs', 'bedroom']) {
    await travel(map); assert.deepEqual((await state()).demo.opening.facts, originalFacts);
  }
  await travel('backlanes');
  await approach('well'); await moment();
  const frozenMinute = (await state()).time.totalGameMinutes;
  await page.waitForTimeout(1200); assert.equal((await state()).time.totalGameMinutes, frozenMinute);
  await page.getByRole('button', { name: 'Draw a jug of water', exact: true }).click(); await continueMoment();
  await page.waitForFunction(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').waterArt.visible);
  assert.equal((await life()).town.bag.water, 1);
  await flush(); await page.reload(); await ready('backlanes');
  assert.equal((await life()).town.bag.water, 1); assert.equal((await sceneState()).water, true);
  await page.screenshot({ path: `${output}/carried-water-phone.png` });
  await approach('worktable'); await moment();
  await page.getByRole('button', { name: 'Hear what Yasmin needs', exact: true }).click();
  await skip(); await continueMoment();
  assert.equal((await life()).town.bag.water, 0);
  await page.waitForFunction(() => window.__GOGO_STORE__.getState().oasisLife.town.phase === 'baking');
  await page.waitForFunction(() => {
    const scene = window.__OPENING_GAME__.scene.getScene('OpeningScene'), worker = scene.workers.walkers.get('yasmin');
    return worker.position.x === 20 && worker.position.y === 9 && !worker.motion;
  });
  const baking = await page.evaluate(() => {
    const scene = window.__OPENING_GAME__.scene.getScene('OpeningScene'), item = scene.map.sprites.find((entry) => entry.objectId === 'oven');
    return { worker: scene.workers.walkers.get('yasmin').position, oven: scene.objectArts.get(item.id).texture.key, frame: scene.objectArts.get(item.id).frame.name };
  });
  assert.equal(baking.oven, 'opening:oven');
  await page.screenshot({ path: `${output}/baking-phone.png` });
  await page.waitForFunction(() => window.__GOGO_STORE__.getState().oasisLife.town.stock.bread >= 3);
  await approach('bread-counter'); await moment();
  await page.getByRole('button', { name: 'Collect three loaves', exact: true }).click(); await continueMoment();
  await page.waitForFunction(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').breadArt.visible);
  assert.equal((await life()).town.bag.bread, 3); assert.equal((await life()).town.stock.bread, 0);
  assert.equal(await page.evaluate(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').breadArt.texture.key), 'opening:bread-order');
  await approach('stall'); await moment();
  await page.getByRole('button', { name: 'Hear what Hassan needs', exact: true }).click();
  await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
  await page.getByRole('button', { name: 'Continue after reveal', exact: true }).click(); await continueMoment();
  assert.equal((await life()).town.deliveries, 1); assert.equal((await sceneState()).bread, false);
  await page.waitForFunction(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').map.sprites.filter((item) => item.objectId === 'delivered-order').length === 3);
  await approach('stall'); await moment(); await page.getByRole('button', { name: 'Talk to Hassan', exact: true }).click(); await continueMoment();
  assert.equal((await life()).town.deliveries, 1);
  await approach('groves-path'); await ready('groveentry');
  assert.deepEqual((await state()).demo.opening.facts, originalFacts);
  await approach('channel-path'); await ready('grovechannel');
  await page.screenshot({ path: `${output}/channel-arrival-phone.png` });
  await approach('sluice'); await moment();
  await page.getByRole('button', { name: 'Clear the sluice together', exact: true }).click(); await continueMoment();
  assert.equal((await life()).town.channelRepaired, true);
  await page.waitForFunction(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').groundArt.texture.key.endsWith(':wet'));
  await page.screenshot({ path: `${output}/repaired-channel-phone.png` });
  await flush(); await page.reload(); await ready('grovechannel');
  assert.equal((await life()).town.deliveries, 1); assert.equal((await life()).town.channelRepaired, true);
  await approach('grove-path'); await ready('groveentry');
  await approach('workyard-road'); await ready('backlanes');
  await approach('rest-table'); await moment();
  await page.getByRole('button', { name: 'Rest until morning', exact: true }).click(); await continueMoment();
  const morning = await life();
  assert.equal(morning.town.minute, (await state()).time.totalGameMinutes);
  assert.equal(Math.floor(morning.town.minute / 1440), 1); assert.equal(morning.town.deliveries, 1);
  await page.getByRole('button', { name: 'Explore the opening', exact: true }).click();
  await page.getByRole('button', { name: 'Stock the demo workyard', exact: true }).click();
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await approach('bread-counter'); await moment(); await page.getByRole('button', { name: 'Collect three loaves', exact: true }).click(); await continueMoment();
  await approach('stall'); await moment(); await page.getByRole('button', { name: 'Hear what Hassan needs', exact: true }).click(); await skip(); await continueMoment();
  assert.equal((await life()).town.deliveries, 2);
  const workBeforeImport = await life();
  const source = { version: 1, minute: 552, stock: { flour: 1, water: 0, bread: 0 }, bag: { water: 0, bread: 0 }, phase: 'waiting', remaining: 0, batches: 1, helpedYasmin: true, channelRepaired: false, lastDeliveryDay: 0, deliveries: 1, heard: ['water_1', 'bread_1'], player: [26, 13] };
  await page.evaluate((source) => localStorage.setItem('gogo-living-courtyard-v1', JSON.stringify(source)), source);
  await page.getByRole('button', { name: 'Explore the opening', exact: true }).click();
  await page.getByRole('button', { name: 'Bring over the original courtyard work', exact: true }).click();
  const invalidImportBefore = await life();
  await page.getByLabel('Courtyard save file', { exact: true }).setInputFiles({ name: 'invalid-court.json', mimeType: 'application/json', buffer: Buffer.from('{\"version\":999}') });
  await page.getByText('This courtyard save is invalid or belongs to another version.', { exact: true }).waitFor();
  assert.deepEqual(await life(), invalidImportBefore);
  await page.getByRole('button', { name: 'Show original courtyard record', exact: true }).click();
  await page.getByRole('button', { name: 'Bring this work into the connected workyard', exact: true }).click(); await ready('backlanes');
  assert.equal((await life()).town.deliveries, 1); assert.equal((await life()).town.lastDeliveryDay, 1);
  await flush(); await page.reload(); await ready('backlanes');
  assert.equal((await life()).town.deliveries, 1);
  await page.getByRole('button', { name: 'Explore the opening', exact: true }).click();
  await page.getByRole('button', { name: 'Restore workyard from before import', exact: true }).click();
  assert.equal((await life()).town.deliveries, workBeforeImport.town.deliveries);
  assert.equal((await life()).town.channelRepaired, true);
  assert.equal(await page.evaluate(() => localStorage.getItem('gogo-living-courtyard-v1')), JSON.stringify(source));
  await page.evaluate(() => window.__GOGO_STORE__.dispatch({ type: 'demo/completeDemoCheck', payload: 'reading:workyard-sentinel' }));
  await page.getByRole('button', { name: 'Explore the opening', exact: true }).click();
  await page.getByRole('button', { name: 'Reset this workyard', exact: true }).click(); await ready('backlanes');
  assert.equal((await life()).town.deliveries, 0); assert.equal((await life()).town.bag.water, 0);
  assert.ok((await state()).demo.completedChecks['reading:workyard-sentinel']);
  assert.ok(!Object.keys((await state()).demo.completedChecks).some((id) => id.startsWith('oasis:')));
  assert.deepEqual((await state()).demo.opening.facts, originalFacts);
  // The only deliberate normal-side addition was the disposable original-courtyard fixture.
  await flush(); const normalAfter = await normalSave();
  delete normalAfter.local['gogo-living-courtyard-v1'];
  assert.deepEqual(normalAfter, normalBefore);
  const final = await state(); assert.deepEqual(final.opening.requests, []); assert.deepEqual(final.vocabulary.fsrsCards, {}); assert.equal(final.player.xp, 0);
  assert.deepEqual(errors, []);
  const result = { browser: 'Firefox', viewport: [390, 844], sevenPlaceTravelPreservesFacts: true, walkThroughWorkyardGrovesChannelAndReturn: true, realTimedBatchAndYasminStationWalk: baking, clockPausedInConversation: true, heldJugAndBread: true, reloadWhileCarryingJug: true, supportedWorldLoaves: true, duplicateDailyDeliveryPrevented: true, repairedWaterVisibleAndDurable: true, nextDayDelivery: true, explicitCourtyardCopyAndUndo: true, invalidCourtyardFileKeepsLiveWork: true, nativeThreeLoafHeldProp: true, originalCourtyardUnchanged: true, resetKeepsOpeningAndOtherDemoPractice: true, normalSaveUnchanged: true, noLearningEvidence: true, modelPlayback: 'mocked ended events for story journey; native recordings pending', errors, screenshots: output };
  await fs.writeFile(`${output}/result.json`, JSON.stringify(result, null, 2) + '\n'); console.log(JSON.stringify(result));
} catch (error) {
  await page.screenshot({ path: `${output}/failure.png` }).catch(() => {});
  console.error('Firefox workyard failed:', error.message, 'Scene:', await sceneState(), 'Life:', await life(), 'Page errors:', errors); throw error;
} finally { await browser.close(); }
