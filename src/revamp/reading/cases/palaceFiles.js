export const palaceFiles = [
  {
    id: 'tallSeat',
    source: 'CAS-PAL-01',
    title: 'Too high for the council',
    world: 'palace',
    subject: 'مَقْعَدٌ مُرْتَفِعٌ',
    person: 'Sadiqa',
    place: 'consultation-court',
    object: 'the small council room',
    brief:
      'The finest chair at the Palace has never been used for a whole meeting. It was a gift from a carpenter who still comes to the council. Today he has brought his mother.',
    scene: 'tallSeat',
    decision: 'How should a visitor find the seat that fits?',
    options: [
      [
        'Keep the step under the chair.',
        'Sadiqa pulls out the step for anyone whose feet don’t touch the floor. The carpenter sits down beside his mother.',
        'A small cedar step has appeared under the chair by the door. Its edge carries the same blue carving.',
      ],
      [
        'Set the high and low seats together.',
        'The carpenter puts his own low stool beside the gift. His mother chooses first.',
        'Two seats, one high and one low, stand together at the council door. The same star is cut into both.',
      ],
    ],
    extra:
      'The carpenter has brought a strip of wood the length of his arm. He asks for the tallest person in the room.',
  },
  {
    id: 'doubleSheet',
    source: 'CAS-PAL-02',
    title: 'Two halves for two sisters',
    world: 'palace',
    subject: 'رِسَالَتَانِ لِأُخْتَيْنِ',
    person: 'Raif',
    place: 'address-desk',
    object: 'desk',
    brief:
      'One sister has received a letter that begins with her name and ends with her sister’s signature. Her sister has the opposite halves. Raif wants to put it right before either sends an answer.',
    scene: 'doubleSheet',
    decision: 'What can Raif keep on the desk to join a second sheet to its first?',
    options: [
      [
        'Clip a coloured thread through both folds.',
        'Each sister chooses a colour. The next time Raif lifts the first sheet the second comes with it.',
        'Two thin threads, one green and one red, run through the folds of the two letters on the desk.',
      ],
      [
        'Cut a different corner from each pair.',
        'Raif clips a round corner on one pair and a sloping edge on the other.',
        'The two stacks of paper have different corners. Raif fits the scraps together in the gap.',
      ],
    ],
    extra:
      'The sisters have already exchanged the second sheets. The runner is on his way to take them back again.',
  },
  {
    id: 'splash',
    source: 'CAS-PAL-03',
    title: 'A letter a day',
    world: 'palace',
    subject: 'قَطْرَةٌ عَلَى الرِّسَالَةِ',
    person: 'Yasmin',
    place: 'palace-gardens',
    object: 'fountain',
    brief:
      'Every afternoon one letter dries with a blue cloud where the last line ought to be. Try asking the writers to move away from the fountain. They would sooner move the fountain.',
    scene: 'splash',
    decision: 'What should the writers keep beside the water?',
    options: [
      [
        'Set up a sloping cover.',
        'The drops run down the cover into the basin. Yasmin slips the next sheet under it.',
        'A light blue cover slopes towards the pool with a letter tucked beneath its dry edge.',
      ],
      [
        'Mark a place for drying papers.',
        'The low ledge behind the bench is now for fresh ink. The seats stay in the shade.',
        'A strip of brass runs along the dry ledge. Two papers lie beyond its far edge.',
      ],
    ],
    extra:
      'A visitor has moved her chair into the spray. She asks for a sheet without any writing on it.',
  },
  {
    id: 'queue',
    source: 'CAS-PAL-04',
    title: 'First in line',
    world: 'palace',
    subject: 'أَوَّلُ الصَّفِّ',
    person: 'Ruwayda',
    place: 'palace-gate',
    object: 'the petition register',
    brief:
      'One visitor was first through the gate. Another was first to leave a petition. Each holds a wooden token marked one.',
    scene: 'queue',
    decision: 'How will the next visitor find the right place?',
    options: [
      [
        'Give the writing queue a reed.',
        'Ruwayda cuts a pen into one of the tall signs and keeps the other for folded petitions.',
        'A golden reed and a closed envelope stand beside one another at the register.',
      ],
      [
        'Keep a token for each step.',
        'The visitor takes a blue disc at the gate and a square of cedar at the desk. The two numbers need never agree.',
        'A round blue token lies beside a square tally by the door. Both bear one stroke.',
      ],
    ],
    extra:
      'A woman who reached the gate last has a token with no mark at all. Find out what she is waiting for.',
  },
  {
    id: 'wrongPortrait',
    source: 'CAS-PAL-05',
    title: 'Forty years in the wrong frame',
    world: 'palace',
    subject: 'الِاسْمُ تَحْتَ الصُّورَةِ',
    person: 'Zakiyya',
    place: 'audience-hall',
    object: 'the frame',
    brief:
      'For forty years visitors have known this man by the name below his picture. His family has finally come to see it. The name belongs to the person who painted it.',
    scene: 'wrongPortrait',
    decision: 'What will you leave for tomorrow’s visitors?',
    options: [
      [
        'Put the two names in separate frames.',
        'Zakiyya puts the sitter’s name beneath his cloak and the painter’s beneath the brush on the right.',
        'Two gold strips sit on the frame. A small brush appears over the shorter name.',
      ],
      [
        'Keep a hinged account of the correction.',
        'Zakiyya keeps the old label inside the hinge and the corrected one outside.',
        'A blue fold opens at the foot of the frame. Inside, a date records the family’s visit.',
      ],
    ],
    extra:
      'A new label is coming from the writing room. The old one has turned up in an unexpected place.',
  },
];
