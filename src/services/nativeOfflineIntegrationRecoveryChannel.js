import { nativeOfflineIntegrationTransport, NATIVE_OFFLINE_SOURCE_HEADER } from './nativeOfflineIntegrationTransport.js';
import { createNativeOfflineIntegrationRecoveryTransport } from './nativeOfflineIntegrationRecovery.js';
import { worldContentPacksSHA, worldContentPacksURL } from './worldContentPacksManifest.js';
import { worldContentPacksStorage } from './worldContentPacksStorage.js';

const REQUEST = 'NATIVE_OFFLINE_RECOVERY_BYTES', RESULT = 'NATIVE_OFFLINE_RECOVERY_BYTES_RESULT', ABORT = 'NATIVE_OFFLINE_RECOVERY_ABORT';
const interrupted = () => new DOMException('Download paused', 'AbortError');
function deadline(value) {
  if (!Number.isSafeInteger(value) || value < 1 || value > 30000) throw Error('A bounded native waiting deadline is required');
  return value;
}
function selection(catalog, baseURL, sourceCohort) {
  return nativeOfflineIntegrationTransport({ baseURL, sourceCohort, editions: catalog.entries, network: () => { throw Error('Waiting selection cannot fetch'); } }).select;
}

// The caller supplies the actual waiting worker after matching its status to a validated
// catalog entry. Ordinary current-controller fetch is never used for this capability.
export function createNativeOfflineIntegrationRecoveryWaitingNetwork({ catalog, worker, baseURL, expectedSourceCohort, MessageChannel: Channel = globalThis.MessageChannel, timeoutMs = 15000 }) {
  if (!worker?.postMessage || !Channel) throw Error('The actual pinned waiting worker and message channel are required');
  deadline(timeoutMs);
  const select = selection(catalog, baseURL, expectedSourceCohort);
  return async (url, options = {}) => {
    const headers = new Headers(options.headers);
    const requested = headers.get(NATIVE_OFFLINE_SOURCE_HEADER);
    if (requested && requested !== expectedSourceCohort) throw Error('Waiting source changed');
    headers.set(NATIVE_OFFLINE_SOURCE_HEADER, expectedSourceCohort);
    const request = new Request(url, { ...options, headers });
    const selected = select(request);
    if (!selected || selected.requested !== expectedSourceCohort) throw Error('Unknown waiting-source byte request');
    const edition = await catalog.resolve(expectedSourceCohort);
    if (!catalog.entries.includes(edition) || edition.sourceCohort !== expectedSourceCohort) throw Error('Unknown admitted waiting source');
    if (request.signal.aborted) throw interrupted();
    const asset = selected.asset, requestID = crypto.randomUUID();
    return new Promise((resolve, reject) => {
      const { port1, port2 } = new Channel();
      let settled = false, timer;
      const close = () => { clearTimeout(timer); request.signal.removeEventListener('abort', abort); port1.onmessage = null; port1.onmessageerror = null; port1.close(); port2.close(); };
      const finish = (error, response) => { if (settled) return; settled = true; close(); error ? reject(error) : resolve(response); };
      const stop = error => {
        try { port1.postMessage({ type: ABORT, schema: 1, requestID, sourceCohort: expectedSourceCohort }); } catch { /* The channel may already have closed. */ }
        finish(error);
      };
      const abort = () => stop(interrupted());
      request.signal.addEventListener('abort', abort, { once: true });
      port1.onmessageerror = () => stop(Error('Waiting byte reply could not be read'));
      port1.onmessage = async event => {
        if (settled) return;
        const reply = event.data;
        try {
          if (reply?.type !== RESULT || reply.schema !== 1 || reply.requestID !== requestID || reply.sourceCohort !== expectedSourceCohort || reply.path !== asset.path || reply.sha256 !== asset.sha256 || reply.bytes !== asset.bytes) throw Error('Waiting byte reply changed');
          if (reply.status !== 200 || !(reply.buffer instanceof ArrayBuffer) || reply.buffer.byteLength !== asset.bytes || await worldContentPacksSHA(reply.buffer) !== asset.sha256) throw Error('Waiting bytes unavailable or do not match this edition');
          if (request.signal.aborted) throw interrupted();
          finish(null, new Response(reply.buffer, { headers: { 'Content-Type': reply.contentType || 'application/octet-stream', 'Cache-Control': 'no-store', 'X-Gogo-Content-SHA256': asset.sha256, 'X-Gogo-Native-Source': expectedSourceCohort } }));
        } catch (error) { stop(error); }
      };
      timer = setTimeout(() => stop(Error('The pinned waiting worker timed out')), timeoutMs);
      try { worker.postMessage({ type: REQUEST, schema: 1, requestID, sourceCohort: expectedSourceCohort, path: asset.path, sha256: asset.sha256, bytes: asset.bytes }, [port2]); }
      catch (error) { finish(error); }
      if (request.signal.aborted) abort();
    });
  };
}

export function registerNativeOfflineIntegrationRecoveryWaitingWorker(scope, { catalog, sourceCohort, baseURL = scope.registration.scope, storage = worldContentPacksStorage(scope.indexedDB), timeoutMs = 15000 }) {
  deadline(timeoutMs);
  const transport = createNativeOfflineIntegrationRecoveryTransport({ catalog, storage, baseURL, sourceCohort, network: scope.fetch.bind(scope) });
  const active = new Map();
  const listener = event => {
    const request = event.data;
    if (request?.type !== REQUEST) return;
    const port = event.ports?.length === 1 ? event.ports[0] : null;
    if (!port) return;
    let selected;
    try {
      if (request.schema !== 1 || !/^[a-zA-Z0-9-]{1,128}$/.test(request.requestID || '') || request.sourceCohort !== sourceCohort) throw Error('Unknown waiting source');
      selected = transport.select(new Request(worldContentPacksURL(request.path, baseURL), { headers: { [NATIVE_OFFLINE_SOURCE_HEADER]: sourceCohort } }));
      if (!selected || selected.asset.sha256 !== request.sha256 || selected.asset.bytes !== request.bytes) throw Error('Unknown waiting bytes');
    } catch {
      port.postMessage({ type: RESULT, schema: 1, requestID: request.requestID, sourceCohort, path: request.path, sha256: request.sha256, bytes: request.bytes, status: 503 });
      port.close(); return;
    }
    const controller = new AbortController();
    active.set(port, controller);
    port.onmessage = message => {
      if (message.data?.type === ABORT && message.data.schema === 1 && message.data.requestID === request.requestID && message.data.sourceCohort === sourceCohort) controller.abort();
    };
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const work = (async () => {
      const response = await transport.resolve(new Request(worldContentPacksURL(selected.asset.path, baseURL), { signal: controller.signal, headers: { [NATIVE_OFFLINE_SOURCE_HEADER]: sourceCohort } }));
      const reply = { type: RESULT, schema: 1, requestID: request.requestID, sourceCohort, path: selected.asset.path, sha256: selected.asset.sha256, bytes: selected.asset.bytes, status: 503 };
      if (response.status === 200 && !controller.signal.aborted) {
        const buffer = await response.arrayBuffer();
        if (buffer.byteLength === selected.asset.bytes && await worldContentPacksSHA(buffer) === selected.asset.sha256 && !controller.signal.aborted) { reply.status = 200; reply.buffer = buffer; reply.contentType = response.headers.get('Content-Type'); }
      }
      port.postMessage(reply, reply.buffer ? [reply.buffer] : []);
    })().catch(() => {
      try { port.postMessage({ type: RESULT, schema: 1, requestID: request.requestID, sourceCohort, path: selected.asset.path, sha256: selected.asset.sha256, bytes: selected.asset.bytes, status: 503 }); } catch { /* The requester can already have cancelled. */ }
    }).finally(() => { clearTimeout(timer); active.delete(port); port.onmessage = null; port.close(); });
    event.waitUntil?.(work);
  };
  scope.addEventListener('message', listener);
  return { close() { scope.removeEventListener('message', listener); for (const [port, controller] of active) { controller.abort(); port.close(); } active.clear(); } };
}
