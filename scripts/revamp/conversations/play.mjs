// Disposable playthrough. Send no text to services. Use the shared silent slot only.
import { createServer } from 'vite';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { firefox } from '../silent-firefox.mjs';
import { reverseTitles, rounds } from '../../../src/revamp/conversations/rounds.js';
import { conversationsKey } from '../../../src/revamp/conversations/progress.js';
import { byId, evidenceOptions, floor } from '../../../src/revamp/conversations/table.js';
const port = 3198,
  folder = process.env.GOGO_TALK_PLAY || '/tmp/gogo-talk-dec/play';
mkdirSync(folder, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-talk-dec/vite',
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
    localStorage.setItem(
      'gogo-revamp:journal-v1',
      JSON.stringify({ version: 1, records: { 'PAL-1': { step: 1, pick: 0 } } })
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
  const panel = p.locator('.tc-frame'),
    paper = p.locator('.tc-paper');
  const tap = (name) =>
    panel
      .getByRole('button', { name, exact: typeof name === 'string' })
      .first()
      .tap();
  const stack = (text) => paper.locator('.tc-stack button').filter({ hasText: text }).first().tap();
  const next = () => paper.locator('.tc-next').first().tap();
  const status = () => p.evaluate((k) => JSON.parse(localStorage.getItem(k)), conversationsKey);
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
            ...(pal ? { boundManuscript: true, heardMumRoad: true } : {}),
          },
        })
      );
    }, palace);
    await p.waitForTimeout(820);
    await p.keyboard.press('Escape');
    await p.getByRole('menuitem', { name: 'Conversations', exact: true }).tap();
    await panel.waitFor();
  }
  async function build(line) {
    for (const word of line.ar.split(' '))
      await paper
        .getByRole('button', { name: word, exact: true })
        .and(paper.locator('.tc-pieces button:enabled'))
        .first()
        .tap();
    await next();
  }
  const seat = async (id, v, side, mode = 'guided', shots = false, mistakes = false) => {
    const t = byId.get(id),
      s = t.sides[side];
    const { source, speaks, summary } = floor(t, side, v);
    for (const i of speaks) {
      await paper.getByRole('heading', { name: t.sides[i].name, exact: true }).waitFor();
      if (shots && i === speaks[0]) {
        await tap('Show meaning');
        await tap('Next word');
        await shot('02-' + id + '-' + v);
      }
      await next();
    }
    if (t.kind === 'DEB' && !v) await stack(s.name);
    if (mistakes) {
      await stack(t.sides[1 - source].meaning.ar);
      await paper.getByRole('status').waitFor();
    }
    await stack(summary.ar);
    if (shots) await shot('03-' + id + '-' + v);
    await build(summary);
    if (shots) await shot('04-' + id + '-' + v);
    await tap('Fold the note');
    const { target, choices } = evidenceOptions(
      s.clue,
      t.sides[1 - side].voice,
      t.id + 'proof' + side
    );
    if (mistakes) {
      await tap(choices.find((w) => w !== target));
      await tap('Read it again');
      await tap('Fold the note');
    }
    await tap(target);
    const options = ['It goes too far', 'The note supports it'];
    if (mistakes) {
      await tap(options[Number(!s.supported)]);
      await tap('Try the claim again');
    }
    await tap(options[Number(s.supported)]);
    if (shots) await shot('05-' + id + '-' + v);
    if (!v) await tap('Give my response');
    else {
      await tap(reverseTitles[t.kind]);
      for (const [k, card] of rounds(t, side).entries()) {
        if (shots) await shot('reverse-' + id + '-' + k);
        if (mistakes) {
          await stack(card.choices.find((o) => o.n !== card.n).line.ar);
          await paper.getByRole('status').waitFor();
        }
        await stack(card.wanted.ar);
        await next();
      }
      if (t.kind === 'DEB') {
        const choose = async (i, support) =>
          paper
            .locator('[data-claim="' + i + '"]')
            .getByRole('button', { name: support ? 'Keep' : 'Leave out' })
            .tap();
        for (const [i, record] of t.sides.entries())
          await choose(i, mistakes ? !record.supported : record.supported);
        await tap('Check the record');
        if (mistakes) {
          await tap('Edit the record');
          for (const [i, record] of t.sides.entries()) await choose(i, record.supported);
          await tap('Check the record');
        }
        if (shots) await shot('scribe-' + id);
        await tap('Take the floor');
      }
    }
    if (mode === 'guided') {
      if (v) await tap('Guided reply');
      await build(s.reply);
    } else {
      if (!v) await tap('My own Arabic');
      const own = paper.getByRole('textbox');
      if (mode === 'tray') {
        await tap('Word tray');
        for (const w of ['أَرَى', 'أَنَّ', 'هَذَا']) await tap(w);
        await tap('Undo word');
        await tap('هَذَا');
        if (shots) await shot('06-tray', false);
        await tap('Close word tray');
      }
      const msg = 'أظن أن الطين لا يصلح للخشب';
      await own.fill(msg);
      assert(!JSON.stringify(await status()).includes(msg));
      await tap('Compare my reply');
      assert(await paper.getByRole('button', { name: 'Finish this turn' }).isDisabled());
      if (shots) await shot('07-private-' + v);
      await paper.locator('button[aria-pressed=false]').first().tap();
      await paper.locator('button[aria-pressed=false]').first().tap();
      await tap('Finish this turn');
      assert(!JSON.stringify(await status()).includes(msg));
    }
    await paper.getByRole('button', { name: 'Other conversations' }).waitFor();
    if (shots) await shot('08-' + id + '-' + v);
  };
  try {
    await boot(false);
    await tap('Ring of cushions');
    await panel.getByText(/Reach the Palace/).waitFor();
    await tap('Teach a lesson');
    await panel.getByText(/Open Abeer/).waitFor();
    await boot();
    await tap('Ring of cushions');
    await shot('01-entry');
    await panel.locator('aside .tc-next').focus();
    await pad(0);
    await paper.getByRole('heading', { name: 'Siham' }).waitFor();
    await pad(1);
    await stack('Is it a nail?');
    await seat('DEB-001', 0, 0, 'guided', true, true);
    assert.deepEqual((await status()).seats['DEB-001'], [4]);
    await tap('Change places');
    await seat('DEB-001', 1, 1, 'tray', true);
    await tap('Try a third view');
    assert.equal(await paper.getByRole('button', { name: 'Guided reply' }).count(), 0);
    const own = paper.getByRole('textbox');
    await own.fill(byId.get('DEB-001').sides[1].reply.ar);
    assert(await paper.getByRole('button', { name: 'Compare my reply' }).isDisabled());
    await own.fill('نعم نعم نعم نعم');
    assert(await paper.getByRole('button', { name: 'Compare my reply' }).isDisabled());
    await tap('Evidence');
    await own.fill('أقر أن الطين ضعيف لكن الخريطة بقيت على الحائط شهرا');
    await shot('independent');
    await tap('Compare my reply');
    await tap('Revise');
    await tap('Compare my reply');
    await paper.locator('button[aria-pressed=false]').first().tap();
    await paper.locator('button[aria-pressed=false]').first().tap();
    await tap('Finish this turn');
    await tap('Return to both visits');
    await tap('Rehearse Hazim');
    await seat('DEB-001', 1, 1, 'guided', false, true);
    assert.deepEqual((await status()).seats['DEB-001'], [4, 3]);
    await tap('Other conversations');
    await stack('Is it a nail?');
    await tap('Rehearse Siham');
    await seat('DEB-001', 0, 1);
    assert.deepEqual((await status()).seats['DEB-001'], [4, 3]);
    await tap('Other conversations');
    await p.setViewportSize(phone);
    await tap('Between two people');
    await stack('Two words for one pot');
    await seat('MED-05', 0, 0, 'guided', true);
    await tap('Other conversations');
    await tap('Teach a lesson');
    await stack('What follows good morning?');
    await seat('TEA-01', 0, 0, 'guided', true);
    await tap('Next lesson');
    await seat('TEA-01', 1, 1, 'guided', true, true);
    await p.keyboard.press('Escape');
    await p.setViewportSize(small);
    await tap('Two speakers');
    await shot('09-small');
    await stack('The last date in the jar');
    await seat('TAL-OAS-1', 0, 0, 'guided', true);
    await tap('Second speaker');
    await seat('TAL-OAS-1', 1, 1, 'guided', true);
    await tap('Try a third view');
    await shot('independent-small');
    await p.keyboard.press('Escape');
    await stack('The last date in the jar');
    await tap('Rehearse Husna');
    await seat('TAL-OAS-1', 0, 0, 'guided');
    await tap('Other conversations');
    await tap('Between two people');
    await stack('Two words for one pot');
    await seat('MED-05', 1, 1, 'guided', true);
    await tap('Other conversations');
    await p.setViewportSize(laptop);
    await boot();
    await tap('Ring of cushions');
    await stack('Is it a nail?');
    await panel.getByText('After the meeting').waitFor();
    await shot('10-record');
    await tap('Topics');
    assert.deepEqual(errors, []);
    console.log('Conversations reopened. Saved visits', await status());
  } catch (e) {
    await p.screenshot({ path: join(folder, 'failure.png') });
    console.log((await p.locator('body').innerText()).slice(0, 800), errors);
    throw e;
  }
} finally {
  try {
    await browser?.close();
  } finally {
    await server.close();
  }
}
