// Plays one variation's whole opening in Firefox, using the game's own tap-to-walk and the
// visible buttons, and saves screenshots of each moment.
// node experiments/five/tests/play.mjs v1-pixel [--port 3190] [--headed]
import { firefox } from 'playwright';
import { mkdirSync } from 'node:fs';

const variant = process.argv[2] || 'v1-pixel';
const port = process.argv.includes('--port') ? process.argv[process.argv.indexOf('--port') + 1] : '3190';
const out = new URL(`./shots/${variant}/`, import.meta.url).pathname;
mkdirSync(out, { recursive: true });
const browser = await firefox.launch({ headless: !process.argv.includes('--headed'), firefoxUserPrefs: { 'media.volume_scale': '0.0' } });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(`http://127.0.0.1:${port}/${variant}/index.html?mute`);
await page.waitForFunction(() => window.__gogo?.player, null, { timeout: 30000 });
const sleep = (s) => page.waitForTimeout(s * 1000);
let n = 0;
const shot = async (name) => { await page.screenshot({ path: `${out}${String(++n).padStart(2, '0')}-${name}.png` }); };
const state = () => page.evaluate(() => {
  const g = window.__gogo;
  return { space: g.spaceId, busy: g.busy, active: g.ui.active, flags: { ...g.flags }, p: [g.player.x, g.player.y], moving: g.player.moving, path: !!g.path,
    text: !!document.querySelector('.textbox'), choice: !!document.querySelector('.card.choice'), pick: !!document.querySelector('.card.pick'),
    card: !!document.querySelector('.card.word, .card.book'), end: !!document.querySelector('.end') };
});
const wrongOnce = new Set();
// Answer whatever the game is asking, getting each question wrong once to check the gentle retry.
async function settle(maxSteps = 200, snap) {
  for (let i = 0; i < maxSteps; i++) {
    await sleep(0.12);
    const s = await state();
    if (s.end) return s;
    if (s.choice) {
      const prompt = await page.textContent('.card.choice .prompt');
      if (snap && !wrongOnce.has('snap' + prompt)) { wrongOnce.add('snap' + prompt); await shot(`choice-${prompt.slice(0, 18).replace(/\W+/g, '-')}`); }
      const v = wrongOnce.has(prompt) ? 'true' : 'false';
      wrongOnce.add(prompt);
      await page.click(`.card.choice .option[data-value="${v}"]`);
      continue;
    }
    if (s.pick) {
      const prompt = await page.textContent('.card.pick .prompt');
      if (snap && !wrongOnce.has('snap' + prompt)) { wrongOnce.add('snap' + prompt); await shot('listen'); }
      const v = wrongOnce.has(prompt) ? 'khubz' : 'tamr';
      wrongOnce.add(prompt);
      await page.click(`.card.pick .pic[data-value="${v}"]`);
      continue;
    }
    if (s.card) { if (snap === 'card') { await shot('word-card'); snap = true; } await page.click('.card .ok'); continue; }
    if (s.text) { await page.keyboard.press('Space'); continue; }
    if (!s.busy && !s.active && !s.moving && !s.path) return s;
  }
  throw new Error('did not settle: ' + JSON.stringify(await state()));
}
async function go(x, y, snap) {
  await page.evaluate(([x, y]) => window.__gogo.walkTo(x, y), [x, y]);
  await sleep(0.2);
  return settle(400, snap);
}
const expect = (cond, msg) => { if (!cond) throw new Error(msg); console.log('  ok ·', msg); };

await sleep(1.6);
await shot('wake-up');
let s = await settle();
await shot('bedroom');
expect(s.flags.woke, 'opening played in the bedroom');
s = await go(8, 2, 'card');
expect(await page.evaluate(() => window.__gogo.heard('sarir')), 'looked at the bed and heard سَرِيرٌ');
await go(1, 2);
await go(4, 1);
s = await go(8, 7, true);
expect(s.space === 'downstairs' && s.flags.gotErrand, 'went downstairs, greeted Mum and got the errand');
await shot('downstairs');
await go(6, 4);
await go(10, 2);
s = await go(6, 7);
expect(s.space === 'village', 'stepped out into the village');
await sleep(0.6);
await shot('village');
await go(9, 12);
await go(16, 10);
await page.keyboard.press('Tab'); await sleep(0.4); await shot('word-book'); await page.keyboard.press('Escape'); await sleep(0.3);
s = await go(19, 8);
expect(s.space === 'bakery', 'entered Fatima’s bakery');
await shot('bakery');
s = await go(5, 3, true);
expect(s.flags.hasBread && (await page.evaluate(() => window.__gogo.learned('khubz'))), 'greeted Fatima, learned خُبْزٌ and got the bread');
await shot('carrying-bread');
s = await go(6, 7);
s = await go(3, 7);
expect(s.space === 'downstairs', 'carried the bread home');
s = await go(7, 4);
expect(s.flags.gaveBread, 'gave Mum the bread');
s = await go(6, 7);
await go(11, 1, true);
s = await state();
expect(s.flags.tariqOpen, 'Shaykh Tariq listened, then opened the road');
await shot('road-open');
await page.evaluate(() => window.__gogo.walkTo(11, 0));
for (let i = 0; i < 60 && !(await state()).end; i++) await sleep(0.2);
expect((await state()).end, 'walked out to the end card');
await sleep(0.8);
await shot('end');
// a phone-sized look at the village on a fresh visit
await page.setViewportSize({ width: 390, height: 844 });
await sleep(0.5);
await shot('end-phone');
expect(!errors.length, `no page errors${errors.length ? ': ' + errors.join(' | ') : ''}`);
await browser.close();
console.log(`${variant}: complete, screenshots in ${out}`);
