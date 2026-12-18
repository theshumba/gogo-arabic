import { readDesk, longLimits } from './progress.js';

// The session notice outside already offers Afaf’s case. Put Sadiqa’s
// invitations on her own table and preserve every earlier conversation.
export function deskLooks(place, existing = place.looks) {
  if (place.id !== 'small-council') return [];
  const table = place.objects.find((o) => o.name === 'folio table' && o.kind === 'table');
  if (!table) return [];
  const [, , w, h] = table.frame;
  const squares = place.solid.filter(([x, y]) => {
    const px = x * 16 + 8,
      py = y * 16 + 8;
    return (
      px >= table.x &&
      px < table.x + w &&
      py >= table.y &&
      py < table.y + h &&
      !existing.some((l) => l.squares.some(([a, b]) => a === x && b === y)) &&
      ![...place.people, ...place.doors].some((o) => o.x === x && o.y === y)
    );
  });
  return squares.length
    ? [
        {
          name: 'Sadiqa’s table',
          squares,
          text: 'Three empty spaces in the register. Sadiqa leaves one for each account.',
        },
      ]
    : [];
}
const memories = new Map([
  [
    'contract-room|contracts',
    [
      'INQ-09',
      'One of the five stones has a white vein running up to a tiny door in the paper. Beneath the table Tahir is fitting his chair with a second wheel.',
      'Four pockets hang by the contracts. Only the first has a receipt in it. In the next one somebody has left a pea and a question in an extraordinarily neat hand.',
      'In the Marketplace, look at the contracts in Rim’s contract room off the Council court.',
    ],
  ],
  [
    'shared-kitchen|salt',
    [
      'INQ-08',
      'A little pot of salt has taken the place of Othman’s sixth cup. Around it are five plates. Someone has left the very last corner of each loaf unfolded for you to try.',
      'A pencil on a string just reaches the salt bowl. Under the tea man’s drawing of a spoon, somebody has put a question in a child’s hand. Does the seventh name come with another loaf?',
      'In the Marketplace, look at the salt in the shared kitchen off Produce Square.',
    ],
  ],
  [
    'makers-court|jars',
    [
      'INQ-07',
      'Salma has left a pad of sand among the jars. Iman took the two halves of the seal to the little door. In the clay beside them somebody has pressed two small, very floury thumbs.',
      'A flour sack is stretched between two jars. The baker is teaching her girls to draw a single ear of wheat. All three have given it much longer whiskers than yours.',
      'In the Marketplace, look at the jars drying outside Salma’s pottery in the Makers’ Court.',
    ],
  ],
  [
    'catalogue-hall|index cabinet',
    [
      'INQ-06',
      'One drawer has a little fish cut into the wood. The map inside has a new stop where the old carpenter waits with a pencil and a fresh pot of tea.',
      'Three fish on a folded page. The girl at Basil’s stand wants to know whether the ferry takes grandchildren. Her grandmother has promised to show her a real sail.',
      'In the Library, look at the index cabinet in the Catalogue Hall where Dima keeps her files.',
    ],
  ],
  [
    'script-court|chalk',
    [
      'INQ-05',
      'Three ribbons hang on the cord where the caretaker dries his handkerchiefs. A fourth ring has no name. Salim has a question for anyone who tries to fill it.',
      'There is a shallow tray on the low bench. Somebody has moved the upper thread down a little, just within reach of a very small hand.',
      'In the Library, find the chalk on the flat stone in the west garden of the Script School.',
    ],
  ],
  [
    'bookstall|small book',
    [
      'INQ-04',
      'A paper window with a little thumbprint frames the fruit stall in the market picture. The corner of a round white dish is just coming into view.',
      'The drawer slides out. The two names on the paper with the orange flowers are joined by a small round spot. Even the ink smells of blossom.',
      'In the Library, look at the small book at Basim’s bookstall.',
    ],
  ],
  [
    "caravan-road|Nabil's desk",
    [
      'INQ-03',
      'Three tiny mats sit between two pebbles. Sami has given up telling visitors how many cubits they make. A boy is measuring the journey with his little finger.',
      'Three little rolls with blue ties rest beside a pair of sandals. Safiya’s brother has left the thumbprints of a small boy and a grown man on the paper under them.',
      "In the Oasis, look at Nabil's desk on the Caravan Road.",
    ],
  ],
  [
    'date-store|storage jars',
    [
      'INQ-02',
      'Three clay tablets lie on the mat beside the blue jar. A boy has put the two with sunken marks face down. His little sister turns them over for the next reader.',
      'A slip with the name still blank lies beside the blue jar. The customer has brought a second dish. On the back a faint half-circle has a fourth little line.',
      'In the Oasis, look at the storage jars in Husna’s date store.',
    ],
  ],
  [
    'consultation-court|the small council room',
    [
      'HRG-48',
      'Three discs of olive wood are stacked at the entrance. Somebody has left a fourth beside them, just the size of the handle of your pen.',
      'A little green thread leads from yesterday’s page to today’s. Through the open window you hear a voice begin a sentence again. Everybody waits.',
      'At the Palace, look at the small council room from the Consultation court.',
    ],
  ],
  [
    'traveller-tent|water jars',
    [
      'HRG-47',
      'A long ladle hangs beside the drinking jars, waiting to go outside. The gardener has sewn a loop in the white apron to carry it back.',
      'Ten black pebbles are lined up beside the drinking jars. Ayub turns to a fresh page of the little book and leaves the bottom line empty.',
      'In the Oasis, look at the water jars in Safiya’s tent.',
    ],
  ],
  [
    'story-room|cushions',
    [
      'HRG-46',
      'Yusra’s cushion is a little wider than the door. The first reader to use it is still there. Nobody has turned the page for him.',
      'Ziyad’s cards lie beside the books. Somebody has stood one up against a jar. The reader on the next cushion waits until the card comes down.',
      'In the Marketplace, look at the cushions in the story room in the Evening Market.',
    ],
  ],
  [
    'harbour-quay|anchor',
    [
      'HRG-45',
      'A sheet pinned beside the anchor has Hani’s striped sail on the first line. There is an empty space in the middle. Hani and his mother are still there.',
      'The children have set two chairs beside the anchor. They take them down to the second pair of posts and try every seat before the next race.',
      'On the Coast, look at the anchor on the Arrival quay.',
    ],
  ],
  [
    'healer-court|waiting garden',
    [
      'HRG-44',
      'The baker passes the waiting garden with a little stool under his arm. A child wants a seat of her own between two pines, just big enough for her and a pear.',
      'A new map hangs over the seat by the road. There are three very careful cuts across the loaf above the bakery. The apple seller can point it out without getting off his cart.',
      'On the Mountain, look at the waiting garden at the healer’s court.',
    ],
  ],
  [
    'evening-square|lantern',
    [
      'HRG-43',
      'A folded market register is tied to the post. Beside two names sits a little drawing of a flight of steps. The bookseller’s seat is waiting for him by the story room.',
      'A small book hangs in a bag from the lantern post. A dot in the last word is a little boat. Beneath it the teacher has put the date the two schools next meet.',
      'In the Marketplace, look at the lantern in the Evening Market square.',
    ],
  ],
  [
    'pottery|clay',
    [
      'HRG-42',
      'In the clay someone has pressed the shape of a school ruler. Beside it, two tiny rolls of paper, one narrower than the other. Both bear the same teacher’s name.',
      'Beside the clay is a ball of string. The seller has tied a neat bow in it, keeping the last piece safe for the day Rabab opens the pot.',
      'In the Marketplace, look at the clay in Salma’s pottery on the Craft Streets.',
    ],
  ],
  [
    'timber-shop|tool rack',
    [
      'HRG-41',
      'The comb is back on its hook. Under the leather, where you would put your hand, is a second drawing of the boat with the narrow gap picked out in chalk.',
      'There is a new space on the tool rack and a small wooden chest under the bench. A stick of chalk sticks out where a handle ought to be. Bilal says he is waiting for his new apprentice to explain.',
      'On the Coast, look at the tool rack in Bilal’s timber shop at the boatyard.',
    ],
  ],
  [
    'keepers-yard|pasture gate',
    [
      'HRG-40',
      'Nuha nudges the gate with her knee. Through the gap between the boards you can see a row of green onion shoots. The one you planted is leaning towards the kitchen window.',
      'One bright line runs across the bar and the post. Under it is a new mark in chalk. Nuha’s little sister comes all the way up to the mark if she stands on her toes.',
      'In Farmland, look at the pasture gate in the keeper’s yard.',
    ],
  ],
  [
    'archive-gate|box of documents',
    [
      'HRG-39',
      'The documents are still sealed. Beside them are two books held open by a long thread. A finger has been laid under the name Dunya found on the extra page.',
      'The documents are still sealed. A piece of wood has been cut to fit the lid. Three hollows for three boxes. One more, empty, for the next interruption.',
      'At the Library, look at the box of documents outside the archive.',
    ],
  ],
  [
    'travellers-inn|low table',
    [
      'HRG-38',
      'A little bag of green cloth lies on the low table. Its brass button shines. The toe of a very small shoe peeps out beside it.',
      'A round impression in a piece of wax. Somebody has put a little mirror against it so you can see the letter the right way round.',
      'In Oasis Village, look at the low table in the travellers’ inn.',
    ],
  ],
  [
    'delivery-quay|the little bridge',
    [
      'HRG-37',
      'Two children have chalked a tiny courtyard at the end of the bridge. On the table are seven cups, one with a different handle.',
      'A paper boat has been tied to the ring. Tuesday and Thursday fill the sails. A length of blue wool disappears over the edge of the bridge.',
      'On the Coast, look at the little bridge at the delivery quay.',
    ],
  ],
  [
    'bakery|bread',
    [
      'HRG-36',
      'Beside a loaf with a little knot is an open book. The first name on Thursday’s list has been written with a finger dipped in flour.',
      'A narrow strip of bread paper sticks out of Iman’s book. Written on it is the time she lent Muna her ruler, down to the minute.',
      'In Oasis Village, look at the bread in Fatima’s bakery.',
    ],
  ],
  [
    'travel-lane|announcement board',
    [
      'HRG-35',
      'In the sand below the new notices a circle, a square and a triangle have survived the tide. The fourth mark is the print of a very small heel.',
      'The bench under the window has a folded card tucked into a crack. The empty square is smooth from the touch of a small thumb.',
      'On the Coast, look at the announcement board in the travel office lane.',
    ],
  ],
  [
    'pottery|jars',
    [
      'HRG-34',
      'A little plate rests by the largest jar. A name is written in the white centre. It belongs to a girl and to the fig tree her mother planted.',
      'Inside a box lid you recognise Bahij’s careful writing. On its other side someone has drawn a shoe. You turn the lid over in case the other one is there.',
      'In the Marketplace, look at the jars in the pottery.',
    ],
  ],
  [
    'account-room|ledgers',
    [
      'HRG-33',
      'There is a tiny blue cup beside each signature. A young clerk has tried to copy one. You can tell by the extra dot.',
      'A green pencil lies open across the ledger. Two little bundles in the cook’s picture have a birthday each, a quarter of an hour apart.',
      'In the Marketplace, look at the ledgers in the account room.',
    ],
  ],
  [
    'weavers-court|red cloth',
    [
      'HRG-32',
      'Behind the red cloth is a drawing of a shirt. A child has put one hand through the pocket and is waving out of the other side. Below the shirt are three lines above five little benches.',
      'Next to the red cloth a girl has borrowed two wooden clips. Both edges of her little curtain are held up. She has set out two cups side by side for visitors who arrive together.',
      'At Camp, look at the red cloth in the weavers’ court.',
    ],
  ],
  [
    'palace-gardens|fountain',
    [
      'HRG-31',
      'Beside the quiet fountain is a ticket for the exhibition. The clerk made it so long that it had to be folded into the shape of a boat before Ruba could take it home to her father.',
      'There is a little picture of a boat beside the fountain. On the inside of its sail two numbers are written next to each other, seven and eight. Maha has folded the answer into the name.',
      'In the Palace gardens, visit the fountain.',
    ],
  ],
  [
    'courier-desk|letters',
    [
      'HRG-30',
      'The letters have a new companion, a blank sheet with two holes in its tag. A little girl brings it back still tied. It is the only one whose picture she could not match to a door.',
      'Among the letters is a practice wrapper with two sentences outside. There is enough space between them for a very small hand to lay a letter down.',
      'In the Library, visit the letters at the courier desk.',
    ],
  ],
  [
    'sorting-yard|apple tree',
    [
      'HRG-29',
      'At the apple tree there is a drawing of the gate and two messages pinned side by side. A seat under a neighbouring tree has four legs. The first line on the seat is the old carpenter’s. His daughter has written the rest.',
      'A small board hangs from the apple tree. A barrow on the front is bigger than the tree itself. Two names on the back have been rubbed out and the two jobs have a neat green tick apiece.',
      'In Farmland, visit the apple tree in the sorting yard.',
    ],
  ],
  [
    'bakery|sign',
    [
      'HRG-28',
      'Two old friends have drawn a single soft loaf under the sign. A line goes down the middle. On one side is a child’s hand and on the other a hand very much like it.',
      'A little drawing under the bread sign has a fresh copy of the letter on the back. A space below it exactly fits Lubna’s short pen. The word for oven is there twice, just in case.',
      'In Oasis Village, look at the sign in Fatima’s bakery.',
    ],
  ],
  [
    'weigh-house|scale',
    [
      'HRG-27',
      'A little card swings from the scale. Two handles and a stripe near the bottom. A child has brought up the matching basket before anyone has read its number.',
      'Rana’s menu has a very small onion beside a cucumber. A strip of red palm leaf holds the card to the upright of the scale. Twelve little onions have gone into the jar.',
      'In the Desert Marketplace, look at the scale in the weigh house.',
    ],
  ],
  [
    'keepers-yard|trough',
    [
      'HRG-26',
      'A brass bell with no clapper hangs over the board. The first name the neighbours wrote is beside Friday, the day when Filfil carries nothing.',
      'Six small baskets sit by the trough. A green thread marks the first one. Beyond the fig trees a teacher is opening the little gate on the canal.',
      'In Farmland, look at the trough in the keeper’s yard.',
    ],
  ],
  [
    'library-welcome|chair',
    [
      'HRG-25',
      'An envelope rests on the chair. Beside the first word is another with the same letter in the middle. The reader and her visitor have worked out the old name together.',
      'A child has climbed onto the seat to read out the titles on his shelf. The last is a book he is making about two nails. He has not quite decided what to call it.',
      'In the Ancient Library, look at the chair in the welcome reading room.',
    ],
  ],
  [
    'smith-workshop|keys',
    [
      'HRG-24',
      'Beside the keys is a loop of thread with a little tag. Fadil has brought the scissors to the workshop. He opens them to see whether the loop is wide enough.',
      'A sheet with six names hangs beside the keys. Below it, Suhayb has attached a ring and a short length of blue cord. The instruction has been read aloud twice.',
      'In Oasis Village, look at the keys in the smith’s workshop off the Souk.',
    ],
  ],
  [
    'pass-gate|register board',
    [
      'HRG-23',
      'Someone has pinned up an inn card with a pair of empty boxes. Beside each one, Badr has written a little mīm. The explanation is in his own careful hand.',
      'The board has a fresh line in two hands. Up at the windows there are two lamps. A traveller on the far bank has just asked the men to speak one at a time.',
      'In Mountain, look at the register board by the Pass gate.',
    ],
  ],
  [
    'gallery-court|passage board',
    [
      'HRG-22',
      'A line of seven small squares has left a lighter strip on the board. The last one has a little chair on the back, two halves carefully brought together.',
      'The empty frame is still on the board. In the corner someone has drawn a box for the children to tick if they want to take their pages home.',
      'At the Palace, look at the passage board outside the Reading gallery.',
    ],
  ],
  [
    'harbour-quay|lighthouse',
    [
      'HRG-21',
      'At six sharp the keeper turns a key in a little box on the ferry. Behind the glass are two lines. One says night book and the other says breakfast.',
      'The clock at the quay reads a quarter past six. Anas has stitched a knot under the handle of the key box. Even in the dark his thumb will find it.',
      'On the Coast, look at the lighthouse from the harbour quay.',
    ],
  ],
  [
    'instrument-workshop|beam of light',
    [
      'HRG-20',
      'A white ribbon brushes the floor beside the cord. Eight small blue lines on the hem remind the pupil at the door to count everyone out.',
      'The room next door has gone quiet. Under the blue chalk are eleven slips of paper, each asking for the beginning of the speech again.',
      'In the Library, go inside the instrument workshop at the Observatory and look at the beam of light.',
    ],
  ],
  [
    'observatory-court|the instrument workshop',
    [
      'HRG-19',
      'On the little model from the gate, a box the size of a bean rests on the top step. You can carry it between two fingertips. There is a blue mark on the lid.',
      'One drop of water has dried on the model of the old steps. On the new stone beside it are two damp circles, just the width of fingers.',
      'In the Library, look at the instrument workshop across the Observatory courtyard.',
    ],
  ],
  [
    'departure-quay|gangway',
    [
      'HRG-18',
      'Each slot now carries a different mark. There is a fourth mark on the back of the ticket box, a large arrow pointing to the front. Suhail’s brother has signed it.',
      'A blue ticket is tied to the gangway by two threads. Between the two holes is a drawing of a chair. Its two arms are exactly one piece of wool apart.',
      'On the Coast, look at the gangway on the departure quay.',
    ],
  ],
  [
    'mountain-arrival|weather post',
    [
      'HRG-17',
      'There is a second white strip on the far side of the pass. A small hand has added the four knots. Under the post lie seven stones, six well worn and one with a bright blue dot.',
      'A brand new grain mill sits under the weather post. Beside it lies a very small heap of flour. It seems the girl has finally let her brother have a turn.',
      'On the first bend in Mountain Village, look at the weather post.',
    ],
  ],
  [
    'shared-kitchen|basket',
    [
      'HRG-16',
      'A slip folded straight down the middle. Hold it up to the window. Each of the two thumbs is pressing the print of the other. Underneath, someone has drawn an enormous wooden spoon.',
      'The school has sent a paper plate back to the kitchen. Two little cakes sit on it. Each cake has a very splendid moustache made out of raisins.',
      'In the shared kitchen in the Marketplace, look at the basket.',
    ],
  ],
  [
    'loom-tent|loom',
    [
      'HRG-15',
      'There are two pictures of a copper cup on the wall. In one, a pair of little suns shine on the water. The other has a single sun. An enormous blank sheet hangs beneath the pictures.',
      'Two wheels meet at the edge of a folded paper. Someone has sewn the pages together in blue wool. At the very top a tiny bird sits inside the rim of the first wheel.',
      'In the loom tent at Camp, look at Haniya’s loom.',
    ],
  ],
  [
    'joinery|plank',
    [
      'HRG-14',
      'Two tiny pictures are carved side by side on the underside of the wood. You have to crouch to see them. A little hand has polished the plane quite smooth.',
      'Someone has pinned a drawing to the end of the plank. Each pair of table legs has a number. Down in one corner an exceedingly long tail curls around a peg.',
      'In the Farmland joinery, look at the plank.',
    ],
  ],
  [
    'boatyard|work board',
    [
      'HRG-13',
      'A rope hangs from the end of the board. There is a letter on a wooden peg under it. A dozen voices give directions at once. The shipowner walks back to the store and starts again.',
      'Tiny masts made from reed pens stick out of a bowl below the board. A walnut boat carries a single almond. The only name on the order is Bahija’s.',
      'In the Coast boatyard, look at the work board.',
    ],
  ],
  [
    'palace-gardens|the young beds',
    [
      'HRG-12',
      'A pot has arrived from Salwa’s front step. There’s a slip tied to the stem in the boy’s hand. The roses are very popular. His customers now bring him drawings of their own.',
      'Two leaves in a school notebook lie open by the beds. A white jasmine flower and a yellow petal from the bakery window press together. The boy has drawn a loaf around them.',
      'In the Palace gardens, look at the young beds near the water channels.',
    ],
  ],
  [
    'market-arrival|parcel',
    [
      'HRG-11',
      'The parcel has a window cut in its sleeve. A little brass cup stares out from the first page, dent and all. A name runs across a strip of paper clear of the knot.',
      'A card is tucked into the string. It slides out to show a dented cup, then slips back into the book against a recipe for orange cakes. The edge smells faintly of honey.',
      'In the Marketplace, look at the parcel in the caravan arrival yard.',
    ],
  ],
  [
    'farm-square|trough',
    [
      'HRG-10',
      'Rafi’s cart has stopped here. Two full jars are tucked in beside a book. A strip of blue cloth marks the page where a bucket reappears, brimming with small red fruit.',
      'A new drawing is tied to the rail. By the table under the pomegranate tree, the sisters have found space for a fifth chair. It has two long ears sticking up behind it.',
      'In the Farm square in Farmland, look at the trough.',
    ],
  ],
  [
    'weavers-court|pattern board',
    [
      'HRG-09',
      'Pinned beside the drawing of Naima’s band is a pattern for a cotton bag. Someone has made a miniature one. Three tiny books peep out of the top.',
      'Someone has cut twelve paper windows in the picture of the book covers. A different flower peeps out of every one. The stems are all in Grandmother’s green.',
      'At the Weavers court in Camp, look at the pattern board.',
    ],
  ],
  [
    'observatory-court|sundial',
    [
      'HRG-08',
      'A striped scrap of canvas marks a place in the new notebook. The boy who wrote down the times has pressed a cup into the last page with no ink at all.',
      'One flag after another goes up in the bindery window. The fourth has a cup missing the very tip of its base. From here the handle looks impossibly small.',
      'At the Observatory in the Library, look at the sundial.',
    ],
  ],
  [
    'keepers-yard|rope',
    [
      'HRG-07',
      'Hisham’s drawing of a red lamp hangs beside the real one. Near the straw lies the other drawing. Each rope has its own picture.',
      'Between the folds of a paper Faraj finds a single straw, drawn beneath the impression of the dirham Salma gave back.',
      'In Farmland, look at the rope in the keeper’s yard.',
    ],
  ],
  [
    'workshop-court|the mill',
    [
      'HRG-06',
      'The miller has made his own blue tickets. The first says “Farida, quiet on the mill road.” The line about carts is blank. Beside the ticket someone has drawn two little bags of flour.',
      'A postcard lies on the mill step. Yusra has drawn a wide field and, in the corner, two tails hanging out of a very small patch of shade.',
      'In the Workshop court in Farmland, look at the mill.',
    ],
  ],
  [
    'village-corner|well',
    [
      'HRG-01',
      'Huda has left the basket maker a sheet in a dry crack above the bucket. Two careful rings on the front. A small, muddy paw on the back.',
      'Two names under a pebble. The lower one is Huda’s this week. A wet nose has pushed the pebble to the edge of the paper.',
      'In Oasis, look at the well on the village corner.',
    ],
  ],
  [
    'palace-gate|the garden office',
    [
      'HRG-02',
      'The gardener has pinned up two yellow samples from Nada’s yard. Hold them together and there is a line as fine as the vein of a mint leaf.',
      'A strip of bare wood leans against the lemon tree. A mint leaf on the bottom, a little lemon above. The garden has ordered a strip just like Muna’s.',
      'In the Petition court at the Palace, look at the garden office.',
    ],
  ],
  [
    'souk-bakery|oven',
    [
      'HRG-03',
      'Beside the oven is the new card for Rim’s cakes. Under Zayd’s name someone has hung a drawing almost as big as the door. Salwa’s brother has signed it in red.',
      'A second card hangs beside the oven. Under the two lines about Rim and Zayd there is a picture of a cup. Two small hands have signed the drawing.',
      'In Oasis Village, look at the oven in the Souk bakery.',
    ],
  ],
  [
    'farm-square|basket',
    [
      'HRG-04',
      'The basket smells faintly of figs. Under the handle is a label from the school roof. The child who wrote Wednesday has added a picture of his chair.',
      'A green loop holds the handle together. Beside it is a scrap of cloth with six knots. Lubna has mended every school basket and started on the farm’s.',
      'In Farmland, look at the basket in the farm square.',
    ],
  ],
  [
    'script-court|the school house',
    [
      'HRG-05',
      'A wooden block comes sliding out under the school door. Rafi follows it on his knees. Without the block, he says, the boat will sail straight past the village.',
      'Somebody has left a trail of flour along the paper river in the school window. A little boat rests in it. The captain has come back from the bakery.',
      'At the Script School in the Library, look at the school house.',
    ],
  ],
  [
    'palm-groves|date palm',
    [
      'INQ-01',
      'Through the hut window you can see your map hanging beside Omar’s seat. The space for a name is still there. A fine line of green ink follows the bend.',
      'Three white pebbles, each with Salim’s blue line, mark the path by the old washing steps. The tracks of two pairs of sandals go past them in opposite directions.',
      'In Oasis, look at the date palm in the palm groves.',
    ],
  ],
]);
export const fieldStops = [...memories].map(([key, [id]]) => [id, ...key.split('|')]);
const trails = new Map([...memories.values()].map(([id, , , hint]) => [id, hint]));
export const trailFor = (id) => trails.get(id);
export function fieldNote(place, name, storage) {
  const row = memories.get(place + '|' + name);
  if (!row) return;
  const [id, ...texts] = row;
  const file = readDesk(storage).log?.files[id];
  if (file?.marks.length !== longLimits[id] || !file) return;
  return texts[Number(file.choices.at(-1))];
}
