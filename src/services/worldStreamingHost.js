import { createWorldStreamingBytes } from './worldStreamingBytes.js';
// Injection is explicit so an unapplied source fixture cannot accidentally become unlocked normal access.
export function createWorldStreamingHostBindings({ store, IS_DEMO, options, onStatus }) {
  for (const key of ['canEnter', 'selectManifest', 'projectionRevision'])
    if (typeof options?.[key] !== 'function')
      throw Error('Root streaming/access binding is missing: ' + key);
  if (!/^[a-f0-9]{64}$/.test(options.sourceCohort || ''))
    throw Error('Actual source cohort is required');
  const context = () => {
    const state = store.getState(),
      profile = (IS_DEMO ? state.demo?.profile : state.opening?.profile) || 'unassigned';
    return JSON.stringify({
      mode: IS_DEMO ? 'demo' : 'normal',
      profile,
      cohort: options.sourceCohort,
      revision: options.projectionRevision(state, IS_DEMO),
    });
  };
  return {
    sourceCohort: options.sourceCohort,
    limits: options.limits,
    context,
    canEnter: (id) => options.canEnter(id, store.getState(), { demo: IS_DEMO }),
    selectManifest: options.selectManifest,
    readBytes: createWorldStreamingBytes({
      storage: options.storage,
      baseURL: options.baseURL,
      network: options.network,
      offline: options.offline,
      sourceCohort: options.sourceCohort,
    }),
    onStatus,
  };
}
