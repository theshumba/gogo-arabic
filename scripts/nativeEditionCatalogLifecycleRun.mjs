// Record one bounded local test child. This does not run a game or a browser.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const phase = process.argv[2];
assert(/^[a-z][a-z0-9-]{1,40}$/.test(phase));
const directory = path.join(root, '.local/nativeEditionCatalogLifecycle', phase);
await fs.mkdir(directory, { recursive: false });
const script = 'scripts/nativeEditionCatalogLifecycle.test.mjs';
const command = [process.execPath, '--max-old-space-size=256', '--test', script];
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const before = sha(await fs.readFile(path.join(root, script)));
const startedAtUTC = new Date().toISOString();
const proof = path.relative(root, path.join(directory, 'source-proof.json'));
const child = spawn(command[0], command.slice(1), { cwd: root, env: { ...process.env, NODE_OPTIONS: '--max-old-space-size=256', NATIVE_EDITION_CATALOG_LIFECYCLE_PROOF: proof }, stdio: ['ignore', 'pipe', 'pipe'] });
let output = '';
for (const stream of [child.stdout, child.stderr]) stream.on('data', bytes => { output += bytes; process.stdout.write(bytes); });
const result = await new Promise((resolve, reject) => { child.once('error', reject); child.once('close', (code, signal) => resolve({ code, signal })); });
const rawLog = path.relative(root, path.join(directory, 'raw.log'));
await fs.writeFile(path.join(root, rawLog), output, { flag: 'wx' });
const receipt = { schema: 1, sourceOnly: true, command, cwd: root, script, scriptSHA256: before, scriptSHA256After: sha(await fs.readFile(path.join(root, script))), startedAtUTC, finishedAtUTC: new Date().toISOString(), actualChildPID: child.pid, actualExitCode: result.code, actualSignal: result.signal, rawLog, rawLogSHA256: sha(output), proof, proofSHA256: sha(await fs.readFile(path.join(root, proof))), browserLaunches: 0, actualGameBuilds: 0, actualInstalled: false, published: false };
await fs.writeFile(path.join(directory, 'child.json'), JSON.stringify(receipt, null, 2) + '\n', { flag: 'wx' });
process.stdout.write(JSON.stringify({ child: path.relative(root, path.join(directory, 'child.json')), actualChildPID: child.pid, actualExitCode: result.code }) + '\n');
process.exitCode = result.code ?? 1;
