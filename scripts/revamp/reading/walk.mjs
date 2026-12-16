// Simulate prior learning and place the traveller at each room entrance.
// Walk to the actual clue, open each case and use the real controls.
import { firefox } from '../silent-firefox.mjs';
import { passTrials } from '../trial-fixture.mjs';
import { WORLDS, OASIS_AND_LIBRARY } from '../worlds.mjs';
import { books } from '../../../src/revamp/reading/catalogue.js';
import { canonical } from '../../../src/revamp/study/text.js';
import { mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131/play';
const out = process.env.GOGO_SHOTS || '/tmp/gogo-world/field-cases';
const ids = process.argv.slice(2);
await mkdir(out, { recursive: true });
const errors = [];
const browser = await firefox.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 790 },
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  await page.clock.install();
  page.setDefaultTimeout(17000);
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('request', (r) => {
    if (r.url().includes('/voices/')) errors.push('quiet sound ' + r.url());
  });
  await page.goto(root + '?quiet&skip-title', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
  const list = books.filter(
    (b) =>
      b.source?.startsWith('CAS-') && (!ids.length || ids.includes(b.id) || ids.includes(b.world))
  );
  assert(list.length > 0);
  const road = {
    oasis: OASIS_AND_LIBRARY.slice(0, 7),
    library: OASIS_AND_LIBRARY.slice(7),
    ...Object.fromEntries(Object.entries(WORLDS).map(([id, w]) => [id, w.trials])),
  };
  const last = Math.max(...list.map((b) => Object.keys(road).indexOf(b.world)));
  assert(last >= 0);
  const trials = Object.values(road)
    .slice(0, last + 1)
    .flat();
  assert.deepEqual(await passTrials(page, trials), []);
  const one = (name) => page.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const snap = (name) => page.screenshot({ path: out + '/' + name + '.png' });
  const box = page.locator('.revamp .tb');
  const visit = async (b, kept = false) => {
    const { place, object, invitation } = b;
    await page.waitForFunction(() => !window.__gogoRevamp.scene()?.frozen);
    if ((await page.evaluate(() => window.__gogoRevamp.scene().placeId)) !== place) {
      await page.evaluate(
        (id) => window.__gogoRevamp.scene().scene.restart({ placeId: id }) && null,
        place
      );
      await page.waitForFunction((id) => {
        const s = window.__gogoRevamp.scene();
        return s?.place?.id === id && s.walker && !s.leaving && !s.frozen;
      }, place);
    }
    await page.waitForTimeout(400);
    const dest = await page.evaluate(
      (name) => {
        const s = window.__gogoRevamp.scene(),
          item = s.looks.find((q) => q.name === name);
        if (!item) throw Error('Missing site ' + s.placeId + ' ' + name);
        const own = item.squares.filter(
          ([x, y]) => s.looks.find((q) => q.squares.some(([a, b]) => a === x && b === y)) === item
        );
        const square =
          own.find(
            ([x, y]) =>
              !s.doors.has(x + ',' + y) &&
              [
                [1, 0],
                [-1, 0],
                [0, 1],
                [0, -1],
              ].some(
                ([a, b]) =>
                  !s.blocked(x + a, y + b, 'player') && !s.doors.has(x + a + ',' + (y + b))
              )
          ) ||
          own[0] ||
          item.squares[0];
        s.tap(...square);
        return square;
      },
      kept ? object : invitation || object
    );
    // A long walk may span many slow frames under software rendering.
    // Accept progress up to the cap, but report a stopped walk at its real square.
    let at = '',
      lastChange = Date.now();
    const deadline = lastChange + 45000;
    while (!(await box.isVisible())) {
      const state = await page.evaluate(() => {
        const s = window.__gogoRevamp.scene();
        const { x, y } = s.walker.position;
        return [s.placeId, x, y, s.walker.path.length, !!s.walker.motion, s.frozen].join(' ');
      });
      if (state !== at) {
        at = state;
        lastChange = Date.now();
      }
      assert.ok(
        Date.now() < deadline && Date.now() - lastChange < 8000,
        b.id + ' stopped at ' + state + ', heading for ' + dest
      );
      await page.waitForTimeout(150);
    }
    await page.waitForTimeout(120);
    for (
      let j = 0;
      j < 6 && !(await page.locator('.tb-trip').count()) && (await box.count());
      j++
    ) {
      await page.keyboard.press('Space');
      await page.waitForTimeout(170);
    }
    assert.ok(await page.locator('.tb-trip').count(), b.id + ' ' + dest + ' no invitation');
    const fits = await page.locator('.tb-trip').evaluate((t) => {
      const r = t.getBoundingClientRect();
      return [r.left, r.right - innerWidth, r.bottom - innerHeight, t.scrollWidth - t.clientWidth];
    });
    assert(fits[0] >= -1 && fits.slice(1).every((n) => n < 2), b.id + ' button ' + fits);
    if (kept) assert((await box.innerText()).includes(b.options[1][2]));
    await snap(b.id + '-street' + (kept ? '-return' : ''));
    await page.locator('.tb-trip').tap();
    await page.getByRole('heading', { name: b.title, exact: true }).waitFor();
    const fit = await page.locator('.rr-sheet').evaluate((el) => el.scrollWidth - el.clientWidth);
    assert(fit <= 1, b.id + ' overflow ' + fit);
    await snap(b.id + (kept ? '-kept' : ''));
  };
  try {
    for (const [i, b] of list
      .sort((a, b) => Number(b.id === 'attendance') - Number(a.id === 'attendance'))
      .entries()) {
      console.log('Looking for', b.id, b.place, b.invitation || b.object);
      await page.setViewportSize(
        i % 3 === 0
          ? { width: 320, height: 660 }
          : i % 3 === 1
            ? { width: 390, height: 798 }
            : { width: 1280, height: 820 }
      );
      await visit(b);
      if (['attendance', 'wandering'].includes(b.id)) {
        for (const [j, l] of b.letters.slice(0, b.find).entries()) {
          for (let k = 0; k < l.lines.length; k++) await one(k ? /Next note/ : /Open first/).tap();
          if (!j) {
            await one('Show meanings').tap();
            await snap(b.id === 'attendance' ? 'two-rooms' : 'the-post');
          }
          await page.locator('[data-pick="0"]').tap();
          const text = canonical(l.forms[0] || l.report.ar, false);
          await page.getByRole('textbox', { name: 'Your message' }).fill(text);
          await one('Deliver message').tap();
          await one(j + 1 === b.find ? 'Finish the case' : 'Next message').tap();
        }
        await one(b.options[1][0]).tap();
        await one('Unfold it').waitFor();
        await snap(b.id === 'attendance' ? 'teachers' : 'measure');
        await one('Close').tap();
        if (b.id === 'wandering') {
          const changes = () =>
            page.evaluate(
              (id) =>
                window.__gogoRevamp
                  .scene()
                  .place.objects.filter((o) => o.caseId === id && o.image?.visible)
                  .map((o) => o.chosen),
              b.id
            );
          await page.waitForFunction(() => !window.__gogoRevamp.scene()?.frozen);
          await page.waitForTimeout(350);
          assert.deepEqual(await changes(), [1]);
          await snap('cord-in-square');
          await page.evaluate(
            () => window.__gogoRevamp.scene().scene.restart({ placeId: 'coffee-room' }) && null
          );
          await page.waitForFunction(
            () => window.__gogoRevamp.scene()?.place?.id === 'coffee-room'
          );
          await visit(b, true);
          assert.deepEqual(await changes(), [1]);
        } else await visit(b, true);
      } else if (b.id === 'doorWord') {
        await one(/Open first/).tap();
        await one(/^Next note/).tap();
        await one('Show meanings').tap();
        await snap('three-meanings');
        await page.locator('[data-pick="1"]').tap();
        await page.locator('.rr-mistake').waitFor();
        await page.locator('[data-pick="0"]').tap();
        const textbox = page.getByRole('textbox', { name: 'Your message' });
        await textbox.fill('هذا سجل البر');
        await one('Deliver message').tap();
        const help = page.locator('.rr-mistake');
        await help.waitFor();
        assert.match(await help.innerText(), /mark on ba/i);
        await snap('missing-vowel');
        await textbox.fill('هذا سجل البُر');
        await one('Deliver message').tap();
        await one('Next message').waitFor();
        await snap('right-vowel');
        await one('Next message').tap();
      } else {
        await one(/Open first/).tap();
        await one(/^Next note/).waitFor();
      }
      await one('Close').tap();
    }
    console.log('Street invitations reached', list.length);
    assert.deepEqual(errors, []);
  } catch (e) {
    await snap('issue');
    throw e;
  }
} finally {
  await browser.close();
}
