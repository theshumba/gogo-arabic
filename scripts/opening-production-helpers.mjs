import assert from 'node:assert/strict';
import { OPENING_PLACEMENTS, openingBlocked, getOpeningMap } from '../src/data/opening/placements.js';

// Public controls and this disposable page's persisted position, without development hooks.
export function openingProduction(page, { interactionRetryMs = 60000 } = {}) {
  const opening = () => page.evaluate(() => JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic') || '{}').demo || '{}').opening);
  const journey = () => page.evaluate(() => JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic') || '{}').oasisJourney || '{}'));
  async function travel(map) {
    await page.getByRole('button', { name: 'Explore the opening', exact: true }).click();
    await page.getByLabel('Opening place', { exact: true }).selectOption(map);
    await page.getByRole('button', { name: 'Travel', exact: true }).click();
    await page.waitForFunction((map) => JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic') || '{}').demo || '{}').opening?.map === map, map);
    await page.getByText('Opening the village...', { exact: true }).waitFor({ state: 'hidden' });
    await page.waitForTimeout(100);
  }
  const projection = (map, position, cell) => {
    const zoom = 2, vw = 390 / zoom, vh = 844 / zoom;
    const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
    const cx = map.width * 16 < vw ? map.width * 8 : clamp(position.x * 16 + 8, vw / 2, map.width * 16 - vw / 2);
    const cy = map.height * 16 < vh ? map.height * 8 : clamp(position.y * 16 + 8, vh / 2, map.height * 16 - vh / 2);
    return { x: 195 + (cell.x * 16 + 8 - cx) * zoom, y: 422 + (cell.y * 16 + 8 - cy) * zoom };
  };
  const visible = (p, bottom) => p.x > 16 && p.x < 374 && p.y > 80 && p.y < bottom;
  async function approach(id, person=false) {
    for (let attempt = 0; attempt < 28; attempt++) {
      const saved = await opening(), map = getOpeningMap(saved.map, {}, null, undefined, await journey()), target = (person?map.people:map.interactions).find((p) => p.id === id);
      assert.ok(target, `Built production target ${id}`);
      const point = projection(map, saved.position, target);
      const worldBottom = Math.min(670, await page.getByRole('button', { name: 'Look or talk', exact: true }).evaluate(el => el.parentElement.parentElement.getBoundingClientRect().top) - 12);
      if (visible(point, worldBottom)) {
        await page.mouse.click(point.x, point.y);
        try {
          await page.getByRole('dialog', { name: 'Opening moment' }).waitFor({ timeout: interactionRetryMs }); return;
        } catch (error) {
          // A worker may reserve a square after the tap. Read the resulting position and tap again.
          if (interactionRetryMs === 60000 || error.name !== 'TimeoutError') throw error;
          continue;
        }
      }
      const key = (p) => `${p.x},${p.y}`, start = saved.position, queue = [start], previous = new Map([[key(start), null]]);
      const portals = new Set(map.interactions.filter((p) => p.warp).map(key)); let end;
      for (let i = 0; i < queue.length; i++) {
        const current = queue[i];
        if (Math.abs(current.x - target.x) + Math.abs(current.y - target.y) <= 1) { end = current; break; }
        for (const [dx, dy] of [[0,1],[-1,0],[1,0],[0,-1]]) {
          const next = { x: current.x + dx, y: current.y + dy }, nextKey = key(next);
          if (previous.has(nextKey) || openingBlocked(map, next.x, next.y) || portals.has(nextKey)) continue;
          previous.set(nextKey, key(current)); queue.push(next);
        }
      }
      assert.ok(end, `Collision-valid production route to ${id}`);
      const path = [];
      for (let cursor = key(end); cursor && cursor !== key(start); cursor = previous.get(cursor)) { const [x,y] = cursor.split(',').map(Number); path.unshift({ x,y }); }
      let waypoint;
      for (const next of path) { if (!visible(projection(map, start, next), worldBottom)) break; waypoint = next; }
      assert.ok(waypoint, `Visible production waypoint towards ${id}`);
      const screen = projection(map, start, waypoint); await page.mouse.click(screen.x, screen.y);
      await page.waitForFunction((target) => {
        const position = JSON.parse(JSON.parse(localStorage.getItem('gogo-demo:persist:gogo-arabic') || '{}').demo || '{}').opening?.position;
        return position?.x === target.x && position?.y === target.y;
      }, waypoint);
      await page.waitForTimeout(100);
    }
    throw new Error(`Production controls did not reach ${id}`);
  }
  return { travel, approach, opening, journey };
}
