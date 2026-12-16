export const marketFiles = [
  {
    id: 'sack',
    source: 'CAS-MKT-01',
    title: 'The sack with a hole',
    world: 'market',
    subject: 'ثُقْبٌ فِي كِيسِ الْعَدَسِ',
    person: 'Harun',
    place: 'grain-store',
    object: 'lentils',
    brief:
      'Half of Harun’s lentils have vanished in the short walk from the warehouse. A trail runs in two directions, and a boy has arrived with an empty bowl.',
    scene: 'sack',
    decision: 'What should the store do with the sacks that still need carrying?',
    options: [
      [
        'Lend out the store’s lined baskets',
        'The boy helps fit fresh cloth into the baskets, pressing it well into the corners.',
        'A strip of blue cloth is folded over the rim of every basket.',
      ],
      [
        'Set a mending stool at the door',
        'The porter brings out a wooden stool and Harun gives the boy his first lesson in stitching a seam.',
        'Before the first load leaves in the morning two men sit outside inspecting the seams.',
      ],
    ],
    extra: 'The porter asks for the use of a broom. He has his eye on the miller’s stone.',
  },
  {
    id: 'regulars',
    source: 'CAS-MKT-02',
    title: 'Somebody’s usual seat',
    world: 'market',
    subject: 'مَقْعَدٌ مَعْهُودٌ',
    person: 'Maysun',
    place: 'coffee-room',
    object: 'seats',
    brief:
      'Two regulars both call the chair beside Maysun’s window “my place”. The chair has been moved since yesterday. One of the men arrives carrying his own cushion.',
    scene: 'regulars',
    decision: 'Which small change will make their next meeting easier?',
    options: [
      [
        'Mark the floor for the two chairs',
        'Maysun draws two chalk corners, far enough apart to let a tray pass.',
        'One pale corner faces the street. Another catches the pool of light under the lamp.',
      ],
      [
        'Leave a second reading lamp',
        'The first man steadies the hook while the second passes Maysun the new lamp.',
        'Two lamps hang at the same height. There is room for either man’s book beneath them.',
      ],
    ],
    extra: 'The man with the cushion has left it behind on purpose.',
  },
  {
    id: 'handles',
    source: 'CAS-MKT-03',
    title: 'Forty handles',
    world: 'market',
    subject: 'أَرْبَعُونَ عُرْوَةً',
    person: 'Rida',
    place: 'pottery',
    object: 'jars',
    brief:
      'Rida lays down his smoothing stone and beams. Every handle on the bench is beautifully made. Salma looks past him at the other end of the room.',
    scene: 'handles',
    decision: 'How should the potters keep their next two orders apart?',
    options: [
      [
        'Set out a sample of each pot',
        'Rida finds a low shelf to hold a small jar and a large one with their proper handles.',
        'The two sample jars sit among the order slips. Both handles fit the hands they were made for.',
      ],
      [
        'Mark each board with the pot it carries',
        'Salma draws a little outline in chalk at the end of each board.',
        'There is just room for a chalk pot between the last handle and the edge of the board.',
      ],
    ],
    extra: 'A child comes back with a drawing of a cup with three handles.',
  },
  {
    id: 'wandering',
    source: 'CAS-MKT-04',
    title: 'The stall that moves',
    world: 'market',
    subject: 'بَسْطَةٌ تَتَحَرَّكُ',
    person: 'Rami',
    place: 'provision-square',
    object: 'tomato stall',
    brief:
      'Every morning Rami finds his tomatoes a hand’s width farther east. He is worried that in a week they will be in his neighbour’s onions.',
    scene: 'wandering',
    decision: 'What should mark the stall’s usual place at closing time?',
    options: [
      [
        'Put a tile beneath each front foot',
        'The two traders bed a pair of spare tiles level with the road.',
        'The front feet of Rami’s stall rest on two smooth blue squares.',
      ],
      [
        'Tie a measuring cord to the post',
        'Rami knots the cord at the exact distance between the post and the rail.',
        'A short coil of cord hangs from the post. The last knot is bright red.',
      ],
    ],
    extra: 'A woman who brings the evening water points to a dry strip on the stones.',
  },
  {
    id: 'simmer',
    source: 'CAS-MKT-05',
    title: 'The pan that rings',
    world: 'market',
    subject: 'طَنِينُ الْقِدْرِ',
    person: 'Sanaa',
    place: 'metalwork',
    object: 'bench',
    brief:
      'Sanaa’s new pan hums just as the soup begins to boil. Idris likes the sound so much that he wants to put it in the shop notice. Sanaa would like him to try one thing first.',
    scene: 'simmer',
    decision: 'What should Idris put on the shelf below the pan?',
    options: [
      [
        'Keep the two lids together',
        'He hooks the lids side by side, with a strip of cloth showing which one fits.',
        'Visitors to the metalworker can try the quiet lid and the one that used to ring.',
      ],
      [
        'Keep Sanaa’s short account',
        'She writes what happened with each lid and Idris puts her note beneath the pan.',
        'A small card in Sanaa’s hand sits where a boast about the pan was meant to go.',
      ],
    ],
    extra: 'A runner arrives from the kitchen asking for a bell.',
  },
];
