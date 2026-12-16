// Fresh profile and a pre-opened story gate. All household actions go
// through the visible controls. The preview has no user account.
import { WORDS } from '../../../src/data/opening/learning.js';
import { byRecipe } from '../../../src/revamp/life/catalog.js';
import { placeCards } from '../../../src/revamp/life/tableCall.js';
import { firefox } from '../silent-firefox.mjs';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3153';
const root = process.env.GOGO_TRAY_PROOF || '/tmp/houseproof/trays/play';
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
  const farm = () =>
    p.evaluate(() => JSON.parse(localStorage.getItem('gogo-revamp:household-v1')).farm);
  const shot = async (name) => {
    await p.waitForTimeout(200);
    console.log(name);
    await p.screenshot({ path: path.join(root, name + '.png') });
    const wide = await p
      .locator(
        '.hs-page,.hs-page aside,.hs-page .hs-field,.hs-page .hs-prep,.hs-page .hs-carry,.hs-page .hs-plate-note'
      )
      .evaluateAll((list) =>
        list.map((n) => [n.tagName, n.scrollWidth - n.clientWidth]).filter(([, w]) => w > 1)
      );
    assert.deepEqual(wide, [], 'Horizontal overflow in ' + name + ' ' + JSON.stringify(wide));
  };
  const phone = (width) => p.setViewportSize({ width, height: 690 });
  await enter();

  const jump = (n) => p.locator('.hs-prep-jump button').nth(n).tap();
  const mealName = () => p.locator('.hs-prep h3').innerText();
  const guided = () => p.locator('.hs-hit[data-guide="true"]').first();
  const hit = async () => {
    const target = guided();
    await target.waitFor({ state: 'visible' });
    const before = await target.getAttribute('data-cell');
    await target.tap();
    return +before;
  };
  const done = async (max) => {
    for (let n = 0; n < max; n++) {
      if (await button(/^(Finish baking|Serve drink)/).isVisible()) return;
      await hit();
    }
    await button(/^(Finish baking|Serve drink)/).waitFor();
  };
  await tap('Kitchen');
  await shot('jump');
  await jump(0);
  const pastry = await mealName();
  assert.equal(pastry, 'Onion skillet bread');
  await shot('empty');
  await tap('Turn shape');
  await tap('Show hints');
  await hit();
  assert.equal((await farm()).prepDrafts[pastry].moves.length, 1);
  await tap('Lift last shape');
  assert.equal((await farm()).prepDrafts[pastry], undefined);
  await hit();
  await hit();
  const half = await farm();
  assert.equal(half.prepDrafts[pastry].moves.length, 2);
  assert.equal(half.coins, 32);
  await shot('half');
  await enter();
  await tap('Kitchen');
  await phone(320);
  await tap(/^Resume Onion/);
  assert.deepEqual((await farm()).prepDrafts[pastry], half.prepDrafts[pastry]);
  await tap('Show hints');
  await shot('resume-phone');
  await done(6);
  await shot('tray-phone');
  await tap(/^Finish baking/);
  const plate = await farm();
  assert.equal(plate.dishes[pastry], 1);
  assert.equal(plate.coins, half.coins);
  assert.equal(plate.plates[0].style, 'Pastry board');
  assert.equal(plate.prepDrafts[pastry], undefined);
  await shot('baked-phone');
  await tap('Take to Idris Jamil');
  await tap(/^Share with Idris/);
  const guest = await farm();
  assert.equal(guest.suppers[13].plate.name, pastry);
  assert.equal(guest.crops.Flour, plate.crops.Flour + 1);
  await tap('Undo');
  assert.equal((await farm()).dishes[pastry], 1);
  await tap(/^Share with Idris/);
  const cards = placeCards(byRecipe[pastry]);
  const placeCard = (id) =>
    p
      .locator('.hs-feature .hs-word-choices')
      .getByRole('button', { name: WORDS[id].ar, exact: true })
      .tap();
  await placeCard(cards.at(-1));
  await p
    .locator('.hs-feature')
    .getByText(/Read that one again/)
    .waitFor();
  for (const id of cards) await placeCard(id);
  await p
    .locator('.hs-feature')
    .getByText(/All three matched/)
    .waitFor();
  await p.locator('.hs-feature .hs-word bdi').first().waitFor();
  await shot('placecard-phone');
  await p.setViewportSize({ width: 1280, height: 940 });
  await p.locator('.hs-page').evaluate((el) => {
    el.scrollTop = 0;
  });
  await shot('neighbour');
  await tap('Kitchen');
  await p
    .locator('.hs-prep-jump')
    .getByRole('button', { name: /Measure a drink/ })
    .tap();
  const drink = await mealName();
  assert.equal(drink, 'Date and milk coffee');
  await shot('coffee');
  const receipt = p.locator('.hs-prep-receipt');
  await receipt.locator('summary').tap();
  assert.match(await receipt.innerText(), /Buy at finish.*6 coins/);
  await receipt.locator('summary').tap();
  await p.locator('.hs-hit[data-cell="0"]').focus();
  await p.keyboard.press('Enter');
  await p.keyboard.press('ArrowRight');
  await p.keyboard.press('Enter');
  assert.equal((await farm()).prepDrafts[drink].moves.length, 1);
  await tap('Undo pour');
  await tap('Show hints');
  for (let n = 0; n < 6; n++) await hit();
  const poured = await farm();
  assert.equal(poured.prepDrafts[drink].moves.length, 3);
  await shot('pour');
  await phone(320);
  await tap('Back to recipe');
  await tap('Market');
  await tap('Kitchen');
  await tap(/^Resume Date and milk/);
  await tap('Show hints');
  assert.deepEqual((await farm()).prepDrafts[drink], poured.prepDrafts[drink]);
  await shot('pour-phone');
  await done(12);
  await tap(/^Serve drink/);
  const brewed = await farm();
  assert.equal(brewed.coins, poured.coins - 6);
  assert.equal(brewed.dishes[drink], 1);
  assert.equal(brewed.prepBests[drink], 7);
  await tap('Serve or sell');
  await p.locator('.hs-stock').getByRole('button', { name: 'Serve', exact: true }).first().tap();
  assert.equal((await farm()).lastMeal.plate.name, drink);
  await p.setViewportSize({ width: 1280, height: 940 });
  await enter();
  const rebooted = await farm();
  assert.equal(rebooted.lastMeal.plate.name, drink);
  assert.equal(rebooted.Village[1].inside.lastMeal.plate.name, pastry);
  if (!(await button('Kitchen beds').isVisible())) await tap('Garden');
  if (await button('Edit layout').isVisible()) await tap('Edit layout');
  const plot = (n) => tap(new RegExp('^Plot ' + n + ' · '));
  await plot(9);
  await p.getByRole('searchbox', { name: 'Search crops and buildings' }).fill('Early Girl');
  await tap(/^Early Girl tomato/);
  await plot(7);
  await tap(/^Enrich /);
  await tap('Rest a day');
  await tap('Rest a day');
  await plot(9);
  await tap(/^Harvest [0-9]/);
  await tap('Harvest basket');
  await tap(/^Cook with Early Girl/);
  await shot('label');
  await p
    .locator('.hs-prep-jump')
    .getByRole('button', { name: /Fit a tray/ })
    .tap();
  const title = await mealName();
  const before = await farm();
  await tap('Show hints');
  await done(7);
  await tap(/^Finish baking/);
  const traced = await farm();
  assert.equal(traced.plates[0].picking.name, 'Early Girl tomato');
  assert.equal(traced.crops['Early Girl tomato'] || 0, before.crops['Early Girl tomato'] - 1);
  await shot('fresh');
  await tap(/^Take to /);
  await tap(/^Share with /);
  assert.ok(
    Object.values((await farm()).suppers).some(
      (v) => v.plate.name === title && v.plate.picking.name === 'Early Girl tomato'
    )
  );
  await shot('tomato');
  assert.deepEqual(errors, []);
  console.log(
    'Fresh kitchen, both saved boards, 320px, undo, actual harvest label, pantry gift, place card and home table passed.'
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
