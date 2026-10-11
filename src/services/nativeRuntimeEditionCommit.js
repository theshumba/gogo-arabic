import { nativeRuntimeEditionRevision } from './nativeRuntimeEditionAccess.js';
export const NATIVE_RUNTIME_EDITION_COMMIT = 'nativeRuntimeEdition/commit';
export const NATIVE_RUNTIME_EDITION_PROBE = 'nativeRuntimeEdition/probe';
const SHA = /^[a-f0-9]{64}$/;
export function nativeRuntimeEditionRootReducer(root, editions, { demo: hostDemo }) {
  if (typeof hostDemo !== 'boolean') throw Error('Actual host mode is required');
  const cohorts = new Map(editions.map(e => [e.sourceCohort, new Set(Object.keys(e.maps))]));
  if (!cohorts.size || [...cohorts.keys()].some(k => !SHA.test(k))) throw Error('Exact installed native editions are required');
  return (state, action) => {
    if (action.type === NATIVE_RUNTIME_EDITION_PROBE) {
      if (!cohorts.has(action.payload?.sourceCohort)) throw Error('Native edition is not installed');
      return state; // No slice/counter/store added. Unsupported hosts return no acknowledgement.
    }
    if (action.type !== NATIVE_RUNTIME_EDITION_COMMIT) return root(state, action);
    const p = action.payload, demo = p?.mode === 'demo';
    if (!state || demo !== hostDemo || !['normal', 'demo'].includes(p?.mode) || !cohorts.get(p.sourceCohort)?.has(p.map)
      || p.expected !== nativeRuntimeEditionRevision(state, demo)) throw Error('Native commit context changed');
    const pose = p.position;
    if (!Number.isInteger(pose?.x) || !Number.isInteger(pose?.y) || !['up','down','left','right'].includes(pose?.dir)) throw Error('Invalid native pose');
    const actions = p.actions;
    const positionType = demo ? 'demo/setDemoOpeningPosition' : 'opening/setOpeningPosition';
    if (!Array.isArray(actions) || actions.length < 1 || actions.length > 2
      || actions.at(-1)?.type !== positionType
      || JSON.stringify(actions.at(-1).payload) !== JSON.stringify({map:p.map,position:pose})
      || (actions.length === 2 && (demo || actions[0]?.type !== 'oasisLife/startOasisLife'
          || !Number.isFinite(actions[0].payload) || actions[0].payload !== state.time?.totalGameMinutes)))
      throw Error('Only native life and mode-specific position effects are permitted');
    let next = state;
    // Redux assigns currentState only after this synchronous root call returns. An immutable
    // existing reducer throwing here leaves the original state, including the first effect, intact.
    for (const effect of actions) next = root(next, effect);
    const actual = demo ? next.demo?.opening : next.opening;
    if (actual?.map !== p.map || JSON.stringify(actual.position) !== JSON.stringify(pose)) throw Error('Existing pose reducer rejected the commit');
    if (demo && next.opening !== state.opening) throw Error('Demo cannot alter the normal opening save');
    if (!demo && next.demo !== state.demo) throw Error('Normal cannot alter the demo save');
    return next;
  };
}
export function nativeRuntimeEditionCommit(store, edition, demo, outcome, actions, expected, installed) {
  if (!installed) throw Error('Atomic native root binding has not been applied');
  store.dispatch({type:NATIVE_RUNTIME_EDITION_COMMIT,payload:{
    mode:demo?'demo':'normal', sourceCohort:edition.sourceCohort, expected,
    map:outcome.map, position:outcome.position, actions,
  }});
}
