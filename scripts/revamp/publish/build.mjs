import { build } from 'vite';
import { makeOffline } from './pack.mjs';
import { wildlifeAssets } from '../../../src/revamp/nature/assets.js';
import react from '@vitejs/plugin-react';
import { createHash } from 'node:crypto';
import {
  readFileSync,
  writeFileSync,
  readdirSync,
  mkdirSync,
  copyFileSync,
  mkdtempSync,
} from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import assert from 'node:assert/strict';
const root = dirname(fileURLToPath(import.meta.url));
const repo = resolve(root, '../../..');
const pub = join(repo, 'public');
const outDir = mkdtempSync(join(tmpdir(), 'gogo-pages-'));
const base = '/gogo-arabic/';
await build({
  configFile: false,
  root,
  base,
  publicDir: pub,
  plugins: [react()],
  resolve: {
    alias: [{ find: /^(?:\.\.\/)+store\/store\.js$/, replacement: join(root, 'store.js') }],
  },
  build: { outDir, emptyOutDir: false, copyPublicDir: false, reportCompressedSize: false },
});
const copy = (f) => {
  const dest = join(outDir, f);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(join(pub, f), dest);
};
for (const path of wildlifeAssets) {
  assert(/^assets\/(opening|kenmi)\/[A-Za-z0-9_-][A-Za-z0-9_\/-]*\.png$/.test(path));
  copy(path);
}
const visit = (folder, test) => {
  for (const f of readdirSync(join(pub, folder), { recursive: true }))
    if (test.test(f)) copy(join(folder, f));
};
visit('revamp/places', /^[a-z0-9-]+\/(place\.json|ground\.png|objects\.png)$/);
visit('revamp/sfx', /^[a-z0-9-]+\.m4a$/);
copy('revamp/sfx/CREDITS.txt');
for (const item of 'ground-eveningsquare house-blue house-arch house-tall stall-orange palm evening-lantern-post date-basket pot flower pond9 spring-lily spring-cattail spring-fish'.split(
  ' '
))
  copy('assets/opening/' + item + '.png');
visit('assets/revamp', /\.(png|ttf)$/);
visit('assets/opening', /^(word-[a-zA-Z0-9_-]+|people)\.png$/);
for (const asset of [
  'crops/crops',
  'animals/bee/bee-flying-animation',
  'animals/butterfly/butterfly',
  'animals/horse/horse-01',
  'animals/duck/duck-01',
  'animals/sheep/sheep-01',
])
  copy('assets/kenmi/base/' + asset + '.png');
for (const asset of [
  'fonts/PixeloidSans.ttf',
  'backgrounds/pixel-fishes.gif',
  'backgrounds/pixel-fishes-still.png',
])
  copy('assets/' + asset);
const { clips } = JSON.parse(readFileSync(join(repo, 'src/data/opening/elevenV4Audio.json')));
for (const [id, row] of Object.entries(clips)) {
  assert.equal(row.modelId, 'eleven_v4');
  assert.equal(row.file, 'assets/voices/v4/' + id + '.mp3');
  assert.equal(
    createHash('sha256')
      .update(readFileSync(join(pub, row.file)))
      .digest('hex'),
    row.sha256
  );
  copy(row.file);
}
writeFileSync(join(outDir, '.nojekyll'), '');
mkdirSync(join(outDir, 'play'));
copyFileSync(join(outDir, 'index.html'), join(outDir, 'play/index.html'));
for (const name of readdirSync(join(outDir, 'assets')).filter((n) => n.endsWith('.js'))) {
  const body = readFileSync(join(outDir, 'assets', name), 'utf8');
  assert(
    !/sk_[a-f\d]{32,}|\/Users\/|VITE_POSTHOG_KEY|api\.elevenlabs\.io/i.test(body),
    'Unexpected private content in ' + name
  );
}
makeOffline(outDir,base);
console.log('Checked', Object.keys(clips).length, 'V4 recordings. Release directory');
console.log(outDir);
