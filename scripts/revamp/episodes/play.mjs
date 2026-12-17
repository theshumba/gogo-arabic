// Disposable local journeys inside the real room. Tested against both the
// first and last valid options, without speech, saved prose or owner data.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { passTrials } from '../trial-fixture.mjs';
import { WORLDS, OASIS_AND_LIBRARY } from '../worlds.mjs';
import { firefox } from '../silent-firefox.mjs';
import {
  key,
  ids,
  empty,
  isEpisodes,
  done,
  choices,
} from '../../../src/revamp/episodes/archive.js';
import { carried } from '../../../src/revamp/episodes/letters.js';
import { page } from '../../../src/revamp/episodes/walk.js';
import { sceneState, targets } from '../../../src/revamp/episodes/actions.js';
import { plainWords } from '../../../src/revamp/mumsRoad/script.js';
const second = !!process.env.GOGO_DISTRICT_SECOND;
const delivery = !!process.env.GOGO_DISTRICT_DELIVERY;
const middle = !!process.env.GOGO_DISTRICT_MIDDLE;
const picks = (process.env.GOGO_DISTRICT_PICKS || '')
  .split(',')
  .filter(Boolean)
  .map((e) => e.split('.'));
const chapter = Number(process.env.GOGO_STORY ?? 0);
const loaf =
  chapter === 7 ? (second ? (middle ? 'loafShared' : 'loafLayla') : 'loafHome') : 'loafLayla';
const facts = {
  errand: true,
  bread: true,
  delivered: true,
  boundManuscript: true,
  [loaf]: true,
  ...(second || chapter !== 7 ? { cup: true } : {}),
};
const idsHere = ids.slice(chapter * 7, (chapter + 1) * 7);
const url = new URL(process.env.GOGO_BASE_URL || 'http://127.0.0.1:3153');
assert(['127.0.0.1', 'localhost'].includes(url.hostname));
const out = process.env.GOGO_DISTRICT_PLAY || '/tmp/houseproof/episodes/play';
mkdirSync(out, { recursive: true });
const selected = process.env.GOGO_DISTRICT_IDS?.split(',') || idsHere;
assert(selected.length && selected.every((id) => ids.includes(id)));
const desktop = { width: 1330, height: 920 },
  phone = { width: 390, height: 844 },
  small = { width: 320, height: 680 };
const browser = await firefox.launch();
let p;
try {
  p = await browser.newPage({ viewport: desktop, hasTouch: true });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.setDefaultTimeout(6500);
  const pick = (name, i) =>
    p.locator('.ep-panel [data-' + name + (i == null ? '' : '="' + i + '"') + ']').first();
  const tap = (name, i) => pick(name, i).tap();
  const settle = () =>
    p.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve(true)))
        )
    );
  const pad = async (i) => {
    await p.evaluate((j) => (window.controller.buttons[j].pressed = true), i);
    await settle();
    await p.evaluate((j) => (window.controller.buttons[j].pressed = false), i);
    await settle();
  };
  async function save() {
    const saved = await p.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);
    assert(isEpisodes(saved));
    return saved;
  }
  async function shot(name) {
    if (second) return;
    await settle();
    const reveal = p.getByRole('button', { name: 'Show all', exact: true });
    if (await reveal.count()) await reveal.tap();
    const meaning = p.getByRole('button', { name: 'Show meaning', exact: true });
    if (await meaning.count()) await meaning.tap();
    await p.waitForFunction(
      () =>
        !document
          .querySelector('.ep-panel')
          .getAnimations({ subtree: true })
          .some((a) => a.animationName === 'dawn' && a.playState === 'running')
    );
    const over = await p.evaluate(() => {
      const panel = document.querySelector('.ep-panel'),
        desk = panel.querySelector('main');
      panel.scrollTop = desk.scrollTop = 0;
      return Math.max(
        ...[panel, desk, ...desk.querySelectorAll('button')].map(
          (el) => el.scrollWidth - el.clientWidth
        )
      );
    });
    assert(over <= 1, name + ' overflows by ' + over);
    await settle();
    if (!chapter || name.includes('-work-') || name.endsWith('-intro') || name.includes('MAS-'))
      await p.screenshot({ path: join(out, name + '.png') });
  }
  await p.addInitScript(() => {
    localStorage.setItem('gogo-revamp:sound-off', '1');
    window.controller = {
      buttons: Array.from({ length: 16 }, () => ({ pressed: false })),
      axes: [0, 0],
    };
    Object.defineProperty(navigator, 'getGamepads', { value: () => [window.controller] });
  });

  let ready = false;
  await p.clock.install();
  async function enter(id, seed) {
    await p.goto(url.origin + '/play?skip-title', {
      waitUntil: 'domcontentloaded',
      timeout: 105000,
    });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 65000 });
    // Select the bread route before the trial fixture completes the delivery.
    if (!ready && chapter === 7) {
      const chosen = await p.evaluate(async (route) => {
        const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
        const { store } = window.__gogoRevamp;
        for (const fact of ['errand', 'bread', route]) store.dispatch(setOpeningFact(fact));
        return !!store.getState().opening.facts[route];
      }, loaf);
      assert(chosen, loaf);
    }
    if (!ready && !delivery) {
      assert.deepEqual(
        await passTrials(p, [
          ...OASIS_AND_LIBRARY,
          ...['market', 'farm', 'camp', 'mountain', 'coast', 'palace'].flatMap(
            (k) => WORLDS[k].trials
          ),
        ]),
        []
      );
      ready = true;
    }
    await p.evaluate(
      async ({ key, seed, facts }) => {
        const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
        const store = window.__gogoRevamp.store;
        for (const fact of Object.keys(facts)) store.dispatch(setOpeningFact(fact));
        if (seed) localStorage.setItem(key, JSON.stringify(seed));
      },
      { key, seed, facts }
    );
    await p.locator('.menu-btn:visible,.ep-panel:visible').first().waitFor({ timeout: 45000 });
    if (!(await p.locator('.ep-panel').count())) {
      await p.locator('.menu-btn').first().tap();
      await p.getByRole('menuitem', { name: 'District stories', exact: true }).tap();
    }
    await pick('episode', id).waitFor({ timeout: 40000 });
    await p.waitForFunction(
      () =>
        document.querySelector('.ep-art canvas')?.getContext('2d').getImageData(12, 12, 1, 1)
          .data[3]
    );
    await p.evaluate(() => document.fonts.ready);
  }

  if (process.env.GOGO_LAMP) {
    const { mail } = await import('../../../src/revamp/episodes/lamp.js');
    const completed = {
      ...empty(),
      records: Object.fromEntries(
        ids.map((id) => [id, { route: '0'.repeat(choices[id].length), stage: 0 }])
      ),
    };
    const partial = { ...empty(), records: { [ids[0]]: completed.records[ids[0]] } };
    facts.heardMumRoad = true;
    await enter(ids[0], partial);
    await tap('list');
    await tap('by-lamp');
    await tap('knob', 0);
    await tap('knob', 1);
    await pick('episode', ids[1]).waitFor();
    assert(!done(await save(), ids[1]));
    await tap('list');
    await tap('by-lamp');
    await tap('unread');
    await pick('open', ids[0]).waitFor();
    await tap('stitch', 0);
    assert.equal((await save()).lamp[ids[0]], 0);
    await tap('source');
    await tap('again');
    await pick('original').waitFor();
    assert.equal((await save()).lamp[ids[0]], 0);
    await tap('original');
    await tap('postscript');
    await pick('result', mail.get(ids[0]).options[0].badge).waitFor();
    assert.equal(await pick('stitch').count(), 0);
    await tap('source');
    await enter(ids[0]);
    await tap('postscript');
    await pick('result').waitFor();
    await tap('close');
    await p.locator('.menu-btn:visible').first().waitFor();
    await enter(ids[0], completed);
    await tap('list');
    await tap('by-lamp');
    await shot('lamps-work-rack');
    await tap('knob', 0);
    await tap('knob', 0);
    for (let i = 0; i < 56; i++) {
      const id = ids[i];
      if (i === 1) await p.setViewportSize(small);
      if (i === 4) await p.setViewportSize(phone);
      if (i === 7) await p.setViewportSize(desktop);
      if (i === 50) await p.setViewportSize(small);
      if (i === 53) {
        const before = await save();
        await p.reload({ waitUntil: 'domcontentloaded', timeout: 90000 });
        await pick('open', id).waitFor({ timeout: 40000 });
        assert.deepEqual(await save(), before);
      }
      await pick('open', id).waitFor();
      if ([0, 1, 4, 50].includes(i)) await shot('lamps-work-before-' + i);
      if ([1, 10, 28, 43, 49, 55].includes(i)) {
        const before = await save();
        await tap('remember');
        await tap('before', 1);
        await pick('another').waitFor();
        if (i === 28) await tap('reveal');
        else await tap('before', 0);
        await pick('remembered').waitFor();
        assert.deepEqual(await save(), before);
        await tap('remember');
      }
      const which = i % 2;
      if (!i) {
        await pick('stitch', which).focus();
        await settle();
        await pad(0);
      } else await tap('stitch', which);
      await pick('result', mail.get(id).options[which].badge).waitFor();
      assert.equal((await save()).lamp[id], which);
      if ([1, 4, 6, 27, 55].includes(i)) await shot('lamps-work-after-' + i);
      if (i === 6) {
        await tap('drawer-back');
        await shot('lamps-work-cloth');
        await tap('drawers');
        await tap('drawer', 1);
        await tap('envelope', ids[7]);
      } else if (i < 55) await tap('unread');
    }
    assert.equal(await pick('unread').count(), 0);
    assert.equal(Object.keys((await save()).lamp).length, 56);
    await tap('tea');
    await p.setViewportSize(desktop);
    await shot('lamps-work-home');
    await tap('drawer', 7);
    await tap('envelope', ids.at(-1));
    await pick('result').waitFor();
    await tap('source');
    await enter(ids.at(-1));
    assert.equal(Object.keys((await save()).lamp).length, 56);
    await tap('postscript');
    await tap('family');
    await p.getByRole('dialog', { name: 'Mum’s road' }).waitFor({ timeout: 25000 });
    const visit = p.getByRole('dialog', { name: 'Mum’s road' });
    await visit.getByRole('button', { name: 'Close', exact: true }).tap();
    await pick('open', ids.at(-1)).waitFor();
    await pick('result').waitFor();
    assert.deepEqual(errors, []);
    console.log(
      'Lamp • all 56 stitched, drawer, source, rehearsal, old save, reload and the family table'
    );
  }

  let first = true;
  for (const id of process.env.GOGO_LAMP ? [] : selected) {
    await p.setViewportSize(desktop);
    if (first) {
      const r = { ...empty(), active: id };
      if (second && chapter === 7) {
        for (const [past, turn, a] of [
          ['STO-OAS-2', 10, 1],
          ['STO-MKT-3', 10, 1],
          ['STO-LIB-5', 8, 1],
          ['STO-LIB-6', 8, 2],
          ['STO-FRM-2', 10, 1],
          ['STO-MTN-6', 7, 2],
          ['STO-MTN-5', 11, 1],
          ['STO-CST-5', 9, 1],
          ['MAS-CST', 4, 2],
          ['STO-CST-6', 3, 2],
        ]) {
          const route = Array.from(choices[past], (_, j) => (j === turn ? String(a) : '0')).join(
            ''
          );
          r.records[past] = { route, stage: 0 };
        }
      }
      if (second && chapter === 6) {
        for (const [past, turn, a] of [
          ['STO-OAS-5', 4, 2],
          ['STO-OAS-1', 1, 1],
          ['STO-MTN-6', 7, 1],
          ['STO-MTN-5', 1, 2],
          ['STO-CMP-6', 8, 1],
          ['STO-MKT-4', 5, 1],
        ]) {
          const route = Array.from(choices[past], (_, j) => (j === turn ? String(a) : '0')).join(
            ''
          );
          r.records[past] = { route, stage: 0 };
        }
        const jar = Number(process.env.GOGO_JAR ?? -1);
        if (jar >= 0) {
          const route = Array.from(choices['STO-MKT-1'], (_, j) =>
            j === 5 && jar < 3 ? String(jar) : j === 6 && jar === 3 ? '1' : '0'
          ).join('');
          r.records['STO-MKT-1'] = { route, stage: 0 };
        }
      }
      if (second && chapter === 5) {
        for (const [past, turn, a] of [
          ['STO-OAS-5', 4, 2],
          ['STO-FRM-3', 6, 2],
          ['STO-FRM-5', 6, 0],
          ['STO-MKT-5', 5, 1],
          ['STO-CMP-5', 6, 1],
        ]) {
          const route = Array.from(choices[past], (_, j) => (j === turn ? String(a) : '0')).join(
            ''
          );
          r.records[past] = { route, stage: 0 };
        }
      }
      if (second && chapter === 4) {
        for (const past of ['STO-MKT-1', 'MAS-FRM', 'STO-LIB-3', 'STO-LIB-5', 'STO-MKT-3']) {
          const route = Array.from(choices[past], (limit, j) =>
            (past === 'STO-MKT-3' && j === 3) || (past === 'STO-LIB-5' && j === 8) ? '1' : '0'
          ).join('');
          r.records[past] = { route, stage: 0 };
        }
      }
      await enter(id, r);
    } else {
      await tap('list');
      await tap('entry', id);
    }
    await pick('episode', id).waitFor();
    await shot(id + '-intro');
    if (first) {
      await tap('help');
      await tap('pace');
      await p.locator('.ep-panel mark').first().waitFor();
      await tap('help');
      await tap('list');
      await pick('entry', id).waitFor();
      await p.keyboard.press('Escape');
    }
    let steps = 0;
    while (!done(await save(), id)) {
      assert(++steps < 60);
      const s = await save();
      const view = page(s, null, null, false, facts);
      const { story, at, turn, action, answers, stage, route } = view;
      await pick('at', at).waitFor();
      await p.setViewportSize([desktop, phone, small, desktop, phone, phone, desktop][at % 7]);
      const pending = action && !action.ready;
      const spots = targets(id, at, sceneState(story, route, at, stage), action);
      const intro = first && at === 0;
      if (id === 'STO-PAL-3' && at === 7) await shot(id + '-work-copies');
      if (id === 'STO-PAL-4' && at === 8) await shot(id + '-work-oven');
      if (id === 'STO-PAL-6' && at === 12) await shot(id + '-work-all');
      if (id === 'MAS-PAL' && at === 13) await shot(id + '-work-window');
      if (id === 'MAS-PAL' && at === 15) {
        assert.equal(route[9], String(['loafHome', 'loafShared', 'loafLayla'].indexOf(loaf)));
        assert.equal(route[8], facts.cup ? '1' : '0');
        await shot(id + '-work-faris');
      }
      if (id === 'STO-CST-1' && at === 0)
        assert.equal(
          await p.locator('.ep-art canvas').getAttribute('data-guest'),
          second ? 'soup' : 'quay'
        );
      if (id === 'STO-CST-5' && at === 6) {
        assert.equal(
          await p.locator('.ep-art canvas').getAttribute('data-jar'),
          String([0, 2, 3, 4, 1][route[5]])
        );
        await shot(id + '-work-jar');
      }
      if (id === 'STO-CST-5' && at === 10) await shot(id + '-work-cloth');
      if (id === 'STO-CST-6' && at === 10) await shot(id + '-work-aboard');
      if (id === 'STO-MTN-3' && at === 8)
        assert.equal(
          await p.locator('.ep-art canvas').getAttribute('data-loaf'),
          second ? 'short-sour' : 'long-sweet'
        );
      if (id === 'STO-MTN-5' && at === 6) await shot(id + '-work-door');
      if (id === 'MAS-MTN' && at === 14) await shot(id + '-warm');
      if (id === 'STO-MTN-6' && at === 9) await shot(id + '-work-up');
      if (id === 'STO-CMP-4' && at === 10) await shot(id + '-work-rain');
      if (pending) {
        const correct = action.mask
          ? action.items.findIndex((_, i) => !(stage & (1 << i)))
          : action.choose && second
            ? 1
            : action.next;
        if ((!stage || action.echo) && action.miss) {
          await tap('item', (correct + 1) % action.items.length);
          await pick('miss').waitFor();
        }
        if (!stage && action.cover) await tap('hide');
        if (!stage || (action.mask && stage === 15)) await shot(id + '-work-' + at + '-' + stage);
        await tap(spots[correct] && !second ? 'spot' : 'item', correct);
        if (
          (action.mask && (stage === 3 || (stage === 1 && id === 'STO-MKT-4'))) ||
          (id === 'STO-PAL-4' && at === 2 && stage === 1) ||
          (id === 'STO-PAL-5' && at === 9 && stage === 1) ||
          (id === 'STO-PAL-6' && at === 5 && stage === 0) ||
          (id === 'MAS-PAL' && at === 11 && stage === 1) ||
          (id === 'STO-CST-2' && at === 8 && stage === 1) ||
          (id === 'STO-CST-5' && at === 8 && stage === 1) ||
          (id === 'MAS-CST' && at === 12 && stage === 0) ||
          (id === 'MAS-MTN' && at === 10 && stage === 2) ||
          (id === 'STO-MTN-6' && at === 8 && stage === 1) ||
          (id === 'STO-CMP-4' && at === 9 && stage === 1) ||
          (id === 'STO-CMP-6' && stage === 4) ||
          (id === 'STO-MKT-1' && stage === 1) ||
          (id === 'MAS-FRM' && stage === 2) ||
          (id === 'STO-FRM-6' && at === 9 && stage === 1) ||
          (id === 'STO-LIB-5' && stage === 1)
        ) {
          const before = await save();
          await enter(id);
          assert.deepEqual(await save(), before);
        }
        continue;
      }
      if (turn.kind === 'paper') {
        await tap('paper');
      } else if (turn.kind === 'line') {
        if (second || story.i % 2) {
          await tap('type');
          const text = p.locator('.ep-panel textarea');
          await text.fill('private');
          await tap('send');
          await p.locator('.ep-panel form [role=status]').waitFor();
          assert(!JSON.stringify(await save()).includes('private'));
          await text.fill(turn.text[0]);
        } else {
          const list = plainWords(turn.text[0]);
          for (const i of list.keys()) await tap('tile', i);
        }
        await shot(id + '-writing');
        await tap('send');
      } else {
        const valid = answers.flatMap((a, i) => (a.ok ? [i] : []));
        const custom = picks.find(([key, n]) => key === id && Number(n) === at);
        const i =
            valid[
              custom
                ? Number(custom[2])
                : middle
                  ? Math.floor(valid.length / 2)
                  : second
                    ? valid.length - 1
                    : 0
            ],
          bad = answers.findIndex((a) => !a.ok && !a.hidden);
        if (id === 'STO-CMP-4' && at === 3) {
          assert.equal(await p.locator('.ep-panel [data-choice]').count(), second ? 4 : 1);
        }
        if (turn.from != null) {
          const ar = await p.locator('.ep-panel [data-line]').textContent();
          assert.equal(ar.trim(), turn.text[0]);
        }
        if ((await pick('flip').count()) && !second) {
          await tap('flip');
          await tap('flip');
        }
        if ((at === 4 || at === 7 || (id === 'STO-OAS-3' && at === 5)) && !second)
          await shot(id + '-moment-' + at);
        if (bad >= 0) {
          await tap('choice', bad);
          await pick('miss').waitFor();
          assert.deepEqual(await save(), s);
        }
        if (intro) {
          await pick('choice', i).focus();
          await p.keyboard.press('Enter');
          await pick('receipt').waitFor();
          await settle();
          await pad(0);
        } else {
          await tap(spots[i] && !second ? 'spot' : 'choice', i);
          const after = await save();
          const letter = carried(after, at);
          if (letter) {
            await pick('carry').waitFor();
            const ar = await pick('carry').locator('[lang=ar]').textContent();
            assert.equal(ar.trim(), letter.pair[0]);
          }
          await tap('continue');
        }
      }
      assert.equal(page(await save()).at, at + 1, id + ' step ' + at);
      if (intro) {
        await tap('review');
        await pick('return').waitFor();
        await tap('return');
      }
    }
    await pick('end').waitFor();
    if (id === 'MAS-FRM') await pick('plots', 'leaf').waitFor();
    await shot(id + '-end');
    const data = await save();
    if (id === 'STO-FRM-1' || id === 'MAS-FRM') {
      const last = page(data, data.records[id].route.length - 1);
      assert.equal(last.turn.kind, 'line');
      assert(
        (await p.locator('.ep-panel .mr-strip').last().textContent()).includes(last.turn.text[0])
      );
    }
    await tap('again');
    await pick('at', 0).waitFor();
    await tap('choice', 0);
    await tap('continue');
    if (id === 'MAS-FRM' && !second) {
      const home = data.records[id].route;
      const record = { ...data, records: { ...data.records, [id]: { stage: 0, route: '0' } } };
      await pick('plots', 'closed').waitFor();
      while (record.records[id].route.length < 14) {
        const r = record.records[id];
        const { at, turn, action, answers } = page(record);
        await pick('at', at).waitFor();
        if (action && !action.ready) {
          await tap('item', action.next);
          r.stage++;
          continue;
        }
        if (turn.kind === 'paper') {
          await tap('paper');
          r.route += '0';
        } else {
          const choice = answers.findLastIndex((a) => a.ok);
          await tap('choice', choice);
          await tap('continue');
          r.route += choice;
        }
        r.stage = 0;
      }
      await pick('plots', 'two').waitFor();
      await shot(id + '-second-row');
      assert.equal((await save()).records[id].route, home);
    }
    await tap('original');
    await pick('end').waitFor();
    assert.deepEqual(await save(), data);
    assert.deepEqual(errors, []);
    console.log(id, data.records[id]);
    first = false;
  }
} catch (e) {
  if (p) {
    console.log((await p.locator('body').innerText()).slice(-640));
    await p.screenshot({ path: join(out, 'error.png') });
  }
  throw e;
} finally {
  await browser.close();
}
