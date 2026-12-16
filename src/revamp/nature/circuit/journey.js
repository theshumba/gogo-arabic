// Original draft text for play. Word keys point at existing learning entries.
// Each seven-place index belongs to its map. Route digits name real mats.
// The seven orders at a stop follow the saved pasture order. The eighth
// order is a long local final. Arrows are made of separate walkable legs.
import { WORDS } from '../../../data/opening/learning.js';
import { places } from './places.js';
export const subjects = [
  'Water line',
  'Straight run',
  'Flower beds',
  'Lanterns',
  'Twin posts',
  'Tree shade',
  'Seed hunt',
];
function stop(rival, craft, problem, signs, projects, watch, ending) {
  return {
    rival,
    craft,
    problem,
    signs: signs.split(' '),
    projects: projects.map(([name, course, brief, done], index) => ({
      name,
      index,
      route: [...course].map((n) => Number(n) - 1),
      brief,
      done,
    })),
    watch,
    ending,
  };
}
export const chapters = [
  stop(
    'Huda',
    'Map printer',
    'Two school groups followed the same set of arrows. Both reached a waterfall, but on opposite banks.',
    'maa masar zahra habl ishara waraqa kharita',
    [
      [
        'Wet margins',
        '631',
        'Follow the duck to collect the tracing paper. Take the flower path to the water.',
        'Two beak marks sit exactly where the channel splits. Huda keeps both.',
      ],
      [
        'A dry way round',
        '246',
        'Take the post horse around the bend. Check where a paper tube will stay dry.',
        'A dotted blue line curves around the spray.',
      ],
      [
        'A gap in the hedge',
        '324',
        'Find a way from the flowers to the rope rail without closing the grazing lane.',
        'The fold keeps its path. Little green chevrons lead the class around it.',
      ],
      [
        'A sign at eye level',
        '451',
        'Watch where the goose stops to look. Test a lower sign for small readers.',
        'A child can now follow the blue arrows without standing on tiptoe.',
      ],
      [
        'Two bundles',
        '652',
        'The spare signs are on the other bank. Bring the camel to meet both porters.',
        'One parcel goes to each bank. This time the arrows point to one another.',
      ],
      [
        'When the herd comes',
        '721',
        'Walk the map backwards with the grazing party and mark the busy turn.',
        'A broad green verge leaves room for the herd and the school line.',
      ],
      [
        'A small correction',
        '3645',
        'The hen scratched a mark in a draft. Find the clean copy and check the sign.',
        'The scratch becomes a symbol for a footpath. Huda adds it to the margin.',
      ],
      [
        'Meet in the middle',
        '2631547',
        'Take the class map along both banks. Deliver the finished page at the final board.',
        'Huda sets two tiny figures on opposite banks. Both fingers meet at the crossing.',
      ],
    ],
    [
      [
        'A print in the silt',
        'Two damp dots lead away from the water. Follow the low bank from the public path.',
        'At the bend a frog settles under a broad leaf. Leave the edge open.',
        'maa',
        '314',
      ],
      [
        'Footsteps overhead',
        'The railing rattles when groups crowd the bend. Check the quieter route around it.',
        'The printer draws a waiting spot away from the water.',
        'sukun',
        '546',
      ],
      [
        'The little crossing',
        'New visitors stand on the old shortcut. Set the picture board where they can watch at a distance.',
        'Huda stamps a leaf beside the new lookout. A frog climbs into view.',
        'himaya',
        '257',
      ],
    ],
    'The next school map opens down the middle, like a book with a river for a spine.'
  ),
  stop(
    'Yusuf',
    'Mill runner',
    'The mill wheel turns beautifully. The flour queue winds right across the flower beds.',
    'mathana qamh salla badhra daw khubz tariq',
    [
      [
        'The low bridge',
        '315',
        'Trace a clear water route past the mill. Check the light on the bridge.',
        'A bright marker doubles in the millpond. It can be seen from either side.',
      ],
      [
        'First delivery',
        '246',
        'Escort the baker’s first cart from wheat store to seed counter and bread stall.',
        'The first loaf arrives so early that Yusuf still has flour on both sleeves.',
      ],
      [
        'Wide enough',
        '432',
        'Find a return lane for the flock beside the bakers’ baskets.',
        'Two lines of hoof marks fit side by side beyond the baskets.',
      ],
      [
        'The late bell',
        '571',
        'Test the lamps on the long road back after the last cart leaves.',
        'Even the smallest lantern makes a patch of gold on the wheel.',
      ],
      [
        'The empty basket',
        '3267',
        'Return two borrowed baskets along the road. They belong on opposite sides.',
        'The far stall has its baskets back. Yusuf learns to tie on coloured tags.',
      ],
      [
        'A pause for hay',
        '217',
        'Set a pause in the cattle walk so carts can leave the mill first.',
        'Two ruts in the dust cross the path while the cows rest in the shade.',
      ],
      [
        'Gleaners',
        '4253',
        'Follow the hen along the edge. Record where loose grain needs a tray underneath.',
        'A shallow tray slides under the scales. No more grains roll into the channel.',
      ],
      [
        'Bread by noon',
        '4215736',
        'Lead a full morning round. Open the seed stall first and end at the bakery.',
        'The queue fits between the two chalk marks. Yusuf gives the first loaf to his sister.',
      ],
    ],
    [
      [
        'Yellow dust',
        'The keeper noticed traces of yellow at the edge of the seed counter. Find the flowering strip.',
        'A bee visits the last two open flowers. The strip needs room.',
        'zahra',
        '423',
      ],
      [
        'The missing corner',
        'Baskets are creeping back onto the flowers. Mark a clear route for them.',
        'A line of low pegs keeps every basket on the path.',
        'watad',
        '376',
      ],
      [
        'A second colour',
        'Compare the early flowers with the far corner. Look without touching the stems.',
        'A blue flower opens near the wheel. A second bee crosses the lane.',
        'lawn',
        '154',
      ],
    ],
    'Yusuf uses his old bread board for a sketch of the flowers, and gives the bees a lane of their own.'
  ),
  stop(
    'Rima',
    'Harbour clerk',
    'The return ferry has a new berth. The old lamp still points the queue towards a stack of crates.',
    'sunduq qarib manara habl shiraa daftar iyab',
    [
      [
        'Two reflections',
        '231',
        'Trace the little boat’s reflection to the light tower, then mark the dry crate lane.',
        'Rima draws a double lamp on the harbour slate. The reflection is the second one.',
      ],
      [
        'A foot passenger',
        '146',
        'The ferry clerk needs a safe walk from the crate yard to the passenger list.',
        'A strip of ochre paint ends neatly at the open book.',
      ],
      [
        'Wool at the quay',
        '614',
        'Test the path for a basket of wool coming off the boat. Leave the rope lane clear.',
        'The wool merchant switches to a narrow trolley. Everyone can pass.',
      ],
      [
        'Look both ways',
        '532',
        'The returning crew can see a lamp, but which one? Trace it back to their boat.',
        'A second stripe makes the tower unmistakable from the quay.',
      ],
      [
        'At the far bollard',
        '157',
        'Check where pack guests can stop before boarding the return ferry.',
        'Rima puts a little roof over the last waiting place.',
      ],
      [
        'Sun on the slate',
        '764',
        'Find a cool place for the herd to stop while the clerk counts the party.',
        'The chalk stays crisp under the shade. Nobody has to count again.',
      ],
      [
        'Loose labels',
        '4126',
        'Find where the cargo labels have blown. Bring the numbers back to the book.',
        'Every crate has a large letter and a matching entry.',
      ],
      [
        'The blue sailing',
        '6312457',
        'Carry Rima’s passenger list through the whole harbour and mark the way home.',
        'A blue flag rises and every waiting family finds the right boat.',
      ],
    ],
    [
      [
        'A pale line',
        'Follow three pale marks on the water from the quay. Give the bird space.',
        'The swan turns away from the crowded berth and coasts under the far rail.',
        'qarib',
        '623',
      ],
      [
        'No wake',
        'The clerk needs a quieter waiting area for the next boat. Inspect both ends of the rope walk.',
        'Rima leaves the board facing away from the sheltered water.',
        'sukun',
        '451',
      ],
      [
        'Return tide',
        'Look again from the landward side. Check that everyone can see without crowding.',
        'White feathers drift past the sign. Nobody needs to lean over the rail.',
        'iyab',
        '742',
      ],
    ],
    'Now Rima lights the striped tower first. The sheltered side stays dark and quiet.'
  ),
  stop(
    'Lina',
    'Courtyard gardener',
    'Every stall wants the poolside seats. Lina has promised part of the arcade to the children’s drawing table.',
    'zill maqad khashab hadiqa zahra qumash nafidha',
    [
      [
        'The dry seat',
        '152',
        'Find the chair that stays dry after the fountains rise. Leave a flower beside it.',
        'A tiny petal stays perfectly dry on the seat.',
      ],
      [
        'Morning boards',
        '364',
        'Guide the timber handcart to the cloth stall, then to the garden.',
        'The new drawing table sits low enough for every child.',
      ],
      [
        'Thread in the hedge',
        '516',
        'Take the long way round the wool stall. Look for loose thread near the flowers.',
        'Lina wraps the loose end around a smooth spool.',
      ],
      [
        'Clear view',
        '742',
        'Walk the steps seen from the window. Keep a gap for the little ones.',
        'The front row has no high-backed chairs. The garden fills the window.',
      ],
      [
        'Stall cloth',
        '613',
        'Check both posts for a cloth roof between shade and lumber store.',
        'A cool blue awning covers the workbench.',
      ],
      [
        'Fountain pause',
        '245',
        'Give the herd a shaded lane when the seated audience arrives.',
        'The narrow end of the garden stays clear for the herd.',
      ],
      [
        'A missing corner',
        '5713',
        'Look for the wooden frame that slipped from a drawing. Check the window ledge.',
        'The frame fits. A first painting hangs from the new post.',
      ],
      [
        'Seven chairs',
        '2136547',
        'Help Lina set up the courtyard show. Finish at the gallery window.',
        'Seven chairs face a single painting that is wider than its table.',
      ],
    ],
    [
      [
        'A folded leaf',
        'Lina saw two orange wings close together. Find a place to watch from the path.',
        'A butterfly opens its wings. The smallest child chooses orange chalk.',
        'lawn',
        '351',
      ],
      [
        'The shaded row',
        'Look for a break in the flowers between the shade and the seats.',
        'A new planter replaces an empty chair.',
        'zill',
        '124',
      ],
      [
        'Paper wings',
        'Check the visitors’ sketching route from the window back to the garden.',
        'The group leaves the flowers untouched. The drawing table fills with colour.',
        'waraqa',
        '765',
      ],
    ],
    'Lina hangs the sketches in a long strip, exactly the length of the butterfly path.'
  ),
  stop(
    'Ilyas',
    'Well steward',
    'The road out of the palm court has no shade marks. The caravan missed its rest on the last visit.',
    'raml maa misbah bir nakhla zill haqiba',
    [
      [
        'Water first',
        '724',
        'Check the water stop before the bag train arrives at the well.',
        'A blue cup hangs where the first walker can see it.',
      ],
      [
        'The short crossing',
        '134',
        'Walk the dry courier route past the lamp. End at the old well.',
        'The messenger reaches the bucket before the sand gets into the pages.',
      ],
      [
        'Two patches of green',
        '256',
        'Follow the sheep along the watered edge and check the shade by the palm.',
        'The steward leaves a strip of grass outside the ropes.',
      ],
      [
        'Light in the dust',
        '312',
        'Set out from the lamp. Find the low water sign through the dusty turn.',
        'Ilyas fixes a bright band around the low post.',
      ],
      [
        'The empty sling',
        '7546',
        'Bring a spare bag to the rest stop. Count the palm posts on the way.',
        'The caravan now has a sling for the maps and a separate sling for cups.',
      ],
      [
        'A long drink',
        '642',
        'Walk the herd back from the shaded wall. Check that the path is wide enough.',
        'A chalk arrow keeps the path open when the next queue forms.',
      ],
      [
        'A trail of dates',
        '5173',
        'Inspect a dropped bag at the sand bend. Mark where the cart should turn.',
        'The torn bag goes to the mender before the lamp round.',
      ],
      [
        'The shade map',
        '1724356',
        'Lead the first marked caravan from open sand to the cool rest stop.',
        'The return party arrives with cups still full. Ilyas hangs the map under the roof.',
      ],
    ],
    [
      [
        'Small arcs',
        'Look for faint curves at the sand edge. Stay on the marked paving.',
        'A dark scarab is moving by the palm planter.',
        'raml',
        '132',
      ],
      [
        'A safer edge',
        'The queue is spilling onto the loose sand. Find a place for the guide cord.',
        'A cord gives the planter a generous border.',
        'habl',
        '475',
      ],
      [
        'New tracks',
        'The steward saw fresh marks near the shaded shelf. Record the view from the lane.',
        'A neat row of arcs appears again, outside the queue.',
        'zill',
        '653',
      ],
    ],
    'A second map, just a little drawing of the sandy verge, hangs under the caravan chart.'
  ),
  stop(
    'Nadia',
    'Carpet mender',
    'Four similar arches and four bales with no labels. Nadia recognises a carpet by the shape of its border.',
    'bawwaba nasij mighzal suq dafira qumash makhzan',
    [
      [
        'A wavy border',
        '241',
        'Trace the path of the blue cloth past the stall. Carry a drawing back to the gate.',
        'Nadia recognises a line of waves along the blue cloth.',
      ],
      [
        'East to west',
        '7642',
        'Collect the folded cloth from the far end and deliver it to the weaver.',
        'The first empty shelf has a neat stack of folded fabric.',
      ],
      [
        'White thread',
        '325',
        'Bring a spool to the workbench. Check the path for the wool party.',
        'A missing white braid runs along the final corner.',
      ],
      [
        'One arch too many',
        '417',
        'Check which arch leads back to the storehouse. Mark it clearly for the next visitor.',
        'Nadia hangs a narrow red cloth at the right door.',
      ],
      [
        'Pack in pairs',
        '6537',
        'The two braid samples belong together. Walk the pack route to the store.',
        'The sample book opens flat across two shelves. The pair fit together.',
      ],
      [
        'Outside the stall',
        '524',
        'The cattle party needs the outside lane to stay cool. Check where the stall ends.',
        'Nadia rolls the last rug back one turn. Every hoof fits on the path.',
      ],
      [
        'Short ends',
        '3615',
        'Gather thread ends near the spindle. Carry the little bag back for braiding.',
        'Nadia knots a sample tassel. The child who found it chooses the colours.',
      ],
      [
        'An open shop',
        '7621354',
        'Return the finished carpets to the right arches. Bring the sample book to market.',
        'Four owners find their patterns straight away. Nadia stitches her name into a corner.',
      ],
    ],
    [
      [
        'Shadow on the rock',
        'Find the ranger’s viewing point from inside the market. Stay away from the ridge.',
        'The vulture settles above the quiet arch. A wing casts a long shadow.',
        'zill',
        '314',
      ],
      [
        'A message for the ranger',
        'The ranger has received a protected bird report. Carry the sealed message between public desks.',
        'The ranger takes over. Visitors use the inner arcade while the ridge is checked.',
        'himaya',
        '276',
      ],
      [
        'Room above',
        'The ridge remains closed to visitors. Check the new signs from the public gallery.',
        'A broad shadow crosses the carpet stall. The ranger reopens the viewing board.',
        'ishara',
        '547',
      ],
    ],
    'The next carpet has four arches and a line of afternoon shade woven into the border.'
  ),
  stop(
    'Samir',
    'Raft grower',
    'The raft gardens are finally afloat. A visitor picking up a single tray has to cross the entire market twice.',
    'jazira salla badhra qamh shiraa habl hasad',
    [
      [
        'Below the ropes',
        '412',
        'Follow the island edge. Check where a basket can wait without blocking the landing.',
        'Samir hangs a numbered hook at the first landing.',
      ],
      [
        'Seeds by sail',
        '356',
        'Walk out to meet a seed delivery before the next sail comes in.',
        'A crate reaches the sowing tray in one crossing.',
      ],
      [
        'A green strip',
        '143',
        'Find a quiet way past the wheat baskets to the new seed racks.',
        'The grazing strip and the seed path no longer overlap.',
      ],
      [
        'Count the sails',
        '534',
        'Check the far landing from the lookout. Signal the wheat team when the sail appears.',
        'A green flap goes up. The raft crew know exactly where to tie up.',
      ],
      [
        'Carry the returns',
        '7265',
        'Return the empty harvest baskets to the sail crew. Try the new hook.',
        'All the baskets nest together, just as Samir hoped.',
      ],
      [
        'Cool boards',
        '267',
        'Check the outer boards for a place to rest alongside the harvest party.',
        'A damp canvas roof turns the far landing into a cool porch.',
      ],
      [
        'A little spill',
        '3421',
        'Mark which tray is leaking seed. Bring a spare basket to the island.',
        'A woven liner catches every loose grain.',
      ],
      [
        'One trip home',
        '5134267',
        'Test the complete market loop with all the teams. End beside the crop trays.',
        'One trip is enough. Samir saves an empty raft for afternoon visitors.',
      ],
    ],
    [
      [
        'Under the boards',
        'Look for small marks below the seed counter. Watch from the next raft.',
        'A little mouse slips behind the edge of a planter.',
        'badhra',
        '132',
      ],
      [
        'A quiet tunnel',
        'Samir will keep one low branch pile. Trace a lane for the returning baskets.',
        'The branch pile stays in place. The porters use a different landing.',
        'masar',
        '267',
      ],
      [
        'An open corner',
        'Count which raised trays have covers. Keep the shelter corner clear.',
        'The mouse appears briefly at the opening and disappears behind a leaf.',
        'malja',
        '543',
      ],
    ],
    'Samir makes a fold-out market map with an empty corner labelled quiet.'
  ),
  stop(
    'Maryam',
    'Glass cleaner',
    'A class is coming to see how light moves over the seedlings. Steam has erased every chalk mark on the windows.',
    'tibaa nafidha waraqa maa daw zahra shams',
    [
      [
        'Drops on glass',
        '426',
        'Compare the water marks at the window with the first flower labels.',
        'The lowest mist line sits exactly level with the first leaf.',
      ],
      [
        'Quick copies',
        '325',
        'Carry dry labels from the paper desk to the light table.',
        'The new labels slide into clear sleeves.',
      ],
      [
        'Soft cloth',
        '162',
        'Find where a cloth can dry without brushing the flowers. Stop at the window.',
        'A low peg under the window holds the cloth away from the leaves.',
      ],
      [
        'The first ray',
        '753',
        'Follow the sun stripe across the glass. Bring a tracing back to the class.',
        'There are three pencil marks on the floor and three bright squares beside them.',
      ],
      [
        'A long shelf',
        '3714',
        'Take the drawings outside to check the print, then return to the covered pool.',
        'The water shelf fits every page without a single page touching the pool.',
      ],
      [
        'Deep green',
        '645',
        'Trace a shaded return for the grazing team. Check what light reaches the path.',
        'A thin curtain keeps the walkway cool without shading the flower beds.',
      ],
      [
        'Two new labels',
        '2136',
        'Follow the hen beside the work table. Find the fallen label and copy it.',
        'Both labels go on the planter. One is short enough for little readers.',
      ],
      [
        'The moving square',
        '2531467',
        'Recreate the full morning diagram. Leave the last piece in the sun.',
        'The class steps along the diagram. A rectangle of light rests on the final mark.',
      ],
    ],
    [
      [
        'At the open panes',
        'Spot a pair of wings beyond the sunny side of the glass. Watch the gap from a distance.',
        'A butterfly slips through a wide opening. Maryam leaves the passage clear.',
        'nafidha',
        '725',
      ],
      [
        'A bright patch',
        'A large board blocks the sunny flower stand. Find another place for it.',
        'A small sign fits beside the paper table. The big board moves outside.',
        'shams',
        '634',
      ],
      [
        'A drawing in chalk',
        'Look from the dry side of the pool for the resting place on the flowers.',
        'The class draws the open panes and the shape of the flower below them.',
        'zahra',
        '416',
      ],
    ],
    'Maryam lets the chalk squares fade, then teaches the next class how to find the light again.'
  ),
  stop(
    'Jamal',
    'Rain recorder',
    'The book of showers has a blank page. Water ran down the steps and washed the ink into a blue puddle.',
    'matar jidar daftar sahab majra maa zill',
    [
      [
        'The first drop',
        '125',
        'Trace the wet line from the rain board along the wall to the channel.',
        'A pencil line replaces the trail that the sun has already dried.',
      ],
      [
        'A dry book',
        '347',
        'Find a covered route past the cloud dial for a new record book.',
        'Jamal wraps the book in a sleeve made from an old awning.',
      ],
      [
        'Leaves in the run',
        '562',
        'Show the terrace crew where leaves have gathered near the wall.',
        'A basket stands ready at the end of the channel.',
      ],
      [
        'Watching the sky',
        '413',
        'Check the cloud mirror before reading the rain mark. Call at the desk.',
        'Jamal draws the clouds as well as counting the wet steps.',
      ],
      [
        'The covered stairs',
        '7653',
        'Carry the shelter pegs down to the water landing and back to the recorder.',
        'A narrow roof takes shape above the drying table.',
      ],
      [
        'Under the eaves',
        '271',
        'Check the shaded route from the wall to the rain board for the herd.',
        'The cattle party can wait under cover while the steps drain.',
      ],
      [
        'A little broom',
        '2164',
        'Check where the small broom was last used. Return it to the high shelf.',
        'Jamal ties a blue thread to the handle so everyone knows where to return it.',
      ],
      [
        'The missing page',
        '4125673',
        'Make one full weather round and leave a new account in the book.',
        'The blue puddle is dry. Jamal presses the new record between two clean boards.',
      ],
    ],
    [
      [
        'Wide ripples',
        'Watch the pool from the public steps. Look for the wide ripple away from the falls.',
        'A capybara raises its head beside the falling water.',
        'maa',
        '541',
      ],
      [
        'A clear channel',
        'The keeper has closed the edge while a team clears litter. Mark a dry viewing route.',
        'The steps are open again. The pool edge stays behind the rail.',
        'majra',
        '673',
      ],
      [
        'Back to the spring',
        'Find the viewing window shaded by the terrace wall. Stay off the bank.',
        'A brown head bobs in and out of the new shadow.',
        'jidar',
        '421',
      ],
    ],
    'Jamal draws the pool beneath every cloud diagram. Even a dry page has a little water on it.'
  ),
  stop(
    'Salma',
    'Lodge host',
    'The snow has covered the low path markers. Visitors can remember the lodge, but the walk back down is a puzzle.',
    'thalj bard misbah bayt dif hatab malja',
    [
      [
        'Bright ice',
        '214',
        'Follow the stream towards the snow markers. Note which turn points to the lodge.',
        'Salma marks the correct turn with a blue cap.',
      ],
      [
        'Light round',
        '345',
        'Walk the lamp route from the old post to the warming room.',
        'The courier can see a lamp through both windows of the lodge.',
      ],
      [
        'The wool basket',
        '752',
        'A basket of warm cloth is due at the cold-side desk. Check the shelter first.',
        'A rolled blanket fits neatly under the desk.',
      ],
      [
        'Lights in order',
        '431',
        'Look back at the lodge from each side of the lamp. Check the snow marker.',
        'The last light hangs just high enough to clear the snow.',
      ],
      [
        'A pair of panniers',
        '6547',
        'Help the porters return the empty panniers to dry storage at the shelter.',
        'Salma leaves two hooks by the shelter door.',
      ],
      [
        'The warm bend',
        '574',
        'Check a sheltered bend for the herd between the warming room and house.',
        'The first calf chooses the sheltered side. The rest of the herd follows.',
      ],
      [
        'A trail of chips',
        '6213',
        'Walk the clean path from the wood rack. Note where the sweepers should start.',
        'A row of neat wood shavings ends in the keeper’s bin.',
      ],
      [
        'Home before dusk',
        '3267514',
        'Test the new snow route in both directions. Bring the whole party back to the lodge.',
        'A family counts the lamps all the way back. There is hot fruit tea by the door.',
      ],
    ],
    [
      [
        'The open pool',
        'A patch of water stays clear beside the snow path. Look from the dry bridge.',
        'A frog is visible at the edge of the open pool.',
        'thalj',
        '421',
      ],
      [
        'A lower voice',
        'Snow visitors call to each other across the little pool. Find a quiet route to the lodge.',
        'Salma draws a meeting spot on the other side of the stairs.',
        'sukun',
        '345',
      ],
      [
        'By the far rail',
        'Look for the first change on the sunny side. Leave the sheltered edge undisturbed.',
        'A line of meltwater reaches the stones. A small head appears between them.',
        'daw',
        '762',
      ],
    ],
    'Salma adds the pool to her snow map. A small blue circle marks a place to stop talking and look.'
  ),
  stop(
    'Tariq',
    'Cartwright',
    'A wheel sticks at the orchard turn. The fruit carriers have started carrying every basket by hand.',
    'shajara salla warsha khashab haql suq hasad',
    [
      [
        'Water on the rim',
        '142',
        'Trace wet marks below the tree. Show the cartwright where the basket wheels turned.',
        'A thin curve in the dust shows that the wheel came too close to the bank.',
      ],
      [
        'A lighter cart',
        '327',
        'Walk the new pickup route from workshop to harvest stand.',
        'The cart rolls past the turning post with a hand’s width to spare.',
      ],
      [
        'Past the timber',
        '451',
        'Guide the grazing party past the wood rack to the far tree.',
        'A short gate makes a passing place between the rows.',
      ],
      [
        'What rolled away',
        '635',
        'Look from the market towards the workshop. Find where the loose fruit rolled into the field.',
        'Tariq adds a low lip to the shelf. The oranges stay in line.',
      ],
      [
        'The full basket',
        '2763',
        'Visit the harvest collectors and bring the market tags back to the workshop.',
        'Tariq makes two deep trays exactly the width of the market tags.',
      ],
      [
        'A wide turn',
        '516',
        'Check the cattle turning space under the tree before the market carts arrive.',
        'A little crescent of shade fits right inside the turning circle.',
      ],
      [
        'Picking up the pieces',
        '1247',
        'Find the box of spare pegs near the baskets. Take the tally to the harvest stand.',
        'Every peg has a slot in a tray. The missing one is under the handle.',
      ],
      [
        'The first full load',
        '3541276',
        'Take the finished cart on its first complete run and deliver the fruit to market.',
        'Six baskets arrive in one trip. Tariq draws a small orange beside the date.',
      ],
    ],
    [
      [
        'Above the blossom',
        'Listen from the marked path and find the flowering row beside the orchard.',
        'A bee lands on the lowest flower. The path stays a full pace away.',
        'shajara',
        '514',
      ],
      [
        'Leave a strip',
        'The cart crew needs a parking place clear of the blossoms. Check both ends of the lane.',
        'The spare cart stands by the workshop. The blossom strip lies open.',
        'warsha',
        '273',
      ],
      [
        'The last row',
        'Follow the public path around the last flowering strip to the viewing bench.',
        'Tariq leaves that row uncut. A second patch of flowers opens at the far end.',
        'haql',
        '645',
      ],
    ],
    'The first basket of the season goes to the gardener who kept the blossom strip clear.'
  ),
  stop(
    'Amal',
    'Ferry pilot',
    'All eleven stops have sent a page for the new keepers’ atlas. The binder is waiting on the last boat.',
    'qil kitab ghurub mallah jazira khatm ruju',
    [
      [
        'The first leaf',
        '425',
        'Escort the sailor’s parcel to the book desk. Take the protected copy to the island.',
        'Amal opens a picture of two waterfalls. The light on the page looks almost wet.',
      ],
      [
        'A late parcel',
        '312',
        'Meet the runner at the sunset flag and bring the final loose page to the binder.',
        'The last page is just a sketch of a cart. The binder smiles at the little orange.',
      ],
      [
        'A woollen cover',
        '256',
        'Take the cloth sample across the island to the seal desk.',
        'A woven cover keeps the atlas from sliding along the bench.',
      ],
      [
        'The signal',
        '163',
        'Check the seal desk from the sailing point. Find the flag that means the book is ready.',
        'One clear signal crosses the harbour. The binder folds away the last sheet.',
      ],
      [
        'Two copies',
        '6217',
        'Collect a copy for the village and one for the travelling crew. Check both at the return post.',
        'The binder has put one of the blue maps in each copy.',
      ],
      [
        'Time for the herd',
        '754',
        'The cattle party needs a wide wait before boarding. Check the island path with the pilot.',
        'The ferry pauses for one more crossing. Everyone has a quiet place on deck.',
      ],
      [
        'In the margins',
        '4276',
        'Find the last loose slip in the book and return it to the seal desk.',
        'A small flower drawing fits inside the back cover. The seal goes on.',
      ],
      [
        'The twelfth page',
        '2354617',
        'Bring every station mark home. Leave room on the final page for the next keeper.',
        'Amal writes the name of your team on the twelfth page. A clean sheet waits behind it.',
      ],
    ],
    [
      [
        'Quiet water',
        'Find a view across the water without going onto the edge of the jetty.',
        'A swan drifts through the reflected light from the ferry.',
        'ghurub',
        '243',
      ],
      [
        'A landing apart',
        'The pilot wants an empty berth between the waiting crowd and the sheltered water. Check the signs.',
        'A second landing sign takes the foot passengers to the far boat.',
        'jazira',
        '561',
      ],
      [
        'One last look',
        'Follow the landward path with the keeper. Note the final sighting in the atlas.',
        'A white wing lifts against the evening water. The last boat leaves quietly.',
        'kitab',
        '742',
      ],
    ],
    'Amal sends the new atlas upriver. In the first schoolroom Huda recognises the river drawn like a fold.'
  ),
];
export const byName = (id) => WORDS[id].en;
export function assignment(id, index) {
  const c = chapters[id];
  if (!c || !Number.isInteger(index) || index < 0 || index > 10) return null;
  if (index < 8) return c.projects[index];
  const [name, brief, done, word, order] = c.watch[index - 8];
  return { name, index, brief, done, word, route: [...order].map((n) => Number(n) - 1) };
}
export function sign(id, n) {
  return chapters[id].signs[n];
}
export const watchName = (id) => places[id].watch.replace(/^./, (c) => c.toUpperCase());
