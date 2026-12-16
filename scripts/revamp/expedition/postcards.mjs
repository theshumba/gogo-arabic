import { firefox } from '../silent-firefox.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const host = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131';
assert(['localhost', '127.0.0.1', '[::1]'].includes(new URL(host).hostname));
const out = '/tmp/gogo-depth';
fs.mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const page = await browser.newPage();
  await page.goto(new URL('/revamp/places/bedroom/ground.png', host).href);
  const image = await page.evaluate(async () => {
    const base = '/src/revamp/expedition/';
    const { worlds } = await import(base + 'routes.js');
    const { stamp } = await import(base + 'editions/stamps.js');
    const result = document.createElement('canvas');
    result.width = 4 * 92 * 3;
    result.height = 3 * 64 * 3;
    const ctx = result.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    for (let c = 0; c < 12; c++) {
      const site = worlds[c * 25].sites[0];
      ctx.drawImage(
        stamp(site, (c + Math.floor(c / 4)) % 2),
        6 + (c % 4) * 276,
        6 + Math.floor(c / 4) * 192,
        264,
        180
      );
    }
    return result.toDataURL().split(',')[1];
  });
  fs.writeFileSync(out + '/postcards.png', Buffer.from(image, 'base64'));
} finally {
  await browser.close();
}
