import { firefox } from '../../silent-firefox.mjs';
import { createServer } from 'vite';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { initial, saveKey, siteFor } from '../../../../src/revamp/expedition/routes.js';
import {
  linePlan,
  posting,
  parseMove,
} from '../../../../src/revamp/expedition/baskets/dispatch.js';
import { returns } from '../../../../src/revamp/expedition/baskets/returns.js';
import {
  defaultCharacter,
  fitGear,
  key as profileKey,
} from '../../../../src/revamp/character/profile.js';
const port = 3192;
const root = '/tmp/gogo-world/ropeway/play/';
await mkdir(root, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-world/basket-vite',
  server: { port, host: '127.0.0.1', strictPort: true, hmr: false, watch: null },
  logLevel: 'error',
});
await server.listen();
const browser = await firefox.launch();
const p = await browser.newPage({ hasTouch: true, viewport: { width: 1366, height: 800 } });
const issues = [];
p.on('pageerror', (e) => issues.push(e.message));
p.on('console', (m) => {
  if (m.type() === 'error') issues.push(m.text().slice(0, 130));
});
p.setDefaultTimeout(9000);
const line = p.locator('.wl');
const control = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
const tap = (name) => control(name).tap();
const step = (level) => p.locator('[data-height="' + level + '"]').tap();
const state = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), saveKey);
const resize = (width, height) => p.setViewportSize({ width, height });
const shot = async (name) => {
  await p.screenshot({ path: root + name + '.png' });
  const overflow = await p.locator('.ex-scroll').evaluate((e) => e.scrollWidth - e.clientWidth);
  assert(overflow < 2, name + ' overflows by ' + overflow);
};
const top = () =>
  p.locator('.ex-scroll').evaluate((e) => {
    e.scrollTop = 0;
  });
async function enter() {
  await p.goto('http://127.0.0.1:' + port + '/play/?skip-title&quiet', {
    waitUntil: 'domcontentloaded',
    timeout: 90000,
  });
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
  await p.evaluate(async () => {
    const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
    window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
  });
  await p.locator('.menu-btn:visible,.ex-atlas:visible').first().waitFor();
  if (!(await p.locator('.ex-atlas').count())) {
    await p.locator('.menu-btn').first().tap();
    await p.getByRole('menuitem', { name: 'Expeditions', exact: true }).tap();
  }
  await tap('Basket line');
  await line.waitFor();
  await p.evaluate(() => document.fonts.ready);
}
async function drive(order, skip = 0) {
  for (const code of linePlan(order).route.slice(skip)) {
    const { level, motor } = parseMove(code);
    const btn = control(motor ? 'Motor' : 'Hand crank');
    if ((await btn.getAttribute('aria-pressed')) !== 'true') await btn.tap();
    await step(level);
  }
  await p.locator('.wl-receipt').waitFor();
}
try {
  await enter();
  await p.waitForTimeout(1050);
  await shot('welcome');
  await tap('Show meanings');
  await shot('lift');
  await resize(390, 844);
  await line.evaluate((el) => el.scrollIntoView({ block: 'start' }));
  await shot('little');
  const low = await p.locator('[data-height="2"]').boundingBox();
  assert(low.y + low.height <= 844);
  await resize(320, 650);
  await line.evaluate((el) => el.scrollIntoView({ block: 'start' }));
  await shot('pocket');
  for (const h of [1, 0, 1, 1, 1, 1]) await step(h);
  await control('Start over').waitFor();
  assert.equal((await state()).turn, 0);
  await tap('Undo pull');
  await step(1);
  await tap('Start over');
  await resize(1600, 940);
  await top();
  await line.focus();
  for (const code of ['ArrowDown', 'ArrowRight', 'e', 'ArrowUp', 'e']) await p.keyboard.press(code);
  let s = await state();
  assert.deepEqual(s.wires.pending[s.site].moves, [5, 4]);
  await p.waitForTimeout(400);
  await shot('two');
  await enter();
  assert.deepEqual((await state()).wires.pending[s.site].moves, [5, 4]);
  await p.getByText(/^3 \/ 6/).waitFor();
  const initialOrder = posting(siteFor(initial().site), 0);
  await drive(initialOrder, 2);
  await shot('home');
  await tap('Write to the next driver');
  await tap('Cover the line');
  const input = p.getByRole('textbox', { name: 'Message for the driver' });
  await input.fill('مَاءٌ');
  await tap('Send line');
  await p.getByText(/Look again at word 1/).waitFor();
  assert.equal((await state()).wires.notes, undefined);
  await tap('Clear');
  const slips = p.locator('.wl-tiles');
  await slips.locator('button').first().tap();
  await tap('Undo word');
  assert.equal(await input.inputValue(), '');
  const model = returns[0][0][0];
  for (const word of model.split(' ')) await slips.getByText(word, { exact: true }).first().tap();
  assert.equal(await input.inputValue(), model);
  await resize(390, 844);
  await input.scrollIntoViewIfNeeded();
  await shot('reply');
  await tap('Send line');
  await p.getByText('Message filed').waitFor();
  assert.equal((await state()).wires.notes[0], 1);
  for (let i = 1; i < (process.env.GOGO_ALL_DRIVERS ? 36 : 3); i++) {
    await tap(/^Take the caravan/);
    s = await state();
    const order = posting(siteFor(s.site), s.turn);
    const text = returns[order.c][order.recipient][0];
    await drive(order);
    await tap('Write to the next driver');
    await input.fill(text);
    await input.press('Enter');
    await p.getByText('Message filed').waitFor();
    const filed = await state();
    assert(filed.wires.notes[order.c] & (1 << order.recipient));
    assert(!JSON.stringify(filed).includes(text));
    if (i % 3 === 2) {
      assert.equal(filed.wires.notes[order.c], 7);
      if (i === 2) await shot('stocked');
      console.log('Caravan stores', order.c + 1);
    }
  }
  if (process.env.GOGO_ALL_DRIVERS) await p.getByText('All 36 messages are home.').waitFor();
  await p.evaluate(
    ([k, v, route, fresh]) => {
      localStorage.setItem(k, JSON.stringify(v));
      localStorage.setItem(route, JSON.stringify(fresh));
    },
    [profileKey, fitGear({ ...defaultCharacter(), enabled: true }, 0, 1), saveKey, initial()]
  );
  await resize(1152, 768);
  await enter();
  await p.getByLabel('Use an aid').selectOption('0');
  await step(1);
  assert.equal(parseMove((await state()).wires.pending['0.0'].moves[0]).aid, 0);
  assert.equal(await p.locator('.wl-gear').count(), 0);
  await tap('Undo pull');
  await p.locator('.wl-gear').waitFor();
  await shot('tool');
  await tap('To chart');
  await control('Explore on foot').waitFor();
  assert.deepEqual(issues, []);
  console.log(
    'The message went through on paper, by typing and by touch. Mid-basket return, tools and narrow views passed.'
  );
} catch (e) {
  await p.screenshot({ path: root + 'problem.png' });
  console.log((await p.locator('body').innerText()).slice(-720), issues.slice(0, 3));
  throw e;
} finally {
  await browser.close();
  await server.close();
}
