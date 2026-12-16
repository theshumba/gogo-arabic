// The existing passive abilities remain active without battery power.
// This is an optional delivery pack. Service applies only to its active
// mechanisms, never to the person, their body or their mobility support.
export const materials = ['Canvas', 'Brass', 'Glass', 'Cork'];
export const classes = ['Standard', 'Specialist', 'Masterwork'];
export const paths = ['Original', 'Low draw', 'Long wear'];
export const effects = {
  rest: ['Catch your breath', 'Restore walking energy'],
  stride: ['Set a steady pace', 'Bank effortless steps'],
  steady: ['Mark the bumps', 'Cross uneven stones safely'],
  room: ['Extend the carrier', 'Add a space, or three pads when full'],
  wrap: ['Protect the load', 'Mend and cushion the wrapping'],
  align: ['Set the guide', 'Bank a step at the workbench'],
  recover: ['Sort the offcuts', 'Keep extra material at delivery'],
  cool: ['Pause the motor', 'Release heat from the pack'],
};
// The first number is the strength of the optional action, the second is
// the material used by a fitting and the third is the service interval.
const notes = [
  [
    ['align', 1, 2, 5, 'A warm clip light picks out the next mark on the bench.'],
    ['rest', 14, 2, 7, 'A folding shade gives you a break from the glare.'],
    ['steady', 4, 2, 4, 'The tinted lower edge marks changes in the paving.'],
    ['wrap', 2, 1, 6, 'A little level shows when the bag begins to lean.'],
    ['recover', 1, 2, 5, 'Shelf marks identify reusable offcuts.'],
    ['stride', 14, 2, 5, 'A narrow lamp traces the open paving ahead.'],
    ['align', 2, 2, 4, 'A loupe swings out above the fine lines.'],
    ['stride', 19, 2, 4, 'The next crossing is easier to plan in advance.'],
    ['align', 2, 2, 6, 'Raised tabs repeat the order of the marks.'],
    ['steady', 6, 2, 5, 'An angled beam shows a rough stone before you reach it.'],
  ],
  [
    ['wrap', 2, 0, 7, 'A soft cuff keeps the parcel against its rest.'],
    ['align', 1, 1, 7, 'Each pass advances a small bead on the strap.'],
    ['steady', 3, 3, 7, 'A cork grip steadies the carrier on uneven ground.'],
    ['align', 2, 1, 4, 'The guide holds a marker in line with the work.'],
    ['room', 1, 0, 6, 'Unfold the spare sling tucked under the top strap.'],
    ['rest', 13, 0, 7, 'A padded sleeve lets the load rest on its sling.'],
    ['recover', 1, 0, 6, 'The guide keeps a straight strip of cloth from the edge.'],
    ['rest', 18, 3, 6, 'A fold-out ledge takes the weight of the parcel.'],
    ['align', 2, 1, 5, 'A row counter remembers where the next stitch goes.'],
    ['room', 1, 1, 9, 'A side bracket holds a second carrier level.'],
  ],
  [
    ['rest', 12, 3, 8, 'The pad takes a little of the strain of the stone path.'],
    ['stride', 16, 1, 5, 'A regular pulse helps keep an even pace.'],
    ['steady', 4, 1, 6, 'Changes in the tread warn of a broken stone.'],
    ['steady', 3, 0, 9, 'An extra heel strap holds the boot in place.'],
    ['room', 1, 3, 6, 'The pack balances a spare pouch over broad soles.'],
    ['wrap', 2, 3, 5, 'A softer stride stops jars from rattling together.'],
    ['align', 1, 1, 7, 'A removable measure clips into the workbench.'],
    ['steady', 6, 1, 6, 'A second tread grips the rough crossing.'],
    ['stride', 20, 3, 5, 'A repeating pressure cue carries your pace across the bridge.'],
    ['rest', 22, 3, 5, 'A flexible lining makes the walk back gentler.'],
  ],
  [
    ['rest', 16, 3, 5, 'The back pad spreads the weight of a loaded sling.'],
    ['stride', 13, 0, 7, 'A light harness keeps the load from swinging.'],
    ['wrap', 2, 1, 6, 'The pack gives a small cue if the load shifts.'],
    ['steady', 4, 3, 6, 'A flexible panel keeps the carrier upright.'],
    ['room', 1, 1, 7, 'An extra hook slides out of the bag frame.'],
    ['wrap', 3, 0, 5, 'Double straps cradle fragile goods.'],
    ['recover', 1, 0, 6, 'Small offcuts fit through the empty tool loop.'],
    ['rest', 20, 0, 5, 'A wide belt shifts a little weight off the pack.'],
    ['steady', 5, 0, 7, 'The harness steadies the carrier as the ground changes.'],
    ['room', 1, 1, 10, 'Two stays let the side pocket carry a larger load.'],
  ],
  [
    ['rest', 18, 3, 5, 'The hanging flask is easy to reach at a quiet stop.'],
    ['stride', 14, 1, 6, 'A soft tap marks the next stretch of path.'],
    ['align', 1, 1, 6, 'A small counter points to the next step.'],
    ['steady', 5, 2, 5, 'The little float marks a slope in the paving.'],
    ['room', 1, 0, 6, 'Unroll the spare carrying loop.'],
    ['wrap', 3, 3, 4, 'A cork collar takes the rattle out of a basket.'],
    ['recover', 1, 1, 6, 'A sliding tray catches the smaller pieces.'],
    ['cool', 6, 0, 5, 'Mesh around the pack opens to let the heat escape.'],
    ['align', 2, 1, 6, 'The divider leaves the next item at the front.'],
    ['room', 1, 0, 10, 'Two buckles unfold a second compartment.'],
  ],
  [
    ['cool', 4, 0, 7, 'The pack rests against an open layer of mesh.'],
    ['stride', 12, 0, 8, 'A thin woven strap keeps the bag close.'],
    ['align', 1, 0, 7, 'Raised stitches pick out the next work mark.'],
    ['steady', 4, 3, 6, 'Soft pads separate the hard edges of the carrier.'],
    ['room', 1, 0, 7, 'A hidden pleat unfolds into a cloth pocket.'],
    ['wrap', 2, 0, 7, 'A soft pouch takes the knocks instead of the contents.'],
    ['recover', 1, 0, 7, 'A marked seam shows the length worth saving.'],
    ['cool', 8, 1, 5, 'Side panels swing open on the pack frame.'],
    ['wrap', 4, 0, 5, 'A double layer keeps a parcel snug.'],
    ['steady', 6, 3, 6, 'A textured shell steadies the basket on uneven stone.'],
  ],
  [
    ['rest', 14, 1, 7, 'A short pulse reminds you to stop in the shade.'],
    ['stride', 14, 1, 6, 'A pair of taps sets an even pace.'],
    ['align', 2, 1, 4, 'One tap marks a place to start. Two invite a second look.'],
    ['steady', 5, 1, 5, 'A gentle cue comes before the next broken slab.'],
    ['room', 1, 1, 6, 'A belt signal tells the carrier when to take a second bag.'],
    ['wrap', 3, 3, 5, 'A quiet tap warns when parcels are pressing together.'],
    ['recover', 1, 0, 6, 'A small counter marks leftover thread for the next job.'],
    ['stride', 22, 1, 5, 'A steady sequence marks the long path between stops.'],
    ['steady', 6, 2, 6, 'A cue before each turn helps keep the load upright.'],
    ['align', 3, 1, 4, 'A raised pattern marks the next three steps in order.'],
  ],
];
export const actions = notes.flatMap((group, slot) =>
  group.map(([effect, amount, material, life, description], id) => ({
    slot,
    id,
    uid: slot * 10 + id,
    effect,
    amount,
    material,
    life,
    description,
  }))
);
export function equipment(work, worn, slot) {
  if (!worn) return null;
  const details = actions[slot * 10 + worn.id];
  const history = work.parts[details.uid] || {};
  const path = history.path || 0,
    tier = history.master ? 2 : path ? 1 : 0;
  const life = details.life + (path === 2 ? 4 : 0) + (tier === 2 ? 2 : 0);
  const cost = Math.max(1, 1 + worn.power - Number(path === 1));
  const heat = details.effect === 'cool' ? 0 : Math.max(1, worn.heat - Number(tier === 2));
  const amount =
    details.amount +
    (tier === 2 && details.effect !== 'room' ? Math.max(1, Math.floor(details.amount / 4)) : 0);
  return {
    ...details,
    amount,
    path,
    tier,
    life,
    cost,
    heat,
    label: worn.label,
    wear: history.wear || 0,
    uses: history.uses || 0,
  };
}
export function upgradeCost(tool, path) {
  if (!tool || ![1, 2, 3].includes(path) || tool.tier === 2) return null;
  if (path === 3 && tool.tier !== 1) return null;
  if (path !== 3 && tool.tier > 0) return null;
  const list = [0, 0, 0, 0];
  list[tool.material] += path === 3 ? 2 : 1;
  list[path === 1 ? 2 : path === 2 ? 3 : 1] += 1;
  return list;
}
export const affordable = (work, cost) => !!cost && cost.every((n, i) => n <= work.stock[i]);
export function improve(work, tool, path) {
  const due = upgradeCost(tool, path);
  if (!affordable(work, due)) return work;
  const old = work.parts[tool.uid] || {};
  if (old.master || (old.path !== undefined && old.path !== tool.path) || (path === 3 && !old.uses))
    return work;
  const next = { ...old, wear: 0, ...(path === 3 ? { master: true } : { path }) };
  return {
    ...work,
    stock: work.stock.map((n, i) => n - due[i]),
    parts: { ...work.parts, [tool.uid]: next },
  };
}
export function repair(work, uid) {
  const entry = work.parts[uid];
  if (!entry?.wear || !actions[uid]) return work;
  return { ...work, parts: { ...work.parts, [uid]: { ...entry, wear: 0 } } };
}
export function recordUse(work, tool) {
  const old = work.parts[tool.uid] || {};
  return {
    ...work,
    parts: {
      ...work.parts,
      [tool.uid]: { ...old, wear: (old.wear || 0) + 1, uses: (old.uses || 0) + 1 },
    },
  };
}
