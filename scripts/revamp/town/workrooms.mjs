// Local visits in a new, soundless Firefox context. No profile or save imports.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { firefox } from '../silent-firefox.mjs';
import { WORDS } from '../../../src/data/opening/learning.js';
import { eventFor } from '../../../src/revamp/town/festival.js';
import { wares, times, neighbours } from '../../../src/revamp/town/town.js';
import { challenge, solveWork } from '../../../src/revamp/town/handwork.js';
import { request } from '../../../src/revamp/town/barter.js';
import { teaGame, teaHint, swap } from '../../../src/revamp/town/tea.js';
import { roomFor } from '../../../src/revamp/town/roomGrid.js';

const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const out = process.env.GOGO_TOWN_PROOF || '/tmp/houseproof/town-live';
const key = 'gogo-revamp:household-v1';
mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 920 }, hasTouch: true });
  p.setDefaultTimeout(12000);
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  const button = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => button(name).tap();
  const state = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)).town, key);
  const shot = async (name, top = false) => {
    const book = p.locator('.ts-book');
    if (top)
      await book.evaluate((el) => {
        el.scrollTop = 0;
      });
    await p.evaluate(
      () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
    );
    await p.screenshot({ path: join(out, name + '.png') });
    const diff = await book.evaluate((e) => e.scrollWidth - e.clientWidth);
    assert(diff <= 1, 'Overflow in ' + name + ' by ' + diff + 'px');
  };
  const paint = () =>
    p.waitForFunction(() => {
      const el = document.querySelector('.ts-book canvas');
      return el && el.getContext('2d')?.getImageData(el.width / 2, el.height / 2, 1, 1).data[3];
    });
  const word = (id, scope = '.ts-sample') =>
    p
      .locator(scope + ' button')
      .filter({ hasText: WORDS[id].ar })
      .first()
      .tap();
  const arrive = async () => {
    await paint();
    if (await button('Walk there').count()) await tap('Walk there');
    await p.getByText('You have arrived.', { exact: true }).waitFor();
  };
  const calm = () =>
    p.evaluate(async () => {
      const { writeSettings } = await import('/src/revamp/shell/settings.js');
      writeSettings({ reducedMotion: true });
    });
  try {
    await p.goto(root + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 120000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(async () => {
      const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
      window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
      localStorage.setItem('gogo-revamp:sound-off', '1');
    });
    await p.keyboard.press('Escape');
    await p.getByRole('menuitem', { name: 'Town square', exact: true }).tap();
    await button('Step inside').waitFor();
    await p.evaluate(() => document.fonts.ready);
    await tap('Step inside');
    await paint();
    await shot('01-workroom');
    await p.keyboard.press('ArrowUp');
    await p.keyboard.press('z');
    await tap('Say hello');
    await calm();
    const c = p.locator('.ts-room canvas');
    const box = await c.boundingBox();
    await c.tap({ position: { x: (box.width * 2) / 20, y: (box.height * 2.5) / 12 } });
    await tap('Keep this clue');
    await tap('Walk to Bread board');
    await tap('Show hint');
    await tap('Round · 2');
    await shot('02-bread');
    await tap('Undo move');
    await tap('Round · 2');
    await tap('Ring · 5');
    await tap('Keep on display');
    assert.equal((await state()).friends[0].studio.choice, 0);
    await tap('Walk to Visitor’s table');
    await p.setViewportSize({ width: 360, height: 740 });
    await tap('Show meanings');
    await shot('03-table-phone', true);
    const visitor = neighbours[roomFor(await state()).caller];
    await word(wares[visitor.like]);
    assert.equal((await state()).friends[visitor.id].studio.host, 0);
    await tap(/^Pack the tray/);
    await tap('Show directions');
    await shot('03-tray-phone');
    const game = teaGame(await state());
    let board = game.start;
    while (teaHint(game, board)) {
      const [first, second] = teaHint(game, board);
      for (const i of [first, second]) await p.locator('.ts-tray button').nth(i).tap();
      board = swap(board, first, second);
    }
    await tap('Keep the tea story');
    assert.equal((await state()).civic.tableBook[0].guest, visitor.id);
    await tap('Leave room');
    await tap('Market');
    await tap('Neighbour orders');
    await shot('04-orders-phone', true);
    const before = await state(),
      q = request(before);
    await tap('Deliver to ' + q.person.name);
    await arrive();
    await tap('Show labels');
    await word(wares[q.offer], '.ts-delivery .ts-sample');
    for (const i of q.items) await word(wares[i], '.ts-delivery .ts-sample');
    await shot('05-handover-phone');
    await tap(/^Swap ·/);
    const paid = await state();
    assert.equal(paid.civic.receipts[0].goods, q.offer);
    assert.equal(paid.inventory[q.offer], before.inventory[q.offer] + 1);
    await tap('Fair');
    await tap('Street calendar');
    await shot('06-calendar-phone', true);
    const e = eventFor(paid.day);
    await tap('Visit ' + e.street + ' Lane · ' + times[e.period]);
    await arrive();
    await p.setViewportSize({ width: 1440, height: 920 });
    await tap('Show meanings');
    await shot('07-street', true);
    await word(e.word);
    await tap('Follow the trail');
    await paint();
    for (let i = 0; i < 3; i++) {
      await tap(/^Walk to /);
      if (i === 1) await shot('08-hunt');
      await tap('Follow clue');
    }
    await shot('09-pennant');
    assert.equal((await state()).civic.trails[0].step, 3);
    await tap('Leave room');
    await tap('Next day');
    await tap('Post');
    await tap(/Workroom replies/);
    await tap('Visit for reply');
    await tap('Walk to Letter box');
    await tap(/^Collect /);
    assert.equal((await state()).friends[0].studio.read, 1);
    await p.setViewportSize({ width: 320, height: 660 });
    await paint();
    await shot('10-letter-phone', true);
    await tap('Leave room');
    await tap('Market');
    await tap('Neighbour orders');
    await p.getByLabel('Order lane').selectOption('23');
    await shot('11-orders-small', true);
    if (process.argv.includes('--all-trades')) {
      await p.getByLabel('Order lane').selectOption('0');
      await tap('Visit');
      for (const person of neighbours.slice(1, 10)) {
        const trade = challenge(person);
        await tap('Next neighbour');
        await tap('Step inside');
        await paint();
        await tap(/^Walk to /);
        await tap('Say hello');
        await tap(/^Walk to /);
        await tap('Keep this clue');
        await tap(/^Walk to /);
        await tap('Show hint');
        await shot('trade-' + person.job.toLowerCase().replace(' ', '-'));
        for (const i of solveWork(trade)) await tap(trade.buttons[i].label);
        await tap(/^Share with /);
        assert.equal((await state()).friends[person.id].studio.choice, 1);
        await tap('Leave room');
      }
      console.log('Each of ten trades solved by touch.');
    }
    assert.deepEqual(errors, []);
    console.log(
      'Workroom, guest, delivery, event, seasonal trail and letter passed. Stills in ' + out
    );
  } catch (e) {
    console.error(errors, await p.locator('.ts-book').allTextContents());
    await p.screenshot({ path: join(out, 'failure.png') });
    throw e;
  }
} finally {
  await browser.close();
}
