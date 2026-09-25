// Lists every file in Commons "Category:Lingua Libre pronunciation-ara" (CC BY-SA, speakers credited
// in the file name) and writes url + word to asset-library/audio/words/lingualibre/list.tsv.
// Download afterwards with: cut -f1 list.tsv | xargs -P 8 -n 1 curl -sfLO
import fs from 'node:fs/promises';
import path from 'node:path';
const out = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../asset-library/audio/words/lingualibre');
await fs.mkdir(out, { recursive: true });
const rows = [];
let cont = {};
do {
  const q = new URLSearchParams({ action: 'query', format: 'json', generator: 'categorymembers', gcmtitle: 'Category:Lingua Libre pronunciation-ara', gcmtype: 'file', gcmlimit: '500', prop: 'imageinfo', iiprop: 'url', ...cont });
  const r = await (await fetch('https://commons.wikimedia.org/w/api.php?' + q, { headers: { 'user-agent': 'GogoArabicAssetFetch/1.0 (ndoromelusi@gmail.com)' } })).json();
  for (const p of Object.values(r.query?.pages || {})) {
    const url = p.imageinfo?.[0]?.url; if (!url) continue;
    const word = decodeURIComponent(p.title.replace(/^File:/, '').replace(/\.(ogg|wav)$/i, '').split('-').slice(3).join('-'));
    rows.push(`${url}\t${word}\t${p.title}`);
  }
  cont = r.continue ? { gcmcontinue: r.continue.gcmcontinue, continue: r.continue.continue } : null;
} while (cont);
await fs.writeFile(path.join(out, 'list.tsv'), rows.join('\n') + '\n');
console.log(rows.length, 'files listed');
