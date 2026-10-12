// Fresh private product declaration. Original source, content and compilation identities stay distinct.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { finiteGuard } from './continuingLifeNativeHostCompositionFinite.mjs';
import { ENGINE_ORIGINAL, ENGINE_MINIFIED } from './nativeCompileMemoryContinuationConfig.mjs';

export const ROOT = path.resolve(import.meta.dirname, '..');
export const OUT = '.local/nativeEditionCatalogLifecycleProduct';
const LIFE = '.local/continuingLifeNativeHostComposition/root-preparations/root-life-native-source-20261012T173919Z';
export const PINS = Object.freeze({
  cohort: { path: LIFE + '/continuingLife-native-cohort.json', sha256: 'e9a839b4888d9de50790a96e1034afa6d7b567be7d8189844d72a52032029e7d' },
  runtime: { path: LIFE + '/runtime-source.json', sha256: '13e4a54e6c7688bff51a1d39accf1592a6923dbe87f2cc5b5b2f51060ea5a635' },
  composition: { path: '.local/nativeEditionCatalogLifecycle/compositions/root-life241-catalog-source-20261012T2015Z/composition.json', sha256: 'efc07692981d9fed1572777a3212645babe055843f9459937a5ef54fea31b755' },
  catalogReady: { path: '.local/nativeEditionCatalogLifecycle/ready-source-hashes.json', sha256: 'f660fca5efd747e60d5c7611ab81bcd7b231082152282c151335f4ce32740c22' },
  actualComposition: { path: '.local/complete-game-evidence/native-catalog-final-source-checkpoint-20261012T201523/actual-life241-source-composition.json', sha256: 'b54c07362ca3e4007a523853a0953a72045d37dea59de1a1e65f21a476b1b301' },
  rex: { path: '.local/continuingLifeNativeCompileRex/evidence.json', sha256: '5fdfba9dd47bcfa95de8cf1ab97316e13383a0077d17e1fe0eb93efbcf63912b' },
});
export const sha = bytes => createHash('sha256').update(bytes).digest('hex');
export const stable = value => JSON.stringify(value, (_key, item) => item && typeof item === 'object' && !Array.isArray(item) ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]])) : item);
export const read = file => fs.readFile(path.join(ROOT, file));
export async function pin(row, limit = 32 * 1024 * 1024) {
  assert(row && typeof row.path === 'string' && !path.isAbsolute(row.path) && !row.path.includes('\\') && !row.path.split('/').includes('..') && /^[a-f0-9]{64}$/.test(row.sha256), 'Exact local pin required');
  const file = path.join(ROOT, row.path), stat = await fs.lstat(file);
  assert(stat.isFile() && !stat.isSymbolicLink() && stat.nlink === 1 && stat.size <= limit, row.path);
  assert.equal(await fs.realpath(file), file);
  const bytes = await read(row.path); assert.equal(sha(bytes), row.sha256, row.path); return bytes;
}
export const ref = async file => ({ path: file, sha256: sha(await read(file)) });
export const jsonPin = async row => JSON.parse(await pin(row));
export async function capacity(extra = 0) {
  const stat = await fs.statfs(ROOT, { bigint: true }), freeBytes = Number(stat.bavail * stat.bsize);
  assert(freeBytes >= 1610612736 + extra, 'Keep the original 1.5GiB reserve'); return freeBytes;
}
export async function writeNew(file, value) {
  assert(file.startsWith(OUT + '/'), 'Private product writes only'); await capacity();
  await fs.mkdir(path.dirname(path.join(ROOT, file)), { recursive: true });
  await fs.writeFile(path.join(ROOT, file), typeof value === 'string' || value instanceof Uint8Array ? value : JSON.stringify(value, null, 2) + '\n', { flag: 'wx' });
  return ref(file);
}
export function productLogical(file, cohort, runtime) {
  if (file === runtime.effectiveBindingOverride.loaded.path) return runtime.effectiveBindingOverride.file;
  for (const root of [cohort.sourceRoot, cohort.baseSourceRoot]) if (file.startsWith(root + '/')) return file.slice(root.length + 1);
  throw Error('Original renderer input outside its declared roots: ' + file);
}
const compilerFiles = [
  'scripts/nativeEditionCatalogLifecycleProductCore.mjs', 'scripts/nativeEditionCatalogLifecycleProductCompile.mjs',
  'scripts/continuingLifeNativeHostCompositionGraph.mjs', 'scripts/continuingLifeNativeHostCompositionFinite.mjs',
  'scripts/continuingLifeNativeCompileVirtualOverlay.mjs', 'scripts/continuingLifeNativeCompileHeapRuntime.mjs',
  'scripts/nativeCompileMemoryContinuationConfig.mjs', 'scripts/continuingLifeNativeCompileDataPlugin.mjs',
  'scripts/continuingLifeNativeCompileDataTransform.mjs', 'scripts/nativeStreamingApplicationPrepare.mjs',
  'node_modules/vite/package.json', 'node_modules/vite/dist/node/index.d.ts',
  'node_modules/esbuild/package.json', 'node_modules/esbuild/lib/main.d.ts',
  'node_modules/phaser/package.json', 'node_modules/phaser3-rex-plugins/package.json',
];
const downloadFlowFiles = ['src/main.jsx', 'src/components/Opening/OpeningWorld.jsx', 'src/services/NativeOfflineIntegrationDownload.jsx', 'src/services/NativeOfflineIntegrationConnectedDownload.jsx', 'src/components/Opening/WorldContentPacksDownload.jsx', 'src/services/NativeOfflineIntegrationUpdatePrompt.jsx', 'src/services/continuingLifeIntegrationNativeHost.js'];
export async function context({ life = false } = {}) {
  await capacity();
  const cohort = await jsonPin(PINS.cohort), runtime = await jsonPin(PINS.runtime), composition = await jsonPin(PINS.composition), actual = await jsonPin(PINS.actualComposition);
  await pin(PINS.catalogReady); const rex = await jsonPin(PINS.rex);
  assert.equal(cohort.actualPrivateCompiled, true); assert.equal(cohort.actualInstalled, false); assert.equal(cohort.actualPlayerAcceptance, false);
  assert.deepEqual(cohort.runtime, PINS.runtime); assert.deepEqual(actual.composition.path, PINS.composition.path); assert.equal(actual.composition.sha256, PINS.composition.sha256);
  assert.equal(actual.actualExitCode, 0); assert.equal(actual.actualSourceChildPID, 47787); assert.equal(actual.actualClosedSourceTool.chunk_id, '8600ea');
  const compositionTool = await jsonPin(actual.actualClosedSourceTool); assert.equal(compositionTool.exit_code, 0); assert.equal(compositionTool.session_id, undefined);
  assert.equal(composition.sourceRows.length, 20); assert.equal(composition.predecessors.length, 10); assert.equal(composition.editions.length, 3);
  assert.equal(cohort.rendererInputs.length, 33); assert.equal(cohort.retainedSyncTailSHA256, 'b4ec916d9f5c042a94ad31dc627bc7b59ddb03522ed0940ec183bf61bd716a98');
  assert.equal(rex.actualSourceSizedDependencyClosure.length, 13);
  const originalRendererGraph = Object.entries(cohort.actualRendererInputPins).map(([file, hash]) => ({ file: productLogical(file, cohort, runtime), path: file, sha256: hash })).sort((a, b) => a.file.localeCompare(b.file));
  assert.equal(originalRendererGraph.length, 1227);
  const catalogRows = composition.sourceRows.map(({ file, path, sha256 }) => ({ file, path, sha256 }));
  for (const row of [...composition.predecessors, ...catalogRows, ...cohort.rendererInputs, ...originalRendererGraph, ...rex.actualSourceSizedDependencyClosure, ENGINE_ORIGINAL, ENGINE_MINIFIED]) await pin(row);
  for (const row of composition.editions) { await pin(row.index); for (const source of row.sourceInputs) await pin(source); }
  const compilerInputs = await Promise.all(compilerFiles.map(ref));
  const g = life ? await finiteGuard(PINS.runtime) : null;
  return { cohort, runtime, composition, originalRendererGraph, catalogRows, rex, compilerInputs, g };
}
export function declaration(name, c) {
  assert(/^[A-Za-z0-9_-]{1,80}$/.test(name));
  const body = {
    schema: 1, name, directory: OUT + '/root-builds/' + name, predecessors: PINS,
    originalPredecessors: c.composition.predecessors, originalLifeRendererInputs: c.cohort.rendererInputs,
    requiredOriginalLifeRendererInputs: c.cohort.rendererInputs.filter(row => c.cohort.actualRendererInputPins[row.path] === row.sha256),
    previouslyDeclaredOnlyLifeRendererInputs: c.cohort.rendererInputs.filter(row => c.cohort.actualRendererInputPins[row.path] !== row.sha256),
    originalRendererGraph: c.originalRendererGraph, catalogRows: c.catalogRows, compilerInputs: c.compilerInputs,
    downloadFlowInputs: downloadFlowFiles.map(file => { const row = c.originalRendererGraph.find(row => row.file === file); assert(row, 'Actual original selective download input: ' + file); return row; }),
    engine: { original: ENGINE_ORIGINAL, loaded: ENGINE_MINIFIED, fullEngineNoSubset: true },
    rexInputs: c.rex.actualSourceSizedDependencyClosure, vocabulary: { ...c.originalRendererGraph.find(row => row.file === 'src/data/vocabularyExpanded.js'), originalRows: 5000 },
    nativeIndexes: c.composition.editions.map(({ index, sourceCohort, indexSHA256, id }) => ({ index, sourceCohort, indexSHA256, id })),
    contentSourceCohort: c.runtime.sourceCohort, contentIndex: c.runtime.expandedIndex,
    heapMiB: 2048, reserveBytes: 1610612736, extraHeapHeadroomBytes: 1073741824, outputHeadroomBytes: 268435456,
    retainedSyncTailSHA256: c.cohort.retainedSyncTailSHA256,
    sourceOnly: true, actualPrivateCompiled: false, actualInstalled: false, actualOfflineAcceptance: false, actualWholeJourney: false, actualPlayerAcceptance: false, published: false,
  };
  return { ...body, productCompilationSourceSHA256: sha(Buffer.from(stable(body))) };
}
export function guardDeclaration(request, c) {
  assert.deepEqual(request, declaration(request.name, c), 'Fresh product request must declare the exact original inputs and all 20 catalog rows');
  assert.notEqual(request.productCompilationSourceSHA256, request.contentSourceCohort);
  return request;
}
export async function admit(requestRef, { life = false, ready = false } = {}) {
  const request = await jsonPin(requestRef), c = await context({ life }); guardDeclaration(request, c);
  if (ready) {
    const frozen = await jsonPin(await ref(OUT + '/ready-source-hashes.json'));
    assert.deepEqual(frozen.request, requestRef); assert.equal(frozen.sourcePreparationReady, true); assert.equal(frozen.actualPrivateCompiled, false);
    for (const [file, hash] of Object.entries({ ...frozen.files, ...frozen.privateArtifactPins })) await pin({ path: file, sha256: hash });
  }
  return { request, ...c };
}
export function requireRendererInputs(actualInputs, c) {
  for (const row of c.cohort.rendererInputs.filter(row => c.cohort.actualRendererInputPins[row.path] === row.sha256)) assert.equal(actualInputs[row.path], row.sha256, 'Actual preserved Life renderer input: ' + row.file);
  assert.equal(actualInputs[ENGINE_MINIFIED.path], ENGINE_MINIFIED.sha256, 'Actual original full Phaser engine');
  for (const row of c.rex.actualSourceSizedDependencyClosure) assert.equal(actualInputs[row.path], row.sha256, 'Actual original Rex input: ' + row.path);
  for (const row of c.originalRendererGraph.filter(row => downloadFlowFiles.includes(row.file))) assert.equal(actualInputs[row.path], row.sha256, 'Actual connected selective download input: ' + row.file);
  for (const row of c.originalRendererGraph.filter(row => row.file.startsWith('src/data/') && /(?:Data\.js|vocabulary[^/]*\.(?:js|json))$/.test(row.file))) assert.equal(actualInputs[row.path], row.sha256, 'Actual original vocabulary/data input: ' + row.file);
  for (const file of ['nativeOfflineIntegrationRegistration.js', 'nativeRuntimeEditionCatalogLifecycleSupplied.js', 'nativeRuntimeEditionCatalogLifecycle.js', 'nativeRuntimeEditionCatalogLifecycleRegistration.js', 'nativeRuntimeEditionCatalogLifecycleEdition0.js', 'nativeRuntimeEditionCatalogLifecycleEdition1.js', 'nativeRuntimeEditionCatalogLifecycleEdition2.js']) {
    const row = c.catalogRows.find(row => row.file === 'src/services/' + file); assert(row); assert.equal(actualInputs[row.path], row.sha256, 'Actual supplied catalog renderer input: ' + file);
  }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  assert.equal(process.argv[2], '--prepare'); assert.equal(process.argv.length, 4);
  const c = await context({ life: true }), request = declaration(process.argv[3], c);
  const requestRef = await writeNew(OUT + '/requests/' + request.name + '.json', request);
  console.log(JSON.stringify({ request: requestRef, productCompilationSourceSHA256: request.productCompilationSourceSHA256, catalogRows: 20, originalLifeRendererInputs: 33, originalRendererGraph: 1227, actualPrivateCompiled: false, published: false }));
}
