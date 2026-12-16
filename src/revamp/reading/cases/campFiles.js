export const campFiles = [
  {
    id: 'guestTent',
    source: 'CAS-CMP-01',
    title: 'The guest who will not stop helping',
    world: 'camp',
    subject: 'ضَيْفٌ يُكْثِرُ مِنَ الْعَوْنِ',
    person: 'Sahm',
    place: 'camp-arrival',
    object: "Sahm's tent",
    brief:
      'The rugs are rolled, the cups are stacked and the guest has started to take down the tent. Sahm would like somewhere to sleep tonight.',
    scene: 'guestTent',
    decision: 'How should the host show that the day’s work is done?',
    options: [
      [
        'Hang the work bag at the door.',
        'The guest puts his small brush in the bag and sits down.',
        'A little brush bag hangs beside Sahm’s tent.',
      ],
      [
        'Set out the blue cushion.',
        'Sahm offers the guest the better seat.',
        'A blue cushion waits beside the entrance.',
      ],
    ],
    extra: 'Tomorrow’s guest has brought a broom.',
  },
  {
    id: 'wellDog',
    source: 'CAS-CMP-02',
    title: 'The well with a sleeping dog',
    world: 'camp',
    subject: 'كَلْبٌ نَائِمٌ عِنْدَ الْبِئْرِ',
    person: 'Nahla',
    place: 'host-tent',
    object: 'water jars',
    brief:
      'Three people have brought their water jars to Nahla’s tent. A sheepdog is fast asleep across the path to the well. Four families say they know his name.',
    scene: 'wellDog',
    decision: 'What should the next helper find beside the water jars?',
    options: [
      [
        'A sign showing the other path.',
        'Nahla paints a small palm beside the path on the sign.',
        'A green palm marks the path round the back of the well.',
      ],
      [
        'A tally of the keeper’s rounds.',
        'The shepherd moves a bead before each visit.',
        'A black and white counting cord hangs beside the water jars.',
      ],
    ],
    extra: 'The smallest water carrier wants his bucket back.',
  },
  {
    id: 'knots',
    source: 'CAS-CMP-03',
    title: 'The rope that has been knotted',
    world: 'camp',
    subject: 'تِسْعُ عُقَدٍ فِي حَبْلٍ',
    person: 'Qudama',
    place: 'maker-tent',
    object: 'rope',
    brief:
      'Nine knots in a rope that should run smooth. Qudama has been asked to undo them. He suspects someone will mind.',
    scene: 'knots',
    decision: 'Where should the record of the journey live?',
    options: [
      [
        'Keep the knots on a short cord.',
        'Qudama knots the two ends together when the party gets home.',
        'A loop of nine knots hangs by the tent ropes.',
      ],
      [
        'Press the route into soft clay.',
        'The camel driver presses three marks beside the last well.',
        'A little clay tablet shows three groups of three.',
      ],
    ],
    extra: 'A tenth knot turns up on a different rope.',
  },
  {
    id: 'dyed',
    source: 'CAS-CMP-04',
    title: 'Red like last year',
    world: 'camp',
    subject: 'أَحْمَرُ كَالْعَامِ الْمَاضِي',
    person: 'Sundus',
    place: 'dye-tent',
    object: 'dye pots',
    brief:
      'Sundus has dyed the cloth red. Her customer points to a faded stripe and asks for the red she remembers.',
    scene: 'dyed',
    decision: 'How will the weavers remember the shade they chose?',
    options: [
      [
        'Hang the chosen thread in the shade.',
        'Sundus twists a pale strand around it for contrast.',
        'A loop of deep red thread hangs under the tent seam.',
      ],
      [
        'Keep a pair of samples side by side.',
        'The weaver marks the one that spent a year outside.',
        'Two shades of red hang from the dye line.',
      ],
    ],
    extra: 'The next customer has brought a word for red that nobody knows.',
  },
  {
    id: 'reins',
    source: 'CAS-CMP-05',
    title: 'The camel that prefers somebody else',
    world: 'camp',
    subject: 'نَاقَةٌ تَتْبَعُ غَيْرَ صَاحِبِهَا',
    person: 'Rafi',
    place: 'herd-gate',
    object: 'trough',
    brief:
      'Rafi has come to collect his camel. She pauses beside him, then walks back to Sahla. The argument is attracting quite a crowd.',
    scene: 'reins',
    decision: 'What can Rafi and Sahla use to share the morning round?',
    options: [
      [
        'A two-coloured feed scoop.',
        'Sahla measures the first scoop and passes it across.',
        'The new scoop by the trough has a handle in two colours.',
      ],
      [
        'A pair of rings that slide along the rail.',
        'Rafi slides the first ring towards the water.',
        'Two rings on the rail show whose turn it is.',
      ],
    ],
    extra: 'As soon as it is settled, an apprentice volunteers to take over.',
  },
];
