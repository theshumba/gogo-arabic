// Bounded source admission and listener fixtures. No Vite product, browser or game execution.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { test, after } from 'node:test';
import { pathToFileURL } from 'node:url';
import { webcrypto } from 'node:crypto';
import { MessageChannel } from 'node:worker_threads';
import { IDBFactory } from 'fake-indexeddb';
import { parseAst } from 'rollup/parseAst';
import { transform } from 'esbuild';
import { memoryGraph } from './continuingLifeNativeHostCompositionGraph.mjs';
import { ROOT, OUT, PINS, sha, read, ref, pin, context, declaration, guardDeclaration, requireRendererInputs, writeNew } from './nativeEditionCatalogLifecycleProductCore.mjs';
import { productResolver, productOverlay, productWorkerEntry, rootCompile } from './nativeEditionCatalogLifecycleProductCompile.mjs';

Object.defineProperty(globalThis, 'crypto', { value: webcrypto, configurable: true });
const requestRef = JSON.parse(process.env.NATIVE_CATALOG_PRODUCT_REQUEST || 'null');
assert(requestRef?.path?.startsWith(OUT + '/requests/'));
const request = JSON.parse(await pin(requestRef)), c = { ...await context({ life: true }), request };
const url = file => pathToFileURL(path.join(ROOT, file)).href;
const sourceRow = name => c.catalogRows.find(row => row.file === 'src/services/' + name);
const supplied = await import(url(sourceRow('nativeRuntimeEditionCatalogLifecycleSupplied.js').path));
const workerModule = await import(url(sourceRow('nativeOfflineIntegrationWorker.js').path));
const configuration = { sourceCohort: c.runtime.sourceCohort, shellManifest: { schema: 1, version: '1'.repeat(64), files: [], bytes: 0 } };
const workerEntry = await productWorkerEntry(c, configuration);
const flowProof = { actualGraphEdges: [], currentDownload: null, waitingDownload: null };
const state = () => ({ opening: { profile: 'reader', map: 'continuingLifehome', facts: {} }, demo: { profile: 'reader', opening: { map: 'continuingLifehome', facts: {} } }, time: { totalGameMinutes: 12 }, oasisJourney: { campaign: { pages: [] } } });
async function byteStore() {
  const module = await import(url(sourceRow('worldContentPacksState.js').path)); let snapshot = module.worldContentPacksFresh(); const bytes = new Map();
  return { read: async () => structuredClone(snapshot), bytes: async hash => bytes.get(hash), atomic: async update => {
    const next = update(structuredClone(snapshot)); for (const row of next.put || []) bytes.set(row.sha256, row.bytes); snapshot = next.state; return structuredClone(snapshot);
  } };
}
function topAwait(ast) {
  const stack = [ast]; while (stack.length) { const node = stack.pop(); if (!node || typeof node !== 'object') continue;
    if (node.type === 'AwaitExpression') return true;
    if (/^(?:Function|ArrowFunction)/.test(node.type || '')) continue;
    for (const item of Object.values(node)) if (Array.isArray(item)) stack.push(...item); else if (item && typeof item === 'object') stack.push(item);
  } return false;
}
test('the exact source request preserves original product identity without admitting a new build', () => {
  guardDeclaration(request, c); assert.deepEqual(request.predecessors, PINS);
  assert.equal(request.catalogRows.length, 20); assert.equal(request.originalLifeRendererInputs.length, 33); assert.equal(request.originalRendererGraph.length, 1227);
  assert.equal(request.requiredOriginalLifeRendererInputs.length, 31); assert.equal(request.previouslyDeclaredOnlyLifeRendererInputs.length, 2);
  assert.equal(request.contentSourceCohort, c.cohort.sourceCohort); assert.deepEqual(request.contentIndex, c.cohort.nativeIndex);
  assert.notEqual(request.productCompilationSourceSHA256, c.cohort.rendererSourceCohortSHA256);
  for (const key of ['actualPrivateCompiled', 'actualInstalled', 'actualOfflineAcceptance', 'actualWholeJourney', 'actualPlayerAcceptance', 'published']) assert.equal(request[key], false);
});
test('missing, crossed and duplicated catalog rows cannot enter the fresh compiler', () => {
  for (const change of [r => r.catalogRows.pop(), r => { r.catalogRows[0].sha256 = '0'.repeat(64); }, r => { r.catalogRows[1] = r.catalogRows[0]; }]) {
    const corrupt = structuredClone(request); change(corrupt); assert.throws(() => guardDeclaration(corrupt, c), /exact original inputs/);
  }
});
test('a changed predecessor, loaded binding or original renderer graph is rejected', () => {
  for (const change of [r => { r.originalPredecessors[0].sha256 = '0'.repeat(64); }, r => r.originalLifeRendererInputs.pop(), r => { r.originalRendererGraph[0].sha256 = '0'.repeat(64); }, r => { r.contentIndex.sha256 = '0'.repeat(64); }]) {
    const corrupt = structuredClone(request); change(corrupt); assert.throws(() => guardDeclaration(corrupt, c), /exact original inputs/);
  }
});
test('the resolver selects actual catalog rows and original non-null Life inputs by logical ownership', async () => {
  const r = await productResolver(c), base = path.join(ROOT, c.cohort.baseSourceRoot);
  assert.equal(await r.resolve('./nativeOfflineIntegrationRegistration.js', base + '/src/services/example.js'), path.join(ROOT, sourceRow('nativeOfflineIntegrationRegistration.js').path));
  assert.equal(await r.resolve('../store/store.js', path.join(ROOT, sourceRow('nativeOfflineIntegrationRegistration.js').path)), path.join(ROOT, c.runtime.rendererInputs.find(row => row.file === 'src/store/store.js').path));
  assert.equal(await r.resolve('./continuingLifeIntegrationBinding.js', base + '/src/services/example.js'), path.join(ROOT, c.runtime.effectiveBindingOverride.loaded.path));
  assert.equal(await r.resolve('../game/scenes/OpeningScene.js', base + '/src/components/example.js'), path.join(ROOT, c.runtime.rendererInputs.find(row => row.file === 'src/game/scenes/OpeningScene.js').path));
  for (const row of c.composition.editions) assert.equal(await r.resolve(path.join(ROOT, row.index.path), undefined), path.join(ROOT, row.index.path));
  await assert.rejects(r.resolve('./missing-product-input.js', base + '/src/services/example.js'), /Missing explicitly selected/);
});
test('the original HTML proxy path remains delegated and queried real sources retain catalog selection', async () => {
  const overlay = await productOverlay(c), base = path.join(ROOT, c.cohort.baseSourceRoot);
  assert.equal(await overlay.resolveId(base + '/index.html?html-proxy&index=0.js', base + '/index.html'), null);
  assert.equal(await overlay.resolveId('./nativeOfflineIntegrationRegistration.js?test-query', base + '/src/services/example.js'), path.join(ROOT, sourceRow('nativeOfflineIntegrationRegistration.js').path) + '?test-query');
  assert.equal(await overlay.resolveId('\0vite-owned', undefined), null);
});
test('actual worker registration installs its single fetch listener synchronously before catalog admission', async () => {
  const listeners = new Map(), scope = { registration: { scope: 'https://source-fixture.invalid/' }, indexedDB: new IDBFactory(), caches: {}, clients: { claim: async () => {} },
    fetch: async () => { throw Error('No network in the source listener fixture'); }, addEventListener(name, listener) { const rows = listeners.get(name) || []; rows.push(listener); listeners.set(name, rows); },
  };
  const editions = await Promise.all(c.composition.editions.map(row => pin(row.index).then(bytes => JSON.parse(bytes))));
  const result = workerModule.registerNativeOfflineIntegrationWorker(scope, configuration, editions);
  assert(result.storage); assert.equal(listeners.get('fetch').length, 1); assert.equal(listeners.get('install').length, 1); assert.equal(listeners.get('activate').length, 1);
  assert.equal(listeners.get('message').length, 1); assert.equal(typeof result.then, 'undefined');
  const corrupt = structuredClone(editions); corrupt[2].sourceCohort = '0'.repeat(64);
  assert.throws(() => workerModule.registerNativeOfflineIntegrationWorker(scope, configuration, corrupt), /Exact registered worker editions|differs from its supplied source/);
  await supplied.nativeRuntimeEditionCatalogLifecycleReady;
});
test('worker entry preserves the original status, review/sync tail and exact three index imports without top-level await', async () => {
  assert.equal(topAwait(parseAst(workerEntry)), false);
  assert.equal(topAwait(parseAst((await pin(sourceRow('nativeOfflineIntegrationWorker.js'))).toString())), false);
  assert.equal(topAwait(parseAst((await pin(sourceRow('nativeRuntimeEditionCatalogLifecycleSupplied.js'))).toString())), false);
  for (const row of c.composition.editions) assert(workerEntry.includes(JSON.stringify(path.join(ROOT, row.index.path))));
  assert(workerEntry.includes('NATIVE_WORKER_EDITION_STATUS') && workerEntry.includes('QUEUE_REVIEW'));
  const offset = workerEntry.indexOf('const SYNC_DB_NAME ='); assert.equal(sha(Buffer.from(workerEntry.slice(offset))), c.cohort.retainedSyncTailSHA256);
});
test('the genuine supplied catalog selects the Life source and preserves unearned normal life', async () => {
  const catalog = await supplied.nativeRuntimeEditionCatalogLifecycleReady, life = catalog.resolve(c.runtime.sourceCohort);
  assert.equal(Object.keys(life.maps).length, 241); assert.equal(life.atlas.rowCount, 229);
  const state = { opening: { profile: 'reader', map: 'continuingLifehome', facts: {} }, demo: { profile: 'reader', opening: { map: 'continuingLifehome', facts: {} } }, time: { totalGameMinutes: 12 }, oasisJourney: { campaign: { pages: [] } } };
  assert.equal(catalog.canEnter(life, 'continuingLifehome', state, false), false); assert.equal(catalog.canEnter(life, 'continuingLifehome', state, true), true);
  assert.throws(() => catalog.resolve('0'.repeat(64)), /no pinned native source/);
});
test('actual production input admission requires full Phaser, all Rex modules, vocabulary and the original measured Life rows', () => {
  const inputs = Object.fromEntries([...c.originalRendererGraph, ...c.catalogRows, ...request.rexInputs, request.engine.loaded].map(row => [row.path, row.sha256]));
  requireRendererInputs(inputs, c);
  for (const file of [request.engine.loaded.path, request.rexInputs[0].path, request.vocabulary.path, c.runtime.effectiveBindingOverride.loaded.path, sourceRow('nativeRuntimeEditionCatalogLifecycleSupplied.js').path]) {
    const corrupt = { ...inputs }; delete corrupt[file]; assert.throws(() => requireRendererInputs(corrupt, c), /Actual/);
  }
});
test('the actual product branch refuses to run without the Root compile switch and creates no site', async () => {
  const previous = process.env.NATIVE_EDITION_CATALOG_PRODUCT_ROOT_COMPILE; delete process.env.NATIVE_EDITION_CATALOG_PRODUCT_ROOT_COMPILE;
  try { await assert.rejects(rootCompile(requestRef)); } finally { if (previous === undefined) delete process.env.NATIVE_EDITION_CATALOG_PRODUCT_ROOT_COMPILE; else process.env.NATIVE_EDITION_CATALOG_PRODUCT_ROOT_COMPILE = previous; }
  await assert.rejects(fs.access(path.join(ROOT, request.directory)), { code: 'ENOENT' });
});
test('the actual original download controls and expanded host are connected through the selected renderer graph', async () => {
  const r = await productResolver(c), edges = [
    ['src/main.jsx', './services/NativeOfflineIntegrationUpdatePrompt.jsx', 'src/services/NativeOfflineIntegrationUpdatePrompt.jsx'],
    ['src/main.jsx', './services/nativeOfflineIntegrationRegistration.js', 'src/services/nativeOfflineIntegrationRegistration.js'],
    ['src/components/Opening/OpeningWorld.jsx', '../../services/NativeOfflineIntegrationDownload.jsx', 'src/services/NativeOfflineIntegrationDownload.jsx'],
    ['src/components/Opening/OpeningWorld.jsx', '../../services/continuingLifeIntegrationNativeHost.js', 'src/services/continuingLifeIntegrationNativeHost.js'],
    ['src/services/NativeOfflineIntegrationDownload.jsx', './NativeOfflineIntegrationConnectedDownload.jsx', 'src/services/NativeOfflineIntegrationConnectedDownload.jsx'],
    ['src/services/NativeOfflineIntegrationConnectedDownload.jsx', '../components/Opening/WorldContentPacksDownload.jsx', 'src/components/Opening/WorldContentPacksDownload.jsx'],
    ['src/services/NativeOfflineIntegrationUpdatePrompt.jsx', './nativeOfflineIntegrationRegistration.js', 'src/services/nativeOfflineIntegrationRegistration.js'],
  ];
  for (const [owner, specifier, target] of edges) {
    const ownerRow = c.originalRendererGraph.find(row => row.file === owner), selected = await r.resolve(specifier, path.join(ROOT, ownerRow.path));
    const expected = c.catalogRows.find(row => row.file === target) || c.originalRendererGraph.find(row => row.file === target); assert.equal(selected, path.join(ROOT, expected.path));
    const parsed = parseAst((await transform((await pin(ownerRow)).toString(), { loader: 'jsx', format: 'esm' })).code);
    assert(parsed.body.some(node => node.type === 'ImportDeclaration' && node.source.value === specifier));
    flowProof.actualGraphEdges.push({ owner: ownerRow, specifier, target: expected });
  }
  assert.equal(request.downloadFlowInputs.length, 7);
});
test('the real expanded host and existing current-place controller complete a finite source-byte download', async () => {
  const graph = await memoryGraph('src/services/continuingLifeIntegrationNativeHost.js', { applied: c.g.a, override: c.runtime.effectiveBindingOverride.loaded.path });
  const catalog = await supplied.nativeRuntimeEditionCatalogLifecycleReady, life = catalog.resolve(c.runtime.sourceCohort), storage = await byteStore(), root = state(), before = JSON.stringify(root), calls = [];
  const host = await graph.module.createWorldStreamingIntegrationHost({ rawEdition: life, project: () => { throw Error('No scene or game is executed'); }, store: { getState: () => root }, IS_DEMO: true, storage, baseURL: 'https://source-fixture.invalid/', atomicInstalled: life.sourceCohort,
    network: async (url, options) => { assert(options.signal); const file = new URL(url).pathname.slice(1), bytes = await read(c.cohort.copyRoot + '/' + file); calls.push(file); return new Response(bytes); }, offline: () => false,
  });
  try {
    assert.equal(host.currentMap(), 'continuingLifehome'); assert(host.modelChoices().some(row => row.id === 'clHomeQuestion')); assert.equal(await host.pendingDownload(host.currentMap()), null);
    const manifest = await host.downloadManifest(host.currentMap(), ['clHomeQuestion']); assert.equal(manifest.sourceCohort, life.sourceCohort); assert(manifest.models.some(row => row.id === 'clHomeQuestion'));
    const controller = host.createDownload(() => {}, host.isPackInUse); const result = await controller.run(manifest, { expectedVersion: manifest.version });
    assert.equal(result.packs[manifest.id].active.version, manifest.version); assert.equal(calls.length, manifest.assets.length); assert.equal(await host.pendingDownload(host.currentMap()), null);
    assert.equal(JSON.stringify(root), before); assert.equal(controller.hasJob(manifest.id), false);
    flowProof.currentDownload = { sourceGraph: { entry: graph.entry, inputs: graph.inputs, memoryOnly: true }, manifestAssets: manifest.assets.length, actualFixtureRequests: calls.length, actualControllerCompleted: true, saveFixtureUnchanged: true };
  } finally { host.dispose(); }
});
test('the actual catalog update callbacks obtain finite waiting-worker bytes before activating the matching shell', async () => {
  const catalog = await supplied.nativeRuntimeEditionCatalogLifecycleReady, storage = await byteStore(), root = state(), before = JSON.stringify(root), baseURL = 'https://source-update-fixture.invalid/';
  const { createNativeRuntimeEditionCatalogLifecycleRegistration: createRegistration } = await import(url(sourceRow('nativeRuntimeEditionCatalogLifecycleRegistration.js').path));
  const { registerNativeOfflineIntegrationRecoveryWaitingWorker: registerReceiver } = await import(url(sourceRow('nativeOfflineIntegrationRecoveryChannel.js').path));
  const serviceWorker = new EventTarget(), registration = new EventTarget(), win = new EventTarget(), waitingScope = new EventTarget();
  let offeredBytes = 0, activations = 0, reloads = 0; const shell = '1'.repeat(64);
  win.location = { origin: new URL(baseURL).origin, reload: () => { reloads++; } }; waitingScope.registration = { scope: baseURL };
  waitingScope.fetch = async url => new Response(await read(c.cohort.copyRoot + new URL(url).pathname));
  function worker(sourceCohort) {
    const value = new EventTarget(); value.scriptURL = new URL('sw.js', baseURL).href;
    value.postMessage = (message, ports) => {
      if (message.type === 'NATIVE_WORKER_EDITION_STATUS') ports[0].postMessage({ type: message.type, requestID: message.requestID, schema: 1, sourceCohort, shellVersion: shell });
      else if (message.type === 'SKIP_WAITING') { activations++; serviceWorker.controller = value; registration.waiting = null; serviceWorker.dispatchEvent(new Event('controllerchange')); }
      else { offeredBytes++; waitingScope.dispatchEvent(new MessageEvent('message', { data: message, ports })); }
    }; return value;
  }
  const currentSource = c.composition.editions[0].sourceCohort; serviceWorker.controller = worker(currentSource); registration.waiting = worker(c.runtime.sourceCohort); serviceWorker.register = async () => registration;
  const receiver = registerReceiver(waitingScope, { catalog, sourceCohort: c.runtime.sourceCohort, baseURL, storage });
  const host = createRegistration({ catalog, storage, store: { getState: () => root }, IS_DEMO: true, sourceCohort: currentSource, baseURL, navigator: { serviceWorker }, window: win, MessageChannel });
  try {
    await host.install(() => {}).register(); const download = await host.waitingDownload(() => {});
    const snapshot = await download.controller.run(download.manifest, { expectedVersion: download.manifest.version });
    assert.equal(snapshot.packs[download.manifest.id].active.version, download.manifest.version); assert.equal(offeredBytes, download.manifest.assets.length); assert.equal(activations, 0);
    const outcome = await host.applyUpdate(); assert.equal(outcome.sourceCohort, c.runtime.sourceCohort); assert.equal(activations, 1); assert.equal(reloads, 1); assert.equal(JSON.stringify(root), before);
    flowProof.waitingDownload = { manifestAssets: download.manifest.assets.length, actualFixtureByteChannelRequests: offeredBytes, actualMatchingActivationCallback: true, actualFixtureReloadCallback: true, saveFixtureUnchanged: true };
  } finally { host.close(); receiver.close(); }
});
after(async () => {
  const proof = process.env.NATIVE_CATALOG_PRODUCT_PROOF; if (!proof) return;
  assert(proof.startsWith(OUT + '/'));
  await writeNew(proof, { schema: 1, sourceOnly: true, actualTestProcessPID: process.pid, request: requestRef, originalProduct: PINS.cohort, catalogComposition: PINS.composition,
    productCompilationSourceSHA256: request.productCompilationSourceSHA256, sourceCases: 13, catalogRows: 20, originalLifeRendererInputs: 33, originalRendererGraph: 1227, rexInputs: 13, downloadFlow: flowProof,
    actualListenerSourceFixture: true, workerTopLevelAwait: false, sourceFixtureOnly: true, actualViteBuilds: 0, actualWorkerBundleCommands: 0, actualPrivateCompiled: false, actualInstalled: false, actualOfflineAcceptance: false, actualWholeJourney: false, actualPlayerAcceptance: false, published: false,
  });
});
