import { nativeRuntimeEditionRevision } from './continuingLifeIntegrationAccess.js';
export const NATIVE_RUNTIME_EDITION_COMMIT = 'nativeRuntimeEdition/commit';
const SHA = /^[a-f0-9]{64}$/;
// One synchronous, ephemeral acknowledgement per owned dispatch, never saved learning/state.
const acknowledgements = new WeakMap();
export function nativeRuntimeEditionRootReducer(root, editions, { demo: hostDemo }) {
  if (typeof hostDemo !== 'boolean') throw Error('Actual host mode is required');
  const cohorts = new Map(editions.map(e => [e.sourceCohort, new Map(Object.entries(e.maps))]));
  if (!cohorts.size || [...cohorts.keys()].some(k => !SHA.test(k))) throw Error('Exact installed native editions are required');
  return (state, action) => {
    if (action.type !== NATIVE_RUNTIME_EDITION_COMMIT) return root(state, action);
    const p = action.payload, demo = p?.mode === 'demo';
    if (!state || demo !== hostDemo || !['normal', 'demo'].includes(p?.mode) || !cohorts.get(p.sourceCohort)?.has(p.map)
      || p.expected !== nativeRuntimeEditionRevision(state, demo)) throw Error('Native commit context changed');
    const pose = p.position, bounds = cohorts.get(p.sourceCohort).get(p.map);
    if (pose?.x < 0 || pose?.y < 0 || pose?.x >= bounds.width || pose?.y >= bounds.height || !Number.isInteger(pose?.x) || !Number.isInteger(pose?.y) || !['up','down','left','right'].includes(pose?.dir)) throw Error('Invalid native pose');
    const actions = p.actions;
    const positionType = demo ? 'demo/setDemoOpeningPosition' : 'opening/setOpeningPosition';
    if (!Array.isArray(actions) || actions.length < 1 || actions.length > 2
      || actions.at(-1)?.type !== positionType
      || JSON.stringify(actions.at(-1).payload) !== JSON.stringify({map:p.map,position:pose})
      || (actions.length === 2 && (actions[0]?.type !== 'oasisLife/startOasisLife'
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
    acknowledgements.set(action,{next});
    return next;
  };
}
export function nativeRuntimeEditionCommit(store, edition, demo, outcome, actions, expected, installed) {
  if (installed !== edition.sourceCohort) throw Error('Atomic native root binding has not been applied');
  const action={type:NATIVE_RUNTIME_EDITION_COMMIT,payload:{
    mode:demo?'demo':'normal', sourceCohort:edition.sourceCohort, expected,
    map:outcome.map, position:outcome.position, actions,
  }};
  let observerError=null;
  try{store.dispatch(action);}catch(error){observerError=error;}
  const receipt=acknowledgements.get(action);acknowledgements.delete(action);
  // Redux observers/middleware can throw after currentState was assigned. An acknowledged
  // exact slice result remains committed; the gate must not roll back its already saved pose.
  const current=store.getState();
  if(!receipt||Object.keys(receipt.next).some(key=>current[key]!==receipt.next[key]))
    throw observerError||Error('Atomic native root did not acknowledge the exact slice result');
  return {observerError};
}
