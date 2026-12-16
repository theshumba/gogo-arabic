// Fresh profile and a pre-opened story gate. All household actions go
// through the visible controls. The preview has no user account.
import { firefox } from '../silent-firefox.mjs';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3153';
const root = process.env.GOGO_STUDIO_PROOF || '/tmp/houseproof/joinery/play';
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
    console.log(name);
    await p.screenshot({ path: path.join(root, name + '.png') });
    const wide = await p
      .locator('.hs-page,.hs-page aside,.hs-page .hs-joinery')
      .evaluateAll((list) =>
        list.map((n) => [n.tagName, n.scrollWidth - n.clientWidth]).filter(([, w]) => w > 1)
      );
    assert.deepEqual(wide, [], 'Horizontal overflow in ' + name + ' ' + JSON.stringify(wide));
  };
  const phone = (width) => p.setViewportSize({ width, height: 690 });
  await enter();
  await tap('Home');
  await tap(/^Plot 3 · Empty/);
  await tap('Joinery');
  await tap('Library chair');
  await tap('Shape');
  await tap('Medallion');
  await tap('Base');
  await tap('a drawer chest');
  await tap('Compare');
  await tap('a pedestal');
  await tap(/^Swap with/);
  await tap('Save plan');
  assert.equal(Object.keys((await farm()).sketchbook).length, 1);
  await p.locator('.hs-joinery').evaluate((e) => e.scrollIntoView({ block: 'start' }));
  await shot('preview');
  await tap('End comparison');
  await tap('Find');
  await tap('Can craft');
  await tap('Storage');
  await p.getByRole('searchbox', { name: /Find a chair/ }).fill('Medallion library drawer');
  await tap(/^Library chair, Medallion/);
  await phone(320);
  await p.locator('.hs-joinery .hs-profiles').scrollIntoViewIfNeeded();
  await shot('search');
  await tap('Craft and place');
  const before = (await farm()).Home[2];
  assert.match(before.item, /Library chair, Medallion, on a drawer chest/);
  await tap('Open storage');
  await tap(/^Stow one/);
  await tap(/^Stow one/);
  assert.equal((await farm()).Home[2].locker.Timber, 2);
  await shot('drawer');
  await tap('Refit in studio');
  await tap('Base');
  await tap('two lockers');
  await tap('Rotate preview');
  await tap('Apply changes');
  const altered = (await farm()).Home[2];
  assert.match(altered.item, /two lockers/);
  assert.equal(altered.locker.Timber, 2);
  assert.equal(altered.turn, 1);
  await tap('Rotate');
  await tap('Move');
  await tap(/^Plot 5 · Empty/);
  await tap('Pack');
  await tap('Stored');
  await tap('Unpack here');
  await tap('Read a garden word');
  await p.locator('.hs-ar [lang=ar]').first().waitFor();
  await shot('notebook');
  await tap('Walk');
  await p.locator('.hs-walk').waitFor();
  await shot('walk');
  await tap('Edit layout');
  await tap('Workshop');
  await tap('Joinery');
  await tap('Saved');
  await tap(/^Library chair, Medallion/);
  await tap('Craft for storage');
  assert.equal((await farm()).packed.length, 1);
  await tap('Unpack at home');
  await tap('Unpack here');
  await p.setViewportSize({ width: 1366, height: 906 });
  await tap(/^Plot 8 · Empty/);
  await tap('Joinery');
  await p.getByRole('combobox', { name: 'Family' }).selectOption('4');
  await tap('Mosaic lantern');
  await tap('Base');
  await tap('arch supports');
  await tap('Craft and place');
  await tap('Put out light');
  assert.equal((await farm()).Home[7].off, true);
  await tap('Set a footboard');
  await tap('Light up');
  await shot('lit');
  await enter();
  await tap('Home');
  await tap(/^Plot 5 · Library/);
  assert.equal((await farm()).Home[4].locker.Timber, 2);
  if (await button('Open storage').isVisible()) await tap('Open storage');
  await tap('Return all supplies');
  assert.equal((await farm()).Home[4].locker, undefined);
  await tap(/^Plot 9 · Empty/);
  await tap('Joinery');
  await p.getByRole('combobox', { name: 'Family' }).selectOption('5');
  await tap('Garden cistern');
  await tap('Shape');
  await tap('Cascade');
  await shot('cascade');
  assert.deepEqual(errors, []);
  console.log('Joinery actions, ledger reload, walk, small phone and desktop complete.');
} catch (error) {
  if (p) {
    console.error((await p.locator('body').innerText()).slice(-1400));
    await p.screenshot({ path: path.join(root, 'issue.png') });
  }
  throw error;
} finally {
  await b.close();
}
