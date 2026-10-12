import { registerWorldContentPacksWorker } from './worldContentPacksWorker.js';
import { NATIVE_OFFLINE_SOURCE_HEADER } from './nativeOfflineIntegrationTransport.js';
import { createNativeOfflineIntegrationRecoveryTransport } from './nativeOfflineIntegrationRecovery.js';
import { registerNativeOfflineIntegrationRecoveryWaitingWorker } from './nativeOfflineIntegrationRecoveryChannel.js';

// Native requests are intercepted before the immutable worker can start any generic fetch.
// Its original shell/install/activate and non-native routes retain exactly one fetch handler.
export function registerNativeOfflineIntegrationRecoveryWorker(scope, configuration, catalog) {
  const baseURL = scope.registration.scope;
  let transport;
  let fetchHandlers = 0;
  const wrapped = new Proxy(scope, { get(target, key) {
    if (key === 'addEventListener') return (name, listener, options) => {
      if (name !== 'fetch') return target.addEventListener(name, listener, options);
      if (++fetchHandlers !== 1) throw Error('Only one selective native recovery fetch handler is allowed');
      return target.addEventListener(name, event => {
        const request = event.request, url = new URL(request.url);
        if (request.headers.has(NATIVE_OFFLINE_SOURCE_HEADER) || url.pathname.includes('/assets/opening/')) event.respondWith(transport.resolve(request));
        else listener(event);
      }, options);
    };
    const value = Reflect.get(target, key, target);
    return typeof value === 'function' ? value.bind(target) : value;
  } });
  const result = registerWorldContentPacksWorker(wrapped, configuration);
  if (fetchHandlers !== 1) throw Error('The original selective worker entry changed');
  transport = createNativeOfflineIntegrationRecoveryTransport({ catalog, storage: result.storage, baseURL, sourceCohort: configuration.sourceCohort, network: scope.fetch.bind(scope) });
  const waiting = registerNativeOfflineIntegrationRecoveryWaitingWorker(scope, { catalog, sourceCohort: configuration.sourceCohort, baseURL, storage: result.storage });
  return { ...result, waiting };
}
