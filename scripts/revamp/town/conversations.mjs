// Disposable, silent, loopback-only. The one shortcut unlocks the Town panel.
// Household, day transitions, introductions and stories use ordinary buttons.
import { createServer } from 'vite';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { firefox } from '../silent-firefox.mjs';
import { WORDS } from '../../../src/data/opening/learning.js';
import { neighbours } from '../../../src/revamp/town/town.js';
import { desk, circle, openPages } from '../../../src/revamp/town/table/table.js';
import { draft, bound, suggestions } from '../../../src/revamp/town/table/shared.js';
import { returnLine } from '../../../src/revamp/town/table/returns.js';
import { voice } from '../../../src/revamp/town/table/voices.js';
import { bookKey } from '../../../src/revamp/household/ledger.js';
const port = 3198;
const base = 'http://127.0.0.1:' + port;
const out = process.env.GOGO_TALK_PROOF || '/tmp/gogo-town-dec/live';
const wide = { width: 1360, height: 920 },
  phone = { width: 390, height: 844 },
  tiny = { width: 320, height: 690 };
mkdirSync(out, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-town-dec/test-vite',
  server: { port, strictPort: true, hmr: false, host: '127.0.0.1' },
  logLevel: 'error',
});
let browser;
try {
  await server.listen();
  browser = await firefox.launch();
  const p = await browser.newPage({ viewport: wide, hasTouch: true });
  const errors = [];
  p.on('pageerror', (err) => errors.push(err.message));
  p.setDefaultTimeout(7000);
  const button = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => button(name).tap();
  const word = (id) =>
    p.locator('.ts-speaker-cards button').filter({ hasText: WORDS[id].ar }).first().tap();
  const ledger = () => p.evaluate((key) => JSON.parse(localStorage.getItem(key)), bookKey);
  const state = async () => (await ledger()).town;
  const key = (k) => p.keyboard.press(k);
  const picture = async (name, skipCanvas = false) => {
    await p.locator('.ts-book').evaluate((el) => {
      el.scrollTop = 0;
    });
    if (!skipCanvas)
      await p.waitForFunction(() => {
        const el = document.querySelector('.ts-talk canvas');
        return el && el.getContext('2d')?.getImageData(el.width / 2, el.height / 2, 1, 1).data[3];
      });
    await p.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    );
    const diff = await p.locator('.ts-book').evaluate((el) => el.scrollWidth - el.clientWidth);
    await p.screenshot({ path: join(out, name + '.png') });
    assert(diff <= 1, name + ' overflowed by ' + diff);
  };
  async function launch() {
    await p.goto(base + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 90000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(async () => {
      const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
      window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
      localStorage.setItem('gogo-revamp:sound-off', '1');
    });
    await p.locator('.menu-btn:visible,.ts-book:visible').first().waitFor();
    if (!(await p.locator('.ts-book').count())) {
      await p.locator('.menu-btn').first().tap();
      await p.getByRole('menuitem', { name: 'Town square', exact: true }).tap();
    }
    await p.evaluate(() => document.fonts.ready);
    if (!(await button('Sit and talk').count())) await tap('Visit');
  }
  async function hear(d, way) {
    await tap(d.voice.question);
    await tap(way ? /Meet family/ : /Meet a neighbour/);
    await tap('Keep a word from this story');
    await word(d.voice.word);
  }
  async function play() {
    await launch();
    await tap('Sit and talk');
    const first = desk(await state());
    assert.equal(first.p.id, 0);
    await picture('01-rana');
    await tap(first.voice.question);
    await picture('02-answer');
    await tap(/Meet family/);
    const porch = p.locator('.ts-porch');
    const bounds = await porch.boundingBox();
    await porch.tap({ position: { x: bounds.width * 0.5, y: (bounds.height * 91) / 160 } });
    await p.setViewportSize(phone);
    await button('Show meanings').waitFor();
    const wrong = p.locator('.ts-speaker-cards button').first();
    if (!(await wrong.textContent()).includes(WORDS[first.voice.word].ar)) await wrong.tap();
    await tap('Show meanings');
    await picture('03-word-phone');
    await word(first.voice.word);
    assert.equal(desk(await state()).n.marked, 0);
    await tap(/^Send a birthday card/);
    assert.equal((await state()).friends[first.p.id].cardMemory, 0);
    await key('3');
    const { guests, story } = first.c;
    await tap(new RegExp('Invite ' + guests[0].name));
    await picture('04-guest-phone');
    await tap(new RegExp('Invite ' + guests[1].name));
    await word(story.paths[1].word);
    await p.setViewportSize(tiny);
    await picture('05-reply-tiny');
    await word(story.paths[0].word);
    await p.setViewportSize(wide);
    await picture('06-both');
    await tap(story.paths[1].action);
    assert.equal(circle(await state()).phase, 'tomorrow');
    await key('2');
    await tap('Write a shared page');
    await picture('07-book');
    await tap('Next');
    await tap('Previous');
    const second = suggestions(await state())[0];
    await tap('Write with ' + second.name);
    assert.equal(draft(await state()).partner, second.id);
    await p.evaluate(async () => {
      const { writeSettings } = await import('/src/revamp/shell/settings.js');
      writeSettings({ reducedMotion: true });
    });
    await tap('Walk to ' + second.name);
    if (await button('Walk there').count()) await tap('Walk there');
    await button('Sit and talk').waitFor({ timeout: 22000 });
    await picture('08-visit', true);
    await tap('Sit and talk');
    const speaker = desk(await state());
    assert.equal(speaker.p.id, second.id);
    await hear(speaker, 0);
    await tap('Continue the shared page');
    await p.setViewportSize(phone);
    await picture('09-words-phone');
    await word(first.voice.word);
    assert.equal(draft(await state()).mask, 1);
    await tap('Leave table');
    await launch();
    await tap('Continue the shared page');
    await word(voice(second).word);
    await tap(new RegExp(second.name + ' first'));
    assert.equal(bound(await state(), 0).first, 1);
    await picture('10-finished-phone');
    await p.setViewportSize(wide);
    await picture('11-finished');
    await tap('Back to table');
    await tap('Leave table');
    await tap('Next day');
    const fresh = await ledger();
    assert.equal(fresh.farm.day, 2);
    assert.equal(fresh.town.day, 1);
    assert(openPages(fresh.town).due.includes(first.p.id));
    await tap(/^Waiting at a table/);
    await word(first.voice.word);
    assert.equal(desk(await state()).n.joined, 1);
    await picture('12-family');
    await key('3');
    await tap('See what changed');
    assert.equal(circle(await state()).current.finished, 1);
    await picture('13-ending');
    await tap(/^Notebook/);
    await tap(/Lanes · 1/);
    await picture('14-lanes');
    await tap(new RegExp(story.title));
    await key('2');
    const next = desk(await state()).guest.id;
    await tap('Sit with ' + neighbours[next].name);
    assert.equal((await state()).id, next);
    await p.setViewportSize(phone);
    await picture('15-new-person');
    await tap('Leave table');
    await tap('Post');
    await p.getByText(returnLine(first.p), { exact: false }).first().waitFor();
    await tap('Keep note');
    await picture('16-letter', true);
    assert.equal((await state()).friends[first.p.id].read, 0);
    assert.deepEqual(errors, []);
    console.log(
      'Played introductions, both speakers, lane result, cross-town walk, shared pages, interrupted save and day change.'
    );
  }
  try {
    await play();
  } catch (err) {
    console.error(
      'Conversation failed',
      errors,
      (await p.locator('body').innerText()).slice(-1200)
    );
    await p.screenshot({ path: join(out, 'where.png') });
    throw err;
  }
} finally {
  try {
    await browser?.close();
  } finally {
    await server.close();
  }
}
