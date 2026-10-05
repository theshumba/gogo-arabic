// Plays one variation's first hour in Firefox with the game's own tap-to-walk and visible buttons,
// as a player who has never seen the letters, then checks the two other levels at Fatima's.
// Saves a screenshot of each moment.
// node experiments/five/tests/play.mjs v1-pixel [--port 3190] [--headed]
import { firefox } from 'playwright';
import { mkdirSync } from 'node:fs';

const variant = process.argv[2] || 'v1-pixel';
const port = process.argv.includes('--port') ? process.argv[process.argv.indexOf('--port') + 1] : '3190';
const out = new URL(`./shots/${variant}/`, import.meta.url).pathname;
mkdirSync(out, { recursive: true });
const browser = await firefox.launch({
  headless: !process.argv.includes('--headed'),
  firefoxUserPrefs: { 'media.volume_scale': '0.0', 'media.navigator.streams.fake': true, 'media.navigator.permission.disabled': true },
});
const errors = [];
const expect = (cond, msg) => { if (!cond) throw new Error(msg); console.log('  ok ·', msg); };

async function open(viewport = { width: 1280, height: 800 }) {
  const page = await browser.newPage({ viewport });
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(`http://127.0.0.1:${port}/${variant}/index.html?mute&quick`);
  await page.waitForFunction(() => window.__gogo?.player, null, { timeout: 30000 });
  return page;
}

function player(page, { level, snapshots = true }) {
  const sleep = (s) => page.waitForTimeout(s * 1000);
  let n = 0;
  const taken = new Set();
  const shot = async (name, once = true) => {
    if (!snapshots || (once && taken.has(name))) return;
    taken.add(name);
    await page.waitForTimeout(450); // let cards finish appearing
    await page.screenshot({ path: `${out}${String(++n).padStart(2, '0')}-${name}.png` });
  };
  const state = () => page.evaluate(() => {
    const g = window.__gogo, q = (s) => !!document.querySelector(s.startsWith('.card') ? `${s}:not(.closing)` : s);
    return {
      space: g.spaceId, busy: g.busy, active: g.ui.active, flags: { ...g.flags }, moving: g.player.moving, path: !!g.path,
      level: g.save_.level, letters: { ...g.save_.letters }, words: { ...g.save_.words }, strong: { ...g.save_.strong },
      card: q('.card.letter') ? 'letter' : q('.card.speak') ? 'speak' : q('.card.read') ? 'read' : q('.card.teach') ? 'teach'
        : q('.card.result') ? 'result' : q('.card.ask') ? 'ask' : q('.card.choice') ? 'choice' : q('.card.book') ? 'book' : q('.card.word') ? 'word' : null,
      text: q('.textbox'), end: q('.end'),
    };
  });
  const wrong = new Set();
  const firstTime = (key) => (wrong.has(key) ? false : (wrong.add(key), true));
  const policy = { learn: false, trialMistake: false, trialMode: 'timed', recorded: false };

  async function answer(s) {
    if (s.card === 'letter') {
      await shot('letter');
      const right = await page.evaluate(() => window.__gogo.letterAnswer);
      const key = 'letter' + right;
      const sel = firstTime(key) ? `.card.letter:not(.closing) .letter-btn:not([data-value="${right}"])` : `.card.letter:not(.closing) .letter-btn[data-value="${right}"]`;
      return page.click(sel);
    }
    if (s.card === 'ask') {
      const title = (await page.textContent('.card.ask:not(.closing) .pill').catch(() => '')) || '';
      const right = await page.evaluate(() => window.__gogo.quizAnswer);
      let miss = false;
      if (title.includes('trial')) { await shot('trial-question'); miss = policy.trialMistake && firstTime('trial'); }
      else if (title === 'Do you remember?') { await shot('review'); miss = firstTime('review'); }
      else if (title === 'Choose') { await shot('learn-choose'); miss = firstTime('choose'); }
      else { await shot('listen'); miss = firstTime('listen'); }
      return page.click(miss ? `.card.ask:not(.closing) [data-value]:not([data-value="${right}"])` : `.card.ask:not(.closing) [data-value="${right}"]`);
    }
    if (s.card === 'speak') {
      await shot('say-it');
      if (!policy.recorded) {
        policy.recorded = true;
        await page.click('.card.speak:not(.closing) .rec');
        await page.waitForSelector('.card.speak:not(.closing) .mine:not(.hidden)', { timeout: 8000 });
        await shot('say-it-recorded');
      }
      return page.click('.card.speak:not(.closing) .ok');
    }
    if (s.card === 'read') { await shot('read-alone'); return page.click('.card.read:not(.closing) .ok'); }
    if (s.card === 'teach') { await shot('learn-see-hear'); return page.click('.card.teach:not(.closing) .ok'); }
    if (s.card === 'result') { await shot('trial-result', false); return page.click('.card.result:not(.closing) .ok'); }
    if (s.card === 'word') {
      await shot('word-card');
      const learnable = await page.$('.card.word:not(.closing) .learn');
      return page.click(learnable && policy.learn ? '.card.word:not(.closing) .learn' : '.card.word:not(.closing) .ok:not(.learn)');
    }
    if (s.card === 'book') return page.keyboard.press('Escape');
    if (s.card === 'choice') {
      const prompt = await page.textContent('.card.choice:not(.closing) .prompt');
      if (prompt.includes('Can you read it?')) { await shot('level-question'); return page.click(`.card.choice:not(.closing) .option[data-value="${level}"]`); }
      if (prompt.includes('trial')) return page.click(`.card.choice:not(.closing) .option[data-value="${policy.trialMode}"]`);
      await shot(`choice-${prompt.slice(0, 16).replace(/\W+/g, '-')}`);
      return page.click(`.card.choice:not(.closing) .option[data-value="${firstTime('c' + prompt) ? 'false' : 'true'}"]`);
    }
    if (s.text) return page.keyboard.press('Space');
  }
  async function settle(max = 600, until = null) {
    for (let i = 0; i < max; i++) {
      await sleep(0.1);
      const s = await state();
      if (s.end || (until && (await until()))) return s;
      if (s.card || s.text) { await answer(s); continue; }
      if (!s.busy && !s.active && !s.moving && !s.path) return s;
    }
    throw new Error('did not settle: ' + JSON.stringify(await state()));
  }
  async function go(x, y) {
    await page.evaluate(([x, y]) => window.__gogo.walkTo(x, y), [x, y]);
    await sleep(0.2);
    return settle();
  }
  return { state, settle, go, shot, sleep, policy };
}

// ------------------------------------------------------------ never seen the letters: the whole first hour
{
  const page = await open();
  const { state, settle, go, shot, sleep, policy } = player(page, { level: 'new' });
  await sleep(1.6);
  await shot('wake-up');
  let s = await settle();
  expect(s.flags.woke, 'woke up in the bedroom');
  s = await go(8, 2);
  expect(s.words.sarir === 'heard', 'looked at the bed and heard سَرِيرٌ');
  s = await go(3, 1);
  expect(s.level === 'new', 'Mum’s sign found the level quietly: never seen the letters');
  s = await go(8, 7);
  expect(s.space === 'downstairs' && s.flags.gotErrand && policy.recorded, 'greeted Mum, said it out loud and heard it back, got the errand');
  s = await go(6, 7);
  expect(s.space === 'village', 'stepped out into the village');
  await sleep(0.6);
  await shot('village');
  s = await go(19, 8);
  expect(s.space === 'bakery', 'entered Fatima’s bakery');
  s = await go(5, 3);
  expect(s.words.khubz === 'learned' && ['خ', 'ب', 'ز'].every((l) => s.letters[l]), 'learned خُبْزٌ, then Fatima spelled it: خ ب ز');
  s = await go(6, 7);
  expect(s.space === 'village' && s.letters['ا'], 'walking out of her door lit ا in بَابٌ');
  policy.learn = true;
  s = await go(8, 4);
  expect(s.letters['ي'] && s.words.zabib === 'learned', 'Noor’s raisins lit ي in زَبِيبٌ, and it was learned');
  s = await go(3, 7);
  expect(s.space === 'downstairs' && s.letters['ت'], 'coming home lit ت in بَيْتٌ');
  s = await go(7, 4);
  expect(s.flags.gaveBread, 'gave Mum the bread');
  s = await go(1, 2);
  s = await go(3, 1);
  expect(s.flags.readSign, 'read Mum’s sign بَيْتِي alone');
  await page.keyboard.press('Tab'); await page.waitForSelector('.card.book'); await shot('word-book'); await page.keyboard.press('Escape'); await sleep(0.3);
  // the rest of the village's words, learned where they are (tapping again if someone walks into the way)
  const learnAt = async (x, y, id) => {
    for (let tries = 0; tries < 3 && (await state()).words[id] !== 'learned'; tries++) await go(x, y);
  };
  await go(8, 7);
  for (const [x, y, id] of [[10, 2, 'maa'], [6, 4, 'tamr'], [5, 4, 'tawila'], [4, 2, 'jarra']]) await learnAt(x, y, id);
  await go(6, 7);
  for (const [x, y, id] of [[7, 12, 'bayt'], [9, 12, 'bir'], [7, 2, 'nakhla'], [14, 12, 'birka'], [2, 9, 'zahra'], [12, 1, 'jamal'], [9, 16, 'sakhra'], [13, 6, 'furn'], [16, 8, 'bab']]) await learnAt(x, y, id);
  await go(19, 8);
  await learnAt(5, 3, 'daqiq');
  await go(6, 7);
  const missing = await page.evaluate(() => ['khubz', 'bab', 'zabib', 'bayt', 'maa', 'tamr', 'tawila', 'jarra', 'bir', 'nakhla', 'birka', 'zahra', 'jamal', 'sakhra', 'furn', 'daqiq'].filter((id) => window.__gogo.save_.words[id] !== 'learned'));
  expect(!missing.length, `learned all sixteen village words where they are${missing.length ? ` (missing: ${missing.join(', ')})` : ''}`);
  for (let i = 0; i < 120; i++) {
    await settle();
    const p = await page.evaluate(() => { const s = window.__gogo.save_; return ['khubz', 'bab', 'zabib', 'bayt', 'maa', 'tamr', 'tawila', 'jarra', 'bir', 'nakhla', 'birka', 'zahra', 'jamal', 'sakhra', 'furn', 'daqiq'].every((id) => s.strong[id]); });
    if (p) break;
    await sleep(0.4);
  }
  s = await state();
  expect(Object.keys(s.strong).length >= 16, 'every word came back as a review and was remembered');
  // first trial: one mistake, so not yet
  policy.trialMistake = true;
  await page.evaluate(() => window.__gogo.walkTo(11, 1));
  await page.waitForSelector('.progress-panel', { timeout: 20000 });
  await shot('trial-ready');
  s = await settle();
  expect(!s.flags.tariqOpen, 'one mistake in the trial: not yet, the road stays shut');
  for (let i = 0; i < 60 && Object.keys((await state()).strong).length < 16; i++) { await settle(); await sleep(0.4); }
  policy.trialMode = 'calm';
  s = await go(11, 1);
  expect(s.flags.tariqOpen, 'practised the missed word, passed the trial in calm mode, and Shaykh Tariq opened the road');
  await shot('road-open');
  await page.evaluate(() => window.__gogo.walkTo(11, 0));
  for (let i = 0; i < 60 && !(await state()).end; i++) await sleep(0.2);
  expect((await state()).end, 'walked out to the end card');
  await sleep(0.8);
  await shot('end');
  await page.setViewportSize({ width: 390, height: 844 });
  await sleep(0.5);
  await shot('end-phone');
  await page.close();
}

// ------------------------------------------------------------ knows the letters, and reads well: the same bakery moment
for (const level of ['letters', 'reads']) {
  const page = await open();
  const { state, settle, go, shot, sleep } = player(page, { level, snapshots: false });
  await sleep(1.2);
  await settle();
  await go(8, 7);
  let s = await state();
  expect(s.level === level && Object.keys(s.letters).length === 28, `${level}: leaving the room found the level and skipped the letters`);
  await go(6, 7);
  await go(19, 8);
  await page.evaluate(() => window.__gogo.walkTo(5, 3));
  const line = level === 'reads' ? 'هٰذَا خُبْزٌ طَازَجٌ' : 'مَاذَا تُرِيدِينَ؟';
  const said = () => page.evaluate((t) => !!document.querySelector('.textbox.done')?.textContent.includes(t), line);
  await settle(600, said);
  expect(await said(), `${level}: Fatima says ${line}`);
  await page.screenshot({ path: `${out}level-${level}-fatima.png` });
  s = await settle();
  expect(s.words.khubz === 'learned' && (await page.evaluate(() => window.__gogo.save_.how.khubz)) === 'read', `${level}: Fatima’s moment in Arabic, and خُبْزٌ learned by reading`);
  s = await go(6, 7);
  expect(s.space === 'village' && Object.values(s.letters).every((v) => v === 'known'), `${level}: no letter moments on the way out`);
  await page.close();
}

expect(!errors.length, `no page errors${errors.length ? ': ' + errors.join(' | ') : ''}`);
await browser.close();
console.log(`${variant}: complete, screenshots in ${out}`);
