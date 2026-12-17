import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { firefox } from '../../silent-firefox.mjs';
import { createServer } from 'vite';
import { bookKey } from '../../../../src/revamp/household/ledger.js';
import { posting } from '../../../../src/revamp/household/scales/shift.js';
import { mass } from '../../../../src/revamp/household/scales/archive.js';
const port = 3197,
  out = '/tmp/gogo-world/brass/play/';
await mkdir(out, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-world/scale-vite',
  server: { port, host: '127.0.0.1', strictPort: true, hmr: false, watch: null },
  logLevel: 'error',
});
await server.listen();
const browser = await firefox.launch();
const p = await browser.newPage({ hasTouch: true, viewport: { width: 1366, height: 820 } });
p.setDefaultTimeout(8000);
const issues = [];
p.on('pageerror', (e) => issues.push(e.message));
p.on('console', (m) => {
  if (m.type() === 'error') issues.push(m.text().slice(0, 150));
});
const button = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
const tap = (name) => button(name).tap();
const state = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), bookKey);
const group = p.locator('.bs');
const fit = (width, height) => p.setViewportSize({ width, height });
async function snap(name) {
  await p.screenshot({ path: out + name + '.png' });
  const over = await p.locator('.ts-book').evaluate((el) => el.scrollWidth - el.clientWidth);
  assert(over < 2, name + ' overflows by ' + over);
}
const choose = (name, value) => p.getByRole('combobox', { name }).first().selectOption(value);
async function enter() {
  await p.goto('http://127.0.0.1:' + port + '/play/?quiet&skip-title', {
    waitUntil: 'domcontentloaded',
    timeout: 90000,
  });
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
  await p.evaluate(async () => {
    const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
    window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
  });
  await p.locator('.menu-btn:visible,.ts:visible').first().waitFor();
  if (!(await p.locator('.ts').count())) {
    await p.locator('.menu-btn').first().tap();
    await p.getByRole('menuitem', { name: 'Town square', exact: true }).tap();
  }
  if (!(await group.count())) {
    await tap('Market');
    await tap('Brass scales');
  }
  await group.waitFor();
  await p.evaluate(() => document.fonts.ready);
}
async function solve() {
  await tap('Take job');
  const { day, market } = await state();
  const { job, spec } = market.scales.work;
  const order = posting(day, job, spec);
  await p.locator('[data-label="' + order.answer + '"]').tap();
  const mask = Array.from({ length: 32 }, (_, i) => i).find((m) => mass(m) === order.target);
  for (let i = 0; i < 5; i++) if (mask & (1 << i)) await p.locator('[data-slot="' + i + '"]').tap();
  await tap('Tie parcel');
  const due = Number(
    (
      await p
        .locator('.bs-task')
        .getByText(/gives you [0-9]/)
        .innerText()
    ).match(/bill is (\d+)/)[1]
  );
  let n = 10 - (due % 10);
  for (const c of [5, 2, 1])
    while (n >= c) {
      await tap('+' + c);
      n -= c;
    }
  await tap(/^Hand over/);
  await p.getByText('Parcel delivered').waitFor();
}
try {
  await enter();
  await snap('job');
  await tap('Take job');
  await tap('Show meanings');
  await p.waitForTimeout(1200);
  await snap('buyer');
  await p.locator('[data-label="asal"]').tap();
  await p.getByText(/Try another label/).waitFor();
  await choose(/One packet/, { index: 1 });
  await tap('Give 1 coin to the lane');
  await p.locator('[data-label="daqiq"]').tap();
  await group.focus();
  await p.keyboard.press('2');
  assert.equal((await state()).market.scales.work.mask, 2);
  assert.equal((await state()).farm.crops.Flour, 3);
  await enter();
  await button('Weight 3').waitFor();
  assert.equal(await button('Weight 2').getAttribute('aria-pressed'), 'true');
  await fit(390, 844);
  await group.evaluate((el) => el.scrollIntoView({ block: 'start' }));
  await snap('before');
  await tap('Weight 8');
  assert(await button('Tie parcel').isDisabled());
  await tap('Weight 8');
  await tap('Weight 3');
  await p.waitForTimeout(620);
  await snap('balanced');
  await tap('Tie parcel');
  await tap('+2');
  assert(await button(/^Hand over/).isDisabled());
  await tap('Clear');
  await tap('+5');
  await fit(320, 650);
  await group.evaluate((el) => el.scrollIntoView({ block: 'start' }));
  await snap('pay');
  await tap('Hand over · Keep 4 coins');
  const h = await state();
  assert.equal(h.coins, 36);
  assert.equal(h.farm.crops.Flour, 2);
  assert.equal(h.market.scales.funds[0], 2);
  assert.equal(h.market.scales.total, 1);
  await snap('home');
  await tap('Visit Rana Hassan');
  await p.getByText(/I still have the little label/).waitFor();
  await tap('Work in Acacia Lane');
  assert(await button('Find another job').isVisible());
  await tap('Find another job');
  await solve();
  await fit(1440, 940);
  await tap('Find another job');
  await solve();
  await p.getByText('That was the last job today.').waitFor();
  await tap('Weigh house book');
  await snap('three');
  await tap('All lanes');
  await snap('lanes');
  await tap('Trade marks');
  await snap('seals');
  await tap('Back to scales');
  await tap('Next day');
  await tap('Exchange');
  await tap('Jobs for Flour');
  await button('Take job').waitFor();
  await solve();
  await snap('repeat');
  await tap('My shop');
  await tap('Brass scales');
  await choose('Trade', '41');
  await choose('Speciality', '2');
  await tap('Take job');
  await tap('Show meanings');
  await p.waitForTimeout(1350);
  await snap('wood');
  await tap('Put the job back');
  await button('Take job').waitFor();
  assert.equal((await state()).market.scales.total, 4);
  assert.deepEqual(issues, []);
  console.log(
    'Four paid orders, one return, reload, an empty shelf and a cancelled packet, no playback or overflow.'
  );
} catch (e) {
  await p.screenshot({ path: out + 'problem.png' });
  console.log((await p.locator('body').innerText()).slice(-840), issues.slice(-3));
  throw e;
} finally {
  await browser.close();
  await server.close();
}
