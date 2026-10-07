import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { DISTRICT } from '../experiments/five/shared/data.js';

const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const output = '/tmp/gogo-oasis-work-normal';
await fs.mkdir(output, { recursive: true });
const browser = await firefox.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.addInitScript(() => {
  Date.now = () => 1700000000000;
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
const source = { space: 'village', x: 20, y: 10, dir: 'right', flags: { metMum: true, gotErrand: true, hasBread: true, gaveBread: true, tariqOpen: true, greetedFatima: true }, carrying: null, level: 'reads', npcPos: {}, words: Object.fromEntries(DISTRICT.words.map((id) => [id, 'learned'])), letters: {}, strong: Object.fromEntries(DISTRICT.words.map((id) => [id, true])), how: Object.fromEntries(DISTRICT.words.map((id) => [id, 'listen'])), due: {} };
const legacySnapshot = (s) => Object.fromEntries(['player', 'quests', 'npc', 'narrative', 'vocabulary', 'alphabet', 'grammar'].map((key) => [key, s[key]]));
try {
  await page.addInitScript((source) => { if (!localStorage.getItem('gogo-five-learning-v1-pixel')) localStorage.setItem('gogo-five-learning-v1-pixel', JSON.stringify(source)); }, source);
  await page.goto(`${base}/?mode=normal`);
  await page.getByRole('button', { name: 'Play normally', exact: true }).click();
  await page.getByPlaceholder('Enter name').fill('Connected work learner');
  await page.getByRole('button', { name: 'Begin your Arabic learning journey', exact: true }).click(); await ready('bedroom');
  await page.getByRole('button', { name: 'Word book', exact: true }).click();
  await page.getByRole('button', { name: 'Bring over an original opening', exact: true }).click();
  await page.getByRole('button', { name: 'DS pixel save', exact: true }).click();
  await page.getByRole('button', { name: 'Use this opening save', exact: true }).click(); await ready('village');
  const before = await state(), legacyBefore = legacySnapshot(before), wordsBefore = before.opening.words;
  assert.equal(before.opening.facts.roadOpen, true);
  await approach('workyard-path'); await ready('backlanes');
  await approach('well'); await moment(); await page.getByRole('button', { name: 'Draw a jug of water', exact: true }).click(); await continueMoment();
  await approach('worktable'); await moment(); await page.getByRole('button', { name: 'Hear what Yasmin needs', exact: true }).click();
  const request = page.locator('[data-oasis-request="maa"]');
  assert.equal(await request.locator('p[lang="ar"]').count(), 0);
  await request.getByRole('button', { name: 'Hear the request', exact: true }).click();
  await request.getByRole('button', { name: 'Give the bread', exact: true }).click();
  assert.equal((await life()).town.bag.water, 1); assert.equal((await life()).town.stock.water, 0);
  await request.getByRole('button', { name: 'Give the water', exact: true }).click(); await continueMoment();
  assert.equal((await life()).town.bag.water, 0);
  await page.waitForFunction(() => window.__GOGO_STORE__.getState().oasisLife.town.stock.bread >= 3);
  await approach('bread-counter'); await moment(); await page.getByRole('button', { name: 'Collect three loaves', exact: true }).click(); await continueMoment();
  await flush(); await page.reload(); await ready('backlanes'); assert.equal((await life()).town.bag.bread, 3);
  await approach('stall'); await moment(); await page.getByRole('button', { name: 'Hear what Hassan needs', exact: true }).click();
  const breadRequest = page.locator('[data-oasis-request="khubz"]');
  assert.equal(await breadRequest.locator('p[lang="ar"]').count(), 0);
  await breadRequest.getByRole('button', { name: 'Hear the request', exact: true }).click();
  await breadRequest.getByRole('button', { name: 'Give the bread', exact: true }).click(); await continueMoment();
  assert.equal((await life()).town.deliveries, 1);
  const responses = (await state()).opening.requests;
  assert.equal(responses.length, 3); assert.equal(responses[0].correct, false); assert.equal(responses[1].assisted, true); assert.equal(responses[2].correct, true); assert.equal(responses[2].assisted, false);
  assert.deepEqual((await state()).opening.words, wordsBefore);
  await approach('groves-path'); await ready('groveentry');
  await approach('channel-path'); await ready('grovechannel');
  await approach('sluice'); await moment(); await page.getByRole('button', { name: 'Clear the sluice together', exact: true }).click(); await continueMoment();
  await flush(); await page.goto(`${base}/?mode=normal`);
  await page.getByRole('button', { name: 'Play normally', exact: true }).click(); await ready('grovechannel');
  assert.equal((await life()).town.channelRepaired, true); assert.equal((await life()).town.deliveries, 1);
  assert.deepEqual((await state()).opening.requests, responses);
  assert.deepEqual(legacySnapshot(await state()), legacyBefore);
  assert.equal(await page.evaluate(() => localStorage.getItem('gogo-five-learning-v1-pixel')), JSON.stringify(source));
  assert.deepEqual(errors, []);
  await page.screenshot({ path: `${output}/normal-channel-phone.png` });
  const result = { browser: 'Firefox', viewport: [390, 844], normalStoryFromPreviewedOriginalImport: true, actualNormalGroveRoadAndReturnResume: true, normalWaterBatchBreadDeliveryAndRepair: true, reloadWhileCarryingThreeLoaves: true, wrongRequestDoesNotConsumeJug: true, supportedAndIndependentRequestRecordsSeparate: responses, requestAddsNoFSRSOrWordStrength: true, existingCampaignBranchesUnchanged: true, originalOpeningUnchanged: true, modelPlayback: 'mocked ended events', wallClock: 'fixed in the harness to keep imported due reviews from interrupting the work test; no elapsed-learning claim', errors, screenshots: output };
  await fs.writeFile(`${output}/result.json`, JSON.stringify(result, null, 2) + '\n'); console.log(JSON.stringify(result));
} catch (error) { await page.screenshot({ path: `${output}/failure.png` }).catch(() => {}); console.error(error.message, await sceneState(), errors); throw error; }
finally { await browser.close(); }
