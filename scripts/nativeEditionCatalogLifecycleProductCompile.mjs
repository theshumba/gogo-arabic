// Executable Root successor. Source tests never call its two actual production branches.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';
import { resolver } from './continuingLifeNativeHostCompositionGraph.mjs';
import { continuingLifeNativeCompileVirtualWrap } from './continuingLifeNativeCompileVirtualOverlay.mjs';
import { continuingLifeNativeCompileHeapFlag, nativeCompileMemoryContinuationInlineConfig, continuingLifeNativeCompileDataPlugin } from './continuingLifeNativeCompileHeapRuntime.mjs';
import { shellManifest } from './continuingLifeNativeHostCompositionFinite.mjs';
import { nativeStreamingApplicationCommand } from './nativeStreamingApplicationPrepare.mjs';
import { ROOT, OUT, PINS, sha, stable, read, pin, ref, writeNew, capacity, admit, context, requireRendererInputs } from './nativeEditionCatalogLifecycleProductCore.mjs';

export async function productResolver(c) {
  const r = await resolver({ applied: c.g.a, override: c.runtime.effectiveBindingOverride.loaded.path });
  const map = new Map(r.map); for (const row of c.catalogRows) map.set(row.file, path.join(ROOT, row.path));
  const reverse = new Map([...map].map(([file, physical]) => [physical, file]));
  const indexFiles = new Set(c.composition.editions.map(row => path.join(ROOT, row.index.path)));
  const logical = physical => reverse.get(physical) ?? r.logical(physical);
  async function resolve(source, importer) {
    if (indexFiles.has(source)) return source;
    let key;
    if (source.startsWith('.') && importer) { const owner = logical(importer); if (!owner) return null; key = path.posix.normalize(path.posix.join(path.posix.dirname(owner), source)); }
    else if (source.startsWith(r.baseRoot + path.sep)) key = path.relative(r.baseRoot, source);
    else return null;
    assert(!key.startsWith('../'));
    for (const ext of ['', '.js', '.jsx', '.json', '.css']) {
      const row = key + ext, candidate = map.get(row) || path.join(r.baseRoot, row);
      try { const stat = await fs.lstat(candidate); if (stat.isFile() && !stat.isSymbolicLink()) return candidate; } catch (error) { if (error.code !== 'ENOENT') throw error; }
    }
    throw Error('Missing explicitly selected product source: ' + key);
  }
  return { map, resolve, logical };
}
export async function productOverlay(c, actualInputs = {}) {
  const r = await productResolver(c);
  return continuingLifeNativeCompileVirtualWrap({ name: 'exact-life241-catalog-product-source', enforce: 'pre', resolveId: r.resolve,
    async transform(_code, id) {
      const file = id.split('?')[0]; if (file.includes('\0') || !file.startsWith(ROOT + path.sep)) return null;
      try { const stat = await fs.lstat(file); if (stat.isFile() && !stat.isSymbolicLink()) actualInputs[path.relative(ROOT, file)] = sha(await fs.readFile(file)); } catch (error) { if (error.code !== 'ENOENT') throw error; }
      return null;
    },
  });
}
export async function productWorkerEntry(c, configuration) {
  assert.equal(configuration.sourceCohort, c.runtime.sourceCohort); assert(configuration.shellManifest);
  const original = (await pin(c.g.p.worker)).toString(), offset = original.indexOf('const SYNC_DB_NAME ='); assert(offset > 0);
  const tail = original.slice(offset); assert.equal(sha(Buffer.from(tail)), c.request.retainedSyncTailSHA256);
  const worker = c.catalogRows.find(row => row.file === 'src/services/nativeOfflineIntegrationWorker.js'); assert(worker);
  const imports = c.composition.editions.map((row, i) => `import edition${i} from ${JSON.stringify(path.join(ROOT, row.index.path))};`).join('\n');
  return `import {registerNativeOfflineIntegrationWorker} from ${JSON.stringify(path.join(ROOT, worker.path))};\n${imports}\nconst configuration=${JSON.stringify(configuration)};\nregisterNativeOfflineIntegrationWorker(self,configuration,[edition0,edition1,edition2]);\nself.addEventListener('message',event=>{if(event.data?.type==='NATIVE_WORKER_EDITION_STATUS'&&event.ports?.[0])event.ports[0].postMessage({type:'NATIVE_WORKER_EDITION_STATUS',schema:1,requestID:event.data.requestID,sourceCohort:configuration.sourceCohort,shellVersion:configuration.shellManifest.version});});\n${tail}`;
}
async function vitePhase(requestRef) {
  assert.equal(process.env.NATIVE_EDITION_CATALOG_PRODUCT_ROOT_COMPILE, '1'); continuingLifeNativeCompileHeapFlag();
  const c = await admit(requestRef, { life: true, ready: true }), { request, g } = c;
  const configuration = g.a.equivalentParent?.configuration || g.base.config; await pin(configuration);
  const config = (await import(pathToFileURL(path.join(ROOT, configuration.path)).href)).default;
  const actualInputs = {}, dataTransforms = [], overlay = await productOverlay(c, actualInputs);
  assert(!process.env.GH_PAGES && process.env.ANALYZE !== 'true');
  const layer = nativeCompileMemoryContinuationInlineConfig({ ...config, configFile: false, root: path.join(ROOT, c.cohort.baseSourceRoot), publicDir: false, envDir: false,
    plugins: [overlay, await continuingLifeNativeCompileDataPlugin({ sourceRoot: c.cohort.baseSourceRoot, onTransformed: row => dataTransforms.push(row) }), ...config.plugins],
    build: { ...config.build, outDir: path.join(ROOT, request.directory, 'site'), emptyOutDir: false },
  }, { kind: 'continuingLifeNativeHost19', parentConfiguration: configuration, runtime: PINS.runtime });
  await writeNew(request.directory + '/actual-vite-policy-input.json', { ...layer.declaration, freshProductRequest: requestRef, productCompilationSourceSHA256: request.productCompilationSourceSHA256 });
  await build(layer.config); assert.equal(dataTransforms.length, 1); requireRendererInputs(actualInputs, c);
  await writeNew(request.directory + '/actual-data-transform.json', dataTransforms[0]);
  await writeNew(request.directory + '/actual-renderer-inputs.json', actualInputs);
  await writeNew(request.directory + '/actual-vite-policy-completed.json', { ...layer.declaration, actualViteBuildCompleted: true, actualChildPID: process.pid, compiler: await ref('scripts/nativeEditionCatalogLifecycleProductCompile.mjs'), freshProductRequest: requestRef });
}
export async function rootCompile(requestRef) {
  assert.equal(process.env.NATIVE_EDITION_CATALOG_PRODUCT_ROOT_COMPILE, '1');
  const c = await admit(requestRef, { life: true, ready: true }), { request, g } = c, site = request.directory + '/site';
  await assert.rejects(fs.access(path.join(ROOT, request.directory)), { code: 'ENOENT' });
  const materializedBytes = g.p.assetReferences.filter(row => row.newMaterialized).reduce((sum, row) => sum + row.bytes, 0);
  const extra = g.base.mediaBytes + materializedBytes + request.outputHeadroomBytes + request.extraHeapHeadroomBytes;
  const freeBytes = await capacity(extra);
  await writeNew(request.directory + '/actual-heap-input.json', { schema: 1, request: requestRef, actualRootChildPID: process.pid, oldSpaceMiB: 2048, reserveBytes: request.reserveBytes, extraHeapHeadroomBytes: request.extraHeapHeadroomBytes, outputHeadroomBytes: request.outputHeadroomBytes, finiteMediaBytes: g.base.mediaBytes, materializedBytes, requiredFreeBytes: request.reserveBytes + extra, actualFreeBytes: freeBytes, actualPrivateCompiled: false, published: false });
  const script = path.join(ROOT, 'scripts/nativeEditionCatalogLifecycleProductCompile.mjs');
  await nativeStreamingApplicationCommand(ROOT, path.join(ROOT, request.directory, 'actual-vite.log'), [process.execPath, '--max-old-space-size=2048', script, '--vite', requestRef.path, requestRef.sha256]);
  await capacity(g.base.mediaBytes + materializedBytes);
  async function copy(file, destination, hash) { const bytes = await pin({ path: file, sha256: hash }); await capacity(bytes.length); await writeNew(destination, bytes); }
  const media = new Set();
  for (const row of g.base.mediaPins) { await copy(c.cohort.baseSourceRoot + '/public/' + row.file, site + '/' + row.file, row.sha256); media.add(row.file); }
  for (const row of g.p.assetReferences.filter(row => row.newMaterialized)) { assert(!media.has(row.path)); await copy(row.file, site + '/' + row.path, row.sha256); media.add(row.path); }
  assert.equal(media.size, 4126);
  const inventory = JSON.parse(await pin(g.base.nativePlayableOverlayComposition.copiedSourceInventory));
  for (const row of inventory.copiedSourceFiles) {
    const logical = row.path.slice(g.base.sourceRoot.length + 1); if (!logical.startsWith('public/')) continue;
    const file = logical.slice(7); if (media.has(file)) continue;
    assert(file === 'manifest.json' || file === 'assets/icons/icon-192.svg' || file.startsWith('assets/fonts/'), 'Original finite shell auxiliary input');
    await copy(c.cohort.baseSourceRoot + '/' + logical, site + '/' + file, row.sha256);
  }
  const shell = await shellManifest(site), configuration = { sourceCohort: c.runtime.sourceCohort, shellManifest: shell };
  const shellRef = await writeNew(request.directory + '/actual-shell-manifest.json', shell);
  await writeNew(request.directory + '/actual-worker-configuration.json', configuration);
  const entry = await writeNew(request.directory + '/actual-worker-entry.js', await productWorkerEntry(c, configuration));
  await nativeStreamingApplicationCommand(ROOT, path.join(ROOT, request.directory, 'actual-worker.log'), [path.join(ROOT, 'node_modules/esbuild/bin/esbuild'), path.join(ROOT, entry.path), '--bundle', '--format=esm', '--platform=browser', '--target=firefox128', '--outfile=' + path.join(ROOT, site, 'sw.js'), '--metafile=' + path.join(ROOT, request.directory, 'actual-worker-inputs.json'), '--legal-comments=inline']);
  const rendererInputs = JSON.parse(await read(request.directory + '/actual-renderer-inputs.json')); requireRendererInputs(rendererInputs, c);
  const metafile = JSON.parse(await read(request.directory + '/actual-worker-inputs.json')), workerInputs = {};
  for (const file of Object.keys(metafile.inputs)) { const physical = path.relative(ROOT, path.resolve(ROOT, file)); workerInputs[physical] = sha(await read(physical)); }
  for (const row of c.catalogRows.filter(row => row.file !== 'src/services/nativeOfflineIntegrationRegistration.js' && row.file !== 'src/services/nativeRuntimeEditionCatalogLifecycleRegistration.js' && row.file !== 'src/services/nativeWorkerEditionRegistration.js')) assert.equal(workerInputs[row.path], row.sha256, 'Actual catalog worker dependency: ' + row.file);
  for (const row of c.composition.editions) assert.equal(workerInputs[row.index.path], row.index.sha256);
  const worker = await ref(site + '/sw.js'), workerText = (await pin(worker)).toString(); assert(workerText.includes('QUEUE_REVIEW') && workerText.includes('NATIVE_WORKER_EDITION_STATUS'));
  await context({ life: true }); // Re-read exact predecessors after both genuine production children.
  const files = []; async function walk(directory) { for (const row of await fs.readdir(path.join(ROOT, directory), { withFileTypes: true })) { assert(!row.isSymbolicLink()); const file = directory + '/' + row.name; if (row.isDirectory()) await walk(file); else { const bytes = await read(file); files.push({ file: file.slice(site.length + 1), sha256: sha(bytes), bytes: bytes.length }); } } }
  await walk(site); files.sort((a, b) => a.file.localeCompare(b.file));
  const terminals = await Promise.all(['actual-vite.log.terminal.json', 'actual-worker.log.terminal.json'].map(file => ref(request.directory + '/' + file)));
  for (const terminal of terminals) { const result = JSON.parse(await pin(terminal)); assert.equal(result.actualExitCode, 0); assert.equal(result.actualSignal, null); }
  assert.equal((await shellManifest(site)).version, shell.version);
  const product = { schema: 1, kind: 'actual-life241-catalog-private-product', request: requestRef, originalCompiledProduct: PINS.cohort, originalRuntime: PINS.runtime, catalogComposition: PINS.composition,
    productCompilationSourceSHA256: request.productCompilationSourceSHA256, productCompilationSHA256: sha(Buffer.from(stable({ inputs: request.productCompilationSourceSHA256, rendererInputs, workerInputs, files }))),
    contentSourceCohort: c.runtime.sourceCohort, nativeIndex: c.runtime.expandedIndex, nativeIndexes: request.nativeIndexes,
    originalLifeRendererInputs: request.originalLifeRendererInputs, requiredOriginalLifeRendererInputs: request.requiredOriginalLifeRendererInputs, previouslyDeclaredOnlyLifeRendererInputs: request.previouslyDeclaredOnlyLifeRendererInputs, originalRendererGraph: request.originalRendererGraph, downloadFlowInputs: request.downloadFlowInputs, catalogRows: request.catalogRows, actualRendererInputPins: rendererInputs, actualWorkerInputPins: workerInputs,
    copyRoot: site, files, worker, workerEntry: entry, shellManifest: shellRef, shellVersion: shell.version, shellFiles: shell.files.length, shellBytes: shell.bytes, retainedSyncTailSHA256: request.retainedSyncTailSHA256,
    physicalMediaFiles: 4126, originalFiniteMediaFiles: 4035, newMaterializedFiles: 91, assetClosure: 100, packModels: 59, expandedMapCount: 241, expandedAtlasRows: 229, heapMiB: 2048, compileTerminals: terminals,
    actualViteBuilds: 1, actualWorkerBundleCommands: 1, actualPrivateCompiled: true, actualInstalled: false, actualOfflineAcceptance: false, actualUpdateApplied: false, actualWholeJourney: false, actualPlayerAcceptance: false, actualPlayback: false, qualifiedHumanLanguageRightsOwnerAcceptance: 'pending', published: false,
  };
  const productRef = await writeNew(request.directory + '/native-edition-catalog-product.json', product);
  console.log(JSON.stringify({ product: productRef, productCompilationSHA256: product.productCompilationSHA256, physicalMediaFiles: media.size, actualPrivateCompiled: true, actualInstalled: false, actualPlayerAcceptance: false, published: false }));
  return productRef;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const inner = process.argv[2] === '--vite'; assert.equal(process.argv.length, inner ? 5 : 4);
  const requestRef = { path: process.argv[inner ? 3 : 2], sha256: process.argv[inner ? 4 : 3] };
  if (inner) await vitePhase(requestRef); else await rootCompile(requestRef);
}
