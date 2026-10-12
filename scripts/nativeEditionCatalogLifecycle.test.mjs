// Local source contracts. No browser, service-worker installation or game build.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { webcrypto } from 'node:crypto';
import { test, after } from 'node:test';
import { IDBFactory } from 'fake-indexeddb';
import { build } from 'esbuild';
import { memoryGraph, resolver } from './continuingLifeNativeHostCompositionGraph.mjs';
import { createNativeWorkerEditionRegistration } from '../src/services/nativeWorkerEditionRegistration.js';
import { nativeRuntimeEditionIndex } from '../src/services/nativeRuntimeEditionIndex.js';
import { nativeRuntimeEditionCanEnter, nativeRuntimeEditionRevision } from '../src/services/nativeRuntimeEditionAccess.js';
import { worldContentPacksStableJSON as stable, worldContentPacksSHA, worldContentPacksVerifyManifest } from '../src/services/worldContentPacksManifest.js';
import { nativeOfflineIntegrationUpdateManifest } from '../src/services/nativeOfflineIntegrationActivation.js';

Object.defineProperty(globalThis, 'crypto', { value: webcrypto, configurable: true });
const ROOT = path.resolve(import.meta.dirname, '..');
const readJSON = async file => JSON.parse(await fs.readFile(path.join(ROOT, file)));
const runtime = await readJSON('.local/continuingLifeNativeHostComposition/root-preparations/root-life-native-source-20261012T173919Z/runtime-source.json');
const applied = await readJSON(runtime.applied.path);
const life = await readJSON(runtime.expandedIndex.path);
const lifeValidator = await memoryGraph('src/services/continuingLifeIntegrationIndex.js', { applied });
const lifeAccess = await memoryGraph('src/services/continuingLifeIntegrationAccess.js', { applied });
const lifeFinite = await memoryGraph('src/services/worldContentPacksManifest.js', { applied });
const lifeState = (await memoryGraph('src/services/worldContentPacksState.js', { applied })).module;
const { worldContentPacksFresh, worldContentPacksBegin, worldContentPacksProgress, worldContentPacksCommit } = lifeState;
const digest = edition => worldContentPacksSHA(new TextEncoder().encode(stable(edition)));
const rowFor = async (edition, validate, access, index = false) => ({
  [index ? 'index' : 'edition']: edition, sourceCohort: edition.sourceCohort,
  indexSHA256: await digest(edition), validate,
  canEnter: access.nativeRuntimeEditionCanEnter,
  revision: access.nativeRuntimeEditionRevision,
  verifyManifest: edition.continuingLifeIntegration ? lifeFinite.module.worldContentPacksVerifyManifest : worldContentPacksVerifyManifest,
});

// Before the successor exists, exercise the actual frozen legacy resolver body.
let createCatalog;
try {
  ({ createNativeRuntimeEditionCatalogLifecycle: createCatalog } = await import('../src/services/nativeRuntimeEditionCatalogLifecycle.js'));
} catch (error) {
  if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error;
  const source = await fs.readFile(path.join(ROOT, 'src/services/nativeOfflineIntegrationRegistration.js'), 'utf8');
  const resolver = source.slice(source.indexOf('async function editionFor(source)'), source.indexOf('const savedMap'));
  const result = await build({ stdin: { contents: `import {nativeRuntimeEditionManifest} from './src/services/nativeRuntimeEditionManifest.js';\nimport {nativeRuntimeEditionIndex} from './src/services/nativeRuntimeEditionIndex.js';\n${resolver}\nexport {editionFor};`, resolveDir: ROOT }, bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent' });
  const legacy = await import('data:text/javascript;base64,' + Buffer.from(result.outputFiles[0].contents).toString('base64'));
  createCatalog = async () => ({ resolve: source => legacy.editionFor(source).catch(error => { throw Error(error.message); }) });
}

test('the exact built Life241 cohort resolves for a waiting update', async () => {
  const row = await rowFor(life, lifeValidator.module.nativeRuntimeEditionIndex, lifeAccess.module);
  const catalog = await createCatalog([row]);
  const resolved = await catalog.resolve('97b9c50f079f4bbab3616bfe33d371b57431c3015d7839946d550093a585133c');
  assert.equal(resolved.maps.continuingLifehome.district, 'continuing-life:home-visits');
  assert.equal(resolved.atlas.filename, 'people-cohort-229-life.png');
  assert.equal(resolved.models.caUnderstood, undefined);
});

const state = map => ({ sourceFixtureOnly: true, opening: { profile: 'reader', map, facts: {} }, demo: { profile: 'reader', opening: { map, facts: {} } }, time: { totalGameMinutes: 12 }, oasisJourney: { campaign: { pages: [] } } });
let sharedLifeCatalog;
const lifeCatalog = async () => sharedLifeCatalog ??= createCatalog([await rowFor(life, lifeValidator.module.nativeRuntimeEditionIndex, lifeAccess.module)]);

test('a registered legacy index retains its exact identity and canonical model resolver', async () => {
  const original = await nativeRuntimeEditionIndex(await readJSON('src/services/nativeRuntimeEditionCurrent.json'));
  const catalog = await createCatalog([await rowFor(original, nativeRuntimeEditionIndex, { nativeRuntimeEditionCanEnter, nativeRuntimeEditionRevision }, true)]);
  assert.equal(catalog.resolve(original.sourceCohort), original);
  assert.equal(catalog.entries[0], original);
  assert.equal(original.models.caUnderstood, undefined);
  assert.equal(original.models.mhUnderstood.id, 'mhUnderstood');
  assert.throws(() => catalog.resolve('0'.repeat(64)), /no pinned native source/);
  const reused = await createCatalog([await rowFor(original, undefined, { nativeRuntimeEditionCanEnter, nativeRuntimeEditionRevision }, true)]);
  assert.equal(reused.resolve(original.sourceCohort), original);
});

test('freezing a relabelled old index cannot masquerade as a registered Ending300 edition', async () => {
  const corrupt = await readJSON('src/services/nativeRuntimeEditionCurrent.json');
  corrupt.id = 'palaceEnding300';
  Object.freeze(corrupt);
  await assert.rejects(createCatalog([await rowFor(corrupt, nativeRuntimeEditionIndex, { nativeRuntimeEditionCanEnter, nativeRuntimeEditionRevision }, true)]));
});

test('duplicate cohort declarations cannot select conflicting access rules', async () => {
  const row = await rowFor(life, lifeValidator.module.nativeRuntimeEditionIndex, lifeAccess.module);
  await assert.rejects(createCatalog([row, { ...row, canEnter: () => true }]), /Conflicting native source/);
});

test('an expanded index cannot use the old count validator or omit its explicit entrance rule', async () => {
  const row = await rowFor(life, nativeRuntimeEditionIndex, lifeAccess.module);
  await assert.rejects(createCatalog([row]), /counts changed/);
  await assert.rejects(createCatalog([{ ...row, validate: undefined }]), /exact supplied native index validator/);
  await assert.rejects(createCatalog([{ ...row, canEnter: undefined }]), /explicit access/);
});

test('same-count corrupted maps and canonical aliases still fail the exact Life validator', async () => {
  for (const change of [value => { value.maps.bedroom.width++; }, value => { value.models.caUnderstood = { ...value.models.mhUnderstood, id: 'caUnderstood' }; }]) {
    const corrupt = structuredClone(life);
    change(corrupt);
    await assert.rejects(createCatalog([await rowFor(corrupt, lifeValidator.module.nativeRuntimeEditionIndex, lifeAccess.module)]));
  }
});

test('the expanded entrance rule rejects an unearned normal saved home and preserves unlocked demo', async () => {
  const catalog = await lifeCatalog(), edition = catalog.resolve(life.sourceCohort), root = state('continuingLifehome');
  const before = stable(root);
  assert.equal(catalog.canEnter(edition, 'continuingLifehome', root, false), false);
  assert.equal(catalog.canEnter(edition, 'continuingLifehome', root, true), true);
  assert.equal(catalog.canEnter(edition, 'unregistered-home', root, true), false);
  assert.equal(stable(root), before);
  assert.throws(() => catalog.canEnter(structuredClone(edition), 'bedroom', root, true), /registered native index/);
});

test('the edition binds the newer finite media verifier and rejects a crossed source', async () => {
  const catalog = await lifeCatalog(), edition = catalog.resolve(life.sourceCohort);
  const pack = life.packs['continuing-life:home-visits'];
  assert.equal((await catalog.verifyManifest(edition, pack, pack.version)).assets.some(asset => asset.path.endsWith('/bayt.m4a')), true);
  await assert.rejects(catalog.verifyManifest(edition, { ...pack, sourceCohort: '0'.repeat(64) }, pack.version), /source cohort/);
});

test('waiting manifests retain exact life core bytes and only chosen current-place canonical models', async () => {
  const catalog = await lifeCatalog(), edition = catalog.resolve(life.sourceCohort), root = state('continuingLifehome');
  const manifest = await catalog.updateManifest(edition, root, true, 'continuingLifehome', ['clHomeQuestion', 'clHomeQuestion']);
  assert.deepEqual(manifest.models.map(value => value.id), ['clHomeQuestion']);
  assert.equal(manifest.assets.length, 100);
  assert.equal(manifest.bytes, 9022195);
  assert.equal(manifest.sourceCohort, '97b9c50f079f4bbab3616bfe33d371b57431c3015d7839946d550093a585133c');
  assert.equal(manifest.nativePeopleAtlas.filename, 'people-cohort-229-life.png');
  await assert.rejects(catalog.updateManifest(edition, root, false, 'continuingLifehome'), /saved place/);
  await assert.rejects(catalog.updateManifest(edition, root, true, 'continuingLifehome', ['caUnderstood']), /current-place teaching/);
});

test('legacy waiting manifests preserve the original signed manifest semantics', async () => {
  const raw = await readJSON('src/services/nativeRuntimeEditionCurrent.json');
  const catalog = await createCatalog([await rowFor(raw, nativeRuntimeEditionIndex, { nativeRuntimeEditionCanEnter, nativeRuntimeEditionRevision })]);
  const edition = catalog.resolve(raw.sourceCohort), root = state('bedroom');
  const manifest = await catalog.updateManifest(edition, root, false, 'bedroom', []);
  assert.equal(manifest.version, (await nativeOfflineIntegrationUpdateManifest(edition, root, false, 'bedroom')).version);
  assert.equal(manifest.nativePeopleAtlas.rows.length, 217);
  assert.equal(catalog.canEnter(edition, 'downstairs', { opening: { map: 'bedroom', facts: {} } }, false), false);
});

async function storedFixture(catalog, edition, map) {
  const manifest = await catalog.updateManifest(edition, state(map), true, map);
  const bytes = new Map();
  let snapshot = worldContentPacksBegin(worldContentPacksFresh(), manifest);
  for (const asset of manifest.assets) {
    const content = await fs.readFile(path.join(ROOT, '.local/continuingLifeNativeHostComposition/root-preparations/root-life-native-source-20261012T173919Z/site', asset.path));
    assert.equal(content.length, asset.bytes, asset.path);
    assert.equal(await worldContentPacksSHA(content), asset.sha256, asset.path);
    bytes.set(asset.sha256, content);
    snapshot = worldContentPacksProgress(snapshot, manifest.id, manifest.version, asset.path);
  }
  snapshot = worldContentPacksCommit(snapshot, manifest.id, manifest.version);
  return { manifest, bytes, snapshot, storage: { read: async () => structuredClone(snapshot), bytes: async hash => bytes.get(hash) } };
}

test('activation reads every stored byte and never mistakes pending metadata for a complete place', async () => {
  const catalog = await lifeCatalog(), edition = catalog.resolve(life.sourceCohort), root = state('continuingLifehome');
  const fixture = await storedFixture(catalog, edition, 'continuingLifehome');
  const input = { edition, storage: fixture.storage, state: root, demo: true, map: 'continuingLifehome' };
  assert.equal(await catalog.completedPlace(input), true);
  assert.equal(await catalog.completedPlace({ ...input, demo: false }), false);
  const hash = fixture.manifest.assets[0].sha256, valid = fixture.bytes.get(hash);
  fixture.bytes.set(hash, new Uint8Array(valid.length));
  assert.equal(await catalog.completedPlace(input), false);
  fixture.bytes.set(hash, valid);
  const pending = worldContentPacksBegin(worldContentPacksFresh(), fixture.manifest);
  assert.equal(await catalog.completedPlace({ ...input, storage: { ...fixture.storage, read: async () => pending } }), false);
});

test('a damaged active manifest can retain an independently verified previous edition', async () => {
  const catalog = await lifeCatalog(), edition = catalog.resolve(life.sourceCohort), root = state('continuingLifehome');
  const fixture = await storedFixture(catalog, edition, 'continuingLifehome');
  const pack = fixture.snapshot.packs[fixture.manifest.id];
  pack.previous = pack.active;
  pack.active = { ...pack.active, version: '0'.repeat(64) };
  assert.equal(await catalog.completedPlace({ edition, storage: fixture.storage, state: root, demo: true, map: 'continuingLifehome' }), true);
});

test('signed bytes stored under the saved-place key cannot claim another district identity', async () => {
  const catalog = await lifeCatalog(), edition = catalog.resolve(life.sourceCohort), fixture = await storedFixture(catalog, edition, 'continuingLifehome');
  const { version: ignored, ...body } = fixture.manifest;
  const wrong = { ...body, district: 'another:district', id: 'another:district:native', world: 'another-world' };
  const corrupt = { ...wrong, version: await worldContentPacksSHA(new TextEncoder().encode(stable(wrong))) };
  fixture.snapshot.packs[fixture.manifest.id].active = corrupt;
  assert.equal(await catalog.completedPlace({ edition, storage: fixture.storage, state: state('continuingLifehome'), demo: true, map: 'continuingLifehome' }), false);
});

const sourceGraphs = [];
async function newSourceGraph(entry) {
  const selected = await resolver({ applied });
  const own = new Map(['src/services/nativeRuntimeEditionCatalogLifecycleRegistration.js', 'src/services/nativeOfflineIntegrationRecovery.js', 'src/services/nativeOfflineIntegrationRecoveryChannel.js', 'src/services/nativeOfflineIntegrationRecoveryWorker.js'].map(file => [file, path.join(ROOT, file)]));
  const result = await build({ entryPoints: [path.join(ROOT, entry)], bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent', metafile: true, plugins: [{ name: 'actual-life-finite-api-for-new-source-test', setup(api) {
    api.onResolve({ filter: /^\./ }, async args => {
      const ownLogical = [...own].find(([, file]) => file === args.importer)?.[0];
      if (ownLogical) {
        const logical = path.posix.normalize(path.posix.join(path.posix.dirname(ownLogical), args.path));
        if (own.has(logical)) return { path: own.get(logical) };
        return { path: await selected.resolve(args.path, path.join(selected.baseRoot, ownLogical)) };
      }
      const file = await selected.resolve(args.path, args.importer);
      return file ? { path: file } : undefined;
    });
  } }] });
  const inputs = {};
  for (const file of Object.keys(result.metafile.inputs)) inputs[file] = await worldContentPacksSHA(await fs.readFile(path.join(ROOT, file)));
  sourceGraphs.push({ entry, inputs, memoryOnly: true, actualGameBuild: false });
  return import('data:text/javascript;base64,' + Buffer.from(result.outputFiles[0].contents).toString('base64'));
}

let createRegistration;
try {
  await fs.access(path.join(ROOT, 'src/services/nativeRuntimeEditionCatalogLifecycleRegistration.js'));
  ({ createNativeRuntimeEditionCatalogLifecycleRegistration: createRegistration } = await newSourceGraph('src/services/nativeRuntimeEditionCatalogLifecycleRegistration.js'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  const source = await fs.readFile(path.join(ROOT, 'src/services/nativeOfflineIntegrationRegistration.js'), 'utf8');
  const body = source.slice(source.indexOf('async function editionFor(source)'), source.indexOf('const savedMap'));
  const result = await build({ stdin: { contents: `import {nativeRuntimeEditionManifest} from './src/services/nativeRuntimeEditionManifest.js';\nimport {nativeRuntimeEditionIndex} from './src/services/nativeRuntimeEditionIndex.js';\n${body}\nexport {editionFor};`, resolveDir: ROOT }, bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent' });
  const { editionFor } = await import('data:text/javascript;base64,' + Buffer.from(result.outputFiles[0].contents).toString('base64'));
  createRegistration = options => {
    let registered;
    const registration = createNativeWorkerEditionRegistration({ ...options, beforeActivate: async expected => { await editionFor(expected.sourceCohort).catch(error => { throw Error(error.message); }); return false; }, onUpdate: value => { registered = value; } });
    return { install: () => registration, applyUpdate: registration.applyUpdate, waitingDownload: async () => { await editionFor((await registration.status(registered.waiting)).sourceCohort).catch(error => { throw Error(error.message); }); } };
  };
}

const recoveryChannel = await newSourceGraph('src/services/nativeOfflineIntegrationRecoveryChannel.js');
const BASE = 'https://native-source-fixture.invalid/';
function workerFixture(currentSource, waitingSource) {
  const serviceWorker = new EventTarget(), registration = new EventTarget(), win = new EventTarget();
  const count = { reloads: 0, skipWaiting: 0, waitingBytes: 0 };
  win.location = { origin: new URL(BASE).origin, reload: () => { count.reloads++; } };
  const shell = '1'.repeat(64);
  function worker(sourceCohort) {
    const value = new EventTarget();
    value.scriptURL = new URL('sw.js', BASE).href;
    value.postMessage = (message, ports) => {
      if (message.type === 'NATIVE_WORKER_EDITION_STATUS') ports[0].postMessage({ type: message.type, requestID: message.requestID, schema: 1, sourceCohort, shellVersion: shell });
      else if (message.type === 'SKIP_WAITING') { count.skipWaiting++; serviceWorker.controller = value; registration.waiting = null; serviceWorker.dispatchEvent(new Event('controllerchange')); }
      else { count.waitingBytes++; const event = new MessageEvent('message', { data: message, ports }); waitingScope.dispatchEvent(event); }
    };
    return value;
  }
  const waitingScope = new EventTarget();
  waitingScope.registration = { scope: BASE };
  serviceWorker.controller = worker(currentSource);
  registration.waiting = worker(waitingSource);
  serviceWorker.register = async () => registration;
  return { count, registration, serviceWorker, waitingScope, window: win, navigator: { serviceWorker }, worker };
}

async function updateFixture({ complete = false } = {}) {
  const current = await readJSON('src/services/nativeRuntimeEditionCurrent.json');
  const catalog = await createCatalog([await rowFor(current, nativeRuntimeEditionIndex, { nativeRuntimeEditionCanEnter, nativeRuntimeEditionRevision }), await rowFor(life, lifeValidator.module.nativeRuntimeEditionIndex, lifeAccess.module)]);
  const edition = catalog.resolve(life.sourceCohort), fixture = await storedFixture(catalog, edition, 'continuingLifehome');
  let snapshot = complete ? fixture.snapshot : worldContentPacksFresh();
  const savedBytes = new Map(complete ? fixture.bytes : []);
  const storage = { read: async () => structuredClone(snapshot), bytes: async hash => savedBytes.get(hash), atomic: async update => {
    const next = update(structuredClone(snapshot));
    for (const row of next.put || []) savedBytes.set(row.sha256, row.bytes);
    snapshot = next.state;
    return structuredClone(snapshot);
  } };
  let root = state('continuingLifehome');
  const fake = workerFixture(current.sourceCohort, life.sourceCohort), store = { getState: () => root };
  fake.waitingScope.fetch = async url => {
    const asset = fixture.manifest.assets.find(value => new URL(value.path, BASE).href === url);
    if (!asset) throw Error('The fixture has no generic network');
    return new Response(fixture.bytes.get(asset.sha256));
  };
  const receiver = recoveryChannel.registerNativeOfflineIntegrationRecoveryWaitingWorker(fake.waitingScope, { catalog, sourceCohort: life.sourceCohort, baseURL: BASE, storage });
  const host = createRegistration({ catalog, storage, store, IS_DEMO: true, sourceCohort: current.sourceCohort, baseURL: BASE, navigator: fake.navigator, window: fake.window, locks: { request: async (_name, _options, callback) => callback() } });
  await host.install(() => {}).register();
  return { catalog, edition, fixture, storage, fake, host, receiver, root: () => root, setRoot: value => { root = value; } };
}

test('a real completed Life241 waiting guard activates only its matching source and shell', async () => {
  const fixture = await updateFixture({ complete: true });
  try {
    const before = stable(fixture.root());
    assert.equal((await fixture.host.applyUpdate()).sourceCohort, '97b9c50f079f4bbab3616bfe33d371b57431c3015d7839946d550093a585133c');
    assert.equal(fixture.fake.count.skipWaiting, 1);
    assert.equal(fixture.fake.count.reloads, 1);
    assert.equal(stable(fixture.root()), before);
  } finally { fixture.host.close?.(); fixture.receiver.close(); }
});

test('the waiting downloader obtains offered bytes from the new worker when the current worker lacks that source', async () => {
  const fixture = await updateFixture();
  try {
    const download = await fixture.host.waitingDownload(() => {});
    assert.equal(download.manifest.sourceCohort, life.sourceCohort);
    const snapshot = await download.controller.run(download.manifest, { expectedVersion: download.manifest.version });
    assert.equal(snapshot.packs[download.manifest.id].active.version, download.manifest.version);
    assert.equal(fixture.fake.count.waitingBytes, 100);
    assert.equal(fixture.fake.count.skipWaiting, 0);
    assert.equal(fixture.fake.count.reloads, 0);
  } finally { fixture.host.close?.(); fixture.receiver.close(); }
});

test('replacing the actual waiting worker blocks a prepared downloader before any byte request', async () => {
  const fixture = await updateFixture();
  try {
    const download = await fixture.host.waitingDownload(() => {});
    fixture.fake.registration.waiting = fixture.fake.worker(life.sourceCohort);
    await assert.rejects(download.controller.run(download.manifest), /waiting edition changed/i);
    assert.equal(fixture.fake.count.waitingBytes, 0);
    assert.equal(Object.keys((await fixture.storage.read()).packs).length, 0);
  } finally { fixture.host.close?.(); fixture.receiver.close(); }
});

test('a changed saved pose during complete-byte validation cannot activate the waiting worker', async () => {
  const fixture = await updateFixture({ complete: true });
  try {
    const read = fixture.storage.read;
    fixture.storage.read = async () => {
      const result = await read();
      fixture.setRoot({ ...fixture.root(), demo: { ...fixture.root().demo, opening: { ...fixture.root().demo.opening, map: 'bedroom' } } });
      return result;
    };
    await assert.rejects(fixture.host.applyUpdate(), /Download the complete updated place/);
    assert.equal(fixture.fake.count.skipWaiting, 0);
    assert.equal(fixture.fake.count.reloads, 0);
  } finally { fixture.host.close(); fixture.receiver.close(); }
});

test('an unregistered waiting cohort cannot prepare a manifest or send activation', async () => {
  const fixture = await updateFixture();
  try {
    fixture.fake.registration.waiting = fixture.fake.worker('0'.repeat(64));
    await assert.rejects(fixture.host.waitingDownload(() => {}), /no pinned native source/);
    await assert.rejects(fixture.host.applyUpdate(), /no pinned native source/);
    assert.equal(fixture.fake.count.skipWaiting, 0);
    assert.equal(fixture.fake.count.waitingBytes, 0);
    assert.equal(Object.keys((await fixture.storage.read()).packs).length, 0);
  } finally { fixture.host.close(); fixture.receiver.close(); }
});

const shaFile = async file => worldContentPacksSHA(await fs.readFile(path.join(ROOT, file)));
const pinFile = async file => ({ path: file, sha256: await shaFile(file) });
const logicalInput = file => file.includes('/source/') ? file.slice(file.lastIndexOf('/source/') + 8) : file;
async function compositionRequest(name) {
  const sources = new Map();
  for (const graph of [lifeValidator, lifeAccess, lifeFinite]) for (const [file, sha256] of Object.entries(graph.inputs)) sources.set(logicalInput(file), { file: logicalInput(file), path: file, sha256 });
  const runtimeSources = [];
  for (const name of ['worldContentPacksManifest.js', 'worldContentPacksDownload.js', 'worldContentPacksStorage.js', 'worldContentPacksState.js', 'worldContentPacksOffline.js', 'worldContentPacksShell.js', 'worldContentPacksWorker.js', 'nativeOfflineIntegrationTransport.js']) {
    const file = 'src/services/' + name, selected = '.local/nativeOfflineIntegration/preparation12/current231/source/' + file;
    runtimeSources.push({ file, ...await pinFile(selected) });
  }
  for (const file of ['src/services/nativeWorkerEditionRegistration.js', 'src/services/nativeRuntimeEditionCatalogLifecycle.js', 'src/services/nativeRuntimeEditionCatalogLifecycleRegistration.js', 'src/services/nativeOfflineIntegrationRecovery.js', 'src/services/nativeOfflineIntegrationRecoveryChannel.js', 'src/services/nativeOfflineIntegrationRecoveryWorker.js']) runtimeSources.push({ file, ...await pinFile(file) });
  return { schema: 1, name, editions: [{ index: runtime.expandedIndex, validator: 'src/services/continuingLifeIntegrationIndex.js', access: 'src/services/continuingLifeIntegrationAccess.js', manifest: 'src/services/worldContentPacksManifest.js', sources: [...sources.values()] }], runtimeSources };
}
let compose;
try { ({ composeNativeEditionCatalogLifecycle: compose } = await import('./nativeEditionCatalogLifecycleCompose.mjs')); }
catch (error) { if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error; compose = async () => { throw Error('No composable edition source registry exists'); }; }

let sourceComposition;
test('the source recipe registers one native worker listener synchronously from the exact Life input rows', async () => {
  const request = await compositionRequest('source-case-' + process.pid);
  await fs.writeFile(path.join(ROOT, '.local/nativeEditionCatalogLifecycle/composition-request-' + process.pid + '.json'), JSON.stringify(request, null, 2) + '\n', { flag: 'wx' });
  const result = sourceComposition = await compose(request);
  assert.equal(result.editions[0].sourceCohort, '97b9c50f079f4bbab3616bfe33d371b57431c3015d7839946d550093a585133c');
  assert.equal(result.actualCompiled, false);
  assert.equal(result.sourceRows.some(row => row.file === 'src/services/nativeOfflineIntegrationRegistration.js'), true);
  assert.equal(result.sourceRows.some(row => row.file === 'src/services/nativeOfflineIntegrationWorker.js'), true);
  assert.equal(result.originalProducersChanged, false);
  const worker = await import(path.join(ROOT, result.worker.path));
  const built = await readJSON('.local/continuingLifeNativeHostComposition/root-preparations/root-life-native-source-20261012T173919Z/continuingLife-native-cohort.json');
  const shell = await readJSON(built.shellManifest.path);
  const handlers = new Map(); let calls = 0;
  const scope = { registration: { scope: BASE }, indexedDB: new IDBFactory(), caches: { open: async () => ({ match: async () => undefined }) }, fetch: async () => { calls++; throw Error('No generic source-fixture network'); }, clients: { claim: async () => {} }, addEventListener: (name, listener) => { const existing = handlers.get(name) || []; existing.push(listener); handlers.set(name, existing); }, removeEventListener: () => {} };
  const actual = worker.registerNativeOfflineIntegrationWorker(scope, { sourceCohort: life.sourceCohort, shellManifest: shell }, [life]);
  assert.equal(handlers.get('fetch').length, 1);
  let response;
  handlers.get('fetch')[0]({ request: new Request(new URL('assets/opening/unregistered.png', BASE)), respondWith: value => { response = value; } });
  assert.equal((await response).status, 503);
  assert.equal(calls, 0);
  actual.waiting.close();
});

test('the declared physical parent-index import keeps its exact frozen source binding', async () => {
  const request = await compositionRequest('parent-source-case-' + process.pid);
  const target = request.editions[0].sources.find(row => row.file === request.editions[0].validator);
  const alias = '.local/nativeEditionCatalogLifecycle/parent-index-fixture-' + process.pid + '.js';
  const relative = path.relative(path.dirname(path.join(ROOT, alias)), path.join(ROOT, target.path)).split(path.sep).join('/');
  await fs.writeFile(path.join(ROOT, alias), `export {nativeRuntimeEditionIndex} from ${JSON.stringify(relative.startsWith('.') ? relative : './' + relative)};\n`, { flag: 'wx' });
  const file = 'src/services/nativeRuntimeEditionCatalogLifecycleParentIndexFixture.js';
  request.editions[0].sources.push({ file, ...await pinFile(alias) });
  request.editions[0].validator = file;
  const result = await compose(request);
  assert.equal(result.editions[0].sourceCohort, '97b9c50f079f4bbab3616bfe33d371b57431c3015d7839946d550093a585133c');
  assert.equal(result.editions[0].sourceInputs.some(row => row.path === target.path && row.sha256 === target.sha256), true);
});

after(async () => {
  const file = process.env.NATIVE_EDITION_CATALOG_LIFECYCLE_PROOF;
  if (!file) return;
  const proof = { schema: 1, sourceOnly: true, actualTestProcessPID: process.pid, builtLifeIndex: runtime.expandedIndex, builtLifeSourceCohort: life.sourceCohort, exactLifeCallbackGraphs: [lifeValidator, lifeAccess, lifeFinite].map(({ module, ...graph }) => graph), newSourceGraphs: sourceGraphs, sourceComposition: sourceComposition?.receipt || null, knownLaterIndexesSupplied: false, actualGameBuilds: 0, browserLaunches: 0, actualInstalled: false, actualUpdateApplied: false, actualPlayerAcceptance: false, published: false };
  await fs.writeFile(path.join(ROOT, file), JSON.stringify(proof, null, 2) + '\n', { flag: 'wx' });
});
