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
