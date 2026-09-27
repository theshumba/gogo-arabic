// After `vite build`: lists every file the game needs and stamps it into dist/sw.js, so the service
// worker can download the whole game on first visit and it keeps working offline. The build version
// changes whenever any file changes, which makes old caches get cleared on the next visit.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const dist = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../dist');
const SKIP = [/\.map$/, /\.tmx$/, /\.pre-rebuild$/, /^assets\/sandbox\//, /^sw\.js$/, /\.DS_Store$/, /\.zip$/, /\/_probe_/];

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(full));
    else out.push(full);
  }
  return out;
}

const hash = crypto.createHash('sha256');
const files = [];
for (const full of (await walk(dist)).sort()) {
  const rel = path.relative(dist, full).split(path.sep).join('/');
  if (SKIP.some((re) => re.test(rel))) continue;
  const stat = await fs.stat(full);
  hash.update(rel).update(String(stat.size)).update(await fs.readFile(full));
  files.push('./' + rel.split('/').map(encodeURIComponent).join('/'));
}
const swPath = path.join(dist, 'sw.js');
const sw = await fs.readFile(swPath, 'utf8');
const version = hash.update(sw).digest('hex').slice(0, 12);
await fs.writeFile(swPath, `self.__GOGO_BUILD__ = ${JSON.stringify({ version, files })};\n${sw}`);
console.log(`precache: ${files.length} files, build ${version}`);
