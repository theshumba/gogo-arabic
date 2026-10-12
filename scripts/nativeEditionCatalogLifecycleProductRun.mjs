// Close one bounded source child and retain failures under their own names.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { ROOT, OUT, sha, read, pin, writeNew, capacity } from './nativeEditionCatalogLifecycleProductCore.mjs';

assert.equal(process.argv.length, 5); const phase = process.argv[2]; assert(/^[a-z][a-z0-9-]{1,40}$/.test(phase));
const request = { path: process.argv[3], sha256: process.argv[4] }; await pin(request); await capacity();
const directory = OUT + '/' + phase; await fs.mkdir(path.join(ROOT, directory), { recursive: false });
const script = 'scripts/nativeEditionCatalogLifecycleProduct.test.mjs', before = sha(await read(script)), proof = directory + '/source-proof.json';
const command = [process.execPath, '--max-old-space-size=256', '--test', script], startedAtUTC = new Date().toISOString();
const child = spawn(command[0], command.slice(1), { cwd: ROOT, env: { ...process.env, NODE_OPTIONS: '--max-old-space-size=256', NATIVE_CATALOG_PRODUCT_REQUEST: JSON.stringify(request), NATIVE_CATALOG_PRODUCT_PROOF: proof }, stdio: ['ignore', 'pipe', 'pipe'] });
let output = ''; for (const stream of [child.stdout, child.stderr]) stream.on('data', bytes => { output += bytes; process.stdout.write(bytes); });
const result = await new Promise(resolve => { child.once('error', error => resolve({ code: null, signal: null, error: String(error) })); child.once('close', (code, signal) => resolve({ code, signal })); });
const raw = await writeNew(directory + '/raw.log', output);
const proofBytes = await read(proof).catch(error => { if (error.code === 'ENOENT') return null; throw error; });
const receipt = await writeNew(directory + '/child.json', { schema: 1, sourceOnly: true, command, script, scriptSHA256: before, scriptSHA256After: sha(await read(script)), startedAtUTC, finishedAtUTC: new Date().toISOString(), actualChildPID: child.pid, actualExitCode: result.code, actualSignal: result.signal, error: result.error ?? null, rawLog: raw, sourceProof: proofBytes ? { path: proof, sha256: sha(proofBytes) } : null, request, actualPrivateCompiled: false, actualInstalled: false, actualPlayerAcceptance: false, published: false });
console.log(JSON.stringify({ child: receipt, actualChildPID: child.pid, actualExitCode: result.code, sourceOnly: true, actualPrivateCompiled: false })); process.exitCode = result.code ?? 1;
