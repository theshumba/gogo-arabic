// Firefox. Begin from an earned village save next to the pond. Visit, leave and resume through the controls.
import { firefox } from './silent-firefox.mjs';
import assert from 'node:assert/strict';
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131/play';
const out = process.env.GOGO_SHOTS || '/tmp/gogo-world';
const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } });
const errors = [];
try {
  for (const phone of [false, true]) {
    const p = await browser.newPage({
      viewport: phone ? { width: 390, height: 844 } : { width: 1366, height: 820 },
      hasTouch: phone,
      reducedMotion: 'reduce',
    });
    p.setDefaultTimeout(14000);
    p.on('pageerror', (e) => errors.push(e.message));
    const press = (key) => p.keyboard.press(key);
    const button = (name) => p.getByRole('button', { name }).first();
    const select = (l) => (phone ? l.tap() : l.click());
    const wait = (ms) => p.waitForTimeout(ms);
    const mark = () => p.evaluate(() => localStorage.getItem('gogo-revamp:current-activity'));
    const capture = (name) =>
      p.screenshot({ path: out + '/' + name + (phone ? '-phone' : '-wide') + '.png' });
    try {
      await p.goto(root + '?skip-title');
      await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
      const square = await p.evaluate(async () => {
        const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
        const { store } = window.__gogoRevamp;
        store.dispatch(setOpeningFact('errand'));
        const position = { x: 2, y: 14, dir: 'down' };
        localStorage.setItem(
          'gogo-revamp:place',
          JSON.stringify({ id: 'village-corner', position })
        );
        return position;
      });
      await wait(600);
      await p.reload();
      await p.waitForFunction(
        () =>
          window.__gogoRevamp?.scene()?.place?.id === 'village-corner' &&
          window.__gogoRevamp.scene().walker
      );
      await wait(550);
      assert.deepEqual(await p.evaluate(() => window.__gogoRevamp.scene().walker.position), square);
      assert(
        await p.evaluate(() =>
          [
            [5, 15],
            [6, 15],
            [5, 16],
            [6, 16],
          ].every(([x, y]) => window.__gogoRevamp.scene().blocked(x, y, 'player'))
        )
      );
      if (phone) {
        const [x, y] = await p.evaluate(() => {
          const c = window.__gogoRevamp.scene().cameras.main;
          return [
            c.width / 2 + (2 * 16 + 8 - c.midPoint.x) * c.zoom,
            c.height / 2 + (15 * 16 + 8 - c.midPoint.y) * c.zoom,
          ];
        });
        await p.touchscreen.tap(x, y);
      } else await press('Space');
      await p.getByText(/pond that feeds/).waitFor();
      if (phone) await select(p.locator('.tb'));
      else await press('Space');
      await button(/Go fishing/).waitFor();
      await wait(200);
      await capture('pond');
      if (phone) await select(button(/Go fishing/));
      else await press('e');
      await p.locator('.fg').waitFor();
      assert.equal(await mark(), 'nature~fish');
      await p.goto(root);
      await select(button(/Skip/));
      await p.getByText(/Return to Field guide/).waitFor();
      await capture('away');
      await select(button(/Continue/));
      await p.locator('.fg').waitFor();
      assert(await p.evaluate(() => window.__gogoRevamp.scene().frozen));
      if (phone) await select(button(/Back to game/));
      else await press('Escape');
      await wait(400);
      assert.equal(await mark(), null);
      assert.deepEqual(await p.evaluate(() => window.__gogoRevamp.scene().walker.position), square);
      assert(!(await p.evaluate(() => window.__gogoRevamp.scene().frozen)));
      await press('Escape');
      await p.getByRole('menu').waitFor();
      if (!phone) {
        await press('ArrowDown');
        assert(
          await p.evaluate(
            () =>
              document.activeElement.offsetLeft ===
              document.querySelector('[data-nav-first]').offsetLeft
          )
        );
        await press('ArrowRight');
        assert(
          await p.evaluate(
            () =>
              document.activeElement.offsetLeft !==
              document.querySelector('[data-nav-first]').offsetLeft
          )
        );
      }
      await capture('pause');
      console.log(
        phone ? 'Touch' : 'Keyboard',
        'pond, fishing, title, resume, return and pause passed'
      );
    } catch (e) {
      console.error(
        await p.locator('body').innerText(),
        await p.evaluate(() => window.__gogoRevamp?.scene()?.walker?.position)
      );
      await capture('failed-trip');
      throw e;
    }
    await p.close();
  }
  assert.deepEqual(errors, []);
} finally {
  if (errors.length) console.error(errors);
  await browser.close();
}
