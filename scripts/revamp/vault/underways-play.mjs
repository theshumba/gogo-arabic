// Only on a local development server in a disposable, muted Firefox profile.
// The errand fact opens the existing pause menu. The original gate and the first Underways rescue
// are completed with UI inputs on that profile.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { firefox } from '../silent-firefox.mjs';
import { guide } from '../../../src/revamp/vault/underways/journey.js';
import { deck } from '../../../src/revamp/vault/underways/floor.js';
import { message } from '../../../src/revamp/vault/underways/calls.js';
import { sailPlan } from '../../../src/revamp/vault/underways/ferry.js';
import { enter, initial, key, tick, warning } from '../../../src/revamp/vault/engine.js';
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3187';
assert(['localhost', '127.0.0.1'].includes(new URL(root).hostname));
const out = process.env.GOGO_UNDERWAYS_PLAY || '/tmp/gogo-underways/play';
mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const wide = { width: 1440, height: 940 },
    phone = { width: 360, height: 844 };
  const p = await browser.newPage({ viewport: wide, hasTouch: true, reducedMotion: 'reduce' });
  p.setDefaultTimeout(9000);
  await p.route('**/*', (r) =>
    new URL(r.request().url()).origin === new URL(root).origin &&
    r.request().resourceType() !== 'media'
      ? r.continue()
      : r.abort()
  );
  await p.addInitScript(() => localStorage.setItem('gogo-revamp:sound-off', '1'));
  await p.addInitScript(() => {
    const input = { axes: [0, 0], buttons: Array.from({ length: 16 }, () => ({ pressed: false })) };
    window.testController = input;
    Object.defineProperty(navigator, 'getGamepads', { value: () => [input] });
  });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  const button = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => button(name).tap();
  const change = (name, n) =>
    p
      .getByRole('combobox', { name, exact: typeof name === 'string' })
      .first()
      .selectOption(String(n));
  const office = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k))?.ops, key);
  const state = async () => (await office()).underways;
  const run = async () => (await state()).active;
  const waitBeat = (record) =>
    p.waitForFunction(
      ([k, t]) => JSON.parse(localStorage.getItem(k)).ops.underways.active.record !== t,
      [key, record]
    );
  const waitCanvas = () =>
    p.waitForFunction(() => {
      const c = document.querySelector('.op-room');
      return !!c?.getContext('2d').getImageData(1, 1, 1, 1).data[3];
    });
  async function open() {
    await p.goto(root + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 120000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(async () => {
      const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
      window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
      localStorage.setItem('gogo-revamp:sound-off', '1');
    });
    await p.locator('.menu-btn:visible,.cis:visible').first().waitFor();
    if (!(await p.locator('.cis').count())) {
      await p.locator('.menu-btn').first().tap();
      await p.getByRole('menuitem', { name: 'Cisterns', exact: true }).tap();
    }
    await p.locator('.cis').waitFor();
    await p.evaluate(() => document.fonts.ready);
  }
  async function snap(name) {
    if (await p.locator('.op-room').count()) await waitCanvas();
    const overflow = await p.locator('.cis').evaluate((el) => {
      el.scrollTop = 0;
      return el.scrollWidth - el.clientWidth;
    });
    assert(overflow <= 1, name + ' overflow ' + overflow + 'px');
    await p.screenshot({ path: join(out, name + '.png') });
  }
  async function controller(button) {
    await p.evaluate((n) => {
      window.testController.buttons[n].pressed = true;
    }, button);
    await p.evaluate(
      () =>
        new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(true))))
    );
    await p.evaluate((n) => {
      window.testController.buttons[n].pressed = false;
    }, button);
    await p.evaluate(
      () =>
        new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(true))))
    );
  }
  const keys = {
    up: 'ArrowUp',
    left: 'a',
    down: 's',
    right: 'd',
    rest: 'r',
    tap: 'z',
    guard: 'c',
    crew0: '1',
    crew1: '2',
    crew2: '3',
    crew3: '4',
    press: 'x',
  };
  const login = async () => {
    await open();
    await tap('Enter the cistern');
    let game = enter(initial());
    const pulse = async (a) => {
      await p.keyboard.press(a === 'wait' ? 'r' : a === 'press' ? 'x' : keys[a]);
      game = tick(game, a);
      await p.waitForFunction(
        ([k, n]) => JSON.parse(localStorage.getItem(k))?.run?.steps === n,
        [key, game.run.steps]
      );
    };
    const safe = async (a) => {
      if (warning(game).left === 1) await pulse('guard');
      await pulse(a);
    };
    for (let j = 0; j < 3; j++) {
      const r = game.run,
        gate = r.signs.indexOf(r.word);
      for (let y = 0; y < 7; y++) await safe('up');
      if (gate !== 1) for (let x = 0; x < 4; x++) await safe(gate ? 'right' : 'left');
      await safe('up');
      if (j === 2) {
        await safe('down');
        if (gate !== 1) for (let x = 0; x < 4; x++) await safe(gate ? 'left' : 'right');
      }
    }
    for (let j = 0; j < 60 && !game.run.ended; j++)
      await safe(game.run.energy < 4 ? 'wait' : game.run.combo === 2 ? 'press' : 'tap');
    assert.equal(game.run.ended, 'Restored');
    await p.getByText('Restored', { exact: true }).first().waitFor();
    await tap('Choose another route');
  };
  async function solve() {
    for (let n = 0; n < 540; n++) {
      const r = await run();
      if (r.done || r.between) return;
      const a = guide(r).action;
      assert(keys[a], a);
      await p.keyboard.press(keys[a]);
      await waitBeat(r.record);
    }
    throw Error('No finish');
  }
  async function reply() {
    const r = await run();
    await tap('Blue letter');
    await p.waitForFunction(
      ([k, q]) => JSON.parse(localStorage.getItem(k)).ops.underways.active.pos === q,
      [key, deck(r).desk],
      { timeout: 18000 }
    );
    await tap('Read');
    await snap('slip-' + r.phase);
    await tap(new RegExp('^' + (message(r).answer + 1) + ' ·'));
    assert((await run()).aided);
  }
  async function sail() {
    await tap('Launch rescue ferry');
    await snap('launch');
    for (let n = 0; n < 140; n++) {
      const r = await run();
      if (r.ferry.done) {
        await snap('dock');
        await tap('Return to dry land');
        return;
      }
      const a = sailPlan(r).action;
      if (a === 'tap') {
        await tap(r.ferry.load === null ? 'Collect' : 'Land');
        if ((await run()).ferry.load !== null) await snap('passenger');
      } else if (a.startsWith('crew')) {
        await snap('lock');
        await p.locator('.uw-water .op-gauges button').nth(+a.at(-1)).tap();
      } else if (a === 'guard') await tap('Anchor');
      else if (a === 'rest') await tap('Rest');
      else await tap('Row');
      await waitBeat(r.record);
      await p.waitForFunction(
        () =>
          ![...document.querySelectorAll('.uw-water button')].some((n) => n.textContent === 'Stop'),
        null,
        { timeout: 19000 }
      );
    }
    throw Error('Passengers stranded');
  }
  try {
    await login();
    await tap('Crew operations');
    await tap('Underways');
    await snap('lodge');
    await change('Watch', 40);
    await tap('Enter the underways');
    await snap('first-room');
    await controller(15);
    await waitBeat('');
    assert.equal((await run()).pos, deck(await run()).start + 1);
    await reply();
    await solve();
    await snap('gate');
    await p.setViewportSize(phone);
    await sail();
    await tap(/^Enter First fill/);
    await snap('second-room');
    const saved = await run();
    await tap('Save and close');
    await open();
    await tap('Resume crew');
    assert.deepEqual(await run(), saved);
    await tap('Resume');
    await reply();
    await p.setViewportSize(wide);
    await solve();
    await tap(/^Enter The bakers/);
    await reply();
    await snap('boss');
    await solve();
    await tap(/Train apprentices/);
    await snap('finish');
    const s = await office();
    assert.equal(s.underways.total, 1);
    assert.equal(s.underways.family[0], 1);
    assert.equal(s.underways.active.replies, 3);
    assert(s.underways.active.milestones[0].rescue);
    await tap('Back to underways');
    await change(/^Underways/, 4);
    await tap('Enter the underways');
    await snap('clock');
    assert.deepEqual(errors, []);
    console.log(
      JSON.stringify({
        beats: s.underways.active.beats,
        crew: s.underways.active.config.size,
        rescue: s.underways.active.milestones[0].rescue,
        bolts: s.bolts,
        errors,
        out,
      })
    );
  } catch (err) {
    await p.screenshot({ path: join(out, 'problem.png') }).catch(() => {});
    console.error(
      errors,
      await p
        .locator('body')
        .innerText()
        .then((t) => t.slice(-850))
    );
    throw err;
  }
} finally {
  await browser.close();
}
