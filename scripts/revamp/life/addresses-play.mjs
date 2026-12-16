// Fresh profile and a pre-opened story gate. All household actions go
// through the visible controls. The preview has no user account.
import { firefox } from '../silent-firefox.mjs';
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3153';
const root = process.env.GOGO_ROOM_PROOF || '/tmp/houseproof/annex-groups/play';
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
      .locator('.hs-page,.hs-page aside,.hs-page .hs-ticket')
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
  const open = async (name, title) => {
    await street('Enter ' + name);
    await p.getByRole('img', { name: 'Walking in the ' + title }).waitFor();
    await p.waitForTimeout(220);
  };
  const room = p.locator('.hs-address');
  const travel = async (name) =>
    p.locator('.hs-open-doors').getByRole('button', { name, exact: true }).tap();
  const help = async (mistake = false) => {
    const ticket = room.locator('.hs-ticket');
    if (await ticket.getByRole('button', { name: /^Walk to / }).count())
      await ticket.getByRole('button', { name: /^Walk to / }).tap();
    await tap('Show the word');
    const target = await ticket.locator('.hs-word bdi').first().innerText();
    const choices = ticket.locator('.hs-word-choices button');
    if (mistake) {
      for (const item of await choices.all())
        if ((await item.innerText()) !== target) {
          await item.tap();
          break;
        }
      await ticket.getByText('Try a different one.').waitFor();
      await tap('Show the word');
      await shot('letter');
    }
    await ticket.getByRole('button', { name: target, exact: true }).tap();
  };
  await tap('Village');
  await scene.waitFor();
  await open('house', 'letter room');
  await shot('house');
  await tap(/^Greet Rana/);
  assert.equal((await book()).town.friends[0].points, 1);
  const paper = (await farm()).materials.Paper || 0;
  await help(true);
  await help();
  await help();
  await room.getByText(/Finished here/).waitFor();
  assert.equal((await farm()).roomNotes.House.progress, 3);
  assert.equal((await farm()).materials.Paper, paper + 1);
  await tap(/^Plot 14 · /);
  await tap(/^Cook for Rana/);
  await change('Cookbook filter', 'Ready now');
  await tap('Make now');
  const dish = Object.keys((await farm()).dishes)[0];
  assert.ok(dish);
  await tap('Back inside · House · Village 1');
  await room.getByText('Village 1 · Plot 14').waitFor();
  await tap(/^Share with Rana/);
  assert.equal((await farm()).Village[0].inside.lastMeal.name, dish);
  await tap(/^Eat with Rana/);
  await shot('table');
  await tap('Back to walk');
  await tap('Edit layout');
  await tap('Roll up runners');
  await tap('Separate counters');
  await tap(/^Plot 2 · /);
  const desk = (await farm()).Village[0].inside.pieces[1].item;
  await tap('Pack');
  assert.equal((await farm()).packed.length, 0);
  await tap(/^Plot 3 · /);
  await tap('Stored');
  await tap('Unpack here');
  await p.getByText('Walls, windows and floors', { exact: true }).tap();
  await change('Wall colour', 8);
  await phone(320);
  await shot('edit');
  await tap('Walk');
  await tap('Back outside');
  await p.getByText(/^Work diary/).tap();
  await p.getByRole('searchbox', { name: /Find a room/ }).fill('flour');
  await shot('work-diary');
  await street(/^Walk over .*Village 2/);
  await open('bakery', 'cooling room');
  await shot('bakery-phone');
  await help();
  await travel('Kitchen');
  await tap('Back inside · Bakery · Village 2');
  await room.getByText('The cooling room').first().waitFor();
  assert.equal((await farm()).roomNotes.Bakery.progress, 1);
  await travel('Back to village');
  await open('bakery', 'cooling room');
  await p.setViewportSize({ width: 1366, height: 906 });
  await shot('bakery');
  await tap('Back outside');
  await tap('Town');
  await street('Enter market');
  await room.waitFor();
  await shot('market');
  await travel('Home');
  await tap('Back inside · Market · Town 1');
  await tap('Back outside');
  await enter();
  await tap('Village');
  await open('house', 'letter room');
  const house = (await farm()).Village[0].inside;
  assert.equal(house.pieces[2].item, desk);
  assert.equal(house.pieces[1], undefined);
  assert.equal(house.style.wallpaper, 8);
  assert.equal(house.textile, false);
  assert.equal(house.groups, false);
  await tap('Rest a day');
  await room.getByText(/Help out · 1/).waitFor();
  await help();
  assert.equal((await farm()).roomNotes.House.progress, 1);
  await tap('Undo');
  assert.equal((await farm()).roomNotes.House.day, 1);
  await shot('moved');
  await tap('Edit layout');
  await p.getByText('Restore the original layout', { exact: true }).tap();
  await tap('Pack my pieces and restore');
  assert.equal((await farm()).Village[0].inside, undefined);
  assert.equal((await farm()).roomNotes.House.times, 1);
  await tap('Undo');
  assert.equal((await farm()).Village[0].inside.pieces[2].item, desk);
  assert.deepEqual(errors, []);
  console.log(
    'Host, three tags, reward, kitchen meal, edit and relocation, two side trips, street return, reload and undo passed.'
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
