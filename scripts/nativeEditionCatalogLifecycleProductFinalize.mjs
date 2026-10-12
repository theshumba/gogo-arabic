// Finalize only the retained actual product. No compiler, site write, media copy or origin operation.
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { ROOT, PINS, sha, stable, read, ref, pin, capacity, admit, context, requireRendererInputs } from './nativeEditionCatalogLifecycleProductCore.mjs';
import { productWorkerEntry } from './nativeEditionCatalogLifecycleProductCompile.mjs';
import { shellManifest } from './continuingLifeNativeHostCompositionFinite.mjs';
export const OUT = '.local/nativeEditionCatalogLifecycleProduct/finalize';
const DIR = '.local/nativeEditionCatalogLifecycleProduct/root-builds/root-life241-catalog-product-v3-20261012T2045Z', SITE = DIR + '/site';
const METADATA_BUDGET = 104857600, SUFFIX = " with { type: 'json' }";
export const REQUEST = { path: '.local/nativeEditionCatalogLifecycleProduct/requests/root-life241-catalog-product-v3-20261012T2045Z.json', sha256: '166ddc7a5d1adbbe9adc59775f82976154de57a4e86f46b40e155a47294581fd' };
export const FINALIZE_PINS = Object.freeze({
  request: REQUEST,
  compilerReady: { path: '.local/nativeEditionCatalogLifecycleProduct/ready-source-hashes.json', sha256: '1383f8c79eef45a32dee8a25ff73eef8919712718279165253cefd5f72c07247' },
  failedOuter: { path: '.local/complete-game-evidence/native-catalog-product-actual-compile-failed-20261012-tool.json', sha256: '382d2a9221366d5bab6fedb75ee1e4be63ce2d2ffc7b7ab809a43c146a9ca7ea' },
  viteTerminal: { path: DIR + '/actual-vite.log.terminal.json', sha256: '0fe96ca6bbd68a55f6a5f4e3ef46f9a849333a80934a047a9544fede650526ee' },
  workerTerminal: { path: DIR + '/actual-worker.log.terminal.json', sha256: '6c6aa29e7168943a8198d95e796fc0f939f77677fe280c391cfbf8665f3a39e6' },
  viteLog: { path: DIR + '/actual-vite.log', sha256: '476a20f40a4b6ffe98912a5a02874d08be9cdb45e038c21504f2ed12f2782ebd' },
  workerLog: { path: DIR + '/actual-worker.log', sha256: 'a0570d0b02861fed8e229cd49e935e56da68e47076d6b01d1b8de00aa73457b1' },
  metafile: { path: DIR + '/actual-worker-inputs.json', sha256: '85c0202a95d1e78b4470fa38d9741f977c8fa2313660a4e81a6999e29ae78ef4' },
  renderer: { path: DIR + '/actual-renderer-inputs.json', sha256: '3cb6355d8c2b3b079926482203785dc727a4a4204d4e37e32752d7c223bf44e1' },
  entry: { path: DIR + '/actual-worker-entry.js', sha256: '1a914db0a80a97a48b8f7a122e3ff7417deb73a778cfc3ac7cb7587ff75c7c1b' },
  configuration: { path: DIR + '/actual-worker-configuration.json', sha256: '4ea5a9c26f40a50ea99b86f2ba1ddf240a51972675affaa1ad74420683e07fa4' },
  shell: { path: DIR + '/actual-shell-manifest.json', sha256: '3a66025846accc40e9bcc2dbb1b9326040230c74e3d21e9210b0782a1bd839ce' },
  heap: { path: DIR + '/actual-heap-input.json', sha256: 'c8c46aba5ff399c1a4af26796e198f57a62c360400d02de68cc02f5f551a7d79' },
  policy: { path: DIR + '/actual-vite-policy-completed.json', sha256: 'df060c0040c9cafe62b722d5ae7d2432a94d4740efe5458ea23118e2b1a4fb89' },
  policyInput: { path: DIR + '/actual-vite-policy-input.json', sha256: '113634ee45367b599dc4f7839fe60a95e9c899f67541624ca990f831459606f5' },
  data: { path: DIR + '/actual-data-transform.json', sha256: '75638ef6d3fe0b3ce1dca418e2884a72cdd5fc70aa11fd201bd511c586aab833' },
  worker: { path: SITE + '/sw.js', sha256: '3970a8d69e06df6d4dbc3234644048f2a51c5d1ebd2a1f0f474c1cf0aac59048' },
});
export function decodeWorkerInput(raw, record, sources, indexes) {
  assert(typeof raw === 'string' && record && typeof record === 'object', 'Exact raw worker input required');
  const allowed = new Set(sources.map(row => row.path)), indexPaths = new Set(indexes.map(row => row.path));
  let physical = raw, importAttributes = null;
  if (!allowed.has(raw)) {
    const exact = [...indexPaths].find(file => raw === file + SUFFIX);
    assert(exact && allowed.has(exact), 'Unknown or malformed worker input decoration: ' + raw);
    physical = exact; assert.deepEqual(record.with, { type: 'json' }, 'Typed worker input metadata differs from its exact label'); importAttributes = { type: 'json' };
  } else assert.equal(record.with, undefined, 'Undecorated worker input cannot invent import attributes');
  assert(!path.isAbsolute(physical) && !physical.includes('\\') && !physical.split('/').includes('..') && path.posix.normalize(physical) === physical);
  return { raw, physical, importAttributes };
}
export async function auditWorkerInputs(metafile, sources, indexes) {
  assert(metafile?.inputs && typeof metafile.inputs === 'object'); const expected = new Map(sources.map(row => [row.path, row.sha256])), workerInputs = {}, mapping = [];
  for (const [raw, record] of Object.entries(metafile.inputs)) {
    const row = decodeWorkerInput(raw, record, sources, indexes), bytes = await pin({ path: row.physical, sha256: expected.get(row.physical) });
    assert.equal(bytes.length, record.bytes, 'Actual physical input byte count'); const hash = sha(bytes);
    if (workerInputs[row.physical]) assert.equal(workerInputs[row.physical], hash, 'Typed/untyped imports must retain identical physical bytes');
    workerInputs[row.physical] = hash; mapping.push({ ...row, sha256: hash, bytes: bytes.length });
    for (const dependency of record.imports || []) { assert.notEqual(dependency.external, true, 'No undeclared worker fallback'); assert(Object.hasOwn(metafile.inputs, dependency.path), 'Raw worker dependency must remain declared'); }
  }
  assert.equal(Object.keys(workerInputs).length, expected.size, 'No skipped worker input'); for (const [file, hash] of expected) assert.equal(workerInputs[file], hash);
  return { mapping, workerInputs };
}
async function streamArtifact(row, { markers = [], maximum = METADATA_BUDGET } = {}) {
  const file = path.join(ROOT, row.path), stat = await fs.lstat(file); assert(stat.isFile() && !stat.isSymbolicLink() && stat.nlink === 1 && stat.size <= maximum); assert.equal(await fs.realpath(file), file);
  const hash = createHash('sha256'), found = new Set(); let carry = '', bytes = 0;
  for await (const block of fsSync.createReadStream(file, { highWaterMark: 1048576 })) { hash.update(block); bytes += block.length; if (markers.length) { const text = carry + block.toString(); for (const marker of markers) if (text.includes(marker)) found.add(marker); carry = text.slice(-512); } }
  const digest = hash.digest('hex'); if (row.sha256) assert.equal(digest, row.sha256, row.path); assert.equal(bytes, stat.size); for (const marker of markers) assert(found.has(marker), 'Actual compiled worker marker: ' + marker);
  return { path: row.path, sha256: digest, bytes, streamedWithOneMiBChunks: true };
}
async function json(row) { return JSON.parse(await pin(row)); }
export async function auditProductionArtifacts() {
  await capacity(METADATA_BUDGET); const c = await admit(REQUEST, { life: true, ready: true });
  for (const [key, row] of Object.entries(FINALIZE_PINS)) if (key !== 'worker') await pin(row);
  const failedOuter = await json(FINALIZE_PINS.failedOuter); assert.equal(failedOuter.exit_code, 1); assert.equal(failedOuter.chunk_id, '2774c1'); assert.equal(failedOuter.session_id, undefined); assert(failedOuter.output.includes("nativeRuntimeEditionCurrent.json with { type: 'json' }") && failedOuter.output.includes('ProductCompile.mjs:100:147'));
  const vite = await json(FINALIZE_PINS.viteTerminal), workerTerminal = await json(FINALIZE_PINS.workerTerminal);
  const compiler = path.join(ROOT, 'scripts/nativeEditionCatalogLifecycleProductCompile.mjs');
  assert.deepEqual(vite.command, [process.execPath, '--max-old-space-size=2048', compiler, '--vite', REQUEST.path, REQUEST.sha256]);
  assert.deepEqual(workerTerminal.command, [path.join(ROOT, 'node_modules/esbuild/bin/esbuild'), path.join(ROOT, FINALIZE_PINS.entry.path), '--bundle', '--format=esm', '--platform=browser', '--target=firefox128', '--outfile=' + path.join(ROOT, SITE, 'sw.js'), '--metafile=' + path.join(ROOT, FINALIZE_PINS.metafile.path), '--legal-comments=inline']);
  for (const terminal of [vite, workerTerminal]) { assert.equal(terminal.cwd, ''); assert.equal(terminal.actualExitCode, 0); assert.equal(terminal.actualSignal, null); assert.equal(terminal.error, undefined); assert(Date.parse(terminal.finishedAtUTC) >= Date.parse(terminal.startedAtUTC)); }
  assert(Date.parse(workerTerminal.startedAtUTC) >= Date.parse(vite.finishedAtUTC));
  const rendererInputs = await json(FINALIZE_PINS.renderer); requireRendererInputs(rendererInputs, c); for (const [file, hash] of Object.entries(rendererInputs)) await pin({ path: file, sha256: hash });
  const indexes = c.composition.editions.map(row => row.index), sources = [...c.catalogRows.filter(row => !['src/services/nativeOfflineIntegrationRegistration.js', 'src/services/nativeRuntimeEditionCatalogLifecycleRegistration.js', 'src/services/nativeWorkerEditionRegistration.js'].includes(row.file)), ...indexes, FINALIZE_PINS.entry];
  const metafile = await json(FINALIZE_PINS.metafile), workerMapping = await auditWorkerInputs(metafile, sources, indexes);
  for (const row of c.catalogRows.filter(row => !['src/services/nativeOfflineIntegrationRegistration.js', 'src/services/nativeRuntimeEditionCatalogLifecycleRegistration.js', 'src/services/nativeWorkerEditionRegistration.js'].includes(row.file))) assert.equal(workerMapping.workerInputs[row.path], row.sha256, 'Actual catalog worker dependency: ' + row.file);
  for (const row of c.composition.editions) assert.equal(workerMapping.workerInputs[row.index.path], row.index.sha256);
  assert.equal(workerMapping.mapping.length, 24); assert.equal(workerMapping.mapping.filter(row => row.importAttributes).length, 3);
  const workerArtifact = await streamArtifact(FINALIZE_PINS.worker, { markers: ['QUEUE_REVIEW', 'NATIVE_WORKER_EDITION_STATUS'] });
  assert.equal(metafile.outputs[SITE + '/sw.js'].bytes, workerArtifact.bytes); assert.equal(metafile.outputs[SITE + '/sw.js'].entryPoint, FINALIZE_PINS.entry.path); assert.deepEqual(metafile.outputs[SITE + '/sw.js'].imports, []);
  assert.deepEqual(Object.keys(metafile.outputs[SITE + '/sw.js'].inputs).sort(), Object.keys(metafile.inputs).sort());
  const configuration = await json(FINALIZE_PINS.configuration), shell = await json(FINALIZE_PINS.shell);
  assert.deepEqual(configuration, { sourceCohort: c.runtime.sourceCohort, shellManifest: shell });
  assert.equal((await pin(FINALIZE_PINS.entry)).toString(), await productWorkerEntry(c, configuration));
  assert.equal((await shellManifest(SITE)).version, shell.version);
  const heap = await json(FINALIZE_PINS.heap), policy = await json(FINALIZE_PINS.policy), data = await json(FINALIZE_PINS.data);
  assert.deepEqual(heap.request, REQUEST); assert.equal(heap.oldSpaceMiB, 2048); assert.equal(heap.reserveBytes, 1610612736); assert.equal(heap.extraHeapHeadroomBytes, 1073741824); assert.equal(heap.outputHeadroomBytes, 268435456);
  assert.equal(heap.requiredFreeBytes, heap.reserveBytes + heap.extraHeapHeadroomBytes + heap.outputHeadroomBytes + heap.finiteMediaBytes + heap.materializedBytes); assert(heap.actualFreeBytes >= heap.requiredFreeBytes);
  assert.equal(heap.finiteMediaBytes, c.g.base.mediaBytes); assert.equal(heap.materializedBytes, c.g.p.assetReferences.filter(row => row.newMaterialized).reduce((sum, row) => sum + row.bytes, 0));
  assert.equal(policy.actualViteBuildCompleted, true); assert.deepEqual(policy.freshProductRequest, REQUEST); await pin(policy.compiler); assert.equal(policy.compiler.path, 'scripts/nativeEditionCatalogLifecycleProductCompile.mjs'); assert.equal(policy.heapMiB, 2048); assert.equal(policy.fullEngineNoSubset, true);
  assert.equal(data.actualChildPID, policy.actualChildPID); assert.equal(data.rows, 5000); assert.equal(data.heapMiB, 2048); assert.equal(data.allOutsideInitializerBytesExact, true); assert.equal(data.originalData16SourceAndValueHashesRetained, true);
  await context({ life: true });
  return { c, failedOuter, vite, workerTerminal, workerMapping, workerArtifact, rendererInputs, shell, heap, policy, data, productionTerminals: [FINALIZE_PINS.viteTerminal, FINALIZE_PINS.workerTerminal], actualPrivateCompiled: false, actualInstalled: false, actualPlayerAcceptance: false };
}
async function write(file, value) { assert(file.startsWith(OUT + '/')); const bytes = JSON.stringify(value, null, 2) + '\n'; assert(Buffer.byteLength(bytes) <= METADATA_BUDGET); await capacity(METADATA_BUDGET); await fs.mkdir(path.dirname(path.join(ROOT, file)), { recursive: true }); await fs.writeFile(path.join(ROOT, file), bytes, { flag: 'wx' }); return ref(file); }
export async function rootFinalize(name) {
  assert.equal(process.env.NATIVE_CATALOG_PRODUCT_FINALIZE_ROOT_RUN, '1'); assert(/^[A-Za-z0-9_-]{1,80}$/.test(name)); assert.deepEqual(process.execArgv, ['--max-old-space-size=256']);
  const readyRef = await ref(OUT + '/ready-source-hashes.json'), ready = await json(readyRef); assert.equal(ready.sourcePreparationReady, true); assert.equal(ready.actualPrivateCompiled, false);
  for (const [file, hash] of Object.entries({ ...ready.files, ...ready.privateArtifactPins })) await pin({ path: file, sha256: hash });
  const directory = OUT + '/root-finalizations/' + name; await assert.rejects(fs.access(path.join(ROOT, directory)), { code: 'ENOENT' });
  const a = await auditProductionArtifacts(), { c } = a;
  const media = new Map(c.g.base.mediaPins.map(row => [row.file, { ...row, origin: 'original-finite-media' }]));
  for (const row of c.g.p.assetReferences.filter(row => row.newMaterialized)) { assert(!media.has(row.path)); media.set(row.path, { file: row.path, sha256: row.sha256, bytes: row.bytes, origin: 'original-materialized-life' }); }
  assert.equal(media.size, 4126); for (const [file, expected] of media) { const actual = await streamArtifact({ path: SITE + '/' + file, sha256: expected.sha256 }); assert.equal(actual.bytes, expected.bytes); }
  const inventory = JSON.parse(await pin(c.g.base.nativePlayableOverlayComposition.copiedSourceInventory));
  for (const row of inventory.copiedSourceFiles) { const logical = row.path.slice(c.g.base.sourceRoot.length + 1); if (!logical.startsWith('public/')) continue; const file = logical.slice(7); if (media.has(file)) continue; assert(file === 'manifest.json' || file === 'assets/icons/icon-192.svg' || file.startsWith('assets/fonts/')); await streamArtifact({ path: SITE + '/' + file, sha256: row.sha256 }); }
  const files = []; async function walk(dir) { for (const row of await fs.readdir(path.join(ROOT, dir), { withFileTypes: true })) { assert(!row.isSymbolicLink()); const file = dir + '/' + row.name; if (row.isDirectory()) await walk(file); else { const r = await streamArtifact({ path: file }); files.push({ file: file.slice(SITE.length + 1), sha256: r.sha256, bytes: r.bytes }); } } } await walk(SITE); files.sort((x, y) => x.file.localeCompare(y.file));
  assert.equal(files.find(row => row.file === 'sw.js').sha256, FINALIZE_PINS.worker.sha256); assert.equal((await shellManifest(SITE)).version, a.shell.version);
  await auditProductionArtifacts(); // Independently reread real source, artifacts and children before admitting the complete inventory.
  const mapping = await write(directory + '/actual-worker-input-typed-mapping.json', { schema: 1, rawMetafile: FINALIZE_PINS.metafile, rawKeys: 24, physicalInputs: 21, typedJSONKeys: 3, rows: a.workerMapping.mapping, noInputsSkipped: true });
  const finalizerIdentity = sha(Buffer.from(stable({ files: ready.files, predecessorPins: FINALIZE_PINS, typedMapping: a.workerMapping.mapping })));
  const product = { schema: 1, kind: 'actual-life241-catalog-private-product-finalized', request: REQUEST, originalCompiledProduct: PINS.cohort, originalRuntime: PINS.runtime, catalogComposition: PINS.composition,
    finalizerSource: readyRef, productFinalizationSourceSHA256: finalizerIdentity, actualFinalizeProcessPID: process.pid, retainedFailedOuter: FINALIZE_PINS.failedOuter, failedOuterExitCode: 1,
    productCompilationSourceSHA256: c.request.productCompilationSourceSHA256, productCompilationSHA256: sha(Buffer.from(stable({ inputs: c.request.productCompilationSourceSHA256, rendererInputs: a.rendererInputs, workerInputs: a.workerMapping.workerInputs, files }))),
    contentSourceCohort: c.runtime.sourceCohort, nativeIndex: c.runtime.expandedIndex, nativeIndexes: c.request.nativeIndexes, originalLifeRendererInputs: c.request.originalLifeRendererInputs, requiredOriginalLifeRendererInputs: c.request.requiredOriginalLifeRendererInputs, previouslyDeclaredOnlyLifeRendererInputs: c.request.previouslyDeclaredOnlyLifeRendererInputs, originalRendererGraph: c.request.originalRendererGraph, downloadFlowInputs: c.request.downloadFlowInputs, catalogRows: c.request.catalogRows,
    actualRendererInputPins: a.rendererInputs, actualWorkerInputPins: a.workerMapping.workerInputs, rawWorkerMetafile: FINALIZE_PINS.metafile, typedWorkerMapping: mapping, rawWorkerInputKeys: 24, physicalWorkerInputs: 21, typedJSONWorkerInputKeys: 3, workerBytes: a.workerArtifact.bytes,
    copyRoot: SITE, files, worker: FINALIZE_PINS.worker, workerEntry: FINALIZE_PINS.entry, shellManifest: FINALIZE_PINS.shell, shellVersion: a.shell.version, shellFiles: a.shell.files.length, shellBytes: a.shell.bytes, retainedSyncTailSHA256: c.request.retainedSyncTailSHA256,
    physicalMediaFiles: 4126, originalFiniteMediaFiles: 4035, newMaterializedFiles: 91, assetClosure: 100, packModels: 59, expandedMapCount: 241, expandedAtlasRows: 229, heapMiB: 2048, compileTerminals: a.productionTerminals, actualViteBuilds: 1, actualWorkerBundleCommands: 1, finalizerNewViteBuilds: 0, finalizerNewWorkerBundleCommands: 0, originalSiteWrites: 0,
    actualPrivateCompiled: true, actualInstalled: false, actualOfflineAcceptance: false, actualUpdateApplied: false, actualWholeJourney: false, actualPlayerAcceptance: false, actualPlayback: false, qualifiedHumanLanguageRightsOwnerAcceptance: 'pending', published: false,
  };
  const productRef = await write(directory + '/native-edition-catalog-product.json', product); console.log(JSON.stringify({ product: productRef, productCompilationSHA256: product.productCompilationSHA256, actualFinalizeProcessPID: process.pid, retainedFailedOuterExitCode: 1, productionChildExitCodes: [0, 0], rawWorkerInputs: 24, physicalWorkerInputs: 21, physicalMediaFiles: 4126, actualPrivateCompiled: true, actualInstalled: false, actualPlayerAcceptance: false, published: false })); return productRef;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { assert.equal(process.argv.length, 3); await rootFinalize(process.argv[2]); }
