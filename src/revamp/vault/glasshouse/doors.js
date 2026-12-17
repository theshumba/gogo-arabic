// Small, asset-free links on the street. Read just the award on this
// save. This file never pulls the combat scene into the opening walk.
export const gardensAt = [
  [
    'spring',
    'the pool',
    'Find the glasshouse',
    'The little pipe is full again. A baker has drawn a loaf in the wet sand.',
  ],
  [
    'paper-store',
    'ink',
    'Trace the green ink',
    'A corner of the blotter has turned green. There are clean sheets underneath.',
  ],
  [
    'weigh-house',
    'scale',
    'Raise the market awning',
    'A red stripe falls across the scales. There is enough shade now for two customers.',
  ],
  [
    'workshop-court',
    'the mill',
    'Go up to the flour lift',
    'A small scoop waits by the flour chute. Someone has wiped it clean.',
  ],
  [
    'watch-ground',
    'second stop',
    'Answer the lantern',
    'The two flashes you saw from the glasshouse have made it into the night log.',
  ],
  [
    'healer-court',
    'herb beds',
    'Climb to the orchard',
    'There is water round the pear tree and the mint on the lower terrace is standing up.',
  ],
  [
    'harbour-quay',
    'harbour gate',
    'Open the glass lock',
    'A post boat fits through the harbour gate without brushing either side.',
  ],
  [
    'palace-gardens',
    'the pavilion',
    'Unfold the glass screens',
    'Along the back wall someone has unrolled a mat for the school.',
  ],
  [
    'palm-groves',
    'water jar',
    'Follow the dry pipe',
    'The baker’s jar is full. The next one in line belongs to the school.',
  ],
  [
    'binding-workshop',
    'thread',
    'Find the high bindery',
    'There is a clean gutter between the pages. You can read the whole sentence.',
  ],
  [
    'textile-room',
    'cloth',
    'Step out onto the roof',
    'The street shows through a gap in the cloth. From up there you can see the bread queue.',
  ],
  [
    'canal-junction',
    'the source',
    'Work the rain shutters',
    'The new tree still holds a drop of water at the tip of each leaf.',
  ],
  [
    'islets',
    'the pole',
    'Look for the three lights',
    'The keeper has put a white band round the pole. You can see it from the pier now.',
  ],
  [
    'audience-hall',
    'the frame',
    'Open the long table',
    'At the far end of the table someone has put out another cup.',
  ],
];
function invitation(place, object, storage) {
  const id = gardensAt.findIndex(([p, k]) => p === place && k === object);
  if (id < 0) return null;
  try {
    const row = JSON.parse((storage ?? globalThis.localStorage)?.getItem('gogo-revamp:vault-v1'));
    const room = row?.glasshouse;
    const fixed = Object.entries(room?.records || {}).some(
      ([key, value]) =>
        key.startsWith(id + '/') && Number.isInteger(value?.turns) && value.turns > 0
    );
    const busy =
      (row?.run && !row.run.ended) || (room?.active && !room.settled && room.config?.garden !== id);
    return { id, fixed, busy };
  } catch {
    return { id, fixed: false, busy: false };
  }
}
export function glassAt(place, object, storage) {
  const visit = invitation(place, object, storage);
  if (!visit || visit.busy) return null;
  return {
    id: 'cisterns',
    label: visit.fixed ? 'Visit the glasshouse again' : gardensAt[visit.id][2],
    entry: 'glass-' + visit.id,
  };
}
export function afterGlass(place, object, storage) {
  const visit = invitation(place, object, storage);
  return visit?.fixed ? gardensAt[visit.id][3] : null;
}
export function doorFor(entry) {
  const raw = typeof entry === 'string' && entry.match(/^glass-([0-9]|1[0-3])$/);
  return raw ? Number(raw[1]) : null;
}
