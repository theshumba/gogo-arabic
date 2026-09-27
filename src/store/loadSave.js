/**
 * Loading a save slot or backup file replaces the saved slices in one step.
 * Slices missing from the save (transient ones such as ui) keep their live value, and nested
 * redux-persist slices keep their live `_persist` bookkeeping so persistence carries on normally.
 */
export const LOAD_SAVE = 'save/load';

export const loadSave = (data) => ({ type: LOAD_SAVE, payload: data });

export const withLoadSave = (reducer) => (state, action) => {
  if (action.type !== LOAD_SAVE || !state) return reducer(state, action);
  const next = { ...state };
  for (const [key, value] of Object.entries(action.payload || {})) {
    if (key === '_persist' || !(key in state)) continue;
    const liveMeta = state[key]?._persist;
    next[key] = liveMeta ? { ...value, _persist: liveMeta } : value;
  }
  return reducer(next, { type: `${LOAD_SAVE}/applied` });
};
