// Fresh profile and a pre-opened story gate. All household actions go
// through the visible controls. The preview has no user account.
import { firefox } from '../silent-firefox.mjs';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3153';
const root = process.env.GOGO_SEASON_PROOF || '/tmp/houseproof/working/play';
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
      .locator('.hs-page,.hs-page aside,.hs-page .hs-field,.hs-page .hs-field-card')
      .evaluateAll((list) =>
        list.map((n) => [n.tagName, n.scrollWidth - n.clientWidth]).filter(([, w]) => w > 1)
      );
    assert.deepEqual(wide, [], 'Horizontal overflow in ' + name + ' ' + JSON.stringify(wide));
  };
  const phone = (width) => p.setViewportSize({ width, height: 690 });
  await enter();

  const plot = (n) => tap(new RegExp('^Plot ' + n + ' · '));
  const change = (name, value) =>
    p.getByRole('combobox', { name, exact: true }).selectOption(value);
  await shot('garden');
  await tap('Morning round');
  await shot('round');
  await tap(/^Groom .*Ranch/);
  await tap(/^Groom herd/);
  await tap(/^Mix 1 wheat/);
  assert.equal((await farm()).mash, 3);
  await plot(11);
  await p.getByText('Stored feed and mixing', { exact: true }).tap();
  await tap('Feed mix');
  await plot(7);
  await tap('Cut 2 hay');
  assert.equal((await farm()).hay, 2);
  await shot('ranch');
  await tap('Fruit grove');
  await plot(1);
  await tap('Thin for one selected fruit');
  await tap('Bee garden');
  await plot(2);
  await change('Next nectar', 'Clover');
  await shot('apiary');
  await tap('Kitchen beds');
  await plot(9);
  await p.getByRole('searchbox', { name: 'Search crops and buildings' }).fill('Early Girl');
  await shot('nursery');
  await tap(/^Early Girl tomato/);
  await plot(7);
  await tap(/^Enrich /);
  assert.equal((await farm()).Garden[8].soil, 2);
  await tap('Rest a day');
  assert.equal((await farm()).Pasture[10].output, 2);
  assert.equal((await farm()).Orchards[0].selected, true);
  await plot(19);
  await tap('Blanket');
  await shot('rain');
  await tap('Rest a day');
  await plot(7);
  await tap(/^Open both gates/);
  assert.equal((await farm()).Garden[6].cross, true);
  await plot(9);
  await tap(/^Harvest [0-9]/);
  await tap('Harvest basket');
  await shot('basket');
  const prior = await farm();
  assert.equal(prior.pickings[0].name, 'Early Girl tomato');
  await tap(/^Take one to /);
  const delivery = p.locator('.hs-address .hs-field-card');
  await tap('Read the label');
  const word = await delivery.locator('.hs-word bdi').innerText();
  const labels = delivery.locator('.hs-word-choices button');
  for (const option of await labels.all())
    if ((await option.innerText()) !== word) {
      await option.tap();
      break;
    }
  await delivery.getByText(/Keep the sample/).waitFor();
  assert.equal((await farm()).coins, prior.coins);
  await tap('Read the label');
  await shot('host');
  await delivery.getByRole('button', { name: word, exact: true }).tap();
  const sold = await farm();
  assert.equal(sold.sold, prior.sold + 1);
  assert.equal(sold.crops['Early Girl tomato'], prior.crops['Early Girl tomato'] - 1);
  assert.ok(sold.coins > prior.coins);
  await tap('Garden');
  if (await button('Edit layout').isVisible()) await tap('Edit layout');
  await tap('Bee garden');
  await plot(2);
  await phone(320);
  await tap(/^Jar clover honey/);
  await tap('Harvest basket');
  await shot('honey');
  assert.equal((await farm()).pickings[0].bloom, 'Clover');
  await tap('Harvest basket');
  await tap('Fruit grove');
  await plot(1);
  await tap(/^Collect Fig/);
  await shot('selected');
  assert.equal((await farm()).pickings[0].label, 'Selected fruit');
  await enter();
  const again = await farm();
  assert.equal(again.mash, 2);
  assert.equal(again.hay, 2);
  assert.equal(again.pickings[0].name, 'Fig');
  await tap('Fruit grove');
  await shot('grove');
  await tap('Rest a day');
  assert.equal((await farm()).Garden[6].cross, undefined);
  await tap('Undo');
  assert.equal((await farm()).Garden[6].cross, true);
  assert.deepEqual(errors, []);
  console.log(
    'Farm round, herd, orchard, nectar, protected tomato, irrigation, harvest sale, wrong label, reload and undo passed.'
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
