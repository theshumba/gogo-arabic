import {
  nativeArt as art,
  nativeTable as table,
  surfaceItem as item,
  nativePaths,
  nativeExit as exit,
  nativeDoor as door,
} from './nativePlaceTools.js';
export const SEA_OF_INK_ID = 'sea_of_ink';
export const SEA_OF_INK_IDS = {
  seaOfInkDeparture: 'sea_of_ink:departure-quay',
  seaOfInkWorkshop: 'sea_of_ink:letter-workshop',
  seaOfInkIslet: 'sea_of_ink:reading-islet',
  seaOfInkCharts: 'sea_of_ink:chart-room',
  seaOfInkArrival: 'sea_of_ink:arrival-quay',
};
export const SEA_OF_INK_CAST = [
  ['seaOfInkNadia', 'Nadia', 'seaOfInk_editor'],
  ['seaOfInkMazin', 'Mazin', 'seaOfInk_copyist'],
  ['seaOfInkLina', 'Lina', 'seaOfInk_witness'],
  ['seaOfInkSalim', 'Salim', 'seaOfInk_dryer'],
  ['seaOfInkHuda', 'Huda', 'seaOfInk_binder'],
  ['seaOfInkRana', 'Rana', 'seaOfInk_reader'],
];
export const SEA_OF_INK_NOTICE =
  'Sea of Ink is an original fictional metaphor for a connected printing and reading workshop. Its supported signs and three-booklet edition are authored exercises, not a historical reconstruction. Fully vowelled fusha and development voices require qualified/native review. Assisted model choices do not assess independent speech.';
export const SEA_OF_INK_NAMES = {
  seaOfInkDeparture: 'The retained-draft quay',
  seaOfInkWorkshop: 'The finite copying workshop',
  seaOfInkIslet: 'The witnessed-reading islet',
  seaOfInkCharts: 'The proof and drying room',
  seaOfInkArrival: 'The finished-edition quay',
};
export const SEA_OF_INK_ART = Object.fromEntries(
  [
    ['seaOfInk-workshop-front', 64, 80],
    ['seaOfInk-chart-front', 64, 80],
    ['seaOfInk-reader-canopy', 80, 64],
    ['seaOfInk-rest-bench', 48, 32],
    ...[
      'draft-workshop-first',
      'draft-islet-first',
      'witness-workshop-first',
      'witness-islet-first',
      'proof-empty',
      'proof-workshop-first',
      'proof-islet-first',
      'stock-full',
      'stock-four',
      'stock-two',
      'stock-empty',
      'copy-empty',
      'copy-wet',
      'dry-empty',
      'dry-wet',
      'dry-dry',
      'bind-empty',
      'bind-ready',
      'edition-zero',
      'edition-one',
      'edition-two',
      'edition-three',
      'reading-draft',
      'reading-proof',
      'reading-dry',
      'reading-edition',
      'discovery-hidden',
      'discovery-found',
    ].map((k) => ['seaOfInk-' + k, 32, 24]),
    ...['blank', 'wet', 'dry', 'finished'].flatMap((kind) =>
      ['left', 'right', 'up', 'down'].map((dir) => ['seaOfInk-held-' + kind + '-' + dir, 20, 24])
    ),
    ...['tibaa', 'tabaa', 'matbaa'].map((id) => ['seaOfInk-word-' + id, 32, 24]),
  ].map(([id, w, h]) => [
    id,
    { w, h, original: 'scripts/seaOfInkStudy.py', review: 'private-original-pending-owner-review' },
  ])
);
const card = (id, asset, x, y, activity, extra = {}) => [
  table(id + '-support', x, y, 'The draft, sheets or booklet rest on this physical support.'),
  item(id, asset, x, y, id + '-support', activity, extra),
];
const person = (id, x, y) => ({ id, x, y, dir: 'down', activity: 'seaOfInk-person' });
const outdoor = (w, h) =>
  nativePaths(w, h, [
    [0, 20, w, 7],
    [9, 7, 5, 20],
    [23, 7, 5, 20],
    [19, 0, 5, h],
  ]);
const indoor = (w, h) =>
  Array.from({ length: h }, (_, y) =>
    y < 2 || y === h - 1 ? '#'.repeat(w) : '#' + '.'.repeat(w - 2) + '#'
  );
const rawSpaces = {
  seaOfInkDeparture: {
    name: SEA_OF_INK_NAMES.seaOfInkDeparture,
    districtId: 'sea_of_ink:finite-edition',
    w: 42,
    h: 32,
    interior: false,
    floor: 'sand',
    nativeGroundLayers: true,
    start: { x: 18, y: 21, dir: 'up' },
    ground: outdoor(42, 32),
    objects: [
      art('seaOfInk-workshop-front', 'seaOfInk-workshop-front', 12, 7, 4, 4, {
        doors: [{ x: 14, y: 10, to: 'seaOfInkWorkshop', ax: 14, ay: 21, dir: 'up' }],
      }),
      art('seaOfInk-chart-front', 'seaOfInk-chart-front', 24, 7, 4, 4, {
        doors: [{ x: 26, y: 10, to: 'seaOfInkCharts', ax: 14, ay: 21, dir: 'up' }],
      }),
      ...card('seaOfInk-original-draft', 'seaOfInk-draft-islet-first', 14, 15, 'seaOfInk-draft'),
      ...card('seaOfInk-draft-reading', 'seaOfInk-reading-draft', 22, 17, 'seaOfInk-reading', {
        reading: 'draft',
      }),
      exit('seaOfInk-path-islet', 41, 23, 'seaOfInkIslet', 1, 23, 'right'),
      exit('seaOfInk-path-arrival', 20, 31, 'seaOfInkArrival', 20, 1, 'down'),
    ],
    people: [person('seaOfInkNadia', 18, 17)],
  },
  seaOfInkWorkshop: {
    name: SEA_OF_INK_NAMES.seaOfInkWorkshop,
    districtId: 'sea_of_ink:finite-edition',
    w: 34,
    h: 26,
    interior: true,
    floor: 'wood',
    nativeGroundLayers: true,
    start: { x: 14, y: 21, dir: 'up' },
    ground: indoor(34, 26),
    objects: [
      ...card('seaOfInk-paper-stock', 'seaOfInk-stock-full', 7, 8, 'seaOfInk-work'),
      ...card('seaOfInk-copy-bench', 'seaOfInk-copy-empty', 24, 8, 'seaOfInk-work'),
      ...card('seaOfInk-dry-reading', 'seaOfInk-reading-dry', 24, 17, 'seaOfInk-reading', {
        reading: 'drying',
      }),
      door('seaOfInk-workshop-out', 14, 23, 'seaOfInkDeparture', 14, 11),
    ],
    people: [person('seaOfInkMazin', 9, 14)],
  },
  seaOfInkIslet: {
    name: SEA_OF_INK_NAMES.seaOfInkIslet,
    districtId: 'sea_of_ink:finite-edition',
    w: 40,
    h: 32,
    interior: false,
    floor: 'sand',
    nativeGroundLayers: true,
    start: { x: 1, y: 23, dir: 'right' },
    ground: outdoor(40, 32),
    objects: [
      art('seaOfInk-reader-canopy', 'seaOfInk-reader-canopy', 23, 8, 5, 4, { solid: true }),
      ...card(
        'seaOfInk-witness-sign',
        'seaOfInk-witness-workshop-first',
        14,
        15,
        'seaOfInk-witness'
      ),
      exit('seaOfInk-islet-departure', 0, 23, 'seaOfInkDeparture', 40, 23, 'left'),
      exit('seaOfInk-islet-arrival', 39, 23, 'seaOfInkArrival', 1, 23, 'right'),
    ],
    people: [person('seaOfInkLina', 19, 18)],
  },
  seaOfInkCharts: {
    name: SEA_OF_INK_NAMES.seaOfInkCharts,
    districtId: 'sea_of_ink:finite-edition',
    w: 34,
    h: 26,
    interior: true,
    floor: 'wood',
    nativeGroundLayers: true,
    start: { x: 14, y: 21, dir: 'up' },
    ground: indoor(34, 26),
    objects: [
      ...card('seaOfInk-proof-stand', 'seaOfInk-proof-empty', 7, 8, 'seaOfInk-proof'),
      ...card('seaOfInk-drying-rack', 'seaOfInk-dry-empty', 24, 8, 'seaOfInk-work'),
      ...card('seaOfInk-proof-reading', 'seaOfInk-reading-proof', 7, 17, 'seaOfInk-reading', {
        reading: 'proof',
      }),
      door('seaOfInk-charts-out', 14, 23, 'seaOfInkDeparture', 26, 11),
    ],
    people: [person('seaOfInkSalim', 22, 14)],
  },
  seaOfInkArrival: {
    name: SEA_OF_INK_NAMES.seaOfInkArrival,
    districtId: 'sea_of_ink:finite-edition',
    w: 42,
    h: 32,
    interior: false,
    floor: 'sand',
    nativeGroundLayers: true,
    start: { x: 20, y: 1, dir: 'down' },
    ground: outdoor(42, 32),
    objects: [
      ...card('seaOfInk-binding-bench', 'seaOfInk-bind-empty', 9, 10, 'seaOfInk-work'),
      ...card('seaOfInk-edition-stand', 'seaOfInk-edition-zero', 26, 10, 'seaOfInk-work'),
      ...card('seaOfInk-edition-reading', 'seaOfInk-reading-edition', 26, 18, 'seaOfInk-reading', {
        reading: 'edition',
      }),
      ...card('seaOfInk-version-mark', 'seaOfInk-discovery-hidden', 9, 18, 'seaOfInk-discovery'),
      art('seaOfInk-rest-target', 'seaOfInk-rest-bench', 17, 24, 3, 2, {
        activity: 'seaOfInk-rest',
      }),
      exit('seaOfInk-arrival-departure', 20, 0, 'seaOfInkDeparture', 20, 30, 'up'),
      exit('seaOfInk-arrival-islet', 0, 23, 'seaOfInkIslet', 38, 23, 'left'),
    ],
    people: [person('seaOfInkHuda', 11, 15), person('seaOfInkRana', 23, 23)],
  },
};
export const SEA_OF_INK_PURPOSE = 'Read and write instructions that link several islands';
export const SEA_OF_INK_SPACES = Object.fromEntries(
  Object.entries(rawSpaces).map(([id, space]) => [
    id,
    {
      ...space,
      plannedRouteId: SEA_OF_INK_IDS[id],
      plannedPurpose:
        (id === 'seaOfInkDeparture'
          ? ''
          : SEA_OF_INK_IDS[id].split(':')[1].replaceAll('-', ' ') + ': ') + SEA_OF_INK_PURPOSE,
    },
  ])
);
// Explicit supported-object routes, including every work support. No generic Look closely fallback.
export function seaOfInkActivitySpace(space) {
  return {
    ...space,
    objects: space.objects.map((o) => {
      if (o.kind !== 'table') return o;
      const p = space.objects.filter((x) => x.on === o.id && x.activity?.startsWith('seaOfInk-'));
      if (p.length !== 1) throw Error('Expected one Sea of Ink card per native support');
      return { ...o, activity: p[0].activity, seaOfInkCard: p[0].id };
    }),
  };
}
export const SEA_OF_INK_ARRIVAL = {
  map: 'seaOfInkDeparture',
  position: { x: 18, y: 21, dir: 'up' },
};
