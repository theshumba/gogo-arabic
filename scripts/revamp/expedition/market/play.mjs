// Play through the real expedition panel in a disposable, quiet profile.
import { firefox } from '../../silent-firefox.mjs';
import { createServer } from 'vite';
import { mkdir } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { saveKey, initial, worlds } from '../../../../src/revamp/expedition/routes.js';
import { market, register } from '../../../../src/revamp/expedition/market/year.js';
import { desk } from '../../../../src/revamp/expedition/market/machines.js';
import { center } from '../../../../src/revamp/expedition/market/plans.js';
const out = '/tmp/gogo-world/year/play/',
  port = 3198;
await mkdir(out, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-world/year/server',
  logLevel: 'error',
  server: { host: '127.0.0.1', port, strictPort: true, hmr: false, watch: null },
});
await server.listen();
const browser = await firefox.launch();
const p = await browser.newPage({
  viewport: { width: 1366, height: 876 },
  hasTouch: true,
  reducedMotion: 'reduce',
});
const origin = 'http://127.0.0.1:' + port;
p.setDefaultTimeout(8000);
await p.route('**/*', (r) =>
  new URL(r.request().url()).origin === origin && r.request().resourceType() !== 'media'
    ? r.continue()
    : r.abort()
);
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
p.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text().slice(0, 230));
});
const root = p.locator('.ex-atlas');
const select = (name) =>
  root.getByRole('button', { name, exact: typeof name === 'string' }).first();
const tap = (name) => select(name).tap();
const fit = (width, height) => p.setViewportSize({ width, height });
const state = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), saveKey);
const info = async () => market(await state());
const wait = () =>
  p.waitForFunction(() => {
    const el = document.querySelector('.ym-street');
    return el?.getContext('2d').getImageData(5, 12, 1, 1).data[3] > 0;
  });
async function open() {
  await p.goto(origin + '/play/?quiet&skip-title', {
    waitUntil: 'domcontentloaded',
    timeout: 55000,
  });
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 45000 });
  await p.evaluate(async () => {
    const s = await import('/src/store/slices/openingSlice.js');
    window.__gogoRevamp.store.dispatch(s.setOpeningFact('errand'));
  });
  await p.locator('.menu-btn:visible,.ex-atlas:visible').first().waitFor();
  if (!(await root.count())) {
    await p.locator('.menu-btn').tap();
    await p.getByRole('menuitem', { name: 'Expeditions', exact: true }).tap();
  }
  await root.waitFor();
  await tap('Quarter');
  if (!(await root.locator('.ym-market').count())) await tap('Year market');
  await wait();
  await p.evaluate(() => document.fonts.ready);
}
async function shot(name, f = '.ym-market') {
  const [extra, clip] = await root.evaluate((node, f) => {
    const target = node.querySelector(f);
    target.scrollIntoView({ block: 'start' });
    for (const a of node.getAnimations({ subtree: true }))
      if (a.animationName === 'ym-say') a.finish();
    const container = node.querySelector('.ex-scroll');
    return [
      container.scrollWidth - container.clientWidth,
      Array.from(
        node.querySelectorAll('.ym-market button,.ym-market select,.ym-line,.ym-short,.ym-hardware')
      )
        .filter((c) => c.clientWidth && c.scrollWidth > c.clientWidth + 3)
        .map((c) => c.innerText.slice(0, 50)),
    ];
  }, f);
  await p.screenshot({ path: out + name + '.png' });
  assert(extra < 2, name + ' overflow ' + extra);
  assert.deepEqual(clip, [], name + ' clipped ' + clip.join(', '));
}
async function step(i, physical = false) {
  const m = await info(),
    at = m.board.stations[i],
    canvas = root.locator('.ym-street');
  if (physical) {
    await canvas.scrollIntoViewIfNeeded();
    const r = await canvas.boundingBox(),
      xy = center(at.n);
    await p.touchscreen.tap(r.x + (r.width * xy[0]) / 432, r.y + (r.height * xy[1]) / 272);
  } else if (await root.locator('[data-stop="' + i + '"]').count())
    await root.locator('[data-stop="' + i + '"]').tap();
  else await root.getByRole('combobox', { name: 'Walk around the market' }).selectOption(String(i));
  await p.waitForFunction(
    ([k, id, n]) => JSON.parse(localStorage.getItem(k)).year.towns[id]?.pos === n,
    [saveKey, m.id, at.n],
    { timeout: 13000 }
  );
  assert.equal((await info()).here?.id, i);
}
async function job(teach = false) {
  const { order, c, s } = await info();
  for (let i = 0; i < 2; i++) {
    await step(order.stations[i], teach && i === 0);
    if (teach && i === 0) await p.keyboard.press('e');
    else await root.locator('[data-act=take]').tap();
    assert.equal((await info()).job.stage, i + 1);
  }
  await step(1);
  await root.locator('.ym-machine').waitFor();
  const solve = desk(c, s, '').solution;
  if (teach) {
    await tap('Next move');
    await root.locator('[data-lever="' + solve[0] + '"]').tap();
    const before = await state();
    await open();
    assert.deepEqual(await state(), before);
    await tap('Undo');
    assert.equal((await info()).job.log, '');
  }
  await shot('desk-' + c + '-' + s, '.ym-machine');
  for (const move of solve) await root.locator('[data-lever="' + move + '"]').tap();
  assert.equal((await info()).job.stage, 3);
}
try {
  await open();
  await shot('open');
  await p.keyboard.press('ArrowLeft');
  assert.equal((await info()).pos, (await info()).board.start - 1);
  await p.keyboard.press('ArrowRight');
  await tap('Read in English');
  await step(2);
  await tap(/^Ask here/);
  await root.locator('.ym-correction').waitFor();
  await job(true);
  await tap('Hidden word');
  const right = (await info()).plates.right;
  await step(5 + ((right + 1) % 3));
  await tap(/^Show the keeper/);
  await root.locator('.ym-correction').waitFor();
  await fit(320, 750);
  await shot('phone', '.ym-message');
  await step(5 + right, true);
  await tap(/^Show the keeper/);
  assert.equal((await info()).data.found, true);
  await shot('stamp', '.ym-message');
  await tap('My stamps');
  await shot('book', '.ym-ledger');
  await tap('Close stamps');
  await tap('Seasonal job');
  for (let i = 1; i <= 3; i++) {
    await tap(/^Rest \d+ day/);
    assert.equal((await info()).s, i);
    await job();
  }
  assert.equal((await info()).bits, 15);
  assert.equal((await state()).fares, 8);
  await fit(1366, 876);
  await shot('winter');
  await tap('Back to quarter');
  await tap('Year market');
  assert.equal((await info()).board.restored, true);
  console.log('Orchard year, readback and stamp complete');
  for (let c = 1; c < 12; c++) {
    const world = worlds[25 * c + ((c * 3) % 25)];
    await p.evaluate(
      ([k, site, turn]) => {
        const st = JSON.parse(localStorage.getItem(k));
        localStorage.setItem(k, JSON.stringify({ ...st, site, turn }));
      },
      [saveKey, world.sites[0].id, (c % 4) * 6]
    );
    await fit(...(c % 3 === 1 ? [320, 758] : c % 3 === 2 ? [819, 866] : [1366, 876]));
    await open();
    await job();
    console.log('Market', c, 'complete');
  }
  // Reopen in the regular movement setting. Switch controllers while the
  // market is displayed, then cross the street by tapping the actual door.
  await p.emulateMedia({ reducedMotion: 'no-preference' });
  await open();
  await p.evaluate(() => {
    const pad = {
      connected: true,
      buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
      axes: [0, 0],
    };
    window.marketPad = pad;
    Object.defineProperty(navigator, 'getGamepads', { configurable: true, value: () => [pad] });
    window.dispatchEvent(new Event('gamepadconnected'));
  });
  await root.locator('.ym-market[data-gamepad]').waitFor();
  const beforePad = (await info()).pos;
  await p.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            window.marketPad.buttons[15].pressed = true;
            requestAnimationFrame(() =>
              requestAnimationFrame(() => {
                window.marketPad.buttons[15].pressed = false;
                resolve();
              })
            );
          })
        )
      )
  );
  await p.waitForFunction(
    ([k, id, n]) => JSON.parse(localStorage.getItem(k)).year.towns[id]?.pos === n,
    [saveKey, (await info()).id, beforePad + 1]
  );
  await tap('Hidden word');
  await step(6, true);
  await shot('walk');
  console.log('Step on a simulated pad and walk to the centre bridge');
  const list = register(await state());
  assert.equal(list.finished.length, 15);
  assert.equal(list.discovered.length, 1);
  assert.equal(list.cleared.length, 14);
  assert.equal(list.read.length, 0);
  assert.equal((await state()).samples, initial().samples + 1);
  assert.deepEqual(errors, []);
} catch (e) {
  console.log(errors.slice(0, 6), (await p.locator('body').innerText()).slice(-490));
  await p.screenshot({ path: out + 'failure.png' });
  throw e;
} finally {
  await browser.close();
  await server.close();
}
