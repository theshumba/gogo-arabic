// Play the whole opening the way a player does, with taps and choices only, in a muted
// throwaway Firefox: wake in the bedroom, answer the sign, Mum's errand, Fatima's bread, find
// and learn every village word from Shaykh Tariq, review them, pass the Oasis trial, walk
// through the north gate and meet Omar at the standing stones.
// The store is only read, never written, so this tests the promise: that a player can finish.
// Run with the dev server up:  npx vite --port 3131  then  node scripts/revamp/play-opening.mjs
import { firefox } from './silent-firefox.mjs';
import path from 'node:path';

const BASE = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const OUT = path.resolve(process.env.GOGO_SHOTS || 'docs/stills-revamp/png');
const problems = [];
let retries = 0;
let lastPrice = null;
const log = (...a) => console.log(...a);

const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0', 'media.webspeech.synth.enabled': false, 'media.autoplay.default': 5 } });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
await page.clock.install();
await page.goto(`${BASE}/play?skip-title`);
await page.waitForLoadState('networkidle');
await page.waitForTimeout(4000);
await page.waitForFunction(() => window.__gogoRevamp?.scene()?.walker, null, { timeout: 30000 });

const WORDS = await page.evaluate(async () => {
  const { WORDS: W } = await import('/src/data/opening/learning.js');
  return Object.fromEntries(Object.entries(W).map(([k, v]) => [k, { ar: v.ar, en: v.en }]));
});
const scene = (fn, arg) => page.evaluate(([f, a]) => new Function('sc', 'a', `return (${f})(sc, a)`)(window.__gogoRevamp.scene(), a), [fn.toString(), arg]);
const state = () => page.evaluate(() => window.__gogoRevamp.store.getState().opening);
const placeId = () => scene((sc) => sc.placeId);
const noteRetry = async (label, xy) => {
  retries += 1;
  const status = await scene((sc, id) => {
    const { x, y } = sc.walker.position;
    const target = sc.people.find(p => p.id === id)?.walker.position;
    return {
      place: sc.placeId, position: [x, y], left: sc.walker.path.length,
      frozen: sc.frozen, leaving: sc.leaving, target: target && [target.x, target.y],
      pending: sc.pendingFace?.person?.id || sc.pendingFace?.look?.name || sc.pendingStand?.look?.name,
    };
  }, label);
  console.log('Second tap', label, xy, JSON.stringify(status));
};

const open = () => page.$('.revamp .tb, .revamp .welcome');

// Answer whatever the text box asks: the right word for a picture, the right reply, or a named choice.
async function answer(prefer) {
  for (let i = 0; i < 700; i += 1) {
    const welcome = await page.$('.revamp .welcome .btn');
    if (welcome) { await welcome.click(); await page.waitForTimeout(300); continue; }
    if (!(await page.$('.revamp .tb'))) return;
    const choices = await page.$$('.revamp .choice');
    if (!choices.length) {
      const said = await page.$eval('.revamp .tb', (el) => el.innerText).catch(() => '');
      const heard = said.match(/costs (\d+) dirhams/);
      if (heard) lastPrice = heard[1];
      await page.keyboard.press('Space'); await page.waitForTimeout(260); continue;
    }
    const texts = await Promise.all(choices.map((c) => c.innerText()));
    const pic = await page.$eval('.revamp .tb-picture', (img) => img.getAttribute('src')).catch(() => null);
    const id = pic?.match(/word-([A-Za-z0-9_]+)\.png/)?.[1];
    let pickIdx = -1;
    if (prefer) pickIdx = texts.findIndex((t) => prefer.test(t));
    // the library catalogue: the object named in the question decides the label
    const asked = await page.$eval('.revamp .tb', (el) => el.innerText).catch(() => '');
    const label = /reading book/.test(asked) ? 'kitab' : /pen and ink/.test(asked) ? 'qalam' : /gold/.test(asked) ? 'dhahab' : null;
    if (pickIdx < 0 && label) pickIdx = texts.findIndex((t) => t.includes(WORDS[label].ar));
    if (pickIdx < 0 && lastPrice) pickIdx = texts.findIndex((t) => t.includes(`${lastPrice} dirhams`));
    if (pickIdx < 0 && id && WORDS[id]) pickIdx = texts.findIndex((t) => t.includes(WORDS[id].ar) || t.trim() === WORDS[id].en);
    if (pickIdx < 0) {
      // A reply or a listening question: try each option until the box moves on (a wrong reply only asks again).
      const before = await page.$eval('.revamp .tb', (el) => el.innerText);
      for (const c of choices) {
        await c.click(); await page.waitForTimeout(350);
        const now = await page.$eval('.revamp .tb', (el) => el.innerText).catch(() => '');
        if (now !== before && !(await page.$('.revamp .tb-note'))) break;
      }
      continue;
    }
    await choices[pickIdx].click();
    await page.waitForTimeout(350);
  }
  problems.push('a conversation never ended');
}

async function tapAndAnswer(x, y, prefer, what) {
  await scene((sc, a) => sc.tap(a[0], a[1]), [x, y]);
  // A player whose way was blocked by someone walking past simply taps again.
  const opened = await page.waitForSelector('.revamp .tb', { timeout: 12000 }).then(() => true, () => false);
  if (!opened) { await noteRetry(what, [x, y]); await scene((sc, a) => sc.tap(a[0], a[1]), [x, y]); }
  try { await page.waitForSelector('.revamp .tb', { timeout: 30000 }); } catch {
    const st = await scene((sc) => JSON.stringify({ pos: sc.walker.position, frozen: sc.frozen, leaving: sc.leaving, path: sc.walker.path.length, place: sc.placeId }));
    problems.push(`nothing happened at ${what} (${x},${y}) ${st}`); return;
  }
  await page.waitForTimeout(300);
  await answer(prefer);
  await page.waitForTimeout(400);
}
async function talk(id, prefer) {
  const at = await scene((sc, pid) => { const p = sc.people.find((q) => q.id === pid); return p && [p.walker.position.x, p.walker.position.y]; }, id);
  if (!at) { problems.push(`${id} is not here`); return; }
  await tapAndAnswer(at[0], at[1], prefer, id);
}
async function look(name) {
  // a square only this thing covers, that the player can stand beside or on
  const sq = await scene((sc, n) => {
    const l = sc.looks.find((q) => q.name === n);
    if (!l) return null;
    const own = l.squares.filter(([x, y]) => sc.looks.find((q) => q.squares.some(([a, b]) => a === x && b === y)) === l);
    const near = ([x, y]) => l.walkable || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => !sc.blocked(x + dx, y + dy, 'player') && !sc.doors.has(`${x + dx},${y + dy}`));
    return own.find(near) || own[0] || l.squares[0];
  }, name);
  if (!sq) { problems.push(`nothing called ${name} to look at`); return; }
  await tapAndAnswer(sq[0], sq[1], null, name);
}
async function go(to) {
  const d = await scene((sc, t) => { const door = [...sc.doors.values()].find((q) => q.to === t); return door && [door.x, door.y]; }, to);
  if (!d) { problems.push(`no way to ${to} from ${await placeId()}`); return; }
  const arrived = (ms) => page.waitForFunction((t) => window.__gogoRevamp.scene()?.placeId === t && window.__gogoRevamp.scene()?.walker && !window.__gogoRevamp.scene()?.leaving, to, { timeout: ms }).then(() => true, () => false);
  await scene((sc, a) => sc.tap(a[0], a[1]), d);
  if (!(await arrived(20000))) {
    await noteRetry(to, d);
    while (await page.$('.revamp .tb')) { await page.keyboard.press('Space'); await page.waitForTimeout(250); }
    await scene((sc, a) => sc.tap(a[0], a[1]), d);
    if (!(await arrived(30000))) {
      const st = await scene((sc) => JSON.stringify({ pos: sc.walker.position, frozen: sc.frozen, place: sc.placeId }));
      problems.push(`could not walk to ${to} ${st}`);
    }
  }
  await page.waitForTimeout(900);
}
async function progress(label, mod, name) {
  const r = await page.evaluate(async ([m, n]) => {
    const L = await import('/src/data/opening/learning.js');
    const d = m ? n.split('.').reduce((acc, k) => acc[k], await import(m)) : L.DISTRICT;
    const o = window.__gogoRevamp.store.getState().opening, at = Date.now();
    const p = L.openingProgress(o, at, d);
    const weak = d.words.filter((id) => L.modalityStrength(o.words[id]?.modalities?.[L.wordModality(o, id)], at) < d.strong);
    return { ...p, weak };
  }, [mod, name]);
  log(`${label}: taught ${r.taught}/${r.total}, strong ${r.strong}, ready ${r.ready}${r.weak.length ? `, weak: ${r.weak.join(' ')}` : ''}`);
  return r;
}
async function finishDistrict(label, ids, teacher, mod, name, maxReviews = 8) {
  for (let round = 0; round < 40; round += 1) {
    const st = await state();
    const untaught = ids.filter((id) => !st.words[id]?.taughtAt);
    log(`${label} untaught`, untaught.join(' ') || 'none');
    if (!untaught.length) break;
    const before = untaught.length;
    await talk(teacher);
    const now = await state();
    if (ids.filter((id) => !now.words[id]?.taughtAt).length === before && round > 2) break;
  }
  for (let round = 0; round < maxReviews; round += 1) {
    if ((await progress(label, mod, name)).ready) break;
    await page.clock.fastForward('02:00');
    await page.waitForTimeout(500);
    await page.keyboard.press('Escape'); await page.waitForTimeout(500);
    const review = await page.$('.revamp [role="menuitem"]:has-text("Review")');
    if (!review) { problems.push(`no review in the menu (${label})`); await page.keyboard.press('Escape'); break; }
    await review.click(); await page.waitForTimeout(500);
    await answer(); log(`${label} reviewed round`, round + 1);
  }
  await progress(label, mod, name);
  await talk(teacher, /no timer/i);
}
const shot = (name) => page.screenshot({ path: path.join(OUT, `play-opening-${name}.png`) });

// ------------------------------------------------------------------ the opening
log('bedroom'); await look('writing desk');
for (const n of ['bed', 'window', 'bookshelf', 'potted tree', 'chest']) await look(n);                     // the sign: answer as a reader
if ((await state()).profile !== 'beginner' && !(await state()).profile) problems.push('the sign did not set a level');
await go('downstairs'); log('downstairs'); await talk('umm');
if (!(await state()).facts.errand) problems.push("Mum's errand did not start");
for (const n of ['table', 'water', 'flour', 'lamp']) await look(n);
await go('village-corner'); await go('bakery'); log('bakery'); await talk('fatima');
if (!(await state()).facts.bread) problems.push('no bread from Fatima');
await go('village-corner'); await go('downstairs'); await talk('umm');
if (!(await state()).facts.delivered) problems.push('the bread did not reach Mum');
await shot('1-errand-done');

await go('village-corner'); log('village');
for (const n of ['timber gate', 'your house', 'water jar', 'dates', 'well', 'date palm', 'pond', 'large rock', 'bakery oven', "Omar's camel", 'desert flowers']) await look(n);
await talk('noor');
// Tariq teaches what was found, three at a time
for (let round = 0; round < 8; round += 1) {
  const s = await state();
  const district = ['khubz', 'bab', 'zabib', 'bayt', 'maa', 'tamr', 'tawila', 'jarra', 'bir', 'nakhla', 'birka', 'zahra', 'jamal', 'sakhra', 'furn', 'daqiq'];
  const untaught = district.filter((id) => !s.words[id]?.taughtAt);
  log('untaught', untaught.join(' ') || 'none');
  if (!untaught.length) break;
  await talk('tariq');
}
await shot('2-tariq-taught');

// Reviews: wait until the words are due, then review from the menu until Tariq says ready
for (let round = 0; round < 6; round += 1) {
  const ready = await page.evaluate(async () => {
    const { openingProgress } = await import('/src/data/opening/learning.js');
    return openingProgress(window.__gogoRevamp.store.getState().opening).ready;
  });
  if (ready) break;
  await page.clock.fastForward('02:00');
  await page.waitForTimeout(500);
  await page.keyboard.press('Escape'); await page.waitForTimeout(500);
  const review = await page.$('.revamp [role="menuitem"]:has-text("Review")');
  if (!review) { problems.push('no review in the menu'); await page.keyboard.press('Escape'); break; }
  await review.click(); await page.waitForTimeout(500);
  await answer(); log('reviewed round', round + 1);
}
await talk('tariq', /no timer/i);
const facts = (await state()).facts;
if (!facts.roadOpen) problems.push('the Oasis trial did not open the road');
await shot('3-trial-passed');

await go('north-road'); log('north road');
await talk('omar');
if (!(await state()).facts.metOmarOnRoad) problems.push('Omar did not welcome the player');
await shot('4-standing-stones');

// ------------------------------------------------------------------ the Palm Groves
await go('palm-groves'); log('groves');
await talk('omar');
if (!(await state()).facts.metOmarGroves) problems.push('Omar did not welcome the player to the groves');
for (const n of ['straw stack', 'sand', 'dates drying', 'grove well', "Omar's hut", 'counting bench', 'water jar']) await look(n);
await talk('jaddah'); await look('something shining'); await talk('jaddah');
if (!(await state()).facts.returnedRing) problems.push("Jaddah's ring was not returned");
await talk('shafi'); await look('water gate');
if (!(await state()).facts.channelOpen) problems.push('the water gate did not open');
await talk('hanan');
await shot('5-groves-watered');
const groveIds = ['tibn', 'nabta', 'nakhla', 'khatam', 'tamr', 'raml', 'maa', 'bayt', 'tawila', 'jarra', ...Array.from({ length: 10 }, (_, i) => `num_${i + 1}`)];
for (let round = 0; round < 12; round += 1) {
  const st = await state();
  const untaught = groveIds.filter((id) => !st.words[id]?.taughtAt);
  log('groves untaught', untaught.join(' ') || 'none');
  if (!untaught.length) break;
  await talk('omar');
}
for (let round = 0; round < 6; round += 1) {
  const ready = await page.evaluate(async () => {
    const { openingProgress } = await import('/src/data/opening/learning.js');
    const { GROVE_DISTRICT } = await import('/src/data/oasis/groveCurriculum.js');
    return openingProgress(window.__gogoRevamp.store.getState().opening, Date.now(), GROVE_DISTRICT).ready;
  });
  if (ready) break;
  await page.clock.fastForward('02:00');
  await page.waitForTimeout(500);
  await page.keyboard.press('Escape'); await page.waitForTimeout(500);
  const review = await page.$('.revamp [role="menuitem"]:has-text("Review")');
  if (!review) { problems.push('no review in the menu in the groves'); await page.keyboard.press('Escape'); break; }
  await review.click(); await page.waitForTimeout(500);
  await answer(); log('groves reviewed round', round + 1);
}
await progress('groves', '/src/data/oasis/groveCurriculum.js', 'GROVE_DISTRICT');
await talk('omar', /no timer/i);
if (!(await state()).facts.grovesPassed) problems.push("Omar's Groves trial was not passed");
await shot('6-groves-trial');

// the two rooms: Omar's house and the storehouse, in and out again
await go('omar-hut'); await look('low table'); await shot('7-omar-hut'); await go('palm-groves');
await go('date-store'); await talk('husna'); await shot('8-date-store'); await go('palm-groves');

// ------------------------------------------------------------------ the Spring
await go('spring'); log('spring');
await talk('khadija', /help|where|repeat/i);
if (!(await state()).facts.metKhadija) problems.push('Khadija did not ask for help');
for (const n of ['red outlet', 'green outlet', 'fish', 'dyed cloths', 'the pool', 'herb beds', 'camel']) await look(n);
await go('spring-cave'); await look('moon carving'); await look('blue outlet');
if (!(await state()).facts.springFlowing) problems.push('the outlet behind the falls was not cleared');
await shot('9-cave'); await go('spring');
const springIds = ['maa', 'jamal', 'samaka', 'taht', 'jarra', 'tawila', 'sakhra', 'nakhla', 'lawn', 'color_red', 'color_blue', 'color_green', 'color_yellow', 'color_white', 'color_black', 'nabta', 'qamar', 'fawq', 'khalf', 'birka'];
for (let round = 0; round < 12; round += 1) {
  const st = await state();
  const untaught = springIds.filter((id) => !st.words[id]?.taughtAt);
  log('spring untaught', untaught.join(' ') || 'none');
  if (!untaught.length) break;
  await talk('khadija');
}
for (let round = 0; round < 6; round += 1) {
  const ready = await page.evaluate(async () => {
    const { openingProgress } = await import('/src/data/opening/learning.js');
    const { SPRING_DISTRICT } = await import('/src/data/oasis/springCurriculum.js');
    return openingProgress(window.__gogoRevamp.store.getState().opening, Date.now(), SPRING_DISTRICT).ready;
  });
  if (ready) break;
  await page.clock.fastForward('02:00');
  await page.waitForTimeout(500);
  await page.keyboard.press('Escape'); await page.waitForTimeout(500);
  const review = await page.$('.revamp [role="menuitem"]:has-text("Review")');
  if (!review) { problems.push('no review in the menu at the Spring'); await page.keyboard.press('Escape'); break; }
  await review.click(); await page.waitForTimeout(500);
  await answer(); log('spring reviewed round', round + 1);
}
await progress('spring', '/src/data/oasis/springCurriculum.js', 'SPRING_DISTRICT');
await talk('khadija', /no timer/i);
if (!(await state()).facts.springPassed) problems.push("Khadija's Spring trial was not passed");
await shot('10-spring-trial');

// ------------------------------------------------------------------ the Souk, down the cart road from the village
await go('palm-groves'); await go('north-road'); await go('village-corner'); await go('souk'); log('souk');
await talk('hassan');
if (!(await state()).facts.price_asal) problems.push("Hassan's honey price was not taken");
await talk('maryam'); await talk('spicer'); await talk('hassan');
if (!(await state()).facts.priceCard) problems.push("Hassan's price card was not finished");
await talk('smith'); await talk('keeper');
for (const n of ['banner', "Hassan's honey stall", "Maryam's cloth stall", "the spicer's stall", 'the thread stall', 'coins', 'key', 'fountain']) await look(n);
await go('smith-workshop'); await look('keys'); await shot('11-smithy'); await go('souk');
const soukIds = ['suq', 'shukran', 'thaman', 'dirham', 'asal', 'jarra', 'tamr', 'num_2', 'num_4', 'num_5', 'num_8', 'qumash', 'khayt', 'tawila', 'haddad', 'miftah', 'sabun', 'daqiq', 'khubz', 'dayf'];
for (let round = 0; round < 10; round += 1) {
  const st = await state();
  const untaught = soukIds.filter((id) => !st.words[id]?.taughtAt);
  log('souk untaught', untaught.join(' ') || 'none');
  if (!untaught.length) break;
  await talk('hassan');
}
for (let round = 0; round < 6; round += 1) {
  if ((await progress('souk', '/src/data/oasis/soukCurriculum.js', 'SOUK_DISTRICT')).ready) break;
  await page.clock.fastForward('02:00');
  await page.waitForTimeout(500);
  await page.keyboard.press('Escape'); await page.waitForTimeout(500);
  const review = await page.$('.revamp [role="menuitem"]:has-text("Review")');
  if (!review) { problems.push('no review in the menu at the Souk'); await page.keyboard.press('Escape'); break; }
  await review.click(); await page.waitForTimeout(500);
  await answer(); log('souk reviewed round', round + 1);
}
await talk('hassan', /no timer/i);
if (!(await state()).facts.soukPassed) problems.push("Hassan's Souk trial was not passed");
await shot('12-souk-trial');

// ------------------------------------------------------------------ the Scholars' Quarter
await go('scholars'); log('scholars');
await talk('ibrahim'); await talk('samira');
for (const n of ['the mosque', "Ibrahim's library", 'minaret', 'gazelle', 'shade', 'the road', 'reading stand']) await look(n);
await go('kuttab'); for (const n of ['low desk', 'name pad']) await look(n); await go('scholars');
await go('library');
for (let i = 0; i < 3; i += 1) await look('catalogue desk');
await look('globe');
await talk('ibrahim-in');
if (!(await state()).facts.catalogueDone) problems.push("Ibrahim's catalogue was not repaired");
await shot('13-library');
await go('scholars');
await finishDistrict('scholars', ['tariq', 'zill', 'maa', 'masjid', 'suq', 'num_3', 'kitab', 'qalam', 'madrasa', 'ism', 'dhahab', 'ard', 'maktaba', 'bir', 'khubz', 'nakhla', 'ghazal', 'bayt', 'waraqa', 'taht'],
  'ibrahim', '/src/data/oasis/districtTrials.js', 'NATIVE_TRIALS.scholars');
if (!(await state()).facts.scholarsPassed) problems.push("Ibrahim's trial was not passed");

// ------------------------------------------------------------------ the Caravan Road
await go('souk'); await go('caravan-road'); log('caravan');
await talk('rashid', /help/i);
await look('standing stone'); await talk('suhayb'); await talk('safiya'); await talk('rashid');
if (!(await state()).facts.caravanSurveyed) problems.push('the caravan stops were not planned');
for (const n of ["Rashid's tent", 'a caravan tent', 'route board', 'compass rose', 'rope', 'shade', 'horse', 'the fort gate', 'straw stack', 'camel', 'sand', 'the road', 'large rock', 'trough']) await look(n);
await go('traveller-tent'); await talk('traveller'); await go('caravan-road');
await shot('14-caravan');
await finishDistrict('caravan', ['tariq', 'raml', 'khayma', 'rihla', 'musafir', 'shams', 'rih', 'matar', 'sahab', 'harr', 'jamal', 'hisan', 'tibn', 'maa', 'habl', 'hisn', 'bab', 'sakhra', 'zill', 'shamal', 'janub', 'sharq', 'gharb', 'jiha'],
  'rashid', '/src/data/oasis/districtTrials.js', 'NATIVE_TRIALS.caravan');
if (!(await state()).facts.caravanPassed) problems.push("Rashid's trial was not passed");

// ------------------------------------------------------------------ Nabil's Oasis challenge
// The lamp and the window downstairs were only seen during the errand: go home and look at them.
await go('souk'); await go('village-corner'); await go('downstairs'); await look('lamp'); await look('window');
await go('village-corner'); await go('souk'); await go('caravan-road');
const masterIds = await page.evaluate(async () => (await import('/src/data/oasis/districtTrials.js')).NATIVE_TRIALS.oasisMaster.words);
await finishDistrict('master', masterIds, 'nabil', '/src/data/oasis/districtTrials.js', 'NATIVE_TRIALS.oasisMaster', 30);
if (!(await state()).facts.oasisMasterPassed) problems.push("Nabil's Oasis challenge was not passed");
await shot('15-master');

// ------------------------------------------------------------------ the Ancient Library entrance
await go('library-court'); log('library');
await talk('huda');
for (const [v, room] of [['leen', /reading room/], ['ruba', /tea room/], ['mazin', /courier/]]) await talk(v, room);
await go('library-welcome'); await talk('leen-in'); await look('joined-word board'); for (const n of ['bookshelf', 'chair', 'room', 'reading table']) await look(n); await go('library-court');
await go('tea-room'); await talk('ruba-in'); for (const n of ['water station', 'tea table']) await look(n); await go('library-court');
await go('courier-desk'); await talk('mazin-in'); for (const n of ['letters', 'pen', 'paper', 'writing']) await look(n); await go('library-court');
await go('bookstall'); for (const n of ['big book', 'small book', 'old copy', 'new copy', 'bookshelf']) await look(n); await go('library-court');
for (const n of ['the Ancient Library', 'reading hall', 'bench', 'reading stand', 'the door', 'welcome desk']) await look(n);
await talk('huda');
if (!(await state()).facts.libraryEntranceReady) problems.push('the three visitors were not settled');
await shot('16-library');
const libIds = await page.evaluate(async () => (await import('/src/data/oasis/districtTrials.js')).NATIVE_TRIALS.libraryEntrance.words);
await finishDistrict('library', libIds, 'huda', '/src/data/oasis/districtTrials.js', 'NATIVE_TRIALS.libraryEntrance');
if (!(await state()).facts.libraryEntrancePassed) problems.push("Huda's entrance trial was not passed");

await browser.close();
console.log(`taps that needed a second try: ${retries}`);
const s = problems.length ? `PROBLEMS:\n${problems.join('\n')}` : 'the whole opening plays through with taps and choices only';
console.log(s);
process.exit(problems.length ? 1 : 0);
