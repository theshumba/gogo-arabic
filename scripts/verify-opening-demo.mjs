import { firefox } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const output = '/tmp/gogo-opening-demo';
await fs.mkdir(output, { recursive: true });
const browser = await firefox.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.addInitScript(() => {
  if (window.AudioContext) window.AudioContext.prototype.resume = () => Promise.resolve();
  HTMLMediaElement.prototype.play = () => Promise.resolve();
  if (window.speechSynthesis) window.speechSynthesis.speak = () => {};
});
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));
const state = () => page.evaluate(() => window.__GOGO_STORE__.getState());
const flush = () => page.evaluate(() => window.__GOGO_PERSISTOR__.flush());
const sceneState = () => page.evaluate(() => {
  const scene = window.__OPENING_GAME__?.scene.getScene('OpeningScene');
  return scene?.walker ? { map: scene.map.id, position: scene.walker.position, path: scene.walker.path, frozen: scene.frozen, bread: scene.breadArt.visible, zoom: scene.cameras.main.zoom } : null;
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
  for (let attempt = 0; attempt < 12; attempt++) {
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
try {
  await page.goto(`${base}/?mode=normal`);
  await page.getByRole('button', { name: 'Play normally', exact: true }).waitFor();
  await page.evaluate(() => window.__GOGO_STORE__.dispatch({ type: 'player/setName', payload: 'Normal opening sentinel' }));
  await flush(); const before = await normalSave();
  await page.getByRole('button', { name: 'Explore everything', exact: true }).click();
  await page.getByText('Demo save. Revealed answers and skips never count as learning.').waitFor();
  await page.getByRole('button', { name: 'Explore everything', exact: true }).click();
  await page.waitForFunction(() => window.__PHASER_GAME__?.scene.isActive('WorldScene'));
  await openFromCampaign();
  await page.screenshot({ path: `${output}/bedroom-phone.png` });
  await approach('mumsign'); await moment();
  await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
  await page.getByRole('button', { name: 'Continue after reveal' }).click();
  await approach('stairs'); await ready('downstairs');
  await approach('umm', true); await moment();
  await page.getByRole('button', { name: "I'll bring the bread", exact: true }).click();
  await approach('mat'); await ready('village');
  const bakeryDoor = await page.evaluate(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').map.interactions.find((entry) => entry.kind === 'door' && entry.warp?.to === 'bakery').id);
  await approach(bakeryDoor); await ready('bakery');
  await approach('loaves'); await moment();
  await page.getByRole('button', { name: 'Show me the word for bread', exact: true }).click();
  for (let index = 0; index < 3; index++) {
    await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
    if (index === 0) await page.screenshot({ path: `${output}/one-letter-phone.png` });
    await page.getByRole('button', { name: 'Continue after reveal' }).click();
  }
  await page.getByRole('button', { name: 'Take the bread home', exact: true }).click();
  assert.equal((await sceneState()).bread, true);
  await flush(); const carrying = (await state()).demo.opening;
  await page.reload(); await ready('bakery');
  assert.deepEqual((await state()).demo.opening, carrying);
  assert.equal((await sceneState()).bread, true);
  await page.screenshot({ path: `${output}/carrying-bread-phone.png` });
  await approach('mat'); await moment(); await skip(); await ready('village');
  await approach('raisins'); await moment();
  await page.getByRole('button', { name: 'Look at one new letter', exact: true }).click(); await skip();
  const homeDoor = await page.evaluate(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').map.interactions.find((entry) => entry.kind === 'door' && entry.warp?.to === 'downstairs').id);
  await approach(homeDoor); await moment(); await skip(); await ready('downstairs');
  await approach('umm', true); await moment();
  await page.getByRole('button', { name: 'Give Mum the bread', exact: true }).click();
  assert.equal((await sceneState()).bread, false);
  assert.ok(await page.evaluate(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').map.sprites.some((entry) => entry.objectId === 'table-bread' && entry.supportId === 'table')));
  await page.screenshot({ path: `${output}/delivered-bread-phone.png` });
  const deliveredChecks = (await state()).demo.completedChecks;
  await approach('umm', true); await moment(); await page.getByRole('button', { name: 'Continue', exact: true }).click();
  assert.deepEqual((await state()).demo.completedChecks, deliveredChecks);
  await approach('mat'); await ready('village');
  await approach('tariq', true); await moment();
  await page.getByRole('button', { name: 'Complete this trial for the demo', exact: true }).click();
  assert.equal((await state()).demo.opening.facts.roadOpen, true);
  assert.deepEqual(await page.evaluate(() => { const scene = window.__OPENING_GAME__.scene.getScene('OpeningScene'); return [scene.map.people.find((entry) => entry.id === 'tariq').x, scene.map.interactions.find((entry) => entry.id === 'camel').x]; }), [10, 14]);
  await page.screenshot({ path: `${output}/road-open-phone.png` });
  const beginnerChecks = Object.keys((await state()).demo.completedChecks).filter((id) => id.startsWith('opening:letter:'));
  assert.equal(beginnerChecks.length, 6);
  console.log('Beginner walked the errand, six letters, delivery and physical road consequence');
  const facts = (await state()).demo.opening.facts;
  for (const map of ['bedroom', 'downstairs', 'village', 'bakery']) { await travel(map); assert.deepEqual((await state()).demo.opening.facts, facts); }
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForFunction(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').scale.width === 1280);
  assert.equal((await sceneState()).zoom, 4);
  await page.screenshot({ path: `${output}/bakery-laptop.png` });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForFunction(() => window.__OPENING_GAME__.scene.getScene('OpeningScene').scale.width === 390);
  await page.evaluate(() => window.__GOGO_STORE__.dispatch({ type: 'demo/completeDemoCheck', payload: 'reading:opening-preservation-sentinel' }));
  const profiles = [];
  for (const profile of ['letters', 'reader']) {
    await reset(profile);
    assert.ok((await state()).demo.completedChecks['reading:opening-preservation-sentinel']);
    await travel('bakery'); await approach('loaves'); await moment();
    const body = await page.getByRole('dialog', { name: 'Opening moment' }).innerText();
    assert.equal(body.includes('I would like bread, please'), profile === 'letters');
    await page.getByRole('button', { name: 'Reveal answer', exact: true }).click();
    await page.getByRole('button', { name: 'Continue after reveal' }).click();
    await page.getByRole('button', { name: 'Take the bread home', exact: true }).click();
    await travel('downstairs'); await approach('umm', true); await moment();
    await page.getByRole('button', { name: 'Give Mum the bread', exact: true }).click();
    await travel('village'); await approach('tariq', true); await moment(); await skip();
    assert.equal((await state()).demo.opening.facts.roadOpen, true); profiles.push(profile);
  }
  await flush(); const beforeFailure = (await state()).demo.opening;
  await page.route('**/assets/opening/ground-bedroom.png', (route) => route.abort());
  await page.reload();
  await page.getByText('Opening art could not load: opening:ground:bedroom. Your saved progress is unchanged.', { exact: true }).waitFor();
  assert.deepEqual((await state()).demo.opening, beforeFailure);
  await page.getByRole('button', { name: 'Return to the campaign', exact: true }).click();
  await page.waitForFunction(() => window.__PHASER_GAME__?.scene.isActive('WorldScene'));
  await page.unroute('**/assets/opening/ground-bedroom.png');
  const final = await state();
  assert.equal(final.player.xp, 0); assert.deepEqual(final.vocabulary.fsrsCards, {});
  assert.deepEqual(await normalSave(), before); assert.deepEqual(errors, []);
  const result = { browser: 'Firefox', viewports: [[390, 844], [1280, 800]], beginnerLetters: beginnerChecks, profiles: ['beginner', ...profiles], realTapJourney: true, carriedWorldBread: true, deliveredTableBread: true, roadMovedPeopleAndCamel: true, reloadWhileCarrying: true, arbitraryTravelPreservesFacts: true, resetPreservesOtherDemoChecks: true, failedArtPreservesPlace: true, returnedAfterFailedArt: true, normalSaveUnchanged: true, noLearningEvidence: true, errors, screenshots: output };
  await fs.writeFile(`${output}/result.json`, JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify(result));
} catch (error) {
  await page.screenshot({ path: `${output}/failure.png` }).catch(() => {});
  console.error('Firefox opening journey failed:', error.message, 'Scene:', await sceneState(), 'Page errors:', errors); throw error;
} finally { await browser.close(); }
