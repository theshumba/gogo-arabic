// Silent throwaway profiles only. The fixture starts after the final hearing.
// Matching a letter is an activity to revisit. It must never change the endings.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { firefox } from '../silent-firefox.mjs';
import { passTrials } from '../trial-fixture.mjs';
import { OASIS_AND_LIBRARY, WORLDS } from '../worlds.mjs';
import { matterById } from '../../../src/revamp/inquiry/docket.js';
import { benchMail, lettersByCase } from '../../../src/revamp/inquiry/greenThread.js';
import { deskKey, isInquiry } from '../../../src/revamp/inquiry/progress.js';

const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['localhost', '127.0.0.1'].includes(new URL(root).hostname));
const dir = process.env.GOGO_SHOTS || '/tmp/gogo-inquiry/bench';
mkdirSync(dir, { recursive: true });
const browser = await firefox.launch();
try {
  for (const choice of ['0', '1']) {
    const mobile = choice === '1';
    const p = await browser.newPage({
      hasTouch: true,
      viewport: mobile ? { width: 360, height: 760 } : { width: 1200, height: 840 },
    });
    p.setDefaultTimeout(14000);
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('request', (r) => {
      if (r.url().includes('/voices/')) errors.push('Sound in quiet mode');
    });
    const log = {
      v: 1,
      files: Object.fromEntries(
        Object.keys(lettersByCase).map((id) => [
          id,
          { marks: '0'.repeat(56), choices: choice.repeat(2), now: 0 },
        ])
      ),
    };
    assert(isInquiry(log));
    const json = JSON.stringify(log);
    await p.addInitScript(() =>
      localStorage.setItem(
        'gogo-revamp:settings',
        JSON.stringify({ reducedMotion: true, largeText: true })
      )
    );
    await p.goto(root + '/play?quiet&skip-title', { timeout: 60000 });
    await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 60000 });
    assert.deepEqual(
      await passTrials(p, [
        ...OASIS_AND_LIBRARY,
        ...Object.values(WORLDS).flatMap((w) => w.trials),
      ]),
      []
    );
    await p.waitForFunction(() => !window.__gogoRevamp.scene().frozen);
    await p.evaluate(
      ([key, json]) => {
        localStorage.setItem(key, json);
        window.__gogoRevamp.scene().scene.restart({ placeId: 'small-council' });
      },
      [deskKey, json]
    );
    await p.waitForFunction(() => {
      const s = window.__gogoRevamp.scene();
      return s.place?.id === 'small-council' && s.walker && !s.leaving && !s.frozen;
    });
    await p.waitForTimeout(520);
    await p.evaluate(() => {
      const s = window.__gogoRevamp.scene();
      s.tap(4, 5);
    });
    await p.locator('.tb').waitFor();
    for (let j = 0; j < 5 && !(await p.locator('.tb-trip').count()); j++) {
      await p.keyboard.press('Space');
      await p.waitForTimeout(200);
    }
    await p.locator('.tb-trip').tap();
    const panel = p.locator('.iq-desk'),
      btn = (name) => panel.getByRole('button', { name, exact: typeof name === 'string' }).first();
    const shot = (tag) => p.screenshot({ path: dir + '/' + choice + '-' + tag + '.png' });
    await btn(/^Return to the bench/).tap();
    await btn(/^Letters in the shade/).waitFor();
    await p.waitForTimeout(320);
    await shot('bench');
    await btn(/^Letters in the shade/).tap();
    const mail = benchMail(log);
    const marker = panel.locator('.iq-letter');
    await btn('Ahead eight').click();
    await panel.locator('[data-letter="' + mail[8].id + '"]').waitFor();
    await btn('Back eight').click();
    for (const [i, m] of mail.entries()) {
      await panel.locator('[data-letter="' + m.id + '"]').waitFor();
      assert((await marker.textContent()).includes(m.ar));
      if (!i || i === 1) {
        await marker.getByRole('button', { name: 'See the meaning', exact: true }).tap();
        assert((await marker.textContent()).includes(m.en));
        await p.waitForTimeout(210);
        await shot('letter' + i);
      }
      if (i) {
        const buttons = marker.locator('.iq-options button');
        if (i === 1) {
          await buttons.nth(m.options.findIndex((k) => k !== m.id)).tap();
          await marker.locator('.rr-mistake').waitFor();
          await btn('Clue on the envelope').tap();
          await p.waitForTimeout(185);
          await shot('clue');
        }
        await buttons.nth(m.options.indexOf(m.id)).click();
        assert.equal(await marker.locator('strong').innerText(), matterById[m.id].title);
        assert(await buttons.nth(0).isDisabled());
      }
      assert(await panel.evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
      if (i + 1 < mail.length) await btn('Next letter').click();
    }
    await btn('Tie the bundle').tap();
    assert.equal(await marker.count(), 0);
    assert.equal(await p.evaluate((k) => localStorage.getItem(k), deskKey), json);
    assert.deepEqual(errors, []);
    console.log(choice, mail.length, 'letters, endings kept');
    await p.close();
  }
} finally {
  await browser.close();
}
