import { firefox } from 'playwright';
const b = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto('http://127.0.0.1:3131/play'); await p.waitForLoadState('networkidle'); await p.waitForTimeout(4000);
await p.evaluate(() => { const sc = window.__gogoRevamp.scene(); sc.scene.restart({ placeId: 'palm-groves', position: { x: 27, y: 14, dir: 'up' }, bus: sc.bus }); });
await p.waitForTimeout(3000);
for (const [x, y] of [[31, 10], [6, 35], [42, 29]]) {
  const r = await p.evaluate(([x, y]) => { const sc = window.__gogoRevamp.scene(); sc.tap(x, y);
    const occ = (a, b) => ({ sq: [a, b], solid: sc.solid.has(`${a},${b}`), blocked: sc.blocked(a, b, 'player') });
    return { pf: sc.pendingFace, path: sc.walker.path.map((q) => [q.x, q.y]).slice(-3), sides: [occ(x + 1, y), occ(x - 1, y), occ(x, y + 1), occ(x, y - 1)] }; }, [x, y]);
  console.log(x, y, JSON.stringify(r));
  await p.waitForTimeout(9000);
  console.log(' after', await p.evaluate(() => { const sc = window.__gogoRevamp.scene(); return JSON.stringify({ pos: sc.walker.position, tb: !!document.querySelector('.revamp .tb') }); }));
  for (let i = 0; i < 8; i++) { await p.keyboard.press('Space'); await p.waitForTimeout(300); }
}
await b.close();
