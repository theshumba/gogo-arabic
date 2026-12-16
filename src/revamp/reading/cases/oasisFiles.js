// Pockets of the same streets, adapted from CAS-OAS. Keep the English
// discovery, field address and lasting outcomes separate from the text.
function pocket(
  number,
  id,
  title,
  subject,
  person,
  place,
  object,
  brief,
  decision,
  options,
  extra
) {
  return {
    id,
    source: 'CAS-OAS-' + String(number).padStart(2, '0'),
    title,
    world: 'oasis',
    subject,
    person,
    place,
    object,
    brief,
    scene: id,
    decision,
    options,
    extra,
  };
}
export const ovenFiles = [
  pocket(
    5,
    'twelve',
    'Twelve loaves for one table',
    'اِثْنَا عَشَرَ رَغِيفًا',
    'Fatima',
    'bakery',
    'flour',
    'Fatima has floured two long boards. Rima comes to the door holding a basket scarcely big enough for two loaves.',
    'What will travel between the inn and the bakery tomorrow?',
    [
      [
        'A board with a space for each loaf',
        'Fatima makes a row of hollows in the flour. Rima touches each one as she counts.',
        'Two fresh circles, no more, are waiting in the flour for Rima.',
      ],
      [
        'A slip with a line for each meal',
        'Rima folds the breakfast end of the slip over the handle of her basket.',
        'A spare breakfast slip lies under a corner of the flour sack. The line for supper is still blank.',
      ],
    ],
    'In a fold of Rima’s apron there is a note from the night porter.'
  ),
  pocket(
    6,
    'latch',
    'The gate that sticks',
    'مِزْلَاجُ الْبَابِ',
    'The smith',
    'village-corner',
    'timber gate',
    'A child slips through before the porter can help. With both hands on the same gate, the porter cannot make it move.',
    'How should a stranger learn to open it?',
    [
      [
        'Put a handprint beside the working leaf',
        'The smith waits for the porter’s youngest child. Her palm leaves a neat print at just the right height.',
        'The mark of a small hand shows the way through. There is a bigger one beside it now.',
      ],
      [
        'Ask the porter to greet the next cart',
        'The porter takes over the first watch. He finds that he can give directions without leaving his stool.',
        'A low stool has appeared in the shade. The porter raises one hand to arriving carts.',
      ],
    ],
    'Someone has returned a small brass screw with a scrap from the smith’s notebook.'
  ),
  pocket(
    7,
    'turns',
    'The water turn',
    'دَوْرُ السَّقْيِ',
    'Khadija',
    'spring',
    "Khadija's table",
    'Two people have come for the first water of the morning. Both have the keeper’s mark on their clay counters.',
    'How will the next gardener know when it is time?',
    [
      [
        'Pass on the empty pail',
        'Yasmin hands the empty pail to Khadija as the last drops run into the earth.',
        'The small pail is dry. It is waiting on Khadija’s table for the next gardener.',
      ],
      [
        'Turn a tile over',
        'Khadija scratches a seedling on one face of the tile and an old tree on the other.',
        'The little tile turns easily on a peg. Its two drawings are already shiny from use.',
      ],
    ],
    'The next gardener sends back a counter wrapped in a leaf.'
  ),
  pocket(
    8,
    'halter',
    'A donkey with no owner',
    'حِمَارٌ ضَالٌّ',
    'Omar',
    'omar-hut',
    'low table',
    'A donkey followed Omar all the way to his hut. It is waiting outside. On the table is the little bell that fell from its halter.',
    'Where should the owner leave a sign for next time?',
    [
      [
        'A brass tag on the halter',
        'The smith stamps the mark of the flour mill in brass and smooths the edge with a cloth.',
        'Omar keeps a rubbing of the little mill mark here. You can almost feel the wheel under the paper.',
      ],
      [
        'A drawing in the mill book',
        'The miller draws the missing notch in the rim of the bell. Omar adds a curl for the loose thread.',
        'A charcoal drawing of the bell sits under Omar’s cup. The notch points to the handle.',
      ],
    ],
    'After the reunion a little lad runs back up the path. He has a message for Omar.'
  ),
];

export const soukFiles = [
  pocket(
    9,
    'honey',
    'A stone in the honey',
    'حَجَرٌ فِي الْعَسَلِ',
    'Hassan',
    'souk',
    "Hassan's honey stall",
    'The last spoonful brings a small stone to the surface. The customer wraps it carefully. She paid Hassan by weight.',
    'What will Hassan put beside the scales?',
    [
      [
        'A waiting shelf for empty jars',
        'Hassan sets aside a clean, dry shelf. The next customer turns her jar upside down there before putting it on the pan.',
        'A row of jars stands mouth down on the new shelf. One customer has left a lid here twice.',
      ],
      [
        'A second slip for the empty weight',
        'Hassan tears his slips in pairs. He ties the first to the neck of the jar before he fills it.',
        'An empty jar is wearing a folded slip like a little white collar.',
      ],
    ],
    'Under the scales a child has pushed a question written on a strip of sackcloth.'
  ),
  pocket(
    10,
    'shrink',
    'The cloth that shrank',
    'قُمَاشٌ قَصِيرٌ',
    'Maryam',
    'weaver-room',
    'loom',
    'The tailor comes back with a curtain a hand above the floor. Maryam remembers warning him. He remembers her finger resting on a different roll.',
    'Where will Maryam put the sample of washed cloth?',
    [
      [
        'Stitch a corner to each roll',
        'The tailor lends Maryam his finest thread. She sews through a single corner so the little square will hang freely.',
        'A square of cloth flutters from the corner of each roll as the shuttle passes.',
      ],
      [
        'Hang two lengths at the door',
        'Maryam hangs the two lengths where the tailors usually wait. One ends exactly a hand above the other.',
        'Children waiting at the loom measure the difference between the hanging lengths with their fingers.',
      ],
    ],
    'A thread was caught in the last page of the account. There is a question on the other side.'
  ),
  pocket(
    11,
    'sandal',
    'One sandal',
    'نَعْلٌ وَاحِدَةٌ',
    'Zahra',
    'souk',
    'fountain',
    'One sandal lies on the dry side of the fountain. Four people have wet feet. Zahra hands you a cloth and asks you to find its owner.',
    'Where should the fountain keeper keep things people lose?',
    [
      [
        'A low shelf behind the fountain',
        'The keeper finds two bricks for a shelf low enough for a child. The first thing on it is the scarf he forgot this morning.',
        'There is a little shelf in the shade. A folded scarf is waiting for its owner.',
      ],
      [
        'A basket at the towel stand',
        'Zahra ties a basket to the stand. One handle is red, like the bead on the sandal.',
        'A girl with a dripping towel lowers a lost comb into the red-handled basket.',
      ],
    ],
    'Someone has tied a fresh string to the tap. A wet note is drying on it.'
  ),
  pocket(
    12,
    'shade',
    'The shade tree',
    'ظِلُّ الشَّجَرَةِ',
    'Jaddah',
    'souk-bakery',
    'oven',
    'An old branch reaches the bakery wall. Jaddah has saved a place under it for the people in the queue. The smith would rather take the whole branch off.',
    'How will the neighbours keep the queue in shade while the tree is tended?',
    [
      [
        'Move Jaddah’s long bench',
        'Four neighbours take a corner each. Nobody asks Jaddah to give up her seat.',
        'A long bench under the far branches has crumbs in the cracks and a woven cushion at one end.',
      ],
      [
        'Open the shaded courtyard',
        'Fatima unhooks the little side door. People in the queue start passing hot loaves down the line.',
        'The side door is still open. You hear a child calling out each order from the cool courtyard.',
      ],
    ],
    'The gardener sends a note folded around three small leaves.'
  ),
];
export const schoolFiles = [
  pocket(
    13,
    'attendance',
    'The pupil who is never there',
    'سِجِلُّ الْحُضُورِ',
    'Ibrahim',
    'kuttab',
    'name pad',
    'Ibrahim has five crosses by Noor’s name. Noor has five pieces of work in her bag. Every morning this week she has been the first pupil through the gate.',
    'How will the two rooms keep one register?',
    [
      [
        'Carry a slip with the chalk',
        'Noor takes the chalk to the little room. On her way back she slides the slip into the fold of the name pad.',
        'A streak of chalk crosses the name pad. A little slip is tucked safely inside.',
      ],
      [
        'Let the two teachers meet at the gate',
        'The teachers compare their lists before the first lesson. Noor holds an end of each sheet in the breeze.',
        'Two sets of initials sit under the last name. The ink on one of them is still wet.',
      ],
    ],
    'Another cross appears on the last page, beside a name you have never seen before.'
  ),
  pocket(
    14,
    'guests',
    'The room with the window',
    'غُرْفَةٌ بِنَافِذَةٍ',
    'Rima',
    'travellers-inn',
    'low table',
    'Rima has two guests at the door. Each has a note promising the room with the window. One has travelled through the night.',
    'How should the inn describe its rooms?',
    [
      [
        'Paint the view on each key tag',
        'Rima puts a little palm on one tag and the top of a blue gate on another.',
        'A palm and the top of a gate swing from the two keys on Rima’s table.',
      ],
      [
        'Let the guest choose a card',
        'Rima draws the windows on pieces of stiff paper. The next traveller chooses a card and carries it upstairs.',
        'A gap in the row of window cards tells Rima straight away which room has been taken.',
      ],
    ],
    'The porter puts down a third key. A message from the guest upstairs is knotted through it.'
  ),
  pocket(
    15,
    'short',
    'The well rope',
    'حَبْلُ الْبِئْرِ',
    'Omar',
    'palm-groves',
    'grove well',
    'The pail has stopped a hand above the water. Yesterday a child filled it to the brim. Omar runs the rope through his hands and stops at a new knot.',
    'What should stay by the well to help tomorrow’s keeper?',
    [
      [
        'A marked stick',
        'The keeper cuts a notch at the old reach. She hangs the stick beside the rope, well back from the rim.',
        'The stick has two neat marks. The keeper’s thumb rests between them as she compares the ropes.',
      ],
      [
        'A small keeper’s book',
        'Omar lends the last pages of an old accounts book. The first entry gives the day, the length and the keeper’s name.',
        'A length is written beside every date. The keeper draws a loop whenever a rope is replaced.',
      ],
    ],
    'A loose page in Omar’s pocket mentions a handspan twice. The second time it has been crossed out.'
  ),
  pocket(
    16,
    'spice',
    'The spice with no name',
    'بِطَاقَةٌ سَاقِطَةٌ',
    'Bashir',
    'spice-shop',
    'storage jars',
    'A label lies on the floor between two jars. Bashir tells his apprentice to fetch the usual spice. The apprentice keeps both lids on.',
    'How will Bashir keep the name with the next jar?',
    [
      [
        'Tie a copy around the neck',
        'Bashir copies the supplier’s slip, threads it on a loop and ties it under the lip of the jar.',
        'A paper loop rustles every time the lid is lifted. The copy stays with the jar.',
      ],
      [
        'Number a jar and its matching place on the shelf',
        'The apprentice paints a number on the jar and a smaller one on the shelf directly beneath it.',
        'Each jar has a number of its own. The shelf shows exactly where a missing jar belongs.',
      ],
    ],
    'The youngest apprentice has written a very short question on the back of the fallen label.'
  ),
];

export const roadFiles = [
  pocket(
    17,
    'markers',
    'The stones that moved',
    'حِجَارَةُ الطَّرِيقِ',
    'Nabil',
    'caravan-road',
    'compass rose',
    'Three walkers left at sunrise. Where the track divides, the longest of Nabil’s marker stones now points into the empty channel.',
    'What else can tell a traveller which fork to take?',
    [
      [
        'Sketch the arch on the route board',
        'Nabil hands over a piece of ochre. The three walkers take turns drawing the gaps between the stones.',
        'A tiny arch beside the compass shows the shape of the hill from the fork. There is even a gap where a rock fell.',
      ],
      [
        'Put directions in the caravan book',
        'Nabil reads back your directions while the youngest walker covers the map. She reaches the well before he has finished the last line.',
        'The page beside the compass opens at the fork. A dark thumbprint sits on the word for left.',
      ],
    ],
    'A runner returns with a note folded like the pointed end of a stone.'
  ),
  pocket(
    18,
    'drink',
    'The horse that will not drink',
    'فَرَسٌ عَطْشَى',
    'Safiya',
    'caravan-road',
    'trough',
    'The captain has filled the trough twice. Safiya knows where the mare last stopped to drink. He has already sent her back to the bags.',
    'How should the next rider hear Safiya’s account?',
    [
      [
        'Give her the first word at the trough',
        'The captain passes Safiya the route book before he calls the riders together.',
        'The riders have gathered round Safiya at the trough. The captain is the one taking notes.',
      ],
      [
        'Keep a page for the keeper',
        'The captain rules a line down the page. He leaves the first column for the keeper and the second for his own observations.',
        'In the route book the first entry is Safiya’s, with her small drawing of a water pail.',
      ],
    ],
    'A folded slip drops out of the route book. The handwriting belongs to the captain.'
  ),
  pocket(
    19,
    'present',
    'A present for Shaykh Tariq',
    'هَدِيَّةٌ لِلشَّيْخِ',
    'Shaykh Tariq',
    'scholars',
    'reading stand',
    'Three parcels sit by the reading stand. Each makes exactly the same sound. Shaykh Tariq has two of what is inside in his pocket already.',
    'What will the pupils give him together?',
    [
      [
        'Bind a book of their first attempts',
        'The teacher recognises the uneven line of his oldest pupil. He asks her to read it to the newest one.',
        'The little book has a ribbon between a first attempt and a careful second one.',
      ],
      [
        'Make a case for his two old pens',
        'The pupils cut two pockets. The teacher puts the longer pen in the wrong one and makes them laugh.',
        'A cloth case lies on the reading stand. One pocket is longer than the other.',
      ],
    ],
    'Tucked under the third parcel is an invitation in the teacher’s own hand.'
  ),
  pocket(
    20,
    'half',
    'Bread that was for somebody else',
    'نِصْفُ رَغِيفٍ',
    'Fatima',
    'bakery',
    'bread',
    'You have eaten half the loaf before you find a name on the underside of the wrapping. It is not yours.',
    'How should Fatima mark the bread she has promised someone?',
    [
      [
        'Put each name on top',
        'You write the first name on a long slip. The ends stick out from under the knot, whichever way up the loaf is carried.',
        'The names on the bread are right on top of the knots, where a hungry traveller can see them.',
      ],
      [
        'Keep a separate basket by the window',
        'Fatima finds a shallow tray that fits the sill. You carry the first replacement to the door yourself.',
        'The bread by the window is all spoken for. Fatima leaves a little tasting piece on the other side.',
      ],
    ],
    'At closing time you find your own name under the last piece of bread. There is a message on top as well.'
  ),
];
