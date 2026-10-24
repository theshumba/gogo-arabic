// The screens around the rebuilt game's world, for Stillroom: the title (fresh and with a save), the
// new game question, Create your character, the pause menu and Settings, at laptop, phone and big
// monitor sizes, each in a throwaway Firefox profile. It also checks the title flow while it goes:
// New game starts in the bedroom with nothing kept, the chosen look is the player, Continue returns.
// Run with the dev server up:  npx vite --port 3131  then  node scripts/revamp/capture-screens.mjs
// Writes docs/stills-revamp-screens-title/png/*.png and things.json.
import { firefox } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const OUT = path.resolve('docs/stills-revamp-screens-title');
fs.mkdirSync(path.join(OUT, 'png'), { recursive: true });
const screens = {};
const problems = [];
const shot = async (page, file, label, note) => {
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(OUT, 'png', file) });
  screens[file] = { label, squarePx: 16, zoom: 1, camera: [0, 0], things: [{ name: label, kind: 'screen', x: 0, y: 0, w: 0, h: 0, note }] };
};
const check = (ok, what) => { if (!ok) problems.push(what); };
const DAY = 24 * 60 * 60 * 1000;

// A few words met two days ago and taught then, so the menu has a word book and a review in it.
async function seedWords(page) {
  await page.waitForFunction(() => window.__gogoRevamp?.scene?.()?.walker);
  await page.evaluate((at) => {
    const { store } = window.__gogoRevamp;
    for (const id of ['kitab', 'sarir', 'nafidha']) {
      store.dispatch({ type: 'opening/hearOpeningWord', payload: { id, at } });
      store.dispatch({ type: 'opening/teachOpeningWord', payload: { id, modality: 'read', at, context: 'capture' } });
    }
  }, Date.now() - 2 * DAY);
  await page.waitForTimeout(300);
}

const state = (page) => page.evaluate(() => {
  const g = window.__gogoRevamp;
  const sc = g?.scene?.();
  return { row: sc?.playerRow, place: sc?.placeId, words: Object.keys(g?.store.getState().opening?.words || {}).length };
});

async function laptop(browser, size, tag) {
  const context = await browser.newContext({ viewport: size });
  const page = await context.newPage();
  await page.goto(`${BASE}/play`);
  await page.waitForSelector('.title-screen .title-btn');
  await page.waitForTimeout(1500);
  check(!(await page.$('.title-btn:has-text("Continue")')), `${tag}: Continue shown on a fresh save`);
  await shot(page, `screens-01-title-fresh-${tag}.png`, 'Title on a fresh save', 'koi pond, the name, a first word to listen to, New game and Settings; no Continue yet');

  // Keyboard only: down to Settings and in.
  await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter');
  await page.waitForSelector('.settings');
  await shot(page, `screens-02-settings-title-${tag}.png`, 'Settings from the title', 'only settings that really change the game: sound, text speed, calm trials, larger text, reduce motion');
  // Keys: one press changes a setting once; left and right change the text speed.
  const checked = () => page.getByRole('switch', { name: /Larger text/ }).getAttribute('aria-checked');
  const speed = () => page.locator('#speed-value').innerText();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowLeft');
  check(await speed() === 'Middle', `${tag}: ArrowLeft did not slow the text (${await speed()})`);
  await page.keyboard.press('ArrowRight');
  check(await speed() === 'Fast', `${tag}: ArrowRight did not speed the text up (${await speed()})`);
  await page.keyboard.press('ArrowDown'); await page.keyboard.press('ArrowDown');
  const before = await checked();
  await page.keyboard.press('Space'); await page.waitForTimeout(100);
  const afterSpace = await checked();
  await page.keyboard.press('Enter'); await page.waitForTimeout(100);
  check(before === 'false' && afterSpace === 'true' && await checked() === 'false', `${tag}: Space or Enter did not switch Larger text exactly once (${before}, ${afterSpace}, ${await checked()})`);
  await page.keyboard.press('Escape');
  await page.waitForSelector('.title-screen');

  await page.getByRole('button', { name: /New game/ }).click();
  await page.waitForSelector('.create');
  await page.getByRole('radio', { name: 'Kufi and tunic' }).click();
  await page.waitForTimeout(400);
  await shot(page, `screens-03-create-${tag}.png`, 'Create your character', 'six faceless looks from the cast atlas, a big preview that walks in place and turns');
  await page.getByRole('button', { name: /Begin/ }).click();
  await page.waitForSelector('.revamp-stage canvas');
  await page.waitForTimeout(1800);
  let s = await state(page);
  check(s.row === 106 && s.place === 'bedroom', `${tag}: new game did not start in the bedroom with the chosen look (${JSON.stringify(s)})`);

  await seedWords(page);
  await page.keyboard.press('Escape');
  await page.waitForSelector('.pause-list');
  check(Boolean(await page.$('.revamp [role="menuitem"]:has-text("Review")')), `${tag}: no Review in the menu`);
  check(Boolean(await page.$('.revamp [role="menuitem"]:has-text("Word book")')), `${tag}: no Word book in the menu`);
  await shot(page, `screens-04-pause-${tag}.png`, 'Pause menu', 'only what is unlocked, then Settings and Save and quit to title; where you are on the right');

  await page.getByRole('menuitem', { name: /Settings/ }).click();
  await page.waitForSelector('.settings');
  await page.getByRole('switch', { name: /Larger text/ }).click();
  await page.waitForTimeout(200);
  await shot(page, `screens-05-settings-large-${tag}.png`, 'Settings over the world, Larger text on', 'the same screen from the pause menu; Back returns to the menu');
  await page.getByRole('switch', { name: /Larger text/ }).click();
  await page.keyboard.press('Escape');
  await page.waitForSelector('.pause-list');
  await page.getByRole('menuitem', { name: /Save and quit to title/ }).click();
  await page.waitForSelector('.title-screen .title-btn');
  await page.waitForTimeout(800);
  check(Boolean(await page.$('.title-btn:has-text("Continue")')), `${tag}: no Continue after saving`);
  await shot(page, `screens-06-title-saved-${tag}.png`, 'Title with a save', 'Continue on top shows where you are and how many words you have met; the word of the day is one you have met');

  await page.getByRole('button', { name: /New game/ }).click();
  await page.waitForSelector('.confirm');
  await shot(page, `screens-07-new-game-confirm-${tag}.png`, 'New game over a save', 'asked once, plainly; Keep my journey is lit first');
  await page.keyboard.press('Escape');
  await page.waitForSelector('.title-screen .title-btn');

  await page.getByRole('button', { name: /Continue/ }).click();
  await page.waitForSelector('.revamp-stage canvas');
  await page.waitForTimeout(1500);
  s = await state(page);
  check(s.row === 106 && s.words === 3, `${tag}: Continue lost the look or the words (${JSON.stringify(s)})`);

  // New game over the save, then Begin: nothing of the old journey is kept.
  await page.keyboard.press('Escape');
  await page.getByRole('menuitem', { name: /Save and quit to title/ }).click();
  await page.getByRole('button', { name: /New game/ }).click();
  await page.getByRole('button', { name: /Start again/ }).click();
  await page.waitForSelector('.create');
  await page.getByRole('radio', { name: 'Khimar and dress' }).click();
  await page.getByRole('button', { name: /Begin/ }).click();
  await page.waitForSelector('.revamp-stage canvas');
  await page.waitForTimeout(1500);
  s = await state(page);
  const kept = await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('gogo-revamp:')).sort());
  check(s.row === 213 && s.place === 'bedroom' && s.words === 0, `${tag}: new game kept something (${JSON.stringify(s)})`);
  check(kept.includes('gogo-revamp:settings'), `${tag}: new game lost the settings (${kept.join(', ')})`);
  await context.close();
}

async function phone(browser) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
  const page = await context.newPage();
  await page.goto(`${BASE}/play`);
  await page.waitForSelector('.title-screen .title-btn');
  await page.waitForTimeout(1500);
  await shot(page, 'screens-01-title-fresh-phone.png', 'Title on a phone held upright', 'the same column, narrower; the koi fill the screen');
  await page.getByRole('button', { name: /New game/ }).tap();
  await page.waitForSelector('.create');
  await page.getByRole('radio', { name: 'Ghutra and thobe' }).tap();
  await page.waitForTimeout(400);
  await shot(page, 'screens-03-create-phone.png', 'Create your character on a phone', 'preview on top, the six looks below, Begin at the bottom');
  await page.getByRole('button', { name: /Begin/ }).tap();
  await page.waitForSelector('.revamp-stage canvas');
  await page.waitForTimeout(1800);
  await seedWords(page);
  await page.locator('.menu-btn').tap();
  await page.waitForSelector('.pause-list');
  await shot(page, 'screens-04-pause-phone.png', 'Pause menu on a phone', 'one column: the menu, then where you are');
  await page.getByRole('menuitem', { name: /Settings/ }).tap();
  await page.waitForSelector('.settings');
  await shot(page, 'screens-05-settings-phone.png', 'Settings on a phone', 'every row and its note fit; tap a row to switch it');
  await page.getByRole('button', { name: 'Back' }).tap();
  await page.getByRole('menuitem', { name: /Save and quit to title/ }).tap();
  await page.waitForSelector('.title-screen .title-btn');
  await page.waitForTimeout(800);
  await shot(page, 'screens-06-title-saved-phone.png', 'Title with a save on a phone', 'Continue on top with where you are');
  await page.getByRole('button', { name: /New game/ }).tap();
  await page.waitForSelector('.confirm');
  await shot(page, 'screens-07-new-game-confirm-phone.png', 'New game over a save on a phone', 'both answers reachable with a thumb');
  await context.close();
}

const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0', 'media.webspeech.synth.enabled': false, 'media.autoplay.default': 5 } });
try {
  await laptop(browser, { width: 1440, height: 900 }, 'laptop');
  await phone(browser);
  await laptop(browser, { width: 2560, height: 1440 }, 'monitor');
} finally {
  fs.writeFileSync(path.join(OUT, 'things.json'), JSON.stringify({ screens }, null, 1));
  await browser.close();
}
console.log(Object.keys(screens).join('\n'));
if (problems.length) { console.log(`\n${problems.length} problem(s):\n${problems.join('\n')}`); process.exitCode = 1; } else console.log('\nall checks passed');
