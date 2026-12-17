import { marketplaceGames } from './games/marketplace.js';
const { names, directions } = marketplaceGames['MUM-MKT-6'];
export const harbourChecks = {
  'WIT-CST-1': {
    kind: 'match',
    title: 'What can the register say?',
    brief:
      'Fadil leaves a margin for details that can’t go on the weather line. Give him the name of someone who saw each thing for themselves.',
    answers: [
      ['لُبَابَةُ', 'Lubaba'],
      ['سَكِينَةُ', 'Sakina'],
      ['فَاضِلٌ', 'Fadil'],
      ['لَا أَحَدَ مِنْهُمْ', 'None of them'],
    ],
    rows: [
      [
        'حَلْقَتَانِ مِنَ النُّورِ مِثْلُ كَعْكَتَيْنِ',
        'Two rings of light the size of little cakes',
        1,
        'Right at the first step.',
      ],
      [
        'أَوْرَاقٌ لَمْ يَمَسَّهَا الْمَاءُ فِي الْغُرْفَةِ',
        'Dry papers in the back room',
        0,
        'Someone opened each sheet to check.',
      ],
      [
        'قَارِبٌ وَغَيْمَةٌ فِي وَقْتٍ وَاحِدٍ',
        'A boat and a cloud at the same time',
        2,
        'Whose desk is by the water?',
      ],
      [
        'قَطْرَةٌ تَنْزِلُ مِنَ الْغَيْمَةِ مُبَاشَرَةً عَلَى صَفْحَةِ السِّجِلِّ',
        'A drop falling straight from the cloud to the register',
        3,
        'One ring of blue. Where had the drop come from?',
      ],
    ],
    end: [
      'أَتْرُكُ لِلشَّمْسِ مَكَانًا وَلِلْمَطَرِ مَكَانًا فِي وَرَقَتِي.',
      'I leave room on my sheet for sunshine and room for rain.',
    ],
  },
  'WIT-CST-2': {
    kind: 'workshop',
    title: 'Follow the cut',
    brief:
      'Lay the two halves together. Find Mum’s half first, then Lubaba’s. Join their towns for just a moment.',
    game: {
      kind: 'thread',
      names,
      directions,
      challenge: 'Lay out the cloth',
      rounds: [
        [
          [
            'مِنْ نَافِذَةِ أُمِّي خُطْوَةٌ إِلَى الشَّجَرَةِ ثُمَّ خُطْوَةٌ يَسَارًا ثُمَّ خُطْوَةٌ إِلَى أَعْلَى عِنْدَ الْفُرْنِ.',
            'Take one step to the tree from Mum’s window, one left and one up to the oven.',
          ],
          [24, 17, 16, 9],
          'The oven is a step to the right of the spool.',
        ],
        [
          [
            'مِنْ نَافِذَةِ سَكِينَةَ خُطْوَةٌ إِلَى أَعْلَى ثُمَّ سِيرِي يَمِينًا إِلَى فُرْنِ لُبَابَةَ وَانْزِلِي إِلَى الْبَحْرِ.',
            'From Sakina’s window take one step up. Go right to Lubaba’s oven and down to the sea.',
          ],
          [25, 18, 19, 20, 27, 34],
          'The sea stays on the half with Lubaba’s oven.',
        ],
        [
          [
            'اِجْمَعِي النَّافِذَتَيْنِ بِخَيْطٍ مِنْ عِنْدِ سَكِينَةَ إِلَى أُمِّي.',
            'Join the windows with a thread from Sakina’s to Mum’s.',
          ],
          [25, 24],
          'One step to the left brings the two windows together.',
        ],
      ],
    },
    end: [
      'لَيْسَ بَيْنَ النَّافِذَتَيْنِ الْآنَ إِلَّا خَيْطٌ أَبْيَضُ.',
      'A white thread is all that lies between the windows now.',
    ],
  },
  'WIT-CST-3': {
    kind: 'workshop',
    title: 'A sheet for Amal',
    brief:
      'Each person has offered one line for your own copy. Say how the words reached them and which words you could keep.',
    game: {
      kind: 'relay',
      labels: ['What was the source?', 'What do we keep?'],
      challenge: 'Fit a line under the handle',
      hands: [
        ['مِنَ النَّافِذَةِ', 'From a window'],
        ['عِنْدَ الْحَبْلِ', 'By a rope'],
        ['مِنْ سَكِينَةَ', 'From Sakina'],
        ['مِنْ فَاضِلٍ', 'From Fadil'],
      ],
      routes: [
        ['سَأَكْتُبُ.', 'I’ll write.'],
        ['سَأَكْتُبُ إِلَيْكَ يَا عَمُّ.', 'I’ll write to you, uncle.'],
        ['سَأَكْتُبُ إِلَيْكِ حِينَ أَبْلُغُ بَيْتِي.', 'I’ll write to you when I get home.'],
        ['أَتْرُكُهُ فَارِغًا.', 'I leave it blank.'],
      ],
      rounds: [
        [
          [
            'رَأَتْ ظَهْرَ صَاحِبَتِهَا وَسَمِعَتِ السِّينَ.',
            'She saw her friend’s back and heard the sīn.',
          ],
          0,
          2,
          'She’s looking down from above.',
          'Remember what the neighbour tells her daughter.',
          'تَزِيدُ الْجَارَةُ وَقْتًا لِلْكِتَابَةِ.',
          'The neighbour adds a time for writing.',
        ],
        [
          [
            'فِي الْقَارِبِ رَجُلٌ آخَرُ يَقُولُ يَا عَمُّ وَيَجُرُّ الْحَبْلَ.',
            'Another man on a boat was calling out “Uncle” and pulling the rope.',
          ],
          1,
          1,
          'Who had a thread between his teeth?',
          'Someone said uncle.',
          'يَدْخُلُ صَوْتٌ فِي صَوْتٍ.',
          'One voice runs into another.',
        ],
        [
          [
            'قَرَأَتْ رِسَالَةً طَوِيلَةً بَعْدَ الْوَدَاعِ.',
            'She read a long letter after the farewell.',
          ],
          2,
          0,
          'Who shares the empty space?',
          'One word from Mum, with no time or name.',
          'تَأْتِي الْبَقِيَّةُ فِي الرِّسَالَةِ.',
          'The rest comes in the letter.',
        ],
        [
          [
            'مِنْ عِنْدِ الْبَابِ رَسَمَ عِرْوَةَ السَّلَّةِ.',
            'From his doorway he drew the basket handle.',
          ],
          3,
          3,
          'The keeper of the register.',
          'What did he hear from his doorway?',
          'هَذَا بَيَاضٌ يَخُصُّنِي.',
          'This blank space belongs to me.',
        ],
      ],
    },
    end: [
      'أَضَعُ يَدِي مَكَانَ الْكَلِمَاتِ حَتَّى تَجِيءَ.',
      'I put my hand where the words will go until they come.',
    ],
  },
  'WIT-PAL-1': {
    kind: 'workshop',
    title: 'A place for your own book',
    brief:
      'Sort three sheets for Sakina into the old drawer, the new one for Mum’s later letters, and the one still to be made. The writing alone can mislead you.',
    game: {
      kind: 'folds',
      challenge: 'Put it away',
      sides: [
        ['الدُّرْجُ الْأَوَّلُ', 'First drawer'],
        ['الدُّرْجُ الثَّانِي', 'Second drawer'],
        ['دُرْجِي', 'My drawer'],
      ],
      rounds: [
        [
          [
            'الْخَطُّ كَبِيرٌ وَبَيْنَ حَرْفَيْنِ مِنْ كَلِمَةِ أُمِّي أَثَرُ كَفِّي.',
            'Big writing, with my palm print between two letters of the word Mum.',
          ],
          2,
          'Look for the handprint.',
          ['أُولَى صَفَحَاتِ كِتَابِي.', 'The first page of my book.'],
        ],
        [
          [
            'إِلَى صَدِيقَتِي سَكِينَةَ. ثَلَاثُ كَلِمَاتٍ فِي وَرَقَةٍ كَبِيرَةٍ وَبَقِيَّتُهَا بَيَاضٌ.',
            'To my friend Sakina. Three words on a great sheet, the rest blank.',
          ],
          0,
          'Mum’s first reply. Adil was waiting.',
          ['يَنْزِلُ السَّطْرُ قَلِيلًا فِي آخِرِهِ.', 'The line slopes down a little at the end.'],
        ],
        [
          [
            'مَشَتْ بِنْتِي أَمَلُ إِلَيَّ مِنَ الْبَابِ وَحْدَهَا.',
            'My daughter Amal walked from the door to me by herself.',
          ],
          1,
          'Whose first steps? Who could write about them?',
          [
            'فِي آخِرِ السَّطْرِ رَسْمُ قَدَمَيْنِ مِنَ الدَّقِيقِ.',
            'At the end of the line someone drew two floury feet.',
          ],
        ],
      ],
    },
    end: [
      'تَرَكَ النَّجَّارُ مَكَانًا لِدُرْجٍ آخَرَ.',
      'The carpenter left space for one more drawer.',
    ],
  },
  'WIT-PAL-2': {
    kind: 'order',
    title: 'As long as a door is wide',
    brief: 'Follow a strand of wool from Sakina’s question to the new room.',
    rows: [
      [
        'كَادَتِ السَّلَّةُ تَقَعُ فِي مَدْخَلِ الْغُرْفَةِ.',
        'The basket nearly fell in the doorway.',
        'Why does she need the width?',
      ],
      [
        'سَأَلَتْ سَكِينَةُ عَادِلًا عَنْ عَرْضِ بَابِنَا.',
        'Sakina asked Adil about our door.',
        'The question came before the thread.',
      ],
      [
        'أَخَذَ عَادِلٌ الْخَيْطَ إِلَى الْوَاحَةِ.',
        'Adil took the thread to the Oasis.',
        'Who carried the measure back?',
      ],
      [
        'قَاسَتْ أُمِّي الْبَابَ وَضَحِكَتْ.',
        'Mum measured the door and laughed.',
        'Mum tried it before she knew what it was for.',
      ],
      [
        'اِنْتَقَلَتْ سَكِينَةُ إِلَى غُرْفَةٍ أُخْرَى.',
        'Sakina moved to a different room.',
        'Leave her under the man who gets up before dawn.',
      ],
    ],
    end: [
      'صَارَ الْبَابُ جَاهِزًا قَبْلَ أَنْ تَسْتَعِدَّ الْمُسَافِرَةُ.',
      'The doorway was ready before the traveller.',
    ],
  },
  'WIT-PAL-3': {
    kind: 'workshop',
    title: 'An answer beside the window',
    brief:
      'Mum is writing to Sakina. Choose how much to put in your reply. See what Mum says about each option before you decide. Read the whole sheet together at the end.',
    game: {
      kind: 'twoSides',
      challenge: 'Leave this much on the page',
      sides: [
        ['أَضَعُ كَلَامِي.', 'Add my line'],
        ['أَتْرُكُ بَيَاضًا.', 'Leave room'],
        ['أَجْمَعُ بَيْنَهُمَا.', 'Keep both'],
      ],
      rounds: [
        [
          [
            'كَانَ عِنْدَنَا فِي الْبَيْتِ مَوْضِعٌ لِرَغِيفَيْنِ.',
            'There was room in our house for two loaves.',
          ],
          ['عِنْدَ الشَّجَرَةِ مَكَانٌ لِاثْنَيْنِ.', 'There’s room for two by the tree.'],
          ['لِنَدَعْهَا تَسْأَلُ مَنْ هُمَا.', 'Let her ask about the two.'],
          ['هَذَا مَكَانٌ لِرَغِيفٍ آخَرَ.', 'Here’s room for an extra loaf.'],
          ['مَا حَاجَتُنَا إِلَى الْخَيْطِ الْآنَ؟', 'What do we need the thread for now?'],
        ],
        [
          [
            'مَا زَالَ الْوَرْدُ عَلَى سِتَارَةِ خَدِيجَةَ.',
            'The roses are still on Khadija’s curtain.',
          ],
          [
            'فِي هَذِهِ الطَّيَّةِ بَذْرٌ مِنْ عِنْدِنَا.',
            'There are seeds from home in this fold.',
          ],
          ['أَوَلَا نَضَعُهُ أَوَّلًا؟', 'Shouldn’t we put them in first?'],
          ['أَرَادَتْهُ فِي آخِرِ طَيَّةٍ.', 'She wanted them in the last fold.'],
          [
            'آخُذُ مِنْ خَدِيجَةَ خَيْطًا أَخْضَرَ أَرْبِطُ بِهِ الْوَرَقَةَ.',
            'I’ll get green thread from Khadija to tie up the sheet.',
          ],
        ],
        [
          ['مَتَى تَجِيئِينَ لِتَرَيْ نَافِذَتِي؟', 'When will you come and see my window?'],
          [
            'سَأَلْتُ عَادِلًا عَنْ مَوْعِدِ خُرُوجِ الْعَرَبَةِ.',
            'I asked Adil when the cart leaves.',
          ],
          ['قُولِي لِي مَتَى يَخْرُجُونَ.', 'Tell me when they’re leaving.'],
          ['تَضَعُ هِيَ هُنَا مَا شَاءَتْ.', 'She can put what she likes here.'],
          [
            'لِمَنْ تَسْأَلِينَ عَنِ الْعَرَبَةِ يَا أَمَلُ؟',
            'Who are you asking about the cart for, Amal?',
          ],
        ],
      ],
    },
    end: [
      'تَرَكْتُ هَذِهِ الْمَرَّةَ مَكَانًا لِيَدَيْنِ إِلَى جَانِبِ يَدِي.',
      'This time I’ve left room for two hands beside mine.',
    ],
  },
};
