// Seal this bounded driver and its real closed source receipts. Root writes future builds separately.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { ROOT, OUT, PINS, sha, read, pin, ref, jsonPin, context, guardDeclaration, writeNew, capacity } from './nativeEditionCatalogLifecycleProductCore.mjs';

assert.equal(process.argv.length, 5); const phase = process.argv[2]; assert(/^[a-z][a-z0-9-]{1,40}$/.test(phase));
const requestRef = { path: process.argv[3], sha256: process.argv[4] }, request = await jsonPin(requestRef), c = await context({ life: true }); guardDeclaration(request, c);
await assert.rejects(fs.access(path.join(ROOT, OUT, 'ready-source-hashes.json')), { code: 'ENOENT' });
const manifestFile = 'docs/complete-game/nativeEditionCatalogLifecycleProductOwnedFiles.json', manifest = JSON.parse(await read(manifestFile));
assert.equal(manifest.privateNamespace, OUT); assert.equal(manifest.files.length, 8);
const childRef = await ref(OUT + '/' + phase + '/child.json'), toolRef = await ref(OUT + '/' + phase + '/tool-terminal.json');
const child = await jsonPin(childRef), tool = await jsonPin(toolRef); assert.equal(child.actualExitCode, 0); assert.equal(child.actualSignal, null); assert.equal(child.error, null);
assert.equal(child.scriptSHA256, child.scriptSHA256After); assert.equal(child.scriptSHA256, sha(await read(child.script)));
await pin(child.rawLog); const proof = await jsonPin(child.sourceProof); assert.deepEqual(proof.request, requestRef); assert.deepEqual(child.request, requestRef);
assert.equal(tool.exit_code, 0); assert.equal(tool.session_id, undefined); assert(tool.chunk_id);
const last = JSON.parse(tool.output.trim().split('\n').at(-1)); assert.equal(last.actualChildPID, child.actualChildPID); assert.equal(last.actualExitCode, 0); assert.deepEqual(last.child, childRef);
const raw = (await pin(child.rawLog)).toString(); for (const line of ['tests 13', 'pass 13', 'fail 0', 'skipped 0']) assert(raw.includes('ℹ ' + line + '\n'));
for (const key of ['actualPrivateCompiled', 'actualInstalled', 'actualOfflineAcceptance', 'actualWholeJourney', 'actualPlayerAcceptance', 'published']) assert.equal(proof[key], false);
const files = {}, parsers = [];
for (const file of manifest.files) {
  assert(file.startsWith('scripts/nativeEditionCatalogLifecycleProduct') || file.startsWith('docs/complete-game/nativeEditionCatalogLifecycleProduct'));
  files[file] = sha(await read(file));
  if (file.endsWith('.mjs')) { const result = spawnSync(process.execPath, ['--max-old-space-size=128', '--check', path.join(ROOT, file)], { encoding: 'utf8', env: { ...process.env, NODE_OPTIONS: '' } }); assert.equal(result.status, 0, result.stderr); assert.equal(result.signal, null); parsers.push({ file, sha256: files[file], actualChildPID: result.pid, actualExitCode: result.status }); }
}
assert.equal(parsers.length, 5);
const protectedPins = {};
for (const row of [...Object.values(PINS), ...request.originalPredecessors, ...request.originalRendererGraph, ...request.originalLifeRendererInputs, ...request.catalogRows, ...request.compilerInputs, ...request.rexInputs, request.engine.original, request.engine.loaded]) { await pin(row); protectedPins[row.path] = row.sha256; }
assert.equal(proof.downloadFlow.actualGraphEdges.length, 7); assert.equal(proof.downloadFlow.currentDownload.actualControllerCompleted, true); assert.equal(proof.downloadFlow.waitingDownload.actualMatchingActivationCallback, true);
for (const [file, hash] of Object.entries(proof.downloadFlow.currentDownload.sourceGraph.inputs)) { await pin({ path: file, sha256: hash }); protectedPins[file] = hash; }
const oldReady = await jsonPin(PINS.catalogReady);
for (const file of oldReady.ownerFiles) { const hash = oldReady.protectedPins[file]; assert(/^[a-f0-9]{64}$/.test(hash)); await pin({ path: file, sha256: hash }); protectedPins[file] = hash; }
await assert.rejects(fs.access(path.join(ROOT, request.directory)), { code: 'ENOENT' });
const freezeProof = await writeNew(OUT + '/freeze-source-proof.json', { schema: 1, sourceOnly: true, actualFreezeProcessPID: process.pid, parsers, protectedPins, ownerFiles: oldReady.ownerFiles, owner6Exact: true, sourceChild: childRef, sourceTool: toolRef, sourceCases: 13, productOutputAbsent: true, actualPrivateCompiled: false, actualInstalled: false, actualPlayerAcceptance: false, published: false });
const privateRows = []; async function walk(directory) { for (const row of await fs.readdir(path.join(ROOT, directory), { withFileTypes: true })) { assert(!row.isSymbolicLink()); const file = directory + '/' + row.name; if (row.isDirectory()) await walk(file); else { const bytes = await read(file); privateRows.push({ file, sha256: sha(bytes), bytes: bytes.length }); } } }
await walk(OUT); privateRows.sort((a, b) => a.file.localeCompare(b.file));
const inventory = await writeNew(OUT + '/private-inventory.json', { schema: 1, namespace: OUT, files: privateRows, inventoryAndReadyExcluded: true, earlierFailedSourceRunRetained: true, actualPrivateCompiled: false, published: false });
const privateArtifactPins = Object.fromEntries(privateRows.map(row => [row.file, row.sha256])); privateArtifactPins[inventory.path] = inventory.sha256;
const ready = await writeNew(OUT + '/ready-source-hashes.json', { schema: 1, sourceOnly: true, sourcePreparationReady: true, ownedManifest: await ref(manifestFile), files, ownedFiles: manifest.files.length, privateInventory: inventory, privateArtifactPins, protectedPins, protectedFiles: Object.keys(protectedPins).length, ownerFiles: oldReady.ownerFiles, owner6Exact: true,
  request: requestRef, freshOutputDirectory: request.directory, productCompilationSourceSHA256: request.productCompilationSourceSHA256, sourceProof: child.sourceProof, sourceChild: childRef, sourceTool: toolRef, actualSourceToolID: tool.chunk_id, actualSourceChildPID: child.actualChildPID, actualTestProcessPID: proof.actualTestProcessPID, actualSourceExitCode: 0, sourceCases: 13, passed: 13, failed: 0, skipped: 0, parserChecks: parsers.length, freezeProof, actualDownloadFlowSourceCallbacks: proof.downloadFlow,
  originalCompiledProduct: PINS.cohort, catalogComposition: PINS.composition, catalogRows: 20, originalLifeRendererDeclarations: 33, originalMeasuredLifeRendererInputs: 31, previouslyDeclaredOnlyLifeRendererInputs: request.previouslyDeclaredOnlyLifeRendererInputs, originalRendererGraph: 1227, rexInputs: 13, heapMiB: 2048,
  originalProducerWrites: 0, oldGuardsRefreshed: 0, actualViteBuilds: 0, actualWorkerBundleCommands: 0, actualPrivateCompiled: false, actualInstalled: false, actualOfflineAcceptance: false, actualUpdateApplied: false, actualWholeJourney: false, actualPlayerAcceptance: false, actualPlayback: false, qualifiedHumanLanguageRightsOwnerAcceptance: 'pending', automaticPlayThroughsPaused: true, wholeObjectiveFinished: false, fullUnitSuiteRerun: false, published: false, commits: 0, reserveBytes: 1610612736, freeBytes: await capacity(),
});
console.log(JSON.stringify({ ready, ownedFiles: 8, sourceCases: 13, parserChecks: 5, sourceChildPID: child.actualChildPID, sourceToolID: tool.chunk_id, request: requestRef, actualPrivateCompiled: false, actualInstalled: false, published: false }));
