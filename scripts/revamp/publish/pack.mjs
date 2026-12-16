// Pack only the allowlisted static release. Each bundle is independently verified
// in Firefox before it can replace a working installation.
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { readdirSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, extname } from 'node:path';
import { strict as assert } from 'node:assert';

const mime = {
  '.html': 'text/html;charset=utf-8',
  '.js': 'text/javascript;charset=utf-8',
  '.css': 'text/css;charset=utf-8',
  '.json': 'application/json;charset=utf-8',
  '.txt': 'text/plain;charset=utf-8',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.ttf': 'font/ttf',
  '.webmanifest': 'application/manifest+json',
};
const hash = (data) => createHash('sha256').update(data).digest('hex');
export function makeOffline(out, base) {
  const aux = (name) => readFileSync(new URL('./' + name, import.meta.url));
  const worker = aux('journey-worker.js');
  writeFileSync(join(out, 'basket.svg'), aux('basket.svg'));
  const manifest = {
    name: 'GoGo Arabic',
    short_name: 'GoGo Arabic',
    description: 'Take the road home with your Arabic.',
    display: 'standalone',
    start_url: base + 'play/',
    scope: base,
    theme_color: '#4a2920',
    background_color: '#140d1d',
    icons: [{ src: base + 'basket.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
  };
  writeFileSync(join(out, 'journey.webmanifest'), JSON.stringify(manifest));
  const files = readdirSync(out, { recursive: true, withFileTypes: true })
    .filter((d) => d.isFile() && d.name !== '.nojekyll')
    .map((d) => join(d.parentPath, d.name).slice(out.length + 1))
    .sort();
  const appNames = files.filter((n) => /\.(html|css|js|webmanifest|svg)$/.test(n));
  assert(appNames.includes('index.html') && appNames.includes('play/index.html'));
  const app = new Set(appNames);
  const groups = [
    appNames,
    files.filter((n) => !app.has(n) && !n.endsWith('.mp3')),
    files.filter((n) => n.endsWith('.mp3')),
  ];
  const stamp = hash(
    hash(worker) + JSON.stringify(files.map((n) => [n, hash(readFileSync(join(out, n)))]))
  ).slice(0, 24);
  for (const k of ['index.html', 'play/index.html']) {
    const path = join(out, k),
      html = readFileSync(path, 'utf8');
    assert(html.includes('GOGO_OFFLINE_COPY'));
    writeFileSync(path, html.replace('GOGO_OFFLINE_COPY', stamp));
  }
  const packs = [],
    dest = join(out, 'packs');
  mkdirSync(dest, { recursive: true });
  let total = 0;
  for (const group of groups) {
    let parts = [],
      rows = [],
      size = 0;
    function finish() {
      if (!size) return;
      const packed = gzipSync(Buffer.concat(parts), { level: 6 });
      const sha = hash(packed);
      writeFileSync(join(dest, sha + '.pack'), packed);
      packs.push({ sha, size, bytes: packed.byteLength, rows });
      total += packed.byteLength;
      parts = [];
      rows = [];
      size = 0;
    }
    for (const n of group) {
      assert(/^[A-Za-z0-9_./-]+$/.test(n) && !n.includes('..') && mime[extname(n)], n);
      const bytes = readFileSync(join(out, n));
      if (size + bytes.byteLength > 3 * 1024 * 1024) finish();
      rows.push([n, bytes.byteLength, mime[extname(n)]]);
      parts.push(bytes);
      size += bytes.byteLength;
    }
    finish();
  }
  writeFileSync(
    join(dest, stamp + '.json'),
    JSON.stringify({ stamp, packs, total, count: files.length })
  );
  writeFileSync(join(out, 'journey-worker.js'), worker);
  console.log('Offline', stamp, 'assets', files.length, 'packs', packs.length, 'bytes', total);
}
