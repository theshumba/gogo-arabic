// Native-size Arabic learning overlays shaped with local PixeloidSans & NotoNaskhArabic before whole-image scaling.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(fs.readFileSync(path.join(here, 'manifest.json'), 'utf8'));
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const dest = path.join(here, 'inspection/overlays');
fs.mkdirSync(dest, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 480, height: 304 }, deviceScaleFactor: 1 });

try {
  for (const r of data.filter((r) => r.overlay)) {
    const o = r.overlay;
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Pix;src:url('${pathToFileURL(path.join(here, 'fonts/PixeloidSans.ttf'))}')}
@font-face{font-family:Noto;src:url('${pathToFileURL(path.join(here, 'fonts/NotoNaskhArabic.ttf'))}')}
:root{--paper:#f7ebd2;--ink:#2c1815;--muted:#6e4f3e;--edge:#b5834e;--wood:#5e3622;--accent:#366b52;--gold:#deab4a;--white:#fff8e8}
*{box-sizing:border-box}
html,body{margin:0;width:480px;height:304px;background:transparent;overflow:hidden}
.card{position:absolute;left:10px;right:10px;bottom:8px;height:80px;background:var(--paper);border:2px solid var(--ink);box-shadow:0 3px 0 var(--wood),inset 0 0 0 1px var(--gold);padding:5px 10px;font:8px Pix,monospace;color:var(--ink)}
.tab{position:absolute;left:8px;top:-12px;padding:2px 6px;background:var(--wood);color:var(--white);border:1px solid var(--ink);font:7px Pix}
.static{position:absolute;right:8px;top:-11px;padding:2px 5px;background:var(--paper);border:1px solid var(--edge);font:6px Pix;color:var(--muted)}
.title{font-size:8px;line-height:11px;margin-top:1px}
.middle{display:flex;align-items:center;justify-content:space-between;height:38px;gap:10px}
.arabic{font:600 22px Noto,serif;line-height:1.35;direction:rtl;white-space:nowrap;color:var(--ink)}
.meaning{font:8px Pix;line-height:13px}
.sound{display:flex;align-items:center;gap:7px}
.icon{background:var(--accent);color:var(--white);display:grid;place-items:center;width:21px;height:21px;border:1px solid var(--ink);font:11px system-ui}
.bottom{border-top:1px solid var(--edge);padding-top:4px;display:flex;justify-content:space-between;font-size:7px}
.action{color:var(--accent)}
.small{font:7px Pix;color:var(--muted)}
</style></head><body><div class="card"><span class="tab">LEARNING MOMENT</span><span class="static">STATIC DESIGN · NO AUDIO</span><div class="title">${esc(o.title)}</div><div class="middle"><div class="meaning">${
      o.type === 'beginner'
        ? '<div class="sound"><span class="icon">▶</span><span>Hear the word first<br>maa’ · water</span></div>'
        : esc(o.english) + '<br><span class="small">' + esc(o.pronunciation) + '</span>'
    }</div><div class="arabic" lang="ar" dir="rtl">${esc(o.arabic)}</div></div><div class="bottom"><span>${esc(
      o.status
    )}</span><span class="action">${esc(o.action)}</span></div></div></body></html>`;

    const filename = path.join(dest, r.file + '.html');
    fs.writeFileSync(filename, html);
    await page.goto(pathToFileURL(filename).href);
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.card').waitFor({ state: 'visible' });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    await page.waitForTimeout(80);
    await page.screenshot({ path: path.join(dest, r.file), omitBackground: true });
    const fit = await page.locator('.arabic').evaluate((el) => el.scrollWidth <= el.clientWidth);
    if (!fit) throw new Error('Arabic overflows ' + r.file);
  }
  console.log(
    JSON.stringify({
      overlays: data.filter((r) => r.overlay).length,
      shaping: 'Noto Naskh Arabic + Pixeloid Sans at native 16px scale before whole-image zoom',
    })
  );
} finally {
  await browser.close();
}
