import { createNativeWorkerEditionRegistration } from './nativeWorkerEditionRegistration.js';
import { createNativeOfflineIntegrationRecoveryDownload } from './nativeOfflineIntegrationRecovery.js';
import { createNativeOfflineIntegrationRecoveryWaitingNetwork } from './nativeOfflineIntegrationRecoveryChannel.js';
import { worldContentPacksStableJSON as stable } from './worldContentPacksManifest.js';

// Same existing update controls and worker registration, with explicit supplied edition rules.
export function createNativeRuntimeEditionCatalogLifecycleRegistration({
  catalog, storage, store, IS_DEMO: demo, sourceCohort, baseURL, locks,
  navigator: nav = globalThis.navigator, window: win = globalThis.window,
  MessageChannel: Channel = globalThis.MessageChannel,
  createDownload = createNativeOfflineIntegrationRecoveryDownload,
  createWaitingNetwork = createNativeOfflineIntegrationRecoveryWaitingNetwork,
  onError = error => win?.dispatchEvent(new CustomEvent('native-offline-error', { detail: error.message })),
}) {
  if (typeof demo !== 'boolean' || !store?.getState || !storage?.read
    || !catalog?.completedPlace || !catalog?.updateManifest || !catalog?.revision
    || typeof createDownload !== 'function' || typeof createWaitingNetwork !== 'function') throw Error('The actual native catalog, save, mode and offered download capability are required');
  catalog.resolve(sourceCohort);
  let registration = null, waiting = null, epoch = 0, notify = () => {}, listening = false;
  const downloads = new Set();
  const savedMap = state => (demo ? state.demo?.opening : state.opening)?.map;
  const snapshot = edition => {
    const state = store.getState(), map = savedMap(state);
    return { state, map, revision: catalog.revision(edition, state, demo) };
  };
  const unchanged = (edition, before) => savedMap(store.getState()) === before.map
    && catalog.revision(edition, store.getState(), demo) === before.revision;
  const active = () => {
    if (!registration) throw Error('Selective offline controller is not ready');
    return registration;
  };
  function hide() {
    epoch++;
    for (const download of downloads) download.controller.pause(download.manifest.id);
    downloads.clear();
    registration?.close();
    registration = null; waiting = null;
  }
  const show = event => { if (event.persisted && !registration) open(); };
  function open() {
    const ownEpoch = epoch;
    registration = createNativeWorkerEditionRegistration({ baseURL, sourceCohort, navigator: nav, window: win, MessageChannel: Channel,
      beforeActivate: async expected => {
        const edition = catalog.resolve(expected.sourceCohort), before = snapshot(edition);
        const complete = await catalog.completedPlace({ edition, storage, state: before.state, demo, map: before.map });
        return ownEpoch === epoch && complete === true && unchanged(edition, before);
      },
      onUpdate: value => { if (ownEpoch === epoch) { waiting = value; notify(); } }, onError });
    registration.register().catch(() => {});
    return registration;
  }
  function install(onUpdate = () => {}) {
    if (typeof onUpdate !== 'function') throw Error('The update control callback is required');
    notify = onUpdate;
    if (!listening) { win.addEventListener('pagehide', hide); win.addEventListener('pageshow', show); listening = true; }
    return registration || open();
  }
  async function waitingDownload(onChange, ids = []) {
    const own = active(), worker = waiting?.waiting, ownEpoch = epoch;
    if (!worker) throw Error('No pinned offline update is waiting');
    const status = await own.status(worker), edition = catalog.resolve(status.sourceCohort);
    async function ensureWaiting() {
      if (ownEpoch !== epoch || registration !== own || waiting?.waiting !== worker) throw Error('The waiting edition changed; keep the current saved place');
      const actual = await own.status(worker);
      if (ownEpoch !== epoch || registration !== own || waiting?.waiting !== worker
        || actual.sourceCohort !== status.sourceCohort || actual.shellVersion !== status.shellVersion) throw Error('The waiting edition changed; keep the current saved place');
    }
    const before = snapshot(edition);
    let manifest = await catalog.updateManifest(edition, before.state, demo, before.map, ids);
    const pending = (await storage.read()).packs[manifest.id]?.pending?.manifest;
    if (pending?.sourceCohort === edition.sourceCohort) {
      const resumed = await catalog.updateManifest(edition, before.state, demo, before.map, pending.models.map(row => row.id));
      if (stable(resumed) !== stable(pending)) throw Error('The pending edition is outside the actual saved place');
      manifest = resumed;
    }
    if (!unchanged(edition, before)) throw Error('The saved place changed; prepare its updated download again');
    await ensureWaiting();
    const chosen = manifest.models.map(row => row.id);
    const savedPlace = () => {
      const next = snapshot(edition);
      if (next.map !== before.map || !catalog.canEnter(edition, next.map, next.state, demo)) throw Error('The saved place changed; prepare its updated download again');
      return next;
    };
    const offered = createWaitingNetwork({ catalog, worker, baseURL, expectedSourceCohort: edition.sourceCohort, MessageChannel: Channel });
    const network = async (url, options = {}) => {
      if (options.signal?.aborted) throw new DOMException('Download paused', 'AbortError');
      savedPlace(); await ensureWaiting();
      const response = await offered(url, options);
      savedPlace(); await ensureWaiting();
      if (options.signal?.aborted) throw new DOMException('Download paused', 'AbortError');
      return response;
    };
    const controller = createDownload({ catalog, storage, baseURL, sourceCohort: edition.sourceCohort, getState: store.getState,
      getDemo: () => demo, getMap: savedMap, network, locks, onChange, isPackInUse: () => true });
    const guard = async supplied => {
      await ensureWaiting();
      const next = savedPlace(), expected = await catalog.updateManifest(edition, next.state, demo, next.map, chosen);
      if (!unchanged(edition, next) || stable(expected) !== stable(manifest)
        || supplied && stable(supplied) !== stable(expected)) throw Error('The updated download differs from the actual saved place');
      await ensureWaiting();
    };
    const run = async (supplied, options = {}) => {
      if (options.expectedVersion && options.expectedVersion !== manifest.version) throw Error('The requested update version changed');
      await guard(supplied);
      return controller.run(edition.sourceCohort, chosen);
    };
    const controls = { run, retry: run, resume: async id => {
      if (id !== manifest.id) throw Error('Resume the actual updated saved place only');
      const pending = (await storage.read()).packs[id]?.pending?.manifest;
      if (!pending || pending.sourceCohort !== edition.sourceCohort || stable(pending) !== stable(manifest)) throw Error('The pending updated place changed');
      await guard(pending);
      return controller.resume(id);
    }, pause: id => controller.pause(id), cancel: id => controller.cancel(id), read: () => controller.read(), hasJob: id => controller.hasJob(id) };
    const result = { manifest, controller: controls };
    downloads.add(result);
    return result;
  }
  return { install, close() {
    hide();
    if (listening) { win.removeEventListener('pagehide', hide); win.removeEventListener('pageshow', show); listening = false; }
  }, current: () => active().current(), applyUpdate: () => active().applyUpdate(), waitingDownload };
}
