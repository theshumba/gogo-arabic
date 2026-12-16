// A shopkeeper's first day. No account or real profile.
import { firefox } from './silent-firefox.mjs';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131/play';
const out = process.env.GOGO_SHOTS || '/tmp/gogo-world';
mkdirSync(out, { recursive: true });
const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0' } });
const errors = [];
try {
  for (const phone of [true, false]) {
    const p = await browser.newPage({
      viewport: phone ? { width: 390, height: 844 } : { width: 1280, height: 800 },
      hasTouch: phone,
    });
    p.setDefaultTimeout(14000);
    p.on('pageerror', (e) => errors.push(e.message));
    const shot = async (name) => {
      await p.waitForTimeout(350);
      await p.screenshot({ path: out + '/market-' + name + (phone ? '-phone' : '-wide') + '.png' });
    };
    const press = (k) => p.keyboard.press(k);
    const click = async (l) => (phone ? l.first().tap() : l.first().click());
    const btn = (name) => click(p.getByRole('button', { name }));
    const book = () =>
      p.evaluate(() => JSON.parse(localStorage.getItem('gogo-revamp:household-v1')));
    const fits = async () =>
      assert(
        await p.evaluate(() => {
          const el = document.querySelector('.ts-book');
          return el.scrollWidth <= el.clientWidth + 1;
        })
      );
    try {
      await p.goto(root + '?skip-title');
      await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
      await p.evaluate(async () => {
        const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
        window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
        localStorage.setItem('gogo-revamp:sound-off', '1');
      });
      await press('Escape');
      await click(p.getByRole('menuitem', { name: 'Town square' }));
      await btn('My shop');
      await click(p.getByText('Paint your sign'));
      await p.getByLabel('Shop name').fill('The two palms');
      await p.getByLabel('Sign colour').selectOption('3');
      await btn('Hang sign');
      await p.getByLabel('Stock from home').selectOption('crops/Carrot');
      await btn(/Fill tray/);
      await btn(/Fill tray/);
      assert.equal((await book()).market.trays[0].count, 2);
      await btn(/Take back/);
      assert.equal((await book()).farm.crops.Carrot, 1);
      await p.getByLabel('Price for Carrot').selectOption('0');
      await fits();
      await shot('shop');
      await btn(/Serve · /);
      await p.locator('.counter-word').first().waitFor();
      await click(p.locator('.counter-word').filter({ hasNotText: 'جَزَرٌ' }));
      await p.getByText(/Try again/).waitFor();
      assert.equal((await book()).market.sold, 0);
      await shot('label');
      await click(p.locator('.counter-word').filter({ hasText: 'جَزَرٌ' }));
      const h = await book();
      assert.equal(h.market.sold, 1);
      assert.equal(h.coins, 35);
      assert.equal(h.farm.coins, h.town.coins);
      assert.equal(h.town.friends[0].points, 1);
      await btn(/^Exchange$/);
      await btn('Buy a share');
      await btn('Send Wheat');
      await click(p.locator('.counter-word').filter({ hasText: 'قَمْحٌ' }));
      const before = await book();
      assert.equal(before.market.work.mill, 1);
      assert.equal(before.farm.crops.Wheat, 2);
      await fits();
      await shot('member');
      await p.reload();
      await p.getByText('Village share exchange').waitFor();
      await btn('Next day');
      const morning = await book();
      assert.equal(before.farm.crops.Flour, 3);
      assert.equal(morning.farm.crops.Flour, before.farm.crops.Flour + 2);
      assert.equal(morning.coins, before.coins);
      assert.equal(morning.farm.day, 2);
      assert.equal(morning.town.day, 1);
      await shot('delivery');
      await btn('My shop');
      await p.getByText('The two palms').waitFor();
      await btn('Go home');
      await p.getByText('Homestead', { exact: true }).first().waitFor();
      await p.reload();
      await p.getByText('Homestead', { exact: true }).first().waitFor();
      if (process.argv.includes('farm')) {
        await p
          .getByText(morning.coins + ' coins', { exact: true })
          .first()
          .waitFor();
      }
      await press('Escape');
      await p.getByText('The two palms').waitFor();
      await btn('Back to game');
      assert.equal(
        await p.evaluate(() => localStorage.getItem('gogo-revamp:current-activity')),
        null
      );
      console.log(
        phone ? 'Phone' : 'Desktop',
        'sale, wrong label, price, co-op, delivery, saved day, nested visit and return passed.'
      );
    } catch (e) {
      console.log((await p.locator('body').innerText()).slice(0, 1600));
      await shot('failed');
      throw e;
    } finally {
      await p.close();
    }
  }
  assert.deepEqual(errors, []);
} finally {
  if (errors.length) console.log(errors);
  await browser.close();
}
