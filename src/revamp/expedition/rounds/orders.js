// Each project describes a specific local problem and what the next visit
// reveals. The five work tools are shared among related trades. These are
// fictional field reports, not collecting instructions for real habitats.
const assignments = `
Temperate forests|route|Oak nursery|Flag the new trees without doubling back through a bed.|Three oak seedlings lean towards the light through the gate.
Taiga|clock|Winter corridor|Book the observation hut between the two moose counts.|A second set of prints crosses the snow behind the hut.
Bamboo groves|frame|New shoots|Find the patch of young stems in the four-square window.|A line of pale green stems now follows the grove fence.
Petrified forests|balance|Cast library|Pack the plaster copies from the stone archive into two cases.|A small copy of each growth ring goes on the new shelf.
Rainforests|clock|Canopy diary|Space the canopy observations around the nursery shifts.|The spotted gaps on the first sheet have filled in with nests.
Cloud forests|measure|Fog collectors|Split the catch from the mesh between the measuring jars.|A thin thread of water runs down the greenhouse gutter.
Mangroves|route|High walk|Join the counted nursery pools on the raised walkway.|Three wet marks rise and fall together on the new tide board.
Fungal woodlands|frame|Night caps|Move the survey window over the new caps near the damp logs.|A pale arc on the evening chart almost closes into a ring.
Salt flats|balance|Evening post|Balance packets of route cards for the two post baskets.|A fresh packet of cards hangs on the westbound cart.
Dune seas|route|Drift map|Join the flagged shelter stops on the model of the camel road.|The new rest map folds along the ridge of the dune.
Glass deserts|frame|Blue paving|Count the dull blue squares on the picture of the crossing.|One blue marker now catches the light from the shade house.
Red canyons|measure|Flood model|Measure water into a little scale model of the old channel.|The water settles in a groove under the old flood mark.
Oasis belts|clock|Canal rota|Space the garden shifts so two households can share the gate.|The smallest garden receives its own evening turn.
Badlands|balance|Layer drawer|Balance the ochre display trays for the road to school.|The children turn the cases sideways to read the stripes.
Glaciers|frame|Ice boundary|Find the section of the aerial chart with the marked ice stakes.|A blue pencil line shows how far the edge has moved.
Ice caves|measure|Drip clock|Use the jars to test a replica of the meltwater clock.|The keeper starts the second clock under a steady trickle.
Frozen seas|clock|View from shore|Fit three observation turns between the station duties.|A row of breaths clouds the glass on the new shore window.
Snow plateaus|route|Herd crossing|Link the viewing posts on the map without using the same path twice.|A reindeer trail cuts the snow below the high windows.
Geothermal tundra|balance|Tile order|Pack the numbered tiles for the warm pool display.|A new tile on the wall shows yesterday’s waterline.
Coral reefs|frame|Reef windows|Frame the young coral patches in a photograph from the boat.|A small branching outline appears just beyond last year’s reef.
Kelp forests|route|Feeding lane|Connect the shore markers on the kelp map in a single line.|The chart shows a new bend in the otter observation route.
Abyssal trenches|clock|Depth camera|Fit the camera watches around the station shifts.|The first new strip of film shows fine sediment settling.
Hydrothermal vents|measure|Plume tank|Measure clear water for the classroom plume model.|White threads in the tank catch the light from the viewing desk.
Floating islands|balance|Landing ropes|Pack the anchorage records for both floating landings.|The two mooring posts carry matching knots for the first time.
Sunken cities|route|Old bakery lane|Join the highlighted street corners in the underwater survey.|A faint outline of the bakery yard appears inside the map.
Tidal flats|clock|High water|Arrange observing times around two ferry departures.|The beach marker is underwater in the middle photograph.
Lava fields|frame|Cooling seams|Locate the marked cracks on a photograph from the terrace.|The observation chart shows a new dark strip beside the old one.
Ash plains|route|First leaves|Join the plant markers on the boardwalk map.|A row of fireweed holds its colour through the grey dust.
Obsidian shores|balance|Shoreline casts|Sort the boxed replicas into equal travel loads.|At the station a row of polished copies traces the old coast.
Sulfur lakes|measure|Colour room|Measure water for the visitor centre’s painted lake model.|Two blue pools join in a narrow cut between the yellow banks.
Grasslands|clock|Resting plots|Schedule three inspections around the grazing rota.|A patch of tall seed heads is left standing by the gate.
Savannas|route|Migration chart|Draw one continuous trail between the route markers.|A second set of hoof prints crosses the dry end of the chart.
Steppes|measure|Watering stop|Measure the test flow for the lookout cistern.|A single pale line runs from the pump to the covered tank.
Farmland belts|balance|Seed deliveries|Balance the labelled seed envelopes for two bicycle baskets.|A row of seed tins sits beside the names of the next growers.
Wetlands|frame|Feeding pools|Find the marked pools on the crane count photograph.|Two sets of long footprints meet beside a patch of rushes.
Swamps|route|Cypress walk|Trace the new boardwalk across the marsh plan.|The raised walk curves past the last cypress root.
Meadows|frame|Clover count|Pick out the patch containing the recorded clover heads.|A second strip of clover has flowered beside the bee garden.
Crystal caverns|balance|Sound panels|Balance the boxed echo panels ready for the cave lift.|The viewing hall now has a quiet bench beside the entrance.
Bioluminescent caves|frame|Low light survey|Find the recorded dots of light on a dark photograph.|The pinpoints on the back wall continue beyond the photo frame.
Mining depths|balance|Sample hoist|Split the old rock display labels between the two cases.|Each colour on the display lines up with a depth marker.
Magma tunnels|clock|Cooling record|Schedule the observation windows between maintenance turns.|A line of blue lamps on the model shows the cooled passage.
Underground rivers|measure|Stream laboratory|Fill the measuring jars from the station’s water model.|The second channel in the model rejoins the first below the arch.
Cloud cities|route|Rooftop mail|Link the rooftop post lockers on the route plan.|A letter reaches the little garden above the highest flat.
Storm layers|measure|Roof catchment|Divide the collected water between the gauge and the return jar.|A tiny new scale is visible at the base of the rain tank.
Aurora heights|clock|Dark window|Fit the sky watches around two periods of cabin light.|A band of green fills the last frame on the wall chart.
Wind canyons|route|Model glider|Draw a continuous line through the lookout markers.|A paper glider hangs over the bend in the new chart.
Floating ruins|frame|Stone floor|Find the matching patch of numbered tiles in the copy.|The missing edge turns out to be part of a much longer step.
Megacities|route|Missing addresses|Join all the marked delivery windows on the block plan.|A small address plate appears on the narrow stair between shops.
Informal settlements|measure|Shared wells|Measure the test delivery for the neighbourhood tap.|A string of cups hangs above the newly marked waiting line.
Corporate towers|clock|Shared lift|Find service times around the regular passenger stops.|The upper landing receives its first garden delivery.
Neon markets|balance|Closing receipts|Balance the two satchels of duplicate receipts.|A seller finds a hand-drawn thank you on the last receipt.
Data districts|frame|Street index|Locate the block containing the right number of index tabs.|One little lane gets a permanent place on the street board.
Industrial zones|clock|Rail inspection|Reserve survey slots between the freight shifts.|The inspection trolley passes a newly painted stop marker.
Orbital stations|measure|Garden circuit|Measure the supply for the small lettuce display.|A line of bright roots reaches the observation glass.
Scrapyards|balance|Second use|Pack the reusable parts into two labelled bins.|A repaired handcart rolls out with three boxes of fittings.
Undercity tunnels|route|Dry passage|Connect the route markers on the diagram of the lower streets.|A new line runs between two familiar staircases on the wall map.
Derelict ship graveyards|frame|Hull register|Locate the matching cluster of numbered berths on the photo.|A faded name on the reference print matches the harbour book.
Anti-gravity fields|balance|Cargo clips|Divide the labelled cargo clips between two travel cases.|The empty cases fit neatly into the parcel rack.
Tidal-locked twilight belts|clock|Shadow records|Place three daylight readings around the shared telescope times.|The chart shows two hours when the seed rack catches the sun.
Mirror lakes|frame|Reflection study|Find the patch with the recorded number of reflected peaks.|One of the tallest peaks appears twice in a ripple.
Living-metal plains|route|Walkway model|Join the folding joints on the model path without a loop.|The model folds into a neat square in the guide’s pocket.
Rust seas|measure|Mineral tide|Measure the coloured water for the old tide display.|A rusty crescent appears on the edge of the display basin.
Ringed moons|clock|Ring shadow|Book three viewing times between the two crew shifts.|A thin stripe of sunlight crosses the second viewing table.
Asteroid belts|balance|Berth register|Pack the boxed dock labels for the two terminal desks.|A brass number now shines on the final model berth.
`;
export const orders = Object.fromEntries(
  assignments
    .trim()
    .split('\n')
    .map((s) => {
      const [type, kind, title, request, change] = s.split('|');
      return [type, { kind, title, request, change }];
    })
);

// Nouns are printed as separate labels from the approved course word bank.
export const weatherKits = {
  Clear: ['daftar', 'qalam', 'Write down the reading on a clean page.'],
  Rain: ['jarra', 'maa', 'Keep a jar for the water reading.'],
  Fog: ['misbah', 'habl', 'Fetch the lamp and the rope from the supply cupboard.'],
  Blizzard: ['suf', 'qumash', 'Find wool and cloth for the waiting room.'],
  'Dust storm': ['qumash', 'mishbak', 'Keep the cloth in place with a clamp.'],
  'Heat wave': ['maa', 'zill', 'The team has asked for water and shade.'],
  'Electrical storm': ['misbah', 'kitab', 'Take a lamp and a book to the reading room.'],
  'Meteor shower': ['nafidha', 'daftar', 'Mark the viewing window and take the notebook.'],
  'Ash fall': ['kis', 'mishbak', 'Close the empty bag with a clamp.'],
  'Spore cloud': ['nafidha', 'qumash', 'Put a cloth beside the window display.'],
};
export const meals = [
  ['Apple bread', 'tuffah', 'khubz'],
  ['Date tea', 'shay', 'tamr'],
  ['Dates with honey', 'tamr', 'asal'],
  ['Sweet tea', 'shay', 'sukkar'],
  ['Tomato rice', 'tamatim', 'ruzz'],
  ['Flatbread', 'daqiq', 'maa'],
  ['Onion bread', 'basal', 'khubz'],
  ['Bean stew', 'ful', 'basal'],
  ['Honey tea', 'asal', 'shay'],
  ['Tomato and bean salad', 'ful', 'tamatim'],
  ['Rice with onions', 'ruzz', 'basal'],
  ['Apple tea', 'tuffah', 'shay'],
];
