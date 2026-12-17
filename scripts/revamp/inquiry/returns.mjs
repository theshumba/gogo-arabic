// Visit the real object in both endings. The hearing run covers how decisions are made.
import { firefox } from '../silent-firefox.mjs';
import { passTrials } from '../trial-fixture.mjs';
import { OASIS_AND_LIBRARY, WORLDS } from '../worlds.mjs';
import { fieldNote } from '../../../src/revamp/inquiry/table.js';
import { deskKey, longLimits } from '../../../src/revamp/inquiry/progress.js';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
const dir = process.env.GOGO_SHOTS || '/tmp/gogo-inquiry/returns';
mkdirSync(dir, { recursive: true });
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['localhost', '127.0.0.1'].includes(new URL(root).hostname));
const browser = await firefox.launch();
try {
  const p = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 828 } });
  p.setDefaultTimeout(11000);
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(root + '/play?quiet&skip-title', { timeout: 60000 });
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
  assert.deepEqual(
    await passTrials(p, [...OASIS_AND_LIBRARY, ...Object.values(WORLDS).flatMap((w) => w.trials)]),
    []
  );
  await p.waitForFunction(() => !window.__gogoRevamp.scene().frozen);
  for (const [id, room, target] of [
    ['HRG-01', 'village-corner', 'well'],
    ['HRG-02', 'palace-gate', 'the garden office'],
    ['HRG-03', 'souk-bakery', 'oven'],
    ['HRG-04', 'farm-square', 'basket'],
    ['HRG-05', 'script-court', 'the school house'],
  ]) {
    for (const choices of ['00', '11']) {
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
        s.tap(...s.looks.find((o) => o.name === name).squares[0]);
      }, target);
      const expected = fieldNote(room, target, { getItem: () => data });
      const box = p.locator('.tb');
      await box.waitFor();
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
