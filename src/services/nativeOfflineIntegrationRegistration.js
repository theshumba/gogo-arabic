import { createNativeWorkerEditionRegistration } from './nativeWorkerEditionRegistration.js';
import { nativeRuntimeEditionManifest } from './nativeRuntimeEditionManifest.js';
import { nativeRuntimeEditionIndex } from './nativeRuntimeEditionIndex.js';
import { worldContentPacksStorage } from './worldContentPacksStorage.js';
import { nativeOfflineIntegrationCompletedPlace, nativeOfflineIntegrationUpdateManifest } from './nativeOfflineIntegrationActivation.js';
import { nativeOfflineIntegrationNetwork } from './nativeOfflineIntegrationTransport.js';
import { createWorldContentPacksDownload } from './worldContentPacksDownload.js';
import { store, nativeRuntimeEditionAtomicInstalled } from '../store/store.js';
import { IS_DEMO } from './playMode.js';
let registration = null, waiting = null, listeners = [], storage = null;
async function editionFor(source) {
  for (const id of ['current231', 'futureBoatyard237']) {
    const value = await nativeRuntimeEditionManifest(id);
    if (value.sourceCohort === source) return nativeRuntimeEditionIndex(value);
  }
  throw Error('This offline update has no pinned native source');
}
const savedMap = () => (IS_DEMO ? store.getState().demo?.opening : store.getState().opening)?.map;
export function installNativeOfflineIntegration(onUpdate) {
  if (registration) return registration;
  const baseURL = new URL(import.meta.env.BASE_URL, window.location.href).href;
  storage ??= worldContentPacksStorage();
  const open = () => {
    registration = createNativeWorkerEditionRegistration({ baseURL, sourceCohort: nativeRuntimeEditionAtomicInstalled,
      beforeActivate: async expected => nativeOfflineIntegrationCompletedPlace({ edition: await editionFor(expected.sourceCohort), storage, state: store.getState(), demo: IS_DEMO, map: savedMap() }),
      onUpdate: value => { waiting = value; onUpdate(); }, onError: error => window.dispatchEvent(new CustomEvent('native-offline-error', { detail: error.message })) });
    registration.register().catch(() => {});
  };
  open();
  const hide = () => { registration?.close(); registration = null; waiting = null; };
  const show = event => { if (event.persisted && !registration) open(); };
  window.addEventListener('pagehide', hide); window.addEventListener('pageshow', show);
  listeners = [() => window.removeEventListener('pagehide', hide), () => window.removeEventListener('pageshow', show)];
  return registration;
}
export function closeNativeOfflineIntegration() { registration?.close(); registration = null; waiting = null; for (const close of listeners.splice(0)) close(); }
export const nativeOfflineIntegrationCurrent = () => registration?.current() || Promise.reject(Error('Selective offline controller is not ready'));
export const nativeOfflineIntegrationApplyUpdate = () => registration?.applyUpdate() || Promise.reject(Error('No matching offline update is ready'));
export async function nativeOfflineIntegrationWaitingDownload(onChange) {
  if (!waiting?.waiting || !registration) throw Error('No pinned offline update is waiting');
  const status = await registration.status(waiting.waiting), edition = await editionFor(status.sourceCohort), map = savedMap();
  const manifest = await nativeOfflineIntegrationUpdateManifest(edition, store.getState(), IS_DEMO, map);
  return { manifest, controller: createWorldContentPacksDownload({ storage, baseURL: new URL(import.meta.env.BASE_URL, window.location.href).href, fetch: nativeOfflineIntegrationNetwork(edition.sourceCohort), onChange, isPackInUse: () => true }) };
}
