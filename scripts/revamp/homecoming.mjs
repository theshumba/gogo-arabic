// Simulate a long break without waiting or adjusting a system clock.
import { firefox } from './silent-firefox.mjs';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const out = process.env.GOGO_SHOTS || '/tmp/gogo-world/back';
mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
const errors = [];
try {
  for (const phone of [false, true]) {
    const p = await browser.newPage({
      viewport: phone ? { width: 360, height: 740 } : { width: 1366, height: 805 },
      hasTouch: phone,
    });
    p.setDefaultTimeout(12000);
    p.on('pageerror', (e) => errors.push(e.message));
    const tap = (l) => (phone ? l.first().tap() : l.first().click());
    const btn = (name) => tap(p.getByRole('button', { name, exact: typeof name === 'string' }));
    const wait = (ms) => p.waitForTimeout(ms);
    const shot = async (name) => {
      await wait(250);
      await p.screenshot({ path: out + '/' + name + (phone ? '-phone' : '') + '.png' });
      assert(
        await p.evaluate(() =>
          [...document.querySelectorAll('.door-leaf')].every(
            (el) => el.scrollWidth <= el.clientWidth + 1
          )
        )
      );
    };
    const title = async () => {
      await btn('Skip');
      await btn(/continue/i);
    };
    await p.addInitScript((quiet) => {
      if (sessionStorage.getItem('come-back')) {
        localStorage.setItem('gogo-revamp:last-seen', String(Date.now() - 366 * 86400000));
        if (quiet) localStorage.setItem('gogo-revamp:sound-off', '1');
        sessionStorage.removeItem('come-back');
      }
      window.plays = [];
      const Base = Audio;
      window.Audio = class extends Base {
        constructor(...a) {
          super(...a);
          this.addEventListener('playing', () => window.plays.push([this.currentSrc, this.muted]));
        }
      };
    }, phone);
    try {
      await p.goto(root + '/play?skip-title');
      await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
      await p.evaluate(async () => {
        const s = await import('/src/store/slices/openingSlice.js');
        const store = window.__gogoRevamp.store;
        for (const f of [
          'errand',
          'metMum',
          'bread',
          'loafShared',
          'cup',
          'delivered',
          'promisedLoaf',
          'reservedLoaf',
          'springVisit',
          'metKhadija',
          'springFlowing',
          'gaveWater',
          'guidedSami',
          'checkedBank',
        ])
          store.dispatch(s.setOpeningFact(f));
        for (const [i, id] of ['khubz', 'maa', 'khalf'].entries()) {
          const at = Date.now() - (440 - 20 * i) * 86400000;
          store.dispatch(s.hearOpeningWord({ id, at }));
          store.dispatch(s.teachOpeningWord({ id, at, modality: 'read', context: 'village' }));
        }
        sessionStorage.setItem('come-back', '1');
      });
      await wait(530);
      await p.goto(root + '/play');
      await title();
      const dialog = p.getByRole('dialog', { name: 'The way home' });
      await dialog.waitFor();
      await wait(850);
      await shot('door');
      assert.doesNotMatch(await dialog.innerText(), /\d+ words|overdue/);
      assert(await p.evaluate(() => window.__gogoRevamp.scene().frozen));
      const state = () =>
        p.evaluate(() => JSON.stringify(window.__gogoRevamp.store.getState().opening));
      const before = await state();
      if (phone) assert.equal(await p.getByText('Hear Mum').count(), 0);
      else {
        await btn('Hear Mum');
        await p.waitForFunction(() =>
          window.plays.some((a) => a[0].includes('1af73fd6ecdfe688fbe6c61d') && a[1])
        );
        await p.evaluate(() => window.dispatchEvent(new Event('blur')));
        await btn('Hear Mum');
        await wait(180);
        assert.equal(
          await p.evaluate(
            () => window.plays.filter((a) => a[0].includes('1af73fd6ecdfe688fbe6c61d')).length
          ),
          1
        );
        await p.evaluate(() => window.dispatchEvent(new Event('focus')));
      }
      await btn('Follow the thread');
      await p.getByText(/^The loaf is safe/).waitFor();
      await shot('knots');
      await btn('Back to the basket');
      await btn('Let Adil tell it');
      await shot('slip');
      await btn('تَحْتَ');
      await p.getByText(/Behind the falls/).waitFor();
      await btn('Back to the basket');
      await btn('Sit with Fatima');
      await shot('tray');
      await btn('خُبْزٌ');
      await btn('Next');
      await btn('Ask Fatima');
      await btn('Next');
      await btn('خَلْفَ');
      await btn('Next');
      await p.getByText(/bigger piece/).waitFor();
      await btn('Carry on');
      await dialog.waitFor({ state: 'hidden' });
      await wait(250);
      assert(!(await p.evaluate(() => window.__gogoRevamp.scene().frozen)));
      assert.equal(before, await state());
      await p.reload();
      await title();
      await p.waitForFunction(() => window.__gogoRevamp.scene()?.walker);
      await wait(650);
      assert.equal(await dialog.count(), 0);
      await p.keyboard.press('Escape');
      await tap(p.getByRole('menuitem', { name: 'The way home' }));
      await btn('Find my Arabic');
      await p.getByRole('dialog', { name: 'The long table' }).waitFor();
      await p.reload();
      await title();
      await p.getByRole('dialog', { name: 'The long table' }).waitFor();
      await p.keyboard.press('Escape');
      await dialog.waitFor();
      await p.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      if (phone)
        assert.equal(
          await p.evaluate(() => window.plays.filter((a) => a[0].includes('/voices/')).length),
          0
        );
      console.log(
        phone ? 'Phone' : 'Desktop',
        'year away, Adil, bakery, nested return and unaltered word records passed.'
      );
    } catch (e) {
      console.error((await p.locator('body').innerText()).slice(0, 500));
      await p.screenshot({ path: out + '/stuck.png' });
      throw e;
    } finally {
      await p.close();
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
