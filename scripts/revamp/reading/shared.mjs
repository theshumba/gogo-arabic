// The same loaf should still open its case after the manuscript is bound.
import { passTrials } from '../trial-fixture.mjs';
import { WORLDS, OASIS_AND_LIBRARY } from '../worlds.mjs';
import { firefox } from '../silent-firefox.mjs';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { createServer } from 'vite';
const dir = '/tmp/gogo-world/two-invitations';
await mkdir(dir, { recursive: true });
const port = 3189;
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: dir + '/vite',
  server: { host: '127.0.0.1', port, strictPort: true, hmr: false, watch: null },
  logLevel: 'error',
});
await server.listen();
const browser = await firefox.launch();
try {
  const p = await browser.newPage({
    hasTouch: true,
    viewport: { width: 320, height: 630 },
    reducedMotion: 'reduce',
  });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('request', (r) => {
    if (r.url().includes('/voices/')) errors.push(r.url());
  });
  await p.clock.install();
  p.setDefaultTimeout(16000);
  try {
    await p.goto('http://127.0.0.1:' + port + '/play?quiet&skip-title');
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
    const add = (keys) =>
      p.evaluate(async (keys) => {
        const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
        for (const key of keys) window.__gogoRevamp.store.dispatch(setOpeningFact(key));
      }, keys);
    await add(['metMum', 'errand', 'basketKnot']);
    await p.evaluate(() => {
      window.__gogoRevamp.scene().scene.restart({ placeId: 'bakery' });
    });
    const box = p.locator('.tb'),
      buttons = box.locator('.tb-trip');
    for (const [index, key] of ['first', 'touch', 't', 'e'].entries()) {
      if (index === 1) {
        assert.deepEqual(
          await passTrials(p, [
            ...OASIS_AND_LIBRARY,
            ...Object.values(WORLDS).flatMap((w) => w.trials),
          ]),
          []
        );
        await add(['boundManuscript', 'heardMumRoad']);
        assert(
          await p.evaluate(() => window.__gogoRevamp.store.getState().opening.facts.boundManuscript)
        );
      }
      if (index === 2) await p.setViewportSize({ width: 1366, height: 768 });
      await p.waitForFunction(() => {
        const s = window.__gogoRevamp.scene();
        return s?.place?.id === 'bakery' && s.walker && !s.leaving && !s.frozen;
      });
      await p.waitForTimeout(450);
      await p.evaluate(() => {
        const s = window.__gogoRevamp.scene();
        s.tap(...s.looks.find((o) => o.name === 'bread').squares[0]);
      });
      await box.waitFor();
      for (let j = 0; j < 6 && !(await buttons.count()); j++) {
        await p.waitForTimeout(250);
        if (!(await buttons.count())) await p.keyboard.press('Space');
      }
      await buttons.first().waitFor();
      if ((await buttons.count()) !== (index ? 2 : 1)) {
        console.log(
          await p.evaluate(async () => {
            const o = window.__gogoRevamp.store.getState().opening;
            const { choicesAt } = await import('/src/revamp/story/offers.js');
            const { panelFor } = await import('/src/revamp/shell/panels/index.js');
            return [
              o.facts,
              choicesAt('bakery', 'bread', o, panelFor),
              document.querySelector('.tb')?.outerHTML.slice(-495),
            ];
          })
        );
      }
      assert.equal(await buttons.count(), index ? 2 : 1);
      assert.match(await buttons.first().innerText(), /Bread that was for somebody else/);
      if (index) assert.match(await buttons.last().innerText(), /Name a price for the loaf/);
      assert(
        await buttons.evaluateAll((els) =>
          els.every((el) => {
            const b = el.getBoundingClientRect();
            return (
              b.left >= 0 &&
              b.right <= innerWidth &&
              b.bottom <= innerHeight &&
              b.top >= 0 &&
              el.scrollWidth <= el.clientWidth + 1
            );
          })
        )
      );
      await p.screenshot({ path: dir + '/' + key + '.png' });
      if (key === 'touch') await buttons.last().tap();
      else await p.keyboard.press(key === 't' ? 't' : 'e');
      const panel = p.getByRole('dialog', {
        name: key === 't' || key === 'touch' ? 'Three roads' : 'The reading room',
        exact: true,
      });
      await panel.waitFor();
      if (key === 'touch' || key === 't') await panel.locator('[data-roads="ROA-TRD-1"]').waitFor();
      else
        await panel
          .getByText('Bread that was for somebody else', { exact: true })
          .first()
          .waitFor();
      await panel.getByRole('button', { name: 'Close', exact: true }).click();
      await panel.waitFor({ state: 'hidden' });
      console.log(key, 'returned');
    }
    assert.deepEqual(errors, []);
  } catch (error) {
    console.log(errors, (await p.locator('body').innerText()).slice(0, 220));
    await p.screenshot({ path: dir + '/error.png' });
    throw error;
  }
} finally {
  await browser.close();
  await server.close();
}
