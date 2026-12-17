// Full published release in a throwaway Firefox. The local origin is shut down
// before a new page navigates, so a racing network cannot mask a missing file.
import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { resolve, extname, join } from 'node:path';
import { strict as assert } from 'node:assert';
import { firefox } from '../silent-firefox.mjs';
import { once } from 'node:events';

const folder = resolve(process.argv[2]);
const live = process.argv.includes('--live');
const packs = await readdir(join(folder, 'packs'));
const catalogue = JSON.parse(
  await readFile(
    join(
      folder,
      'packs',
      packs.find((s) => s.endsWith('.json'))
    )
  )
);
const root = '/gogo-arabic/';
const types = {
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.html': 'text/html',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.ttf': 'font/ttf',
  '.m4a': 'audio/mp4',
  '.webmanifest': 'application/manifest+json',
};
const served = [];
let interrupt = false;
let corrupt = true,
  calls = 0;
const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1');
  if (!url.pathname.startsWith(root)) {
    res.writeHead(404);
    res.end();
    return;
  }
  const path = resolve(folder, url.pathname.slice(root.length).replace(/(\/|^)$/, '$1index.html'));
  try {
    assert(path.startsWith(folder + '/'));
    if (interrupt && path.endsWith('.pack')) {
      served.push(path);
      if (served.length === 2) {
        res.writeHead(503, { 'Cache-Control': 'no-store' });
        res.end();
        return;
      }
    }
    const bytes = await readFile(path);
    if (corrupt && path.endsWith('.pack')) {
      bytes[0] ^= 1;
      calls++;
    }
    res.setHeader('content-type', types[extname(path)] || 'application/octet-stream');
    res.setHeader('cache-control', 'no-store');
    res.end(bytes);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
if (!live) {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
}
const base = live
  ? 'https://theshumba.github.io' + root
  : 'http://127.0.0.1:' + server.address().port + root;
const browser = await firefox.launch();
const errors = [];
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
let page;
function watch(p) {
  page = p;
  p.setDefaultTimeout(22000);
  p.on('pageerror', (e) => errors.push(e.message));
  if (live) {
    p.on('requestfailed', (r) => {
      const name = new URL(r.url()).pathname;
      if (name.includes('/packs/')) console.error(name, r.failure()?.errorText);
    });
    p.on('response', (r) => {
      const name = new URL(r.url()).pathname;
      if (name.includes('/packs/') && !r.ok()) console.error(name, r.status());
    });
  }
  p.on('console', (e) => {
    if (e.type() === 'error') console.error(e.text().slice(0, 170));
  });
}
const btn = (name) =>
  page
    .getByRole('button', { name, exact: typeof name === 'string' })
    .first()
    .tap();
const ready = async () => {
  const status = page
    .getByText(
      /Ready\. You can open|Download interrupted|Reload the game|A game file is incomplete/
    )
    .first();
  await status.waitFor({ timeout: 150000 });
  assert.match(await status.innerText(), /Ready\. You can open/);
};
try {
  watch(await context.newPage());
  await page.goto(base + 'play/?v=' + catalogue.stamp);
  await btn('Skip');
  await btn('Settings');
  await btn(/^Offline play/);
  await btn('Keep offline');
  if (!live) {
    await page.getByText(/Download interrupted/).waitFor();
    assert.equal(calls, 1);
    assert.equal(
      await page.evaluate(
        async () => (await caches.keys()).filter((k) => k.includes('journey-pack-')).length
      ),
      0
    );
    console.log('Rejected a damaged pack without making it active.');
    corrupt = false;
    await btn('Keep offline');
    await page.locator('progress').waitFor();
    await btn('Cancel');
    await page.getByText(/^Stopped/).waitFor();
    interrupt = true;
    await btn('Keep offline');
  }
  await ready();
  if (!live) {
    assert.equal(served.length, catalogue.packs.length + 1);
    assert.equal(served[1], served[2]);
    assert.equal(served.filter((p) => p === served[0]).length, 1);
    console.log('The second pack retried after a temporary outage. The first downloaded once.');
  }
  await page.screenshot({ path: '/tmp/gogo-release-offline.png' });
  await btn('Back');
  await btn('Back');
  await btn(/New game/i);
  await btn(/Begin/i);
  await page.waitForFunction(() => localStorage.getItem('gogo-revamp:place'));
  const save = await page.evaluate(() => localStorage.getItem('gogo-revamp:place'));
  await page.close();
  if (server.listening) {
    server.close();
    server.closeAllConnections();
  }
  await context.setOffline(true);
  watch(await context.newPage());
  await page.goto(base + 'play/?v=airplane');
  await btn('Skip');
  await btn(/continue/i);
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  await page.waitForTimeout(1300);
  assert.equal(await page.evaluate(() => localStorage.getItem('gogo-revamp:place')), save);
  await page.keyboard.press('Escape');
  await page.getByRole('menuitem', { name: 'The long table' }).tap();
  await btn(/^Listening/);
  await page
    .getByRole('button', { name: /Hear|Listen|Play/ })
    .first()
    .waitFor();
  const result = await page.evaluate(async (base) => {
    const address = base + 'assets/voices/v4/1af73fd6ecdfe688fbe6c61d.mp3';
    const play = new Audio(address);
    await play.play();
    const mute = play.muted;
    play.pause();
    const partial = await fetch(address, { headers: { Range: 'bytes=55-144' } });
    const invalid = await fetch(address, { headers: { Range: 'bytes=1234567890-' } });
    const tail = await fetch(address, { headers: { Range: 'bytes=-57' } });
    const place = await (await fetch(base + 'revamp/places/palace-gate/place.json?v=cold')).json();
    const [n] = (await caches.keys()).filter((s) => s.startsWith('gogo-journey-pack-'));
    const files = await (await caches.open(n)).keys();
    return [
      partial.status,
      (await partial.arrayBuffer()).byteLength,
      invalid.status,
      tail.status,
      (await tail.arrayBuffer()).byteLength,
      place.id,
      mute,
      files.length,
    ];
  }, base);
  assert.deepEqual(result, [206, 90, 416, 206, 57, 'palace-gate', true, catalogue.count]);
  console.log(
    'Network disabled, cold offline navigation plus Continue, desk, last world and partial audio all passed.',
    result
  );
  await page.goto(base);
  await btn('Skip');
  await btn('Settings');
  await btn(/^Offline play/);
  await ready();
  await btn('Remove download');
  await btn('Keep it');
  await btn('Remove download');
  await btn('Remove copy');
  await page.getByText(/Offline copy removed/).waitFor();
  assert.equal(await page.evaluate(() => localStorage.getItem('gogo-revamp:place')), save);
  assert.equal(
    await page.evaluate(async () =>
      (await caches.keys()).some((s) => s.startsWith('gogo-journey-pack-'))
    ),
    false
  );
  assert.deepEqual(errors, []);
  console.log('Removing the game leaves the save untouched.');
} catch (e) {
  console.error(
    errors,
    (
      await page
        ?.locator('body')
        .innerText({ timeout: 1500 })
        .catch(() => '')
    )?.slice(0, 420)
  );
  await page?.screenshot({ path: '/tmp/gogo-world/offline-failure.png' }).catch(() => {});
  throw e;
} finally {
  if (server.listening) {
    server.close();
    server.closeAllConnections();
  }
  await browser.close();
}
