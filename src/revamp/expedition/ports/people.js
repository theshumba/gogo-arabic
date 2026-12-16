// New fictional residents. Each has a trade, a small domestic routine and
// a memory to share after later deliveries. Portraits are never used.
function person(row, name, trade, first, later) {
  return { row, name, trade, first, later };
}
function neighbourhood(people, request, a, b, first, second) {
  return { people, request, choices: [a, b], outcomes: [first, second] };
}
export const neighbourhoods = [
  neighbourhood(
    [
      person(
        62,
        'Hiba',
        'Fruit grader',
        'My youngest calls the smallest pears buttons. I set them aside for his school basket.',
        'He brought the basket back on his own today. He knew both names for the road.'
      ),
      person(
        68,
        'Marwan',
        'Press keeper',
        'I can tell the night shift by the pear skins in the sluice. They leave a curl as long as my arm.',
        'The night crew taught me the trick. One peel now reaches across two trays.'
      ),
      person(
        61,
        'Reem',
        'School clerk',
        'My daughter copies the street signs onto the back of the class register.',
        'Her tiny map has reached the bridge. She marked the place you stood.'
      ),
    ],
    'At noon the fruit cart and the children share a narrow bridge. Where should the spare timber go?',
    'Build a lit passing bay',
    'Make a shaded waiting garden',
    'Marwan sets the cart in a new recess. The children pass in pairs, counting its spokes.',
    'The class waits by a row of young pears. Hiba brings a basket of the smallest ones.'
  ),
  neighbourhood(
    [
      person(
        58,
        'Nawal',
        'Ferry runner',
        'I use a long basket on the ferry. Short ones roll the moment I sit down.',
        'I made a tiny copy for the school boat. It stays put even when nobody sits still.'
      ),
      person(
        74,
        'Zayd',
        'Lift keeper',
        'The lift comes down with a leaf or two caught in the rope. I keep the ones with the clearest veins.',
        'The children traced my leaf collection. The ferry now carries their new map.'
      ),
      person(
        70,
        'Asma',
        'Reed weaver',
        'My mother can weave a basket from one end without turning it over. I still need both hands and a knee.',
        'She tried my basket on the lift this morning. She asked for a second one.'
      ),
    ],
    'Mist hides the nursery from the ferry. What should mark the landing?',
    'Raise two tall signal lamps',
    'Plant a bright row of ferns',
    'The steersman lines up the lamps. Nawal can carry the whole basket ashore in one trip.',
    'A band of striped ferns bends towards the landing. Asma copies its pattern into the next basket.'
  ),
  neighbourhood(
    [
      person(
        60,
        'Safiya',
        'Well recorder',
        'I write the water line in blue. My brother measures in handspans, so his numbers are smaller.',
        'We carved a scale on the bucket. For the first time our two notebooks agree.'
      ),
      person(
        71,
        'Yunus',
        'Tile setter',
        'A single blue tile tells us when to move the shade over the well.',
        'The old tile is worn smooth where everyone touched it. I set its replacement a hand higher.'
      ),
      person(
        63,
        'Ilyas',
        'Inn host',
        'The last arrivals leave their satchels near the cold side of the wall.',
        'I put a low shelf there. Yesterday someone left a note thanking whoever had thought of it.'
      ),
    ],
    'The evening caravan will reach the well after the stalls have closed. What will help the travellers?',
    'Mark the path with lamps',
    'Grow shade beside the inn',
    'The last driver saw both lights from the road. Yunus had time to finish the blue border.',
    'Ilyas put the late arrivals’ bags under the new leaves. The handles were cool by morning.'
  ),
  neighbourhood(
    [
      person(
        75,
        'Basma',
        'Cloth mender',
        'I sew one bright corner into every blanket so it can be found against snow.',
        'The bright corners have turned into a game. Children count them from the window.'
      ),
      person(
        72,
        'Amin',
        'Sled steward',
        'The first sled carries bread. The second brings the empty baskets back.',
        'A little basket went up on its own today with a note tucked under the handle.'
      ),
      person(
        84,
        'Nuha',
        'Lodge host',
        'I save the quiet bed by the rafters for people coming off the early run.',
        'The last traveller left a folded paper mountain there. It is still on the sill.'
      ),
    ],
    'Visitors keep missing the turn below the snow shelter. What should the team fit before winter?',
    'Light both snow poles',
    'Lay out a sheltered rest stop',
    'Two pools of light mark the turning. Amin brings both sleds in before the warm meal.',
    'The travellers share a sheltered seat. Basma lays a blanket with a bright corner on each end.'
  ),
  neighbourhood(
    [
      person(
        73,
        'Ward',
        'Sail stitcher',
        'When a boat goes by I can tell which sail I sewed. The bottom edge always has a blue stitch.',
        'A boat came home after two seasons away. The blue stitch was still there.'
      ),
      person(
        77,
        'Hassan',
        'Wharf clerk',
        'I keep the old lengths of sailcloth on tiny paper reels. One day I want a record of every boat.',
        'The first page of reels is full. I used your receipt as the next divider.'
      ),
      person(
        58,
        'Lina',
        'Pilot',
        'The mast hides the clock from my berth. I watch for the baker taking the shutters down.',
        'The baker has put up a little white flag for me. It means the bread is ready.'
      ),
    ],
    'The sewing yard needs a place to hand over finished sails at low tide. Choose the meeting point.',
    'Light the ends of the pier',
    'Shade the folding table',
    'Lina finds both lamps from her berth. Her boat is the first to leave with a new sail.',
    'Ward folds a sail under the new screen. A single blue stitch is still visible at the edge.'
  ),
  neighbourhood(
    [
      person(
        73,
        'Maryam',
        'Tile maker',
        'Every batch has one uneven tile. I build a little coloured step beside the kitchen with them.',
        'The step has reached the doorway. The cook puts the first warm plate there for me.'
      ),
      person(
        69,
        'Jamila',
        'Kitchen organiser',
        'The small plates are for the early shift. They eat standing by the window.',
        'We found a bench that fits under the window. The small plates now have a proper table.'
      ),
      person(
        74,
        'Nadim',
        'Glaze sorter',
        'Two trays of red tiles look identical until the sun reaches the wall.',
        'We moved the trays. At breakfast even the youngest apprentice could see the difference.'
      ),
    ],
    'Dinner reaches the kiln crew late because the cart waits for the cooling tables to clear. How should the kitchen help?',
    'Light a separate cart lane',
    'Give the crew a shaded table',
    'Jamila walks the new lane with a tray of four bowls. The last one is still warm.',
    'The potters leave their work at the tables and meet under the new canopy for supper.'
  ),
  neighbourhood(
    [
      person(
        68,
        'Sami',
        'Miller',
        'I know when the baker is coming. His little cart wheel leaves one long groove in the flour.',
        'He brought a new wheel. Now there are two very straight lines on the floor.'
      ),
      person(
        66,
        'Rana',
        'Baker',
        'My aunt used to mark each loaf with the handle of her spoon. I still have that spoon.',
        'My niece asked for the spoon today. Her first tray came out with the old mark on it.'
      ),
      person(
        77,
        'Adil',
        'Seed clerk',
        'The oldest seed sack has had more patches than I can count.',
        'The miller has stitched a new pocket on it. Your last delivery slip fits perfectly.'
      ),
    ],
    'The wind keeps blowing seed labels out of the weighing yard. What should we build with the spare posts?',
    'A lighted case for the lists',
    'A living windbreak',
    'Adil pins the list inside its new case. The last sack goes to the right farm before dusk.',
    'Grain heads bow towards the new hedge. The seed labels stay flat on the scale.'
  ),
  neighbourhood(
    [
      person(
        71,
        'Bilal',
        'Lamp keeper',
        'A quiet trolley leaves a line in the dust. I can tell how many passed after my shift.',
        'I saw two little lines beside the tracks. Someone has been practising with a model trolley.'
      ),
      person(
        76,
        'Maha',
        'Tray gardener',
        'I put my warmest trays by the arch. The rail crew know to leave a gap.',
        'The crew now chalk the gap on the platform themselves. The trays have room to spare.'
      ),
      person(
        59,
        'Rashid',
        'Rail dispatcher',
        'My grandfather knew each carriage by the shape of its windows. I use numbers.',
        'I found his notebook. The windows are drawn in exactly the same order as my numbers.'
      ),
    ],
    'The lamp room shares an entrance with the mushroom trays. Where will the night crew collect supplies?',
    'Light the rail-side window',
    'Build an alcove by the trays',
    'Bilal hands the last lamp through the new window. The narrow platform stays clear for the trolley.',
    'Maha opens the alcove at shift change. Everyone collects a lamp before the first trolley leaves.'
  ),
  neighbourhood(
    [
      person(
        61,
        'Alya',
        'Wind observer',
        'My sister and I compare the two cloud screens. She always looks at the western one first.',
        'We swapped screens this week. We still wrote down the same time for the first drop.'
      ),
      person(
        74,
        'Tariq',
        'Kite maker',
        'A short tail suits the little frames. I use yesterday’s measuring tape to cut the strips.',
        'Yesterday’s strip has become the border of a kite. You can read the numbers from below.'
      ),
      person(
        70,
        'Dina',
        'Rota keeper',
        'I keep two pencils in the forecast room. The shorter one is for drawing the cloud edge.',
        'The short pencil is a stub now. The season’s drawings run all along the wall.'
      ),
    ],
    'Fog keeps hiding the way back from the cloud screens. What should the observers follow?',
    'Set lamps at the wind platform',
    'Plant a low boundary hedge',
    'Alya counts the two lamps from the screens. Both observers reach the platform together.',
    'The observers follow the edge of the hedge. Their notebooks arrive dry under their coats.'
  ),
  neighbourhood(
    [
      person(
        79,
        'Muna',
        'Bookbinder',
        'Each evening I bind the day’s loose receipts. On market days I need a longer ribbon.',
        'I used a second ribbon yesterday. A whole page of receipts came back with your name on it.'
      ),
      person(
        77,
        'Akram',
        'Printer',
        'My first print of the night is a blank sheet to catch yesterday’s ink.',
        'The blank sheets made a rather good stack of wrapping paper. The bookbinder took the lot.'
      ),
      person(
        81,
        'Hana',
        'Letter clerk',
        'The last collection leaves at the hour shown on the clock glass. I close the shutter a minute later.',
        'A child waited until the very last minute to post a letter. It was addressed to me.'
      ),
    ],
    'The evening readers are looking for a meeting place while the presses are running.',
    'Fit reading lamps by the clock',
    'Screen a quiet garden table',
    'Readers share the clock light. Akram brings the first fresh sheet straight to their table.',
    'Muna hangs a sheet of thick paper on the garden screen. The press noise recedes.'
  ),
  neighbourhood(
    [
      person(
        71,
        'Fadi',
        'Dock fitter',
        'When I was little, I thought every crane had its own name. Now I give them colours.',
        'The crews named the blue one after the first ship it unloaded. I wrote it under the colour.'
      ),
      person(
        60,
        'Zahra',
        'Cargo recorder',
        'I keep an empty line at the foot of every cargo list. Someone always arrives late.',
        'The last train was early. I used my empty line to write that down.'
      ),
      person(
        59,
        'Hamza',
        'Rail caller',
        'My nephew draws the railway from memory. He always gives the smallest cart the longest line.',
        'We measured his drawing against the real yard. The small cart really does go furthest.'
      ),
    ],
    'The crew needs somewhere to check crate numbers when the last train arrives.',
    'Light the freight signal',
    'Shelter the ledger stand',
    'Zahra reads the last number under the signal lamps. There is still one empty line on her list.',
    'The ledger stays dry beneath the new shelter. Hamza can read every number in the morning.'
  ),
  neighbourhood(
    [
      person(
        76,
        'Huda',
        'Seed keeper',
        'I turn the trays each time the window brightens. One leaf always gets ahead of the rest.',
        'That leaf has reached the rail. I marked its height on the back of the first delivery note.'
      ),
      person(
        71,
        'Anas',
        'Panel fitter',
        'Every spare silver strip becomes a tiny mirror for the far end of the gallery.',
        'Sunlight reached the farthest shelf this morning. I counted three new shoots there.'
      ),
      person(
        84,
        'Sahar',
        'Transit clerk',
        'I mark the start of the day when light reaches the white line. My watch is usually a minute early.',
        'The line and my watch agreed today. I let the early passengers know.'
      ),
    ],
    'Part of the gallery falls into shade when the ring turns. How should we share the bright end?',
    'Mark a lane with two lamps',
    'Give the window to a seed bed',
    'Transit passengers follow the lights along the inside wall. The outer window is clear for the growing trays.',
    'Huda sets the youngest trays at the window. Sahar takes the longer way round to see them.'
  ),
];
