// Read the existing compiled build only. Never invoke a build or write dist.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { worldContentPacksStableJSON } from '../src/services/worldContentPacksManifest.js';
const hash = (b) => crypto.createHash('sha256').update(b).digest('hex');
const files = [];
async function walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p);
    else {
      const rel = path.relative('dist', p);
      if (rel === 'index.html' || /^assets\/[A-Za-z0-9_./-]+\.(js|css|woff2?|ttf|otf)$/.test(rel)) {
        const b = await fs.readFile(p);
        files.push({ path: rel, bytes: b.length, sha256: hash(b) });
      }
    }
  }
}
await walk('dist');
files.sort((a, b) => a.path.localeCompare(b.path));
if (files.length > 256 || files.reduce((n, f) => n + f.bytes, 0) > 32 * 1024 * 1024)
  throw Error('Compiled shell exceeds bounded policy');
const out = {
  schema: 1,
  version: hash(worldContentPacksStableJSON(files)),
  files,
  bytes: files.reduce((n, f) => n + f.bytes, 0),
  existingBuildReadOnly: true,
  selection:
    'All compiled app JS/CSS and fonts, no bulk district picture/audio library; current app statically imports many content definitions, code splitting is a separate future integration.',
};
await fs.writeFile('.local/worldContentPacks/shell.json', JSON.stringify(out, null, 2) + '\n');
console.log(
  JSON.stringify({ readOnlyShellFiles: files.length, bytes: out.bytes, actualBrowser: false })
);
