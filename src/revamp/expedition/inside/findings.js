// One find per biome family, with a concrete use in the district. The
// visitor handles the original when funding the archive or leaves a rubbing
// with the habitat crew. Both routes keep the object in its home district.
const plates = {
  'Temperate forests': [
    'An oak tally split down the grain',
    'Both halves carry the same little nick. The west orchard used to share the east orchard’s harvest queue.',
    'fit the halves into a sign for both orchards',
  ],
  Taiga: [
    'A mitten-sized resin brush',
    'The long handle has four winter turns cut into it. A fifth mark sits on a piece of newer wood.',
    'mark the extra stop on the winter route',
  ],
  'Bamboo groves': [
    'A comb for measuring cane',
    'The widest space still holds a fibre from the first yard screen.',
    'weave a section of windbreak for the school',
  ],
  'Petrified forests': [
    'A ring copied in charcoal',
    'The curved lines fit around an unmarked gap in the oldest floor mosaic.',
    'restore the missing centre of the floor',
  ],
  Rainforests: [
    'A waxed roof pattern',
    'The folded edges overlap in four directions. A drop runs all the way to one corner.',
    'cover the outdoor reading bench',
  ],
  'Cloud forests': [
    'A strip of fine netting',
    'Minute knots spell out the order in which the fog collectors were hung.',
    'give the nursery a second morning water line',
  ],
  Mangroves: [
    'A narrow driftwood gauge',
    'Three short measurements under the old paint match a path between nursery pools.',
    'paint a tide guide at the raised walk',
  ],
  'Fungal woodlands': [
    'A circle of paper cutouts',
    'One tab for every survey day. The gaps are the days the paths flooded.',
    'record dry access days beside the guide map',
  ],
  'Salt flats': [
    'A copper letter clasp',
    'White crystals have formed inside the hinge. Under them is the mark of the evening post.',
    'hang the old post timetable in the shade',
  ],
  'Dune seas': [
    'A palm-sized shade chart',
    'The route is drawn in short dashes. Each dash ends beneath a different roof.',
    'mark resting stops for the summer run',
  ],
  'Glass deserts': [
    'A cloudy glass tile',
    'Through its worn face the glare fades. The crossing marks stay sharp.',
    'set a viewing pane by the route board',
  ],
  'Red canyons': [
    'A red clay thumb scale',
    'The upper notch matches an old tide mark on the inside of the archive door.',
    'record the year the canyon road flooded',
  ],
  'Oasis belts': [
    'A date-palm gutter joint',
    'Four names run along its lip. Each house had one evening of water.',
    'restore the evening rota for the gardens',
  ],
  Badlands: [
    'An ochre colour strip',
    'Each little square matches a separate layer of the slope outside.',
    'dress a sample board for new surveyors',
  ],
  Glaciers: [
    'A numbered ice-edge peg',
    'Two winters are crossed out. Someone moved the line twice before filing the route.',
    'add the old glacier outline to the wall chart',
  ],
  'Ice caves': [
    'A meltwater drip cup',
    'A line of dents follows one side. It once sat underneath the mouth of the cave.',
    'demonstrate the old water clock indoors',
  ],
  'Frozen seas': [
    'A brine-stained observation card',
    'The back is covered in tiny arrows showing old viewing positions from the high bank.',
    'restore the viewing map behind the rail',
  ],
  'Snow plateaus': [
    'A red wool marker loop',
    'The inside edge is grey from rubbing against the same post each winter.',
    'label the turn back to the winter shelter',
  ],
  'Geothermal tundra': [
    'A warm-bath tile design',
    'The pattern begins in blue and ends in amber. Small footprints stop at the colour change.',
    'tile the public basin in its original colours',
  ],
  'Coral reefs': [
    'A school collection tray',
    'The empty spaces are labelled with names of things left on the reef.',
    'display the old observation method without collecting anything',
  ],
  'Kelp forests': [
    'A pressed frond and a route slip',
    'The stem folds back just where the old boat changed direction.',
    'mark the sheltered bend on the water chart',
  ],
  'Abyssal trenches': [
    'A brass depth counter',
    'The last number on the drum is still pencilled on the wall beside the lift.',
    'put a depth scale beside the public viewing pane',
  ],
  'Hydrothermal vents': [
    'A mineral colour card',
    'A blue strip under the flap shows how much the exposed half of the card has faded.',
    'provide a covered comparison tray',
  ],
  'Floating islands': [
    'A length of braided rush',
    'There are two sets of distance knots on the rope, one for each seasonal landing.',
    'hang a second seasonal landing sign',
  ],
  'Sunken cities': [
    'The rim of a painted bowl',
    'The little roofs round the rim match the row of submerged shops.',
    'make a street model for the ferry waiting room',
  ],
  'Tidal flats': [
    'A two-sided salt measure',
    'One end was used on the beach. The other was used only in the dry store.',
    'label the two scales on the harbour counter',
  ],
  'Lava fields': [
    'A basalt floor sample',
    'A pale line crosses one face, exactly the width of the seam by the old gate.',
    'index the early paving patterns',
  ],
  'Ash plains': [
    'A pumice planting marker',
    'One side names a green patch. The other has a patient tally of the weeks before it appeared.',
    'label the nursery’s first new bed',
  ],
  'Obsidian shores': [
    'A polished dark bead',
    'It fits the end of a shoreline cord that used to hang above the harbour map.',
    'replace the missing marker on the old coast map',
  ],
  'Sulfur lakes': [
    'A sealed yellow sample tile',
    'Three old shades of yellow survive beneath the folded inventory label.',
    'rebuild the colour display behind glass',
  ],
  Grasslands: [
    'A hay cart wheel rubbing',
    'A line through the spokes matches the width of the old gate.',
    'mark out room for two carts to pass',
  ],
  Savannas: [
    'A fruit crate label',
    'The date on the back falls between two harvests. The empty crates carried water on that trip.',
    'record a return route for empty carts',
  ],
  Steppes: [
    'A flax cord with seven knots',
    'Two of the knots have a second strand, one for each shared well.',
    'place well symbols on the cloth route map',
  ],
  'Farmland belts': [
    'A folded grain register',
    'Two numbers in the margin add up to the seed kept aside for the following spring.',
    'restore a drawer for next year’s seed records',
  ],
  Wetlands: [
    'A rush viewing mat',
    'Three little rectangles are worn smooth where the old stands rested.',
    'rebuild a quiet observation spot',
  ],
  Swamps: [
    'A boardwalk end cap',
    'The faded underside has the number of a much earlier path.',
    'add the first path to the raised relief map',
  ],
  Meadows: [
    'A honey jar sleeve',
    'The wrapping opens into a chart of which flowers appeared first that year.',
    'hang a flowering calendar in the common room',
  ],
  'Crystal caverns': [
    'A quartz sound marker',
    'Each face carries a number matching one of the listening niches.',
    'mark each niche on the echo map',
  ],
  'Bioluminescent caves': [
    'A dark limestone sample',
    'A paper hood fits over it. The old survey party used the hood to shade the light counter.',
    'set up a shaded observation desk',
  ],
  'Mining depths': [
    'A rolled copper register',
    'The newest name matches the oldest. One family kept the lift book for four generations.',
    'put the four registers side by side',
  ],
  'Magma tunnels': [
    'A dark viewing pane',
    'A narrow clear band matches the gauge in the old cooling room.',
    'rebuild the gauge display behind a screen',
  ],
  'Underground rivers': [
    'A spring-water tally',
    'One notch is deeper than all the others. It marks the year the river reached the lower steps.',
    'restore the high-water mark on the staircase',
  ],
  'Cloud cities': [
    'A rain-stained post bag',
    'The leather flap unfolds into a tiny shelter for a paper address card.',
    'add a rain cover above the mail shelf',
  ],
  'Storm layers': [
    'A dry gauge sleeve',
    'The inside carries a neat row of figures missed by the official shift book.',
    'fill a gap in the weather archive',
  ],
  'Aurora heights': [
    'A frost-trimmed sky chart',
    'The little pinholes line up with a frame in the north window.',
    'mount a night chart at the original angle',
  ],
  'Wind canyons': [
    'A sandstone wind marker',
    'Fine lines fan out from the post hole. Each line ends at a landing ledge.',
    'set the model glider routes in the right order',
  ],
  'Floating ruins': [
    'A numbered tile corner',
    'The back carries a mirror image of the old floor plan.',
    'fit the last corner into a relief model',
  ],
  Megacities: [
    'A sheet of address corrections',
    'Two different front doors once shared the same house number. A small courtyard lies between them.',
    'give the courtyard its own entry on the street map',
  ],
  'Informal settlements': [
    'A reused brick with a date',
    'The date is the day the neighbours built their first shared tap.',
    'put the date back on the water board',
  ],
  'Corporate towers': [
    'A glass floor index',
    'The scratched-out floor was a public roof garden reached by a different stair.',
    'restore the garden stop on the lift map',
  ],
  'Neon markets': [
    'A folded dye ledger',
    'The last colour was mixed from the ends of three batches. All three stalls claimed it.',
    'display the recipe with all three names',
  ],
  'Data districts': [
    'A loop of numbered wire',
    'The numbers follow the old street order, including the lane behind the depot.',
    'restore the missing lane to the index',
  ],
  'Industrial zones': [
    'A steel platform plaque',
    'An early train time survives under the edge of the newer sign.',
    'add a dawn shift to the model timetable',
  ],
  'Orbital stations': [
    'A fine mesh seed tray',
    'Every cell has a different date, one for each classroom that borrowed the seedlings.',
    'replace the tray in the teaching garden',
  ],
  Scrapyards: [
    'A light aluminium stencil',
    'Even the cutouts were reused as labels on the recycling benches.',
    'put a matching label over each sorting bay',
  ],
  'Undercity tunnels': [
    'A dry paper map',
    'The fold hides a narrow stair leading back to daylight.',
    'mark the stair on both sides of the public map',
  ],
  'Derelict ship graveyards': [
    'A carved plank end',
    'The grain meets the edge of a sample from the next berth. Both were part of one boat.',
    'restore the boat’s length on the quay model',
  ],
  'Anti-gravity fields': [
    'A ceramic parcel weight',
    'The parcel tag on the underside names the very shelf where the weight belongs.',
    'fit a return shelf at the post desk',
  ],
  'Tidal-locked twilight belts': [
    'A heat-store receipt',
    'Two different work shifts signed it at the same light level.',
    'show both shifts on a single daylight chart',
  ],
  'Mirror lakes': [
    'A sanded glass frame',
    'The two small openings separate a peak from its reflection.',
    'give the lookout a paired viewing frame',
  ],
  'Living-metal plains': [
    'A folding path sample',
    'The creases fit the mobile walkway outside the yard. Its shortest fold was once a seat.',
    'restore a waiting seat beside the walkway',
  ],
  'Rust seas': [
    'A mineral tide strip',
    'A row of rusty crescents marks the first survey at the new shoreline.',
    'hang a colour record beside the tide gauge',
  ],
  'Ringed moons': [
    'A nickel shadow dial',
    'Two thin arcs cross on the line for the evening shift.',
    'restore the eclipse marks on the public clock',
  ],
  'Asteroid belts': [
    'A numbered iron berth tag',
    'The dock drawing on the back turns a quarter circle when the tag is hung on its hook.',
    'align the model dock with the visitor chart',
  ],
};
export const findFor = (world) => plates[world.type];
