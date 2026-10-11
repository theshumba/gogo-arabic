import { registerWorldContentPacksWorker } from './worldContentPacksWorker.js';
import { nativeOfflineIntegrationTransport } from './nativeOfflineIntegrationTransport.js';
// Preserve the frozen worker's shell/pack/IDB/review contracts. Install exactly one fetch handler.
export function registerNativeOfflineIntegrationWorker(scope, configuration, editions) {
  const transport = nativeOfflineIntegrationTransport({ baseURL: scope.registration.scope, sourceCohort: configuration.sourceCohort, editions, network: scope.fetch.bind(scope) });
  let fetchHandlers = 0;
  const wrapped = new Proxy(scope, { get(target, key) {
    if (key === 'addEventListener') return (name, listener, options) => {
      if (name !== 'fetch') return target.addEventListener(name, listener, options);
      if (++fetchHandlers !== 1) throw Error('Only one selective native fetch handler is allowed');
      return target.addEventListener(name, event => listener({ request: event.request, respondWith: value => event.respondWith(transport.resolve(event.request, value)) }), options);
    };
    const value = Reflect.get(target, key, target);
    return typeof value === 'function' ? value.bind(target) : value;
  } });
  const result = registerWorldContentPacksWorker(wrapped, configuration);
  if (fetchHandlers !== 1) throw Error('The frozen selective worker entry changed');
  return result;
}
