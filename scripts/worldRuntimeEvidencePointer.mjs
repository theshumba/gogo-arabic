import assert from 'node:assert/strict';
export function worldRuntimeEvidenceScreen(view, p) {
  const m = view.camera.matrix, x = p.x * 16 + 8 - view.camera.scrollX, y = p.y * 16 + 8 - view.camera.scrollY;
  return { x: view.bounds.x + (m.a * x + m.c * y + m.e) * view.bounds.width / view.scale.width, y: view.bounds.y + (m.b * x + m.d * y + m.f) * view.bounds.height / view.scale.height };
}
export function worldRuntimeEvidencePath(view, id) {
  const target = view.map.interactions.find(i => i.id === id); assert(target, `Missing actual target ${id} in ${view.map.id}`);
  const bounds = target.bounds || { x: target.x, y: target.y, width: 1, height: 1 }, blocked = new Set(view.blocked), portals = new Set(view.map.interactions.filter(i => i.warp && i.id !== id).map(i => `${i.x},${i.y}`));
  const key = p => `${p.x},${p.y}`, queue = [view.position], previous = new Map([[key(view.position), null]]); let end;
  for (let n = 0; n < queue.length; n++) { const p = queue[n], dx = Math.max(bounds.x - p.x, 0, p.x - (bounds.x + bounds.width - 1)), dy = Math.max(bounds.y - p.y, 0, p.y - (bounds.y + bounds.height - 1));
    if (dx + dy <= 1) { end = p; break; }
    for (const [x, y] of [[p.x, p.y + 1], [p.x - 1, p.y], [p.x + 1, p.y], [p.x, p.y - 1]]) { const next = { x, y }, k = key(next); if (x < 0 || y < 0 || x >= view.map.width || y >= view.map.height || previous.has(k) || blocked.has(k) || portals.has(k)) continue; previous.set(k, key(p)); queue.push(next); }
  }
  assert(end, 'No actual collision route'); const result = []; for (let k = key(end); k && k !== key(view.position); k = previous.get(k)) { const [x, y] = k.split(',').map(Number); result.unshift({ x, y }); } return { target, path: result };
}
export async function worldRuntimeEvidenceApproach(page, id) {
  for (let attempt = 0; attempt < 48; attempt++) {
    const view = await page.evaluate(() => window.__WORLD_RUNTIME_EVIDENCE__?.nativeView()); assert(view?.lastDraw && !view.motion, 'Require an actually drawn settled native scene');
    const { target, path } = worldRuntimeEvidencePath(view, id), targetPoint = worldRuntimeEvidenceScreen(view, target);
    const bottom = Math.min(684, await page.getByRole('button', { name: 'Look or talk', exact: true }).evaluate(el => el.parentElement.parentElement.getBoundingClientRect().top) - 12);
    const visible = p => p.x > 8 && p.x < 382 && p.y > 70 && p.y < bottom;
    let click = visible(targetPoint) ? targetPoint : null;
    if (!click) for (const p of path) { const point = worldRuntimeEvidenceScreen(view, p); if (!visible(point)) break; click = point; }
    assert(click, 'Require a visible physical pointer waypoint'); await page.mouse.click(click.x, click.y);
    await page.waitForFunction(() => { const v = window.__WORLD_RUNTIME_EVIDENCE__?.nativeView(); return v && !v.motion && (v.frozen || !v.path.length); }, null, { timeout: 30000 });
    if (visible(targetPoint)) return;
  } throw Error('Physical approach did not reach the target');
}
