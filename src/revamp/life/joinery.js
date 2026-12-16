// A joinery plan is a single frame, carried and turned as one object.
// Catalogue titles are also storage identities. Keep them stable. Finishes
// and patterns use the existing two fields outside the plan title.
export const joineryOffset = 20000;
export const foundations = [
  [
    'straight legs',
    'Timber',
    0,
    'Brace the legs',
    'The crossbar locks the frame against movement.',
  ],
  [
    'crossed trestles',
    'Timber',
    0,
    'Fold the trestles',
    'Fold the support and stow the unit in one move.',
  ],
  ['a pedestal', 'Stone', 0, 'Turn the spindle', 'The head turns without moving the base.'],
  ['a rolling frame', 'Boards', 2, 'Roll to a new spot', 'An axle shelf holds two materials.'],
  [
    'a drawer chest',
    'Boards',
    8,
    'Pull out a drawer',
    'Wide, full depth drawers hold eight materials.',
  ],
  [
    'arch supports',
    'Bricks',
    0,
    'Set a footboard',
    'The low rail gives your feet a place to rest.',
  ],
  ['an open shelf', 'Timber', 4, 'Reach under the frame', 'Four supplies fit on the low slats.'],
  [
    'splayed feet',
    'Timber',
    0,
    'Close the legs',
    'The frame folds into storage with its contents.',
  ],
  ['two lockers', 'Boards', 6, 'Open the lockers', 'A locker on each side holds three supplies.'],
  [
    'slide rails',
    'Boards',
    0,
    'Slide along the floor',
    'The raised runners slide the piece into a new place.',
  ],
  ['a slatted bin', 'Reed', 5, 'Lift the bin lid', 'The woven sides hold five materials.'],
  [
    'a stepped plinth',
    'Stone',
    0,
    'Pull out the step',
    'A step folds out from the plinth for resting.',
  ],
].map(([name, material, capacity, action, about], id) => ({
  id,
  name,
  material,
  capacity,
  action,
  about,
}));
export const structures = [
  [
    'Seating',
    'back',
    'Saddle|Ladder|Fan|Medallion|Winged|Lyre|Horseshoe|Spindle|Ribbon|Pointed arch|Cane|Curved rail',
  ],
  [
    'Tables',
    'top',
    'Oval|Clipped|Gateleg|Corner|U-shaped|Kidney|Pedestal leaf|Scalloped|Octagonal|Drop leaf|Boat|Half moon',
  ],
  [
    'Cabinetry',
    'case',
    'Cornice|Stepped|Peaked|Barrel vault|Twin tower|Asymmetric|Arch|Pyramid|Bridge|Bell|Gallery|Crown',
  ],
  [
    'Garden',
    'growth',
    'Fan|Espalier|Trailing|Tripod|Two tiers|Round|Tall centre|Split hedge|Pyramid|Pergola|Ladder|Windblown',
  ],
  ['Lighting', 'shade', 'Drum|Cone|Globe|Cage|Twin|Vault|Lantern|Fluted|Tiered|Box|Arched|Flared'],
  [
    'Waterworks',
    'spout',
    'Straight jet|Cascade|Twin spout|Fluted bowl|Bell jet|Arch|Reed pipes|Millwheel|Swan neck|Vault|Terrace|Shower',
  ],
].map(([group, part, forms], id) => ({ group, part, forms: forms.split('|'), id }));
// Seats clear a 16px person. A full dining surface accommodates three
// 9px decorations. Cabinet widths refer to carcasses, excluding the cornice.
const models = [
  [
    ['Spindle chair', 18, 'rest', 'Timber'],
    ['Library chair', 22, 'read', 'Cloth'],
    ['Wing chair', 26, 'rest', 'Cloth'],
    ['Reading bench', 30, 'read', 'Boards'],
    ['Linen settle', 36, 'dress', 'Cloth'],
    ['Parlour sofa', 42, 'rest', 'Cloth'],
  ],
  [
    ['Tea stand', 20, 'tea', 'Timber', 1],
    ['Puzzle table', 24, 'ornament', 'Timber', 1],
    ['Drawing table', 28, 'palette', 'Boards', 2],
    ['Packing desk', 32, 'sell', 'Boards', 2],
    ['Writing table', 38, 'read', 'Boards', 3],
    ['Banquet table', 42, 'serve', 'Boards', 3],
  ],
  [
    ['Book tower', 18, 'read', 'Timber'],
    ['Spool rack', 22, 'Loom', 'Reed'],
    ['Larder', 26, 'food', 'Boards'],
    ['Draper’s cupboard', 30, 'dress', 'Cloth'],
    ['Archive cabinet', 36, 'album', 'Boards'],
    ['Workshop hutch', 42, 'store', 'Timber'],
  ],
  [
    ['Herb box', 18, 'herb', 'Clay'],
    ['Rose stand', 22, 'petals', 'Petals'],
    ['Seed bench', 26, 'seeds', 'Reed'],
    ['Orange tub', 30, 'fruit', 'Clay'],
    ['Hanging garden', 36, 'garden', 'Cord'],
    ['Pollinator bed', 42, 'bees', 'Petals'],
  ],
  [
    ['Reading lamp', 18, 'light', 'Glass'],
    ['Paper light', 22, 'light', 'Paper'],
    ['Mosaic lantern', 26, 'light', 'Tile'],
    ['Lattice light', 30, 'light', 'Reed'],
    ['Porch lamp', 36, 'light', 'Glass'],
    ['Courtyard beacon', 42, 'light', 'Glass'],
  ],
  [
    ['Water cooler stand', 18, 'water', 'Clay'],
    ['Rinsing bowl', 22, 'water', 'Tile'],
    ['Dye basin', 26, 'palette', 'Clay'],
    ['Lily fountain', 30, 'rest', 'Tile'],
    ['Garden cistern', 36, 'water', 'Stone'],
    ['Reflecting basin', 42, 'rest', 'Stone'],
  ],
];
export const orderModels = models.flatMap((row, section) =>
  row.map(([name, width, use, material, slots = 0], kind) => ({
    id: 6 * section + kind,
    name,
    width,
    kind,
    use,
    material,
    slots,
    section,
    depth: [18, 20, 16, 18, 16, 18][section] + 2 * Math.floor(kind / 2),
  }))
);
const byName = new Map(orderModels.map((m) => [m.name, m]));
const perBody = foundations.length;
const perModel = perBody * 12;
export const joineryCount = orderModels.length * perModel;
export const orderId = (model, form, base) =>
  joineryOffset + model * perModel + form * perBody + base;
export const plansFor = (model) =>
  Array.from({ length: perModel }, (_, i) => orderId(model, 0, 0) + i);
export function orderIndex(title) {
  if (typeof title !== 'string') return undefined;
  const [name, part, base, extra] = title.split(', ');
  const m = byName.get(name);
  if (!m || extra !== undefined) return undefined;
  const form = structures[m.section].forms.indexOf(part),
    leg = foundations.findIndex((f) => 'on ' + f.name === base);
  return form < 0 || leg < 0 ? undefined : orderId(m.id, form, leg);
}
export function orderAt(s) {
  if (!Number.isSafeInteger(s) || s < joineryOffset || s >= joineryOffset + joineryCount)
    return undefined;
  const index = s - joineryOffset,
    m = orderModels[Math.floor(index / perModel)];
  const structure = structures[m.section],
    form = Math.floor(index / perBody) % 12,
    base = foundations[index % perBody];
  const profile = structure.forms[form];
  const shape = m.name + ', ' + profile + ', on ' + base.name;
  const cost = {};
  for (const name of [m.material, base.material, ...(m.width >= 32 ? ['Timber'] : [])])
    cost[name] = (cost[name] || 0) + 1;
  if ([1, 3, 7, 9].includes(base.id)) cost.Cord = 1;
  if ([3, 6, 8, 10].includes(form)) cost.Reed = (cost.Reed || 0) + 1;
  const room = m.section === 2 ? m.kind + 2 : 0;
  return {
    s,
    plan: m,
    profile,
    form,
    base,
    group: structure.group,
    model: 'order-' + index,
    shape,
    cost,
    use: m.use,
    slots: m.slots,
    holds: room + base.capacity,
    free: false,
    rotates: true,
  };
}
export function orderBounds(d, turn = 0) {
  const w = turn % 2 ? d.plan.depth : d.plan.width;
  return { w, x: 24 - w / 2, y: 31, depth: turn % 2 ? d.plan.width : d.plan.depth };
}
