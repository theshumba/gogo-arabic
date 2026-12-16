// One silent disposable page against a local development build. No user save
// or external resources. The campaign unlock is confined to this profile.
import { firefox } from '../silent-firefox.mjs';
import { strict as assert } from 'node:assert';
import fs from 'node:fs/promises';
import { signalFor } from '../../../src/revamp/beacons/circuit/signals.js';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const origin = new URL(base).origin;
assert(['localhost', '127.0.0.1', '[::1]'].includes(new URL(base).hostname));
const out = '/tmp/gogo-courts/';
await fs.mkdir(out, { recursive: true });
const browser = await firefox.launch();
let page;
const errors = [];
const key = 'gogo-revamp:beacons-v1';
try {
  page = await browser.newPage({
    viewport: { width: 1280, height: 920 },
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  page.setDefaultTimeout(6000);
  await page.route('**/*', (route) =>
    new URL(route.request().url()).origin === origin ? route.continue() : route.abort()
  );
  page.on('pageerror', (error) => errors.push(error.message));
  const root = page.getByRole('dialog', { name: 'Team arena', exact: true });
  const btn = (name) => root.getByRole('button', { name, exact: typeof name === 'string' }).first();
  const tap = (name) => btn(name).tap();
  const state = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k))?.arena, key);
  const shot = async (name) => {
    await root.evaluate((el) => {
      el.scrollTop = 0;
    });
    const [actual, target] = await root.evaluate((el) => [el.scrollWidth, el.clientWidth]);
    assert(actual <= target + 1, name + ' width ' + actual + '/' + target);
    await page.screenshot({ path: out + 'play-' + name + '.png' });
  };
  const enter = async () => {
    await page.keyboard.press('Escape');
    await page.getByRole('menuitem', { name: 'Beacon trials', exact: true }).click();
    const button = page.getByRole('button', { name: /^(Team|Resume) arena$/ });
    await button.click();
    await root.waitFor();
  };
  const painted = async () =>
    page.waitForFunction(
      () => document.querySelector('.ba-pitch')?.getContext('2d').getImageData(0, 0, 1, 1).data[3]
    );
  const calm = async () => root.getByRole('checkbox', { name: 'Calm turns' }).check();
  const setup = async () => {
    await calm();
    await tap('Start arena');
    await painted();
  };
  await page.goto(base + '/play?skip-title');
  await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker);
  await page.evaluate(async () => {
    const s = await import('/src/store/slices/openingSlice.js');
    window.__gogoRevamp.store.dispatch(s.setOpeningFact('errand'));
  });
  await enter();
  await shot('lobby');
  await tap('Draft with rivals');
  await shot('draft');
  for (let i = 0; i < 2; i++) await tap(/^Ban /);
  await tap(/^Pick /);
  await tap('Save for later');
  await tap('Draft with rivals');
  for (let i = 0; i < 4; i++) await tap(/^Pick /);
  await tap('Use these teams');
  await root.getByText(/Rival draft locked/).waitFor();
  await root.locator('summary').filter({ hasText: 'Custom rules' }).tap();
  await root.getByLabel('Second keyboard').selectOption('2');
  await root.getByLabel('Supply fund').selectOption('2');
  await root.getByLabel('Clock gates').selectOption('2');
  await setup();
  await shot('pitch');
  const saved = (await state()).active;
  assert(saved.config.signed);
  assert.equal(saved.config.rules.second, 2);
  await tap(/^Signal desk/);
  await shot('signal');
  const call = signalFor(saved);
  await tap(call.choices[call.token]);
  await root.getByText(/Signal collected/).waitFor();
  await tap('Back to pitch');
  await tap(/^Shop/);
  await tap('Buy Running shoes');
  await shot('receipt');
  await tap('Back to pitch');
  await page.keyboard.press('KeyD');
  await page.keyboard.press('KeyJ');
  await page.keyboard.press('Digit7');
  await page.keyboard.press('Digit1');
  await tap('Team huddle');
  await root.getByLabel('Formation').selectOption('6');
  await root.getByLabel('Field carrier').selectOption('0');
  await shot('huddle');
  await tap(/^Call formation/);
  await tap(/^P2/);
  await tap('Run South');
  await tap(/^P1/);
  const current = (await state()).active;
  const inputs = Object.values(current.orders);
  assert(inputs.some((n) => n.two_step === -1));
  assert(inputs.some((n) => n.two_skill === 0));
  assert(inputs.some((n) => n.two_lane === 2));
  assert(inputs.some((n) => n.shape === 6));
  await tap('Save and close');
  await root.waitFor({ state: 'hidden' });
  await enter();
  assert.equal((await state()).active.tick, current.tick);
  await tap('Resume');
  await page.setViewportSize({ width: 390, height: 850 });
  await shot('phone');
  await tap('Run North');
  await page.setViewportSize({ width: 1280, height: 920 });
  await tap('Use live play');
  await page.keyboard.down('KeyD');
  await page.keyboard.down('KeyJ');
  await page.waitForFunction(
    ({ key, tick }) => JSON.parse(localStorage.getItem(key)).arena.active.tick > tick + 3,
    { key, tick: current.tick }
  );
  await page.keyboard.up('KeyD');
  await page.keyboard.up('KeyJ');
  await tap('Use calm turns');
  const before = (await state()).active;
  assert(
    Object.values(before.orders).some((command) => command.two_step === -1 && command.step === 1)
  );
  for (let i = before.tick; i < 180; i += 4) await btn('Advance 4 beats').click();
  await btn('Watch replay').waitFor();
  await shot('result');
  assert.equal((await state()).results.length, 1);
  await root.locator('summary').filter({ hasText: 'Practise six calls' }).tap();
  await tap('Call 6');
  const last = signalFor({ ...saved, tick: 150 });
  await tap(last.choices[last.token]);
  await root.getByText(/Correct\./).waitFor();
  await tap(/^Thank /);
  await tap('Watch replay');
  await painted();
  await tap('Trace route');
  await tap('Next moment');
  await tap('Next beat');
  await tap('Previous beat');
  await root.locator('summary').filter({ hasText: 'Sportsmanship' }).tap();
  await tap(/^Mark beat/);
  await shot('analysis');
  assert.equal((await state()).results[0].notes.length, 1);
  await tap('Back to replays');
  await tap('Keep match 1');
  await tap('Play kept match');
  await tap('Play replay');
  await tap('Pause replay');
  await tap('Teams');
  await tap('Captain book');
  await shot('book');
  await tap('Return to teams');
  await tap('Ranked');
  await tap('3 vs 3');
  await setup();
  assert.equal((await state()).active.config.rules.second, 0);
  await tap('Leave arena');
  await tap('End match');
  await tap('Standings');
  await shot('standings');
  await tap('Teams');
  await tap('Practice');
  await tap('Free for all');
  await setup();
  await shot('free');
  await tap('Leave arena');
  await tap('End match');
  await tap('Beacon trials');
  assert.deepEqual(errors, []);
  console.log(
    'Passed silent draft, saved slate, 5 a side, two keyboards, signal, shop, huddle, resume, mobile, replay, sportsmanship, records, 3 a side, ranked and free for all. ' +
      out
  );
} catch (error) {
  if (page) {
    console.error(errors);
    console.error(
      (
        await page
          .locator('.relay-card')
          .innerText({ timeout: 1200 })
          .catch(() => '')
      ).slice(0, 750)
    );
    await page.screenshot({ path: out + 'play-issue.png' }).catch(() => {});
  }
  throw error;
} finally {
  await browser.close();
}
