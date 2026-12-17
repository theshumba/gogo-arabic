// Muted local Firefox only. The opening errand is enabled for the pause
// menu. Everything from there is played through the visible controls.
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { firefox } from '../../silent-firefox.mjs';
import { createServer } from 'vite';
import { key } from '../../../../src/revamp/vault/engine.js';
import { faults, cabinets, byId } from '../../../../src/revamp/vault/faults/cabinet.js';
import { postage } from '../../../../src/revamp/vault/faults/post.js';
import { diagram } from '../../../../src/revamp/vault/faults/instrument.js';
import { guidance } from '../../../../src/revamp/vault/fieldRules.js';
import { walkStep } from '../../../../src/revamp/vault/service.js';

const port = 3198,
  out = '/tmp/gogo-world/last-fault/play/';
await mkdir(out, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-world/last-fault-vite',
  server: { port, host: '127.0.0.1', strictPort: true, hmr: false, watch: null },
  logLevel: 'error',
});
await server.listen();
const browser = await firefox.launch();
const p = await browser.newPage({ hasTouch: true, viewport: { width: 1366, height: 840 } });
p.setDefaultTimeout(9500);
const issues = [];
p.on('pageerror', (e) => issues.push(e.message));
p.on('console', (m) => {
  if (m.type() === 'error') issues.push(m.text().slice(0, 160));
});
await p.addInitScript(() => {
  const input = { axes: [0, 0], buttons: Array.from({ length: 16 }, () => ({ pressed: false })) };
  window.testController = input;
  Object.defineProperty(navigator, 'getGamepads', { value: () => [input] });
});
const button = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
const tap = (name) => button(name).tap();
const state = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k))?.ops, key);
const saved = async () => (await state()).headworks.faults;
const fit = (width, height) => p.setViewportSize({ width, height });
async function open() {
  await p.goto('http://127.0.0.1:' + port + '/play/?quiet&skip-title', {
    waitUntil: 'domcontentloaded',
    timeout: 90000,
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
  if (!(await p.locator('.cis.op').count())) await tap('Headworks');
  await p.evaluate(() => document.fonts.ready);
}
const part = p.locator('.last-fault');
async function snap(name) {
  await part.evaluate((el) => el.scrollIntoView({ block: 'start' }));
  const over = await p.locator('.cis').evaluate((el) => el.scrollWidth - el.clientWidth);
  assert(over < 2, name + ' overflow by ' + over);
  if (await part.locator('canvas').count()) {
    const count = await part.locator('canvas').evaluate((c) => {
      const arr = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
      return new Set(new Uint32Array(arr.buffer)).size;
    });
    assert(count > 20, name + ' painting missing');
  }
  await part.evaluate(async (el) => {
    const words = el.querySelector('.ff-ar');
    if (words) await Promise.all(words.getAnimations({ subtree: true }).map((a) => a.finished));
  });
  await p.screenshot({ path: out + name + '.png' });
}
async function controller(n) {
  for (const pressed of [true, false]) {
    await p.evaluate(
      async ([i, pressed]) => {
        window.testController.buttons[i].pressed = pressed;
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      },
      [n, pressed]
    );
  }
}
async function finish(id, skip = 0) {
  const path = diagram(byId[id]).par;
  for (let i = skip; i < path.length; i++) await p.keyboard.press(String(1 + Number(path[i])));
  await part.getByRole('status').waitFor();
  assert.equal((await saved()).best[id], path);
}
const commands = {
  tap: 'z',
  press: 'x',
  guard: 'c',
  rest: 'r',
  up: 'ArrowUp',
  down: 'ArrowDown',
  left: 'ArrowLeft',
  right: 'ArrowRight',
  crew0: '1',
  crew3: '4',
  ticket0: '1',
  ticket1: '2',
  ticket2: '3',
};
async function crew() {
  for (let i = 0; i < 400; i++) {
    const r = (await state()).headworks.active;
    if (r.done) {
      assert(r.receipt && !r.receipt.short, r.done);
      return;
    }
    const next = guidance(r).action,
      command = commands[next === 'walk' ? walkStep(r) : next];
    assert(command, next);
    await p.keyboard.press(command);
    await p.waitForFunction(
      ([key, t]) => JSON.parse(localStorage.getItem(key)).ops.headworks.active.record !== t,
      [key, r.record]
    );
  }
  throw Error('Crew stalled');
}

try {
  await open();
  await tap('Last fault');
  await snap('01-first');
  await tap('Fold meaning');
  await tap('Show meaning');
  await p.keyboard.press('1');
  await p.keyboard.press('2');
  assert.equal((await saved()).work[0].tape, '01');
  await tap('Book of repairs');
  await p.locator('.ff-catalogue button').nth(1).tap();
  assert.equal((await saved()).open, 10);
  await fit(390, 842);
  await snap('02-dyer');
  await part.locator('.ff-buttons button').first().focus();
  await controller(0);
  assert.equal((await saved()).work[10].tape, '0');
  await open();
  assert.equal((await saved()).open, 10);
  assert.equal((await saved()).work[0].tape, '01');
  await tap('A hint');
  await snap('03-hint');
  await tap('Undo');
  await tap('Reset');
  await p.evaluate(() => document.activeElement?.blur());
  await finish(10);
  await snap('04-service');
  await tap('Read the note');
  const dyer = postage(10);
  await p.keyboard.press(String(1 + ((dyer.right + 1) % 3)));
  assert.equal((await saved()).mail[10], 'clue');
  await open();
  await part.locator('.ff-post u').first().waitFor();
  await snap('04a-underlined');
  await tap('Read in English');
  await part.getByText(dyer.en, { exact: true }).waitFor();
  await tap(dyer.choices[dyer.right]);
  assert.equal((await saved()).mail[10], 'read');
  await p.waitForTimeout(710);
  await snap('04b-guided');
  await tap('Back to the repair');
  assert.equal((await saved()).gold[10], 1);
  assert.equal((await state()).bolts, 1);
  await tap('Book of repairs');
  await fit(320, 680);
  await snap('05-book');
  await p.locator('.ff-selects select').last().selectOption('pair');
  assert.equal(await p.locator('.ff-catalogue button').count(), 0);
  await p.locator('.ff-selects select').last().selectOption('left');
  assert.equal(await p.locator('.ff-catalogue button').count(), 15);
  await p.locator('.ff-catalogue button').first().tap();
  await snap('06-mill');
  await finish(0, 2);
  assert.equal((await state()).bolts, 2);
  await fit(1366, 840);
  await tap('Meet the crew');
  await tap('Begin repair');
  assert.equal((await state()).headworks.active.rebuilt.trained, 1);
  await crew();
  await tap('Take two extra bolts');
  await tap('Revisit last fault');
  await part.getByText('Both parts of this job are done.').waitFor();
  await snap('07-pair');
  await tap('Read the note');
  const miller = postage(0);
  await snap('07a-post');
  await p.keyboard.press(String(1 + miller.right));
  assert.equal((await saved()).mail[0], 'alone');
  await p.waitForTimeout(760);
  await snap('07b-post');
  await tap('Back to the repair');
  await tap('Next fault');
  const next = faults.find((p) => p.id !== 0 && p.id !== 10);
  assert.equal((await saved()).open, next.id);
  for (const [i, rows] of cabinets.entries()) {
    await tap('Book of repairs');
    await p.locator('.ff-selects select').first().selectOption(String(i));
    const n = Number(process.env.GOGO_SAMPLE ?? (i === 5 ? 0 : i));
    const offset = i === 0 ? Math.max(2, n) : n;
    const id = rows[offset].id;
    await p.locator('.ff-catalogue button').nth(offset).tap();
    await snap('08-family-' + i);
    if (id === 5)
      assert.deepEqual(await part.locator('.ff-captions bdi').allTextContents(), [
        'قَ',
        'لَ',
        'مٌ',
      ]);
    await finish(id);
    if (id === 5) await part.locator('.ff-result .ff-type').waitFor();
  }
  if (process.env.GOGO_FAULTS_ALL) {
    const base = await state();
    const before = Object.keys(base.headworks.faults.best).length;
    const left = faults.length - before;
    const order = new Set();
    for (let n = 0; n < left; n++) {
      await tap('Next fault');
      const active = await saved();
      const id = active.open;
      assert(!order.has(id) && !active.best[id]);
      order.add(id);
      if (n % 23 === 0) await fit(n % 2 ? 360 : 1220, n % 2 ? 810 : 760);
      const over = await p.locator('.cis').evaluate((el) => el.scrollWidth - el.clientWidth);
      assert(over <= 1, id + ' overflow ' + over);
      await finish(id);
      if (n % 16 === 15) {
        console.log('Workshop fixes', n + 1 + before);
        await open();
        await part.getByRole('status').waitFor();
        assert.equal((await saved()).open, id);
      }
    }
    const final = await state();
    assert.equal(final.bolts, base.bolts + left);
    assert.equal(Object.keys(final.headworks.faults.gold).length, faults.length);
    await open();
    assert.deepEqual((await saved()).gold, final.headworks.faults.gold);
    await snap('09-finished');
    await tap('Book of repairs');
    await p.locator('.ff-selects select').last().selectOption('gold');
    assert.equal(await p.locator('.ff-catalogue button').count(), 0);
    await p.locator('.ff-selects select').last().selectOption('mail');
    const last = (await saved()).open % 10;
    assert.equal(await p.locator('.ff-catalogue button').count(), last ? 16 : 14);
    await part.locator('.op-line button').first().tap();
    await tap('Read the note');
    if (process.env.GOGO_FAULTS_POST) {
      for (let i = 2; i < faults.length; i++) {
        const c = await saved();
        const card = postage(c.open);
        assert(c.reading && !c.mail[c.open]);
        assert.equal((await part.locator('.ff-post .ff-ar').textContent()).trim(), card.ar);
        await p.keyboard.press(String(card.right + 1));
        assert.equal((await saved()).mail[c.open], 'alone');
        if (i + 1 < faults.length) await tap('Next unread note');
        if (i % 37 === 0) await open();
      }
      await open();
      await part.getByText('Note filed').waitFor();
      assert.equal(Object.keys((await saved()).mail).length, faults.length);
      assert.equal(await button('Next unread note').count(), 0);
      assert.equal((await state()).bolts, final.bolts);
      await snap('10-post');
    }
    await tap('Back to the repair');
  }
  assert.deepEqual(issues, []);
  console.log(
    'Gold, tap, gamepad, private reload, hints, linked crew, ' +
      cabinets.length +
      ' families at 320, 390 and 1366. ' +
      (await part.locator('.ff-note').textContent()).slice(0, 185)
  );
} catch (error) {
  await p.screenshot({ path: out + 'error.png' }).catch(() => {});
  console.error(
    issues,
    (
      await p
        .locator('.cis')
        .innerText({ timeout: 1500 })
        .catch(() => '')
    ).slice(0, 520)
  );
  throw error;
} finally {
  await browser.close();
  await server.close();
}
