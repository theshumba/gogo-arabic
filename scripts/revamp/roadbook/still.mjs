import { firefox } from '../silent-firefox.mjs';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const out = '/tmp/gogo-roadbook';
mkdirSync(out, { recursive: true });
const browser = await firefox.launch();
try {
  const p = await browser.newPage({ viewport: { width: 1536, height: 448 } });
  await p.setContent(
    '<body style="margin:0"><canvas style="width:100%;image-rendering:pixelated"></canvas><img hidden src="data:image/png;base64,' +
      readFileSync('public/assets/opening/people.png').toString('base64') +
      '">'
  );
  await p.addScriptTag({ path: 'scripts/revamp/roadbook/road.js' });
  const things = await p.evaluate(async () => {
    const canvas = document.querySelector('canvas'),
      img = document.querySelector('img');
    await img.decode();
    const things = [];
    const capture = (name, x, y, w, h) =>
      things.push({ name, x: x / 16, y: y / 16, w: w / 16, h: h / 16, kind: 'room' });
    window.seafront(canvas, img, true, capture)(0.4375, 2, 0);
    return things;
  });
  await p.screenshot({ path: out + '/pier.png' });
  writeFileSync(
    out + '/things.json',
    JSON.stringify({
      screens: {
        'pier.png': {
          label: 'The seafront at dusk',
          zoom: 4,
          squarePx: 16,
          camera: [0, 0],
          things,
        },
      },
    })
  );
} finally {
  await browser.close();
}
