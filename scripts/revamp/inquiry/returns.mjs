// Visit the real object in both endings. The hearing run covers how decisions are made.
import { firefox } from '../silent-firefox.mjs';
import { passTrials } from '../trial-fixture.mjs';
import { OASIS_AND_LIBRARY, WORLDS } from '../worlds.mjs';
import { fieldNote, fieldStops } from '../../../src/revamp/inquiry/table.js';
import { deskKey, longLimits, turns } from '../../../src/revamp/inquiry/progress.js';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
const dir = process.env.GOGO_SHOTS || '/tmp/gogo-inquiry/returns';
mkdirSync(dir, { recursive: true });
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['localhost', '127.0.0.1'].includes(new URL(root).hostname));
const chosen = process.argv.slice(2);
const selected = fieldStops.filter(([id]) => !chosen.length || chosen.includes(id));
assert(selected.length && chosen.every((wanted) => selected.some(([id]) => id === wanted)));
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
    for (const pick of ['0', '1']) {
      const choices = pick.repeat(longLimits[id] / turns(id));
      const data = JSON.stringify({
        v: 1,
        files: { [id]: { marks: '0'.repeat(longLimits[id]), choices, now: 0 } },
      });
      await p.evaluate(
        ([key, text, placeId]) => {
          localStorage.setItem(key, text);
          window.__gogoRevamp.scene().scene.restart({ placeId });
        },
        [deskKey, data, room]
      );
      await p.waitForFunction((name) => {
        const s = window.__gogoRevamp.scene();
        return s?.place?.id === name && s.walker && !s.leaving && !s.frozen;
      }, room);
      await p.waitForTimeout(480);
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
      const expected = fieldNote(room, target, { getItem: () => data });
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
        await box.waitFor();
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
      await box.waitFor({ state: 'hidden' });
      await p.waitForFunction(() => !window.__gogoRevamp.scene().frozen);
      console.log(id, room, choices);
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
