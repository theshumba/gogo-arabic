// Real buttons on 2 private saves. The opening flags only seed an earned visit.
// All decisions, wrong replies, repairs and the return are played in the UI.
import { firefox } from './silent-firefox.mjs';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131/play';
const out = process.env.GOGO_SHOTS || '/tmp/gogo-world/knots';
await mkdir(out, { recursive: true });
const browser = await firefox.launch();
const errors = [];
try {
  for (const phone of [true, false]) {
    const page = await browser.newPage({
      hasTouch: phone,
      viewport: phone ? { width: 390, height: 844 } : { width: 1366, height: 840 },
    });
    page.on('pageerror', (e) => errors.push(e.message));
    page.setDefaultTimeout(18000);
    const suffix = phone ? 'phone' : 'wide';
    const hit = async (a) => (phone ? a.first().tap() : a.first().click());
    const choose = (name) =>
      hit(page.getByRole('button', { name, exact: typeof name === 'string' }));
    const shot = async (name) => {
      await page.waitForTimeout(1250);
      const issue = await page
        .locator('.kt-sheet')
        .evaluate((e) => [
          e.scrollWidth - e.clientWidth,
          e.getBoundingClientRect().bottom - window.innerHeight,
        ]);
      assert.ok(
        issue.every((n) => n <= 0),
        name + ' ' + issue
      );
      await page.screenshot({ path: out + '/' + name + '-' + suffix + '.png' });
    };
    const saved = () =>
      page.evaluate(() => JSON.parse(localStorage.getItem('gogo-revamp:journal-v1'))?.records);
    try {
      await page.goto(root + '?skip-title');
      await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
      await page.evaluate(async () => {
        const s = await import('/src/store/slices/openingSlice.js');
        const { store } = window.__gogoRevamp;
        for (const a of ['errand', 'basketKnot', 'metMum']) store.dispatch(s.setOpeningFact(a));
      });
      await page.keyboard.press('Escape');
      await hit(page.getByRole('menuitem', { name: 'Promises' }));
      await shot('list');
      await hit(page.locator('[data-knot="HOME-1"]'));
      await choose('Read the line');
      await shot('question');
      await choose('Who will take the road tomorrow?');
      await page.getByText(/That changes the meaning/).waitFor();
      await choose('Help with Arabic');
      await shot('translation');
      await choose('Who did you meet on the road?');
      await choose('Leave it for now');
      assert.equal((await saved())['HOME-1'].left, true);
      await page.waitForTimeout(450);
      await page.goto(root);
      await choose('Skip');
      await choose(/Continue/i);
      await page.getByRole('button', { name: 'Ask again' }).waitFor();
      await shot('saved');
      await choose('Ask again');
      await choose('Bring her the names');
      await page.getByText('Bring the bread back to Mum.').waitFor();
      const first = (await saved())['HOME-1'];
      assert.deepEqual([first.slips, first.helped, first.step, first.returned], [1, 1, 1, true]);
      await choose('Put away');
      await page.evaluate(async () => {
        const s = await import('/src/store/slices/openingSlice.js');
        const { store, scene } = window.__gogoRevamp;
        for (const a of ['bread', 'loafShared', 'delivered']) store.dispatch(s.setOpeningFact(a));
        const sc = scene();
        sc.scene.restart({
          placeId: 'downstairs',
          position: { x: 2, y: 5, dir: 'up' },
          bus: sc.bus,
        });
      });
      await page.waitForFunction(() => window.__gogoRevamp.scene()?.place?.id === 'downstairs');
      await page.waitForTimeout(680);
      await page.keyboard.press('Space');
      await page.locator('.tb').waitFor();
      for (let n = 0; n < 15; n++) {
        await page.waitForTimeout(250);
        if (await page.locator('.tb-trip').count()) break;
        const ok = await page.locator('.tb').count();
        if (!ok) break;
        await page.keyboard.press('Space');
      }
      const jump = page.locator('.tb-trip');
      assert.ok(await jump.count(), 'Mum should offer the next reply from her own conversation');
      await page.screenshot({ path: out + '/kitchen-' + suffix + '.png' });
      if (phone) await hit(jump);
      else await page.keyboard.press('e');
      await choose('Read the reply');
      await shot('answer');
      await choose('I met Fatima at the oven.');
      await page.getByText(/Mum tries to put everyone/).waitFor();
      await shot('ending');
      assert.equal((await saved())['HOME-1'].step, 2);
      await hit(page.getByText('Read the whole exchange'));
      await page.getByText('Mum tucks the cloth', { exact: false }).waitFor();
      await page.keyboard.press('Escape');
      await page.getByRole('heading', { name: 'Promises' }).waitFor();
      await choose('Back');
      await page.waitForFunction(() => !window.__gogoRevamp.scene().frozen);
      assert.deepEqual(errors, []);
      console.log(
        suffix,
        'mistake, help, refusal, Continue, return, basket and Mum’s next reply passed.'
      );
    } catch (e) {
      console.error(errors, (await page.locator('body').innerText()).slice(-630));
      await page.screenshot({ path: out + '/issue-' + suffix + '.png' });
      throw e;
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
