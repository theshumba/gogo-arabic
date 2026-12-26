// Disposable playthrough. Send no text to services. Use the shared silent slot only.
import { createServer } from 'vite';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { firefox } from '../silent-firefox.mjs';
import { unfold, hasReading, lengthsFor } from '../../../src/revamp/bookshelf/long.js';
import { longKey, chapterKey } from '../../../src/revamp/bookshelf/longMarks.js';
import { cardKey, voices } from '../../../src/revamp/bookshelf/campCard.js';
import { threadKey } from '../../../src/revamp/bookshelf/blueThread.js';
import { bookshelfKey } from '../../../src/revamp/bookshelf/progress.js';
import { cardLabel, loosePages } from '../../../src/revamp/bookshelf/binding.js';
import { titleById as byId, openVolume } from '../../../src/revamp/bookshelf/volumes.js';
const port = 3198,
  folder = process.env.GOGO_SHELF_PLAY || '/tmp/gogo-shelf-dec/play';
mkdirSync(folder, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-shelf-dec/vite',
  server: { port, strictPort: true, host: '127.0.0.1', hmr: false },
  logLevel: 'error',
});
const laptop = { width: 1360, height: 930 },
  small = { width: 320, height: 690 },
  phone = { width: 390, height: 844 };
let browser;
try {
  await server.listen();
  browser = await firefox.launch();
  const p = await browser.newPage({ viewport: laptop, hasTouch: true });
  p.setDefaultTimeout(6200);
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await p.addInitScript(() => {
    localStorage.setItem('gogo-revamp:sound-off', '1');
    localStorage.setItem(
      'gogo-revamp:settings',
      JSON.stringify({ reducedMotion: true, largeText: true })
    );
    window.demoPad = {
      connected: true,
      buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
      axes: [0, 0],
    };
    Object.defineProperty(navigator, 'getGamepads', { value: () => [window.demoPad] });
  });
  const pad = async (i) => {
    for (const held of [true, false]) {
      await p.evaluate(
        ([idx, v]) => {
          window.demoPad.buttons[idx].pressed = v;
        },
        [i, held]
      );
      await p.waitForTimeout(145);
    }
  };
  const panel = p.locator('.ls-frame'),
    paper = p.locator('.ls-sheet');
  const tap = (name) =>
    panel
      .getByRole('button', { name, exact: typeof name === 'string' })
      .first()
      .tap();
  const stack = (text) =>
    paper.locator('.ls-options button').filter({ hasText: text }).first().tap();
  const next = () => paper.locator('.ls-next').first().tap();
  const status = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), bookshelfKey);
  const shot = async (name, top = true) => {
    await p.evaluate(() => document.fonts.ready);
    const overflow = await panel.evaluate((el, top) => {
      if (top) el.scrollTop = 0;
      return el.scrollWidth - el.clientWidth;
    }, top);
    await p.screenshot({ path: join(folder, name + '.png') });
    assert(overflow <= 1, name + ' horizontal overflow ' + overflow);
    assert.deepEqual(errors, []);
  };
  async function boot(palace = true) {
    await p.goto('http://127.0.0.1:' + port + '/play?skip-title', {
      waitUntil: 'domcontentloaded',
      timeout: 90000,
    });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(async (pal) => {
      const { restoreJourney } = await import('/src/store/slices/openingSlice.js');
      const { store } = window.__gogoRevamp;
      const o = store.getState().opening;
      store.dispatch(
        restoreJourney({
          ...o,
          facts: {
            ...o.facts,
            errand: true,
            metMum: true,
            ...(pal
              ? {
                  boundManuscript: true,
                  heardMumRoad: true,
                  roadOpen: true,
                  royalMasterPassed: true,
                }
              : {}),
          },
        })
      );
    }, palace);
    const button = p.getByRole('button', { name: 'Menu', exact: true });
    const item = p.getByRole('menuitem', { name: 'The long shelf', exact: true });
    await button.or(item).or(panel).first().waitFor();
    if (!(await panel.isVisible()) && !(await item.isVisible())) await button.tap();
    await item.or(panel).first().waitFor();
    if (!(await panel.isVisible())) await item.tap();
    await panel.waitFor();
  }
  async function build(line) {
    for (const word of line.ar.split(' '))
      await paper
        .getByRole('button', { name: word, exact: true })
        .and(paper.locator('.ls-tiles button:enabled'))
        .first()
        .tap();
    await next();
  }

  const find = (text) =>
    paper
      .locator('.ls-grid button')
      .filter({ has: p.getByText(text, { exact: true }) })
      .first()
      .tap();
  async function read(t, start = 0) {
    for (const [i, row] of t.pages.entries()) {
      if (i < start) continue;
      const h = row.chapter;
      if (row.test) {
        const moment = t.moments?.[h.index + 1];
        if (moment) {
          if (h.index === 12) await p.setViewportSize(small);
          const block = paper.getByRole('region', { name: moment.title });
          await tap('Take Widad’s place · ' + moment.title);
          await tap('Translate your lines');
          assert.equal(await block.locator('.ls-line').first().textContent(), moment.opening.ar);
          for (const [j, opt] of moment.turns.entries()) {
            await block.locator('.ls-threads button').filter({ hasText: opt.ar }).tap();
            const reply = block.locator('.ls-bank');
            await reply.getByText(opt.after, { exact: true }).waitFor();
            assert.equal(await reply.locator('.ls-line').textContent(), opt.reply.ar);
            await reply.getByRole('button', { name: 'Show meaning', exact: true }).tap();
            await reply.getByText(opt.reply.en, { exact: true }).waitFor();
            if (j === 1) {
              await shot('table-' + (h.index + 1), false);
              await tap('Try a different turn');
              assert(
                await block
                  .locator('.ls-threads button[aria-pressed="true"]')
                  .evaluate((el) => document.activeElement === el)
              );
              if (h.index === 12) await shot('six-stitches', false);
            }
          }
          await tap('Step back · ' + moment.title);
          if (h.index === 12) await p.setViewportSize(phone);
        }
        if (t.moments && h.index === 27) {
          await tap('Widad’s last word');
          const card = paper.getByRole('region', { name: 'Tomorrow at the fire' });
          await card.getByText('Leave a space', { exact: true }).tap();
          await tap('Turn the card towards Burhan');
          await card.getByText(/At the record tent/).waitFor();
          assert.equal(await p.evaluate((k) => localStorage.getItem(k), cardKey), '4');
          await shot('deliberate-blank', false);
          await tap('Fold the card');
        }
        if (t.rehearsals?.[h.index + 1]) {
          const task = t.rehearsals[h.index + 1];
          const box = paper.getByRole('region', { name: 'Halima’s strip' });
          const line = (n) =>
            box.locator('.ls-threads button').filter({ hasText: task.slips[n].ar }).tap();
          const send = async () => {
            await tap('Speak through the door');
          };
          await tap('Try Halima’s strip · ' + task.title);
          await tap('Show meanings');
          await line(0);
          await line(2);
          await line(4);
          await send();
          await box.getByText(task.slips[4].hint, { exact: true }).waitFor();
          await line(4);
          await line(1);
          await send();
          await box.getByText('A voice from the council').waitFor();
          assert.equal(await box.locator('.ls-line').textContent(), task.after.ar);
          await tap('Start another strip');
          const order = [0, 1, 2].filter((k) => task.slips[k].role !== task.slips[3].role);
          for (const n of [order[0], 3, order[1]]) await line(n);
          await send();
          await box.getByRole('button', { name: 'Show meaning', exact: true }).tap();
          await box.getByText(task.slips[3].after.en, { exact: true }).waitFor();
          await shot('strip-' + (h.index + 1), false);
          await tap('Put the strip away · ' + task.title);
        }
        if (t.inspectLeaf && h.index === 19) {
          await tap('Put page nine under the lamp');
          const light = paper.getByRole('region', { name: 'Under the lamp' });
          const face = () => light.locator('.ls-line').first().textContent();
          assert.equal(await face(), 'بَابُ النَّخْلِ');
          await light.getByRole('button', { name: 'Show meaning', exact: true }).tap();
          await shot('lamp-light', false);
          await tap('Window');
          assert.equal(await face(), 'بَابُ النَّحْلِ');
          await shot('window-light', false);
          await tap('Tilt the book');
          assert.equal(await face(), 'بَابُ النَّخْلِ');
          await shot('edge-light', false);
          await tap('See the three meanings');
          await light.getByText('Lubna changed the leaf.', { exact: true }).tap();
          await light.getByText(/Has this leaf moved/).waitFor();
          await light.getByText('Something on the leaf reflects the light.', { exact: true }).tap();
          await light.getByRole('button', { name: 'Show meaning', exact: true }).last().tap();
          await light.getByText(/Follow the line, Basma/).waitFor();
          await shot('the-knot', false);
          await tap('Close the binding table');
        }
        if (t.sources && [13, 18, 23, 27].includes(h.index)) {
          await tap('Trace the forty copies');
          const box = paper.getByRole('region', { name: 'The copyists’ box' });
          await tap('Match the four marks');
          await box.getByText('Blue stitch · Nuha', { exact: true }).waitFor();
          await tap('Cover the key');
          await tap('Translate the choices');
          const pair = box.getByRole('combobox');
          assert.equal(await pair.first().locator('option').count(), 40);
          const respond = async (k) =>
            box
              .getByText(t.sources.replies.find((r) => r.kind === k).en, { exact: true })
              .first()
              .tap();
          await respond('first');
          await box.getByText(t.sources.hints[0], { exact: true }).waitFor();
          await respond('siblings');
          await box.getByText(/Ghanim › Lubna › Rabab/).waitFor();
          if (h.index === 13) {
            await shot('two-hands', false);
            for (const current of t.sources.visits.slice(1)) {
              await tap('Draw another pair');
              assert.deepEqual(
                await pair.evaluateAll((ps) => ps.map((p) => Number(p.value))),
                current
              );
              await respond(t.sources.closest(...current));
              await box.getByText('Two lines back to the box').waitFor();
            }
            await tap('First pair');
            await pair.first().selectOption('39');
            await pair.last().selectOption('30');
            await box.getByText('Your pair', { exact: true }).waitFor();
            await respond('second');
            await box.getByText(/Ghanim › Abu Hind › Muna/).waitFor();
            await shot('new-pair', false);
            await tap('Restore Basma’s pair');
          }
          await tap('Close the copyists’ box');
        }
        if (t.replies && [0, 1, 27].includes(h.index)) {
          const box = paper.locator('.ls-thread');
          await tap('Sakina’s replies · ' + (h.index === 27 ? 3 : h.index + 1));
          const read = box.locator('.ls-line');
          const reply = t.replies[h.index][h.index === 1 ? 1 : 0];
          assert.equal(await read.textContent(), reply.ar);
          await box.getByRole('button', { name: 'Show meaning' }).tap();
          await box.getByText(reply.en, { exact: true }).waitFor();
          await tap('Lay the original beside it');
          assert.equal(await read.last().textContent(), h.lines[1].ar);
          await shot('writing-back-' + h.index, false);
          await tap('Cover the original');
          await tap('Fold her reply · ' + (h.index === 27 ? 3 : h.index + 1));
        }
        const offered = paper.locator('.ls-options button');
        await offered.first().waitFor();
        if (h.variant) {
          const v = h.variant;
          if (!h.index) {
            await tap(v.miss);
            await paper.getByText(v.why, { exact: true }).waitFor();
            await tap('Compare the source');
            await shot('source-' + t.id);
          }
          await tap(v.answer);
          await tap('Find the evidence');
        }
        if (!h.index) {
          await offered.filter({ hasNotText: h.lines[h.check.at].ar }).first().tap();
          await tap('Compare pages');
          await shot('clue-' + t.id);
        }
        await stack(h.lines[h.check.at].ar);
        if (!h.index) {
          await stack(h.check.miss.ar);
          await tap('Read the page again');
          await shot('reader-' + t.id);
        }
        await stack(h.check.answer.ar);
        if (t.id === 'SHE-3-16' && h.index === 3) {
          const tiles = paper.locator('.ls-tiles');
          await tiles.getByRole('button', { name: 'وَجَدَ', exact: true }).tap();
          await tiles.getByRole('button', { name: 'الْجَمَلَ', exact: true }).tap();
          await paper.getByText(/Compare the last vowel/).waitFor();
          await shot('case-' + t.id);
          await tiles.getByRole('button', { name: 'الْجَمَلُ', exact: true }).tap();
          await tiles.getByRole('button', { name: 'يُوسُفَ', exact: true }).tap();
          await next();
        } else await build(h.check.answer);
      } else {
        await paper.locator('.ls-line').waitFor();
        if (t.replies && row.within === 1 && [0, 1, 27].includes(h.index)) {
          const pen = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), threadKey);
          const mark = h.index === 1 ? 'Keep this bit' : 'This bit drags';
          if (!h.index) {
            await p.setViewportSize(small);
            await tap('Keep this bit');
            assert.equal((await pen())[0], 2);
            await tap('Lift the thread');
            assert.equal((await pen())[0], 0);
          }
          await tap(mark);
          assert.equal((await pen())[h.index], h.index === 1 ? 2 : -2);
          assert.equal((await status()).marks[t.id][0], i);
          if (!h.index) {
            await shot('loose-thread', false);
            await tap('My shelf');
            await boot(true);
            await tap('Ribbons');
            await find(t.title);
            await paper.getByText(/Page 2 · This bit drags/).waitFor();
            await p.setViewportSize(phone);
          }
        }
        if (!i && t.id === 'SHE-4-01') {
          await tap('Read continuously');
          await tap('Show all captions');
          await shot('continuous-' + t.id);
          assert.equal((await status()).marks[t.id][0], 0);
          await tap('Page 2 · Read here');
          await tap('My shelf');
          await tap('Ribbons');
          await find(t.title);
          await paper.getByText(/Page 2 of/).waitFor();
          await tap('Back a page');
        }
        if (t.id === 'SHE-4-04' && h.index === 0 && row.within === 9) {
          await tap('Case notes');
          const notes = panel.locator('.ls-clips');
          const chapters = notes.getByRole('combobox', { name: 'Chapter to compare' });
          const pages = notes.getByRole('combobox', { name: 'Page to compare' });
          assert.equal(await chapters.locator('option').count(), 1);
          assert.equal(await pages.locator('option').count(), 10);
          await tap('Pin this page');
          await tap('Back to the text');
          assert.equal((await status()).marks[t.id][0], i);
        }
        if (t.id === 'CIR-02' && h.index === 3 && row.within === 12) {
          const notes = panel.locator('.ls-clips');
          await tap('Case notes');
          await tap('Pin this page');
          await notes.getByRole('combobox', { name: 'Chapter to compare' }).selectOption('0');
          await notes.getByRole('combobox', { name: 'Page to compare' }).selectOption('9');
          await tap('Pin this page');
          await notes.getByRole('button', { name: 'Show meaning' }).tap();
          await notes.getByText(/We have enough of your writing/).waitFor();
          await shot('notes-' + t.id, false);
          await tap('1 · Ch 4, p 13');
          await notes.getByRole('button', { name: 'Show meaning' }).tap();
          await notes.getByText(/I want to go to see their handwriting/).waitFor();
          await tap('Fold notes · 2/3');
          assert.equal((await status()).marks[t.id][0], i);
        }
        if (t.id === 'SHE-4-04' && h.index === 5 && row.within === 10) {
          await tap('Case notes · 1/3');
          const notes = panel.locator('.ls-clips');
          await tap('Pin this page');
          await notes.getByRole('combobox', { name: 'Chapter to compare' }).selectOption('2');
          await notes.getByRole('combobox', { name: 'Page to compare' }).selectOption('3');
          await tap('Pin this page');
          await tap('1 · Ch 1, p 10');
          await notes.getByRole('button', { name: 'Show meaning' }).tap();
          await notes.getByText(/On the back of my measure/).waitFor();
          await shot('notes-' + t.id, false);
          await tap('2 · Ch 6, p 11');
          await tap('Unpin this page');
          await tap('Fold notes · 2/3');
          assert.equal((await status()).marks[t.id][0], i);
        }
        if (t.id === 'SHE-3-16' && h.index === 2 && row.within === 1) {
          await paper.locator('.ls-term').filter({ hasText: 'الْجَمَلِ' }).first().tap();
          await paper
            .locator('.ls-gloss')
            .filter({ hasText: /the camel/ })
            .waitFor();
          await paper.locator('.ls-term').filter({ hasText: 'الْجُمَلِ' }).first().tap();
          await paper
            .locator('.ls-gloss')
            .filter({ hasText: /the sentences/ })
            .waitFor();
          await shot('gloss-' + t.id, false);
        }
        if (row.within === 0) {
          await tap('Show meaning');
          await shot('read-' + t.id + '-' + h.index);
        }
        await next();
      }
    }
  }
  async function readExtended(id) {
    const t = await openVolume(byId.get(id));
    const lengths = lengthsFor(t);
    let firstVisit = true;
    const choice = async () => {
      await tap(t.isCircle ? 'Evening circle' : 'All books');
      await paper.getByLabel('Reading length').selectOption(lengths.both ? 'both' : 'parts');
      await paper.getByRole('searchbox').fill(t.title);
      const row = paper.locator('.ls-grid button').first();
      assert((await row.textContent()).includes(lengths.label));
      if (firstVisit) {
        if (!t.find) assert((await row.textContent()).includes(lengths.words));
        await shot('lengths-' + t.id);
        firstVisit = false;
      }
      await find(t.title);
    };
    await choice();
    const at = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), longKey);
    for (const h of t.chapters) {
      if (!hasReading(t, h.index)) break;
      const ext = await unfold(t, h.index);
      const s = ext.chapter;
      const k = chapterKey(t.id, h.index);
      if (!h.index || !lengths.both) await tap('Read the longer chapter');
      await paper.getByText(s.name, { exact: true }).waitFor();
      await tap('Show meaning');
      await shot('expanded-' + t.id + '-' + h.index);
      if (!h.index) {
        await p.setViewportSize(small);
        await tap('Read continuously');
        await tap('Show all captions');
        await tap('Page 3 · Read here');
        await shot('long-break-' + t.id);
        assert.equal((await at()).pages[k], 2);
        assert.equal((await status()).marks[t.id][0], 0);
        await tap('Word help');
        await paper.locator('.ls-bank').waitFor();
        await tap('Short edition');
        await tap('My shelf');
        await boot(true);
        await choice();
        await tap('Open longer ribbon');
        await paper.getByText('Page 3 of ' + s.lines.length, { exact: true }).waitFor();
        await tap('Back a page');
        assert.equal((await at()).pages[k], 2);
        await tap('Back to my longer ribbon');
        await tap('Read from the start');
        if (lengths.both) {
          await tap('Keep reading longer chapters');
          await shot('keep-long-' + id);
          await tap('Longer chapters on · Ask each time');
          await tap('Keep reading longer chapters');
        }
        await p.setViewportSize(phone);
      }
      await paper.getByText('Page 1 of ' + s.lines.length, { exact: true }).waitFor();
      for (const [j, line] of s.lines.entries()) {
        await paper.locator('.ls-reading .ls-line').first().waitFor();
        assert.equal(
          (await paper.locator('.ls-reading .ls-line').first().textContent()).trim(),
          line.ar
        );
        if (j === 1) await shot('extended-phone-' + t.id + '-' + h.index);
        await next();
      }
      await stack(s.lines[s.check.at].ar);
      await stack(s.check.miss.ar);
      await tap('Read the page again');
      await shot('extended-evidence-' + t.id + '-' + h.index);
      await stack(s.check.answer.ar);
      await build(s.check.answer);
      await paper.locator('.ls-proof').waitFor();
      assert.equal((await at()).pages[k], s.lines.length + 1);
      assert.equal((await status()).marks[t.id][0], h.start + h.lines.length);
      if (h.variant) {
        await tap(h.variant.answer);
        await tap('Find the evidence');
      }
      await stack(h.lines[h.check.at].ar);
      await stack(h.check.answer.ar);
      await build(h.check.answer);
      assert.equal((await status()).marks[t.id][0], h.start + h.lines.length + 1);
      await p.setViewportSize(laptop);
      console.log('Both ribbons', k, s.lines.length, ext.added);
    }
    await tap('My shelf');
  }
  const hen = byId.get('SHE-1-01'),
    drawer = byId.get('SHE-1-17'),
    circle = byId.get('CIR-01');
  try {
    if (process.env.GOGO_LONG) {
      await boot(true);
      for (const id of process.env.GOGO_LONG.split(',')) await readExtended(id);
    } else if (process.env.GOGO_BOOK) {
      const selected = await openVolume(byId.get(process.env.GOGO_BOOK));
      await boot(true);
      await tap(selected.isCircle ? 'Evening circle' : 'All books');
      await paper.getByRole('searchbox').fill(selected.title);
      const title = selected.find ? 'An unmarked drawer' : selected.title;
      await paper
        .locator('.ls-grid strong')
        .first()
        .and(p.getByText(title, { exact: true }))
        .waitFor();
      await find(title);
      if (selected.find) {
        if (selected.sources || selected.moments) {
          await tap(selected.find.drawer === 0 ? 'Right drawer' : 'Left drawer');
          await paper.getByText(/Read Dima’s clue again/).waitFor();
          await tap('Show meaning');
          await shot('drawer-' + selected.id);
        }
        await tap(['Left drawer', 'Middle drawer', 'Right drawer'][selected.find.drawer]);
        await tap('Open this copy');
      }
      await p.setViewportSize(phone);
      await read(selected);
      await tap('Pass it on');
      await build(selected.yes.model);
      assert.deepEqual((await status()).marks[selected.id], [selected.pages.length, 1, 0, 0]);
      await shot('finished-' + selected.id);
      if (selected.sources) {
        await tap('Trace the forty copies');
        await p.setViewportSize(laptop);
        await tap('Next pair');
        await shot('two-slip-desk', false);
        await tap('Close the copyists’ box');
        await tap('Put page nine under the lamp');
        await tap('Window');
        await tap('Tilt the book');
        await shot('lamp-on-table', false);
        await tap('Close the binding table');
      }
      if (selected.replies) {
        await p.setViewportSize(laptop);
        await tap('Sakina’s replies · 3');
        await paper.getByLabel('Letter from Sakina').selectOption('1');
        const letter = paper.locator('.ls-thread');
        await letter.getByRole('button', { name: 'Show meaning' }).tap();
        assert.equal(await letter.locator('.ls-line').textContent(), selected.replies[1][1].ar);
        await tap('Lay the original beside it');
        await shot('three-threads', false);
        await tap('Fold her reply · 3');
      }
      if (selected.moments) {
        await p.setViewportSize(laptop);
        await tap('Widad’s last word');
        const card = paper.getByRole('region', { name: 'Tomorrow at the fire' });
        await card.getByText(/At the record tent · Leave a space/).waitFor();
        await card.getByText('Maha', { exact: true }).tap();
        await card.getByRole('button', { name: 'Show meaning', exact: true }).tap();
        await card.getByText(/Maha will tell/).waitFor();
        assert.equal(await p.evaluate((k) => localStorage.getItem(k), cardKey), '4');
        await tap('Turn the card towards Burhan');
        assert.equal(await p.evaluate((k) => localStorage.getItem(k), cardKey), '2');
        await shot('maha-card', false);
        await tap('Fold the card');
        await tap('Take Widad’s place · The time it takes to sew');
        await tap('Translate your lines');
        await shot('first-words', false);
        await tap('Step back · The time it takes to sew');
      }
      await tap('Mend loose pages');
      if (selected.chapters.length > 1) {
        await tap('Next chapter');
        await tap('Previous chapter');
      }
      await tap('Whole pages');
      await tap('Page openings');
      await tap('Compare captions');
      await tap('Fold captions');
      const ch = selected.chapters[0];
      const { order } = loosePages(selected, 0);
      const insert = (i) => stack(cardLabel(ch.lines, order, order[i]));
      for (const n of [0, 2, 1]) await insert(n);
      await tap('Check the binding');
      await paper.getByText(/The first break/).waitFor();
      await shot('broken-' + selected.id, false);
      await tap('Keep the right pages');
      await p.setViewportSize(laptop);
      await shot('binding-' + selected.id);
      await insert(1);
      await insert(2);
      await tap('Check the binding');
      await paper.getByText(/Pages restored/).waitFor();
      await tap('Next restored page');
      await tap('Next restored page');
      if (ch.lines.length > 3) await tap('Another bundle');
      await tap('Finish mending');
      assert.deepEqual((await status()).marks[selected.id], [selected.pages.length, 1, 0, 0]);
      if (selected.replies || selected.moments) {
        for (const [room, label] of selected.moments
          ? [['record-tent', 'writing table']]
          : [
              ['bedroom', 'bookshelf'],
              ['manuscript-hall', 'the manuscript'],
            ]) {
          await tap('Close');
          await p.waitForFunction(() => !window.__gogoRevamp.scene()?.frozen);
          await p.setViewportSize(room === 'bedroom' ? phone : laptop);
          await p.evaluate((placeId) => {
            window.__gogoRevamp.scene().scene.restart({ placeId });
          }, room);
          await p.waitForFunction((id) => {
            const s = window.__gogoRevamp.scene();
            return s?.place?.id === id && s.walker && !s.leaving && !s.frozen;
          }, room);
          await p.waitForTimeout(500);
          await p.evaluate((name) => {
            const s = window.__gogoRevamp.scene();
            const target = s.looks.find((x) => x.name === name);
            for (const sq of target.squares) {
              s.tap(...sq);
              if (s.pendingFace || s.pendingStand || s.frozen) return;
            }
            throw Error('No approach to ' + name);
          }, label);
          await p.locator('.tb').waitFor({ timeout: 32000 });
          for (let i = 0; i < 8 && !(await p.locator('.tb-trip').count()); i++) {
            await p.keyboard.press('Space');
            await p.waitForTimeout(180);
          }
          const link = p
            .locator('.tb-trip')
            .filter({ hasText: selected.moments ? 'Widad’s last word' : 'Sakina’s last letter' });
          await link.waitFor();
          if (selected.replies) assert.equal(await p.locator('.tb-trip').count(), 2);
          await p.screenshot({
            path: join(folder, (selected.moments ? 'widad-' : 'sakina-') + room + '.png'),
          });
          if (room === 'bedroom' || selected.moments) await link.tap();
          else await p.keyboard.press('t');
          await paper.getByRole('heading', { name: selected.title, exact: true }).waitFor();
          await tap('See your slip');
          await paper.getByText(selected.yes.ending, { exact: true }).waitFor();
          await shot('return-' + room);
          if (selected.moments) {
            await tap('Widad’s last word');
            await paper.getByText(/At the record tent · Maha/).waitFor();
            await tap('Close');
            await p.waitForFunction(() => !window.__gogoRevamp.scene()?.frozen);
            await p.evaluate(() => {
              const s = window.__gogoRevamp.scene();
              const { x, y } = s.people.find((w) => w.id === 'burhan').walker.position;
              s.tap(x, y);
            });
            const line = p.locator('.tb');
            await line.waitFor({ timeout: 20000 });
            await line.getByText(voices[1].en, { exact: true }).waitFor();
            const spoken = await line.locator('.ar-line .w.on').allTextContents();
            assert.equal(spoken.join(' '), voices[1].ar);
            await p.screenshot({ path: join(folder, 'burhan.png') });
          }
        }
      }
      console.log(selected.id + ' finished', await status());
    } else {
      await boot(false);
      await shot('01-window');
      await tap('Evening circle');
      await paper.getByText(/Visit Sadiqa/).waitFor();
      await tap('Invitation');
      await paper.locator('.ls-next').focus();
      await pad(0);
      await tap('Show meaning');
      await paper.locator('.ls-term').first().tap();
      await tap('Mark favourite');
      await shot('02-eggs');
      await tap('Resume');
      await tap('Pause');
      await tap('Next word');
      await next();
      await pad(1);
      assert.deepEqual((await status()).marks[hen.id], [1, 0, 0, 1]);
      await tap('Favourites');
      await find(hen.title);
      await tap('Ribbon');
      await tap('Back a page');
      await tap('Ribbon');
      await tap('Jump to ribbon');
      await read(hen, 1);
      await tap('Pass it on');
      await tap('My own Arabic');
      await tap('Word tray');
      await tap('أُحِبُّ');
      await tap('Undo word');
      await tap('Fold word tray');
      const text = 'ابحث عن الدجاجة التي تختفي من الكتاب';
      const draft = paper.locator('textarea');
      await draft.fill('أين أين أين');
      assert(await paper.getByRole('button', { name: 'Read back' }).isDisabled());
      await draft.fill(text);
      await tap('Read back');
      await shot('03-private');
      await tap('Revise');
      await tap('Read back');
      await tap(/I gave a reason/);
      await tap('Leave the slip');
      assert(!JSON.stringify(await status()).includes(text));
      assert.deepEqual((await status()).marks[hen.id], [hen.pages.length, 1, 1, 1]);
      await tap('Read again');
      await p.keyboard.press('Escape');
      await p.setViewportSize(phone);
      await tap('All books');
      await paper.getByRole('searchbox').fill('Huda');
      await find('An unmarked drawer');
      await tap('Left drawer');
      await tap('Middle drawer');
      await shot('04-hidden');
      await tap('Open this copy');
      await p.setViewportSize(small);
      await read(drawer);
      await tap('Save it for later');
      await build(drawer.no.model);
      assert.deepEqual((await status()).marks[drawer.id], [drawer.pages.length, 2, 0, 0]);
      await tap('Another invitation');
      await shot('05-small');
      await p.setViewportSize(laptop);
      await boot(true);
      await tap('Evening circle');
      await shot('06-circle');
      await find(circle.title);
      await read(circle);
      await tap('Pass it on');
      await build(circle.yes.model);
      await shot('07-done');
      assert.deepEqual((await status()).marks[circle.id], [circle.pages.length, 1, 0, 0]);
      await tap('My shelf');
      await tap('Evening circle');
      await find(circle.title);
      await paper.getByText(circle.yes.ending).waitFor();
      await tap('My shelf');
      await tap('All books');
      const filter = paper.getByRole('combobox', { name: 'Grade' });
      await filter.focus();
      await pad(0);
      await pad(0);
      assert.equal(await filter.inputValue(), '2');
      await shot('08-second-grade');
      const lamp = byId.get('SHE-2-16');
      await paper.getByRole('searchbox').fill(lamp.title);
      await find(lamp.title);
      await p.setViewportSize(phone);
      await read(lamp);
      await tap('Pass it on');
      await build(lamp.yes.model);
      await tap('From memory');
      await tap('Uncover a word');
      await tap('Uncover a word');
      await shot('08-from-memory');
      await next();
      await tap('Uncover the page');
      await tap('Cover again');
      await tap('Return to print');
      await tap('Show meaning');
      await shot('09-to-print');
      assert.deepEqual((await status()).marks[lamp.id], [lamp.pages.length, 1, 0, 0]);
      assert.deepEqual(errors, []);
      console.log('Shelf and circle reopened', await status());
    }
  } catch (e) {
    await p.screenshot({ path: join(folder, 'failure.png') });
    console.log((await p.locator('body').innerText()).slice(0, 900), errors);
    throw e;
  }
} finally {
  try {
    await browser?.close();
  } finally {
    await server.close();
  }
}
