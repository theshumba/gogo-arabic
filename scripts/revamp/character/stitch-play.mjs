// A disposable pre-loom wardrobe with one short route already completed.
// All readings, stitches, signatures and changes of dress happen in play.
import { createServer } from 'vite';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { firefox } from '../silent-firefox.mjs';
import { WORDS } from '../../../src/data/opening/learning.js';
import { key } from '../../../src/revamp/character/profile.js';
import { order, nextPull, master } from '../../../src/revamp/character/thread/loom.js';
import { visit } from '../../../src/revamp/character/thread/friends.js';
import { makers } from '../../../src/revamp/character/thread/makers.js';

const port = 3198,
  base = 'http://127.0.0.1:' + port;
const out = process.env.GOGO_CHARACTER_PROOF || '/tmp/gogo-cloth-dec/live';
mkdirSync(out, { recursive: true });
const wide = { width: 1360, height: 930 },
  phone = { width: 390, height: 844 },
  tiny = { width: 320, height: 690 };
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-cloth-dec/vite-loom',
  server: { port, strictPort: true, host: '127.0.0.1', hmr: false },
  logLevel: 'error',
});
let browser;
try {
  await server.listen();
  browser = await firefox.launch();
  const p = await browser.newPage({ viewport: wide, hasTouch: true });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.setDefaultTimeout(6500);
  await p.addInitScript((k) => {
    localStorage.setItem('gogo-revamp:sound-off', '1');
    localStorage.setItem(
      'gogo-revamp:settings',
      JSON.stringify({ reducedMotion: !localStorage.getItem(k) })
    );
    if (!localStorage.getItem(k))
      localStorage.setItem(
        k,
        JSON.stringify({
          origin: 7,
          fit: { body: 1, head: 0, height: 2, support: 0, gesture: 3 },
          scores: { 7: 35 },
        })
      );
    window.demoPad = {
      connected: true,
      buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
      axes: [0, 0],
    };
    Object.defineProperty(navigator, 'getGamepads', { value: () => [window.demoPad] });
  }, key);
  const state = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
  const press = (name) =>
    p
      .getByRole('button', { name, exact: typeof name === 'string' })
      .first()
      .tap();
  const shot = async (name, scroll = true) => {
    if (scroll)
      await p.locator('.wc').evaluate((el) => {
        el.scrollTop = 0;
      });
    await p.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    );
    const overflow = await p.locator('.wc').evaluate((el) => el.scrollWidth - el.clientWidth);
    await p.screenshot({ path: join(out, name + '.png') });
    assert(overflow <= 1, name + ' overflowed ' + overflow);
    assert.deepEqual(errors, []);
  };
  const boot = async () => {
    await p.goto(base + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 90000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(() => document.fonts.ready);
    await open();
  };
  const open = async () => {
    await p.keyboard.press('Escape');
    await p.getByRole('menuitem', { name: 'Wardrobe', exact: true }).tap();
    await p.locator('.wc').waitFor();
  };
  const card = (word) =>
    p.locator('.wc-thread-labels button').filter({ hasText: word }).first().tap();
  const answer = async () => {
    const active = (await state()).sewing.active,
      word = WORDS[order(active)[active.labels]];
    await card(master(active) && active.labels !== 1 ? word.en : word.ar);
  };
  const select = (label, n) =>
    p.getByRole('combobox', { name: label }).first().selectOption(String(n));
  async function play() {
    await boot();
    await press('Loom');
    await shot('01-first-visit');
    await press(new RegExp(makers[7].jobs[0].task));
    const wrong = p.locator('.wc-thread-labels button').filter({ hasNotText: WORDS.shiraa.ar });
    await wrong.first().tap();
    assert((await state()).sewing.active.assisted);
    await press('Show meanings');
    await shot('02-meanings');
    await answer();
    await press('Close');
    await p.locator('.wc').waitFor({ state: 'hidden' });
    await open();
    await press('Resume weaving');
    assert.equal((await state()).sewing.active.labels, 1);
    await p.setViewportSize(phone);
    await shot('03-label-phone');
    await answer();
    await answer();
    await p.setViewportSize(wide);
    await shot('04-full-sail');
    const canvas = p.locator('.wc-shuttle');
    await canvas.focus();
    await p.keyboard.press('ArrowDown');
    await p.getByRole('button', { name: 'Row 3 matched', pressed: true }).waitFor();
    await p.keyboard.press('ArrowUp');
    await p.evaluate(() => {
      window.demoPad.buttons[14].pressed = true;
    });
    try {
      await p.waitForFunction(
        (k) => JSON.parse(localStorage.getItem(k)).sewing.active.moves > 0,
        key
      );
    } finally {
      await p.evaluate(() => {
        window.demoPad.buttons[14].pressed = false;
      });
    }
    while ((await state()).sewing.active.moves > 0) await press('Undo pull');
    await p.setViewportSize(tiny);
    await shot('05-cloth-tiny');
    const rect = await canvas.boundingBox();
    await canvas.tap({ position: { x: (rect.width * 158) / 216, y: (rect.height * 56) / 128 } });
    await press('Bind this hem');
    await p.setViewportSize(phone);
    await shot('06-reply-phone');
    await press('Try the full look');
    assert.equal((await state()).fit.signature, 0);
    await p.setViewportSize(wide);
    await shot('07-hem');
    await press('Wear and greet');
    await p.locator('.wc').waitFor({ state: 'hidden' });
    await p.waitForFunction(
      () => window.__gogoRevamp?.scene()?.player?.texture?.key === 'wardrobe-walker'
    );
    await p.screenshot({ path: join(out, '08-outside.png') });
    const npcSheets = await p.evaluate(() =>
      window.__gogoRevamp.scene().people.map((person) => person.sprite.texture.key)
    );
    assert(npcSheets.every((sheet) => sheet === 'cast'));
    await p.keyboard.press('ArrowLeft');
    const saved = await state();
    assert.equal(saved.fit.signature, 8);
    assert.equal(saved.fit.gesture, 20);
    await open();
    await press('Harbour');
    await press('Start commission');
    await press(/Greet/);
    await shot('09-maker');
    const tag = visit(saved, 7);
    await card(WORDS[tag.word].ar);
    assert.equal((await state()).work.seals, 1 << 7);
    await shot('10-signed');
    await press('Pause');
    await press('Loom');
    await press('Weave the reverse');
    await answer();
    await answer();
    await answer();
    await shot('11-reverse');
    for (let n = 0; n < 21; n++) {
      const cue = nextPull((await state()).sewing.active);
      if (!cue) break;
      await canvas.focus();
      await p.getByRole('button', { name: new RegExp('Row ' + (cue.row + 1) + ' ') }).tap();
      await canvas.focus();
      await p.keyboard.press(cue.move < 0 ? 'ArrowLeft' : 'ArrowRight');
    }
    await press('Bind this hem');
    await press('Rosewood silk');
    await press('Try this hem');
    await press('Wear outfit');
    assert.equal((await state()).fit.reverse, 1);
    assert.equal((await state()).fit.spool, 1);
    await boot();
    await press('Loom');
    await shot('12-notebook');
    await p.locator('.wc-thread-notes summary').tap();
    await p.locator('.wc-thread-index').scrollIntoViewIfNeeded();
    await shot('12a-samples', false);
    await p.locator('.wc-thread-notes summary').tap();
    await select('Choose a pattern', 21);
    await press(new RegExp(makers[21].jobs[0].task));
    await answer();
    await answer();
    await answer();
    await p.setViewportSize(phone);
    await shot('13-loom-phone');
    await p.setViewportSize(wide);
    await shot('14-open');
    await press('Guide me');
    await press('Slide left');
    await press('Undo pull');
    await press('Set aside');
    await press('Keep weaving');
    await press('Mirror');
    await select(/Mobility aids/, 11);
    await select(/Overwrap/, 5);
    await select(/Shoulder drape/, 4);
    await select(/At your side/, 3);
    await press('Walk');
    await shot('15-walker');
    await p.setViewportSize(tiny);
    await shot('16-walker-tiny');
    assert.equal((await state()).work.active.id, 7);
    assert.deepEqual(errors, []);
    console.log(
      'Loom, both harbour pilot sides, maker recognition, drawer recovery, touch, keyboard and gamepad passed'
    );
  }
  try {
    await play();
  } catch (error) {
    console.error(
      await p
        .locator('.wc')
        .textContent({ timeout: 800 })
        .catch(() => null),
      errors
    );
    await p.screenshot({ path: join(out, 'error.png') });
    throw error;
  }
} finally {
  try {
    await browser?.close();
  } finally {
    await server.close();
  }
}
