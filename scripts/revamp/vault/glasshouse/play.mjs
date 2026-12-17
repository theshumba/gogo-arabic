// One disposable traveller. Drive the in-game pace and controls in a
// muted Firefox context, without changing a real save or the system volume.
import { firefox } from '../../silent-firefox.mjs';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { createServer } from 'vite';
import { key } from '../../../../src/revamp/vault/engine.js';
import { openLog } from '../../../../src/revamp/vault/glasshouse/log.js';
import { advice } from '../../../../src/revamp/vault/glasshouse/guide.js';
import { step, phase } from '../../../../src/revamp/vault/glasshouse/round.js';
import { xy, view } from '../../../../src/revamp/vault/glasshouse/sunroom.js';
import { bells } from '../../../../src/revamp/vault/glasshouse/floor.js';
const port = 3197,
  out = '/tmp/gogo-world/glasshouse/play/';
await mkdir(out, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-world/glasshouse-vite',
  server: { host: '127.0.0.1', port, strictPort: true, hmr: false, watch: null },
  logLevel: 'error',
});
await server.listen();
const browser = await firefox.launch();
const p = await browser.newPage({ hasTouch: true, viewport: { width: 1366, height: 814 } });
p.setDefaultTimeout(9100);
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
p.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text().slice(0, 200));
});
await p.addInitScript(() => {
  const pad = { axes: [0, 0], buttons: Array.from({ length: 16 }, () => ({ pressed: false })) };
  window.glassPad = pad;
  Object.defineProperty(navigator, 'getGamepads', { value: () => [pad] });
});
const glass = p.locator('.cis.glass');
const button = (name) => p.getByRole('button', { name, exact: true }).first();
const tap = (name) => button(name).tap();
const fromDisk = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
const book = async () => openLog((await fromDisk()).glasshouse);
const run = async () => (await book()).active?.run;
const fit = (width, height) => p.setViewportSize({ width, height });
async function menu() {
  await p.goto('http://127.0.0.1:' + port + '/play/?quiet&skip-title', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
  await p.evaluate(async () => {
    const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
    window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
  });
  await p.locator('.menu-btn:visible,.cis:visible').first().waitFor();
  if (!(await p.locator('.cis').count())) {
    await p.locator('.menu-btn').first().tap();
    await p.getByRole('menuitem', { name: 'Cisterns', exact: true }).tap();
  }
  if (!(await glass.count())) await tap('Glasshouse');
  await glass.waitFor();
  await p.evaluate(() => document.fonts.ready);
}
async function pad(n) {
  for (const d of [true, false])
    await p.evaluate(
      async ([key, pressed]) => {
        window.glassPad.buttons[key].pressed = pressed;
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(resolve)))
        );
      },
      [n, d]
    );
}
async function aim(n, touch = false) {
  const j = bells.indexOf(n);
  if (j !== -1) {
    const plaque = glass.locator('[data-bell="' + j + '"]');
    return touch ? plaque.tap() : plaque.click();
  }
  const canvas = glass.locator('canvas');
  const [x, y] = xy(n);
  const box = await canvas.boundingBox();
  const position = {
    x: Math.round((x * box.width) / view[0]),
    y: Math.round((y * box.height) / view[1]),
  };
  return touch ? canvas.tap({ position }) : canvas.click({ position });
}
async function snap(name) {
  const extent = await glass.evaluate(async (box) => {
    box.scrollTop = 0;
    const el = box.querySelector('.gl-ar');
    if (el) await Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished));
    const c = box.querySelector('canvas');
    const count = new Set(
      new Uint32Array(c.getContext('2d').getImageData(0, 0, c.width, c.height).data.buffer)
    ).size;
    const words = Array.from(box.querySelectorAll('.gl-sign'), (q) => [
      q.textContent,
      q.scrollWidth - q.clientWidth,
    ]);
    const pad = box.querySelector('.gl-pad');
    return [
      box.scrollWidth - box.clientWidth,
      count,
      Math.max(...words.map((w) => w[1])),
      pad ? pad.getBoundingClientRect().bottom : 0,
      innerHeight,
    ];
  });
  assert(extent[0] < 2, name + ' too wide ' + extent);
  assert(extent[1] > 36, name + ' little colour ' + extent);
  assert(extent[2] < 3, name + ' word wider than plate ' + extent);
  if (name.includes('phone'))
    assert(extent[3] < extent[4], name + ' pad extends below the phone ' + extent);
  await p.screenshot({ path: out + name + '.png' });
}
const codes = {
  right: 'ArrowRight',
  left: 'ArrowLeft',
  up: 'ArrowUp',
  down: 'ArrowDown',
  tap: 'z',
  press: 'x',
  rest: 'r',
  guard: 'c',
  dash: 'Space',
};
async function complete() {
  let state = await run(),
    seen = false;
  assert.equal(state.mode, 0);
  for (let i = 0; i < 300 && !state.done; i++) {
    const { cmd } = advice(state);
    if (phase(state) === 'bells' && !seen) {
      if ([0, 6, 13].includes(state.garden) && !state.edition) await snap('bell-' + state.garden);
      seen = true;
    }
    if (cmd.startsWith('aim@')) await aim(Number(cmd.slice(4)));
    else if (cmd.startsWith('sleeve@')) await p.keyboard.press(String(1 + Number(cmd.at(-1))));
    else {
      assert(codes[cmd], cmd);
      await p.keyboard.press(codes[cmd]);
    }
    state = step(state, cmd);
    if (i % 16 === 0 || state.done) assert.deepEqual(await run(), state);
  }
  assert.equal(state.done, 'restored');
  return state;
}
try {
  await menu();
  await snap('01-intro');
  await tap('Enter the glasshouse');
  await snap('02-before');
  await pad(5);
  assert.equal((await run()).sleeve, 1);
  await pad(0);
  assert.equal(phase(await run()), 'bells');
  await fit(390, 844);
  await snap('03-phone');
  await aim(17, true);
  assert.equal((await run()).aim, 17);
  await aim(36, true);
  assert.equal((await run()).aim, 36);
  await tap('Read in English');
  await snap('04-phone');
  await tap('Tools and keys');
  await snap('05-words');
  const early = await run();
  await menu();
  assert.deepEqual(await run(), early);
  await tap('Resume');
  await tap('Aim with arrows');
  await tap('Right');
  assert.equal((await run()).aim, 37);
  await tap('Aim with arrows');
  await tap('Lock');
  await tap('A clue');
  await fit(320, 695);
  await snap('06-small');
  const count = process.env.GOGO_GLASS_EXTENDED ? 42 : 14;
  for (let i = 0; i < count; i++) {
    const g = i % 14;
    if (i !== 0) {
      await tap('Next room');
      if (i % 5 === 1) await fit(1240, 800);
      if (i % 5 === 3) await fit(375, 820);
      await tap('Enter the glasshouse');
      if (i < 14) await snap('floor-' + i);
    }
    const end = await complete();
    assert.equal(end.garden, g);
    assert.equal(end.edition, Math.floor(i / 14));
    assert.equal((await fromDisk()).ops.bolts, Math.min(14, i + 1) * 2);
    if (i === 0 || i === 13) await snap('07-finish-' + i);
    if (i % 7 === 6) {
      console.log(i + 1, 'shifts');
      await menu();
      assert.equal((await run()).done, 'restored');
    }
  }
  assert.equal(Object.keys((await book()).records).length, count);
  await tap('Choose a room');
  await fit(390, 844);
  await p.getByRole('combobox', { name: 'Room', exact: true }).selectOption('0');
  await p.getByRole('combobox', { name: 'Pace' }).selectOption('2');
  await tap('Enter the glasshouse');
  await tap('Left');
  await tap('Up');
  await tap('Undo');
  await tap('Right');
  await snap('08-plan-phone');
  await menu();
  await tap('Resume');
  assert.deepEqual((await fromDisk()).glasshouse.queue, ['left', 'right']);
  await tap('Play plan');
  await p.waitForFunction(
    (k) => JSON.parse(localStorage.getItem(k)).glasshouse.queue.length === 0,
    key
  );
  assert.equal((await run()).turns, 2);
  await tap('Pause');
  await tap('Leave this shift');
  await tap('End this shift');
  await p.getByRole('combobox', { name: 'Pace' }).selectOption('1');
  await tap('Enter the glasshouse');
  await tap('Heat');
  await tap('Light');
  await button('Ready to ring').waitFor();
  const t = (await run()).turns;
  await p.waitForTimeout(1050);
  assert.equal((await run()).turns, t);
  await snap('09-letter');
  await tap('Ready to ring');
  await p.waitForTimeout(750);
  await p.keyboard.press('p');
  const stopped = (await run()).turns;
  assert(stopped > t);
  await p.waitForTimeout(600);
  assert.equal((await run()).turns, stopped);
  await tap('Save and leave');
  await button('Resume glasshouse').waitFor();
  assert.equal((await fromDisk()).ops.bolts, 28);
  assert.deepEqual(errors, []);
  console.log(
    'Glasshouse',
    count,
    'in one book, controller, repeated pace, pause, custom aim, planning, touch, narrow and wide, no errors.'
  );
} catch (e) {
  await p.screenshot({ path: out + 'error.png' }).catch(() => {});
  console.error(
    errors,
    (
      await p
        .locator('.cis')
        .textContent()
        .catch(() => '')
    )?.slice(0, 500)
  );
  throw e;
} finally {
  await browser.close();
  await server.close();
}
