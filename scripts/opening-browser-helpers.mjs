import assert from 'node:assert/strict';

// Disposable Firefox helpers, shared with the existing native-world journey.
export function openingBrowser(page, { settleTimeout = 20000, readyTimeout = 20000 } = {}) {
const state = () => page.evaluate(() => window.__GOGO_STORE__.getState());
const flush = () => page.evaluate(() => window.__GOGO_PERSISTOR__.flush());
const sceneState = () => page.evaluate(() => {
  const scene = window.__OPENING_GAME__?.scene.getScene('OpeningScene');
  return scene?.walker ? { map: scene.map.id, position: scene.walker.position, path: scene.walker.path, motion: scene.walker.motion, loop: { frame: scene.game.loop.frame, actualFps: scene.game.loop.actualFps, delta: scene.game.loop.delta, running: scene.game.loop.running }, sceneActive: scene.sys.isActive(), documentHidden: document.hidden, frozen: scene.frozen, bread: scene.breadArt.visible, water: scene.waterArt.visible, zoom: scene.cameras.main.zoom } : null;
});
async function normalSave() {
  return page.evaluate(async () => {
    const keys=[];
    for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(key!==null&&!key.startsWith('gogo-demo:'))keys.push(key);}
    const local = Object.fromEntries(keys.sort().map((key) => [key, localStorage.getItem(key)]));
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
  }, map, { timeout: readyTimeout });
}
async function campaignReady() {
  await page.waitForFunction(() => {
    const scene=window.__PHASER_GAME__?.scene.getScene('WorldScene');
    if(!scene?.sys.isActive())return false;
    return scene.usingTiledMap ? Object.values(scene.currentTiledLayers||{}).some(layer=>layer.visible&&layer.layer.data.some(row=>row.some(tile=>tile.index>0))) : scene.mapLoader?.groundSprites.length>0;
  });
  return page.evaluate(() => {
    const game=window.__PHASER_GAME__,scene=game.scene.getScene('WorldScene');
    return {renderer:game.renderer.type,zone:scene.currentZone,usingTiledMap:scene.usingTiledMap,proceduralGroundTiles:scene.mapLoader.groundSprites.length,visibleAuthoredLayers:Object.values(scene.currentTiledLayers||{}).filter(layer=>layer.visible&&layer.layer.data.some(row=>row.some(tile=>tile.index>0))).length};
  });
}
async function settle() {
  await page.waitForFunction(() => {
    const scene = window.__OPENING_GAME__?.scene.getScene('OpeningScene');
    return scene?.walker && !scene.walker.motion && (scene.frozen || !scene.walker.path.length);
  }, undefined, { timeout: settleTimeout });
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
    const worldBottom = Math.min(684, await page.getByRole('button', { name: 'Look or talk', exact: true }).evaluate(el => el.parentElement.parentElement.getBoundingClientRect().top) - 12);
    if (point.x > 8 && point.x < 382 && point.y > 70 && point.y < worldBottom) { await tap(target.x, target.y); return; }
    const waypoint = await page.evaluate(({ id, person, worldBottom }) => {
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
          if (previous.has(nextKey) || scene.walker.blocked(next.x, next.y) || portals.has(nextKey)) continue;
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
        if (screen.x < 24 || screen.x > 366 || screen.y < 80 || screen.y > worldBottom) break;
        visible = next;
      }
      return visible;
    }, { id, person, worldBottom });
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

const close = () => page.getByRole('dialog', { name: 'Opening moment' }).getByRole('button', { name: 'Close', exact: true }).click();
return { state, flush, sceneState, normalSave, ready, approach, moment, skip, travel, close, tap, screenPoint, settle, campaignReady };
}
