// Fresh profile and a pre-opened story gate. All household actions go
// through the visible controls. The preview has no user account.
import { WORDS } from '../../../src/data/opening/learning.js';

import { localVendors, routeWord } from '../../../src/revamp/life/stallCalendar.js';
import { firefox } from '../silent-firefox.mjs';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3153';
const root = process.env.GOGO_SHOP_PROOF || '/tmp/houseproof/shop-front/play';
mkdirSync(root, { recursive: true });
const b = await firefox.launch();
let p;
try {
  p = await b.newPage({ viewport: { width: 1366, height: 906 }, hasTouch: true });
  const errors = [];
  p.on('pageerror', (e) => {
    errors.push(e.message);
    console.log(e.stack?.slice(0, 250));
  });
  p.on('console', (msg) => {
    if (msg.type() === 'error' && /(same key|uncaught|too many updates)/i.test(msg.text()))
      errors.push(msg.text().slice(0, 180));
  });
  p.setDefaultTimeout(12000);
  const enter = async () => {
    await p.goto(base + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 120000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(async () => {
      const { store } = window.__gogoRevamp;
      const { restoreJourney } = await import('/src/store/slices/openingSlice.js');
      const state = store.getState().opening;
      store.dispatch(
        restoreJourney({ ...state, facts: { ...state.facts, metMum: true, errand: true } })
      );
    });
    await p.waitForTimeout(820);
    if (!(await p.locator('.hs-page').isVisible())) {
      await p.getByRole('button', { name: 'Menu', exact: true }).tap();
      await p.getByRole('menuitem', { name: 'Homestead' }).tap();
    }
    await p.locator('.hs-page').waitFor({ timeout: 45000 });
    await p.evaluate(() => document.fonts.ready);
  };
  const button = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => button(name).tap();
  const book = () => p.evaluate(() => JSON.parse(localStorage.getItem('gogo-revamp:household-v1')));
  const shot = async (name) => {
    await p.waitForTimeout(200);
    console.log(name);
    await p.screenshot({ path: path.join(root, name + '.png') });
    const wide = await p
      .locator(
        '.ts-book,.counter-home,.counter-tray,.counter-tags,.counter-direction,.counter-package,.counter-merchant,.counter-way,.counter-word,.counter-firms'
      )
      .evaluateAll((list) =>
        list.map((n) => [n.tagName, n.scrollWidth - n.clientWidth]).filter(([, w]) => w > 1)
      );
    assert.deepEqual(wide, [], 'Horizontal overflow in ' + name + ' ' + JSON.stringify(wide));
  };
  const phone = (width) => p.setViewportSize({ width, height: 690 });
  await enter();

  const shelf = (kind, name) =>
    p.getByLabel('Stock from home', { exact: true }).selectOption(kind + '/' + name);
  const row = (name) =>
    p.locator('.counter-tray').filter({ has: p.getByLabel('Price for ' + name, { exact: true }) });
  const sell = (name) =>
    row(name)
      .getByRole('button', { name: /^Serve ·/ })
      .tap();
  const home = () => book().then((b) => b.farm);
  const visible = async (selector) =>
    p
      .locator(selector)
      .first()
      .evaluate((el) => el.scrollIntoView({ block: 'center', inline: 'nearest' }));
  const reading = async (id) => {
    const correct = p.locator('.counter-word').filter({ hasText: WORDS[id].ar }).first();
    await correct.tap();
  };
  const phoneWidth = Number(process.env.GOGO_PHONE_WIDTH || 320);
  await tap(/^Plot 2 ·/);
  await tap(/^Harvest [0-9]/);
  assert.equal((await home()).pickings[0].count, 3);
  await tap('Kitchen');
  await tap(/^Make now/);
  const dish = 'Carrot and tomato soup';
  assert.equal((await home()).plates[0].name, dish);
  assert.equal((await home()).plates[0].picking.name, 'Carrot');
  assert.equal((await home()).fresh.Carrot, 2);
  await tap('Market');
  const cook = await home();
  await tap('Meal orders');
  await tap('Carrot');
  await p.getByLabel('Add a side').selectOption('Carrot');
  await tap(/^Deliver ·/);
  const lunch = await home();
  assert.equal(lunch.fresh.Carrot, 1);
  assert.equal(lunch.receipts.Lunch.plate.picking.name, 'Carrot');
  assert.equal(lunch.receipts.Lunch.picking.name, 'Carrot');
  await visible('.hs-ticket');
  await shot('lunch');
  await tap('Undo');
  assert.deepEqual((await home()).plates, cook.plates);
  await tap('Sell');
  await p
    .locator('.hs-stock > div')
    .filter({ hasText: dish })
    .getByRole('button', { name: /^Sell ·/ })
    .tap();
  assert.equal((await home()).recentSale.lot.plate.picking.name, 'Carrot');
  await tap('Undo');
  assert.deepEqual((await home()).plates, cook.plates);
  await tap('Visit Town square');
  await tap('My shop');
  await p.getByText('Paint your sign', { exact: true }).tap();
  await p.getByLabel('Shop name').fill('The two palms');
  await p.getByLabel('Sign colour').selectOption('1');
  await tap('Hang sign');
  await shelf('crops', 'Carrot');
  for (let i = 0; i < 3; i++) await tap('Fill tray');
  let m = (await book()).market;
  assert.equal(m.trays[0].count, 3);
  assert.equal(m.trays[0].lots.length, 2);
  await tap('Find tray 1 · Carrot');
  await row('Carrot').waitFor();
  await p.getByLabel('Front lot for Carrot').selectOption({ index: 1 });
  await row('Carrot').getByText('Price details', { exact: false }).tap();
  await visible('.counter-window');
  await shot('stall');
  await tap('Take back');
  assert.equal((await home()).pickings[0].count, 1);
  const before = await book();
  await sell('Carrot');
  await p.locator('.counter-word').filter({ hasNotText: WORDS.jazar.ar }).first().tap();
  await p.getByText(/Try again/).waitFor();
  await tap('Back');
  assert.deepEqual((await book()).market, before.market);
  await sell('Carrot');
  await tap('Help');
  await shot('sale');
  await reading('jazar');
  const sold = await book();
  assert.equal(sold.market.sold, 1);
  assert.equal(sold.market.records[0].origin.picking.name, 'Carrot');
  assert.equal(sold.coins, before.coins + sold.market.records[0].earned);
  assert.equal(sold.market.trays[0].count, 1);
  assert.equal(sold.market.trays[0].lots, undefined);
  await shelf('dishes', dish);
  await tap('Fill tray');
  await p.getByLabel('Price for ' + dish).selectOption('0');
  await phone(phoneWidth);
  await sell(dish);
  await shot('label-phone');
  await tap('Complete sale in English');
  m = (await book()).market;
  assert.equal(m.records[0].origin.plate.picking.name, 'Carrot');
  assert.equal(m.service, 2);
  await tap(/^Fittings/);
  await tap('Fit handcart');
  assert.deepEqual((await book()).market.fixtures, ['cart']);
  await tap('Trays');
  const vendor = localVendors(1)[0],
    first = routeWord(vendor, 1, 0);
  const pack = async () => {
    await shelf('crops', 'Carrot');
    await tap('Fill tray');
    await tap('Order for ' + vendor.name);
    await tap(/^Pack Carrot/);
  };
  await pack();
  await p
    .locator('.counter-direction')
    .filter({ hasNotText: WORDS[first.answer].ar })
    .first()
    .tap();
  await p.getByText(/parcel is safe/).waitFor();
  await tap('Show readings');
  await shot('route-phone');
  await p.locator('.counter-direction').filter({ hasText: WORDS[first.answer].ar }).first().tap();
  assert.equal((await book()).market.shipments[0].stop, 1);
  await p.reload({ waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.getByLabel('Stock from home').waitFor({ timeout: 45000 });
  await tap('Meet supplier ' + vendor.name);
  assert.equal((await book()).market.shipments[0].stop, 1);
  await tap('Cancel and return home');
  assert.equal((await home()).pickings[0].count, 1);
  await tap('Back to trays');
  await pack();
  await tap(/^Follow in English/);
  await tap(/^Follow in English/);
  await tap(/^Hand over/);
  await reading('jazar');
  const posted = await book();
  assert.equal(posted.market.sent, 1);
  assert.equal(posted.market.records[0].origin.picking.name, 'Carrot');
  assert.equal(posted.market.records[0].parts.delivery, vendor.walk);
  await p.getByText('Shop with ' + vendor.name, { exact: true }).tap();
  await tap(/^Buy Egg/);
  assert.equal((await home()).bought.Egg, 1);
  await shot('vendor-phone');
  await tap('Trays');
  await shelf('crops', 'Egg');
  await tap('Fill tray');
  await row('Egg').getByText('Price details', { exact: false }).tap();
  await visible('.counter-tray .counter-note[open]');
  await shot('price-phone');
  await row('Egg').getByRole('button', { name: 'Take back' }).tap();
  assert.equal((await home()).bought.Egg, 1);
  await tap('Exchange');
  const wallet = (await book()).coins;
  await tap(/^Buy a share/);
  await tap('Send Wheat');
  await tap('Send in English');
  assert.equal((await home()).crops.Wheat, 2);
  await tap('Cancel last batch');
  assert.equal((await home()).crops.Wheat, 3);
  await tap('Send Wheat');
  await reading('qamh');
  await shot('batch-phone');
  const flour = (await home()).crops.Flour;
  await tap('Next day');
  assert.equal((await home()).crops.Flour, flour + 2);
  await tap(/^Sell a share/);
  assert.equal((await book()).coins, wallet);
  await p.setViewportSize({ width: 1366, height: 930 });
  await tap('My shop');
  await p.getByText(/^Account book/).tap();
  await p.getByText(/^Account book/).evaluate((e) => e.scrollIntoView({ block: 'start' }));
  await shot('receipts');
  m = (await book()).market;
  assert.equal(m.trays[0].count, 1);
  assert.equal(m.served, 0);
  assert.equal(m.service, 3);
  for (const name of ['Wheat', 'Date', 'Oil', 'Flour', 'Tomato']) {
    await shelf('crops', name);
    await tap('Fill tray');
  }
  const held = (await book()).market.trays;
  assert.equal(held.length, 6);
  await visible('.counter-window');
  await shot('six-trays');
  for (let d = 2; d < 8; d++) await tap('Next day');
  assert.deepEqual((await book()).market.trays, held);
  assert.equal((await book()).day, 8);
  await tap(/^Morning/);
  await tap(/^Noon/);
  await visible('.counter-window');
  await shot('summer');
  await phone(phoneWidth);
  await visible('.counter-window');
  await shot('six-phone');
  await tap('Find tray 6 · Tomato');
  await row('Tomato').getByRole('button', { name: 'Take back' }).tap();
  assert.equal((await home()).crops.Tomato, 1);
  assert.equal((await book()).market.trays.length, 5);
  await p.reload({ waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.getByLabel('Stock from home').waitFor({ timeout: 45000 });
  assert.deepEqual((await book()).market.trays, held.slice(0, 5));
  assert.deepEqual(errors, []);
  console.log(
    'Labelled harvest and kitchen sales, partial return, English and Arabic, cart, paused route, cancellation, vendor order, cost ceiling and fixed redemption passed.'
  );
} catch (error) {
  if (p) {
    console.error((await p.locator('body').innerText()).slice(-1400));
    await p.screenshot({ path: path.join(root, 'issue.png') });
  }
  throw error;
} finally {
  await b.close();
}
