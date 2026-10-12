import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { IDBFactory } from 'fake-indexeddb';
import { worldContentPacksStorage } from '../src/services/worldContentPacksStorage.js';
import { worldContentPacksSHA as sha, worldContentPacksStableJSON as stable, worldContentPacksVerifyManifest } from '../src/services/worldContentPacksManifest.js';
import { createWorldContentPacksDownload } from '../src/services/worldContentPacksDownload.js';
import { worldContentPacksBegin, worldContentPacksProgress } from '../src/services/worldContentPacksState.js';
import { nativeOfflineIntegrationCompletedPlace, nativeOfflineIntegrationUpdateManifest } from '../src/services/nativeOfflineIntegrationActivation.js';
import { nativeRuntimeEditionCanEnter, nativeRuntimeEditionRevision } from '../src/services/nativeRuntimeEditionAccess.js';
import { NATIVE_OFFLINE_SOURCE_HEADER } from '../src/services/nativeOfflineIntegrationTransport.js';

let recovery = {};
try { recovery = await import('../src/services/nativeOfflineIntegrationRecovery.js'); }
catch (error) { if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error; }
let channel = {};
try { channel = await import('../src/services/nativeOfflineIntegrationRecoveryChannel.js'); }
catch (error) { if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error; }
let workerRecovery = {};
try { workerRecovery = await import('../src/services/nativeOfflineIntegrationRecoveryWorker.js'); }
catch (error) { if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error; }
const baseURL = 'https://example.invalid/gogo-arabic/';
const locks = { request: async (_name, _options, action) => action() };
const raw = JSON.parse(await fs.readFile(new URL('../.local/nativeRuntimeEdition/editions/current231/nativeRuntimeEdition.json', import.meta.url)));
const actualBytes = new Map();
async function image(name, key, metadata = {}) {
  const path = 'assets/opening/' + name;
  const bytes = await fs.readFile(new URL('../public/' + path, import.meta.url));
  actualBytes.set(path, bytes);
  return { path, key, bytes: bytes.byteLength, sha256: await sha(bytes), kind: 'image', width: 32, height: 24, ...metadata };
}
const people = await image('people.png', 'opening:people', { width: 256, height: raw.atlas.height, frameWidth: 16, frameHeight: 24 });
const door = await image('word-bab.png', 'recovery:door');
const book = await image('word-kitab.png', 'recovery:book');
const model = structuredClone(raw.models.mina);
actualBytes.set(model.path, await fs.readFile(new URL('../public/' + model.path, import.meta.url)));
actualBytes.set(model.wordPicture.path, await fs.readFile(new URL('../public/' + model.wordPicture.path, import.meta.url)));
async function editionFixture(extra) {
  const assets = [people, door, ...extra];
  const sourceHashes = Object.fromEntries(assets.map(row => [row.path, row.sha256]));
  const sourceCohort = await sha(new TextEncoder().encode(stable(sourceHashes)));
  const body = { schema: 1, id: 'recovery:fixture', world: 'oasis_village', district: 'recovery:fixture', sourceCohort, maps: ['bedroom', 'backlanes'], assets, models: [], bytes: assets.reduce((n, row) => n + row.bytes, 0), nativePeopleAtlas: raw.atlas };
  const pack = await worldContentPacksVerifyManifest({ ...body, version: await sha(new TextEncoder().encode(stable(body))) }, await sha(new TextEncoder().encode(stable(body))));
  // Two explicitly named source fixtures with real retained media. These are not 300/304-map editions.
  return { schema: 1, id: 'recovery-source-fixture', sourceCohort, sourceHashes, atlas: raw.atlas, packs: { 'recovery:fixture': pack }, models: { mina: model }, maps: { bedroom: { district: 'recovery:fixture', models: ['mina'], portals: [{ warp: { to: 'backlanes' }, gate: 'earned' }] }, backlanes: { district: 'recovery:fixture', models: ['mina'], portals: [] } } };
}
const current = await editionFixture([]), offered = await editionFixture([book]);
const catalog = {
  entries: [current, offered],
  resolve(source) { const edition = this.entries.find(row => row.sourceCohort === source); if (!edition) throw Error('Unknown source'); return edition; },
  completedPlace: nativeOfflineIntegrationCompletedPlace,
  updateManifest: nativeOfflineIntegrationUpdateManifest,
  canEnter: nativeRuntimeEditionCanEnter,
  revision: (_edition, state, demo) => nativeRuntimeEditionRevision(state, demo),
};
const savedState = () => ({ opening: { map: 'backlanes', profile: 'reader', position: { x: 8, y: 7 }, facts: { earned: true } }, demo: { opening: { map: 'backlanes', facts: {} }, profile: 'demo' }, oasisJourney: { campaign: { pages: ['already-earned-fixture-page'] } } });
const observedNetworkCalls = new WeakMap();
function request(path = door.path, source = current.sourceCohort, options = {}) {
  return new Request(baseURL + path, { ...options, headers: { [NATIVE_OFFLINE_SOURCE_HEADER]: source, ...options.headers } });
}
function transport(storage, extra = {}) {
  assert.equal(typeof recovery.createNativeOfflineIntegrationRecoveryTransport, 'function', 'A recovery transport must be exported');
  let calls = 0;
  const boundary = recovery.createNativeOfflineIntegrationRecoveryTransport({ catalog, storage, baseURL, sourceCohort: current.sourceCohort, network: () => { calls++; throw Error('Offline test network'); }, ...extra });
  observedNetworkCalls.set(boundary, () => calls);
  return boundary;
}
const noNetwork = boundary => assert.equal(observedNetworkCalls.get(boundary)(), 0, 'The request must stop before network fallback');
async function localResponse(url) {
  const path = new URL(url).pathname.slice(new URL(baseURL).pathname.length);
  assert(actualBytes.has(path), 'The test server serves real registered local media only');
  return new Response(actualBytes.get(path));
}
async function install(storage, edition, ids = []) {
  const manifest = await catalog.updateManifest(edition, savedState(), false, 'backlanes', ids);
  await createWorldContentPacksDownload({ storage, baseURL, fetch: localResponse, locks }).run(manifest);
  return manifest;
}
function download(storage, state = savedState(), extra = {}) {
  assert.equal(typeof recovery.createNativeOfflineIntegrationRecoveryDownload, 'function', 'A recovery download controller must be exported');
  return recovery.createNativeOfflineIntegrationRecoveryDownload({ catalog, storage, baseURL, sourceCohort: current.sourceCohort, getState: () => state, getDemo: () => false, network: localResponse, locks, ...extra });
}
async function withStorage(action) {
  const storage = worldContentPacksStorage(new IDBFactory());
  try { await action(storage); } finally { await storage.close(); }
}
async function bounded(promise) {
  let timer;
  try { return await Promise.race([promise, new Promise((_resolve, reject) => { timer = setTimeout(() => reject(Error('Abort did not settle the stream within 300ms')), 300); })]); }
  finally { clearTimeout(timer); }
}
test('exports the source recovery composition', () => {
  assert.equal(typeof recovery.createNativeOfflineIntegrationRecoveryTransport, 'function');
  assert.equal(typeof recovery.createNativeOfflineIntegrationRecoveryDownload, 'function');
});
test('cold offline empty storage refuses a known asset without network or installation claims', () => withStorage(async storage => {
  const before = await storage.read();
  const boundary = transport(storage);
  const response = await boundary.resolve(request(), { offline: true });
  assert.equal(response.status, 503);
  assert.equal(response.headers.get('X-Gogo-Native-Source'), null);
  assert.deepEqual(await storage.read(), before);
  noNetwork(boundary);
}));
test('cold offline serves exact bytes only after a real signed storage commit', () => withStorage(async storage => {
  await install(storage, current);
  const boundary = transport(storage);
  const response = await boundary.resolve(request(), { offline: true });
  assert.equal(response.status, 200);
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), actualBytes.get(door.path));
  assert.equal(response.headers.get('X-Gogo-Content-SHA256'), door.sha256);
  assert.equal(response.headers.get('X-Gogo-Native-Source'), current.sourceCohort);
  noNetwork(boundary);
}));
test('partly received pending bytes never become an offline completed response', () => withStorage(async storage => {
  const manifest = current.packs['recovery:fixture'];
  await storage.atomic(state => ({ state: worldContentPacksBegin(state, manifest) }));
  const bytes = actualBytes.get(door.path);
  await storage.atomic(state => ({ state: worldContentPacksProgress(state, manifest.id, manifest.version, door.path), put: [{ sha256: door.sha256, bytes: bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) }] }));
  const boundary = transport(storage);
  assert.equal((await boundary.resolve(request(), { offline: true })).status, 503);
  noNetwork(boundary);
  assert.equal((await storage.read()).packs[manifest.id].active, null);
}));
test('a damaged other asset prevents serving a pack whose completion metadata survived', () => withStorage(async storage => {
  await install(storage, current);
  const damaged = new Uint8Array(actualBytes.get(people.path)); damaged[10] ^= 1;
  await storage.atomic(state => ({ state, put: [{ sha256: people.sha256, bytes: damaged.buffer }] }));
  const boundary = transport(storage);
  assert.equal((await boundary.resolve(request(), { offline: true })).status, 503);
  noNetwork(boundary);
  assert.equal((await storage.read()).packs['recovery:fixture'].active.sourceCohort, current.sourceCohort);
}));
test('a damaged active edition falls back to the retained complete previous pack', () => withStorage(async storage => {
  const previous = await install(storage, current), active = await install(storage, current, ['mina']);
  const damaged = new Uint8Array(actualBytes.get(model.path)); damaged[10] ^= 1;
  await storage.atomic(state => ({ state, put: [{ sha256: model.sha256, bytes: damaged.buffer }] }));
  assert.notEqual(active.version, previous.version);
  const response = await transport(storage).resolve(request(), { offline: true });
  assert.equal(response.status, 200);
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), actualBytes.get(door.path));
  assert.equal((await storage.read()).packs[active.id].previous.version, previous.version);
}));
test('unknown paths, cohorts, methods, origins and encoded or queried requests never escape to network', () => withStorage(async storage => {
  const boundary = transport(storage);
  const before = await storage.read();
  const unknown = 'f'.repeat(64);
  for (const req of [request('assets/opening/unknown.png'), request(door.path, unknown), request('api/save'), request('auth/login'), request(door.path, current.sourceCohort, { method: 'POST' }), request(door.path + '?edition=1'), request('assets/opening/%77ord-bab.png'), new Request('https://another.invalid/gogo-arabic/' + door.path), new Request('https://example.invalid/other/' + door.path)]) {
    const response = await boundary.resolve(req);
    assert.equal(response.status, 503, req.url);
    assert.equal(response.headers.get('X-Gogo-Native-Source'), null);
  }
  assert.deepEqual(await storage.read(), before);
  noNetwork(boundary);
}));
test('failed asynchronous catalog admission cannot turn a raw source entry into an online capability', () => withStorage(async storage => {
  const denied = { ...catalog, resolve: async () => { throw Error('Source admission failed'); } };
  const boundary = transport(storage, { catalog: denied });
  assert.equal((await boundary.resolve(request())).status, 503);
  noNetwork(boundary);
  assert.deepEqual((await storage.read()).packs, {});
}));
test('online source transport remains bounded and does not write a completed pack', () => withStorage(async storage => {
  const before = await storage.read();
  const boundary = transport(storage, { network: localResponse });
  const response = await boundary.resolve(request());
  assert.equal(response.status, 200);
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), actualBytes.get(door.path));
  assert.deepEqual(await storage.read(), before);
}));
test('a new-source request never relabels the old same-path completed pack', () => withStorage(async storage => {
  await install(storage, current);
  assert.equal((await transport(storage).resolve(request(door.path, offered.sourceCohort), { offline: true })).status, 503);
  const response = await transport(storage, { network: localResponse }).resolve(request(door.path, offered.sourceCohort));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('X-Gogo-Native-Source'), offered.sourceCohort);
  assert.equal((await storage.read()).packs['recovery:fixture'].active.sourceCohort, current.sourceCohort);
}));
test('truncated, oversized, changed hash, wrong length and unavailable response bodies fail closed', () => withStorage(async storage => {
  const bytes = actualBytes.get(door.path), changed = Buffer.from(bytes); changed[10] ^= 1;
  for (const response of [new Response(bytes.subarray(1)), new Response(Buffer.concat([bytes, bytes.subarray(0, 1)])), new Response(changed), new Response(bytes, { headers: { 'Content-Length': bytes.length + 1 } }), new Response(bytes, { status: 503 })]) {
    const boundary = transport(storage, { network: async () => response });
    assert.equal((await boundary.resolve(request())).status, 503);
    assert.deepEqual((await storage.read()).packs, {});
  }
}));
test('aborting a stalled real ReadableStream cancels and settles without storing bytes', { timeout: 2000 }, () => withStorage(async storage => {
  let entered, cancelled = false;
  const waiting = new Promise(resolve => { entered = resolve; });
  const stream = new ReadableStream({ pull() { entered(); }, cancel() { cancelled = true; } }, { highWaterMark: 0 });
  const controller = new AbortController();
  const pending = transport(storage, { network: async () => new Response(stream) }).resolve(request(door.path, current.sourceCohort, { signal: controller.signal }));
  await waiting; controller.abort();
  assert.equal((await bounded(pending)).status, 503);
  assert.equal(cancelled, true);
  assert.deepEqual((await storage.read()).packs, {});
}));
test('an aborted pending fetch cancels a late real response body when it arrives', { timeout: 2000 }, () => withStorage(async storage => {
  let started, release, cancelled = false;
  const entered = new Promise(resolve => { started = resolve; });
  const late = new Promise(resolve => { release = resolve; });
  const controller = new AbortController();
  const boundary = transport(storage, { network: async () => { started(); return late; } });
  const pending = boundary.resolve(request(door.path, current.sourceCohort, { signal: controller.signal }));
  await entered; controller.abort();
  assert.equal((await bounded(pending)).status, 503);
  release(new Response(new ReadableStream({ cancel() { cancelled = true; } }, { highWaterMark: 0 })));
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(cancelled, true);
  assert.deepEqual((await storage.read()).packs, {});
}));
test('abort during signed completed-byte verification refuses the response and stops further reads', () => withStorage(async storage => {
  await install(storage, current);
  const controller = new AbortController(), original = storage.bytes.bind(storage);
  let reads = 0;
  storage.bytes = async hash => { reads++; const bytes = await original(hash); controller.abort(); return bytes; };
  const boundary = transport(storage);
  assert.equal((await boundary.resolve(request(door.path, current.sourceCohort, { signal: controller.signal }), { offline: true })).status, 503);
  assert.equal(reads, 1);
  noNetwork(boundary);
}));
test('recovery downloads commit the selected catalog pack while preserving both journey modes', () => withStorage(async storage => {
  const state = savedState(), before = structuredClone(state);
  const controller = download(storage, state);
  const result = await controller.run(current.sourceCohort, ['mina']);
  assert.equal(result.packs['recovery:fixture'].active.sourceCohort, current.sourceCohort);
  assert.equal(result.packs['recovery:fixture'].active.models[0].id, 'mina');
  assert.deepEqual(state, before);
  assert.equal(await catalog.completedPlace({ edition: current, storage, state, demo: false, map: 'backlanes' }), true);
}));
test('failed updates retain active and previous versions and both normal and demo state', () => withStorage(async storage => {
  const previous = await install(storage, current), active = await install(storage, current, ['mina']);
  const state = savedState(), before = structuredClone(state);
  const controller = download(storage, state, { network: async () => new Response('Unavailable', { status: 503 }) });
  await assert.rejects(controller.run(offered.sourceCohort));
  const snapshot = await storage.read();
  assert.equal(snapshot.packs[active.id].active.version, active.version);
  assert.equal(snapshot.packs[active.id].previous.version, previous.version);
  assert.equal(snapshot.packs[active.id].pending.phase, 'failed');
  assert.deepEqual(state, before);
}));
test('pausing a stalled update retains its resumable pending manifest and last usable packs', { timeout: 2000 }, () => withStorage(async storage => {
  const previous = await install(storage, current), active = await install(storage, current, ['mina']);
  const state = savedState(), before = structuredClone(state);
  let entered, cancelled = false;
  const waiting = new Promise(resolve => { entered = resolve; });
  const controller = download(storage, state, { network: async () => new Response(new ReadableStream({ pull() { entered(); }, cancel() { cancelled = true; } }, { highWaterMark: 0 })) });
  const pending = controller.run(offered.sourceCohort);
  await waiting; controller.pause(active.id);
  await assert.rejects(bounded(pending), error => error.message !== 'Abort did not settle the stream within 300ms');
  const snapshot = await storage.read();
  assert.equal(snapshot.packs[active.id].active.version, active.version);
  assert.equal(snapshot.packs[active.id].previous.version, previous.version);
  assert.equal(snapshot.packs[active.id].pending.phase, 'paused');
  assert.equal(cancelled, true);
  assert.deepEqual(state, before);
}));
test('resume reuses the exact pending manifest and commits it only after all real bytes arrive', () => withStorage(async storage => {
  await install(storage, current);
  const controller = download(storage, savedState(), { network: async () => new Response('Unavailable', { status: 503 }) });
  await assert.rejects(controller.run(offered.sourceCohort));
  const pending = (await storage.read()).packs['recovery:fixture'].pending.manifest;
  const result = await download(storage).resume('recovery:fixture');
  assert.equal(result.packs['recovery:fixture'].active.version, pending.version);
  assert.equal(result.packs['recovery:fixture'].pending, null);
}));
test('unearned normal access and unknown offered editions fail before download; demo access stays isolated', () => withStorage(async storage => {
  const state = savedState(); state.opening = { map: 'bedroom', facts: {} };
  const before = structuredClone(state);
  await assert.rejects(download(storage, state, { getMap: () => 'backlanes', network: () => assert.fail('No unearned request') }).run(current.sourceCohort));
  await assert.rejects(download(storage, state, { network: () => assert.fail('No unknown request') }).run('f'.repeat(64)));
  assert.deepEqual((await storage.read()).packs, {});
  const result = await download(storage, state, { getDemo: () => true }).run(current.sourceCohort);
  assert.equal(result.packs['recovery:fixture'].active.sourceCohort, current.sourceCohort);
  assert.deepEqual(state, before);
}));
test('resume rejects an unearned saved-place change while retaining pending and prior downloads', () => withStorage(async storage => {
  await install(storage, current);
  await assert.rejects(download(storage, savedState(), { network: async () => new Response('Unavailable', { status: 503 }) }).run(offered.sourceCohort));
  const state = { opening: { map: 'bedroom', facts: {} } }, before = await storage.read();
  await assert.rejects(download(storage, state, { getMap: () => 'backlanes', network: () => assert.fail('No unearned resume') }).resume('recovery:fixture'));
  assert.deepEqual(await storage.read(), before);
}));

// Genuine Node MessageChannel transfer and asynchronous events, without a browser worker claim.
function waitingScope(network) {
  const scope = new EventTarget();
  scope.registration = { scope: baseURL };
  scope.fetch = network;
  scope.indexedDB = new IDBFactory();
  const bridge = new MessageChannel();
  bridge.port2.onmessage = event => scope.dispatchEvent(new MessageEvent('message', { data: event.data, ports: event.ports }));
  return { scope, worker: bridge.port1, close() { bridge.port1.close(); bridge.port2.close(); } };
}
async function waiting(network = localResponse, action) {
  assert.equal(typeof channel.createNativeOfflineIntegrationRecoveryWaitingNetwork, 'function', 'A pinned waiting network must be exported');
  assert.equal(typeof channel.registerNativeOfflineIntegrationRecoveryWaitingWorker, 'function', 'A waiting byte receiver must be exported');
  const fixture = waitingScope(network), storage = worldContentPacksStorage(fixture.scope.indexedDB);
  const receiver = channel.registerNativeOfflineIntegrationRecoveryWaitingWorker(fixture.scope, { catalog, storage, baseURL, sourceCohort: offered.sourceCohort, timeoutMs: 500 });
  const networkThroughWaiting = channel.createNativeOfflineIntegrationRecoveryWaitingNetwork({ catalog, worker: fixture.worker, baseURL, expectedSourceCohort: offered.sourceCohort, timeoutMs: 500 });
  try { await action({ fixture, storage, receiver, networkThroughWaiting }); }
  finally { receiver.close(); fixture.close(); await storage.close(); }
}
test('the pinned waiting worker supplies verified new-source bytes through real MessageChannel transfer', () => waiting(localResponse, async ({ storage, networkThroughWaiting }) => {
  const response = await networkThroughWaiting(baseURL + book.path);
  assert.equal(response.status, 200);
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), actualBytes.get(book.path));
  assert.equal(response.headers.get('X-Gogo-Content-SHA256'), book.sha256);
  assert.equal(response.headers.get('X-Gogo-Native-Source'), offered.sourceCohort);
  assert.deepEqual((await storage.read()).packs, {});
}));
test('unknown waiting-source requests stop before any asynchronous message or network', () => waiting(() => assert.fail('Unknown byte requests must not reach waiting network'), async ({ fixture, networkThroughWaiting }) => {
  let messages = 0;
  const count = () => { messages++; }; fixture.scope.addEventListener('message', count);
  for (const [url, options] of [[baseURL + 'assets/opening/unknown.png', {}], [baseURL + book.path + '?edition=1', {}], ['https://another.invalid/' + book.path, {}], [baseURL + book.path, { method: 'POST' }], [baseURL + book.path, { headers: { [NATIVE_OFFLINE_SOURCE_HEADER]: current.sourceCohort } }]]) await assert.rejects(networkThroughWaiting(url, options));
  assert.equal(messages, 0);
  fixture.scope.removeEventListener('message', count);
}));
test('a raw waiting entry whose catalog admission fails sends no byte request', () => waiting(localResponse, async ({ fixture }) => {
  let messages = 0; const count = () => { messages++; }; fixture.scope.addEventListener('message', count);
  const denied = { ...catalog, resolve: async () => { throw Error('Source admission failed'); } };
  const network = channel.createNativeOfflineIntegrationRecoveryWaitingNetwork({ catalog: denied, worker: fixture.worker, baseURL, expectedSourceCohort: offered.sourceCohort, timeoutMs: 500 });
  try { await assert.rejects(network(baseURL + book.path)); assert.equal(messages, 0); }
  finally { fixture.scope.removeEventListener('message', count); }
}));
test('a valid new-source update succeeds through the waiting worker even when the old transport lacks its edition', () => waiting(localResponse, async ({ networkThroughWaiting }) => withStorage(async storage => {
  await install(storage, current);
  const { nativeOfflineIntegrationTransport } = await import('../src/services/nativeOfflineIntegrationTransport.js');
  let oldNetworkCalls = 0;
  const old = nativeOfflineIntegrationTransport({ baseURL, sourceCohort: current.sourceCohort, editions: [current], network: () => { oldNetworkCalls++; throw Error('Old source cannot fetch new edition'); } });
  assert.equal(old.select(request(book.path, offered.sourceCohort)), null);
  const state = savedState(), before = structuredClone(state);
  const result = await download(storage, state, { network: networkThroughWaiting }).run(offered.sourceCohort);
  assert.equal(result.packs['recovery:fixture'].active.sourceCohort, offered.sourceCohort);
  assert.equal(result.packs['recovery:fixture'].previous.sourceCohort, current.sourceCohort);
  assert.equal(oldNetworkCalls, 0);
  assert.deepEqual(state, before);
})));
test('requester abort cancels a stalled waiting-worker reader while preserving old completed packs', { timeout: 2000 }, () => {
  let entered, cancelled = false;
  const started = new Promise(resolve => { entered = resolve; });
  return waiting(async () => new Response(new ReadableStream({ pull() { entered(); }, cancel() { cancelled = true; } }, { highWaterMark: 0 })), async ({ networkThroughWaiting }) => withStorage(async storage => {
    const previous = await install(storage, current), active = await install(storage, current, ['mina']);
    const state = savedState(), before = structuredClone(state), controller = download(storage, state, { network: networkThroughWaiting });
    const pending = controller.run(offered.sourceCohort);
    await started; controller.pause(active.id);
    await assert.rejects(bounded(pending), error => error.name === 'AbortError');
    await new Promise(resolve => setImmediate(resolve));
    const snapshot = await storage.read();
    assert.equal(cancelled, true);
    assert.equal(snapshot.packs[active.id].active.version, active.version);
    assert.equal(snapshot.packs[active.id].previous.version, previous.version);
    assert.equal(snapshot.packs[active.id].pending.phase, 'paused');
    assert.deepEqual(state, before);
  }));
});
test('waiting-worker timeout is bounded and a later retry uses the retained real source', { timeout: 2000 }, () => waiting(localResponse, async ({ fixture }) => {
  const silent = new MessageChannel();
  const network = channel.createNativeOfflineIntegrationRecoveryWaitingNetwork({ catalog, worker: silent.port1, baseURL, expectedSourceCohort: offered.sourceCohort, timeoutMs: 25 });
  try { await assert.rejects(network(baseURL + book.path), /waiting|timed|unavailable/i); }
  finally { silent.port1.close(); silent.port2.close(); }
  const retry = channel.createNativeOfflineIntegrationRecoveryWaitingNetwork({ catalog, worker: fixture.worker, baseURL, expectedSourceCohort: offered.sourceCohort, timeoutMs: 500 });
  assert.equal((await retry(baseURL + book.path)).status, 200);
}));
test('a changed waiting reply hash cannot enter completed storage', () => waiting(localResponse, async ({ fixture }) => {
  const crossed = new MessageChannel();
  crossed.port2.onmessage = event => {
    const data = event.data, port = event.ports[0], bytes = actualBytes.get(book.path);
    port.postMessage({ ...data, type: 'NATIVE_OFFLINE_RECOVERY_BYTES_RESULT', status: 200, buffer: bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), sha256: 'f'.repeat(64) });
    port.close();
  };
  const network = channel.createNativeOfflineIntegrationRecoveryWaitingNetwork({ catalog, worker: crossed.port1, baseURL, expectedSourceCohort: offered.sourceCohort, timeoutMs: 500 });
  try { await assert.rejects(network(baseURL + book.path), /changed|match|reply/i); }
  finally { crossed.port1.close(); crossed.port2.close(); }
}));
test('one native recovery fetch listener rejects unknown queries before the frozen generic worker sees them', async () => {
  assert.equal(typeof workerRecovery.registerNativeOfflineIntegrationRecoveryWorker, 'function', 'A single selective recovery worker must be exported');
  const scope = new EventTarget(), events = [], nativeAdd = scope.addEventListener.bind(scope);
  scope.registration = { scope: baseURL }; scope.indexedDB = new IDBFactory(); scope.caches = {};
  scope.clients = { claim: async () => {} };
  let requests = 0;
  scope.fetch = async url => { requests++; return typeof url === 'string' ? localResponse(url) : new Response('unchanged ordinary API response'); };
  scope.addEventListener = (name, listener, options) => { events.push(name); nativeAdd(name, listener, options); };
  const registered = workerRecovery.registerNativeOfflineIntegrationRecoveryWorker(scope, { sourceCohort: current.sourceCohort, shellManifest: { schema: 1 } }, catalog);
  assert.equal(events.filter(name => name === 'fetch').length, 1);
  assert.deepEqual(events.filter(name => name !== 'message'), ['install', 'activate', 'fetch']);
  function fetchEvent(request) {
    const event = new Event('fetch'); let response;
    event.request = request; event.respondWith = promise => { assert.equal(response, undefined); response = promise; };
    scope.dispatchEvent(event); return response;
  }
  try {
    for (const req of [request('assets/opening/unknown.png'), request(door.path + '?edition=1'), request('api/save'), request(door.path, 'f'.repeat(64)), request(door.path, current.sourceCohort, { method: 'POST' })]) assert.equal((await fetchEvent(req)).status, 503);
    assert.equal(requests, 0);
    const response = await fetchEvent(request());
    assert.equal(response.status, 200);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), actualBytes.get(door.path));
    assert.equal(requests, 1);
    const ordinary = await fetchEvent(new Request(baseURL + 'api/save'));
    assert.equal(await ordinary.text(), 'unchanged ordinary API response');
    assert.equal(requests, 2);
  } finally { registered.waiting.close(); await registered.storage.close(); }
});
