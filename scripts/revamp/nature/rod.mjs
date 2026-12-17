// The menu entry is the only opening fixture. Fish, decisions, tide changes,
// kit, the record and the resumed line all travel through the game controls.
import { createServer } from 'vite';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { firefox } from '../silent-firefox.mjs';
import { storageKey, fresh } from '../../../src/revamp/nature/field.js';
import { forecast, pulse, span } from '../../../src/revamp/nature/shore/line.js';
const port = 3188,
  dir = process.env.GOGO_ROD_PROOF || '/tmp/gogo-rod/play';
mkdirSync(dir, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-rod/vite',
  server: { host: '127.0.0.1', port, strictPort: true, hmr: false, watch: null },
  logLevel: 'error',
});
let browser;
try {
  await server.listen();
  browser = await firefox.launch();
  const p = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 844 } });
  const errors = [];
  p.setDefaultTimeout(6500);
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('request', (req) => {
    if (req.url().includes('/voices/')) errors.push('Unexpected voice');
  });
  const btn = (name) => p.getByRole('button', { name, exact: true }).first();
  const tap = (name) => btn(name).tap();
  const read = async () =>
    (await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), storageKey)) ?? fresh();
  const fit = async () =>
    assert(await p.locator('.fg-book').evaluate((el) => el.scrollWidth - el.clientWidth < 2));
  const image = async (key) => {
    await fit();
    await p.screenshot({ path: dir + '/' + key + '.png' });
  };
  const enter = async () => {
    await p.goto('http://127.0.0.1:' + port + '/play?quiet&skip-title', { timeout: 60000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(async () => {
      const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
      window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
    });
    await p.locator('.menu-btn:visible, .fg-book:visible').first().waitFor();
    if (!(await p.locator('.fg-book').count())) {
      await p.locator('.menu-btn').first().tap();
      await p.getByRole('menuitem', { name: 'Field guide', exact: true }).tap();
    }
    await btn('Shore').waitFor();
    await p.evaluate(() => document.fonts.ready);
  };
  const aim = async (n) => {
    const slider = p.getByRole('slider', { name: 'Cast position' });
    await slider.focus();
    await slider.press('Home');
    for (let i = 0; i < Math.floor(n / 10); i++) await slider.press('PageUp');
    const now = Number(await slider.inputValue());
    for (let i = 0; i < Math.abs(n - now); i++)
      await slider.press(now > n ? 'ArrowLeft' : 'ArrowRight');
    assert.equal(+(await slider.inputValue()), n);
  };
  const cast = async () => {
    const v = forecast(await read());
    await tap('Fish with a rod');
    const meter = p.getByRole('slider', { name: 'Cast position' });
    const start = await meter.inputValue();
    const pier = p.locator('.fg-pier');
    const box = await pier.boundingBox();
    await pier.tap({ position: { x: box.width * 0.3, y: box.height / 2 } });
    assert.notEqual(start, await meter.inputValue());
    await aim(v.centre - v.drift);
    await image('aim-' + v.site);
    await tap('Cast line');
    await btn('Pause').waitFor();
    return v;
  };
  const choose = async (v) => {
    const pending = (await read()).reserve.lineCast.m;
    const cue = pulse(v, pending.ticks);
    await tap(cue.cue);
  };
  try {
    await enter();
    await p.waitForTimeout(350);
    await image('shore');
    await p.getByLabel('Calm mode').check();
    const v = await cast();
    await choose(v);
    await image('pressure');
    await p.setViewportSize({ width: 844, height: 390 });
    await image('landscape');
    await p.setViewportSize({ width: 390, height: 844 });
    await tap('Pause');
    await tap('Keep for later');
    await btn('Resume line').waitFor();
    const saved = (await read()).reserve.lineCast;
    assert.equal(saved.m.ticks, span);
    await enter();
    await tap('Resume line');
    await btn('Carry on').waitFor();
    await image('resume');
    assert.deepEqual((await read()).reserve.lineCast, saved);
    await tap('Carry on');
    await p.setViewportSize({ width: 320, height: 700 });
    await image('smallest');
    for (let i = 0; i < 18 && (await btn('Pause').count()); i++) await choose(v);
    await btn('Fish with a rod').waitFor();
    const first = await read();
    assert(first.guide[v.id]?.rod.clean);
    assert(first.tank.includes(v.id));
    await image('released');
    await p.locator('.fp-records summary').tap();
    await btn('Track again').waitFor();
    await btn('Track again').scrollIntoViewIfNeeded();
    await image('book');
    await tap('Track again');
    await aim(100);
    await tap('Cast line');
    await p
      .getByText(/outside the ring/)
      .first()
      .waitFor();
    assert.equal((await read()).turn, 2);
    await p.setViewportSize({ width: 1270, height: 880 });
    const select = async (name, i) =>
      p.getByRole('combobox', { name, exact: true }).first().selectOption(String(i));
    for (const i of [1, 2, 3, 4, 5]) {
      await select('Station', i);
      await select('Rod', i % 4);
      await select('Bait', (i + 1) % 4);
      await select('Tackle', i % 5);
      await p.getByLabel('Calm mode').check();
      const here = await cast();
      for (let j = 0; j < 18 && (await btn('Pause').count()); j++) await choose(here);
      assert((await read()).guide[here.id].rod.trophy);
    }
    await p.locator('.fp-future summary').tap();
    await tap('Stay with this fish');
    const follow = (await read()).target;
    assert(Number.isInteger(follow));
    await btn('Next tide').tap();
    await fit();
    assert.equal(forecast(await read()).id, follow);
    await image('calendar');
    await tap('Cast net');
    await tap('Lift net');
    await btn('Fish with a rod').waitFor();
    await tap('Start contest');
    assert.equal(await btn('Fish with a rod').count(), 0);
    await tap('Leave contest');
    await p.getByLabel('Calm mode').uncheck();
    const moving = await cast();
    await p.keyboard.press('Digit' + (pulse(moving, 0).index + 1));
    await p.waitForTimeout(840);
    await p.keyboard.press('p');
    await btn('Carry on').waitFor();
    const at = (await read()).reserve.lineCast.m.ticks;
    assert(at > 0);
    await p.waitForTimeout(250);
    assert.equal((await read()).reserve.lineCast.m.ticks, at);
    await image('moving-pause');
    await tap('Withdraw line');
    assert.equal((await read()).reserve.lineCast, null);
    await p.evaluate(() => {
      window.pad = {
        connected: true,
        buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
      };
      Object.defineProperty(navigator, 'getGamepads', { value: () => [window.pad] });
    });
    await p.getByLabel('Calm mode').check();
    const measure = forecast(await read());
    await tap('Fish with a rod');
    await aim(measure.centre - measure.drift);
    const press = async (i) => {
      for (const pressed of [true, false]) {
        await p.evaluate(
          ([n, held]) => {
            window.pad.buttons[n].pressed = held;
          },
          [i, pressed]
        );
        await p.evaluate(
          () =>
            new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(() => ok(true))))
        );
      }
    };
    await press(0);
    await btn('Pause').waitFor();
    for (let i = 0; i < 16 && (await btn('Pause').count()); i++) {
      const state = (await read()).reserve.lineCast.m;
      await press([0, 2, 1][pulse(measure, state.ticks).index]);
    }
    await btn('Fish with a rod').waitFor();
    assert((await read()).guide[measure.id].rod.trophy);
    await p.getByLabel('Calm mode').uncheck();
    const active = await cast();
    const t = Date.now();
    while ((await btn('Pause').count()) && Date.now() - t < 35000) {
      const line = (await read()).reserve.lineCast;
      if (!line) break;
      const state = pulse(active, line.m.ticks);
      await p.keyboard.press('Digit' + (state.index + 1));
      await p.waitForTimeout(90);
    }
    await btn('Fish with a rod').waitFor();
    assert.equal((await read()).guide[active.id].rod.last.turn, Number(active.stamp.split('.')[0]));
    await image('realtime');
    assert.deepEqual(errors, []);
    console.log('Six stations, release, timing, records, net and resume passed');
  } catch (e) {
    console.error(errors, (await p.locator('body').innerText()).slice(-900));
    await p.screenshot({ path: dir + '/problem.png' });
    throw e;
  }
} finally {
  await browser?.close();
  await server.close();
}
