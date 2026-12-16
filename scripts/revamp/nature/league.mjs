// Exercise actual menus, motions, signs, camera and captioning. The only
// shortcut is opening the field guide via the existing campaign fact.
import { createServer } from 'vite';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { firefox } from '../silent-firefox.mjs';
import { WORDS } from '../../../src/data/opening/learning.js';
import { storageKey, encounter } from '../../../src/revamp/nature/field.js';
import { sign } from '../../../src/revamp/nature/circuit/journey.js';
import {
  record,
  resumed,
  onMat,
  target,
  canSee,
  compass,
} from '../../../src/revamp/nature/circuit/league.js';
import {
  glassSummary,
  activeLens,
  lensHint,
  caption,
} from '../../../src/revamp/nature/circuit/light.js';

const out = process.env.GOGO_FIELD_STILLS ?? '/tmp/gogo-field-dec/play';
const port = Number(process.env.GOGO_FIELD_PORT || 3198);
const root = 'http://127.0.0.1:' + port;
const wide = { width: 1360, height: 920 },
  phone = { width: 390, height: 844 };
mkdirSync(out, { recursive: true });
const server = await createServer({
  configFile: 'scripts/revamp/vite.play.config.mjs',
  cacheDir: '/tmp/gogo-field-dec/local-vite',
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
  p.setDefaultTimeout(8500);
  const button = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => button(name).tap();
  const change = (name, v) =>
    p.getByRole('combobox', { name, exact: true }).first().selectOption(String(v));
  const state = () => p.evaluate((key) => JSON.parse(localStorage.getItem(key)), storageKey);
  const active = async () => resumed(await state());
  const word = (id) => tap(new RegExp(WORDS[id].ar));
  const key = (k) => p.keyboard.press(k);
  const canvas = () =>
    p.waitForFunction(() => {
      const c = document.querySelector('canvas.cc-picture');
      return !!c?.getContext('2d').getImageData(1, 1, 1, 1).data[3];
    });
  const top = () =>
    p.locator('.fg-book').evaluate((e) => {
      e.scrollTop = 0;
    });
  async function picture(name, toTop = true) {
    if (toTop) await top();
    const diff = await p.locator('.fg-book').evaluate((e) => e.scrollWidth - e.clientWidth);
    assert(diff <= 1, name + ' overflowed by ' + diff);
    await p.screenshot({ path: join(out, name + '.png') });
  }
  const settings = (on) =>
    p.evaluate(async (reducedMotion) => {
      const { writeSettings } = await import('/src/revamp/shell/settings.js');
      writeSettings({ reducedMotion });
    }, on);
  async function finish(handoff = false) {
    for (let n = 0; n < 130; n++) {
      const r = await active();
      if (!r) return;
      if (r.recall) throw Error('Unexpected slow recall');
      if (onMat(r)) {
        if (handoff && ((r.leg === 0 && !r.held) || (r.leg === 1 && r.held))) await key('f');
        else await word(sign(r.id, target(r)));
      } else if (r.partner && !r.energy && !r.held) await key('r');
      else if (!canSee(r))
        await key('Arrow' + compass(r).direction.replace(/^./, (s) => s.toUpperCase()));
      else await tap('Walk to ' + (target(r) + 1));
    }
    throw Error('Walk did not finish');
  }
  async function open() {
    await p.goto(root + '/play?skip-title', { waitUntil: 'domcontentloaded', timeout: 90000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    await p.evaluate(async () => {
      const { setOpeningFact } = await import('/src/store/slices/openingSlice.js');
      window.__gogoRevamp.store.dispatch(setOpeningFact('errand'));
      localStorage.setItem('gogo-revamp:sound-off', '1');
    });
    await p.locator('.menu-btn:visible, .fg-book:visible').first().waitFor();
    if (!(await p.locator('.fg-book').count())) {
      await p.locator('.menu-btn').first().tap();
      await p.getByRole('menuitem', { name: 'Field guide', exact: true }).tap();
    }
    await tap('League');
    await canvas();
    await p.evaluate(() => document.fonts.ready);
  }
  async function visit() {
    await open();
    await picture('01-gate');
    await settings(false);
    await tap('Walk with Moss');
    await canvas();
    const c = p.locator('canvas.cc-picture');
    await c.scrollIntoViewIfNeeded();
    const box = await c.boundingBox();
    await p.touchscreen.tap(box.x + box.width * (11.5 / 20), box.y + box.height * (11.5 / 15));
    await button('Show the meanings').waitFor();
    await picture('02-first-sign');
    await tap('Show the meanings');
    await word('maa');
    assert((await active()).error);
    await word('waraqa');
    assert.equal((await active()).leg, 1);
    await tap('Pause walk');
    await tap('Museum');
    await tap('League');
    assert.equal((await active()).leg, 1);
    await settings(true);
    await finish();
    assert(record(await state(), 0, 0));
    await picture('03-first-ribbon');
    await tap('Atlas');
    await picture('04-atlas');
    await tap('Back to jobs');
    await tap('Frog watch');
    await tap('Start wildlife watch');
    await picture('05-compass');
    await finish();
    assert(record(await state(), 0, 8).extra);
    await tap('Replay');
    await change('League place', 5);
    await change('League job', 4);
    await picture('06-market');
    await p.setViewportSize(phone);
    await picture('07-market-phone');
    await tap('Walk with Pebble');
    await picture('08-walk-phone', false);
    await finish(true);
    assert(record(await state(), 5, 4).extra);
    await picture('09-camel-phone', false);
    await p.setViewportSize(wide);
    await tap('Fish');
    await p.getByLabel('Find species').fill('Esox lucius');
    await tap('Follow');
    await change('Tackle', 4);
    const f = encounter(await state());
    await tap('Cast net');
    await p.getByRole('slider').fill(String(f.centre));
    await tap('Lift net');
    assert.equal((await state()).guide[f.id].last.score, 100);
    await tap('Museum');
    await tap('Projection room');
    await canvas();
    await picture('10-projector');
    await tap('Focus this plate');
    await picture('11-lens');
    let lens = activeLens(await state());
    const first = lensHint(lens);
    if (first.brake) await key('f');
    await key('Arrow' + first.dir.replace(/^./, (s) => s.toUpperCase()));
    assert.equal(activeLens(await state()).state.moves, 1);
    await tap('Undo');
    assert.equal(activeLens(await state()).state.moves, 0);
    await tap('Guide');
    await p.setViewportSize(phone);
    await picture('12-lens-phone', false);
    for (let i = 0; i < 36; i++) {
      lens = activeLens(await state());
      if (lens.ready) break;
      await key('z');
    }
    assert(lens.ready);
    await picture('13-label-phone', false);
    await word(caption(lens).label);
    assert.deepEqual(glassSummary(await state(), 0).done, [f.id]);
    await p.setViewportSize(wide);
    await tap('Estuary');
    await tap('Add to aquarium');
    await picture('14-estuary');
    await tap('Paddock');
    for (const label of [
      'Bring feed',
      'Fill bathing pool',
      'Line nests',
      'Mend the fence',
      'Next care day',
      'Bring feed',
      'Fill bathing pool',
      'Line nests',
    ])
      await tap(label);
    await p.locator('.ranch summary').filter({ hasText: 'Family tree and signal school' }).tap();
    await tap('Take Puddle to school');
    await tap('Learn 2');
    await picture('15-signal-school');
    await tap('Guide');
    for (let n = 0; n < 40; n++) {
      if ((await state()).pastures[0].herd[0].signals?.[1]) break;
      await key('z');
    }
    assert((await state()).pastures[0].herd[0].signals[1]);
    await tap('Return to jobs');
    await tap('Walk with Puddle');
    await key('ArrowUp');
    await tap('Rest here · +0');
    assert.equal((await active()).rests, 1);
    await picture('16-trained');
    assert.deepEqual(errors, []);
    console.log(
      'League, wildlife, handoff, preserved fishing and aquarium proved. Stills in ' + out
    );
  }
  try {
    await visit();
  } catch (error) {
    await p.screenshot({ path: join(out, 'last.png') });
    console.log(
      'Last labels',
      await p
        .locator('.fg-book')
        .innerText()
        .catch(() => ''),
      errors
    );
    throw error;
  }
} finally {
  if (browser) await browser.close();
  await server.close();
}
