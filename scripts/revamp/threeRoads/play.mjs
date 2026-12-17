// Actual taps, keyboard and simulated controller input on one quiet local page.
// When selecting a later episode, complete only its prerequisites in memory.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { passTrials } from '../trial-fixture.mjs';
import { WORLDS, OASIS_AND_LIBRARY } from '../worlds.mjs';
import { firefox } from '../silent-firefox.mjs';
import { key, ids, isRoads, done } from '../../../src/revamp/threeRoads/archive.js';
import { byId } from '../../../src/revamp/threeRoads/stories/index.js';
import { sceneJob } from '../../../src/revamp/threeRoads/errands.js';
import { orders } from '../../../src/revamp/threeRoads/orders.js';
import { plainWords } from '../../../src/revamp/mumsRoad/script.js';
import { walkTo } from './playbook.mjs';
const url = new URL(process.env.GOGO_BASE_URL || 'http://127.0.0.1:3153');
assert(['127.0.0.1', 'localhost'].includes(url.hostname));
const out = process.env.GOGO_THREE_PLAY || '/tmp/houseproof/threeRoads/play';
mkdirSync(out, { recursive: true });
const selected = process.env.GOGO_THREE_IDS?.split(',') || ids;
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
    p.locator('.tr-panel [data-' + name + (i == null ? '' : '="' + i + '"') + ']').first();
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
    assert(isRoads(saved));
    return saved;
  }
  async function door(job, id) {
    const sample = job.options[1][0].split('.')[0] + '.';
    for (const [i, j] of job.target.entries()) {
      await pick('door', i).waitFor();
      if (!i) {
        await pick('personal').fill('private');
        await tap('samples');
        assert(await pick('personal').isVisible());
        await pick('personal').fill(sample);
      }
      await tap('samples');
      await tap('tool', (j + 1) % job.options.length);
      await tap('tool', j);
      if (!i) {
        await shot(id + '-response');
        await tap('edit');
        assert.equal(await pick('personal').inputValue(), sample);
        await tap('samples');
        await tap('tool', j);
        await tap('accept');
      }
    }
    await pick('door', 5).waitFor();
    const event = p.waitForEvent('download');
    await tap('export');
    const file = await event;
    assert.equal(file.suggestedFilename(), 'Salma.txt');
    const stream = await file.createReadStream();
    let buf = '';
    stream.setEncoding('utf8');
    for await (const t of stream) buf += t;
    assert(buf.includes(sample));
    assert(!JSON.stringify(await save()).includes(sample));
  }
  async function buckets(job, id) {
    assert(await pick('fetch', 1).isDisabled());
    await tap('fetch', 0);
    await tap('return', 0);
    await pick('remains', 12).waitFor();
    await tap('proof');
    await pick('remains', 12).waitFor();
    for (const [i, n] of job.target.entries()) {
      for (let j = 0; j < n; j++) await tap('fetch', i);
    }
    await pick('remains', 0).waitFor();
    assert(await pick('fetch', 0).isDisabled());
    assert(await pick('fetch', 1).isDisabled());
    await shot(id + '-water-' + job.capacity[0]);
  }
  async function night(job, k, id) {
    const t = job.take;
    for (const [j] of job.steps.entries()) {
      await pick('watch', j).waitFor();
      await tap('cover');
      const answer = job.target.slice(j * t, (j + 1) * t);
      if (j === 0) {
        await tap('tool', 0);
        await tap('undo');
        await tap('tool', (answer[0] + 1) % job.options.length);
        for (const i of answer.slice(1)) await tap('tool', i);
        await tap('proof');
        assert(await pick('tool', 0).isEnabled());
        await tap('glance');
        await shot(id + '-order-' + k);
        await tap('glance');
      }
      for (const i of answer) await tap('tool', i);
      await tap('proof');
    }
    await pick('watch', job.steps.length).waitFor();
  }
  async function shot(name) {
    await settle();
    const reveal = p.getByRole('button', { name: 'Show all', exact: true });
    if (await reveal.count()) await reveal.tap();
    const meaning = p.getByRole('button', { name: 'Show meaning', exact: true });
    if (await meaning.count()) await meaning.tap();
    await p.waitForFunction(
      () =>
        !document
          .querySelector('.tr-panel')
          .getAnimations({ subtree: true })
          .some((a) => a.animationName === 'dawn' && a.playState === 'running')
    );
    const over = await p.evaluate(() => {
      const panel = document.querySelector('.tr-panel'),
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
    await p.screenshot({ path: join(out, name + '.png') });
  }
  const school = process.env.GOGO_THREE_SCHOOL,
    rain = process.env.GOGO_THREE_RAIN;
  if (process.env.GOGO_THREE_MARKET || process.env.GOGO_THREE_OASIS || school || rain) {
    const records = {};
    if (rain === '0' || rain === '1') {
      for (const event of ['OAS-7', 'CMP-3', 'CST-2', 'LIB-5'])
        records[event] = { step: 1, pick: Number(rain) };
    }
    for (const [i, code] of [...(process.env.GOGO_THREE_MARKET || '')].entries()) {
      if (!/[012]/u.test(code)) continue;
      records['MKT-' + (i + 1)] = { step: 1, pick: Number(code) };
    }
    for (const [i, code] of [...(process.env.GOGO_THREE_OASIS || '')].entries()) {
      if (/[01]/u.test(code)) records['OAS-' + (4 + i)] = { step: 1, pick: Number(code) };
    }
    for (const [i, code] of [...(school || '')].entries())
      if (/[01]/u.test(code))
        records[['OAS-1', 'OAS-5', 'MTN-3', 'LIB-2'][i]] = { step: 1, pick: Number(code) };
    await p.addInitScript((records) => {
      localStorage.setItem('gogo-revamp:journal-v1', JSON.stringify({ version: 1, records }));
    }, records);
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
    if (!ready) {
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
      async ({ key, seed }) => {
        const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
        const store = window.__gogoRevamp.store;
        for (const fact of ['errand', 'boundManuscript', 'heardMumRoad'])
          store.dispatch(setOpeningFact(fact));
        if (seed) localStorage.setItem(key, JSON.stringify(seed));
      },
      { key, seed }
    );
    await p.locator('.menu-btn:visible,.tr-panel:visible').first().waitFor({ timeout: 45000 });
    if (!(await p.locator('.tr-panel').count())) {
      await p.locator('.menu-btn').first().tap();
      await p.getByRole('menuitem', { name: 'Three roads', exact: true }).tap();
    }
    await pick('roads', id).waitFor({ timeout: 40000 });
    await p.waitForFunction(
      () =>
        document.querySelector('.tr-place canvas')?.getContext('2d').getImageData(12, 12, 1, 1)
          .data[3]
    );
    await p.evaluate(() => document.fonts.ready);
  }
  let first = true;
  for (const id of selected) {
    const chapter = byId[id];
    await p.setViewportSize(desktop);
    if (first) await enter(id, id === ids[0] ? null : walkTo(id));
    else if ((await save()).records[id]) throw Error('Repeated episode');
    else if (
      (await pick('later').count()) &&
      selected.includes(id) &&
      ids[ids.indexOf(id) - 1] === (await save()).active
    )
      await tap('later');
    else {
      const earlier = await save();
      const seed = walkTo(id);
      const data = { ...seed, records: { ...seed.records, ...earlier.records } };
      assert(isRoads(data));
      await p.evaluate(
        ({ key, data }) => {
          localStorage.setItem(key, JSON.stringify(data));
          localStorage.setItem('gogo-revamp:current-activity', 'threeRoads~' + data.active);
        },
        { key, data }
      );
      await enter(id);
    }
    await pick('roads', id).waitFor();
    await shot(id + '-opening');
    if (first) {
      await tap('index');
      await pick('story', id).waitFor();
      await p.keyboard.press('Escape');
      await tap('help');
      await tap('pace');
      await p.locator('.tr-panel mark').first().waitFor();
      await tap('help');
    }
    for (const [k, part] of chapter.parts.entries()) {
      await p.setViewportSize([desktop, phone, small, desktop, phone, desktop][k]);
      if (first && k === 0) {
        await pick('read').focus();
        await p.keyboard.press('Enter');
        await pick('at', 1).waitFor();
        await settle();
        await pad(0);
      } else {
        await tap('read');
        await tap('read');
      }
      const job = sceneJob(id, k, (await save()).records[id]);
      await tap('job');
      if (first && k === 0) await tap('proof');
      if (job.kind === 'dispatch' || job.kind === 'relay') {
        await tap('tool', 0);
        await tap('undo');
      }
      if (job.kind === 'relay') {
        if (job.marks || job.clues) await shot(id + '-code-' + k);

        await tap('tool', job.target[0] ? 0 : 1);
        for (const seq of job.target.slice(1)) await tap('tool', seq);
        await tap('proof');
        await pick('relay', 0).waitFor();
      }
      if (job.kind === 'door') await door(job, id);
      else if (job.kind === 'buckets') await buckets(job, id);
      else if (job.kind === 'watch') await night(job, k, id);
      else if (job.kind === 'count') for (let n = 0; n < job.goal; n++) await tap('more');
      else if (job.kind === 'amend') {
        await tap('tool', 1 - job.target[0]);
        await pick('slip', job.previous).waitFor();
        for (const [j, i] of job.target.entries()) {
          await tap('tool', i);
          if (k === 0 && j === 2) {
            await enter(id);
            await pick('slip', 3).waitFor();
          }
          if (j === 0 && k % 2 === 0) await shot(id + '-slip-' + k);
        }
        assert.equal((await save()).records[id].fixed, job.target.length);
      } else for (const i of job.target) await tap('tool', i);
      if (job.perspective) {
        await tap('swap');
        const shown = await pick('picked').innerText();
        assert(shown.includes(job.options[job.target.at(-1)][0]));
        assert(await pick('tool', 0).isDisabled());
        await tap('swap');
      }
      if (k === 0 || k === 2 || k === 4) await shot(id + '-station-' + k);
      await tap('proof');
      await tap('continue');
      for (const [n, talk] of part.talk.entries()) {
        if (k === 0 && n === 0) {
          if (!talk.options[1].good) await tap('option', 1);
          await shot(id + '-speaking');
        }
        await tap('option', !process.env.GOGO_THREE_FIRST && talk.options[1].good ? 1 : 0);
        await tap('continue');
      }
      if (k === 0 || k === 2) {
        if (k === 2) await shot(id + '-tiles');
        for (const i of plainWords(part.line[0]).keys()) await tap('tile', i);
      } else {
        await tap('type');
        const text = p.locator('.tr-panel textarea');
        if (k === 1) {
          await text.fill('private');
          await tap('send');
          assert(!JSON.stringify(await save()).includes('private'));
          await text.fill(part.line[0]);
          await shot(id + '-note');
        }
        await text.fill(part.line[0]);
      }
      await tap('send');
      await tap('continue');
      assert.equal((await save()).records[id].at, (k + 1) * 8);
      if (k === 0 && first) {
        await enter(id);
        await pick('at', 8).waitFor();
        await tap('visit', 0);
        await pick('at', 0).waitFor();
        await tap('home');
        await pick('at', 8).waitFor();
        await tap('review');
        await pick('at', 7).waitFor();
        await tap('page-turn');
      }
    }
    for (const [i, q] of orders[id].rounds.entries()) {
      if (!i) {
        if (orders[id].quiet) assert(!(await pick('roads', id).innerText()).includes(q.task));
        await tap('option', (q.right + 1) % q.choices.length);
        await shot(id + '-decision');
      }
      await tap('option', q.right);
      await tap('continue');
    }
    await pick('tail').waitFor();
    const saved = await save();
    assert(done(saved, id));
    const prior = { 'ROA-TRD-3': 0, 'ROA-TRD-4': 1, 'ROA-TRD-5': 2, 'ROA-TRD-6': 2 }[id];
    if (prior != null && process.env.GOGO_THREE_MARKET?.[prior] != null) {
      assert.equal(saved.records[id].witness, Number(process.env.GOGO_THREE_MARKET[prior]));
    }
    if (id === 'ROA-TEA-1' && /^[01]{2}$/u.test(process.env.GOGO_THREE_OASIS || '')) {
      const [a, b] = [...process.env.GOGO_THREE_OASIS].map(Number);
      assert.equal(saved.records[id].witness, (a + 1) * 3 + b);
    }
    if (id === 'ROA-TEA-6' && process.env.GOGO_THREE_OASIS) {
      assert.equal(saved.records[id].witness, Number(process.env.GOGO_THREE_OASIS[0]));
      assert.equal(saved.records[id].picks[15], process.env.GOGO_THREE_FIRST ? '0' : '1');
    }
    if (school && /^ROA-TEA-[234]$/u.test(id)) {
      const [a, b, c, d] = [...school].map(Number);
      assert.equal(saved.records[id].witness, [a, (b + 1) * 3 + c, d][Number(id.at(-1)) - 2]);
    }
    if (rain && /^ROA-TRV-[1-6]$/u.test(id)) assert.equal(saved.records[id].witness, Number(rain));
    await shot(id + '-consequences');
    await tap('again');
    await tap('home');
    assert.deepEqual(await save(), saved);
    assert.deepEqual(errors, []);
    first = false;
    console.log('Completed', id, saved.records[id]);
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
