// Isolate play from live authoring. Only the already-completed errand is supplied.
import { createServer } from 'vite';
import { firefox } from '../silent-firefox.mjs';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { placeCards } from '../../../src/revamp/life/tableCall.js';
import { WORDS } from '../../../src/data/opening/learning.js';
import { joinHousehold } from '../../../src/revamp/household/ledger.js';
import { makeService, readService, nextMove } from '../../../src/revamp/life/windowCook.js';
import { byRecipe } from '../../../src/revamp/life/catalog.js';
import { recipeCost } from '../../../src/revamp/life/cooking.js';

const port = 3190;
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-world/window-study/cache',
  server: { port, strictPort: true, host: '127.0.0.1', hmr: false, watch: null },
  logLevel: 'error',
});
const mouse = process.argv.includes('--mouse');
const dir =
  (process.env.GOGO_SHOTS || '/tmp/gogo-world/window-study/play') + (mouse ? '-mouse' : '');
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

  const read = () =>
    p.evaluate(() => JSON.parse(localStorage.getItem('gogo-revamp:household-v1'))?.farm);
  const shot = async (name) => {
    await p.waitForTimeout(620);
    await p.screenshot({ path: dir + '/' + name + '.png' });
    const wide = await p
      .locator(
        '.hs-page,.hs-window-service,.hs-supper-moves,.hs-supper-screen,.hs-supper-state,.hs-supper-ar'
      )
      .evaluateAll((ns) =>
        ns.map((n) => [n.className, n.scrollWidth - n.clientWidth]).filter(([, v]) => v > 1)
      );
    assert.deepEqual(wide, [], 'Horizontal overflow in ' + name + JSON.stringify(wide));
    console.log(name);
  };
  await entry();
  await tap('Kitchen');
  const search = p.getByRole('searchbox', { name: 'Find a dish or ingredient' });
  const tasks = new Set(),
    navigate = async (w, h) => p.setViewportSize({ width: w, height: h });
  const root = p.locator('.hs-window-service');
  const options = root.locator('[data-move]');
  const picture = root.locator('[data-tile]');
  for (const [index, name] of [
    'Carrot and tomato soup',
    'Onion skillet bread',
    'Date and tahini ice cream',
  ].entries()) {
    const recipe = byRecipe[name],
      board = makeService(recipe);
    const initial = (await read()) || joinHousehold().farm;
    await search.fill(name);
    await p.getByRole('heading', { name, exact: true }).waitFor();
    if (index === 0) await shot('recipe');
    await tap('Cook by the window');
    await root.waitFor();
    const moves = [];
    if (!index) {
      await tap('Show meaning');
      const distractor = board.plan[0].goal.indexOf(0);
      await activate(picture.nth(distractor));
      await p.getByText(/That jar can stay/).waitFor();
      await tap('Hint for one move');
      const m = nextMove(board.plan[0], board.plan[0].start);
      assert.equal(await options.nth(m).getAttribute('data-next'), 'true');
      await activate(picture.nth(m));
      await tap('Undo move');
      await tap('Hint for one move');
      await shot('retry');
    }
    let saved = false;
    for (;;) {
      const { task, value, step, done } = readService(board, moves);
      if (done) break;
      const m = nextMove(task, value);
      await options.nth(m).waitFor();
      if (!tasks.has(task.kind)) {
        tasks.add(task.kind);
        if (!index && step === 1 && !mouse) {
          await navigate(320, 675);
          await shot('narrow');
          await navigate(844, 390);
          await shot('side');
          await navigate(390, 844);
        }
        await shot(task.kind);
      }
      if (!index && step === 2 && !saved) {
        saved = true;
        await tap('Keep and go back');
        assert.deepEqual((await read()).windowDrafts[name].moves, moves);
        await entry();
        if (!(await search.isVisible())) await tap('Kitchen');
        await tap(/^Resume supper · Carrot and tomato soup/);
        await root.waitFor();
        await p.waitForFunction(() => document.fonts.status === 'loaded');
        await p.waitForTimeout(500);
        const missed = await root.evaluate((node) =>
          Array.from(node.querySelectorAll('button'))
            .filter((n) => {
              const b = n.getBoundingClientRect(),
                x = b.x + b.width / 2,
                y = b.y + b.height / 2;
              return (
                !n.closest('details:not([open])') &&
                b.width &&
                b.height &&
                y < innerHeight - 100 &&
                y > 0 &&
                !n.contains(document.elementFromPoint(x, y))
              );
            })
            .map((n) => {
              const b = n.getBoundingClientRect();
              return [
                n.outerHTML.slice(0, 220),
                document
                  .elementFromPoint(b.x + b.width / 2, b.y + b.height / 2)
                  ?.outerHTML?.slice(0, 200),
              ];
            })
        );
        assert.deepEqual(missed, []);
        await tap('Show meaning');
        await shot('resumed');
        assert.equal((await read()).crops.Carrot, initial.crops.Carrot);
      }
      if (moves.length % 4 === 3) {
        await options.first().focus();
        await p.keyboard.press(String((m + 1) % 10));
      } else await activate((moves.length % 2 ? options : picture).nth(m));
      moves.push(m);
      await p.waitForFunction(
        ([name, n]) =>
          JSON.parse(localStorage.getItem('gogo-revamp:household-v1'))?.farm.windowDrafts?.[name]
            ?.moves?.length === n,
        [name, moves.length],
        { timeout: 3500 }
      );
    }
    await shot('ready-' + index);
    const fee = recipeCost(initial.crops, recipe).charge;
    if (index === 2) {
      await tap(/^Serve at home/);
      await button('Clear meal').waitFor();
      const supper = await read();
      assert.equal(supper.lastMeal.plate.style, 'Window kitchen');
      assert.equal(supper.served[name], 1);
      assert.equal(supper.coins, initial.coins - fee);
      assert.equal(supper.windowBests[name], moves.length);
      assert.equal(supper.windowDrafts?.[name], undefined);
      await shot('brought-home');
      const cards = placeCards(recipe, supper.lastMeal.plate);
      for (const id of cards) await tap(WORDS[id].ar);
      await p.getByText(/All three matched/).waitFor();
      await tap('Sit down to eat');
      await button('Save picture').waitFor();
      await shot('at-dinner');
      await tap(/^Back to (editing|walk)/);
      await tap('Kitchen');
      continue;
    }
    await tap(/^Finish supper/);
    await button('Serve or sell').waitFor();
    const finished = await read();
    assert.equal(finished.windowBests[name], moves.length);
    assert.equal(finished.coins, initial.coins - fee);
    assert.equal(finished.dishes[name], 1);
    assert.equal(finished.windowDrafts?.[name], undefined);
    await shot('shelf-' + index);
    await tap('Keep cooking');
    await navigate(1240, 880);
  }
  assert.equal(tasks.size, 10);
  const last = 'Date and tahini ice cream';
  await search.fill(last);
  await tap('Cook by the window');
  await activate(options.nth(makeService(byRecipe[last]).plan[0].goal.indexOf(1)));
  await p.locator('.hs-prep-receipt summary').click();
  await tap('Start the recipe again');
  await tap('Back to recipe');
  await tap('Serve');
  await shot('table');
  assert.deepEqual(errors, []);
  console.log(
    'Three suppers in the same household, ten stations, help, keyboard, retry, resume and serving.',
    mouse ? 'Mouse.' : 'Touch.'
  );
} catch (error) {
  if (p) {
    await p.screenshot({ path: dir + '/failed.png' }).catch(() => {});
    console.error((await p.locator('body').innerText()).slice(-650));
  }
  throw error;
} finally {
  await browser?.close();
  await server.close();
}
