export const libraryFiles = [
  {
    id: 'overdue',
    source: 'CAS-LIB-01',
    title: 'Eleven days late',
    world: 'library',
    subject: 'أَحَدَ عَشَرَ يَوْمًا',
    person: 'Huda',
    place: 'library-court',
    object: 'welcome desk',
    brief:
      'A reader has brought the book back in a dry cloth. A mark beside his name says eleven. He puts two fingers on the counter and waits.',
    scene: 'overdue',
    decision: 'How will the desk make the count fair next time?',
    options: [
      [
        'Stamp the days the doors stay shut',
        'Huda gives the night porter a stamp. He begins with the nine empty squares in the old book.',
        'In the margin of the desk book nine little doors have been stamped shut.',
      ],
      [
        'Give the reader a second slip',
        'The reader writes the dates himself. Huda compares the two slips by the window.',
        'The top drawer holds pairs of slips with a thin sheet between them.',
      ],
    ],
    extra: 'Under the counter a new instruction has slipped down the back of the drawer.',
  },
  {
    id: 'bookmark',
    source: 'CAS-LIB-02',
    title: 'A page used as a bookmark',
    world: 'library',
    subject: 'صَفْحَةٌ ضَائِعَةٌ',
    person: 'Basim',
    place: 'bookstall',
    object: 'old copy',
    brief:
      'A loose page tells Basim where to open his book. On one side somebody has drawn a bend in a river. On the other, a hand has written half a sentence.',
    scene: 'bookmark',
    decision: 'Where should Basim keep his place from now on?',
    options: [
      [
        'Make a woven marker',
        'The weaver braids three threads, one for each reader who helped. Basim lets the ends hang outside the book.',
        'Three colours of thread show between the old covers.',
      ],
      [
        'Keep a separate place book',
        'Basim draws the curve of the river above a list of page numbers. The first number is yours.',
        'A narrow notebook beside the old copy shows a bend in a river.',
      ],
    ],
    extra: 'A line in a year-old notebook tells you when the search was called off.',
  },
  {
    id: 'raindrops',
    source: 'CAS-LIB-03',
    title: 'The wet book',
    world: 'library',
    subject: 'الْكِتَابُ الْمَبْلُولُ',
    person: 'Muna',
    place: 'drying-room',
    object: 'wet sheets',
    brief:
      'The book was open when the rain began. Muna has separated the leaves. Everybody is ready to carry one, but nobody will say who had the book.',
    scene: 'raindrops',
    decision: 'What will readers find by the courtyard door?',
    options: [
      [
        'A covered shelf',
        'Muna sets aside a shelf under the arch. The first reader brings two more boards.',
        'A book has been left under the arch. Rain has darkened the stone all around it.',
      ],
      [
        'A fold of dry cloth',
        'The youngest reader practises wrapping a book as Muna folds the next cloth.',
        'Two corners of a cloth meet over the dry pages. The knot has been left loose.',
      ],
    ],
    extra: 'A message on the back of the drying list concerns the next shower.',
  },
  {
    id: 'twoTitles',
    source: 'CAS-LIB-04',
    title: 'Two books, one title',
    world: 'library',
    subject: 'كِتَابَانِ بِعُنْوَانٍ وَاحِدٍ',
    person: 'Dima',
    place: 'catalogue-hall',
    object: 'copies',
    brief:
      'Dima’s reader has copied six pages in a very good hand. The seventh page has a drawing of a sail. He was expecting a garden.',
    scene: 'twoTitles',
    decision: 'What should Dima add to the request slips?',
    options: [
      [
        'Room for the author',
        'Dima asks every reader to say a second name. A girl at the counter supplies a name that even Dima did not know.',
        'Beside the title is a line for the author. The clerk has left two little spaces for a long name.',
      ],
      [
        'A place for the opening words',
        'A reader dictates the first three words. Dima recognises the book before he gets to the third.',
        'Short beginnings in two different hands run along the edges of the slips.',
      ],
    ],
    extra: 'There is a second request inside the folder, signed by another reader.',
  },
  {
    id: 'inkcase',
    source: 'CAS-LIB-05',
    title: 'The pen that went home',
    world: 'library',
    subject: 'قَلَمُ هَنَاءَ',
    person: 'Hana',
    place: 'letter-workshop',
    object: 'short line',
    brief:
      'The short line by Najwa’s table shows the last stroke made with Hana’s good pen. Its groove in the case is empty. At the end of a lesson a visitor closed his notebook and offered to carry everybody’s parcels.',
    scene: 'inkcase',
    decision: 'What should sit by the door for the next class?',
    options: [
      [
        'A divided tray',
        'Each pupil carves a shallow channel in a board. The visitor sands the edges so the pens do not catch.',
        'Pens rest in their own grooves. The longest groove is near the door.',
      ],
      [
        'A slip for borrowed tools',
        'Hana writes the name of a tool and gives half the slip to its borrower. The visitor borrows the pen again.',
        'Two halves of a slip fit together on the writing table. The ink crosses the join.',
      ],
    ],
    extra: 'A child has folded an answer into the empty groove of the case.',
  },
];
