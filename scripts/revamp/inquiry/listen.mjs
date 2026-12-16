// Registered V4 media only, no audible output, no recording device and no
// synthetic voice. Validate the clip the learner actually requested.
import { firefox } from '../silent-firefox.mjs';
import { passTrials } from '../trial-fixture.mjs';
import { OASIS_AND_LIBRARY } from '../worlds.mjs';
import { lessons } from '../../../src/revamp/inquiry/catalogue.js';
import { readFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const root = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['127.0.0.1', 'localhost'].includes(new URL(root).hostname));
const dir = process.env.GOGO_SHOTS || '/tmp/gogo-inquiry';
mkdirSync(dir, { recursive: true });
const registry = JSON.parse(readFileSync('src/data/opening/elevenV4Audio.json', 'utf8'));
const clipFor = (ar) =>
  ['Arabic narrator', 'Arabic teacher']
    .map((name) => registry.clips[registry.lookups[JSON.stringify([name, 'ar', ar])]])
    .find(Boolean);
const browser = await firefox.launch();
try {
  const p = await browser.newPage({
    viewport: { width: 1220, height: 900 },
    reducedMotion: 'reduce',
  });
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.setDefaultTimeout(6000);
  await p.clock.install();
  await p.addInitScript(() => {
    const start = HTMLMediaElement.prototype.play;
    window.takes = [];
    HTMLMediaElement.prototype.play = function (...args) {
      const r = start.apply(this, args);
      this.muted = true;
      this.addEventListener(
        'playing',
        () => window.takes.push([new URL(this.currentSrc).pathname, this.muted]),
        { once: true }
      );
      return r;
    };
  });
  await p.goto(root + '/play?skip-title', { timeout: 60000 });
  await p.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 45000 });
  assert.deepEqual(await passTrials(p, OASIS_AND_LIBRARY), []);
  const button = (name) => p.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = async (name) => {
    await button(name).click();
  };
  await p.locator('.menu-btn').first().click();
  await p.getByRole('menuitem', { name: 'The inquiry desk' }).click();
  await p.locator('.iq-desk').waitFor({ timeout: 25000 });
  const played = new Set();
  let count = 0;
  try {
    for (const l of lessons.slice(0, 10)) {
      const slips = l.tasks.filter((t) => t.kind === 'sort');
      if (!slips.some((t) => clipFor(t.ar))) continue;
      await p.getByRole('searchbox').fill(l.id);
      await tap('Look for the pattern');
      await tap(l.options[0]);
      for (const [i, t] of slips.entries()) {
        const clip = clipFor(t.ar);
        if (clip) {
          if (!count) await tap('Cover the next lines');
          if (i > 0) assert.equal(await p.locator('.iq-work .kt-ar').count(), 0);
          const n = await p.evaluate(() => window.takes.length);
          await tap('Hear the line');
          await p.waitForFunction(
            ([f, n]) => window.takes.slice(n).some(([file, quiet]) => quiet && file.endsWith(f)),
            [clip.file, n]
          );
          if (!count) {
            await p.screenshot({ path: dir + '/by-ear.png' });
            await tap('Uncover this line');
          }
          count++;
          played.add(clip.file);
        }
        await tap(t.labels[t.answer]);
      }
      await tap('All patterns');
    }
    await p.getByRole('searchbox').fill('PAT-001');
    // Rehearse a fresh attempt in this disposable copy with one blocked take.
    await p.evaluate(() => {
      localStorage.removeItem('gogo-revamp:inquiry-v1');
      localStorage.setItem('gogo-revamp:current-activity', 'inquiry~PAT-001');
    });
    await p.route('**/assets/voices/v4/*', (r) => r.abort());
    await p.reload({ timeout: 60000 });
    await p.locator('.iq-desk').waitFor({ timeout: 30000 });
    await tap(lessons[0].options[0]);
    await tap('Hear the line');
    await p.getByText(/recording did not open/).waitFor();
    assert.equal(await p.locator('.iq-work .kt-ar').last().textContent(), lessons[0].tasks[1].ar);
    assert(played.size >= 70);
    assert.deepEqual(errors, []);
    console.log('Silent decodes', count, 'distinct', played.size, 'and a missing take.');
  } catch (e) {
    console.log('Reached', count, 'clips.', (await p.locator('body').innerText()).slice(-250));
    await p.screenshot({ path: dir + '/listen-failure.png' });
    throw e;
  }
} finally {
  await browser.close();
}
