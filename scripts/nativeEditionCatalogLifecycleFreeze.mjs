// Seal actual bounded-source receipts and preserve every earlier failure. No game/browser work.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..'), OUT = '.local/nativeEditionCatalogLifecycle';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const read = file => fs.readFile(path.join(ROOT, file));
const ref = async file => ({ path: file, sha256: sha(await read(file)) });
const json = async file => JSON.parse(await read(file));
const phase = process.argv[2];
assert(/^[a-z][a-z0-9-]{1,40}$/.test(phase));
const readyFile = OUT + '/ready-source-hashes.json';
await assert.rejects(fs.access(path.join(ROOT, readyFile)), { code: 'ENOENT' });
const manifest = await json('docs/complete-game/nativeEditionCatalogLifecycleOwnedFiles.json');
assert.equal(manifest.files.length, 10);
const childFile = OUT + '/' + phase + '/child.json', proofFile = OUT + '/' + phase + '/source-proof.json';
const child = await json(childFile), proof = await json(proofFile);
assert.equal(child.actualExitCode, 0); assert.equal(child.actualSignal, null);
assert.equal(child.scriptSHA256, child.scriptSHA256After);
assert.equal(child.scriptSHA256, sha(await read(child.script)));
assert.equal(child.rawLogSHA256, sha(await read(child.rawLog)));
assert.equal(child.proof, proofFile); assert.equal(child.proofSHA256, sha(await read(proofFile)));
const toolFile = OUT + '/' + phase + '/tool-terminal.json', tool = await json(toolFile);
assert.equal(tool.exit_code, 0); assert.equal(tool.session_id, undefined);
const last = JSON.parse(tool.output.trim().split('\n').at(-1));
assert.equal(last.actualChildPID, child.actualChildPID); assert.equal(last.actualExitCode, 0);
const raw = (await read(child.rawLog)).toString();
assert(/ℹ tests 20\s/.test(raw) && /ℹ pass 20\s/.test(raw) && /ℹ fail 0\s/.test(raw) && /ℹ skipped 0\s/.test(raw));
const protectedBefore = await json(OUT + '/protected-before.json'), protectedPins = { ...protectedBefore.pins };
for (const graph of [...proof.exactLifeCallbackGraphs, ...proof.newSourceGraphs]) for (const [file, hash] of Object.entries(graph.inputs)) {
  assert.equal(sha(await read(file)), hash, file);
  protectedPins[file] = hash;
}
for (const [file, hash] of Object.entries(protectedBefore.pins)) assert.equal(sha(await read(file)), hash, file);
const resources = await json('docs/complete-game/nativeEditionCatalogLifecycleResources.json');
for (const row of resources.predecessorPins) { assert.equal(sha(await read(row.path)), row.sha256, row.path); protectedPins[row.path] = row.sha256; }
for (const row of Object.values(resources.laterSourceInputs)) { assert.equal(sha(await read(row.path)), row.sha256, row.path); protectedPins[row.path] = row.sha256; }
for (const row of resources.exactRuntimeInputs) assert.equal(sha(await read(row.path)), row.sha256, row.path);
const ownedPins = {}, parsers = [];
for (const file of manifest.files) {
  ownedPins[file] = sha(await read(file));
  if (/\.(js|mjs)$/.test(file)) {
    const result = spawnSync(process.execPath, ['--check', path.join(ROOT, file)], { encoding: 'utf8', env: { ...process.env, NODE_OPTIONS: '--max-old-space-size=128' } });
    assert.equal(result.status, 0, result.stderr); assert.equal(result.signal, null);
    parsers.push({ file, sha256: ownedPins[file], actualChildPID: result.pid, actualExitCode: result.status });
  }
}
const freezeProofFile = OUT + '/freeze-source-proof.json';
await fs.writeFile(path.join(ROOT, freezeProofFile), JSON.stringify({ schema: 1, sourceOnly: true, actualFreezeProcessPID: process.pid, parsers, protectedPins, ownerFiles: protectedBefore.ownerFiles, ownerFilesUnchanged: true, actualSourceChild: await ref(childFile), actualSourceTool: await ref(toolFile), sourceCases: 20, actualGameBuilds: 0, browserLaunches: 0, actualInstalled: false, published: false }, null, 2) + '\n', { flag: 'wx' });
const privateRows = [];
async function walk(directory) {
  for (const entry of await fs.readdir(path.join(ROOT, directory), { withFileTypes: true })) {
    assert(!entry.isSymbolicLink());
    const file = directory + '/' + entry.name;
    if (entry.isDirectory()) await walk(file);
    else { const bytes = await read(file); privateRows.push({ file, sha256: sha(bytes), bytes: bytes.length }); }
  }
}
await walk(OUT);
privateRows.sort((a, b) => a.file.localeCompare(b.file));
const inventoryFile = OUT + '/private-inventory.json';
await fs.writeFile(path.join(ROOT, inventoryFile), JSON.stringify({ schema: 1, sourceOnly: true, namespace: OUT, files: privateRows, inventoryAndReadyExcluded: true, allEarlierFailuresRetained: true, actualGameBuilds: 0, published: false }, null, 2) + '\n', { flag: 'wx' });
const privateArtifactPins = Object.fromEntries(privateRows.map(row => [row.file, row.sha256]));
privateArtifactPins[inventoryFile] = sha(await read(inventoryFile));
const stat = await fs.statfs(ROOT, { bigint: true }), freeBytes = Number(stat.bavail * stat.bsize);
assert(freeBytes >= 1610612736);
const ready = { schema: 1, sourceOnly: true, artifactOnlyAcceptance: true, sourcePreparationReady: true, ownedManifest: await ref('docs/complete-game/nativeEditionCatalogLifecycleOwnedFiles.json'), files: ownedPins, ownedFiles: manifest.files.length, privateInventory: await ref(inventoryFile), privateArtifactPins, privateFiles: privateRows.length + 1, privateBytes: privateRows.reduce((sum, row) => sum + row.bytes, 0) + (await read(inventoryFile)).length, protectedPins, protectedFiles: Object.keys(protectedPins).length, ownerFiles: protectedBefore.ownerFiles, owner6Exact: true, sourceProof: await ref(proofFile), actualSourceChild: await ref(childFile), actualSourceTool: await ref(toolFile), actualSourceToolID: tool.chunk_id, actualSourceChildPID: child.actualChildPID, actualTestProcessPID: proof.actualTestProcessPID, actualSourceExitCode: 0, sourceCases: 20, passed: 20, failed: 0, skipped: 0, parserChecks: parsers.length, freezeProof: await ref(freezeProofFile), concreteLife241Request: resources.actualBuiltLifeRequest, concreteLife241CompositionOutput: resources.freshSourceOutput, concreteLife241CompositionExecutedSuccessfully: false, retainedFailedConcreteSourceTool: resources.retainedConcreteCompositionFailure, originalProducerWrites: 0, oldGuardsRefreshed: 0, actualEnding300Index: null, actualLaterLife304Index: null, actualGameBuilds: 0, browserLaunches: 0, actualInstalled: false, actualOfflineAcceptance: false, actualUpdateApplied: false, actualWhole: false, actualPlayerAcceptance: false, qualifiedHumanLanguageRightsOwnerAcceptance: 'pending', ownerPlayThroughPauseUnchanged: true, wholeObjectiveFinished: false, reportedFullGoalCounts: resources.fullGoalCountsReportedByParent, fullUnitSuiteRerun: false, published: false, commits: 0, minimumReserveBytes: 1610612736, freeBytes };
await fs.writeFile(path.join(ROOT, readyFile), JSON.stringify(ready, null, 2) + '\n', { flag: 'wx' });
console.log(JSON.stringify({ ready: await ref(readyFile), ownedFiles: ready.ownedFiles, privateFiles: ready.privateFiles, protectedFiles: ready.protectedFiles, sourceCases: ready.sourceCases, parserChecks: ready.parserChecks, actualInstalled: false, actualWhole: false, published: false }));
