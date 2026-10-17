import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { firefox } from 'playwright';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3149';
const registry = JSON.parse(await fs.readFile('src/data/opening/elevenV4Audio.json'));
const samples = [
  Object.values(registry.clips).find(c => c.speaker === 'Mum' && c.language === 'ar'),
  Object.values(registry.clips).find(c => c.speaker === 'Fatima' && c.language === 'ar'),
  Object.values(registry.clips).find(c => c.speaker === 'Narrator' && c.language === 'en'),
];
const newWord = registry.clips[registry.replacements['public/assets/opening/audio/sunduq.wav']];
if (newWord) samples.push({ ...newWord, wordId: 'sunduq' });
const browser = await firefox.launch({ headless: true, firefoxUserPrefs: {
  'media.volume_scale': '0.0', 'media.autoplay.default': 0, 'media.autoplay.blocking_policy': 0,
} });
const context = await browser.newContext();
const page = await context.newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message));
const proof = { browser: 'Firefox', muted: true, realDecodedPlayback: [], pageErrors: errors };
try {
  await page.goto(base + '/play', { waitUntil: 'networkidle' });
  await page.locator('.revamp canvas').waitFor();
  await page.evaluate(() => {
    const RealAudio = window.Audio;
    window.Audio = function (...args) { const audio = new RealAudio(...args); window.__voiceProofAudio = audio; return audio; };
  });
  for (const clip of samples) {
    assert.ok(clip);
    const response = page.waitForResponse(r => r.url().endsWith('/' + clip.file));
    await page.evaluate(async c => {
      const sound = await import('/src/revamp/shell/sound.js');
      if (c.wordId) await sound.playWord(c.wordId, c.text);
      else await sound.playPage({ who: c.speaker, [c.language === 'ar' ? 'ar' : 'en']: c.text });
    }, clip);
    assert.ok([200, 206].includes((await response).status()));
    await page.waitForFunction(() => window.__voiceProofAudio?.ended && window.__voiceProofAudio.duration > 0, null, { timeout: 20000 });
    proof.realDecodedPlayback.push(await page.evaluate(() => ({ src: new URL(window.__voiceProofAudio.src).pathname, seconds: window.__voiceProofAudio.duration, ended: window.__voiceProofAudio.ended })));
  }
  assert.deepEqual(errors, []);
  await fs.writeFile('.local/elevenlabs-v4/firefox-proof.json', JSON.stringify(proof, null, 2) + '\n');
  console.log(JSON.stringify(proof));
} finally { await browser.close(); }
