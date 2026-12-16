// Only on a local development server in a disposable, muted Firefox profile.
// The errand fact opens the existing pause menu. Every repair, reward,
// inscription and replay below is earned with UI inputs on that profile.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { firefox } from '../silent-firefox.mjs';
import { model } from '../../../src/revamp/vault/coach.js';
import { guidance, location, solution } from '../../../src/revamp/vault/fieldRules.js';
import { walkStep } from '../../../src/revamp/vault/service.js';
import { seal } from '../../../src/revamp/vault/inspections.js';
import { key } from '../../../src/revamp/vault/engine.js';
import { WORDS } from '../../../src/data/opening/learning.js';

const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['localhost', '127.0.0.1'].includes(new URL(root).hostname));
const out = process.env.GOGO_HEADWORKS_PLAY || '/tmp/gogo-headworks-dec/play';
mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const wide = { width: 1440, height: 940 },
    phone = { width: 390, height: 844 };
  const p = await browser.newPage({ viewport: wide, hasTouch: true });
  p.setDefaultTimeout(9000);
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
  const state = async () => (await office()).headworks;
  const run = async () => (await state()).active;
  const waitBeat = (record) =>
    p.waitForFunction(
      ([k, t]) => JSON.parse(localStorage.getItem(k)).ops.headworks.active.record !== t,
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
  const commands = {
    tap: 'z',
    press: 'x',
    rest: 'r',
    guard: 'c',
    up: 'ArrowUp',
    left: 'a',
    right: 'd',
    down: 'ArrowDown',
    crew3: '4',
    crew0: '1',
  };
  async function play(stop = (r) => r.done) {
    for (let k = 0; k < 450; k++) {
      const r = await run();
      if (stop(r)) return r;
      assert(!r.done, r.note);
      const a = guidance(r).action;
      const order = a === 'walk' ? walkStep(r) : a;
      assert(commands[order], order);
      await p.keyboard.press(commands[order]);
      await waitBeat(r.record);
    }
    throw Error('No completion');
  }
  try {
    await open();
    await button('Enter the cistern').waitFor();
    await tap('Headworks');
    await snap('01-board');
    await change('Crew size', 40);
    await tap('Begin repair');
    await snap('02-shifts');
    await p.evaluate(() => {
      window.testController.axes[1] = -1;
    });
    await waitBeat('');
    await p.evaluate(() => {
      window.testController.axes[1] = 0;
    });
    const first = await run();
    assert.equal(first.pos, location(first).pos);
    await controller(9);
    await button('Resume').waitFor();
    await controller(9);
    await button('Pause').waitFor();
    await controller(4);
    await waitBeat(first.record);
    await tap(/^3 · Surveyors/);
    assert.deepEqual((await run()).teamwork, [1]);
    await play((r) => r.phase === 2);
    await tap(/^Request inspection/);
    await play((r) => r.monitor === 'reading');
    await snap('03-ticket');
    const readable = await p
      .locator('.hw-ticket button bdi')
      .first()
      .evaluate((el) => getComputedStyle(el).color === getComputedStyle(el.parentElement).color);
    const contrast = await p
      .locator('.hw-ticket button bdi')
      .first()
      .evaluate((el) => {
        const parent = getComputedStyle(el.parentElement),
          after = getComputedStyle(el).color;
        const luminance = (c) =>
          c
            .match(/\d+/g)
            .map((n) => Number(n) / 255)
            .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
            .reduce((n, v, i) => n + v * [0.2126, 0.7152, 0.0722][i], 0);
        const backdrop = parent.backgroundColor;
        const ratio = (color) => {
          const [d, l] = [luminance(color), luminance(backdrop)].sort((a, b) => a - b);
          return (l + 0.05) / (d + 0.05);
        };
        el.style.color = 'var(--accent-light)';
        const before = getComputedStyle(el).color;
        el.style.color = '';
        return { before, after, backdrop, original: ratio(before), current: ratio(after) };
      });
    console.log(contrast);
    assert(contrast.current >= 4.5);
    assert(readable, 'The Arabic answer needs the same contrast as its button label.');
    const stored = await run();
    await open();
    if (await button('Resume crew').count()) await tap('Resume crew');
    await button('Resume').waitFor();
    assert.equal((await run()).record, stored.record);
    await tap('Resume');
    await p.setViewportSize(phone);
    await snap('04-readable');
    await tap(new RegExp(WORDS[seal(stored).word].ar));
    await snap('05-inspection');
    await play();
    assert.equal((await state()).stamps[0], 2);
    assert.equal((await state()).teams[0], 1);
    await tap('Take two extra bolts');
    const earned = (await office()).bolts;
    await p.setViewportSize(wide);
    await snap('06-restored');
    await tap('Return to board');
    await tap('Archive');
    await tap('Watch replay 1');
    await tap(/3 · Set the main governor/);
    await tap('Next step');
    await snap('07-replay');
    await tap('Back to archive');
    assert.equal((await office()).bolts, earned);
    await tap('Bench');
    await change('Study an instrument', 8);
    await snap('07-bench');
    for (let i = 0; i < 24; i++) {
      const r = model((await state()).school.bench);
      if (r.done) break;
      await p.keyboard.press(commands[solution(r)[0]]);
    }
    await button('Next setting').waitFor();
    await tap('Fair route');
    await waitCanvas();
    await snap('07-canal');
    const chartRect = await p.locator('.op-room').boundingBox();
    await p.touchscreen.tap(
      chartRect.x + chartRect.width * 0.36,
      chartRect.y + chartRect.height * 0.23
    );
    await tap(/^Help /);
    assert.equal((await run()).config.fair.day, 1);
    await play();
    await tap('Return to board');
    await snap('07-water');
    await tap('Championships');
    await snap('08-standings');
    await tap(/^Watch /);
    await tap('Next step');
    await tap('Back to standings');
    await tap('Start heat 1');
    await play();
    assert.equal((await state()).leagues[0].round, 1);
    await snap('09-heat');
    await tap('Take two extra bolts');
    await tap('Return to board');
    await button('Start heat 2').waitFor();
    await tap('District watch');
    await tap(/^Public well/);
    await snap('10-watch');
    await tap('Send 10 people');
    await play();
    await tap('Take two extra bolts');
    await tap('Return to board');
    assert.deepEqual((await state()).events[0], [1]);
    await tap('Repairs');
    await change('Dispatch', 159);
    await change(/^Water route/, 55);
    await change('First layout', 5);
    await change('Crew size', 20);
    await snap('11-crossings');
    await tap('Begin repair');
    await waitCanvas();
    await p.setViewportSize(phone);
    await snap('12-phone');
    const target = location(await run());
    const rect = await p.locator('.op-room').boundingBox();
    await p.touchscreen.tap(
      rect.x + (rect.width * ((target.pos % 27) + 0.5)) / 27,
      rect.y + (rect.height * (Math.floor(target.pos / 27) + 0.5)) / 17
    );
    await waitBeat('');
    await tap('Pause');
    await tap('Resume');
    await tap('Show next move');
    await snap('13-touch');
    await tap('Leave deck');
    await tap('Leave job');
    await p.getByRole('checkbox', { name: 'Calm turns' }).tap();
    await tap('Begin repair');
    await waitBeat('');
    await p.keyboard.press('p');
    await button('Resume').waitFor();
    await p.setViewportSize(wide);
    await snap('14-live');
    await p.keyboard.press('p');
    await button('Pause').waitFor();
    await p.evaluate(() => window.dispatchEvent(new Event('blur')));
    await button('Resume').waitFor();
    await tap('Leave deck');
    await tap('Leave job');
    await p.setViewportSize({ width: 320, height: 742 });
    await snap('15-narrow');
    await tap('Championships');
    await snap('16-narrow-cup');
    assert.deepEqual(errors, []);
    console.log(
      JSON.stringify({
        repairs: (await state()).total,
        league: (await state()).leagues[0].round,
        gold: (await state()).stamps[0],
        earned,
        errors,
        out,
      })
    );
  } catch (e) {
    console.error(errors);
    await p.screenshot({ path: join(out, 'failure.png') });
    throw e;
  }
} finally {
  await browser.close();
}
