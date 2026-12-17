// First errand only. Progress in the field guide goes through the controls.
import { createServer } from 'vite';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { firefox } from '../silent-firefox.mjs';
import { nextVisit, loft } from '../../../src/revamp/nature/shelter/beds.js';
import { features, recordOf } from '../../../src/revamp/nature/shelter/habits.js';
import { breeds } from '../../../src/revamp/nature/herd.js';
import { tales } from '../../../src/revamp/nature/shelter/morning.js';
import { storageKey, fresh } from '../../../src/revamp/nature/field.js';
const port = 3192,
  dir = process.env.GOGO_SHELTER_PROOF || '/tmp/gogo-shelter/play';
mkdirSync(dir, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-shelter/vite',
  server: { host: '127.0.0.1', port, strictPort: true, hmr: false, watch: null },
  logLevel: 'error',
});
let browser;
try {
  await server.listen();
  browser = await firefox.launch();
  const p = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 844 } });
  const errors = [];
  p.setDefaultTimeout(12000);
  p.on('console', (m) => {
    if (m.type() === 'error') console.warn(m.text().slice(0, 800));
  });
  p.on('response', (r) => {
    if (r.status() >= 400) console.warn(r.status(), r.url());
  });
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('request', (req) => {
    if (req.url().includes('/voices/')) errors.push('Unexpected voice');
  });
  const btn = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => btn(name).tap();
  const read = async () =>
    (await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), storageKey)) ?? fresh();
  const fit = async () =>
    assert(await p.locator('.fg-book').evaluate((el) => el.scrollWidth - el.clientWidth < 2));
  const image = async (key) => {
    await p.waitForTimeout(1150);
    await fit();
    const wide = await p
      .locator('.sl-house,.sl-body,.sl-scene,.sl-notes,.sl-section,.sl-line,.sl-grid,.sl-text')
      .evaluateAll((nodes) =>
        nodes.map((n) => [n.className, n.scrollWidth - n.clientWidth]).filter(([, n]) => n > 1)
      );
    assert.deepEqual(wide, [], 'Clipped in ' + key + ' ' + JSON.stringify(wide));
    await p.screenshot({ path: dir + '/' + key + '.png' });
  };
  const enter = async () => {
    await p.goto('http://127.0.0.1:' + port + '/play?quiet&skip-title', { timeout: 60000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(async () => {
      const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
      window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
    });
    await p.locator('.menu-btn:visible, .fg-book:visible').first().waitFor();
    if (!(await p.locator('.fg-book').count())) {
      await p.locator('.menu-btn').first().tap();
      await p.getByRole('menuitem', { name: 'Field guide', exact: true }).tap();
    }
    await btn('Shore').waitFor();
    await p.evaluate(() => document.fonts.ready);
  };
  try {
    await enter();
    const pen = async () => (await read()).pastures[0];
    const finish = async (id) => {
      const menu = p.getByLabel('Looking after');
      if (+(await menu.inputValue()) !== id) await menu.selectOption(String(id));
      for (let k = 0; k <= 7; k++) {
        const v = nextVisit(await pen(), 0, id);
        if (v.history.atHome) return;
        if (v.step === 'care') await tap(breeds[0].care[v.task]);
        else if (v.step === 'move') {
          const field = (id % 2 === 0 ? '[data-bed=' : '[data-slot=') + '"' + v.details.seat + '"]';
          await p.locator('.sl-house ' + field).tap();
        } else if (v.step === 'fit') await tap(features[v.details.feature]);
        else if (v.step === 'tuck') await tap('Tuck in ' + breeds[0].names[id]);
        else assert.fail(v.step);
      }
      assert.fail('The animal would not settle.');
    };
    await tap('Paddock');
    await tap('Night round');
    await image('phone');
    await tap('Show meaning');
    await tap('Fill bathing pool');
    await p.getByText(/Food and water come first/).waitFor();
    await tap('One clue');
    await p.setViewportSize({ width: 1240, height: 930 });
    await image('first');
    await btn('Bring feed').focus();
    await p.keyboard.press('Enter');
    await tap('Fill bathing pool');
    await tap('Line nests');
    await tap('One clue');
    await image('move');
    await p.locator('.sl-house [data-slot="1"]').tap();
    await p.getByText(/different place/).waitFor();
    let state = await pen();
    assert.equal(loft(state, 0).order[1], 0);
    await enter();
    await btn('Back to paddock').waitFor();
    assert.deepEqual(await pen(), state);
    await p.locator('.sl-house [data-bed="4"]').tap();
    await tap('Covered light');
    await p.getByText(/family favourite/).waitFor();
    await finish(0);
    await image('first-night');
    await tap('Morning book');
    const page = tales[0][0];
    await tap('Show meaning');
    await p
      .locator('.sl-choices button')
      .nth((page.answer + 1) % 3)
      .tap();
    await p.getByText(/Look again at/).waitFor();
    await image('mistake');
    await p.locator('.sl-choices button').nth(page.answer).tap();
    await p.getByText(page.after).waitFor();
    await image('morning');
    await tap(/^Summer/);
    await p.getByText(/Look after someone/).waitFor();
    await tap('Back to night round');
    for (let id of [3, 1, 2]) await finish(id);
    state = await pen();
    assert(state.herd.every((a) => recordOf(state, a).atHome));
    await p.getByText('Decorate the room').tap();
    await p.getByLabel('Hangings').selectOption('1');
    await p.getByLabel('Light', { exact: true }).selectOption('2');
    await p.getByLabel(/^Mat under/).selectOption('3');
    await p.locator('.sl-scene').scrollIntoViewIfNeeded();
    await image('all');
    await tap('Go outside · Mend the fence');
    await tap('Mend the fence');
    await tap('Pair adults');
    await tap('Next care day');
    for (const label of breeds[0].care) await tap(label);
    await tap('Mend the fence');
    await tap('Next care day');
    assert.equal((await pen()).herd.length, 5);
    await tap('Night round');
    await finish(4);
    state = await pen();
    assert.equal(loft(state, 0).pages, 1);
    await p.setViewportSize({ width: 320, height: 700 });
    await image('narrow');
    await p
      .locator('summary')
      .filter({ hasText: /family ·/ })
      .tap();
    await p.getByText('From the family').scrollIntoViewIfNeeded();
    await image('lineage');
    await p.setViewportSize({ width: 890, height: 404 });
    await image('landscape');
    await p.setViewportSize({ width: 1150, height: 840 });
    await p.locator('.sl-scene').scrollIntoViewIfNeeded();
    await image('arrival');
    await tap('Back to paddock');
    await p.getByLabel('Pasture', { exact: true }).selectOption('1');
    await tap('Night round');
    await image('stable');
    await tap('Back to paddock');
    await p.getByLabel('Pasture', { exact: true }).selectOption('0');
    await tap('Night round');
    await tap('Morning book');
    await p.getByText(page.after).waitFor();
    assert.deepEqual(errors, []);
    console.log(
      'First family, a wrong order, misplaced beds, morning page, decoration, re-entry and a duckling.'
    );
  } catch (e) {
    console.error(errors, (await p.locator('body').innerText()).slice(-1100));
    await p.screenshot({ path: dir + '/problem.png' });
    throw e;
  }
} finally {
  await browser?.close();
  await server.close();
}
