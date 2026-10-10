import { SEA_OF_INK_SPACES, SEA_OF_INK_ART, seaOfInkActivitySpace } from './seaOfInkPlaces.js';
import { freshSeaOfInk } from './seaOfInk.js';
export function seaOfInkObjectAsset(s, id) {
  const w = s.work,
    variant = s.variant || 'workshop-first';
  return (
    {
      'seaOfInk-original-draft':
        'seaOfInk-draft-' + (variant === 'workshop-first' ? 'islet-first' : 'workshop-first'),
      'seaOfInk-witness-sign': 'seaOfInk-witness-' + variant,
      'seaOfInk-proof-stand': 'seaOfInk-proof-' + (s.proof ? variant : 'empty'),
      'seaOfInk-paper-stock':
        'seaOfInk-stock-' + { 6: 'full', 4: 'four', 2: 'two', 0: 'empty' }[w.paper],
      'seaOfInk-copy-bench': 'seaOfInk-copy-' + (w.copybench ? 'wet' : 'empty'),
      'seaOfInk-drying-rack': 'seaOfInk-dry-' + (w.drying?.kind || 'empty'),
      'seaOfInk-binding-bench': 'seaOfInk-bind-' + (w.held?.kind === 'dry' ? 'ready' : 'empty'),
      'seaOfInk-edition-stand':
        'seaOfInk-edition-' + ['zero', 'one', 'two', 'three'][w.edition.length],
      'seaOfInk-version-mark': 'seaOfInk-discovery-' + (s.discovered ? 'found' : 'hidden'),
    }[id] || null
  );
}
export function projectSeaOfInkSpace(map, s = freshSeaOfInk()) {
  const raw = SEA_OF_INK_SPACES[map];
  return raw
    ? seaOfInkActivitySpace({
        ...raw,
        objects: raw.objects.map((o) => ({
          ...o,
          ...(seaOfInkObjectAsset(s, o.id) ? { asset: seaOfInkObjectAsset(s, o.id) } : {}),
        })),
      })
    : null;
}
export const seaOfInkSpaces = (s) =>
  Object.fromEntries(
    Object.keys(SEA_OF_INK_SPACES).map((map) => [map, projectSeaOfInkSpace(map, s)])
  );
export function projectSeaOfInkMap(source, s = freshSeaOfInk()) {
  const space = projectSeaOfInkSpace(source?.id, s);
  if (!space) return null;
  const objects = new Map(space.objects.map((o) => [o.id, o]));
  return {
    ...source,
    sprites: source.sprites.map((sprite) => {
      const o = objects.get(sprite.objectId);
      if (!o?.asset || o.asset === sprite.asset) return sprite;
      const art = SEA_OF_INK_ART[o.asset];
      if (art?.w !== sprite.width || art?.h !== sprite.height)
        throw Error('Sea of Ink work must preserve native drawing and collision bounds');
      return { ...sprite, asset: o.asset };
    }),
    interactions: source.interactions.map((old) => {
      const o = objects.get(old.id);
      if (!o) return old;
      for (const k of ['x', 'y', 'w', 'h', 'kind', 'on'])
        if (old[k] !== o[k]) throw Error('Sea of Ink work must preserve its supported place');
      return { ...o, bounds: old.bounds };
    }),
  };
}
export function seaOfInkMomentCard(moment, space) {
  const support = space?.objects.find((o) => o.id === moment.id),
    card = space?.objects.find((o) => o.id === support?.seaOfInkCard && o.on === support.id);
  return card ? { ...moment, ...card, map: moment.map } : moment;
}
