// Use a fresh local save. Earlier trials are fixtures. The board, invitation,
// new evidence, summaries, typed answers and returns use the game's controls.
import { firefox } from '../silent-firefox.mjs';
import { passTrials } from '../trial-fixture.mjs';
import { OASIS_AND_LIBRARY, WORLDS } from '../worlds.mjs';
import { docket, readMatter } from '../../../src/revamp/inquiry/docket.js';
import { currentTurn } from '../../../src/revamp/inquiry/testimony.js';
import { stations } from '../../../src/revamp/inquiry/fields/stations.js';
import { fieldNote, fieldStops } from '../../../src/revamp/inquiry/table.js';
import { exhibit } from '../../../src/revamp/inquiry/models.js';
import { canonical } from '../../../src/revamp/study/text.js';
import { deskKey, isInquiry } from '../../../src/revamp/inquiry/progress.js';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const args = process.argv.slice(2);
const selected = docket.filter((l) => !args.length || args.includes(l.id));
assert(selected.length);
const station = selected.length === 1 && stations[selected[0].id];
const early = station?.world === 'Oasis';
const [, room, clue] = station
  ? fieldStops.find(([id]) => id === selected[0].id)
  : ['', 'small-council', 'Sadiqa’s table'];
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['localhost', '127.0.0.1'].includes(new URL(root).hostname));
const dir = process.env.GOGO_SHOTS || '/tmp/gogo-inquiry/hearing';
mkdirSync(dir, { recursive: true });
const browser = await firefox.launch();
try {
  const p = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 828 } });
  const errors = [];
  p.setDefaultTimeout(8500);
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('request', (r) => {
    if (r.url().includes('/voices/')) errors.push('voice in quiet mode');
  });
  await p.clock.install();
  await p.addInitScript(() => {
    localStorage.setItem(
      'gogo-revamp:settings',
      JSON.stringify({ reducedMotion: true, largeText: true })
    );
    window.pad = {
      connected: true,
      buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
      axes: [0, 0],
    };
    Object.defineProperty(navigator, 'getGamepads', { value: () => [window.pad] });
  });
  const press = async (id) => {
    // A newly opened menu deliberately ignores buttons held on entry.
    // Allow at least one full neutral frame before, during and after input.
    const frames = () =>
      p.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve(true)))
          )
      );
    await frames();
    for (const state of [true, false]) {
      await p.evaluate(
        ([i, on]) => {
          window.pad.buttons[i].pressed = on;
        },
        [id, state]
      );
      await frames();
    }
  };
  const shot = async (name) => p.screenshot({ path: dir + '/' + name + '.png' });
  const btn = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  try {
    await p.goto(root + '/play?quiet&skip-title', { timeout: 60000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    assert.deepEqual(
      await passTrials(
        p,
        early ? [] : [...OASIS_AND_LIBRARY, ...Object.values(WORLDS).flatMap((w) => w.trials)]
      ),
      []
    );
    await p.waitForFunction(() => !window.__gogoRevamp.scene().frozen);
    await p.evaluate((placeId) => {
      window.__gogoRevamp.scene().scene.restart({ placeId });
    }, room);
    const idle = () =>
      p.waitForFunction((placeId) => {
        const s = window.__gogoRevamp.scene();
        return s?.place?.id === placeId && s.walker && !s.leaving && !s.frozen;
      }, room);
    await idle();
    await p.waitForTimeout(500);
    const findClue = async () => {
      await p.evaluate((target) => {
        const s = window.__gogoRevamp.scene();
        const { x, y } = s.walker.position;
        const distance = ([a, b]) => Math.abs(a - x) + Math.abs(b - y);
        const choices = s.looks.find((o) => o.name === target).squares;
        const nearest = [...choices].sort((a, b) => distance(a) - distance(b));
        for (const square of nearest) {
          s.tap(...square);
          if (s.pendingFace || s.pendingStand || s.frozen) return;
        }
        throw Error('No way to approach ' + target + ' from ' + x + ',' + y);
      }, clue);
      await p.locator('.tb').waitFor({ timeout: 35000 });
      for (let i = 0; i < 6 && !(await p.locator('.tb-trip').count()); i++) {
        await p.keyboard.press('Space');
        await p.waitForTimeout(200);
      }
    };
    await findClue();
    const invite = p.locator('.tb-trip').filter({ hasText: station?.invite || 'Sadiqa' });
    await invite.waitFor();
    await shot(station ? station.scene + '-invitation' : 'invitation');
    assert((await invite.innerText()).includes(station?.invite || 'Sadiqa'));
    await invite.tap();
    const panel = p.locator('.iq-desk');
    const fits = async () =>
      assert(await panel.evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
    await panel.waitFor();
    if (station) {
      await btn('All files').tap();
      await btn('Long questions').waitFor();
      assert.equal(await btn('Patterns').isDisabled(), early);
      assert.equal(await btn('The small court').isDisabled(), early);
    } else await btn('The small court').waitFor();
    for (const [index, card] of selected.entries()) {
      const id = card.id,
        book = await readMatter(id);
      const heading = book.court ? 'The small court' : 'Long questions';
      const enter = async () => {
        if ((await btn(heading).getAttribute('aria-pressed')) !== 'true') await btn(heading).tap();
        const query = panel.locator('input[type=search]');
        if (await query.count()) await query.fill(id);
        await panel.locator('[data-matter="' + id + '"] button').tap();
        await btn('All files').waitFor();
      };
      await enter();
      const manual = index === 0;
      const choices = [];
      for (let at = 0; at < book.goal; at++) {
        const { t, i, slot, part, n, carry } = currentTurn(book, at, choices.join(''));
        const task = panel.locator('[data-current="' + at + '"] .iq-task');
        await task.waitFor();
        if (t.kind === 'choose' || (i === 0 && slot > 0)) {
          const node = task.locator('.iq-echo');
          assert((await node.textContent()).includes(part.sources[slot - 1].nod));
          if (manual && at === book.width) await shot(id + '-first-nod');
          await task.locator('button.primary').click();
        }
        if (at > 0 && i === 0 && !slot) assert((await panel.textContent()).includes(carry.after));
        if (t.kind === 'choose') {
          const pick = (index + n) % 2;
          const item = exhibit(id, n);
          if (item) {
            const board = panel.locator('[data-workbench]');
            await board.waitFor();
            const view = () => board.locator('canvas').evaluate((c) => c.toDataURL());
            const before = await view();
            await btn('Show ' + (stations[id]?.host || 'Sadiqa')).tap();
            await board.locator('.rr-mistake').waitFor();
            await board.locator('.iq-diagram').tap();
            assert.notEqual(before, await view());
            await btn(item.moves[item.answer]).tap();
            await btn('See the meaning').tap();
            await fits();
            await shot(id + '-mat-' + n);
            await btn('Show ' + (stations[id]?.host || 'Sadiqa')).tap();
            await btn(stations[id]?.take || 'Take this to the sitting').tap();
            await btn('Back to the model').waitFor();
          }
          assert(await task.locator('button.primary').isDisabled());
          await task.locator('.iq-options button').nth(pick).click();
          if (manual && n === 0) await shot(id + '-finding');
          await task.locator('button.primary').click();
          choices.push(pick);
        } else if (t.kind === 'page') {
          await btn(/^Read the page/).click();
          if (manual && at === 0) {
            await fits();
            await shot(id + '-phone');
            await btn(t.labels[1]).tap();
            await task.locator('[role=status]').waitFor();
            await btn('See the meaning').tap();
            await btn('All files').tap();
            await enter();
            await btn(/^Read the page/).click();
            await p.setViewportSize({ width: 1220, height: 860 });
            await fits();
            await shot(id + '-desk');
            await btn(t.labels[0]).focus();
            await press(0);
          } else await btn(t.labels[0]).click();
        } else {
          if (manual && at === 5) {
            const chips = task.locator('.rr-rack button');
            for (const word of canonical(t.ar).split(' ')) {
              const pos = await chips.evaluateAll(
                (els, w) => els.findIndex((b) => !b.disabled && b.innerText === w),
                word
              );
              assert(pos >= 0);
              await chips.nth(pos).click();
            }
            await shot(id + '-tray');
            await btn('Check the line').tap();
          } else {
            if (t.n <= 2 && (await btn('Type').getAttribute('aria-pressed')) !== 'true')
              await btn('Type').tap();
            const box = task.locator('textarea');
            await box.fill(t.ar);
            await box.press('Control+Enter');
          }
        }
        const file = await p.evaluate(
          ([k, id]) => JSON.parse(localStorage.getItem(k))?.files[id],
          [deskKey, id]
        );
        assert.equal(file?.marks.length, at + 1, id + ' step ' + at);
        assert.equal(file.choices, choices.join(''));
        if (manual) assert.equal(file.marks[0], '3');
        await fits();
      }
      await btn('Try every page again').waitFor();
      const final = book.parts.at(-1).ways[choices.at(-1)];
      assert((await panel.textContent()).includes(final.after));
      if (manual) {
        await shot(id + '-kept');
        await btn(/^Try the tricky parts/).tap();
        await btn(/^Read the page/).tap();
        await btn(book.parts[0].sources[0].pages[0].labels[0]).tap();
        await btn('Try every page again').waitFor();
        await p.setViewportSize({ width: 390, height: 828 });
      }
      if (book.parts.every((_, n) => exhibit(id, n))) {
        const save = () => p.evaluate((k) => localStorage.getItem(k), deskKey);
        const original = await save();
        if (id === 'INQ-04') {
          await btn('Write Basim a beginning').tap();
          await btn('A promise').tap();
          await btn('Orange blossom').tap();
          await btn('Show the meanings').tap();
          const first = panel.locator('.iq-first');
          const extra = 'وَأَخَذَ يَعُدُّ الْمَظَلَّاتِ.';
          await first.locator('textarea').fill(extra);
          await btn('Turn to page three').tap();
          await first.getByText(/trust his nose/).waitFor();
          await fits();
          await first.locator('h3').evaluate((el) => el.scrollIntoView({ block: 'start' }));
          await shot(id + '-page');
          await btn('Change my beginning').tap();
          await btn('Three knocks').tap();
          await btn('Turn to page three').tap();
          await first.getByText(/the last two knocks/).waitFor();
          const transfer = p.waitForEvent('download');
          await btn('Download my page').tap();
          const copy = await transfer;
          assert.equal(copy.suggestedFilename(), 'My-first-page.txt');
          const chunks = [];
          for await (const chunk of await copy.createReadStream()) chunks.push(chunk);
          const txt = Buffer.concat(chunks).toString();
          for (const bit of [extra, 'وَعَدَ', 'دَقَّةً', 'وَبِهَا عَرَفَ أُمَّهُ.'])
            assert(txt.includes(bit), bit);
          assert(!txt.includes('النَّارَنْجِ'));
          assert.equal(await save(), original);
          assert(!(await p.evaluate((s) => JSON.stringify(localStorage).includes(s), extra)));
          await p.setViewportSize({ width: 1220, height: 860 });
          await first.locator('h3').evaluate((el) => el.scrollIntoView({ block: 'start' }));
          await fits();
          await shot(id + '-turn');
          await p.setViewportSize({ width: 390, height: 828 });
        }
        if (id === 'INQ-05') {
          await btn('Play with Salim’s sister').tap();
          const stone = panel.locator('.iq-sister');
          assert(
            await stone
              .locator('.rr-switch button[aria-pressed="true"]')
              .evaluate((el) => document.activeElement === el)
          );
          await stone.locator('h3').evaluate((el) => el.scrollIntoView({ block: 'start' }));
          await shot(id + '-sister-start');
          await btn('Read it to her').tap();
          await stone.locator('.rr-mistake').waitFor();
          for (const [i, up] of [true, false, false, true].entries()) {
            if (i !== 2) await btn(up ? 'One above' : 'Two below').tap();
            assert.equal(
              (await stone.locator('.iq-stone').textContent()).trim(),
              up ? 'بِنْتٌ' : 'بَيْتٌ'
            );
            await btn('See the meaning').tap();
            await btn('Read it to her').tap();
            await fits();
            if (i === 1) {
              await stone.locator('h3').evaluate((el) => el.scrollIntoView({ block: 'start' }));
              await shot(id + '-sister');
              await p.setViewportSize({ width: 1220, height: 860 });
            }
            if (i === 3) {
              await stone.locator('h3').evaluate((el) => el.scrollIntoView({ block: 'start' }));
              await shot(id + '-sister-desk');
              await btn('Play again').tap();
              await p.setViewportSize({ width: 390, height: 828 });
            } else await btn('Her next question').tap();
          }
          await btn('Leave the stone').tap();
          assert.equal(await save(), original);
        }
        if (id === 'INQ-09') {
          const marketKey = 'gogo-revamp:journal-v1';
          const promise = () => p.evaluate((k) => localStorage.getItem(k), marketKey);
          const oldPromise = await promise();
          await btn('Keep Rim’s delivery book').tap();
          const cover = panel.locator('.iq-pockets');
          const pocket = (i) => cover.locator('[data-pocket="' + i + '"]');
          const mark = (value) =>
            cover.locator(value === '1' ? '[data-stamp]' : '[data-aside]').tap();
          const focus = (b) => b.evaluate((el) => el === document.activeElement);
          const report = cover.locator('[data-review]');
          const picture = async (k) => {
            await fits();
            await cover.locator('h3').evaluate((el) => el.scrollIntoView({ block: 'start' }));
            assert(
              await cover
                .locator('[data-pocket] small')
                .evaluateAll((nodes) =>
                  nodes.every(
                    (n) => n.clientHeight < parseFloat(getComputedStyle(n).fontSize) * 1.85
                  )
                ),
              'One line per pocket label'
            );
            await shot(id + '-book-' + k);
          };
          const totals = [0, 1, 0, 2, 2, 1];
          const slips = ['0100', '1001', '0110', '1001', '0001', '1011'];
          for (const [n, series] of slips.entries()) {
            if (n === 1) await p.setViewportSize({ width: 1220, height: 860 });
            if (n === 4) await p.setViewportSize({ width: 360, height: 796 });
            assert(await focus(btn('Seal the slip')));
            if (n !== 2) await btn('Show the meanings').tap();
            if (!n) await picture('first');
            for (const [k, d] of [...series].entries()) {
              assert.equal(await pocket(k).getAttribute('aria-pressed'), 'true');
              if (!n && k === 2) {
                await btn('Put the delivery book away').tap();
                await btn('Keep Rim’s delivery book').tap();
                assert.equal(await pocket(2).getAttribute('aria-pressed'), 'true');
              }
              if (n === 1 && k === 1) await p.keyboard.press('Enter');
              else await mark(!n && !k ? '1' : n === 2 && k === 2 ? '0' : d);
            }
            assert(await focus(report));
            await report.tap();
            if (n < 3) {
              await cover.locator('.rr-mistake').waitFor();
              assert.equal(await pocket(n).getAttribute('aria-pressed'), 'true');
              if (n === 1) {
                await cover.getByText(/same delivery as slip 1/).waitFor();
                await picture('copy');
              }
              await mark(series[n]);
              await report.tap();
            }
            const finding = (i) => cover.locator('[data-finding="' + i + '"]');
            await finding(0).waitFor();
            assert(await focus(finding(0)));
            await finding((totals[n] + 2) % 3).tap();
            await cover.locator('.rr-mistake').waitFor();
            if (n === 2 || n === 4) await picture(n);
            if (n === 3) {
              await pocket(3).tap();
              await mark('1');
              await report.tap();
            }
            await finding(totals[n]).tap();
            const next = cover.locator('[data-tomorrow]');
            await next.waitFor();
            assert(await focus(next));
            if (n === 1 || n === 5) await picture('done-' + n);
            await next.tap();
          }
          await btn('Put the delivery book away').tap();
          assert.equal(await save(), original);
          assert.equal(await promise(), oldPromise);
          await p.setViewportSize({ width: 390, height: 828 });
        }
        if (id === 'INQ-08') {
          await btn('Run the bread hatch').tap();
          const hatch = panel.locator('.iq-hatch');
          const dish = (n) => hatch.locator('[data-dish="' + n + '"]');
          const snap = async (name) => {
            await fits();
            await hatch.locator('h3').evaluate((el) => el.scrollIntoView({ block: 'start' }));
            await shot(id + '-hatch-' + name);
          };
          const focused = (b) => b.evaluate((el) => el === document.activeElement);
          for (const [i, request] of ['201', '022', '110', '102', '211', '020', '120'].entries()) {
            if (i === 1) await p.setViewportSize({ width: 1220, height: 860 });
            if (i === 4) await p.setViewportSize({ width: 360, height: 793 });
            if (i === 6) await p.setViewportSize({ width: 1220, height: 860 });
            assert(await focused(dish(0)));
            assert(await btn('Fill the bowl').isDisabled());
            for (let j = 0; j < 3; j++) {
              const pick = i === j ? (+request[j] + 1) % 3 : +request[j];
              if (!i && !j) await p.keyboard.press('Enter');
              else await dish(pick).tap();
              assert.equal(await dish(pick).getAttribute('aria-pressed'), 'true');
              if (!j && i !== 4) await btn('Show the meanings').tap();
              if (i === j || (i === 4 && j === 2) || (i === 3 && j === 1)) await snap(i);
              await btn(['Fill the bowl', 'Fold the bread', 'Check the ticket'][j]).tap();
            }
            if (i === 6) break;
            assert(await focused(btn('Serve the trays')));
            await btn('Serve the trays').tap();
            if (i < 3) {
              await hatch.locator('.rr-mistake').waitFor();
              assert(await focused(dish((+request[i] + 1) % 3)));
              if (i === 1) await snap('retry');
              await dish(+request[i]).tap();
              await btn('Check the ticket').tap();
              await btn('Serve the trays').tap();
            }
            const go = btn(i === 5 ? 'Write my own order' : 'Next order');
            assert(await focused(go));
            if (i === 5) await snap('ferry');
            await go.tap();
          }
          await snap('ticket');
          const transfer = p.waitForEvent('download');
          await btn('Download my order').tap();
          const copy = await transfer;
          assert.equal(copy.suggestedFilename(), 'Five-trays.txt');
          const chunks = [];
          for await (const chunk of await copy.createReadStream()) chunks.push(chunk);
          const txt = Buffer.concat(chunks).toString();
          for (const word of ['مَطْبَخِ', 'Ten plates', 'Three spoons of each.', 'two ends open'])
            assert(txt.includes(word), word);
          await btn('Open for breakfast').tap();
          assert(await focused(dish(0)));
          await btn('Close the bread hatch').tap();
          assert.equal(await save(), original);
          await p.setViewportSize({ width: 390, height: 828 });
        }
        if (id === 'INQ-07') {
          await btn('Weigh bags with Iman').tap();
          const scale = panel.locator('.iq-scale');
          const sack = (n) => scale.locator('[data-bag="' + n + '"]');
          const word = (n) => scale.locator('[data-weight="' + n + '"]');
          const at = (sel) => sel.evaluate((el) => el === document.activeElement);
          const record = async (name) => {
            await fits();
            await scale.locator('h3').evaluate((el) => el.scrollIntoView({ block: 'start' }));
            await shot(id + '-scale-' + name);
          };
          const proof = [
            ['01'],
            ['01'],
            ['0213', '02'],
            ['0213', '45'],
            ['031425', '01'],
            ['0213', '04'],
            ['0213', '01'],
            ['031425', '67', '06'],
          ];
          const right = [
            [2, 1],
            [0, 0],
            [3, 1],
            [5, 0],
            [1, 1],
            [4, 0],
            [0, 1],
            [7, 0],
          ];
          assert(await at(sack(0)));
          assert(await btn('Weigh').isDisabled());
          await p.keyboard.press('Enter');
          await btn('Undo').tap();
          assert(await btn('Weigh').isDisabled());
          for (const [i, batches] of proof.entries()) {
            if (i === 1) await p.setViewportSize({ width: 1220, height: 860 });
            if (i === 5) await p.setViewportSize({ width: 360, height: 793 });
            await btn('Show the meanings').tap();
            for (const [j, picks] of batches.entries()) {
              if (i === 2 && j === 0) {
                await btn('Suggest a comparison').tap();
                await btn('Place those bags').tap();
              } else for (const digit of picks) await sack(+digit).tap();
              await btn('Weigh').tap();
              assert(await at(sack(0)));
              assert(await word(0).isDisabled());
              if (!j) await record(i);
              if (!i) {
                await sack(0).tap();
                await word(1).tap();
                await scale.getByText(/That bag can’t explain/).waitFor();
                await sack(2).tap();
                await word(0).tap();
                await scale.getByText(/The bag fits/).waitFor();
              }
              if (i === 2 && j === 0) {
                await sack(3).tap();
                await word(1).tap();
                await scale.getByText(/More than one answer/).waitFor();
                assert(await at(btn('Compare again')));
              }
              if (j + 1 < batches.length) await btn('Compare again').tap();
            }
            const [n, w] = right[i];
            await sack(n).tap();
            await word(w).tap();
            const next = btn(i === 7 ? 'Another market day' : 'Next customer');
            await next.waitFor();
            assert(await at(next));
            await fits();
            if (i === 7) await record('done');
            await next.tap();
          }
          await btn('Close the little door').tap();
          await p.setViewportSize({ width: 390, height: 828 });
          assert.equal(await save(), original);
        }
        if (id === 'INQ-06') {
          await btn('Carry the river books').tap();
          const wrap = panel.locator('.iq-river');
          const pick = (d) => wrap.locator('[data-volume="' + d + '"]').tap();
          assert(await btn('Take the basket').isDisabled());
          await pick(0);
          await pick(1);
          await pick(2);
          await btn('Take the basket').tap();
          await wrap.locator('.rr-mistake').waitFor();
          assert(
            await wrap.locator('[data-volume="0"]').evaluate((el) => document.activeElement === el)
          );
          await pick(1);
          assert(await btn('Take the basket').isDisabled());
          await btn('Unpack').tap();
          for (const [i, arr] of ['120', '021', '012', '210', '102', '201'].entries()) {
            await btn('Show the meanings').tap();
            for (const digit of arr) await pick(digit);
            await fits();
            if (i < 2) {
              await wrap.locator('h3').evaluate((el) => el.scrollIntoView({ block: 'start' }));
              await shot(id + '-basket' + i);
            }
            await btn('Take the basket').tap();
            const advance = btn(i === 5 ? 'Another six rounds' : 'Next crossing');
            await advance.waitFor();
            assert(await advance.evaluate((el) => document.activeElement === el));
            if (i === 2) await p.keyboard.press('Enter');
            else await advance.tap();
            if (i === 0) await p.setViewportSize({ width: 1220, height: 860 });
          }
          assert(await btn('Take the basket').isDisabled());
          await btn('Put down the basket').tap();
          await p.setViewportSize({ width: 390, height: 828 });
          assert.equal(await save(), original);
        }
        await btn('Play with the models').tap();
        for (const [n, part] of book.parts.entries()) {
          const mat = exhibit(id, n);
          const board = panel.locator('[data-workbench]');
          if (n === 1) {
            await btn('Previous model').tap();
            await btn('Next model').tap();
          }
          assert((await board.innerText()).includes(mat.title));
          await btn(mat.moves[mat.answer]).tap();
          await btn('Show ' + (stations[id]?.host || 'Sadiqa')).tap();
          await btn('What you chose').tap();
          assert((await panel.textContent()).includes(part.ways[choices[n]].after));
          await fits();
          if (n === 0) await shot(id + '-replay');
          await btn(n + 1 < book.parts.length ? 'Next model' : 'Finish playing').tap();
        }
        await btn('Try every page again').waitFor();
        assert.equal(await save(), original);
        if (id === 'INQ-04') {
          await btn('Change my beginning').tap();
          assert(
            (await panel.locator('.iq-first textarea').inputValue()).includes('الْمَظَلَّاتِ')
          );
          await btn(/^Try the tricky parts/).tap();
          await btn(/^Read the page/).tap();
          await btn(book.parts[0].sources[0].pages[0].labels[0]).tap();
          await btn('Try every page again').waitFor();
          assert(
            (await panel.locator('.iq-first textarea').inputValue()).includes('الْمَظَلَّاتِ')
          );
          await btn('Fold my beginning').tap();
        }
      }
      await btn('All files').click();
      console.log(id, book.goal, choices.join(''));
    }
    const kept = await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), deskKey);
    assert(isInquiry(kept));
    if (station) {
      await btn('Close').tap();
      await idle();
      await findClue();
      await invite.waitFor();
      const note = fieldNote(room, clue, { getItem: () => JSON.stringify(kept) });
      assert(note && (await p.locator('.tb').textContent()).includes(note));
      await shot(station.scene + '-return');
    }
    assert.deepEqual(errors, []);
    console.log('Done', selected.length);
  } catch (e) {
    console.log(errors);
    console.log((await p.locator('body').textContent()).slice(-560));
    await shot('problem');
    throw e;
  }
} finally {
  await browser.close();
}
