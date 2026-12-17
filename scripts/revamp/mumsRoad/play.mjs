// Only runs in fresh muted Firefox contexts against a local server. The
// trial journey, end-of-story facts and writing room's final commission
// are fixtures. Mum's kitchen starts with no record.
import { rehearsal } from './rounds.mjs';
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { passTrials } from '../trial-fixture.mjs';
import { WORLDS, OASIS_AND_LIBRARY } from '../worlds.mjs';
import { firefox } from '../silent-firefox.mjs';
import { key, isMumsRoad } from '../../../src/revamp/mumsRoad/archive.js';
import { key as writer, isWriters } from '../../../src/revamp/writers/archive.js';
import { sitting, copyText } from '../../../src/revamp/mumsRoad/road.js';
import { stories, catalogue } from '../../../src/revamp/mumsRoad/stories.js';
import { script, plainWords } from '../../../src/revamp/mumsRoad/script.js';
import { tests } from '../../../src/revamp/mumsRoad/pieces.js';
import { accountById } from '../../../src/revamp/mumsRoad/accounts/index.js';
import { report, wordsAt } from '../../../src/revamp/mumsRoad/witness.js';
import { leafText, quoted } from '../../../src/revamp/mumsRoad/page.js';
import { games } from '../../../src/revamp/mumsRoad/games.js';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3153';
assert(['localhost', '127.0.0.1'].includes(new URL(base).hostname));
const out = process.env.GOGO_MUM_PLAY || '/tmp/houseproof/mumsRoad/play';
mkdirSync(out, { recursive: true });
const work = {
  v: 1,
  work: 'PRO-12',
  mode: 'read',
  cursor: 19,
  files: { 'PRO-12': { bound: Array.from({ length: 20 }, () => [0, 1]) } },
};
assert(isWriters(work));
const browser = await firefox.launch();
const story = stories[0];
const plain = (ar) => ar.replace(/[\u064b-\u0652\u0670]/gu, '');
const desktop = { width: 1366, height: 940 },
  phone = { width: 390, height: 844 },
  small = { width: 320, height: 690 };
let p;
try {
  p = await browser.newPage({ viewport: desktop, hasTouch: true, acceptDownloads: true });
  p.setDefaultTimeout(6500);
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  const tick = () =>
    p.evaluate(
      () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(true))))
    );
  const button = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => button(name).tap();
  const d = (name, k) =>
    p.locator('[data-' + name + (k === undefined ? '' : '="' + k + '"') + ']').first();
  const choose = (name, k) => d(name, k).tap();
  const get = (k) => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), k);
  async function record() {
    const raw = await get(key);
    assert(isMumsRoad(raw));
    return sitting(raw);
  }
  async function pad(i) {
    await p.evaluate((j) => (window.fakePad.buttons[j].pressed = true), i);
    await tick();
    await p.evaluate((j) => (window.fakePad.buttons[j].pressed = false), i);
    await tick();
  }
  async function shot(name) {
    const width = await p.evaluate(() => {
      const panel = document.querySelector('.mr-panel'),
        sheet = panel.querySelector('main');
      panel.scrollTop = sheet.scrollTop = 0;
      return Math.max(panel.scrollWidth - panel.clientWidth, sheet.scrollWidth - sheet.clientWidth);
    });
    assert(width <= 1, name + ' overflow ' + width);
    await tick();
    await p.screenshot({ path: join(out, name + '.png'), timeout: 5500 });
    console.log('Saved', name);
  }
  async function file(name) {
    assert(await button(name).isEnabled(), name);
    const [item] = await Promise.all([p.waitForEvent('download', { timeout: 9000 }), tap(name)]);
    console.log('Copy', item.suggestedFilename());
    return readFileSync(await item.path());
  }
  await p.addInitScript(
    ({ writer, work }) => {
      window.fakePad = {
        buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
        axes: [0, 0],
      };
      Object.defineProperty(navigator, 'getGamepads', { value: () => [window.fakePad] });
      localStorage.setItem('gogo-revamp:sound-off', '1');
      if (!localStorage.getItem(writer)) localStorage.setItem(writer, JSON.stringify(work));
    },
    { writer, work }
  );
  async function enter(first) {
    if (first) await p.clock.install();
    await p.goto(base + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 110000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    if (first)
      assert.deepEqual(
        await passTrials(p, [
          ...OASIS_AND_LIBRARY,
          ...['market', 'farm', 'camp', 'mountain', 'coast', 'palace'].flatMap(
            (k) => WORLDS[k].trials
          ),
        ]),
        []
      );
    await p.evaluate(async () => {
      const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
      for (const name of ['errand', 'boundManuscript', 'heardMumRoad'])
        window.__gogoRevamp.store.dispatch(setOpeningFact(name));
    });
    await p
      .locator('.menu-btn:visible,.wl-panel:visible,.mr-panel:visible')
      .first()
      .waitFor({ timeout: 45000 });
    if (!(await p.locator('.mr-panel:visible,.wl-panel:visible').count())) {
      await p.locator('.menu-btn').first().tap();
      await p
        .getByRole('menuitem', { name: first ? 'Writing room' : 'Mum’s road', exact: true })
        .tap();
    }
    if (first || (await p.locator('.wl-panel:visible').count())) {
      await p.locator('.wl-panel').waitFor({ timeout: 45000 });
      await tap('Read the finished copy');
      await p.locator('[data-evenings] summary').tap();
      await choose('visit-mum', story.id);
    }
    await p.locator('.mr-panel').waitFor({ timeout: 45000 });
    await p.waitForFunction(
      () =>
        document.querySelector('.mr-art canvas')?.getContext('2d').getImageData(0, 0, 1, 1).data[3]
    );
    await p.evaluate(() => document.fonts.ready);
  }
  async function millTap(x, y) {
    const view = p.locator('.mr-mill');
    await view.scrollIntoViewIfNeeded();
    await tick();
    const box = await view.boundingBox();
    await p.touchscreen.tap(box.x + (x * box.width) / 320, box.y + (y * box.height) / 224);
    await tick();
  }
  async function play(w) {
    await choose('play-again');
    await choose('match', 1);
    await p.getByText(w.board[0][4], { exact: true }).waitFor();
    for (let k = 0; k < w.board.length; k++) await choose('match', k);
    const game = games[w.id];
    if (game) {
      await choose('stage');
      const sequence = rehearsal(game);
      if (sequence) {
        await p.setViewportSize(game.kind === 'tally' ? small : phone);
        await shot(w.id + '-table');
        if (game.kind === 'trace') {
          await millTap(235, 75);
          await millTap(237, 102);
          await millTap(237, 130);
          await p.locator('canvas[data-row="1"]').waitFor();
          await choose('wipe', 0);
          await p.locator('canvas[data-row="0"]').waitFor();
          for (const [k, v] of sequence.splice(0, 3)) await choose(k, v);
          await shot('plank-letters');
          await p.setViewportSize(small);
          await shot('plank-narrow');
          await p.setViewportSize(phone);
          for (const [k, v] of sequence.splice(0, 4)) await choose(k, v);
          await choose('reading', 0);
          await choose('send', 0);
          await p.getByRole('status').filter({ hasText: 'stands apart' }).waitFor();
          for (const [k, v] of sequence.splice(0, 4)) await choose(k, v);
          await shot('plank-work');
        }
        if (game.kind === 'loom') {
          await millTap(276, 137);
          await choose('weave', '1-1');
          await choose('send', 0);
          await p.getByRole('status').filter({ hasText: 'No pattern' }).waitFor();
          await choose('weave', '1-0');
          await choose('send', 0);
          sequence.splice(0, 3);
          for (const [k, v] of sequence.splice(0, 9)) await choose(k, v);
          await d('unweave', 0).waitFor();
          await shot('loom-mistake');
        } else if (game.kind === 'rocks') {
          await choose('voice', 1);
          await choose('send', 0);
          await p.getByRole('status').filter({ hasText: 'between shelves' }).waitFor();
        } else if (game.kind === 'count') {
          await millTap(288, 182);
          await p.locator('.mr-mill[aria-label*="30 of 30"]').waitFor();
          await choose('send', 0);
          await p.getByText(/Look closer to the wheat/).waitFor();
          await millTap(62, 181);
          await p.locator('.mr-mill[aria-label*="2 of 30"]').waitFor();
          await d('add', 1).focus();
          await p.keyboard.press('d');
          await p.locator('.mr-mill[aria-label*="3 of 30"]').waitFor();
          await choose('send', 0);
          await choose('count-next', 0);
          sequence.splice(0, 5);
        } else if (game.kind === 'calls') {
          await millTap(149, 80);
          await choose('send', 0);
          await p.getByText(/Red roofs on the left/).waitFor();
          await millTap(79, 96);
          for (const [k, v] of sequence.slice(1, 4)) await choose(k, v);
          await millTap(33, 81);
          await p.locator('.mr-mill[aria-label*="Wheel turns 1 of 3"]').waitFor();
          await shot('mill-call');
          sequence.splice(0, 5);
        } else if (game.kind === 'shore') {
          await millTap(151, 147);
          await p.locator('canvas[data-hear="3"]').waitFor();
          await shot('shore-pebbles');
          await choose('send', 0);
          sequence.splice(0, 2);
        } else if (game.kind === 'thread' && w.id === 'MUM-MKT-6') {
          const cloth = p.locator('.mr-cloth');
          await cloth.scrollIntoViewIfNeeded();
          await tick();
          const box = await cloth.boundingBox();
          const at = ([x, y]) => [box.x + (x * box.width) / 320, box.y + (y * box.height) / 224];
          await p.touchscreen.tap(...at([160, 112])); // a deliberate wrong turn
          await choose('send', 0);
          await choose('unpick');
          await cloth.scrollIntoViewIfNeeded();
          await d('step', 1).focus();
          await p.keyboard.press('a');
          await p.locator('.mr-cloth[aria-label*="Column 3 · Row 4"]').waitFor();
          await choose('back-stitch');
          await cloth.scrollIntoViewIfNeeded();
          await tick();
          const current = await cloth.boundingBox();
          const coords = ([x, y]) => [
            current.x + (x * current.width) / 320,
            current.y + (y * current.height) / 224,
          ];
          for (const pos of [
            [120, 152],
            [80, 152],
            [40, 152],
            [40, 112],
          ]) {
            await p.touchscreen.tap(...coords(pos));
            await tick();
          }
          await p.locator('.mr-cloth[aria-label*="The well"]').waitFor();
          await shot('well-stitched');
          await choose('send', 0);
          sequence.splice(0, 5);
        }
        for (const [k, v] of sequence) await choose(k, v);
        if (game.kind === 'shore') {
          await p.setViewportSize(small);
          await millTap(47, 128);
          await p.locator('canvas[data-hear="6"]').waitFor();
          await shot('shore-ear');
          await millTap(112, 135);
          await p.locator('canvas[data-hear="7"]').waitFor();
          await p.getByText('When the tide goes out · 2 of 2').waitFor();
          await shot('shore-moon');
          await choose('shore-mark', 0);
          await p.locator('canvas[data-hear="6"]').waitFor();
        }
        if (game.kind === 'trace') {
          await choose('plank-word', 1);
          await p.locator('canvas[data-plank="1"]').waitFor();
          await choose('plank-word', 0);
          await p.locator('canvas[data-plank="0"]').waitFor();
          await shot('plank-hope');
        }
        if (game.kind === 'loom') {
          await d('replay').waitFor();
          await shot('loom-guided');
          await choose('own-strip');
          await millTap(137, 90); // fifth day up from the bottom
          await p.getByText('Day 5 · Blue · Knot', { exact: true }).waitFor();
          await millTap(276, 183);
          await choose('weave', '1-2');
          await p.getByText('Day 5 · Green · Diamonds', { exact: true }).waitFor();
          await choose('undo-weave');
          await choose('own-strip');
          await p.locator('canvas[data-loom="6"][aria-label*="Blue knot"]').waitFor();
          await choose('own-strip');
          await p.getByText('Day 5 · Green · Knot', { exact: true }).waitFor();
          const picture = await file('Download my strip (.png)');
          assert.equal(picture.readUInt32BE(16), 960);
          assert.equal(picture.readUInt32BE(20), 672);
          await p.setViewportSize(small);
          await shot('loom-custom-narrow');
          await p.setViewportSize(desktop);
          await shot('loom-custom');
        }
        await p.setViewportSize(desktop);
      } else if (game.kind === 'echo') {
        for (const [, row] of game.rounds) {
          for (const i of row) await choose('echo', i);
          await choose('echo-test');
        }
      } else if (game.kind === 'letter') {
        for (const source of w.board) {
          await tap('Type instead');
          await p.getByLabel('Line for Mum').fill(plain(source[2]));
          await p.getByLabel('Line for Mum').press('Enter');
        }
      } else {
        await choose('test-layout');
        for (const [j, i] of game.target.entries()) await choose('set-piece', j + '-' + i);
        await choose('test-layout');
      }
      await d('replay').waitFor();
      if (game.draw) {
        await tap('Draw my mark');
        await p.locator('.mr-sketch').waitFor();
      }
    }
    await tap('Back to Mum');
  }
  await enter(true);
  assert.equal(await get(key), null);
  await tap('Show all now');
  await p.waitForFunction(
    () =>
      Array.from(document.querySelectorAll('.mr-panel .reply-word')).every(
        (el) => getComputedStyle(el).opacity === '1'
      ),
    null,
    { timeout: 3100 }
  );
  await shot('first');
  await p.locator('.mr-term').first().tap();
  await p.locator('.mr-strip').waitFor();
  await tap('Word help');
  await tap('Next word');
  await p.locator('.mr-ar mark').waitFor();
  await tap('Word help');
  if (await button('Show meaning').isVisible()) await tap('Show meaning');
  await p.evaluate(async () => {
    const { writeSettings } = await import('/src/revamp/shell/settings.js');
    writeSettings({ reducedMotion: true });
  });
  await p.setViewportSize(small);
  await shot('narrow');
  await tap('Build replies in Arabic');
  await choose('say', 0);
  for (let i = 0; i < plainWords(story.body[0][3][0]).length; i++) await choose('ask-word', i);
  await tap('Give Mum the question');
  await d('reply', 0).waitFor();
  await tap('Ask another way');
  await choose('say', 1);
  await tap('Type instead');
  await p.getByLabel('Question for Mum').fill(plain(story.body[0][4][0]));
  await p.getByLabel('Question for Mum').press('Enter');
  await choose('turn', 0);
  assert.deepEqual((await record()).answers, [1]);
  await enter(false);
  await d('say', 0).waitFor();
  assert.equal((await record()).at, 1);
  await p.setViewportSize(phone);
  await tap('Find three words');
  await p.locator('.mr-term').filter({ hasText: 'خَدِيجَةَ' }).first().tap();
  await p.getByText('Found · Khadija', { exact: true }).waitFor();
  await shot('phone');
  await tap('Fold word hunt');
  await d('say', 0).focus();
  await p.keyboard.press('Enter');
  await d('reply', 0).waitFor();
  await choose('turn', 1);
  await choose('spot', 2);
  await pad(1);
  await d('say', 0).waitFor();
  for (let i = 2; i < 12; i++) {
    await choose('say', i % 3);
    await choose('turn', i);
  }
  assert.equal((await record()).at, 12);
  await p.setViewportSize(desktop);
  await shot('kept');
  await play(story);
  await choose('seat', 2);
  await shot('shelf');
  await tap('Back to Mum');
  await choose('seat', 3);
  await choose('line', 0);
  await shot('notebook');
  for (let i = 0; i < plainWords(script(story, 0)[0]).length; i++) await choose('tile', i);
  await tap('Keep this line');
  for (let j = 1; j < 6; j++) {
    await tap('Write another line');
    await tap('Type in Arabic');
    await p.getByLabel('Notebook line').fill(plain(script(story, j)[0]));
    await p.getByLabel('Notebook line').press('Enter');
  }
  assert.equal((await record()).written, 63);
  await tap('Back to my notebook');
  const rest =
    process.env.GOGO_MUM_IDS === 'all'
      ? stories.slice(1)
      : (process.env.GOGO_MUM_IDS?.split(',').map((id) => catalogue.get(id)) ??
        stories.slice(1, 6));
  for (const w of rest) {
    assert(w);
    await choose('spot', 0);
    const group = w.id.split('-')[1],
      world = {
        OAS: 'Oasis',
        LIB: 'Library',
        MKT: 'Marketplace',
        FRM: 'Farmland',
        CMP: 'Camp',
        MTN: 'Mountain',
        CST: 'Coast',
        PAL: 'Palace',
      }[group];
    await tap(world);
    await choose('memory', w.id);
    if (w.id === 'MUM-CST-4') {
      await p.setViewportSize(small);
      await shot('coast-invite');
      const question = 'Mum, could I ask you about the sea?';
      await p.getByLabel('My question about the sea').fill(question);
      await choose('review-question');
      await p.locator('[data-question]').waitFor();
      await tap('Change my question');
      await choose('kind-mode');
      for (const part of ['0-2', '1-0', '2-1', '3-0']) await choose('kind-word', part);
      await choose('review-question');
      await shot('coast-private');
      await choose('offer');
      await p.locator('[data-telling]').waitFor();
      assert(!JSON.stringify(await get(key)).includes(question));
      assert.equal((await record()).answers.length, 0);
      await p.setViewportSize(desktop);
    }
    for (let i = 0; i < 12; i++) {
      await choose('say', (i + 1) % 2);
      await choose('turn', i);
    }
    assert.equal((await record()).at, 12);
    await play(w);
    console.log(w.id, 'complete');
  }
  if (rest.some((w) => w.id === 'MUM-PAL-6')) {
    const s = await get(key);
    if (process.env.GOGO_MUM_IDS === 'all') assert.equal(Object.keys(s.records).length, 48);
    if (Object.keys(s.records).length < 48) {
      // A focused Palace run can borrow the earlier answers to try the final
      // page. A complete run never enters this path.
      console.log('Using completed-answer fixture for omitted evenings.');
      for (const { id } of stories)
        s.records[id] ??= { at: 12, written: 0, answers: Array(12).fill(2) };
      assert(isMumsRoad(s));
      await tap('Close');
      await p.locator('.mr-panel').waitFor({ state: 'detached' });
      await p.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [key, s]);
      await enter(false);
    }
    await choose('spot', 2);
    await choose('eighth');
    await p.setViewportSize(small);
    await shot('folio-phone');
    await millTap(60, 145);
    await d('arch', 7).waitFor();
    await choose('line-prev');
    await choose('read-back');
    await p.getByText('Your words that evening', { exact: true }).waitFor();
    await tap('Back to this line');
    await choose('copy-line');
    await tap('Type instead');
    await p.getByLabel('Line for Mum').fill(plain(quoted(7, 4).pair[0]));
    await p.getByLabel('Line for Mum').press('Enter');
    await button('Copied · try again').waitFor();
    await p.setViewportSize(desktop);
    await choose('hand', 1);
    await shot('folio-edit');
    await choose('preview');
    assert.equal((await get(key)).hand, undefined);
    await choose('seal');
    await button('Download the page (.txt)').waitFor();
    await shot('folio-mum');
    const first = await get(key);
    assert(isMumsRoad(first));
    assert.equal(first.hand, 1);
    assert.equal(first.leaves[7], 4);
    const image = await file('Download the page (.png)');
    assert.equal(image.readUInt32BE(16), 1240);
    assert.equal(image.readUInt32BE(20), 1850);
    writeFileSync(join(out, 'eighth.png'), image);
    const raw = await file('Download the page (.txt)');
    assert.equal(raw.toString('utf8'), leafText(first));
    await choose('quote', 0);
    await choose('hand', 0);
    await choose('seal');
    assert.equal((await get(key)).hand, 0);
    await tap('Back to Mum');
  }
  if (process.env.GOGO_WITNESS) {
    const target = process.env.GOGO_WITNESS.split(',');
    for (const id of target) {
      const w = accountById.get(id);
      assert(w, id);
      await choose('spot', 2);
      await choose('witnesses');
      await choose('account', id);
      await p.setViewportSize(small);
      await shot(id + '-phone');
      for (const [k] of w.body.entries()) {
        await choose('witness-question', k % 2);
        const [a, b] = wordsAt(w, k);
        await choose('evidence', a);
        await choose('evidence', b);
        if (k === 1) await shot(id + '-words');
        await choose('offer-evidence');
        await choose('weigh', 1);
        await p.getByText(w.body[k][7][2], { exact: true }).waitFor();
        await choose('weigh', 0);
        await tap('Type instead');
        await p.getByLabel('Line for Mum').fill(plain(w.body[k][6][0]));
        await p.getByLabel('Line for Mum').press('Enter');
      }
      await p.setViewportSize(desktop);
      await shot(id + '-accounts');
      const a = await get(key),
        marks = a.witnesses[id];
      assert.deepEqual(marks, [6, 7, 6, 7]);
      const copy = await file('Download accounts (.txt)');
      assert.equal(copy.toString('utf8'), report(w, marks));
      if (tests[id]) {
        const game = tests[id];
        await choose('compare');
        if (game.kind === 'workshop') {
          const actions = rehearsal(game.game);
          await d('send', 0).scrollIntoViewIfNeeded();
          await shot(id + '-lending');
          for (const [k, v] of actions) await choose(k, v);
        } else if (game.kind === 'fold') {
          await choose('fold-line');
          await choose('fold-line');
          await button('Open Mum’s eighth page').waitFor();
        } else if (game.kind === 'count') {
          for (const i of [1, 2, 3]) await choose('compare-pick', i);
          await choose('count-check');
        } else {
          for (const [k, row] of game.rows.entries())
            await choose('compare-pick', game.kind === 'match' ? row[2] : k);
        }
        await d('retry-case').waitFor();
        await shot(id + '-together');
      }
      await choose('revisit', 1);
      await tap('Ask another way');
      await choose('witness-question', 0);
      await tap('Close exchange');
      assert.deepEqual((await get(key)).witnesses[id], [6, 6, 6, 7]);
      await tap('Back to Mum');
    }
  }
  await choose('spot', 2);
  await tap('Oasis');
  await choose('memory', story.id);
  await choose('spot', 3);
  await tap('Sketch');
  const canvas = p.locator('.mr-sketch');
  await canvas.scrollIntoViewIfNeeded();
  await canvas.tap({ position: { x: 95, y: 50 } });
  assert(await button('Undo stroke').isEnabled(), 'Tap stroke');
  await canvas.tap({ position: { x: 76, y: 55 } });
  await tick();
  await tap('Undo stroke');
  assert(await button('Undo stroke').isEnabled(), 'First dot survives undoing second');
  const png = await file('Download sketch (.png)');
  assert.equal(png.readUInt32BE(16), 384);
  assert.equal(png.readUInt32BE(20), 240);
  await tap('My own words');
  const note = 'A line that stays on this sheet.';
  await p.locator('.mr-panel textarea').fill(note);
  const text = await file('Download evening (.txt)');
  assert.equal(text.toString('utf8'), copyText(story, await record(), note));
  assert.deepEqual(await get(writer), work);
  assert(!JSON.stringify(await get(key)).includes(note));
  await tap('Close');
  await tap('Stay in the kitchen');
  await tap('Close');
  await tap('Leave without keeping private work here');
  await p.locator('.mr-panel').waitFor({ state: 'detached' });
  // Give mouse its own desktop context so Firefox can dispatch pointer
  // events immediately without a preceding simulated touch session.
  const snapshot = await p.context().storageState();
  await p.close();
  p = await browser.newPage({ viewport: desktop, hasTouch: false, storageState: snapshot });
  p.on('pageerror', (e) => errors.push(e.message));
  p.setDefaultTimeout(7000);
  await p.goto(base + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 65000 });
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 45000 });
  await p
    .locator('.menu-btn:visible,.wl-panel:visible,.mr-panel:visible')
    .first()
    .waitFor({ timeout: 45000 });
  if (await p.locator('.wl-panel:visible').count()) await button('Close').click();
  if (!(await p.locator('.mr-panel:visible').count())) {
    await p.locator('.menu-btn').first().click();
    await p.getByRole('menuitem', { name: 'Mum’s road', exact: true }).click();
  }
  await d('spot', 3).click();
  await button('Sketch').click();
  const desktopCanvas = p.locator('.mr-sketch');
  await desktopCanvas.scrollIntoViewIfNeeded();
  await tick();
  const box = await desktopCanvas.boundingBox();
  await p.mouse.move(box.x + 38, box.y + 35);
  await p.mouse.down();
  await p.mouse.move(box.x + 75, box.y + 94, { steps: 7 });
  await p.mouse.up();
  await tick();
  assert(await button('Undo stroke').isEnabled(), 'Mouse stroke');
  await button('Undo stroke').click();
  assert(await button('Undo stroke').isDisabled());
  if (rest.some((w) => w.id === 'MUM-FRM-2')) {
    await d('spot', 2).click();
    await button('Farmland').click();
    await d('memory', 'MUM-FRM-2').click();
    await d('stage').click();
    const view = p.locator('.mr-mill');
    await view.scrollIntoViewIfNeeded();
    await tick();
    const b = await view.boundingBox();
    const xy = (x) => [b.x + (b.width * x) / 320, b.y + (b.height * 183) / 224];
    await p.mouse.move(...xy(32));
    await p.mouse.down();
    await p.mouse.move(...xy(289), { steps: 31 });
    await p.locator('.mr-mill[aria-label*="30 of 30"]').waitFor();
    await p.mouse.move(...xy(69), { steps: 12 });
    await p.mouse.up();
    await p.locator('.mr-mill[aria-label*="3 of 30"]').waitFor();
    await shot('mill-desktop');
  }
  if (rest.some((w) => w.id === 'MUM-MKT-6')) {
    await d('spot', 2).click();
    await button('Marketplace').click();
    await d('memory', 'MUM-MKT-6').click();
    await d('stage').click();
    const cloth = p.locator('.mr-cloth');
    await cloth.scrollIntoViewIfNeeded();
    await tick();
    const current = await cloth.boundingBox();
    const coords = ([x, y]) => [
      current.x + (x * current.width) / 320,
      current.y + (y * current.height) / 224,
    ];
    await p.mouse.move(...coords([160, 152]));
    await p.mouse.down();
    for (const pos of [
      [120, 152],
      [80, 152],
      [40, 152],
      [40, 112],
    ]) {
      await p.mouse.move(...coords(pos), { steps: 6 });
      await tick();
    }
    await p.mouse.up();
    await p.locator('.mr-cloth[aria-label*="The well"]').waitFor();
    await shot('well-desktop');
  }
  if (rest.some((w) => w.id === 'MUM-MTN-2')) {
    await d('spot', 2).click();
    await button('Mountain').click();
    await d('memory', 'MUM-MTN-2').click();
    await d('stage').click();
    const board = p.locator('.mr-mill');
    await board.scrollIntoViewIfNeeded();
    await tick();
    const b = await board.boundingBox();
    const at = (x, y) => [b.x + (x * b.width) / 320, b.y + (y * b.height) / 224];
    await p.mouse.move(...at(235, 75));
    await p.mouse.down();
    await p.mouse.move(...at(235, 138), { steps: 8 });
    await p.mouse.up();
    await p.locator('canvas[data-row="1"]').waitFor();
    await shot('plank-desktop');
  }
  assert.deepEqual(errors, []);
  console.log('Kitchen complete');
} catch (e) {
  if (p) {
    console.error(
      await p
        .locator('body')
        .innerText({ timeout: 1500 })
        .then((t) => t.slice(-440))
        .catch(() => '')
    );
    await p.screenshot({ path: join(out, 'failure.png'), timeout: 1900 }).catch(() => {});
  }
  throw e;
} finally {
  await browser.close();
}
