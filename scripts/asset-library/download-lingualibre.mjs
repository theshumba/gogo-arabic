// Downloads the small MP3 version of every Lingua Libre Arabic recording in list.tsv, one at a time with pauses (Wikimedia rate limits).
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
const dir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../asset-library/audio/words/lingualibre');
await fs.mkdir(path.join(dir, 'mp3'), { recursive: true });
const urls = (await fs.readFile(path.join(dir, 'list.tsv'), 'utf8')).trim().split('\n').map(l => l.split('\t')[0].split('?')[0]);
let i = 0, ok = 0;
async function worker() {
  while (i < urls.length) {
    const u = urls[i++];
    const rest = u.replace('https://upload.wikimedia.org/wikipedia/commons/', '');
    const f = rest.split('/').pop();
    const out = path.join(dir, 'mp3', decodeURIComponent(f) + '.mp3');
    if (existsSync(out)) { ok++; continue; }
    for (let tries = 0; tries < 5; tries++) {
      try {
        const r = await fetch(`https://upload.wikimedia.org/wikipedia/commons/transcoded/${rest}/${f}.mp3`, { headers: { 'user-agent': 'GogoArabicAssetFetch/1.0 (ndoromelusi@gmail.com)' } });
        if (r.status === 429) { await sleep(60000); continue; }
        if (r.ok) { await fs.writeFile(out, Buffer.from(await r.arrayBuffer())); ok++; }
        break;
      } catch { await sleep(5000); }
    }
    await sleep(700);
  }
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
await worker();
console.log('done', ok, 'of', urls.length);
