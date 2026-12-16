// Compare the actual place badge at the door. Each visit uses a fresh,
// inaudible profile. The default run checks the shipped maps as written.
import { firefox } from './silent-firefox.mjs';
import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const base = process.env.GOGO_BASE_URL || 'http://127.0.0.1:3131/play';
const dir = process.env.GOGO_SHOTS || '/tmp/gogo-world/arrivals';
const wanted = {
  downstairs: 'الطَّابِقُ السُّفْلِيُّ',
  'village-corner': 'قَرْيَتِي',
  bakery: 'مَخْبَزُ فَاطِمَةَ',
};
const compare = process.argv.includes('--compare');
const screens = {};
const errors = [];
await mkdir(dir, { recursive: true });
const browser = await firefox.launch();
try {
  for (const width of [320, 390, 1230]) {
    const p = await browser.newPage({
      viewport: { width, height: width === 320 ? 617 : 809 },
      hasTouch: width < 600,
      reducedMotion: 'reduce',
    });
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('request', (r) => {
      if (r.url().includes('/voices/')) errors.push('Quiet request ' + r.url());
    });
    await p.addInitScript(
      (n) =>
        localStorage.setItem(
          'gogo-revamp:settings',
          JSON.stringify({ largeText: n === 320, reducedMotion: true })
        ),
      width
    );
    await p.goto(base + '?skip-title&quiet', { waitUntil: 'domcontentloaded', timeout: 90000 });
    const ready = async (id) =>
      p.waitForFunction(
        (id) => {
          const s = window.__gogoRevamp?.scene();
          return s?.place?.id === id && s.walker && !s.frozen && !s.leaving;
        },
        id,
        { timeout: 60000 }
      );
    await ready('bedroom');
    await p.evaluate(() => document.fonts.ready);
    for (const [id, caption] of Object.entries(wanted)) {
      const enter = async () => {
        await p.evaluate(
          (id) => window.__gogoRevamp.scene().scene.restart({ placeId: id }) && null,
          id
        );
        await ready(id);
      };
      if (compare) await enter();
      for (const view of compare ? ['earlier', 'new'] : ['actual']) {
        if (compare) {
          await p.evaluate(
            ({ id, caption, view }) => {
              const s = window.__gogoRevamp.scene();
              s.cache.json.get('place:' + id).labelAr = view === 'earlier' ? null : caption;
              if (id === 'village-corner')
                s.cache.json.get('place:' + id).label =
                  view === 'earlier' ? 'The village outside your house' : 'Your village';
              s.scene.restart({ placeId: 'bedroom' });
            },
            { id, caption, view }
          );
          await ready('bedroom');
        }
        // Compare a line of its own on narrow screens, keeping the two
        // words of the Arabic name together at the large text setting.
        const style = compare
          ? await p.addStyleTag({
              content:
                view === 'new'
                  ? '@media(max-width:480px){.revamp .plate .ar{display:block;direction:rtl;text-align:right;margin:0}}'
                  : '@media(max-width:480px){.revamp .plate .ar{display:inline;margin-left:10px}}',
            })
          : null;
        await enter();
        const plate = p.locator('.plate');
        await plate.waitFor();
        if (view !== 'earlier') {
          await plate.locator('.ar').waitFor();
          assert.equal(await plate.locator('.ar').textContent(), caption);
        }
        await p.waitForTimeout(280);
        const name = id + '-' + view + '-' + width + '.png';
        const meta = await p.evaluate(() => {
          const s = window.__gogoRevamp.scene(),
            cam = s.cameras.main,
            a = s.place;
          const { x, y, width, height } = document.querySelector('.plate').getBoundingClientRect();
          const things = a.objects.map((o) => ({
            name: o.name,
            kind: o.kind,
            x: o.x / 16,
            y: o.y / 16,
            w: (o.frame || o.frames[0])[2] / 16,
            h: (o.frame || o.frames[0])[3] / 16,
          }));
          for (const o of a.people)
            things.push({ name: o.name, kind: 'person', x: o.x, y: o.y - 0.5, w: 1, h: 1.5 });
          for (const o of a.doors)
            things.push({ name: o.to, kind: o.kind, x: o.x, y: o.y, w: 1, h: 1, note: 'Exit' });
          const l = cam.worldView.left,
            t = cam.worldView.top;
          things.push({
            name: 'Arrival sign',
            kind: 'panel',
            x: (l + x / s.zoom) / 16,
            y: (t + y / s.zoom) / 16,
            w: width / s.zoom / 16,
            h: height / s.zoom / 16,
          });
          return {
            label: a.label,
            squarePx: 16,
            camera: [l, t],
            zoom: s.zoom,
            things,
            right: x + width,
            bottom: y + height,
          };
        });
        await p.screenshot({ path: dir + '/' + name });
        screens[name] = meta;
        console.log(name, meta.right, meta.bottom);
        assert(meta.right <= width);
        if (style) await style.evaluate((n) => n.remove());
      }
    }
    await p.close();
  }
  await writeFile(dir + '/things.json', JSON.stringify({ screens }, null, 2) + '\n');
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
