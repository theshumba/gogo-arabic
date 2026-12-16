// Real UI, on the local development server only. The disposable profile
// has the errand fact so it can open Careers. Arabic practice runs entirely through the UI. No user storage is read.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { firefox } from '../silent-firefox.mjs';
import { key, restore } from '../../../src/revamp/careers/work.js';
import { requestView, wordsOf } from '../../../src/revamp/careers/requests/desk.js';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['localhost', '127.0.0.1'].includes(new URL(base).hostname));
const out = process.env.GOGO_CAREERS_PLAY || '/tmp/gogo-requests/play';
mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const desktop = { width: 1366, height: 940 };
  const phone = { width: 390, height: 844 };
  const p = await browser.newPage({ viewport: desktop, hasTouch: true });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.setDefaultTimeout(6500);
  await p.addInitScript(() => {
    const controller = {
      buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
      axes: [0, 0],
    };
    window.demoPad = controller;
    Object.defineProperty(navigator, 'getGamepads', { value: () => [controller] });
    localStorage.setItem('gogo-revamp:sound-off', '1');
  });
  const pause = () =>
    p.evaluate(
      () =>
        new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(true))))
    );
  async function pressPad(b) {
    await p.evaluate((n) => {
      window.demoPad.buttons[n].pressed = true;
    }, b);
    await pause();
    await p.evaluate((n) => {
      window.demoPad.buttons[n].pressed = false;
    }, b);
    await pause();
  }
  const btn = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => btn(name).tap();
  const state = async () => restore(await p.evaluate((k) => localStorage.getItem(k), key));
  const model = async () => requestView(await state());
  async function shot(name, target) {
    await p.locator('.ws-picture canvas').first().waitFor();
    await p.waitForFunction(
      () =>
        document.querySelector('.ws-picture canvas')?.getContext('2d').getImageData(0, 0, 1, 1)
          .data[3]
    );
    await p.evaluate(() => document.fonts.ready);
    const size = await p.locator('.cr-profile').evaluate((el, target) => {
      el.scrollTop = 0;
      if (target) el.querySelector(target)?.scrollIntoView({ block: 'start' });
      return el.scrollWidth - el.clientWidth;
    }, target);
    assert(size < 2, name + ' horizontal scroll ' + size);
    await pause();
    await p.waitForTimeout(820);
    await p.screenshot({ path: join(out, name + '.png') });
  }
  async function enter() {
    await p.goto(base + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 120000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(async () => {
      const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
      window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
    });
    await p.locator('.menu-btn:visible,.cr-profile:visible').first().waitFor({ timeout: 45000 });
    if (!(await p.locator('.cr-profile').count())) {
      await p.locator('.menu-btn').first().tap();
      await p.getByRole('menuitem', { name: 'Careers', exact: true }).tap();
    }
    await p.locator('.cr-profile').waitFor({ timeout: 45000 });
    if (await btn(/Workshop apprentice/).count()) await tap(/Workshop apprentice/);
    if (!(await p.locator('.ws').count())) await tap('Workshop');
    await p.locator('.ws-picture').waitFor();
  }
  async function travel() {
    const go = p.locator('[data-walk="goal"]');
    if (await go.count()) {
      await go.tap();
      await pause();
      if (await btn('Arrive now').count())
        await btn('Arrive now')
          .tap({ timeout: 600 })
          .catch(() => {});
      await go.waitFor({ state: 'detached' });
    }
  }

  const press = (key, value) => p.locator('[data-' + key + '="' + value + '"]').tap();
  async function sendByHand() {
    const view = await model();
    await tap('Type in Arabic');
    const input = p.getByLabel('Write in Arabic');
    await input.fill('Not to be saved.');
    await tap('Fold reply');
    assert(!(await p.evaluate((k) => localStorage.getItem(k), key)).includes('Not to be saved.'));
    await input.fill(view.branch.write.ar.replace(/[\u064b-\u0652\u0670]/gu, ''));
    await input.press('Enter');
    assert.equal((await model()).step, 4);
    await travel();
    await tap('Send to ' + view.request.client);
    assert.equal((await model()).step, 5);
  }
  try {
    await enter();
    await tap(/Arabic at work/);
    assert.equal((await model()).request.id, 'WRK-BAK-1');
    await shot('bakery', '.ws-picture');
    await tap('Hide readings');
    await press('question', 1);
    await tap('Show readings');
    await tap(/Prepare at/);
    await shot('ribbon', '.ws-picture');
    await travel();
    await tap('Show model');
    await press('tile', 0);
    await tap('Word hint');
    await shot('writing', '.ws-picture');
    await enter();
    assert.deepEqual((await model()).entry.cards, [0]);
    const phrase = (await model()).branch.write;
    await press('tile', 2);
    await tap('Word hint');
    await tap(/Lift word 2/);
    for (let i = 1; i < wordsOf(phrase).length; i++) await press('tile', i);
    await tap('Fold reply');
    await travel();
    await tap('Send to Salim');
    await p.locator('[data-shelf="WRK-BAK-1"]').waitFor();
    await shot('soup', '.ws-picture');
    await tap('Visit the cook');
    await travel();
    await press('recall', 0);
    assert.equal((await model()).step, 6);
    await press('recall', 1);
    assert.equal((await model()).revisits, 1);
    await shot('cook', '.ws-picture');
    await tap('Back to workshop');
    assert.equal((await state()).career, 0);
    await p.locator('.ws-map summary').tap();
    await tap(/^Partner/);
    await p.locator('.ws-map summary').tap();
    await p.locator('.rq-station summary').first().tap();
    await p.locator('.rq-station .rq-reply').nth(1).tap();
    assert.equal((await model()).revisits, 1);
    await shot('pinned', '.rq-station');
    await tap('All requests');
    await p.getByLabel('Request group').selectOption('Folded notes');
    await press('brief', 'WRK-BIN-1');
    await p.setViewportSize({ width: 320, height: 690 });
    await shot('note-phone', '.ws-picture');
    await p.locator('.ws-picture').focus();
    await p.keyboard.press('e');
    await btn('Unfold the note').waitFor();
    await tap('Unfold the note');
    await shot('book-phone', '.ws-paper');
    await press('question', 0);
    await tap('Ask something else');
    await press('question', 1);
    await tap(/Prepare at/);
    await travel();
    await shot('word-phone', '.ws-paper');
    await sendByHand();
    await p.setViewportSize(phone);
    await tap('All requests');
    await p.getByLabel('Request group').selectOption('Journeys');
    await press('brief', 'JOU-LIB-5');
    await shot('road-phone', '.ws-picture');
    await travel();
    await tap('Unfold the note');
    await press('question', 1);
    await tap(/Prepare at/);
    await travel();
    await press('stop', 2);
    assert.equal((await model()).entry.progress, 0);
    await press('stop', 1);
    await shot('between-phone', '.ws-picture');
    await travel();
    await shot('path-phone', '.ws-paper');
    await enter();
    assert.equal((await model()).entry.progress, 1);
    await press('stop', 0);
    await travel();
    await press('stop', 2);
    await travel();
    await sendByHand();
    await tap(/^Visit the /);
    await p.locator('.ws-picture').focus();
    await pressPad(0);
    await p.locator('[data-recall="0"]').waitFor();
    await press('recall', (await model()).request.echo.question);
    assert.equal((await model()).revisits, 2);
    await shot('visit-phone', '.ws-paper');
    assert.equal((await model()).committed, 3);
    await tap('All requests');
    await p.getByLabel('Find a request').fill('Same doorstep');
    await press('brief', 'WRK-BAK-3');
    await travel();
    await press('question', 1);
    await tap(/Prepare at/);
    await travel();
    await press('stop', 2);
    assert.equal((await model()).entry.progress, 0);
    await press('stop', 1);
    await travel();
    await p.setViewportSize({ width: 320, height: 690 });
    const longest = (await model()).branch.write;
    for (let i = 0; i < wordsOf(longest).length; i++) await press('tile', i);
    await shot('guest-phone', '.ws-paper');
    await tap('Fold reply');
    await travel();
    await tap('Edit reply');
    await travel();
    assert.equal((await model()).entry.cards.length, wordsOf(longest).length);
    await tap('Fold reply');
    await travel();
    await tap('Send to Hind');
    assert.equal((await model()).committed, 4);
    await shot('receipt-phone', '.ws-paper');
    await p.setViewportSize(phone);
    for (const [id, term, choice, name] of [
      ['WRK-POT-7', 'Before the kiln', 0, 'nur'],
      ['WRK-BIN-5', 'Bookbinder', 1, 'index'],
      ['WRK-GUI-8', 'Guide', 1, 'spring'],
      ['WRK-JOI-4', 'Carpenter', 0, 'cradle'],
      ['WRK-GRO-2', 'Where the keys go', 0, 'keys'],
      ['WRK-FIS-4', 'Grocer', 1, 'net'],
      ['WRK-WEA-1', 'A road on the loom', 1, 'weave'],
    ]) {
      await tap('All requests');
      await p.getByLabel('Find a request').fill(term);
      for (let n = 0; n < 8 && !(await p.locator('[data-brief="' + id + '"]').count()); n++)
        await tap('Next');
      await press('brief', id);
      await travel();
      if ((await model()).step === 0) await tap('Unfold the note');
      await press('question', choice);
      await tap(/Prepare at/);
      await travel();
      const check = (await model()).request.check;
      for (const i of check.sequence) {
        await press('stop', i);
        if (id === 'WRK-POT-7' && i === 2) await shot('spelling-phone', '.ws-paper');
      }
      await travel();
      await sendByHand();
      await p.locator('[data-shelf="' + id + '"]').waitFor();
      await shot(name + '-phone', '.ws-paper');
    }
    assert.equal((await model()).committed, 11);
    for (const [id, title, choice, remember, name] of [
      ['JOU-LIB-2', 'One story per book', 0, 1, 'memory'],
      ['JOU-PAL-2', 'One mark above the door', 1, 0, 'marks'],
      ['JOU-CST-4', 'A pocket full of sentences', 1, null, 'shore'],
    ]) {
      await tap('All requests');
      await p.getByLabel('Find a request').fill(title);
      await press('brief', id);
      await travel();
      if (remember !== null) {
        const note = p.locator('.rq-visit .rq-station').first();
        await note.locator('summary').first().tap();
        await note.locator('.rq-reply').nth(remember).tap();
        await note.getByText('Read again', { exact: true }).waitFor();
        await shot(name + '-phone', '.rq-station');
        await note.locator('summary').first().tap();
      }
      await press('question', choice);
      await tap(/Prepare at/);
      for (const i of (await model()).request.check.sequence) {
        await travel();
        if (id === 'JOU-PAL-2' && i === 2) await shot('two-readings', '.ws-paper');
        if (id === 'JOU-PAL-2' && i === 2) {
          await tap('Write from memory');
          const input = p.getByLabel('Enter the Arabic');
          await input.fill('كتب');
          await input.press('Enter');
          await p.getByText(/Two entries use the same letters/).waitFor();
          assert.equal((await model()).entry.progress, 0);
          await shot('vowel-phone', '.ws-paper');
          await input.fill('كَتب');
          await tap('Record entry');
        } else await press('stop', i);
      }
      await travel();
      await sendByHand();
      await p.locator('[data-shelf="' + id + '"]').waitFor();
      if (remember === null) await shot(name + '-phone', '.ws-paper');
    }
    assert.equal((await model()).committed, 14);
    await tap('All requests');
    await p.getByLabel('Request group').selectOption('Hearings');
    await p.getByLabel('Find a request').fill('The blank page');
    await press('brief', 'PET-PAL-6');
    await travel();
    await press('question', 1);
    await tap(/Prepare at/);
    await travel();
    await tap('Hide readings');
    await press('stop', 2);
    await enter();
    await travel();
    assert.equal((await model()).entry.progress, 1);
    await p.getByText(/^Earlier answers/).tap();
    await shot('testimony', '.ws-paper');
    await p.getByText(/^Earlier answers/).tap();
    await tap('Show readings');
    await tap('Write from memory');
    const written = p.getByLabel('Enter the Arabic');
    await written.fill('No names on this form');
    await tap('Record entry');
    assert.equal((await model()).entry.progress, 1);
    assert(
      !(await p.evaluate((k) => localStorage.getItem(k), key)).includes('No names on this form')
    );
    await written.fill('نسخة من السجل');
    await written.press('Enter');
    await travel();
    await press('stop', 1);
    await travel();
    await p
      .getByText(/^Read the record/)
      .first()
      .tap();
    await shot('record', '.rq-visit .rq-review');
    await p
      .getByText(/^Read the record/)
      .first()
      .tap();
    await sendByHand();
    await p.locator('[data-shelf="PET-PAL-6"]').waitFor();
    await p.setViewportSize({ width: 320, height: 690 });
    await tap('All requests');
    await p.getByLabel('Request group').selectOption('Related work');
    await p.getByLabel('Find a request').fill('No name in the corner');
    await press('brief', 'PET-PAL-3');
    await travel();
    await press('question', 1);
    await tap(/Prepare at/);
    await travel();
    await press('stop', 0);
    assert.equal((await model()).entry.progress, 0);
    await press('stop', 1);
    await shot('hearing', '.ws-paper');
    await press('stop', 2);
    await travel();
    await sendByHand();
    await tap('All requests');
    await p.setViewportSize(phone);
    await p.getByLabel('Find a request').fill('The first place in the yard');
    await press('brief', 'PET-MKT-3');
    await travel();
    await press('question', 0);
    await tap(/Prepare at/);
    for (const i of [2, 0, 1]) {
      await travel();
      if (i === 1) await shot('turns', '.ws-paper');
      await press('stop', i);
    }
    await travel();
    await sendByHand();
    await p.getByText(/^Related work ·/).tap();
    const next = p.locator('[data-related]').first();
    assert((await next.count()) > 0);
    const destination = await next.getAttribute('data-related');
    await next.tap();
    await travel();
    assert.equal((await model()).request.id, destination);
    await p.locator('.rq-station').first().waitFor();
    assert.equal((await model()).committed, 17);
    await tap('All requests');
    await p.getByLabel('Request group').selectOption('Letters');
    await p.getByLabel('Find a request').fill('The empty hook');
    await press('brief', 'SCR-OAS-01');
    await travel();
    await press('question', 1);
    await tap(/Prepare at/);
    await travel();
    const letter = (await model()).branch.write;
    for (let i = 0; i < wordsOf(letter).length; i++) await press('tile', i);
    await tap('Fold reply');
    await travel();
    await press('closing', 0);
    await press('closing', 0);
    assert.equal((await model()).entry.closing, undefined);
    await press('closing', 1);
    await enter();
    await travel();
    await shot('postscript', '.ws-paper');
    assert.equal((await model()).entry.closing, 1);
    await tap('Edit reply');
    await travel();
    await tap('Fold reply');
    await travel();
    await press('closing', 0);
    await tap('Send to Salim');
    await shot('posted', '.ws-paper');
    assert.equal((await model()).entry.closing, 0);
    assert.equal((await model()).committed, 18);
    await p.setViewportSize(desktop);
    await tap('All requests');
    await p.getByLabel('Request group').selectOption('Answered');
    await shot('shelves', '.ws-picture');
    await p.getByLabel('Find a request').fill(phrase.ar.replace(/[\u064b-\u0652\u0670]/gu, ''));
    assert.equal(await p.locator('[data-brief]').count(), 1);
    await shot('word-search', '.ws-picture');
    await press('brief', 'WRK-BAK-1');
    await travel();
    assert.equal((await model()).step, 7);
    await tap('Back to workshop');
    assert.equal((await state()).career, 0);
    assert.deepEqual(errors, []);
    console.log(
      '18 sent, one closing edited, 2 recalled, 2 memories, 3 hearings, linked work, ambiguous vowels, quiet, typing, tiles, keyboard, controller, touch, four reloads, 320/390/1366, no page errors'
    );
  } catch (err) {
    await p.screenshot({ path: join(out, 'issue.png') });
    console.log('Errors', errors);
    throw err;
  }
} finally {
  await browser.close();
}
