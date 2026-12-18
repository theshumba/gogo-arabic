import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import './forecast.js';
import { homedir } from 'node:os';
import { firefox } from '../silent-firefox.mjs';
import { pathToFileURL } from 'node:url';
const out = '/tmp/gogo-roadbook';
mkdirSync(out, { recursive: true });
const file = out + '/test.html';
const html = readFileSync(
  (process.env.GOGO_HARBOUR_DIR || homedir() + '/Desktop') + '/GoGo-Arabic-Progress.html',
  'utf8'
);
const state = JSON.parse(readFileSync('scripts/revamp/roadbook/progress.json', 'utf8'));
writeFileSync(file, html);
const live = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['127.0.0.1', 'localhost'].includes(new URL(live).hostname));
const browser = await firefox.launch();
try {
  const errors = [];
  for (const target of ['standalone', 'local']) {
    const p = await browser.newPage({
      viewport: { width: 1390, height: 990 },
      hasTouch: true,
      reducedMotion: target === 'local' ? 'reduce' : 'no-preference',
    });
    p.setDefaultTimeout(7000);
    p.on('pageerror', (e) => errors.push(e.message));
    const requests = [];
    p.on('request', (r) => {
      if (!r.url().startsWith(live) && !r.url().startsWith('file:') && !r.url().startsWith('data:'))
        requests.push(r.url().slice(0, 90));
    });
    await p.goto(
      target === 'standalone' ? pathToFileURL(file).toString() : live + '/scripts/revamp/roadbook/'
    );
    await p.waitForFunction(() => document.querySelector('#value').textContent.includes('built'));
    await p.evaluate(async () => {
      await document.fonts.ready;
      await document.querySelector('#cast').decode();
    });
    const states = state.steps.flatMap((row) => row[1]);
    const built = states.filter((t) => t[0] !== 'W').length;
    assert.equal(await p.locator('#art').getAttribute('aria-valuenow'), String(built));
    assert.equal(await p.locator('details').count(), 8);
    if (state.batch) {
      const [name, n, total, step] = state.batch;
      assert.equal(await p.locator('#batch').getAttribute('aria-label'), name);
      assert.equal(await p.locator('#batch').getAttribute('aria-valuenow'), String(n));
      assert.equal(await p.locator('#lanterns i').count(), total / step);
      assert.equal(await p.locator('#lanterns .lit').count(), Math.floor(n / step));
    }
    await p.waitForTimeout(target === 'standalone' ? 2850 : 60);
    const shot = async (name) => {
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await p.screenshot({ path: out + '/' + name + '.png' });
    };
    if (target === 'standalone') {
      await shot('large');
      await p.locator('#move').click();
      await p.locator('summary').first().click();
      assert.equal(await p.locator('details[open] li').count(), 8);
      writeFileSync(
        file,
        html
          .replace(state.stamp, new Date(Date.parse(state.stamp) + 1000).toISOString())
          .replace(state.headline, 'New checkpoint arrived')
      );
      await p.locator('#sync').click();
      await p.waitForFunction(
        () => document.querySelector('#now').textContent === 'New checkpoint arrived'
      );
      assert.equal(await p.locator('details[open] li').count(), 8);
    } else {
      assert.equal(await p.locator('#move').innerText(), 'Play motion');
    }
    await p.setViewportSize({ width: 390, height: 844 });
    await p.evaluate(() => window.scrollTo(0, 0));
    await shot('mobile-' + target);
    await p.locator('#pocket').tap();
    const originals = globalThis.harbourForecast(state);
    if (originals?.count) {
      assert(await p.locator('#draftMeter').isVisible());
      assert.equal(
        await p.locator('#deskLeft').textContent(),
        originals.count.toLocaleString('en-GB') + ' left'
      );
      assert.equal(
        Number(await p.locator('#deskTrack').getAttribute('aria-valuemax')) -
          Number(await p.locator('#deskTrack').getAttribute('aria-valuenow')),
        originals.count
      );
      assert((await p.locator('#deskTime').textContent()).startsWith('Est. '));
    }
    assert(await p.locator('footer').isHidden());
    assert.equal(
      await p.locator('#pocketTime').textContent(),
      await p.locator('#when').textContent()
    );
    assert.equal(
      await p.locator('#pocketTitle').textContent(),
      await p.locator('#now').textContent()
    );
    for (const [width, height] of [
      [460, 430],
      [320, 400],
    ]) {
      await p.setViewportSize({ width, height });
      await shot('pocket-' + width + '-' + target);
      assert(
        await p
          .locator('#pocketNews')
          .evaluate((e) => e.getBoundingClientRect().bottom <= innerHeight),
        'Pocket view too tall'
      );
    }
    await p.locator('#pocket').tap();
    assert(await p.locator('footer').isVisible());
    await p.setViewportSize({ width: 390, height: 844 });
    await p.locator('[data-mode=stories]').tap();
    assert.equal(await p.locator('details').count(), 9);
    await p.locator('details').last().locator('summary').tap();
    await p.evaluate(() => window.scrollTo(0, 0));
    await shot('writing-' + target);
    if (state.lengths) {
      const overall = state.lengths.reduce((n, r) => n + r.ready, 0);
      assert.equal(await p.locator('.book-strip').getAttribute('aria-valuenow'), String(overall));
      await p.locator('#seeShelves').tap();
      assert.equal(await p.locator('i.spine').count(), 164);
      for (const [j, r] of state.lengths.entries()) {
        await p.locator('[data-level="' + j + '"]').tap();
        const value = await p.locator('#ribbonReading b').textContent();
        assert.equal(value, r.ready + ' of ' + r.per * r.sizes.length);
      }
      await p.locator('[data-level="5"]').tap();
      for (const [wide, width, height] of [
        ['phone', 320, 720],
        ['wide', 1200, 850],
      ]) {
        await p.setViewportSize({ width, height });
        await p.locator('.cupboard').evaluate((el) => el.scrollIntoView({ block: 'start' }));
        await shot('cabinet-' + wide + '-' + target);
      }
      await p.locator('#seeShelves').tap();
      await p.setViewportSize({ width: 390, height: 844 });
    }
    await p.locator('[data-mode=time]').tap();
    assert.equal(await p.locator('#hours-table tbody tr').count(), 3);
    if (state.inventory) {
      const [published, ...roomCounts] = state.inventory;
      assert.equal(published, state.release);
      await p.locator('#shelf-ledger summary').tap();
      const total = (n) => roomCounts.reduce((v, row) => v + row[n], 0).toLocaleString('en-GB');
      assert.deepEqual(await p.locator('.shelf-counts strong').allTextContents(), [
        total(1),
        total(2),
      ]);
      assert.equal(await p.locator('#shelf-ledger tbody tr').count(), roomCounts.length);
      await p.setViewportSize({ width: 320, height: 740 });
      await p.locator('.shelf').evaluate((el) => el.scrollIntoView({ block: 'start' }));
      await shot('shelf-' + target);
      await p.locator('#shelf-ledger summary').tap();
    }
    await p.setViewportSize({ width: 320, height: 684 });
    await shot('hours-' + target);
    assert(await p.locator('#draftMeter').isHidden());
    await p.locator('[data-mode=game]').tap();
    await shot('narrow-' + target);
    const cargo = state.writing
      .map((r, i) => (state.boat?.counts[i] ?? r[2]) - r[1])
      .filter((n) => n > 0);
    await p.locator('#lookOut').tap();
    await p.waitForTimeout(490);
    assert.deepEqual(
      (await p.locator('#cargo b').allTextContents()).map((t) => Number(t.replaceAll(',', ''))),
      cargo
    );
    assert.equal(await p.locator('#stations li[aria-current=step]').count(), 1);
    await shot('boat-phone-' + target);
    await p.keyboard.press('Escape');
    assert(await p.locator('#crossing').isHidden());
    assert(await p.locator('#lookOut').evaluate((el) => document.activeElement === el));
    await p.locator('#lookAhead').tap();
    assert.equal(await p.locator('#stillOpen li').count(), states.length - built);
    const pending = state.writing.reduce((a, row) => a + row[3] - row[2], 0);
    if (pending)
      assert((await p.locator('#balance').textContent()).includes(pending.toLocaleString('en-GB')));
    await p.waitForTimeout(500);
    const pendingItems = await p.locator('#stillOpen span').allTextContents();
    assert.equal(
      pendingItems.reduce((a, s) => a + Number(s.match(/\d+/u)[0]), 0),
      pending
    );
    const plan = globalThis.harbourForecast(state);
    assert.equal(plan.count + plan.classics, pending);
    assert(await p.locator('#forecast').isVisible());
    assert.equal(await p.locator('#desks li').count(), 4);
    const left = await p.locator('#desks b').allTextContents();
    assert.equal(
      left.reduce((s, n) => s + Number(n), 0),
      plan.count
    );
    await shot('pending-' + target);
    if (plan.count) {
      await p.locator('#showRates').tap();
      assert.equal(await p.locator('#showRates').getAttribute('aria-expanded'), 'true');
      assert.equal(await p.locator('#assumptions li').count(), 7);
      await p.locator('#rates').evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await shot('rates-' + target);
      await p.locator('#showRates').tap();
      assert(await p.locator('#rates').isHidden());
    }
    await p.locator('#foldUp').tap();
    assert(await p.locator('#horizon').isHidden());
    assert(await p.locator('#lookAhead').evaluate((el) => document.activeElement === el));
    if (state.trail.length) {
      await p.locator('#lookBack').tap();
      assert.equal(await p.locator('#arrivals li').count(), state.trail.length + 1);
      await p.waitForTimeout(550);
      await shot('log-' + target);
      assert.equal(
        await p.locator('#arrivals strong').first().textContent(),
        await p.locator('#now').textContent()
      );
      await p.locator('#rollUp').tap();
      assert(await p.locator('#harbour').isHidden());
      assert(await p.locator('#lookBack').evaluate((el) => document.activeElement === el));
    }
    await p.setViewportSize({ width: 1280, height: 720 });
    await p.evaluate(() => window.scrollTo(0, 0));
    await shot('laptop-' + target);
    await p.locator('#lookOut').click();
    await p.waitForTimeout(550);
    await shot('boat-' + target);
    await p.locator('#lookAhead').click();
    assert(await p.locator('#crossing').isHidden());
    await p.waitForTimeout(550);
    await shot('desktop-pending-' + target);
    if (state.trail.length) {
      await p.locator('#lookBack').click();
      assert(await p.locator('#horizon').isHidden());
      assert(await p.locator('#harbour').isVisible());
    }
    if (target === 'standalone') {
      // All fixtures are confined to the disposable copy of the tracker.
      // New work after packing must stay out of the sailing totals.
      const example = structuredClone(state);
      for (const r of example.writing) r[1] = r[2];
      example.writing[0][1] -= 3;
      const raw = JSON.stringify(state).replaceAll('<', '\\u003c');
      assert(html.includes(raw));
      await p.locator('#lookOut').click();
      for (const [i, label] of ['Loading', 'Packed', 'At sea', 'Live'].entries()) {
        example.stamp = new Date(Date.parse(state.stamp) + 5000 + i * 1000).toISOString();
        example.headline = 'Test cargo ' + i;
        example.boat = null;
        if (i === 1 || i === 2)
          example.boat = {
            base: example.release,
            stage: i,
            counts: example.writing.map((r, k) => r[2] - (k === 0 ? 1 : 0)),
            features: [],
          };
        if (i === 3) {
          example.writing[0][1] += 3;
          example.steps = example.steps.map(([k, row]) => [
            k,
            row.map((s) => s.replace(/^B /, 'P ')),
          ]);
        }
        const replacement = JSON.stringify(example).replaceAll('<', '\\u003c');
        writeFileSync(
          file,
          html.replace(raw, () => replacement)
        );
        await p.locator('#sync').click();
        await p.waitForFunction(
          (headline) => document.getElementById('now').textContent === headline,
          example.headline
        );
        await p.waitForFunction(
          (stamp) =>
            document.getElementById('stations').querySelector('[aria-current]').textContent ===
            stamp,
          label
        );
        assert.equal(
          (await p.locator('#cargo b').allTextContents()).join(''),
          i === 0 ? '+3' : i === 3 ? '' : '+2'
        );
        assert.equal(
          (await p.locator('#ashore').textContent()).includes('1 later draft'),
          i === 1 || i === 2
        );
        assert.equal(await p.locator('#stations .passed').count(), i);
      }
    }
    assert.equal(await p.locator('audio').count(), 0);
    assert.deepEqual(requests, []);
    await p.close();
    console.log(target, 'passed', built);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
