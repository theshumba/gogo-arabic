// No browser, server, network, account or saved progress needed.
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve, join, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tables, masterTable } from '../../../src/revamp/expedition/quarters/catalogue.js';
const args = process.argv.slice(2),
  out = resolve(args[1] || '/tmp/gogo-atlas');
if (args.length && (args.length !== 2 || args[0] !== '--out' || !args[1]))
  throw Error('Usage: node scripts/revamp/expedition/export.mjs [--out /tmp/gogo-atlas]');
const root = fileURLToPath(new URL('../../../', import.meta.url));
const rel = relative(root, out);
if (!isAbsolute(rel) && !rel.startsWith('..'))
  throw Error('Choose an output folder outside the game checkout.');
await mkdir(out, { recursive: true });
for (const table of tables) {
  const file = join(out, 'GoGo-' + table + '.csv'),
    csv = masterTable(table);
  await writeFile(file, csv, 'utf8');
  console.log(file + ' · ' + (csv.split('\r\n').length - 1) + ' rows');
}
