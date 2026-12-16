// Real UI, on the local development server only. The disposable profile
// has the errand fact so it can open Careers. All XP, marks and tools
// come from completed shifts. No user storage is read.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { firefox } from '../silent-firefox.mjs';
import { book, key, restore } from '../../../src/revamp/careers/work.js';
import { service } from '../../../src/revamp/careers/service.js';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['localhost', '127.0.0.1'].includes(new URL(base).hostname));
const out = process.env.GOGO_CAREERS_PLAY || '/tmp/gogo-careers-dec/play';
mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const desktop = { width: 1366, height: 940 };
  const phone = { width: 390, height: 844 };
  const p = await browser.newPage({ viewport: desktop, hasTouch: true });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.setDefaultTimeout(6500);
  await p.addInitScript(() => {
    const controller = {
      buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
      axes: [0, 0],
    };
    window.demoPad = controller;
    Object.defineProperty(navigator, 'getGamepads', { value: () => [controller] });
    localStorage.setItem('gogo-revamp:sound-off', '1');
  });
  const pause = () =>
    p.evaluate(
      () =>
        new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(true))))
    );
  async function pressPad(b) {
    await p.evaluate((n) => {
      window.demoPad.buttons[n].pressed = true;
    }, b);
    await pause();
    await p.evaluate((n) => {
      window.demoPad.buttons[n].pressed = false;
    }, b);
    await pause();
  }
  const btn = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => btn(name).tap();
  const state = async () => restore(await p.evaluate((k) => localStorage.getItem(k), key));
  const model = async () => {
    const s = await state();
    return service(s, book(s));
  };
  const task = p.locator('[data-work-task]');
  async function shot(name, target) {
    await p.locator('.ws-picture canvas').first().waitFor();
    await p.waitForFunction(
      () =>
        document.querySelector('.ws-picture canvas')?.getContext('2d').getImageData(0, 0, 1, 1)
          .data[3]
    );
    await p.evaluate(() => document.fonts.ready);
    const size = await p.locator('.cr-profile').evaluate((el, target) => {
      el.scrollTop = 0;
      if (target) el.querySelector(target)?.scrollIntoView({ block: 'center' });
      return el.scrollWidth - el.clientWidth;
    }, target);
    assert(size < 2, name + ' horizontal scroll ' + size);
    await pause();
    await p.screenshot({ path: join(out, name + '.png') });
  }
  async function enter() {
    await p.goto(base + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 120000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(async () => {
      const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
      window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
    });
    await p.locator('.menu-btn:visible,.cr-profile:visible').first().waitFor();
    if (!(await p.locator('.cr-profile').count())) {
      await p.locator('.menu-btn').first().tap();
      await p.getByRole('menuitem', { name: 'Careers', exact: true }).tap();
    }
    await p.locator('.cr-profile').waitFor();
    if (await btn(/Workshop apprentice/).count()) await tap(/Workshop apprentice/);
    if (!(await p.locator('.ws').count())) await tap('Workshop');
    await p.locator('.ws-picture').waitFor();
  }
  async function travel() {
    const go = p.locator('[data-walk="goal"]');
    if (await go.count()) {
      await go.tap();
      await pause();
      if (await btn('Arrive now').count()) await tap('Arrive now');
    }
  }
  const exact = async (sel, key) =>
    task
      .locator('[' + sel + ']')
      .evaluateAll(
        (nodes, [k, v]) => nodes.findIndex((n) => n.getAttribute(k) === v),
        [sel, String(key)]
      );
  async function action(k, v) {
    const i = await exact(k, v);
    assert(i >= 0, 'Missing ' + k + ' ' + v);
    await task
      .locator('[' + k + ']')
      .nth(i)
      .tap();
  }
  async function next() {
    const d = await model();
    if (!d.run) {
      assert(d.r.last);
      return false;
    }
    await travel();
    if (await btn(/Ready · /).count()) await tap(/Ready · /);
    if (d.label) await action('data-choice', d.label.answer);
    else if (d.desk) await action('data-place', d.desk.playing.hint);
    else await tap('Sign and deliver');
    return true;
  }
  async function finish() {
    for (let i = 0; i < 45; i++) if (!(await next())) return;
    throw Error('Shift did not finish');
  }
  async function nextBook() {
    await tap('Back to the order book');
    await travel();
  }
  const select = async (i) => p.getByLabel('Choose a trade').selectOption(String(i));
  try {
    await enter();
    await shot('01-bakery');
    await tap(/Start chapter 1/);
    await p.keyboard.press('e');
    await pause();
    if (await btn('Arrive now').count()) await tap('Arrive now');
    await shot('02-stock');
    await next();
    await pressPad(2);
    if (await btn('Arrive now').count()) await tap('Arrive now');
    await task.locator('[data-place]').first().waitFor();
    await shot('03-rounds');
    await next();
    const moves = (await model()).desk.log.actions;
    assert.equal(moves.length, 1);
    await tap('Back to story');
    await enter();
    assert.deepEqual((await model()).desk.log.actions, moves);
    await finish();
    await shot('04-commission');
    await nextBook();
    await tap('Two players · pass device');
    await tap(/Start chapter 2/);
    await next();
    while (!(await model()).step.partner) await next();
    await travel();
    await shot('05-coop');
    await finish();
    await nextBook();
    await tap(/Start chapter 3/);
    await finish();
    assert.equal((await model()).r.complete, 3);
    await shot('06-first-ferry');
    assert.deepEqual((await state()).shelf, [0]);
    await p.getByText('Keepsakes · 1/126', { exact: true }).tap();
    await tap('Take off the wall');
    assert.deepEqual((await state()).shelf, []);
    await tap('Hang in the workshop');
    await shot('06-cabinet', '.ws-dossier[open]');
    await p.getByText('Keepsakes · 1/126', { exact: true }).tap();
    await nextBook();
    await tap(/Begin trial/);
    await next();
    await travel();
    await shot('07-trial');
    await finish();
    assert.equal((await model()).r.medal, 3);
    await shot('08-master');
    await nextBook();
    await tap(/Take daily order/);
    await finish();
    assert.equal((await model()).r.visits, 1);
    await tap(/^Skills \(/);
    await tap('Train Endurance');
    await p.locator('[data-node="1"]').tap();
    await tap('Train Endurance');
    await tap('Workshop');
    await select(16);
    await tap('Patterns');
    await shot('09-weaver');
    await select(21);
    await tap('Press work');
    await shot('10-bindery');
    await select(28);
    await tap('Night routes');
    await shot('11-harbour');
    await p.setViewportSize(phone);
    await select(25);
    await tap('Story notes');
    await shot('12-phone');
    await tap(/Start chapter 1/);
    await travel();
    await shot('13-phone-label', '[data-work-task]');
    await next();
    await travel();
    await shot('14-phone-bench', '[data-work-task]');
    await finish();
    await p.setViewportSize({ width: 320, height: 740 });
    await shot('15-small');
    await p.getByLabel('Career page', { exact: true }).selectOption('Orders');
    await tap('Workshop');
    await p.setViewportSize(desktop);
    await select(41);
    await tap('Deliveries');
    await shot('16-dispatch');
    assert.deepEqual(errors, []);
    console.log(
      'Completed Careers in muted Firefox. Bakery master trial, cooperative handover, saved mid-shift, desktop, 390 and 320. ' +
        out
    );
  } catch (e) {
    console.error(errors);
    console.error(
      await p
        .locator('body')
        .innerText()
        .then((t) => t.slice(-720))
        .catch(() => null)
    );
    await p.screenshot({ path: join(out, 'exception.png') }).catch(() => null);
    throw e;
  }
} finally {
  await browser.close();
}
