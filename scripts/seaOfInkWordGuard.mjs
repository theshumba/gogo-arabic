// Read-only canonical dedup against registered and retained optional/campaign banks.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { WORDS } from '../src/data/opening/learning.js';
export const seaOfInkSHA = (b) => createHash('sha256').update(b).digest('hex');
export async function seaOfInkEarlierWords() {
  const bank = { ...WORDS },
    inputs = {};
  for (const file of fs
    .readdirSync('src/data/oasis')
    .filter((f) => /(Words|Curriculum)\.js$/.test(f) && !f.startsWith('seaOfInk'))
    .sort()) {
    const p = 'src/data/oasis/' + file;
    inputs[p] = seaOfInkSHA(fs.readFileSync(p));
    for (const value of Object.values(await import(pathToFileURL(path.resolve(p)))))
      if (value && typeof value === 'object' && !Array.isArray(value))
        for (const [id, w] of Object.entries(value))
          if (w?.ar && w.en) {
            if (bank[id] && bank[id].ar !== w.ar)
              throw Error('Earlier canonical ID conflicts: ' + id);
            bank[id] ??= w;
          }
  }
  return { bank, inputs };
}
if (process.argv[1] === new URL(import.meta.url).pathname)
  console.log(JSON.stringify(await seaOfInkEarlierWords()));
