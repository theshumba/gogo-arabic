// Isolate play from live authoring. Only the already-completed errand is supplied.
import { createServer } from 'vite';
import { firefox } from '../silent-firefox.mjs';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { newFarm } from '../../../src/revamp/life/farm.js';
import { request, sample, finishLabel, titles } from '../../../src/revamp/life/fieldPaths.js';
import { walks } from '../../../src/revamp/life/fieldMarks.js';
import { activeFields } from '../../../src/revamp/life/seasonWork.js';

const port = 3189;
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-world/farmers/cache',
  server: { port, strictPort: true, host: '127.0.0.1', hmr: false, watch: null },
  logLevel: 'error',
});
const mouse = process.argv.includes('--mouse');
const dir = (process.env.GOGO_SHOTS || '/tmp/gogo-world/farmers/play') + (mouse ? '-mouse' : '');
mkdirSync(dir, { recursive: true });
let browser, p;
try {
  await server.listen();
  browser = await firefox.launch();
  const errors = [];
  p = await browser.newPage({ hasTouch: !mouse, viewport: { width: 1300, height: 858 } });
  p.on('pageerror', (e) => errors.push(e.message));
  p.setDefaultTimeout(12000);
  const entry = async () => {
    await p.goto('http://127.0.0.1:' + port + '/play?skip-title&quiet', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(async () => {
      const { store } = window.__gogoRevamp;
      const { restoreJourney } = await import('/src/store/slices/openingSlice.js');
      const state = store.getState().opening;
      store.dispatch(
        restoreJourney({ ...state, facts: { ...state.facts, metMum: true, errand: true } })
      );
    });
    await p.waitForTimeout(800);
    if (!(await p.locator('.hs-page').isVisible())) {
      await tap('Menu');
      await activate(p.getByRole('menuitem', { name: 'Homestead' }));
    }
    await p.locator('.hs-page').waitFor({ timeout: 40000 });
    await p.evaluate(() => document.fonts.ready);
  };
  const button = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const activate = (locator) => (mouse ? locator.click() : locator.tap());
  const tap = (name) => activate(button(name));
  const tile = (i) => p.locator('.hs-grove-grid button').nth(i);
  const read = () =>
    p.evaluate(() => JSON.parse(localStorage.getItem('gogo-revamp:household-v1'))?.farm);
  const shot = async (name) => {
    await p.waitForTimeout(620);
    await p.screenshot({ path: dir + '/' + name + '.png' });
    const wide = await p
      .locator('.hs-page,.hs-grove-board,.hs-line-task,.hs-line-actions,.hs-line-ar,.hs-line-menu')
      .evaluateAll((ns) =>
        ns.map((n) => [n.className, n.scrollWidth - n.clientWidth]).filter(([, v]) => v > 1)
      );
    assert.deepEqual(wide, [], 'Horizontal overflow in ' + name + JSON.stringify(wide));
    console.log(name);
  };
  await entry();
  await shot('existing');
  await tap('Walk the rows');
  await shot('start');
  const resize = (width, height) => p.setViewportSize({ width, height });
  const select = (place) => p.getByRole('combobox', { name: 'Walk in' }).selectOption(place);
  const narrow = async (s) => {
    for (const [w, h] of [
      [844, 390],
      [320, 642],
      [390, 844],
    ]) {
      await resize(w, h);
      await p.locator('.hs-page').evaluate((n) => (n.scrollTop = 0));
      await shot(s + '-' + w);
    }
  };
  for (const place of activeFields) {
    await select(place);
    for (const kind of walks) {
      await tap(titles[kind]);
      const f = (await read()) || newFarm();
      let q = request(f, place, kind);
      if (q.missing) {
        assert.equal(place, 'Pasture');
        for (const supply of ['Hive', 'Garden flowers']) {
          assert.equal(q.supply, supply);
          await p.getByText(q.missing, { exact: true }).waitFor();
          await shot('empty-' + supply.replace(' ', '-'));
          await tap('Find ' + supply.toLowerCase());
          await tap(supply);
          await tap('Walk the rows');
          await tap(titles[kind]);
          q = request(await read(), place, kind);
        }
        assert.ok(q.path);
      }
      const line = q.path;
      const first = place === 'Garden';
      if (first && kind === 'water') {
        await tap('Show meaning');
        await tap('Mark the spot');
        await activate(tile(19));
        await p
          .getByText(/one step at a time, across/)
          .first()
          .waitFor();
        await tap('Hint for one step');
        await shot('water-hint');
        await activate(tile(line[1]));
        await tap('Step back');
        await activate(tile(line[1]));
        await tap('Start again');
      }
      if (first && kind === 'bloom') {
        await tap('Show meaning');
        await tap('Mark the spot');
        await narrow('flowers');
      }
      if (kind === 'water') {
        await tile(q.start).focus();
        for (let j = 1; j < line.length; j++)
          await p.keyboard.press(
            { '-5': 'ArrowUp', 5: 'ArrowDown', '-1': 'ArrowLeft', 1: 'ArrowRight' }[
              String(line[j] - line[j - 1])
            ]
          );
      } else if (mouse && place === 'Orchards') {
        await p.locator('.hs-grove-grid').scrollIntoViewIfNeeded();
        const centre = async (i) => {
          const r = await tile(i).boundingBox();
          return [r.x + r.width / 2, r.y + r.height / 2];
        };
        await p.mouse.move(...(await centre(q.start)));
        await p.mouse.down();
        for (const i of line.slice(1)) await p.mouse.move(...(await centre(i)), { steps: 5 });
        await p.mouse.up();
      } else for (const i of line.slice(1)) await activate(tile(i));
      if (kind === 'patrol') {
        const s = sample(q);
        await tap(s.choices.find((a) => a.n !== s.correct).name);
        assert.equal(await button(finishLabel[kind]).isDisabled(), true);
        await tap(s.choices.find((a) => a.n === s.correct).name);
        if (first) {
          await button(finishLabel[kind]).scrollIntoViewIfNeeded();
          await shot('inspect');
          await resize(1300, 858);
        }
      }
      await shot(place + '-' + kind);
      await tap(finishLabel[kind]);
      await button(/^Visit /).waitFor();
      const actual = (await read()).fieldPaths?.[place]?.[kind];
      assert.deepEqual(actual?.path, line);
      if (first && kind === 'water') {
        await tap('Undo');
        assert.equal((await read()).fieldPaths?.Garden?.water, undefined);
        const cur = await tile(line[0]).getAttribute('aria-current');
        assert.equal(cur, 'step');
        for (const i of line.slice(1)) await activate(tile(i));
        await tap('Send the water');
      }
    }
  }
  const prior = await read();
  await entry();
  await tap('Walk the rows');
  assert.deepEqual((await read()).fieldPaths, prior.fieldPaths);
  await shot('reopened');
  await tap('Rest a day');
  assert.equal((await read()).fieldPaths, undefined);
  assert.equal((await read()).day, 2);
  await tap('Undo');
  assert.deepEqual((await read()).fieldPaths, prior.fieldPaths);
  await p.keyboard.press('Escape');
  await button('Walk the rows').waitFor();
  await tap('Water');
  await shot('water-map');
  await tap('Bees');
  await shot('bee-map');
  await tap('Pests');
  await shot('pest-map');
  assert.deepEqual(errors, []);
  console.log(
    'All twelve field paths including building a ranch hive, undo, day, keyboard, reopening, maps and ' +
      (mouse ? 'desktop drag.' : 'touch.')
  );
} catch (error) {
  if (p) {
    await p.screenshot({ path: dir + '/failed.png' }).catch(() => {});
    console.error((await p.locator('body').innerText()).slice(-540));
  }
  throw error;
} finally {
  await browser?.close();
  await server.close();
}
