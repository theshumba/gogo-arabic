// Downloads the free files from itch.io asset pages into asset-library/<dest>/<slug>/.
// Usage: node fetch-itch.mjs <dest> <itch page url> [more urls...]
import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../asset-library');
const [dest, ...pages] = process.argv.slice(2);
let cookies = {};
const jar = () => Object.entries(cookies).map(([k, v]) => `${k}=${v}`).join('; ');
async function req(url, opts = {}) {
  const res = await fetch(url, { ...opts, redirect: 'follow', headers: { cookie: jar(), 'user-agent': 'Mozilla/5.0', ...(opts.headers || {}) } });
  for (const c of res.headers.getSetCookie?.() || []) { const [kv] = c.split(';'); const i = kv.indexOf('='); cookies[kv.slice(0, i)] = kv.slice(i + 1); }
  return res;
}
const csrf = html => (html.match(/name="csrf_token" value="([^"]+)"/) || [])[1];
const post = (url, token) => req(url, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', 'x-requested-with': 'XMLHttpRequest' }, body: 'csrf_token=' + encodeURIComponent(token) });

for (let page of pages) {
  page = (await fetch(page, { redirect: 'follow' })).url;
  const slug = page.replace(/^https?:\/\//, '').replace(/\.itch\.io\//, '--').replace(/[^a-z0-9-]+/gi, '-').replace(/-+$/, '');
  const dir = path.join(root, dest, slug);
  try {
    cookies = {};
    let html = await (await req(page)).text();
    let key = '', source = 'view_game';
    let uploads = [...html.matchAll(/data-upload_id="(\d+)"/g)].map(m => m[1]);
    if (!uploads.length) {
      const r = await (await post(page.replace(/\/$/, '') + '/download_url', csrf(html))).json();
      if (!r.url) throw new Error('no download url');
      key = encodeURIComponent(decodeURIComponent(r.url.split('/download/')[1] || ''));
      html = await (await req(r.url)).text();
      uploads = [...html.matchAll(/data-upload_id="(\d+)"/g)].map(m => m[1]);
      source = 'game_download';
    }
    const names = [...html.matchAll(/class="upload_name"><strong title="([^"]+)"/g)].map(m => m[1]);
    if (!uploads.length) throw new Error('no uploads found');
    await fs.mkdir(dir, { recursive: true });
    for (const [i, id] of [...new Set(uploads)].entries()) {
      const r = await (await post(`${page.replace(/\/$/, '')}/file/${id}?source=${source}&key=`, csrf(html))).json();
      if (!r.url) { console.log('SKIP', slug, id, JSON.stringify(r).slice(0, 120)); continue; }
      const buf = Buffer.from(await (await fetch(r.url)).arrayBuffer());
      const name = (names[i] || `upload-${id}`).replace(/[\/]/g, '_');
      await fs.writeFile(path.join(dir, name), buf);
      console.log('OK', slug, name, Math.round(buf.length / 1024) + 'KB');
    }
    await fs.writeFile(path.join(dir, 'SOURCE.txt'), page + '\n');
  } catch (e) { console.log('FAIL', slug, e.message); }
}
