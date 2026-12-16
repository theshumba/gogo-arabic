// Quiet, disposable and local. The only seeded facts are a delivered errand
// and the trial fixture up to the chosen desk. The final home project also sets the bound book and Mum's account. Every page is written in the UI.
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { passTrials } from '../trial-fixture.mjs';
import { WORLDS, OASIS_AND_LIBRARY } from '../worlds.mjs';
import { firefox } from '../silent-firefox.mjs';
import { key, isWriters } from '../../../src/revamp/writers/archive.js';
import { initial, restore, view, total, plainCopy } from '../../../src/revamp/writers/studio.js';
import { pairPages } from '../../../src/revamp/writers/bindings.js';
import { recallVisit, keptVisits } from '../../../src/revamp/writers/encounters.js';
import { readerQuestion } from '../../../src/revamp/writers/returnNotes.js';
import { roleSlot, roleName } from '../../../src/revamp/writers/proofs.js';
import { eveningSlips } from '../../../src/revamp/writers/memorySlips.js';
import { catalogue } from '../../../src/revamp/writers/cases.js';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3153';
assert(['localhost', '127.0.0.1'].includes(new URL(base).hostname));
const out = process.env.GOGO_WRITER_PLAY || '/tmp/houseproof/writers/play';
const fast = process.env.GOGO_WRITER_SHORT === '1';
mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const desktop = { width: 1366, height: 940 },
    phone = { width: 390, height: 844 },
    small = { width: 320, height: 690 };
  const p = await browser.newPage({ viewport: desktop, hasTouch: true });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.setDefaultTimeout(6300);
  await p.addInitScript(() => {
    const pad = { buttons: Array.from({ length: 16 }, () => ({ pressed: false })), axes: [0, 0] };
    window.demoPad = pad;
    Object.defineProperty(navigator, 'getGamepads', { value: () => [pad] });
    localStorage.setItem('gogo-revamp:sound-off', '1');
  });
  const pause = () =>
    p.evaluate(
      () =>
        new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done(true))))
    );
  async function pressPad(i) {
    await p.evaluate((n) => {
      window.demoPad.buttons[n].pressed = true;
    }, i);
    await pause();
    await p.evaluate((n) => {
      window.demoPad.buttons[n].pressed = false;
    }, i);
    await pause();
  }
  const btn = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => btn(name).tap();
  const dot = (name, value) =>
    p
      .locator('[data-' + name + (value === undefined ? '' : '="' + value + '"') + ']')
      .first()
      .tap();
  const raw = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
  const get = async () => {
    const z = await raw();
    if (!z) return initial();
    assert(isWriters(z));
    return restore(z);
  };
  const model = async () => view(await get());
  async function enter(port = false) {
    if (port) await p.clock.install();
    await p.goto(base + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 120000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(async () => {
      const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
      const send = (id) => window.__gogoRevamp.store.dispatch(setOpeningFact(id));
      send('errand');
    });
    if (port) {
      const trials = [
        ...OASIS_AND_LIBRARY,
        ...['market', 'farm', 'camp', 'mountain'].flatMap((k) => WORLDS[k].trials),
        ...(['palace', 'home', 'council'].includes(port) ? WORLDS.coast.trials : []),
        ...(['home', 'council'].includes(port) ? WORLDS.palace.trials : []),
      ];
      assert.deepEqual(await passTrials(p, trials), []);
      if (port === 'home')
        await p.evaluate(async () => {
          const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
          window.__gogoRevamp.store.dispatch(setOpeningFact('boundManuscript'));
          window.__gogoRevamp.store.dispatch(setOpeningFact('heardMumRoad'));
        });
      assert(
        await p.evaluate(
          () => window.__gogoRevamp.store.getState().opening.facts.mountainMasterPassed
        )
      );
    }
    await p.locator('.menu-btn:visible,.wl-panel:visible').first().waitFor({ timeout: 45000 });
    if (!(await p.locator('.wl-panel').count())) {
      await p.locator('.menu-btn').first().tap();
      await p.getByRole('menuitem', { name: 'Writing room', exact: true }).tap();
    }
    await p.locator('.wl-panel').waitFor({ timeout: 45000 });
    await p.evaluate(() => document.fonts.ready);
    await pause();
  }
  async function shot(name) {
    await p.waitForFunction(
      () =>
        document.querySelector('.wl-stage canvas')?.getContext('2d').getImageData(0, 0, 1, 1)
          .data[3]
    );
    const w = await p.evaluate(() => {
      const panel = document.querySelector('.wl-panel');
      const sheet = document.querySelector('.wl-right');
      panel.scrollTop = 0;
      sheet.scrollTop = 0;
      return Math.max(panel.scrollWidth - panel.clientWidth, sheet.scrollWidth - sheet.clientWidth);
    });
    assert(w < 2, name + ' overflow ' + w);
    // Allow the real per-word reveal to finish before capturing longer lines.
    // Firefox may park animations below a scroll boundary indefinitely.
    const end = await p.evaluate(() =>
      Math.max(
        0,
        ...[...document.querySelectorAll('.wl-panel .reply-word')].flatMap((el) =>
          el.getAnimations().map((a) => a.effect.getComputedTiming().endTime - (a.currentTime ?? 0))
        )
      )
    );
    await p.waitForTimeout(Math.min(2000, end + 160));
    console.log('Saving', name);
    await p.screenshot({ timeout: 4500, path: join(out, name + '.png') });
  }
  async function open(id) {
    const w = catalogue.get(id);
    await tap('Browse');
    await p.getByLabel('Find a work').fill(w.title);
    await dot('work', id);
    await p.locator('.wl-paper [data-nav-first]').first().tap();
    assert.equal((await model()).book.id, id);
  }
  async function write({ stop = false, pic = null, choice = null } = {}) {
    let v = await model();
    if (v.stage === 'remember') {
      const n = v.f.bound[v.page.recall][0];
      await dot('recall', 1 - n);
      assert.equal((await model()).stage, 'remember');
      if (pic) await shot(pic + '-recall');
      await dot('recall', n);
    }
    v = await model();
    assert.equal(v.stage, 'source', v.book.id + ' ' + v.i);
    if (pic) await shot(pic + '-source');
    for (const index of v.page.proof) await dot('mark', index);
    if (pic && v.page.cut) await shot(pic + '-sort');
    for (const id of v.page.cut?.order || []) await dot('set', id);
    const pick = choice ?? v.i % 2;
    await dot('choice', pick);
    if (v.book.form === 'visitor') {
      const line = p.locator('[data-follow="' + pick + '"] .kt-ar').first();
      assert.equal(await line.textContent(), v.page.answers[pick].ar);
      if (pic) await shot(pic + '-response');
    }
    await dot('choice', 1 - pick);
    await dot('write', pick);
    const compose = await model();
    await tap('Type in Arabic');
    const input = p.getByLabel('Write the chosen line');
    await input.fill(compose.write.ar.replace(/[\u064b-\u0652\u0670]/gu, ''));
    await input.press('Enter');
    assert.equal((await model()).stage, 'proof');
    if (pic) await shot(pic + '-proof');
    if (stop) return;
    await dot('publish');
    assert.equal((await model()).stage, 'read');
  }
  async function revisit(w, s) {
    const folder = s.files[w.id];
    const r = readerQuestion(w, folder.bound);
    const box = p.locator('[data-reader-question]');
    await box.locator('summary').tap();
    assert.equal(await box.locator('.kt-ar').first().textContent(), r.echo.ar);
    await dot('cite', (r.answer + 1) % 3);
    assert.equal(await box.locator('[data-answer-given]').count(), 0);
    if (w.id === 'PRO-03' || w.id === 'PRO-10') {
      await tap('Write from memory');
      const field = box.getByLabel('My line');
      await field.fill('كتبت');
      await field.press('Enter');
      assert.equal(await box.locator('[data-answer-given]').count(), 0);
      await field.fill(r.choices[r.answer].ar.replace(/[\u064b-\u0652\u0670]/gu, ''));
      await field.press('Enter');
    } else await dot('cite', r.answer);
    assert.equal(
      await box.locator('[data-answer-given] .kt-ar').textContent(),
      r.choices[r.answer].ar
    );
    await box.locator('summary').tap();
    if (w.voices) {
      await dot('short-play');
      const take = w.id === 'PRO-08' ? 0 : 1;
      await dot('take', take);
      for (let j = 0; j < w.finalPages.length * 2; j++) {
        const page = w.finalPages[Math.floor(j / 2)];
        const line = j % 2,
          actor = roleName(w, page, line),
          idx = folder.bound[page - 1][line];
        assert.equal(await p.getByLabel('Choose scene').inputValue(), String(Math.floor(j / 2)));
        if (w.voices[take] === actor) {
          await dot('actor', 1 - idx);
          assert(await p.getByText(/You kept the other line/).count());
          if (w.id === 'PRO-11' && j === 1) await shot('the-chair');
          await dot('actor', idx);
        }
        assert.equal(
          await p.locator('.wl-paper .kt-ar').last().textContent(),
          w.pages[page - 1].parts[line][idx].ar
        );
        if (j + 1 < w.finalPages.length * 2) await dot('cue', j);
      }
      assert.equal(
        await p.getByText('Curtain · All ' + w.finalPages.length + ' scenes performed').count(),
        1
      );
      await tap('Back to the reading copy');
    }
    if (w.id === 'PRO-12') {
      const box = p.locator('[data-evenings]');
      await box.locator('summary').first().tap();
      for (let i = 0; i < 8; i++) {
        await box.getByLabel('Choose a bundle').selectOption(String(i));
        for (let j = 0; j < 6; j++) {
          const item = eveningSlips[i * 6 + j];
          assert.equal(await box.locator('.kt-ar').first().textContent(), item.ar);
          assert.equal(await box.locator('[data-memory]').getAttribute('data-memory'), item.id);
          await tap('Another evening');
        }
      }
      await box.getByLabel('Choose a bundle').selectOption('6');
      for (let k = 0; k < 3; k++) await tap('Another evening');
      await dot('memory', 'MUM-CST-4');
      assert.equal(await box.locator('[data-memory]').isDisabled(), true);
      await shot('mums-letter');
      assert.deepEqual(await get(), s);
      const pending = p.waitForEvent('download');
      await tap('Download reading copy (.txt)');
      const printed = readFileSync(await (await pending).path(), 'utf8');
      assert.equal(
        printed,
        plainCopy(
          s,
          { 'PRO-12/14': '«' + eveningSlips.find((r) => r.id === 'MUM-CST-4').ar + '»' },
          true
        )
      );
      await box.getByText('Edit the paragraph').tap();
      await box.getByLabel('Edit this memory').fill('');
    }
    assert.deepEqual(await get(), s);
  }
  async function playback() {
    await enter('council');
    const plays = [...catalogue.values()].filter((w) => w.form === 'play');
    await open(plays[0].id);
    let spoken = 0;
    for (const [i, w] of plays.entries()) {
      if (i) {
        await p.setViewportSize([desktop, small, phone][i % 3]);
        await dot('next');
        assert.equal((await model()).book.id, w.id);
        await tap('Read the first cue');
      }
      for (let j = 0; j < 20; j++) {
        if (j) await dot('next');
        await write({
          pic:
            w.id === 'PLA-3' && j === 11
              ? 'scales'
              : w.id === 'PLA-8' && j === 4
                ? 'petition'
                : null,
        });
      }
      const s = await get(),
        f = s.files[w.id];
      await dot('performance');
      const part = [1, 0, 1, 0, 0, 1, 1, 0][i];
      await dot('take', part);
      async function act(cue, no) {
        const line = cue % 2,
          idx = f.bound[no - 1][line];
        const chosen = w.pages[no - 1].parts[line][idx];
        const id = (no - 1) * 2 + line;
        assert.equal(await p.getByLabel('Choose scene').inputValue(), String(Math.floor(cue / 2)));
        if (roleSlot(w, no, line) === part) {
          if (cue < 2) {
            await dot('actor', 1 - idx);
            assert(await p.getByText(/You kept the other line/).count());
          }
          if (w.id === 'PLA-5' && no === 9) {
            await tap('Write from memory');
            const input = p.getByLabel('My part');
            await input.fill('كتبت');
            await input.press('Enter');
            assert(await p.getByText(/Try word/).count());
            await tap('First word');
            await shot('camel-turn');
            await input.fill(chosen.ar.replace(/[\u064b-\u0652\u0670]/gu, ''));
            await input.press('Enter');
          } else {
            if (w.id === 'PLA-5' && no === 10) await tap('Show both lines');
            if (w.id === 'PLA-2' && no === 7) await tap('Ask the prompter');
            else await dot('actor', idx);
          }
        }
        assert.equal(
          await p.locator('[data-delivered="' + id + '"] .kt-ar').textContent(),
          chosen.ar
        );
        const actor = roleName(w, no, line);
        if (actor)
          assert.equal(
            await p
              .locator('[data-delivered="' + id + '"] small')
              .first()
              .textContent(),
            actor
          );
        spoken++;
      }
      const length = w.fork ? 36 : 40;
      for (let cue = 0; cue < length; cue++) {
        await act(cue, Math.floor(cue / 2) + 1);
        if (w.id === 'PLA-4' && cue === 29) await shot('rain');
        if (w.id === 'PLA-7' && cue === 17) await shot('adils');
        if (w.id === 'PLA-8' && cue === 32) await shot('ruwayda');
        if (w.fork && cue === 31) {
          await shot('two-endings');
          await dot('fork', 0);
        } else if (cue + 1 < length) await dot('cue', cue);
      }
      const curtain = 'Curtain · All ' + length / 2 + ' scenes performed';
      assert.equal(await p.getByText(curtain).count(), 1);
      if (w.fork) {
        await dot('other-ending');
        for (let cue = 32; cue < 36; cue++) {
          await act(cue, Math.floor(cue / 2) + 3);
          if (cue !== 35) await dot('cue', cue);
        }
        assert.equal(await p.getByText(curtain).count(), 1);
        await shot('flour');
      }
      if (w.id === 'PLA-6' || w.id === 'PLA-8') {
        const pending = p.waitForEvent('download');
        await tap('Download this work (.txt)');
        assert.equal(readFileSync(await (await pending).path(), 'utf8'), plainCopy(s));
      }
      assert.deepEqual(await get(), s);
      await p.locator('.wl-right').getByRole('button', { name: 'Return to pages' }).tap();
      console.log(w.id, 'script and performance passed');
    }
    assert.equal(spoken, 320);
    assert.deepEqual(errors, []);
    console.log(
      'All 8 scripts, 160 scenes, 320 cues including two endings, prompt, recall, two downloads and phone views passed.'
    );
  }
  async function projectChecks() {
    const projects = [...catalogue.values()].filter((w) => w.form === 'project');
    const all = projects.some((w) => w.id === 'PRO-12');
    await enter(all ? 'home' : 'council');
    await open(projects[0].id);
    for (const [i, w] of projects.entries()) {
      if (i) {
        await p.setViewportSize([small, phone, desktop][i % 3]);
        await dot('next');
        assert.equal((await model()).book.id, w.id);
        await tap('Take the commission');
      }
      for (let j = 0; j < 20; j++) {
        if (j) await dot('next');
        const pic =
          ([0, 8, 11].includes(i) && j === 12) ||
          (i === 1 && j === 18) ||
          (i === 5 && j === 4) ||
          (i === 7 && j === 7);
        await write({ pic: pic ? 'project-' + (i + 1) + '-' + (j + 1) : null });
        if (j === 18 && i) assert.equal((await model()).page.cut.sample.length, 4);
      }
      await dot('performance');
      const contents = await p
        .locator('[data-leaf]')
        .evaluateAll((rows) => rows.map((row) => Number(row.dataset.leaf) + 1));
      assert.deepEqual(contents, w.finalPages);
      if (w.voices) assert.equal(await p.locator('[data-voice]').count(), 2 * w.finalPages.length);
      if (w.id === 'PRO-08') {
        const box = p.locator('[data-pebbles]');
        assert(Number(await box.getAttribute('data-pebbles')) <= 20);
        await box.locator('summary').tap();
        await shot('word-counters');
        await box.locator('summary').tap();
      }
      await p.locator('[data-opening-proof] summary').tap();
      const s = await get();
      const work = s.files[w.id].bound;
      const copies = await p.locator('[data-opening-proof] .kt-ar').allTextContents();
      assert.deepEqual(
        copies,
        [6, 17].flatMap((j) => work[j].map((which, k) => w.pages[j].parts[k][which].ar))
      );
      if ([1, 3, 5, 7, 11].includes(i)) await shot('opening-' + (i + 1));
      const pending = p.waitForEvent('download');
      await tap('Download reading copy (.txt)');
      const printed = readFileSync(await (await pending).path(), 'utf8');
      assert.equal(printed, plainCopy(s, {}, true));
      assert(!printed.includes(copies[0]));
      await p.locator('[data-opening-proof] summary').tap();
      await revisit(w, s);
      await p.locator('.wl-right').getByRole('button', { name: 'Return to pages' }).tap();
      console.log(w.id, 'printed and delivered');
    }
    assert.deepEqual(errors, []);
    console.log(
      projects.length,
      'commissions,',
      projects.length * 20,
      'steps, reader replies, corrected openings, proof, partner reading, square performance, Mum’s evenings and clean downloads passed'
    );
  }
  async function books() {
    await enter(true);
    const rows = [...catalogue.values()].filter((w) => w.form === 'book');
    await open(rows[0].id);
    const accents = {
      'BOK-03': 1,
      'BOK-05': 0,
      'BOK-06': 4,
      'BOK-08': 3,
      'BOK-13': 2,
      'BOK-21': 6,
      'BOK-24': 7,
    };
    for (const [i, w] of rows.entries()) {
      if (i) {
        await dot('next');
        assert.equal((await model()).book.id, w.id);
        await tap('Open the first page');
      }
      if (i % 4 === 0) await p.setViewportSize([small, phone, desktop][(i / 4) % 3]);
      for (let j = 0; j < 8; j++) {
        if (j) await dot('next');
        await write({ pic: accents[w.id] === j ? 'book-' + (i + 1) : null });
      }
      await dot('performance');
      assert.equal(await p.locator('[data-leaf]').count(), 8);
      await tap('Read the beginning first');
      assert.equal(await p.locator('[data-leaf]').first().getAttribute('data-leaf'), '7');
      if (i > 0) {
        await p.locator('[data-loose] summary').tap();
        const kind = i % 8;
        await p.getByLabel('Compare pages').selectOption('' + kind);
        const pair = pairPages(await get(), rows.slice(0, i + 1), kind, i);
        await dot('join', 1 - pair.correct);
        assert.equal(await p.locator('[data-paired]').count(), 0);
        await dot('join', pair.correct);
        assert.equal(await p.locator('[data-paired] .kt-ar').textContent(), pair.last.ar);
        if (i === 1 || i === 8 || i === rows.length - 1) await shot('scraps-' + (i + 1));
        if (i === rows.length - 1) {
          let pending = p.waitForEvent('download');
          await tap('Download these pages (.txt)');
          const pack = readFileSync(await (await pending).path(), 'utf8');
          for (const row of rows) assert(pack.includes(row.title));
          pending = p.waitForEvent('download');
          await tap('Download this work (.txt)');
          const printed = readFileSync(await (await pending).path(), 'utf8');
          assert(printed.indexOf(w.pages[7].title) < printed.indexOf(w.pages[0].title));
        }
        await tap('Pair another page');
        assert.equal(await p.locator('[data-pair]').getAttribute('data-pair'), rows[0].id);
      }
      await p.locator('.wl-right').getByRole('button', { name: 'Return to pages' }).tap();
      if ((i + 1) % 4 === 0) console.log('Bound', i + 1, 'books');
    }
    assert.deepEqual(errors, []);
    console.log(
      rows.length,
      'books,',
      rows.length * 8,
      'pages, scrap drawer, reading orders and download passed'
    );
  }
  async function visits() {
    await enter('palace');
    const stories = [...catalogue.values()].filter((w) => w.form === 'visitor');
    await open(stories[0].id);
    let recalls = 0;
    const photos = {
      'STR-LIB-08': 'readings',
      'STR-MKT-06': 'sleeve',
      'STR-FRM-11': 'eleven',
      'STR-CMP-09': 'custom',
      'STR-CST-07': 'boat-names',
      'STR-PAL-11': 'neighbour',
    };
    for (const [i, w] of stories.entries()) {
      if (i) {
        await dot('next');
        assert.equal((await model()).book.id, w.id);
        if (i % 12 === 0) {
          await p.setViewportSize(i % 36 === 0 ? phone : i % 36 === 12 ? desktop : small);
          await shot('arrive-' + w.world);
        }
        await tap('Meet this visitor');
      }
      assert.equal(await p.locator('.wl-gloss:visible').count(), 0);
      if (w.id === 'STR-LIB-07') {
        await tap('Read word by word');
        await tap('Next word');
        assert.equal(
          await p.locator('.kt-ar[role=status]').textContent(),
          w.pages[0].witness.ar.split(' ').slice(0, 2).join(' ')
        );
        await tap('Fold reading');
      }
      const pic = photos[w.id];
      if (pic) await tap('Help with Arabic');
      await write({ pic, choice: i % 2 });
      assert.equal(await btn('Rewrite this page').count(), 0);
      const s = await get();
      const revisit = recallVisit(s, w);
      if (revisit || pic || i === stories.length - 1) {
        await dot('performance');
        const lines = await p.locator('[data-exchange] .kt-ar').allTextContents();
        assert.equal(lines.length, 4);
        assert.equal(lines[2], w.pages[0].answers[i % 2].ar);
        await tap('Cover my lines');
        assert.equal(await p.locator('[data-exchange] .kt-ar').count(), 2);
        await tap('Show my lines');
        if (pic) await shot(pic + '-exchange');
        if (revisit) {
          assert.equal(
            await p.locator('[data-revisit]').getAttribute('data-revisit'),
            revisit.previous.id
          );
          if (recalls % 8 === 0) {
            await tap('Write from memory');
            await p.getByLabel('Write from memory').fill('Private test');
            await tap('Check against my page');
            assert.equal(await p.locator('[data-recalled]').count(), 0);
            assert(!JSON.stringify(await raw()).includes('Private test'));
            const input = p.getByLabel('Write from memory');
            await input.fill(revisit.slots[revisit.choice].ar);
            await input.press('Enter');
          } else {
            await dot('memory', 1 - revisit.choice);
            assert.equal(await p.locator('[data-recalled]').count(), 0);
            await dot('memory', revisit.choice);
          }
          await p.locator('[data-recalled]').waitFor();
          recalls++;
        }
        if (i < stories.length - 1)
          await p.locator('.wl-right').getByRole('button', { name: 'Return to pages' }).tap();
      }
      if ((i + 1) % 12 === 0)
        console.log(w.world, i + 1, 'visitors and', recalls, 'paired memories');
    }
    assert.equal(recalls, 48);
    const s = await get();
    assert.equal(keptVisits(s).length, 96);
    const downloaded = p.waitForEvent('download');
    await tap('Download all my exchanges (.txt)');
    const txt = readFileSync(await (await downloaded).path(), 'utf8');
    for (const w of stories) {
      assert(txt.includes(w.title));
      const j = s.files[w.id].bound[0][0];
      assert(txt.includes(w.pages[0].answers[j].ar));
    }
    await p.getByLabel('Read visit').selectOption('STR-OAS-01');
    await dot('performance');
    assert.equal(await p.locator('[data-revisit]').getAttribute('data-revisit'), 'STR-MTN-03');
    assert.deepEqual(errors, []);
    console.log(
      'Completed all 96 visits, branch texts, 48 paired memories, download and return with no page errors'
    );
  }
  async function press() {
    await enter(true);
    const stories = [...catalogue.values()].filter((w) => w.form === 'news');
    const captures = {
      10: 'tide',
      12: 'seals',
      16: 'weight',
      25: 'route',
      29: 'ferry',
      42: 'correction',
      52: 'letter',
    };
    await open(stories[0].id);
    for (const [n, w] of stories.entries()) {
      const number = n + 1;
      if (n) {
        await dot('next');
        assert.equal((await model()).book.id, w.id);
        await tap('Visit the quay');
      }
      if ([1, 12, 20, 35, 41, 51].includes(number))
        await p.setViewportSize(
          [1, 12, 41].includes(number) ? desktop : [20, 51].includes(number) ? phone : small
        );
      if ([16, 19, 31, 42, 52].includes(number)) {
        const clipping = p.locator('[data-earlier]');
        await clipping.locator('summary').tap();
        assert.equal((await clipping.locator('.wl-language').count()) >= 4, true);
        if (number === 16) await shot('earlier-issue');
      }
      await write({ pic: captures[number] });
      if (number === 12) assert.equal(await p.locator('.wl-printed .wl-language').count(), 5);
      await tap('A week later');
      await write();
      assert.equal(total(await get()), 2 * number);
      if (number === 25) {
        await dot('performance');
        await shot('route-copy');
        await p.locator('.wl-right').getByRole('button', { name: 'Return to pages' }).tap();
      }
      if (number % 10 === 0) console.log(number, 'complete reports with follow-up letters');
    }
    await dot('performance');
    await shot('letter-copy');
    const downloaded = p.waitForEvent('download');
    await tap('Download my whole paper (.txt)');
    const copy = readFileSync(await (await downloaded).path(), 'utf8');
    for (const w of stories) assert(copy.includes(w.title));
    await p.getByLabel('Read issue').selectOption('NEW-51');
    await dot('performance');
    assert.equal(await p.locator('[data-finished] .wl-language').count(), 2);
    assert.deepEqual(errors, []);
    const count = total(await get());
    await tap('My shelf');
    await p.getByLabel('Find a work').fill('NEW-12');
    await dot('work', 'NEW-12');
    await dot('performance');
    assert.equal(await p.locator('[data-finished] .wl-language').count(), 7);
    console.log(
      count,
      'newspaper pages through shelf, clippings, mobile and reading copies, no page errors'
    );
  }
  try {
    if (process.env.GOGO_WRITER_PLAYBACK === '1') await playback();
    else if (process.env.GOGO_WRITER_PROJECT === '1') await projectChecks();
    else if (process.env.GOGO_WRITER_BOOK === '1') await books();
    else if (process.env.GOGO_WRITER_VISIT === '1') await visits();
    else if (process.env.GOGO_WRITER_PRESS === '1') await press();
    else {
      await enter();
      await shot('home');
      await btn('Open the first page').focus();
      await p.keyboard.press('Enter');
      await dot('mark', 0);
      assert.equal((await model()).stage, 'source');
      await dot('mark', (await model()).page.proof[0]);
      await p.setViewportSize(phone);
      await shot('opening');
      await dot('choice', 1);
      await dot('choice', 0);
      await dot('write', 0);
      await dot('tile', 0);
      await enter();
      assert.deepEqual((await model()).draft.tiles, [0]);
      await tap('Check my line');
      assert.equal((await model()).stage, 'write');
      await shot('tiles');
      for (let i = 1; i < (await model()).words.length; i++) await dot('tile', i);
      await tap('Check my line');
      await dot('publish');
      await btn('Write the next page').focus();
      await pause();
      await pressPad(0);
      assert.equal((await model()).i, 1);
      await dot('mark', (await model()).page.proof[0]);
      await dot('choice', 0);
      await dot('choice', 1);
      await dot('write', 1);
      await tap('Type in Arabic');
      const input = p.getByLabel('Write the chosen line');
      await input.fill('Private practice');
      await input.press('Enter');
      assert(!JSON.stringify(await raw()).includes('Private practice'));
      await input.fill((await model()).write.ar);
      await input.press('Enter');
      await dot('publish');
      await p.setViewportSize(small);
      for (let i = 2; i < 8; i++) {
        await dot('next');
        await write({ pic: i === 6 ? 'two' : null });
      }
      await dot('performance');
      await tap('Read the beginning first');
      await shot('reading');
      await p.locator('.wl-right').getByRole('button', { name: 'Return to pages' }).tap();
      assert.equal(total(await get()), 8);
      console.log('Book kept across reload, controller and keyboard, eight original pages');
      await open('STR-OAS-01');
      await tap('Help with Arabic');
      await write({ pic: 'visitor' });
      assert.equal(await btn('Rewrite this page').count(), 0);
      await p.setViewportSize(desktop);
      await enter(true);
      await open('NEW-01');
      await write({ pic: 'news' });
      await tap('A week later');
      await write({ pic: 'week' });
      await dot('performance');
      await shot('both');
      await open('PRO-01');
      await write({ pic: 'guide' });
      if (!fast) {
        for (let i = 1; i < 20; i++) {
          await dot('next');
          await write();
        }
        await dot('performance');
        await shot('handover');
        console.log('20 editorial steps and the complete reader copy');
      }
      await open('PLA-1');
      await write({ pic: 'play' });
      if (!fast) {
        for (let i = 1; i < 20; i++) {
          await dot('next');
          await write();
        }
        await dot('performance');
        await tap('Take the second part');
        await dot('cue', 0);
        await dot('actor', 0);
        await tap('Ask the prompter');
        await dot('cue', 1);
        await p.getByLabel('Choose scene').selectOption('19');
        await dot('cue', 38);
        await dot('actor', 0);
        await shot('curtain');
        assert(await p.getByText(/Curtain · Scene 20 of 20/).count());
        console.log('20 linked cues through curtain, recast the second role');
      }
      await p.setViewportSize(phone);
      await open('STR-OAS-02');
      await write({ stop: true });
      await tap('Add my own words');
      const note = 'Private mock-up writing';
      await p.getByLabel('Personal paragraph').fill(note);
      const event = p.waitForEvent('download');
      await tap('Download this work (.txt)');
      const file = await event;
      assert(readFileSync(await file.path(), 'utf8').includes(note));
      await dot('publish');
      assert(!JSON.stringify(await raw()).includes(note));
      await tap('Close');
      await tap('Stay in the room');
      await tap('Close');
      await tap('Close without keeping private text in the game');
      await p.locator('.wl-panel').waitFor({ state: 'detached' });
      assert.deepEqual(errors, []);
      console.log(
        total(await get()),
        'steps, protected writing and download, 320/390/1366, no page errors'
      );
    }
  } catch (err) {
    console.error(err);
    const v = await model();
    console.log(errors, v.book.id, v.i, v.stage);
    throw err;
  }
} finally {
  await browser.close();
}
