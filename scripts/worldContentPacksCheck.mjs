// Sequential scoped jobs, each actual exit and original output retained. No browser or game build.
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
const jobs = [
    ['manifest', [process.execPath, 'scripts/worldContentPacksManifest.mjs']],
    ['shell', [process.execPath, 'scripts/worldContentPacksShell.mjs']],
    ['candidates', [process.execPath, 'scripts/worldContentPacksCandidates.mjs']],
    ['registered-source', [process.execPath, 'scripts/worldContentPacksSourceProof.mjs']],
    [
      'owned-tests',
      [
        process.execPath,
        'node_modules/vitest/vitest.mjs',
        'run',
        'src/services/worldContentPacks.test.js',
        'src/components/Opening/WorldContentPacksDownload.test.jsx',
        '--maxWorkers=1',
      ],
    ],
  ],
  receipts = [];
for (const [name, args] of jobs) {
  const r = spawnSync(args[0], args.slice(1), { encoding: 'utf8' }),
    text = (r.stdout || '') + (r.stderr || ''),
    file = '.local/worldContentPacks/check-' + name + '.log';
  fs.writeFileSync(file, text);
  receipts.push({
    name,
    command: args,
    actualExit: r.status,
    signal: r.signal || null,
    output: file,
    sha256: crypto.createHash('sha256').update(text).digest('hex'),
    sourceFixturesOnly: true,
    actualBrowser: false,
    actualGameBuild: false,
  });
  fs.writeFileSync(
    '.local/worldContentPacks/check-tools.json',
    JSON.stringify(receipts, null, 2) + '\n'
  );
  console.log(JSON.stringify({ name, actualExit: r.status }));
  if (r.status !== 0) process.exit(r.status || 1);
}
