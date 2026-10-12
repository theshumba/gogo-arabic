// Bounded metadata/source fixtures. Never publishes a cohort or runs either compiler.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { test, after } from 'node:test';
import { ROOT, sha, read } from './nativeEditionCatalogLifecycleProductCore.mjs';
const OUT = '.local/nativeEditionCatalogLifecycleProduct/finalize';
const DIR = '.local/nativeEditionCatalogLifecycleProduct/root-builds/root-life241-catalog-product-v3-20261012T2045Z';
const request = JSON.parse(await read('.local/nativeEditionCatalogLifecycleProduct/requests/root-life241-catalog-product-v3-20261012T2045Z.json'));
const metafile = JSON.parse(await read(DIR + '/actual-worker-inputs.json'));
const indexes = request.nativeIndexes.map(row => row.index), entry = { path: DIR + '/actual-worker-entry.js', sha256: sha(await read(DIR + '/actual-worker-entry.js')) };
const sources = [...request.catalogRows.filter(row => !['src/services/nativeOfflineIntegrationRegistration.js', 'src/services/nativeRuntimeEditionCatalogLifecycleRegistration.js', 'src/services/nativeWorkerEditionRegistration.js'].includes(row.file)), ...indexes, entry];
const suffix = " with { type: 'json' }";
let decodeWorkerInput, auditWorkerInputs, auditProductionArtifacts, rootFinalize, actualModule = false;
try {
  ({ decodeWorkerInput, auditWorkerInputs, auditProductionArtifacts, rootFinalize } = await import('./nativeEditionCatalogLifecycleProductFinalize.mjs')); actualModule = true;
} catch (error) {
  if (error.code !== 'ERR_MODULE_NOT_FOUND' || !error.message.includes('nativeEditionCatalogLifecycleProductFinalize.mjs')) throw error;
  const old = (await read('scripts/nativeEditionCatalogLifecycleProductCompile.mjs')).toString();
  assert(old.includes('const physical = path.relative(ROOT, path.resolve(ROOT, file)); workerInputs[physical] = sha(await read(physical));'));
  decodeWorkerInput = raw => ({ raw, physical: path.relative(ROOT, path.resolve(ROOT, raw)), importAttributes: null });
  auditWorkerInputs = async () => { for (const raw of Object.keys(metafile.inputs)) await fs.readFile(path.join(ROOT, decodeWorkerInput(raw).physical)); };
}
let observed = null;
test('all three exact declared typed JSON labels decode to their existing physical index', () => {
  for (const row of indexes) {
    const decoded = decodeWorkerInput(row.path + suffix, { ...metafile.inputs[row.path + suffix] }, sources, indexes);
    assert.equal(decoded.physical, row.path); assert.deepEqual(decoded.importAttributes, { type: 'json' }); assert.equal(decoded.raw, row.path + suffix);
  }
});
test('unknown, malformed and undeclared decorations are refused rather than stripped', () => {
  for (const raw of [indexes[0].path + " with { type: 'css' }", indexes[0].path + ' with { type: "json" }', indexes[0].path + suffix + ' ', indexes[0].path + " with {type:'json'}", 'src/data/unknown.json' + suffix, sources[0].path + suffix, '/absolute.json' + suffix, '../outside.json' + suffix]) assert.throws(() => decodeWorkerInput(raw, { bytes: 1, with: { type: 'json' } }, sources, indexes));
});
test('typed metadata must match its label and undecorated inputs cannot invent attributes', () => {
  for (const record of [{ bytes: 1 }, { bytes: 1, with: { type: 'css' } }, { bytes: 1, with: { type: 'json', extra: 'x' } }]) assert.throws(() => decodeWorkerInput(indexes[0].path + suffix, record, sources, indexes));
  assert.throws(() => decodeWorkerInput(indexes[0].path, { bytes: 1, with: { type: 'json' } }, sources, indexes));
});
test('ordinary declared input names remain exact and undeclared normalized paths are rejected', () => {
  for (const row of sources) assert.equal(decodeWorkerInput(row.path, metafile.inputs[row.path], sources, indexes).physical, row.path);
  for (const raw of ['./' + indexes[0].path, indexes[0].path.replaceAll('/', '\\'), 'src/services/not-declared.js', indexes[0].path + '?import']) assert.throws(() => decodeWorkerInput(raw, { bytes: 1 }, sources, indexes));
});
test('the actual unchanged metafile retains all 24 raw keys and 21 physical input hashes', async () => {
  const audit = await auditWorkerInputs(metafile, sources, indexes); assert.equal(audit.mapping.length, 24); assert.equal(Object.keys(audit.workerInputs).length, 21);
  assert.equal(audit.mapping.filter(row => row.importAttributes?.type === 'json').length, 3);
  for (const row of indexes) assert.equal(audit.mapping.filter(input => input.physical === row.path).length, 2);
});
test('the current real artifacts retain successful production children and the failed outer result without new acceptance', async () => {
  assert.equal(actualModule, true); observed = await auditProductionArtifacts();
  assert.equal(observed.vite.actualExitCode, 0); assert.equal(observed.workerTerminal.actualExitCode, 0); assert.equal(observed.failedOuter.exit_code, 1);
  assert.equal(observed.workerMapping.mapping.length, 24); assert.equal(observed.workerArtifact.bytes, 48672265); assert.equal(observed.shell.files.length, 216);
  assert.equal(observed.actualPrivateCompiled, false); assert.equal(observed.actualInstalled, false); assert.equal(observed.actualPlayerAcceptance, false);
});
test('cohort finalization requires the explicit Root switch and cannot start from this source fixture', async () => {
  assert.equal(actualModule, true); const previous = process.env.NATIVE_CATALOG_PRODUCT_FINALIZE_ROOT_RUN; delete process.env.NATIVE_CATALOG_PRODUCT_FINALIZE_ROOT_RUN;
  try { await assert.rejects(rootFinalize('source-fixture-refusal')); } finally { if (previous === undefined) delete process.env.NATIVE_CATALOG_PRODUCT_FINALIZE_ROOT_RUN; else process.env.NATIVE_CATALOG_PRODUCT_FINALIZE_ROOT_RUN = previous; }
});
after(async () => {
  const proof = process.env.NATIVE_CATALOG_PRODUCT_FINALIZE_PROOF; if (!proof) return; assert(proof.startsWith(OUT + '/'));
  const body = { schema: 1, sourceOnly: true, actualTestProcessPID: process.pid, sourceCases: 7, actualSuccessorModule: actualModule, inputRawKeys: Object.keys(metafile.inputs).length, actualProductionArtifactMetadataAudited: Boolean(observed), workerArtifact: observed?.workerArtifact ?? null, actualPrivateCompiled: false, actualInstalled: false, actualOfflineAcceptance: false, actualPlayerAcceptance: false, actualViteBuilds: 0, actualWorkerBundleCommands: 0, siteWrites: 0, published: false };
  await fs.writeFile(path.join(ROOT, proof), JSON.stringify(body, null, 2) + '\n', { flag: 'wx' });
});
