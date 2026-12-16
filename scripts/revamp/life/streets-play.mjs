// Fresh profile and a pre-opened story gate. All household actions go
// through the visible controls. The preview has no user account.
import { firefox } from '../silent-firefox.mjs';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3153';
const root = process.env.GOGO_STREET_PROOF || '/tmp/houseproof/blocks/play';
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
      .locator('.hs-page,.hs-page aside,.hs-page .hs-street-info')
      .evaluateAll((list) =>
        list.map((n) => [n.tagName, n.scrollWidth - n.clientWidth]).filter(([, w]) => w > 1)
      );
    assert.deepEqual(wide, [], 'Horizontal overflow in ' + name + ' ' + JSON.stringify(wide));
  };
  const phone = (width) => p.setViewportSize({ width, height: 690 });
  await enter();

  const book = () => p.evaluate(() => JSON.parse(localStorage.getItem('gogo-revamp:household-v1')));
  const change = (name, value) =>
    p.getByRole('combobox', { name, exact: true }).selectOption(String(value));
  const street = (n) =>
    p
      .locator('.hs-street-info')
      .getByRole('button', { name: n, exact: typeof n === 'string' })
      .first()
      .tap();
  const scene = p.locator('.hs-vista canvas');
  await tap('Village');
  await scene.waitFor();
  await p.waitForFunction(() => document.querySelector('.hs-vista canvas')?.width > 300);
  await shot('village');
  await street(/^Fetch from Bakery/);
  await street('Walk to Bakery');
  await street('Hurry to the parcel');
  await street('Show the word');
  const ar = await p.locator('.hs-street-info .hs-ticket .hs-word bdi').first().innerText();
  const choices = p.locator('.hs-word-choices button');
  for (const item of await choices.all())
    if ((await item.innerText()) !== ar) {
      await item.tap();
      break;
    }
  assert.equal((await farm()).parcel.collected, undefined);
  await street('Show the word');
  await shot('labels');
  await street(ar);
  await street('Walk to House');
  await street(/^Deliver parcel/);
  assert.equal((await farm()).roundBook.House.visits, 1);
  await street(/^Greet Rana/);
  assert.equal((await book()).town.friends[0].points, 1);
  await street('Invite back every day');
  await street('Design');
  await change('Front', 4);
  await change('Trim', 14);
  await change('Paving', 5);
  await street('Porch');
  await street('Hammock');
  await street('Rest in the hammock');
  await tap('Night');
  await change('Weather preview', 'Rain');
  await shot('hammock');
  await tap('Back to walk');
  await street('Garden');
  await street('Water the border');
  await street('Plant cuttings');
  await tap('Rest a day');
  await street(/^Gather 3 Petals/);
  assert.equal((await farm()).Village[0].resident, 0);
  await street('Visit');
  await tap('Street map');
  await shot('night');
  await tap('Close view');
  await tap('Relax');
  await tap('Noon');
  await tap('Back to walk');
  await p.keyboard.press('ArrowDown');
  await p.waitForTimeout(380);
  await p.keyboard.press('ArrowUp');
  await p.waitForTimeout(380);
  await phone(320);
  await street('Neighbours');
  await p.getByRole('searchbox', { name: /Find a neighbour/ }).fill('Baker');
  await shot('people');
  await street('Design');
  await street('Move plot');
  await change('Move to', 8);
  assert.equal((await farm()).Village[8].item, 'House');
  await tap('Edit layout');
  await change('Plot', 0);
  await p.getByRole('searchbox', { name: 'Find a building or tree' }).fill('kitchen');
  await shot('build');
  await street('Farm kitchen');
  assert.equal((await farm()).Village[0].item, 'Farm kitchen');
  await tap('Walk');
  await tap('Town');
  await street('Design');
  await change('Porch side', 1);
  await street('Porch');
  await street('Bench');
  await street('Visit');
  await shot('town');
  await tap('Street map');
  await p.waitForFunction(() => document.querySelector('.hs-vista canvas')?.width === 800);
  const rect = await scene.boundingBox();
  await p.touchscreen.tap(rect.x + rect.width * 0.295, rect.y + rect.height * 0.126);
  await p
    .getByText(/On the way/)
    .first()
    .waitFor();
  await p
    .getByText(/On the way/)
    .first()
    .waitFor({ state: 'hidden' });
  await shot('stop');
  await p.setViewportSize({ width: 1366, height: 906 });
  await enter();
  await tap('Village');
  await change('Walk to', 8);
  await street('Porch');
  await street('Pack for storage');
  assert.match((await farm()).packed.at(-1).item, /Hammock/);
  await tap('Undo');
  assert.match((await farm()).Village[8].porch.item, /Hammock/);
  await street('Visit');
  await street('Visit Home');
  await p.locator('.hs-walk .hs-scene').waitFor();
  assert.deepEqual(errors, []);
  console.log(
    'Village and Town, doorstep visit, return parcel, furniture, friendship, garden, night, reload and undo complete.'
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
