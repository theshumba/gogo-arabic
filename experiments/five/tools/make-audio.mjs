// Speaks every Arabic word and line with the macOS Arabic voice (Majed) into shared/audio/.
// Placeholder voice for testing only; real recordings replace these before release.
import { execFileSync } from 'node:child_process';
import { writeFileSync, existsSync } from 'node:fs';
import { WORDS, PHRASES, LETTER_SOUNDS } from '../shared/data.js';

const out = new URL('../shared/audio/', import.meta.url).pathname;
const manifest = {};
for (const [id, w] of Object.entries({ ...WORDS, ...PHRASES, ...LETTER_SOUNDS })) {
  const file = `${id}.m4a`;
  if (!existsSync(out + file) || process.argv.includes('--force')) {
    execFileSync('say', ['-v', 'Majed', '-r', '150', '-o', out + file, '--file-format=m4af', '--data-format=aac', w.ar]);
  }
  manifest[id] = { file, ar: w.ar };
}
writeFileSync(out + 'manifest.json', JSON.stringify(manifest, null, 1));
console.log(`${Object.keys(manifest).length} audio lines in ${out}`);
