// One disposable local browser. Simulate actual touch entry for every key,
// and use the in-game audio registry, with all speaker output disabled.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { firefox } from '../silent-firefox.mjs';
import { key, isHands, handsCount } from '../../../src/revamp/hands/archive.js';
import { questions } from '../../../src/revamp/hands/questions.js';
import { lessons } from '../../../src/revamp/hands/lessons.js';
import { bare, solutions, spots } from '../../../src/revamp/hands/writing.js';

const url = new URL(process.env.GOGO_BASE_URL || 'http://127.0.0.1:3153');
assert(['127.0.0.1', 'localhost'].includes(url.hostname));
const out = process.env.GOGO_HAND_PLAY || '/tmp/houseproof/hands/play';
mkdirSync(out, { recursive: true });
const filter = process.env.GOGO_HAND_IDS?.split(',');
const script = lessons.filter((l) => !filter || filter.includes(l.id));
assert(script.length);
const desktop = { width: 1330, height: 920 },
  phone = { width: 390, height: 844 },
  small = { width: 320, height: 680 };
let p;
const browser = await firefox.launch();
try {
  p = await browser.newPage({ viewport: desktop, hasTouch: true });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.setDefaultTimeout(7500);
  const pick = (name, id) =>
    p.locator('.hb-panel [data-' + name + (id == null ? '' : '="' + id + '"') + ']').first();
  const tap = (name, id) => pick(name, id).tap();
  const button = (name) =>
    p.locator('.hb-panel').getByRole('button', { name, exact: true }).first();
  const tick = () =>
    p.evaluate(
      () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))
    );
  const pad = async (i) => {
    await p.evaluate((j) => (window.controller.buttons[j].pressed = true), i);
    await tick();
    await p.evaluate((j) => (window.controller.buttons[j].pressed = false), i);
    await tick();
  };
  const save = async () => {
    const saved = await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
    assert(isHands(saved));
    return saved;
  };
  async function shot(name) {
    await tick();
    const overflow = await p.evaluate(() => {
      const panel = document.querySelector('.hb-panel'),
        desk = panel.querySelector('main');
      panel.scrollTop = desk.scrollTop = 0;
      return Math.max(
        ...[panel, desk, ...desk.querySelectorAll('button')].map(
          (el) => el.scrollWidth - el.clientWidth
        )
      );
    });
    assert(overflow <= 1, name + ' overflows by ' + overflow);
    const heading = p.locator('.hb-head > div');
    if (await heading.count())
      assert((await heading.boundingBox()).width >= 92, name + ' compressed header');
    await tick();
    await p.screenshot({ path: join(out, name + '.png') });
    console.log('Proof', name);
  }
  await p.addInitScript(() => {
    window.controller = {
      buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
      axes: [0, 0],
    };
    Object.defineProperty(navigator, 'getGamepads', { value: () => [window.controller] });
    localStorage.setItem('gogo-revamp:sound-off', '1');
  });
  async function enter() {
    await p.goto(url.origin + '/play?skip-title', {
      waitUntil: 'domcontentloaded',
      timeout: 105000,
    });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 65000 });
    await p.evaluate(async () => {
      const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
      window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
    });
    await p.locator('.menu-btn:visible,.hb-panel:visible').first().waitFor({ timeout: 45000 });
    if (!(await p.locator('.hb-panel').count())) {
      await p.locator('.menu-btn').first().tap();
      await p.getByRole('menuitem', { name: 'Letters by hand', exact: true }).tap();
    }
    await p.locator('.hb-panel').waitFor({ timeout: 42000 });
    await p.waitForFunction(
      () =>
        document.querySelector('.hb-art canvas')?.getContext('2d').getImageData(0, 0, 1, 1).data[3]
    );
    await p.evaluate(() => document.fonts.ready);
  }
  async function write(l, w, type = false) {
    if (type) {
      const text = p.locator('.hb-panel input');
      await text.fill(w.ar);
      await text.press('Enter');
    } else {
      for (const c of l.marks ? w.ar : bare(w.ar)) await tap('tile', c);
      await tap('check');
    }
    await pick('next').waitFor();
  }
  async function open(l) {
    if ((await pick('active').getAttribute('data-active')) === l.id) return;
    await tap('lesson-list');
    await tap('page', l.number > 28 ? 4 : Math.floor((l.number - 1) / 8));
    await tap('sheet', l.id);
  }
  await enter();
  console.log('At the board');
  let total = 0;
  for (const l of script) {
    const k = l.number;
    await open(l);
    await p.setViewportSize(k === 1 || k === 7 || k === 24 ? desktop : k % 2 === 0 ? small : phone);
    if (k === 1) {
      await shot('first-look');
      await p.keyboard.press('ArrowRight');
      await pad(15);
      await pad(0);
      assert.equal(await p.locator('[data-card][aria-pressed=true]').count(), 1);
      await p.locator('[data-card][aria-pressed=true]').tap();
      await tap('sort');
      await p.getByText(/^Still /).waitFor();
    }
    if (k === 7) await shot('bread');
    if (k === 18 || k === 36 || k === 29) await shot(l.id + '-slate');
    for (let i = 0; i < 2; i++) {
      for (const j of solutions(l, i)) await tap('card', j);
      await tap('sort');
      await tap('next');
      if (!i && k === 1) {
        const data = await save();
        assert.equal(data.work[l.id], 1);
        await enter();
        await p.getByText('Last six', { exact: true }).waitFor();
      }
    }
    for (let i = 0; i < 2; i++) {
      if (!i && k === 1) {
        await tap('draw');
        const paper = pick('paper');
        await paper.scrollIntoViewIfNeeded();
        await tick();
        const b = await paper.boundingBox();
        await p.touchscreen.tap(b.x + 0.7 * b.width, b.y + 16);
        await tick();
        assert.deepEqual(errors, []);
        assert(
          await paper.evaluate((el) =>
            el
              .getContext('2d')
              .getImageData(0, 0, 640, 196)
              .data.some((v) => v !== 0)
          )
        );
        await button('Compare').tap();
        await shot('paper');
        await button('Undo stroke').tap();
        await tap('draw');
        await tap('tile', l.near[0]);
        await tap('check');
        await p.getByText(/^Compare letter 1/).waitFor();
        await button('Undo').tap();
      }
      if (!i && [10, 29, 31].includes(k)) await shot(l.id + '-copy');
      if (i === 1 && [1, 4, 34].includes(k))
        await p.evaluate(() => localStorage.setItem('gogo-revamp:sound-off', '0'));
      await write(l, l.copy[i], i === 0 && k === 2);
      await tap('next');
    }
    const audible = [1, 4, 34].includes(k);
    if (audible) {
      await tap('hear');
      await p.getByText('Heard the line.', { exact: true }).waitFor({ timeout: 16000 });
      await p.evaluate(() => localStorage.setItem('gogo-revamp:sound-off', '1'));
    } else {
      assert.equal(await pick('hear').count(), 0);
      if ([13, 17, 26].includes(k)) await shot(l.id + '-quiet');
      await tap('caption');
    }
    await write(l, l.listen);
    await tap('next');
    if ([24, 36].includes(k)) {
      if (k === 24) await shot('two-knots');
      const target = k === 24 ? l.racks.flat().find((w) => spots(l, w.ar).length === 2) : l.send;
      for (const i of spots(l, target.ar)) await tap('account', i);
      await tap('count');
    }
    if ([1, 7, 24, 31].includes(k)) {
      await tap('quote');
      await tap('recall', 1);
      await p.getByText(/^Her next word/).waitFor();
      for (let j = 0; j < questions[k - 1][0].split(' ').length; j++) await tap('recall', j);
      await p.getByText(/^You have Najwa/).waitFor();
    }
    if ([7, 15, 35].includes(k)) {
      const other = l.mail.find((w) => w.id !== l.send.id);
      await tap('letter', other.id);
      await p.getByText(l.feedback[other.id], { exact: true }).waitFor();
      await shot(l.id + '-choice');
    }
    await tap('letter', l.send.id);
    await write(l, l.send);
    const data = await save();
    assert.equal(data.work[l.id], audible ? 127 : 63);
    assert.equal(handsCount(data), ++total);
    assert.deepEqual(errors, []);
    console.log(l.id, 'filed');
    if (k === 36) await shot('valley');
    if (l !== script.at(-1)) await tap('next');
  }
  await p.setViewportSize(phone);
  await tap('lesson-list');
  await shot('all-sheets');
  await p.setViewportSize(desktop);
  await tap('page', 4);
  await shot('marks');
  await button('Close').tap();
  await p.locator('.hb-panel').waitFor({ state: 'hidden' });
  assert.deepEqual(errors, []);
  console.log(total, 'sheets filed');
  // Mixed touch and mouse emulation in the same Firefox context can suppress mouse input.
  await p.close();
  p = await browser.newPage({ viewport: desktop });
  p.setDefaultTimeout(7000);
  p.on('pageerror', (e) => errors.push(e.message));
  await p.addInitScript(() => localStorage.setItem('gogo-revamp:sound-off', '1'));
  await p.goto(url.origin + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 100000 });
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 45000 });
  await p.locator('.menu-btn').first().click();
  await p.getByRole('menuitem', { name: 'Letters by hand', exact: true }).click();
  await p.locator('.hb-art button').nth(1).click();
  await pick('draw').click();
  const paper = pick('paper');
  await paper.scrollIntoViewIfNeeded();
  const b = await paper.boundingBox();
  await p.mouse.move(b.x + 0.5 * b.width, b.y + 0.32 * b.height);
  await p.mouse.down();
  await p.mouse.move(b.x + 0.5 * b.width, b.y + 0.64 * b.height, { steps: 20 });
  await p.mouse.up();
  await tick();
  const ink = () =>
    paper.evaluate(
      (el) =>
        el
          .getContext('2d')
          .getImageData(0, 0, 640, 196)
          .data.filter((n, i) => i % 4 === 3 && n > 0).length
    );
  console.log('Mouse pixels', await ink());
  assert((await ink()) > 160);
  await button('Compare').click();
  await shot('handwriting');
  await button('Undo stroke').click();
  assert.equal(await ink(), 0);
  assert.deepEqual(errors, []);
  console.log('Mouse passed');
} catch (e) {
  if (p) await p.screenshot({ path: join(out, 'failure.png'), timeout: 4500 }).catch(() => {});
  throw e;
} finally {
  await browser.close();
}
