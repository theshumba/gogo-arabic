import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
const jobs = [
    ['candidates', ['scripts/courtyardCampaignCandidates.mjs']],
    ['source', ['scripts/courtyardCampaignSourceProof.mjs']],
    [
      'tests',
      [
        'node_modules/vitest/vitest.mjs',
        'run',
        'src/services/courtyardCampaign.test.js',
        'src/components/Opening/CourtyardCampaignImport.test.jsx',
        '--maxWorkers=1',
      ],
    ],
  ],
  receipts = [];
for (const [name, args] of jobs) {
  const output = '.local/courtyardCampaign/check-' + name + '.log';
  const result = await new Promise((resolve) => {
    let bytes = [];
    const p = spawn(process.execPath, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    p.stdout.on('data', (b) => bytes.push(b));
    p.stderr.on('data', (b) => bytes.push(b));
    p.on('close', (actualExit, signal) =>
      resolve({ actualExit, signal, bytes: Buffer.concat(bytes) })
    );
  });
  await fs.writeFile(output, result.bytes);
  receipts.push({
    name,
    command: [process.execPath, ...args],
    actualExit: result.actualExit,
    signal: result.signal,
    output,
    sha256: crypto.createHash('sha256').update(result.bytes).digest('hex'),
    sourceFixturesOnly: true,
    actualBrowser: false,
    actualGameBuild: false,
  });
  console.log(JSON.stringify({ name, actualExit: result.actualExit }));
  await fs.writeFile(
    '.local/courtyardCampaign/check-tools.json',
    JSON.stringify(receipts, null, 2) + '\n'
  );
  if (result.actualExit !== 0) {
    process.exitCode = result.actualExit || 1;
    break;
  }
}
