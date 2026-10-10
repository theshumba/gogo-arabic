import assert from 'node:assert/strict';
import { openingCameraFocus } from '../src/data/opening/camera.js';
import { OPENING_PLACEMENTS, getOpeningMap, openingBlocked } from '../src/data/opening/placements.js';
import { CORDOBA_WORDS } from '../src/data/oasis/cordobaCurriculum.js';
// Public controls plus read-only persisted records. No store/scene hooks or position injection.
export function cordobaPublicControls(page, { mode = 'normal' } = {}) {
  const key = (mode === 'demo' ? 'gogo-demo:' : '') + 'persist:gogo-arabic';
  const state = () => page.evaluate(key => Object.fromEntries(Object.entries(JSON.parse(localStorage.getItem(key) || '{}')).filter(([k]) => k !== '_persist').map(([k, value]) => [k, JSON.parse(value)])), key);
  const opening = async () => { const s = await state(); return mode === 'demo' ? { ...s.demo.opening, profile: s.demo.profile } : s.opening; };
  const dialog = () => page.getByRole('dialog', { name: 'Opening moment' }), click = name => dialog().getByRole('button', { name, exact: true }).click();
  async function ready(map) {
    await page.getByText('Opening the village...', { exact: true }).waitFor({ state: 'hidden' });
    await page.waitForFunction(({ key, mode, map }) => { const r = JSON.parse(localStorage.getItem(key) || '{}'), o = JSON.parse(r[mode === 'demo' ? 'demo' : 'opening'] || '{}'); return (mode === 'demo' ? o.opening : o)?.map === map; }, { key, mode, map });
    await page.locator('canvas').waitFor(); await settle();
  }
  async function settle() {
    let previous, stable = 0;
    for (let n = 0; n < 300; n++) {
      const o = await opening(), next = o?.map + ':' + o?.position?.x + ',' + o?.position?.y;
      stable = next === previous ? stable + 1 : 0; if (stable >= 4) return; previous = next; await page.waitForTimeout(100);
    }
    throw new Error('Public pointer movement did not settle');
  }
  async function approach(id, person = false, warp = false) {
    for (let n = 0; n < 45; n++) {
      await settle(); const o = await opening(), map = getOpeningMap(o.map, o.facts || {}, null, undefined, (await state()).oasisJourney), target = (person ? map.people : map.interactions).find(p => p.id === id);
      assert(target, 'Registered actual Córdoba target ' + id);
      const guide = await page.locator('[data-opening-guide]').boundingBox(), inset = guide ? Math.ceil(844 - guide.y + 12) : 0;
      const focus = openingCameraFocus(map, o.position, 390, 844, 2, inset), project = p => ({ x: 195 + (p.x * 16 + 8 - focus.x) * 2, y: 422 + (p.y * 16 + 8 - focus.y) * 2 });
      const bottom = Math.min(670, await page.getByRole('button', { name: 'Look or talk', exact: true }).evaluate(el => el.parentElement.parentElement.getBoundingClientRect().top) - 12), visible = p => p.x > 16 && p.x < 374 && p.y > 80 && p.y < bottom;
      if (visible(project(target))) {
        const p = project(target); await page.mouse.click(p.x, p.y);
        try { if (warp) await ready(target.warp.to); else await dialog().waitFor({ timeout: 5000 }); return; }
        catch (error) { if (error.name !== 'TimeoutError') throw error; continue; }
      }
      const encode = p => p.x + ',' + p.y, queue = [o.position], previous = new Map([[encode(o.position), null]]), portals = new Set(map.interactions.filter(p => p.warp).map(encode)); let end;
      for (let i = 0; i < queue.length; i++) {
        const p = queue[i]; if (Math.abs(p.x - target.x) + Math.abs(p.y - target.y) <= 1) { end = p; break; }
        for (const [dx, dy] of [[0, 1], [-1, 0], [1, 0], [0, -1]]) { const q = { x: p.x + dx, y: p.y + dy }, k = encode(q); if (previous.has(k) || openingBlocked(map, q.x, q.y) || portals.has(k)) continue; previous.set(k, encode(p)); queue.push(q); }
      }
      assert(end, 'Collision-valid approach to ' + id); const route = [];
      for (let cursor = encode(end); cursor && cursor !== encode(o.position); cursor = previous.get(cursor)) { const [x, y] = cursor.split(',').map(Number); route.unshift({ x, y }); }
      let step; for (const p of route) { if (!visible(project(p))) break; step = p; }
      assert(step, 'Visible route step to ' + id); const point = project(step); await page.mouse.click(point.x, point.y); await page.waitForTimeout(300);
    }
    throw new Error('Public controls could not reach ' + id);
  }
  async function walkTo(destination) {
    const start = (await opening()).map; if (start === destination) return;
    const queue = [{ map: start, path: [] }], seen = new Set([start]);
    for (let i = 0; i < queue.length; i++) {
      const current = queue[i];
      if (current.map === destination) { for (const step of current.path) await approach(step.id, false, true); return; }
      for (const target of OPENING_PLACEMENTS.maps[current.map]?.interactions || []) if (target.warp && !seen.has(target.warp.to)) { seen.add(target.warp.to); queue.push({ map: target.warp.to, path: [...current.path, { id: target.id }] }); }
    }
    throw new Error('No actual connected door route to ' + destination);
  }
  async function learnNeeded() {
    for (let n = 0; n < 5; n++) {
      const button = dialog().locator('[data-cordoba-next-word]'); if (!await button.count()) return;
      const id = await button.getAttribute('data-cordoba-next-word'); assert(CORDOBA_WORDS[id], 'Do not re-teach an earlier canonical word');
      await button.click(); await click('Learn this word'); await click('Hear the word'); await click('Choose the word');
      const o = await opening(); if (o.profile === 'beginner') await click('Hear the question');
      await click(o.profile === 'beginner' ? CORDOBA_WORDS[id].en : CORDOBA_WORDS[id].ar); await click('Continue'); await click('Continue');
      // Optional letter follow-up is part of the established lesson, never invented evidence.
      if (await dialog().getByRole('heading', { name: 'One new letter', exact: true }).count()) throw new Error('Finish the actual established letter lesson before continuing. The driver does not fabricate it.');
    }
    throw new Error('Córdoba teaching did not return to its exchange');
  }
  return { state, opening, dialog, click, ready, approach, walkTo, learnNeeded, settle, close: () => click('Back to the Córdoba work story') };
}
