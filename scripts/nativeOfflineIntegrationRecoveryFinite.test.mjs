import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { IDBFactory } from 'fake-indexeddb';

const graph = process.env.NATIVE_OFFLINE_RECOVERY_TEST_GRAPH;
assert(graph?.startsWith('.local/nativeOfflineIntegrationRecovery/graphs/') && !graph.includes('..'), 'Supply the exact sparse recovery graph');
const load = name => import(new URL('../' + graph + '/src/services/' + name, import.meta.url));
const { nativeRuntimeEditionIndex } = await load('nativeRuntimeEditionIndex.js');
const { nativeOfflineIntegrationCompletedPlace, nativeOfflineIntegrationUpdateManifest } = await load('nativeOfflineIntegrationActivation.js');
const { worldContentPacksVerifyManifest, worldContentPacksSHA: sha } = await load('worldContentPacksManifest.js');
const { worldContentPacksStorage } = await load('worldContentPacksStorage.js');
const { createNativeOfflineIntegrationRecoveryDownload, createNativeOfflineIntegrationRecoveryTransport } = await load('nativeOfflineIntegrationRecovery.js');
const { createNativeOfflineIntegrationRecoveryWaitingNetwork, registerNativeOfflineIntegrationRecoveryWaitingWorker } = await load('nativeOfflineIntegrationRecoveryChannel.js');
const { nativeOfflineIntegrationTransport, NATIVE_OFFLINE_SOURCE_HEADER } = await load('nativeOfflineIntegrationTransport.js');
const json = file => fs.readFile(new URL('../' + file, import.meta.url), 'utf8').then(JSON.parse);
const current = await nativeRuntimeEditionIndex(await json('.local/nativeRuntimeEdition/editions/current231/nativeRuntimeEdition.json'));
const future = await nativeRuntimeEditionIndex(await json('.local/nativeRuntimeEdition/editions/futureBoatyard237/nativeRuntimeEdition.json'));
const pins = new Map();
for (const edition of ['current231', 'futureBoatyard237']) for (const row of Object.values(await json('.local/nativeRuntimeEdition/editions/' + edition + '/nativeRuntimeEdition-media-pins.json'))) pins.set(row.sha256, row);
const catalog = { entries: [current, future], resolve(source) { const edition = this.entries.find(row => row.sourceCohort === source); if (!edition) throw Error('Unknown exact edition'); return edition; }, completedPlace: nativeOfflineIntegrationCompletedPlace, updateManifest: nativeOfflineIntegrationUpdateManifest, verifyManifest: (_edition, manifest, expected) => worldContentPacksVerifyManifest(manifest, expected) };
const baseURL = 'https://example.invalid/gogo-arabic/';
const state = { opening: { map: 'backlanes', profile: 'reader', position: { x: 10, y: 8 }, facts: {} }, demo: { opening: { map: 'bedroom', facts: {} } }, oasisJourney: { campaign: { pages: [] } } };
const locks = { request: async (_name, _options, action) => action() };
const assetByPath = new Map(catalog.entries.flatMap(edition => [...Object.values(edition.packs).flatMap(pack => pack.assets), ...Object.values(edition.models), ...Object.values(edition.models).flatMap(row => row.wordPicture ? [row.wordPicture] : [])]).map(row => [row.path, row]));
async function realMedia(url) {
  const path = new URL(url).pathname.slice(new URL(baseURL).pathname.length), asset = assetByPath.get(path), pin = pins.get(asset?.sha256);
  assert(pin?.actual, 'Only an existing pinned file supplies finite test media');
  const bytes = await fs.readFile(new URL('../' + pin.actual, import.meta.url));
  assert.equal(await sha(bytes), asset.sha256); assert.equal(bytes.byteLength, asset.bytes);
  return new Response(bytes);
}
test('exact c860 finite primitives retain canonical real m4a cold/download/offline semantics', async () => {
  const storage = worldContentPacksStorage(new IDBFactory()), before = structuredClone(state);
  try {
    assert.equal(current.models.bab.path, 'assets/opening/audio/bab.m4a');
    const request = () => new Request(baseURL + current.models.bab.path, { headers: { [NATIVE_OFFLINE_SOURCE_HEADER]: current.sourceCohort } });
    const connected = createNativeOfflineIntegrationRecoveryTransport({ catalog, storage, baseURL, sourceCohort: current.sourceCohort, network: realMedia });
    const cold = await connected.resolve(request());
    assert.equal(cold.status, 200); assert.equal(cold.headers.get('Content-Type'), 'audio/mp4');
    assert.equal(await sha(await cold.arrayBuffer()), current.models.bab.sha256);
    assert.deepEqual((await storage.read()).packs, {});
    const controller = createNativeOfflineIntegrationRecoveryDownload({ catalog, storage, baseURL, sourceCohort: current.sourceCohort, getState: () => state, locks, network: realMedia });
    await controller.run(current.sourceCohort, ['bab']);
    let calls = 0;
    const disconnected = createNativeOfflineIntegrationRecoveryTransport({ catalog, storage, baseURL, sourceCohort: current.sourceCohort, network: () => { calls++; throw Error('Offline'); } });
    const offline = await disconnected.resolve(request(), { offline: true });
    assert.equal(offline.status, 200); assert.equal(offline.headers.get('Content-Type'), 'audio/mp4');
    assert.equal(await sha(await offline.arrayBuffer()), current.models.bab.sha256); assert.equal(calls, 0);
    assert.equal(await catalog.completedPlace({ edition: current, storage, state, demo: false, map: 'backlanes' }), true);
    assert.equal((await disconnected.resolve(new Request(baseURL + 'assets/opening/audio/bab.mp3'), { offline: true })).status, 503);
    assert.deepEqual(state, before);
  } finally { await storage.close(); }
});
test('real current231 and future237 catalog bytes update through a waiting channel outside the old source allowlist', async () => {
  const storage = worldContentPacksStorage(new IDBFactory()), receiverStorage = worldContentPacksStorage(new IDBFactory());
  const scope = new EventTarget(), bridge = new MessageChannel(), before = structuredClone(state);
  scope.registration = { scope: baseURL }; scope.fetch = realMedia;
  bridge.port2.onmessage = event => scope.dispatchEvent(new MessageEvent('message', { data: event.data, ports: event.ports }));
  const receiver = registerNativeOfflineIntegrationRecoveryWaitingWorker(scope, { catalog, storage: receiverStorage, baseURL, sourceCohort: future.sourceCohort, timeoutMs: 2000 });
  try {
    await createNativeOfflineIntegrationRecoveryDownload({ catalog, storage, baseURL, sourceCohort: current.sourceCohort, getState: () => state, locks, network: realMedia }).run(current.sourceCohort, ['bab']);
    const old = nativeOfflineIntegrationTransport({ editions: [current], baseURL, sourceCohort: current.sourceCohort, network: () => assert.fail('No generic source fallback') });
    assert.equal(old.select(new Request(baseURL + future.models.bab.path, { headers: { [NATIVE_OFFLINE_SOURCE_HEADER]: future.sourceCohort } })), null);
    const offeredNetwork = createNativeOfflineIntegrationRecoveryWaitingNetwork({ catalog, worker: bridge.port1, baseURL, expectedSourceCohort: future.sourceCohort, timeoutMs: 2000 });
    const result = await createNativeOfflineIntegrationRecoveryDownload({ catalog, storage, baseURL, sourceCohort: current.sourceCohort, getState: () => state, locks, network: offeredNetwork }).run(future.sourceCohort, ['bab']);
    const pack = result.packs[future.packs[future.maps.backlanes.district].id];
    assert.equal(pack.active.sourceCohort, future.sourceCohort); assert.equal(pack.previous.sourceCohort, current.sourceCohort);
    assert.equal(await catalog.completedPlace({ edition: future, storage, state, demo: false, map: 'backlanes' }), true);
    assert.deepEqual(state, before); assert.deepEqual((await receiverStorage.read()).packs, {});
  } finally { receiver.close(); bridge.port1.close(); bridge.port2.close(); await storage.close(); await receiverStorage.close(); }
});
