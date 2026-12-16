// Short histories for the shared buildings. Each has two legible endings.
// The record in the field book chooses which later visit the player sees.
const accounts = [
  [
    'The old fruit press stopped in the middle of a school delivery. Three parcels of replacement labels came back on the same cart.',
    'The two roads were once a single orchard track. A notch in the arch marks the turn to the packing room.',
    'There are two sets of child-sized heel marks in the first step. Someone used this room as a shortcut to school.',
    'The waiting class has put a paper street sign on the lid of every fruit crate. The crates now reach the right gate.',
    'Tiny rings of damp earth surround the saplings. The children have marked the shade path with pear leaves.',
  ],
  [
    'The basket crew changed shifts during the rain. One of the three dry parcels holds the missing handle stamps.',
    'The pale band across the arch is a former waterline. The steps above it are worn by people waiting for the ferry.',
    'The knot at the centre of this basket can be untied from either end. The two banks used different hands to carry it.',
    'Three travellers bring the old baskets back upstream. Each new handle carries its own small return label.',
    'The stream crew carry seedlings in the shallow baskets. A dry ripple of straw keeps the roots shaded.',
  ],
  [
    'A lamp lighter has put the route slips in three different wraps. The signs must go out before the glare returns.',
    'There is a narrow cut in the old stone at shoulder height. A folded route slip still fits exactly.',
    'A paper edge in the drawer meets a second edge on the map. The missing strip showed the shaded side of the street.',
    'The post cart has a new lamp bracket. Drivers can read both halves of the route from the same seat.',
    'The nursery has stretched a length of shade cloth between two lamp posts. Three date shoots stand beneath it.',
  ],
  [
    'The menders share their materials with the lift crew. Pick out the parcel of long pins for the upper cabin.',
    'The polished steps lie beneath a hook rail. People used to leave the heavy end of a shared scarf here.',
    'A length of yarn traces the old lift queue. Its loose end reaches the final draughty window.',
    'A line of tiny coat buttons shows visitors which bench will see their cabin first.',
    'The window now closes against a thick wool edge. Trays of seedlings stand in the warm strip below it.',
  ],
  [
    'A flight of wet tickets has dried into one stiff pile. Find the parcel of fresh stubs for the evening ferry.',
    'The nearest post has a broad groove cut by a bell rope. The distance to the other post matches the lost berth.',
    'Old timetables are filed in pairs. At the bottom there is a bell receipt with a berth number but no boat name.',
    'The ticket counter now has a small return slot for stubs. Two matching tickets sit side by side behind the glass.',
    'A spare rope holds the floating garden line clear of the landing. The bell still carries to the last nursery tray.',
  ],
  [
    'The cups leave a circle on the drying bench. One package has the new rings that stop the trays slipping.',
    'A wheel worn into the clay has a flat edge. It matches the angle of the old worktop.',
    'Three test cups are fixed into a board. Only the one on the little wedge stands level.',
    'The cart glides over the old step without a single cup turning in its tray.',
    'Glazed hoops around the little plants hold a shallow pool of water after each visit.',
  ],
  [
    'A seed drawer has been sent back with the wrong strip of paper. Choose the parcel of row labels for the lower yard.',
    'A faint furrow runs through the stone court. It ends exactly where the first garden gate used to stand.',
    'The rows on the old plan end in three different hands. Neighbours must have added them one at a time.',
    'The route board has a new line marking the shared row. It leads to a table of labelled seed envelopes.',
    'Both gardens have left a strip of flowers beside the shared channel. The boundary is easy to spot now.',
  ],
  [
    'The lamps are checked by touch before the morning shift. Find the bundle of new number tags for the hooks.',
    'One of the stone grooves runs twice as deep as the others. There were once two lamps on a single hook.',
    'A numbered strip folds out from the wall. The numbers read backwards in the reflection and forwards on the paper.',
    'The visitors count the numbered hooks as they go. Nobody has needed to count the reflected lamps twice.',
    'Three shaded niches let the survey team read their sheets without disturbing the darker end of the cave.',
  ],
  [
    'The sail loft has received a parcel of window tracings. The glider crews need a copy before the wind changes.',
    'Four marks in the arch point down the old slipway. From the window they appear in reverse order.',
    'A thin chart is pinned to the inside of a glass frame. The direction only makes sense when viewed from the ramp.',
    'A small copy of the window chart now hangs above the glider desk, facing the arriving pilot.',
    'The rain cloth drains into a row of little pots along the slipway. The spill used to run straight off the edge.',
  ],
  [
    'The last market stall is missing a bundle of seat numbers. Its keeper left the colour and size on the counter.',
    'The old arcade has one extra chair width between the last two columns. The pavement beneath is unmarked.',
    'A plan of the original stall row shows a blank space by the water point. The spare chair belonged to everyone.',
    'People leave their number on a little peg above the book. The last seat is still free for a visitor.',
    'At closing time the seat keepers take turns carrying the last of the wash water to the planter.',
  ],
  [
    'The dawn crew left a package for the empty platform. Read the label carefully. There are three similar deliveries.',
    'A pair of wheel tracks begins at the bench and ends at the clock, without ever reaching a passenger gate.',
    'The first timetable in the drawer lists a handcart stop between the last night train and the first dawn service.',
    'The dawn timetable includes the handcart at last. The clerk has laid out one extra cup on the loading bench.',
    'The handcart returns from the lower garden carrying empty seed trays. A new cloth keeps the dust out of them.',
  ],
  [
    'The second watch shares a drawer with the first. Find the parcel of slips for the shift that starts in shadow.',
    'Twin marks cross above the entrance. The second was made while the first sat in the shadow of the ring.',
    'A dial with two narrow pointers lies between the observation windows. Each pointer records a different evening.',
    'The shift book opens on two facing pages now. The second crew signs in without overwriting the first.',
    'The nursery shade opens twice during the evening watch. A tiny row of bright leaves follows the moving band of light.',
  ],
];
export function account(c) {
  const [start, arch, annex, road, garden] = accounts[c];
  return { start, arch, annex, road, garden };
}
