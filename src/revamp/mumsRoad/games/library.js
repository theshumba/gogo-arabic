export const libraryGames = {
  'MUM-LIB-1': {
    title: 'Write with three crumbs',
    intro:
      'Sakina has already put the first crumb below the middle letter. Place or lift the remaining crumbs to find what belongs in each gap. A completed word gets its vowels. The dots carry over to the next line.',
    kind: 'repair',
    switches: [
      ['نُقْطَةٌ فَوْقَ الْحَرْفِ الْأَوَّلِ', 'Dot above the first letter'],
      ['نُقْطَةٌ فَوْقَ الْحَرْفِ الْأَخِيرِ', 'Dot above the last letter'],
    ],
    status: [
      'The middle dot is already there.',
      'Two dots. One above the first letter, one below the middle.',
      'That last dot needs a partner above the first letter.',
      'Three dots. Each letter has one.',
    ],
    options: [['حِبْرٌ', 'ink'], ['خَبَرٌ', 'news'], null, ['خُبْزٌ', 'bread']],
    initial: 3,
    puzzles: [
      [
        ['لَا يَخْرُجُ مِنَ الْقَلَمِ …', 'No … comes from the pen.'],
        0,
        'Return two crumbs to Mum’s hand.',
      ],
      [
        ['هَلْ وَصَلَ … مِنْ أُمِّي؟', 'Has any … come from my mother?'],
        1,
        'Move a crumb from Mum’s hand to the letter on the right.',
      ],
      [
        ['فِي السَّلَّةِ … دَافِئٌ.', 'There’s warm … in the basket.'],
        3,
        'The leftmost letter has a dot too.',
      ],
      [
        ['هَذَا … سَيَسُرُّ رِيمَا.', 'This is … that will delight Rima.'],
        1,
        'It travelled from home in Adil’s bag.',
      ],
      [
        ['بَقِيَ فِي الْمِحْبَرَةِ … قَلِيلٌ.', 'A little … remains in the inkwell.'],
        0,
        'Leave only the dot below.',
      ],
    ],
    challenge: 'Give Sakina the line',
    ending: ['مِنْ رَغِيفٍ وَاحِدٍ أَخَذْنَا ثَلَاثَ كَلِمَاتٍ.', 'One loaf gave us three words.'],
  },
  'MUM-LIB-2': {
    title: 'Lunch without a sound',
    intro:
      'Work with Huda on the threshold. Read four requests. Choose a way to send each message and the place to carry it out. Leave the books in the hall. Everyone eats outside it.',
    kind: 'relay',
    labels: ['What could you do?', 'Where will you do it?'],
    hands: [
      ['أَضَعُ مِلْعَقَةً عَلَى وَرَقَةٍ.', 'I set a spoon on paper.'],
      ['أَرْسُمُ بَيْضَةً مَشْقُوقَةً.', 'I draw an egg cut open.'],
      ['أَضَعُ الْكِتَابَ عَلَى الرَّفِّ.', 'I set the book on the shelf.'],
      ['أُجِيبُ بِصَوْتِي.', 'I reply aloud.'],
    ],
    routes: [
      ['عِنْدَ عَتَبَةِ غُرْفَةِ الشَّايِ', 'At the tea room threshold'],
      ['عِنْدَ مَقْعَدِ الْقَارِئِ', 'Beside the reader’s chair'],
      ['فِي الْمَطْبَخِ', 'In the kitchen'],
    ],
    rounds: [
      [
        [
          'تَقْرَأُ سَكِينَةُ وَلَا تَعْرِفُ أَنَّ الْغَدَاءَ جَاهِزٌ.',
          'Sakina is reading and doesn’t know lunch is ready.',
        ],
        0,
        1,
        'Bring her something to eat with.',
        'Sakina hasn’t moved.',
        'رَفَعَتْ سَكِينَةُ رَأْسَهَا.',
        'Sakina looks up.',
      ],
      [
        [
          'يُرِيدُ رَجُلٌ أَنْ يَدْخُلَ لِيَأْكُلَ وَفِي يَدِهِ كِتَابٌ.',
          'A man with a book wants to come in to eat.',
        ],
        2,
        0,
        'His book has to wait outside.',
        'Where does Rima keep the waiting books?',
        'دَخَلَ الرَّجُلُ وَحْدَهُ.',
        'The man goes in alone.',
      ],
      [
        [
          'ظَنَّ صَاحِبُ الْقَلَمِ أَنَّ فِي الطَّبَقِ بَطَاطِسَ.',
          'The reader with the pencil thinks we’re serving potatoes.',
        ],
        1,
        1,
        'Let the yolk show.',
        'He’s still sitting in the hall.',
        'رَسَمَ لِي طَبَقَيْنِ.',
        'He draws me two bowls.',
      ],
      [
        [
          'تَسْأَلُ رِيمَا قُرْبَ الْقِدْرِ كَمْ طَبَقًا تَحْتَاجُ.',
          'Rima needs the order spoken to her as she stands beside her pot.',
        ],
        3,
        2,
        'She’s busy stirring. Use your voice.',
        'Find the cooking pot.',
        'سَمِعَتْنِي مِنْ أَوَّلِ مَرَّةٍ.',
        'She hears me first time.',
      ],
    ],
    challenge: 'Carry the message',
    ending: [
      'وَلَمْ نُزْعِجْ أَحَدًا فِي الْقَاعَةِ.',
      'And we didn’t disturb anyone in the hall.',
    ],
  },
  'MUM-LIB-3': {
    title: 'One vowel and a witness',
    intro:
      'Change the mark over the first letter. Follow the reader’s meaning, then give Huda a piece of evidence. Some words can only be understood in context.',
    kind: 'repair',
    switches: [['ضَمَّةٌ فَوْقَ الْجِيمِ', 'a ḍamma over jīm']],
    status: ['Jamal · the first vowel is a.', 'Jumal · the first vowel is u.'],
    options: [
      ['جَمَلٌ', 'a camel'],
      ['جُمَلٌ', 'sentences'],
    ],
    initial: 1,
    puzzles: [
      [
        ['عَلَى الْغِلَافِ … طَوِيلُ الْعُنُقِ.', 'There’s … with a long neck on the cover.'],
        0,
        'The reading at the trolley was about one animal.',
        0,
      ],
      [
        ['هَذِهِ … قَصِيرَةٌ تَقْرَؤُهَا هُدَى.', 'These are short … Huda is reading aloud.'],
        1,
        'There are three of them on the page.',
        1,
      ],
      [
        ['سَارَ مَعَنَا … فِي السَّفَرِ.', 'Travelling with us was ….'],
        0,
        'Mum remembers the load on its back.',
        2,
      ],
      [
        ['فِي آخِرِ الرِّسَالَةِ … طَوِيلَةٌ.', 'Long … at the end of the letter.'],
        1,
        'Look for the sheet of writing.',
        3,
      ],
    ],
    proof: [
      ['عَلَى الْغِلَافِ صُورَةٌ.', 'There is a picture on the cover.'],
      ['قَرَأَتْ هُدَى ثَلَاثًا مِنْهَا.', 'Huda read three of them.'],
      ['حَمَلَ الْحَصِيرَيْنِ وَالْقِدْرَ.', 'It carried the two mats and the pot.'],
      ['خَتَمَتْ سَكِينَةُ رِسَالَتَهَا بِهَا.', 'Sakina ended her letter with them.'],
    ],
    challenge: 'Show Huda',
    ending: [
      'وَصَلَ الْكِتَابُ إِلَى الرَّفِّ الصَّحِيحِ.',
      'The book has reached the right shelf.',
    ],
  },
  'MUM-LIB-4': {
    title: 'Keep both sets of figures',
    intro:
      'You are carrying the register between floors. A stroke counts a sack of salt. A circle counts an empty sack. The porter is paid for both. Meet every line on the receipt before sending the register upstairs.',
    kind: 'tally',
    heads: [
      ['أَكْيَاسُ الْمِلْحِ', 'Sacks of salt'],
      ['أَكْيَاسٌ فَارِغَةٌ', 'Empty sacks'],
      ['أَحْمَالُ الْحَمَّالِ', 'Loads carried'],
    ],
    more: [
      ['أُضِيفُ خَطًّا.', 'Add a stroke'],
      ['أُضِيفُ دَائِرَةً.', 'Add a circle'],
    ],
    less: [
      ['أَمْحُو خَطًّا.', 'Erase a stroke'],
      ['أَمْحُو دَائِرَةً.', 'Erase a circle'],
    ],
    pieces: [
      [
        [
          'فِي الْإِيصَالِ الْقَدِيمِ خَطَّانِ وَدَائِرَةٌ وَاحِدَةٌ.',
          'The older receipt has two strokes and one circle.',
        ],
        [0, 0],
        [2, 1],
      ],
      [
        [
          'وَزَنَ صَاحِبُ الْمَخْزَنِ تِسْعَةَ أَكْيَاسٍ، وَحَمَلَ الرَّجُلُ عَشَرَةً.',
          'Latif counted nine sacks on the scales. The porter carried ten.',
        ],
        [10, 0],
        [9, 1],
      ],
      [
        [
          'فِي الْيَوْمِ التَّالِي ثَمَانِيَةُ أَحْمَالٍ، مِنْهَا كِيسَانِ فَارِغَانِ.',
          'A new day at the store. Eight loads including two empty sacks.',
        ],
        [8, 1],
        [6, 2],
      ],
      [
        [
          'ثَلَاثَةُ أَكْيَاسٍ مِنَ الْمِلْحِ وَمِثْلُهَا مِنَ الْأَكْيَاسِ الْفَارِغَةِ.',
          'Three sacks of salt and as many empty ones.',
        ],
        [3, 0],
        [3, 3],
      ],
    ],
    challenge: 'Read both accounts',
    ending: [
      'اتَّفَقَ الرَّجُلَانِ عَلَى الْعَدَدِ وَاخْتَلَفَا فِي الْعِبَارَةِ.',
      'They agree on the number. The argument over wording continues.',
    ],
  },
  'MUM-LIB-5': {
    title: 'Take the other half of the page',
    intro:
      'Share the work. Choose one of the two friends, then give her the next small job. Pay attention to what each has already offered to do.',
    kind: 'relay',
    labels: ['Whose turn?', 'Which job?'],
    hands: [
      ['حَامِلَةُ الدَّقِيقِ', 'The flour carrier'],
      ['الْكَاتِبَةُ', 'The scribe'],
    ],
    routes: [
      ['قِرَاءَةُ الرُّقْعَةِ', 'Read the slip'],
      ['حَمْلُ الصِّينِيَّةِ', 'Carry the tray'],
      ['النِّدَاءُ مِنَ الشُّبَّاكِ', 'Call out at the window'],
      ['وَضْعُ خَطٍّ فِي الدَّائِرَةِ', 'Mark the circle'],
      ['رَسْمُ الدَّوَائِرِ', 'Draw the circles'],
    ],
    rounds: [
      [
        [
          'بَقِيَ الطَّبَقُ عَلَى الْمَائِدَةِ فَمَاذَا كَتَبَ الرَّجُلُ؟',
          'The plate is still on the table. What did the man write?',
        ],
        1,
        0,
        'Which friend had the little slip in her hand?',
        'Where is the question about the shoe?',
        'وَجَدَتِ الْمَرْأَةُ الْحِذَاءَ.',
        'The woman finds the shoe.',
      ],
      [
        [
          'تَكَادُ الْأَكْوَابُ تَسْقُطُ وَصَاحِبَتِي تَقْرَأُ.',
          'The cups are tipping and my friend is reading.',
        ],
        0,
        1,
        'Sakina’s hands are occupied.',
        'Make the cups steady.',
        'وَصَلَتِ الْأَكْوَابُ سَالِمَةً.',
        'The cups arrive safely.',
      ],
      [
        [
          'نُرِيدُ لِكُلِّ رِسَالَةٍ مَكَانًا عِنْدَ آخِرِ السَّطْرِ.',
          'We need a place at the end of the line for every letter.',
        ],
        1,
        4,
        'Whose idea was the divided page?',
        'No letters have gone out yet.',
        'صَارَ لِكُلِّ رِسَالَةٍ مَكَانٌ.',
        'Every letter has a place.',
      ],
      [
        [
          'لَمْ يَسْمَعِ الرَّجُلُ عِنْدَ الشَّجَرَةِ اسْمَهُ.',
          'The man by the tree hasn’t heard his name.',
        ],
        0,
        2,
        'Which voice carries across a courtyard?',
        'The letter is still here.',
        'رَفَعَ الرَّجُلُ رَأْسَهُ.',
        'The man looks up.',
      ],
      [
        ['أَخَذَ الرَّجُلُ رِسَالَتَهُ الثَّانِيَةَ.', 'The man has collected his second letter.'],
        0,
        3,
        'Who held the pencil on this half?',
        'Leave no open circle on his line.',
        'لَمْ تَبْقَ رِسَالَةٌ فِي أَيْدِينَا.',
        'Our hands are empty.',
      ],
    ],
    challenge: 'Pass the work along',
    ending: [
      'لِي نِصْفُ الصَّفْحَةِ وَلَهَا النِّصْفُ الْآخَرُ.',
      'One half of the page for me. The other for her.',
    ],
  },
  'MUM-LIB-6': {
    title: 'Read the pinholes',
    intro:
      'Remember a folded paper sky. Match each household nickname with the marks Amal sees when she holds it to the lamp. The lights do not all belong to the sky.',
    kind: 'arrange',
    pieces: [
      [
        ['مِلْعَقَةُ الْعَسَلِ', 'Honey spoon'],
        ['نُقْطَةٌ عِنْدَ الْبَابِ', 'A dot near the door'],
        ['صَفٌّ أَعْوَجُ', 'A crooked row'],
        ['قَوْسٌ تَحْتَ نُقْطَتَيْنِ', 'An arc under two dots'],
      ],
      [
        ['جَرَّةُ الْبِئْرِ', 'Jar from the well'],
        ['قَوْسٌ تَحْتَ نُقْطَتَيْنِ', 'An arc under two dots'],
        ['صَفٌّ أَعْوَجُ', 'A crooked row'],
        ['ثُقْبٌ تَحْتَ النَّافِذَةِ', 'A hole below the window'],
      ],
      [
        ['ضَوْءُ الْحَارِسِ', 'The watchman’s light'],
        ['مَعَ النُّجُومِ', 'With the stars'],
        ['دَاخِلَ الْجَرَّةِ', 'Inside the jar'],
        ['خَارِجَ الْبَابِ', 'Outside the door'],
      ],
      [
        ['ضَوْءٌ أَضَافَتْهُ أَمَلُ', 'A light added by Amal'],
        ['النَّافِذَةُ', 'The window'],
        ['السَّطْحُ', 'The roof'],
        ['الْمِلْعَقَةُ', 'The spoon'],
      ],
    ],
    initial: [2, 1, 0, 1],
    target: [1, 0, 2, 0],
    feedback: [
      [
        'The spoon belongs in the sky.',
        'The drawer bent it.',
        'Sakina covered one of those dots with her thumb.',
      ],
      [
        'There’s a little gap between the handles.',
        'The handle is bent on a different object.',
        'Look above the roofline.',
      ],
      [
        'The watchman walked on the wall.',
        'Only the guest slips into the jar when the paper folds.',
        'The watchman can see the door.',
      ],
      [
        'Somebody left a light on.',
        'Amal was too young to have stood on that roof.',
        'The spoon was already there.',
      ],
    ],
    challenge: 'Hold up the paper',
    draw: true,
    ending: [
      'اِرْسُمِي لِي نَافِذَةً يَمُرُّ مِنْهَا الضَّوْءُ.',
      'Draw me a window that lets the light through.',
    ],
  },
};
