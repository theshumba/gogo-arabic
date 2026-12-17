// Follow a memory in a disposable save. Set only the starting choice and earned route.
import { createServer } from 'vite';
import { firefox } from '../silent-firefox.mjs';
import { passTrials } from '../trial-fixture.mjs';
import { OASIS_AND_LIBRARY, WORLDS } from '../worlds.mjs';
import { defaultCharacter, key } from '../../../src/revamp/character/profile.js';
import { remember, recollections, chapter } from '../../../src/revamp/character/yesterday.js';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
const dir = '/tmp/gogo-world/balcony/echoes';
mkdirSync(dir, { recursive: true });
const port = 3188,
  root = 'http://127.0.0.1:' + port;
const ids = process.argv.slice(2).map(Number);
const selected = recollections
  .map(({ place, name }, i) => [i, place, name])
  .filter(([i]) => !ids.length || ids.includes(i));
assert(selected.length);
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-world/terrace-vite',
  server: { host: '127.0.0.1', port, strictPort: true, hmr: false, watch: null },
  logLevel: 'error',
});
await server.listen();
const browser = await firefox.launch();
try {
  const p = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 828 } });
  p.setDefaultTimeout(30000);
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(root + '/play?quiet&skip-title', { timeout: 60000 });
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
  assert.deepEqual(
    await passTrials(p, [...OASIS_AND_LIBRARY, ...Object.values(WORLDS).flatMap((w) => w.trials)]),
    []
  );
  await p.waitForFunction(() => !window.__gogoRevamp.scene().frozen);
  for (const [id, room, target] of selected) {
    for (const choices of [0, 1]) {
      const design = remember({ ...defaultCharacter(), enabled: true, origin: id }, choices);
      const data = JSON.stringify(design);
      await p.evaluate(
        ([key, text, placeId]) => {
          localStorage.setItem(key, text);
          window.__gogoRevamp.scene().scene.restart({ placeId });
        },
        [key, data, room]
      );
      await p.waitForFunction((name) => {
        const s = window.__gogoRevamp.scene();
        return s?.place?.id === name && s.walker && !s.leaving && !s.frozen;
      }, room);
      await p.waitForTimeout(280);
      await p.evaluate((name) => {
        const s = window.__gogoRevamp.scene();
        const { x, y } = s.walker.position;
        const distance = ([a, b]) => Math.abs(a - x) + Math.abs(b - y);
        const squares = s.looks.find((o) => o.name === name).squares;
        for (const cell of [...squares].sort((a, b) => distance(a) - distance(b))) {
          s.tap(...cell);
          if (s.pendingFace || s.pendingStand || s.frozen) return;
        }
        throw Error('No approach to ' + name);
      }, target);
      const expected = chapter(design).trace;
      const box = p.locator('.tb');
      const status = () =>
        p.evaluate(() => {
          const s = window.__gogoRevamp?.scene();
          return {
            place: s?.place?.id,
            pos: s?.walker?.position,
            path: s?.walker?.path?.length,
            target: s?.pendingFace?.look?.name,
            frozen: s?.frozen,
            leaving: s?.leaving,
            state: document.visibilityState,
            screen: document.body.innerText.slice(-180),
          };
        });
      try {
        await box.waitFor({ timeout: 10000 });
      } catch (e) {
        console.log(errors, await status());
        await p.screenshot({ path: dir + '/' + id + '-approach.png' });
        throw e;
      }
      for (let i = 0; i < 10 && !(await box.textContent()).includes(expected); i++) {
        await p.keyboard.press('Space');
        await p.waitForTimeout(180);
      }
      assert(
        (await box.textContent()).includes(expected),
        id + ' ' + choices + ' ' + (await box.textContent())
      );
      await p.screenshot({ path: dir + '/' + id + '-' + choices + '.png' });
      await p.keyboard.press('Space');
      await box.waitFor({ timeout: 4000, state: 'hidden' });
      await p.waitForFunction(() => !window.__gogoRevamp.scene().frozen);
      console.log(id, room, choices);
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
