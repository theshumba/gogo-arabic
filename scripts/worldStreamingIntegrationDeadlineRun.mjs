import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';

const root = path.resolve(new URL('../', import.meta.url).pathname);
const name = process.argv[2];
if (!name || !/^[a-z][a-z0-9-]{0,60}$/.test(name)) throw Error('Give one fresh bounded evidence name');
const directory = path.join(root, '.local/worldStreamingIntegrationDeadline');
await fs.mkdir(directory, { recursive: true });
const logFile = path.join(directory, name + '.log');
const processFile = path.join(directory, name + '-process.json');
const log = await fs.open(logFile, 'wx');
const args = [
  'node_modules/vitest/vitest.mjs', 'run',
  '--config', 'scripts/worldStreamingIntegrationDeadlineTestConfig.mjs',
  '--reporter=verbose',
];
const startedUTC = new Date().toISOString();
const start = performance.now();
let outerDeadlineReached = false;
const child = spawn(process.execPath, args, { cwd: root, stdio: ['ignore', log.fd, log.fd] });
const deadline = setTimeout(() => {
  outerDeadlineReached = true;
  child.kill('SIGKILL');
}, 25000);
const terminal = await new Promise((resolve, reject) => {
  child.once('error', reject);
  child.once('close', (code, signal) => resolve({ code, signal }));
}).finally(async () => { clearTimeout(deadline); await log.close(); });
const raw = await fs.readFile(logFile);
const record = {
  schema: 1, argv: [process.execPath, ...args], cwd: root, pid: child.pid,
  startedUTC, completedUTC: new Date().toISOString(),
  elapsedSeconds: Number(((performance.now() - start) / 1000).toFixed(4)),
  returnCode: terminal.code, signal: terminal.signal, outerDeadlineReached,
  raw: path.relative(root, logFile),
  rawSHA256: createHash('sha256').update(raw).digest('hex'),
  fullSuite: false, actualBrowser: false, actualAudioDecode: false,
};
await fs.writeFile(processFile, JSON.stringify(record, null, 2) + '\n', { flag: 'wx' });
console.log(JSON.stringify(record));
console.log(raw.toString('utf8'));
process.exitCode = terminal.code ?? 1;
