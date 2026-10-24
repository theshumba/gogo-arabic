// Capture the rebuilt game's screens for Stillroom, in a throwaway Firefox profile.
// Run with the dev server up:  npx vite --port 3131  then  node scripts/revamp/capture-ui.mjs
// Writes docs/stills-revamp-kit-ui/png/*.png and things.json.
import { firefox } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
const OUT = path.resolve('docs/stills-revamp-kit-ui');
fs.mkdirSync(path.join(OUT, 'png'), { recursive: true });
const screens = {};
const shot = async (page, file, label, note) => {
  await page.screenshot({ path: path.join(OUT, 'png', file) });
  screens[file] = { label, squarePx: 16, zoom: 1, camera: [0, 0], things: [{ name: label, kind: 'screen', x: 0, y: 0, w: 0, h: 0, note }] };
};
const step = async (page, key) => { await page.keyboard.down(key); await page.waitForTimeout(180); await page.keyboard.up(key); await page.waitForTimeout(380); };

const browser = await firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0.0', 'media.webspeech.synth.enabled': false, 'media.autoplay.default': 5 } });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(`${BASE}/play?skip-title`);
await page.waitForTimeout(1200);
await shot(page, 'ui-01-arrival.png', 'Arriving: the place name on a wood plate', 'fades after two seconds; nothing else on screen');
await page.waitForTimeout(1500);
await step(page, 'ArrowUp');
for (let i = 0; i < 3; i += 1) await step(page, 'ArrowLeft');
await step(page, 'ArrowUp');
await page.keyboard.press('Space'); await page.waitForTimeout(1600);
await shot(page, 'ui-02-look.png', 'Looking at something: its line first', 'English appears at the fast Platinum text speed');
await page.keyboard.press('Space'); await page.waitForTimeout(900);
await shot(page, 'ui-03-word.png', 'Then the word: large, first letter lit, sound first', 'the recording plays as the word appears; the note says it went into the word book');
await page.keyboard.press('Space'); await page.waitForTimeout(400);
await page.keyboard.press('Escape'); await page.waitForTimeout(400);
await shot(page, 'ui-04-menu.png', 'The menu, once there is something in it', 'only unlocked things are listed');
await page.getByRole('menuitem', { name: /Word book/ }).click(); await page.waitForTimeout(500);
await shot(page, 'ui-05-word-book.png', 'The word book: heard and learned kept apart', 'Quran verses come later, from verified data only');
const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
await phone.goto(`${BASE}/play?skip-title`); await phone.waitForTimeout(2600);
await shot(phone, 'ui-06-phone.png', 'On a phone held upright', 'twelve squares across like a DS; one round Talk button; tap a square to walk');
fs.writeFileSync(path.join(OUT, 'things.json'), JSON.stringify({ screens }, null, 1));
await browser.close();
console.log(Object.keys(screens).join('\n'));
