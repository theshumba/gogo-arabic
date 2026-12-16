// One muted disposable Firefox page. Vite only. The test starts without
// expedition storage, then closes and reopens the panel after each journey.
import { firefox } from '../silent-firefox.mjs';
import { strict as assert } from 'node:assert';
import fs from 'node:fs';
import { saveKey } from '../../../src/revamp/expedition/routes.js';
import { orderFor } from '../../../src/revamp/expedition/ports/orders.js';
import { WORDS } from '../../../src/data/opening/learning.js';
const host = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['localhost', '127.0.0.1', '[::1]'].includes(new URL(host).hostname));
const out = '/tmp/gogo-ports/';
fs.mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
let page;
const errors = [];
try {
  page = await browser.newPage({ viewport: { width: 1280, height: 860 }, hasTouch: true });
  page.setDefaultTimeout(8500);
  await page.route('**/*', (route) =>
    new URL(route.request().url()).origin === new URL(host).origin
      ? route.continue()
      : route.abort()
  );
  page.on('pageerror', (e) => errors.push(e.message));
  const state = () => page.evaluate((key) => JSON.parse(localStorage.getItem(key)), saveKey);
  const root = page.locator('.ex-atlas');
  const button = (name) => root.getByRole('button', { name }).first();
  const click = (name) => button(name).tap();
  const ready = () => button(/^Interact/).waitFor();
  const shot = (name) => page.screenshot({ path: out + 'play-' + name + '.png' });
  const visible = (text) => root.getByText(text).first().waitFor();
  const enter = async () => {
    await page.keyboard.press('Escape');
    await page.getByRole('menuitem', { name: 'Expeditions', exact: true }).click();
    await root.waitFor();
  };
  const close = async () => {
    await click(/^Back to story/);
    await root.waitFor({ state: 'hidden' });
  };
  const width = async () => {
    const [box, contents] = await page
      .locator('.ex-scroll')
      .evaluate((el) => [el.clientWidth, el.scrollWidth]);
    assert(contents <= box + 1, 'Viewport ' + box + ' content ' + contents);
  };
  await page.goto(host + '/play?skip-title');
  await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
  await page.evaluate(async () => {
    const s = await import('/src/store/slices/openingSlice.js');
    window.__gogoRevamp.store.dispatch(s.setOpeningFact('errand'));
  });
  assert.equal(await state(), null);
  await enter();
  await click(/^Port$/);
  await visible('Press Yard');
  await ready();
  const portCanvas = root.locator('.ep-port canvas');
  await page.waitForFunction(
    () =>
      document.querySelector('.ep-port canvas')?.getContext('2d').getImageData(0, 0, 1, 1).data[3]
  );
  await shot('port');
  await width();
  await page.keyboard.press('ArrowRight');
  await page.waitForFunction(
    (key) => JSON.parse(localStorage.getItem(key))?.ports?.[0]?.spot.x === 12,
    saveKey
  );
  const touch = async (x, y) => {
    const b = await portCanvas.boundingBox();
    await page.touchscreen.tap(b.x + (x * b.width) / 352, b.y + (y * b.height) / 208);
  };
  // After a right step to 12,9 the camera is at native 24,48.
  await touch(14 * 16 + 8 - 24, 7 * 16 - 48);
  await visible('Build a lit passing bay');
  await page.keyboard.press('KeyE');
  await click(/Build a lit passing bay/);
  assert.equal((await state()).ports[0].choice, 1);
  await click(/^Find Hiba/);
  await visible('Collect my letter');
  await click(/^Collect my letter/);
  await ready();
  if (await button(/^Walk to Outpost/).count()) await click(/^Walk to Outpost/);
  const answer = orderFor(0).options[0];
  await root.locator('button.ep-line bdi').first().waitFor();
  await shot('first-letter');
  await root.locator('button.ep-line').filter({ hasText: answer.ar }).tap();
  await click(/^Return to Press Yard/);
  await ready();
  await click(/^Hand over the reply/);
  assert.equal((await state()).ports[0].done, 1);
  await close();
  await enter();
  await click(/^Port$/);
  assert.equal((await state()).ports[0].done, 1);
  await click(/^Rest a day/);
  await click(/^Open the finished project/);
  await click(/^Open the project/);
  assert.equal((await state()).ports[0].project, 1);
  await shot('finished');
  await close();
  await page.evaluate(() => {
    localStorage.setItem('gogo-revamp:settings', JSON.stringify({ reducedMotion: true }));
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await enter();
  await click(/^Port$/);
  await width();
  await shot('phone');
  await root.locator('select[aria-label="Walk around port"]').selectOption('4');
  await click(/^Sketch the details/);
  await root.locator('select[aria-label="Walk around port"]').selectOption('5');
  await click(/^Sketch the details/);
  await root.getByText('Something glints on the path').tap();
  await click(/^Follow your sketches/);
  await click(/^Keep the find/);
  assert((await state()).ports[0].found);
  await width();
  await root.getByText(/Address book ·/).tap();
  const plot = async (id) => {
    await root.locator('.ep-strip button').nth(id).tap();
    await click(/^Go to /);
    await ready();
    const walkTo = button(/^Walk to /);
    if (await walkTo.count()) await walkTo.tap();
    await ready();
  };
  await plot(1);
  await root.locator('button.ep-line bdi').first().waitFor();
  await root.locator('.ef-card').scrollIntoViewIfNeeded();
  await shot('conversation');
  await width();
  await root
    .locator('button.ep-line')
    .filter({ hasText: orderFor(1).options[0].ar })
    .tap();
  await click(/^Return to Press Yard/);
  if (await button(/^Deliver to /).count()) await click(/^Deliver to /);
  await click(/^Hand over the reply/);
  await root.getByText(/Address book ·/).tap();
  await plot(2);
  await visible(/Choose the three actions/);
  await width();
  await root.locator('.ef-card').scrollIntoViewIfNeeded();
  await shot('sequence');
  for (const id of orderFor(2).options[0].ids.filter((_, i) => i % 2 === 1)) {
    await root.locator('button.ef-label').filter({ hasText: WORDS[id].ar }).tap();
  }
  await click(/^Return to Press Yard/);
  if (await button(/^Deliver to /).count()) await click(/^Deliver to /);
  await click(/^Hand over the reply/);
  assert.equal((await state()).ports[0].done, 7);
  await close();
  await enter();
  await click(/^Port$/);
  await width();
  await page.setViewportSize({ width: 320, height: 680 });
  await width();
  await close();
  assert.deepEqual(errors, []);
  console.log(
    'Port, keyboard, touch, project, address book, secret, three field letters, reduced motion, narrow screens and save return passed.'
  );
} catch (error) {
  if (page) {
    await page.screenshot({ path: out + 'play-issue.png' }).catch(() => {});
    console.error(
      (
        await page
          .locator('.ex-atlas')
          .innerText({ timeout: 500 })
          .catch(() => '')
      ).slice(0, 850),
      errors.slice(0, 4)
    );
  }
  throw error;
} finally {
  await browser.close();
}
