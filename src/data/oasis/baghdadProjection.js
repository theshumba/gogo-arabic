import { BAGHDAD_SPACES } from './baghdadPlaces.js';
// No prop is added to the player's hands. Working objects stay on their named supports.
export function projectBaghdadMap(map, state) {
  if (!BAGHDAD_SPACES[map?.id] || !state) return map;
  const hidden = id => id === 'baghdad-corrected-copy' && !state.work.corrected;
  return {
    ...map,
    sprites: map.sprites.filter(p => !hidden(p.objectId)).map(p => ({ ...p, ...(p.objectId === 'baghdad-reader-desk' ? { asset: state.work.delivered ? 'baghdad-loan-copy' : 'catalogue-empty-stand' } : {}), ...(p.objectId === 'baghdad-sort' ? { asset: state.work.order.length ? 'baghdad-three-leaves-ordered' : 'baghdad-three-leaves' } : {}) })),
    // Keep the correction desk interactable before completion even though its finished output is hidden.
    interactions: map.interactions,
    baghdadWork: { ...state.work },
    objective: state.report ? 'Rawan has her checked reading copy; the source and earlier copy remain in their workrooms.' : null,
  };
}
