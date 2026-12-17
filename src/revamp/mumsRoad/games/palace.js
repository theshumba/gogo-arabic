export const palaceGames = {
  'MUM-PAL-1': {
    kind: 'twoSides',
    title: 'Your side of the envelope',
    intro:
      'One side has Mum’s drawing. Choose which little changes to make on your side from what you saw at the Palace. You can leave space or keep both. The two drawings stay on the table until you leave.',
    sides: [
      ['أُضِيفُ مَا رَأَيْتُ.', 'Add what I saw'],
      ['أَتْرُكُ مَكَانًا.', 'Leave space'],
      ['أَضَعُهُمَا مَعًا.', 'Keep both'],
    ],
    rounds: [
      [
        ['تَفَضَّلُوا.', 'Come in.'],
        [
          'فَوْقَ الْبَابِ كَلِمَةٌ وَاحِدَةٌ هِيَ الْعَدْلُ.',
          'Over the gate is a single word. Justice.',
        ],
        [
          'أَتَبْقَى كَلِمَتِي عَلَى الْبَابِ مِنَ الدَّاخِلِ؟',
          'May I keep my word on the inside of the gate?',
        ],
        ['وَلِمَنْ أَفْتَحُ الْبَابَ؟', 'And who am I opening the gate for?'],
        ['اُدْخُلُوا وَاطْلُبُوا الْعَدْلَ.', 'Come in and ask for justice.'],
      ],
      [
        [
          'مَكْتَبٌ لِمَنْ لَا يَعْرِفُ مَاذَا يُرِيدُ.',
          'A desk for people who don’t know what they want.',
        ],
        [
          'لِلْكُتُبِ مَكْتَبٌ وَلِلْحَدِيقَةِ مَكْتَبٌ آخَرُ.',
          'One office for books, another for the garden.',
        ],
        [
          'وَمَنْ يُرِيدُ أَنْ يَقْرَأَ فِي الْحَدِيقَةِ؟',
          'And someone who’d like to read in the garden?',
        ],
        ['سَأَضَعُ لَهُ كُرْسِيًّا.', 'I’ll put a chair there for him.'],
        [
          'يَكْتُبُ لَنَا هَذَا الرَّجُلُ طَلَبًا فِي أَمْرِ الْكُتُبِ وَالْحَدِيقَةِ.',
          'This man can write us a petition about books and the garden.',
        ],
      ],
      [
        ['صَوْتُ حَجَرٍ يَتَحَرَّكُ.', 'The sound of a loose stone.'],
        [
          'فِي الْفِنَاءِ صَوْتُ مَاءٍ مِنَ النَّافُورَةِ.',
          'There’s the sound of water from the fountain in the courtyard.',
        ],
        ['أَيَبْرُدُ الْمَاءُ فِي الصَّيْفِ؟', 'Does the water stay cool in summer?'],
        ['هَلْ تَسْمَعِينَ خُطُوَاتِي؟', 'Can you hear my steps?'],
        [
          'وَإِذَا سَكَنَ الْمَاءُ سَمِعَتْنِي سَكِينَةُ.',
          'And when the water is still Sakina will hear me.',
        ],
      ],
      [
        ['غُرْفَةٌ صَغِيرَةٌ لِسَكِينَةَ.', 'A little room for Sakina.'],
        ['رَأَيْتُهَا فِي قَاعَةِ الْمَخْطُوطَاتِ.', 'I saw her in the manuscript hall.'],
        ['لَعَلَّ لَهَا نَافِذَةً فِي الْقَاعَةِ.', 'Maybe she has a window in the hall.'],
        [
          'هَلْ تَضَعِينَ لِي دَائِرَةً عِنْدَ الْبَابِ؟',
          'Will you put a circle by the door for me?',
        ],
        [
          'نَصِلُ بَيْنَهُمَا بِسُلَّمِ الظَّرْفِ.',
          'We’ll join them by the stairs in the envelope.',
        ],
      ],
    ],
    draw: true,
    challenge: 'Turn the envelope',
    ending: [
      'قَصْرِي مِنْ هُنَا وَقَصْرُكِ مِنْ هُنَا وَالظَّرْفُ وَاحِدٌ.',
      'My Palace here, yours here, and the same envelope.',
    ],
  },
  'MUM-PAL-2': {
    kind: 'folds',
    title: 'Just one ear',
    intro:
      'Open the letter a fold at a time. Adil only hears what Mum reads to him. Find what she shared and keep the rest on this side of the window.',
    sides: [
      ['أَقْرَأُهُ فِي سِرِّي.', 'Read to myself'],
      ['أُسْمِعُهُ عَادِلًا.', 'Let Adil hear it'],
      ['أَتْبَعُ الْأَثَرَ بِإِصْبَعِي.', 'Trace with my finger'],
    ],
    rounds: [
      [
        [
          'بَيْنَ غُرْفَتِي وَالْمَكْتَبَةِ مَا بَيْنَ دَارِكِ وَدَارِ خَدِيجَةَ.',
          'My room is as far from the library as your door is from Khadija’s.',
        ],
        0,
        'Was the courier listening or just covering a name?',
        [
          'مَهْلًا يَا عَادِلُ. إِبْهَامُكَ عَلَى الِاسْمِ.',
          'Wait a moment, Adil. Your thumb’s on the name.',
        ],
      ],
      [
        [
          'أَخْبِرِي عَادِلًا أَنِّي وَجَدْتُ لَهُ فِي الْقَصْرِ رَجُلًا يُشْبِهُهُ.',
          'Tell Adil I’ve found a man at the Palace a lot like him.',
        ],
        1,
        'Here’s a name he likes the sound of.',
        ['أَنَا؟ وَفِيمَ يُشْبِهُنِي هَذَا الرَّجُلُ؟', 'Me? And how does this man resemble me?'],
      ],
      [
        [
          'إِذَا أَعْطَى أَحَدًا رِسَالَةً مَضَى فِي سَبِيلِهِ.',
          'When he gives someone a letter he goes on his way.',
        ],
        1,
        'Finish what she started before he heads down the lane.',
        ['سَأَلْحَقُ بِصَاحِبِي إِذَنْ.', 'Then I’ll go and catch up with my friend.'],
      ],
      [
        ['فَمَنْ يُشَارِكُنِي رَغِيفِي الْيَوْمَ؟', 'Then who’ll share my loaf today?'],
        0,
        'This line’s for the one who likes the crust.',
        ['قَرَأْتُ السُّؤَالَ وَحْدِي.', 'I read the question on my own.'],
      ],
      [
        [
          'لَا حِبْرَ عَلَى الْوَرَقَةِ مِنْ تَحْتِ التَّوْقِيعِ.',
          'There’s no ink below the signature.',
        ],
        2,
        'A line shows through when you hold it up to the light.',
        ['إِلَى صَاحِبَتِي سَكِينَةَ.', 'To my friend Sakina.'],
      ],
    ],
    challenge: 'Lift the next fold',
    ending: [
      'وَهَلْ عِنْدَكِ شَيْءٌ آخَرُ عَنْ ذَلِكَ الرَّجُلِ؟',
      'And have you anything more about that man?',
    ],
  },
  'MUM-PAL-3': {
    kind: 'books',
    title: 'The distance between books',
    intro:
      'Keep a book at each end of the table. Leave equal space on either side of two loaves. The measures come from Mum’s game at the table.',
    scale: [
      ['عَرْضُ الرَّغِيفِ', 'Each loaf'],
      ['مَا بَيْنَ الْكِتَابَيْنِ', 'Book to book'],
      ['عَنْ يَمِينِ الْخُبْزِ', 'Right gap'],
      ['عَنْ يَسَارِهِ', 'Left gap'],
    ],
    rounds: [
      [
        [
          'عَرْضُ كُلِّ رَغِيفٍ أَرْبَعُ أَصَابِعَ. دَعِي إِصْبَعَيْنِ مِنْ كُلِّ جَانِبٍ.',
          'Each loaf is four fingers across. Leave two fingers on either side.',
        ],
        4,
        12,
        ['بَيْنَ الْكِتَابَيْنِ اثْنَتَا عَشْرَةَ إِصْبَعًا.', 'Twelve fingers between books.'],
      ],
      [
        [
          'فِي الصَّبَاحِ صَارَ عَرْضُ كُلِّ رَغِيفٍ ثَلَاثَ أَصَابِعَ. أَبْقِي الْكِتَابَيْنِ فِي مَكَانِهِمَا.',
          'In the morning each loaf is only three fingers across. Keep the books where they are.',
        ],
        3,
        12,
        ['زِدْنَا عَلَى كُلِّ جَانِبٍ إِصْبَعًا.', 'We added a finger on each side.'],
      ],
      [
        [
          'نُقَرِّبُ الْكِتَابَيْنِ حَتَّى يَكُونَ بَيْنَهُمَا عَشْرُ أَصَابِعَ. وَعَرْضُ الرَّغِيفِ الْآنَ أَرْبَعٌ.',
          'Bring the books closer, ten fingers between them. Each loaf now takes up four.',
        ],
        4,
        10,
        [
          'أَبَقِيَتْ لِي إِصْبَعٌ وَاحِدَةٌ فِي كُلِّ جَانِبٍ؟',
          'Just one finger left on each side?',
        ],
      ],
      [
        [
          'وَإِذَا كَانَ عَرْضُ أَحَدِ الرَّغِيفَيْنِ خَمْسَ أَصَابِعَ وَالْآخَرُ مِثْلَهُ، فَكَمْ نَتْرُكُ لَهُمَا مِنْ سِتَّ عَشْرَةَ إِصْبَعًا؟',
          'Two loaves of five fingers each. How much space will be left of sixteen fingers?',
        ],
        5,
        16,
        [
          'أَعِيدِي كِتَابَ الْجَمَلِ إِلَى الرَّفِّ قَبْلَ أَنْ تَسْأَلَ هُدَى عَنْهُ!',
          'Get the camel book back on the shelf before Huda asks for it!',
        ],
      ],
    ],
    challenge: 'Try the measure',
    ending: [
      'لَمْ نَرَ الْفُرْنَ، وَلَكِنَّنَا نَعْرِفُ مَكَانَ كُلِّ رَغِيفٍ.',
      'We haven’t seen the oven but we know where every loaf will go.',
    ],
  },
  'MUM-PAL-4': {
    kind: 'relay',
    title: 'Where a whole year went',
    intro:
      'Keep all four reasons. Give each a year and a person who might remember it differently.',
    labels: ['Which year?', 'Who else was there?'],
    hands: [
      ['اَلْأُولَى', 'First'],
      ['اَلثَّانِيَةُ', 'Second'],
      ['اَلثَّالِثَةُ', 'Third'],
      ['اَلرَّابِعَةُ', 'Fourth'],
    ],
    routes: [
      ['صَاحِبَةُ الرِّسَالَةِ', 'The letter writer'],
      ['اَلصَّبِيُّ', 'The boy'],
      ['عَادِلٌ', 'Adil'],
      ['صَاحِبَةُ الْخُبْزِ', 'The baker'],
    ],
    rounds: [
      [
        [
          'لَمْ أَكُنْ أَعْرِفُ كَيْفَ أُعِيدُ إِلَيْهِمَا حَدِيثَهُمَا وَفِي يَدِي الشَّايُ.',
          'I didn’t know how to start them talking again when I came in with the tea.',
        ],
        3,
        2,
        'The last date stone.',
        'Who brought news of a ride by cart?',
        'كَانَ فِي الْعَرَبَةِ مَكَانٌ لِامْرَأَةٍ وَاحِدَةٍ.',
        'There was room in the cart for just one more.',
      ],
      [
        [
          'هَلْ رَأَيْتِ دَارَنَا وَقَدْ مَلَأَهَا النَّاسُ؟',
          'Have you seen the house when it was so full of people?',
        ],
        0,
        1,
        'Before the bakery.',
        'At the door with Mum.',
        'كَانَ صَغِيرًا لَا يَبْلُغُ الْمِفْتَاحَ.',
        'He was too small to reach the key.',
      ],
      [
        ['كَتَبْتُ لَهَا إِنَّ غُرْفَتَهَا جَاهِزَةٌ.', 'I wrote that her room was ready.'],
        2,
        0,
        'Two letters together.',
        'The other person making an invitation.',
        'أَكَانَتْ تَعْنِي مَا تَكْتُبُ؟',
        'Did she mean what she wrote?',
      ],
      [
        [
          'خَلَفْتُهَا فِي عَمَلٍ عَلَّمْتُهَا إِيَّاهُ.',
          'I stood in for her doing work I’d taught her to do.',
        ],
        1,
        3,
        'After the roof was mended.',
        'Forty loaves and one more for Mum.',
        'سَبَقَتْنِي إِلَى السُّوقِ ذَلِكَ الصَّبَاحَ.',
        'She reached the market before me that morning.',
      ],
    ],
    challenge: 'Lay it by the stone',
    ending: [
      'بَقِيَ مَكَانُكِ يَا أَمَلُ وَمَكَانٌ لِلضَّيْفَةِ.',
      'There’s room left for you, Amal. And for a guest.',
    ],
  },
  'MUM-PAL-5': {
    kind: 'arrange',
    title: 'A house inside a house',
    intro:
      'Make a place for a guest as the little girl did. Keep Mum barefoot at the door until she eats. A drop of water mustn’t reach the letter.',
    pieces: [
      [
        ['اَلرِّسَالَةُ', 'Letter'],
        ['عَلَى الْمَائِدَةِ', 'On the table'],
        ['عَلَى النَّعْلِ الْيُمْنَى', 'On the right shoe'],
        ['فِي كُوبِ الْمَاءِ', 'In the cup'],
      ],
      [
        ['اَلْكُوبُ', 'Cup'],
        ['عَلَى النَّعْلِ الْيُسْرَى', 'On the left shoe'],
        ['عَلَى الْكِتَابِ', 'On the book'],
        ['عِنْدَ الْبَابِ', 'By the door'],
      ],
      [
        ['اَلظَّرْفُ', 'Envelope'],
        ['فِي صُنْدُوقِ التِّينِ', 'In the fig box'],
        ['فِي جَيْبِ الْبِنْتِ', 'In the little girl’s pocket'],
        ['عِنْدَ الْكِتَابِ الْمَفْتُوحِ', 'By the open book'],
      ],
      [
        ['نِصْفُ نَصِيبِي', 'Half my share'],
        ['لِأُمِّي', 'For Mum'],
        ['لِخَدِيجَةَ', 'For Khadija'],
        ['لِلرِّسَالَةِ', 'For the letter'],
      ],
    ],
    initial: [0, 2, 1, 1],
    target: [1, 0, 2, 0],
    feedback: [
      [
        'The table has been cleared.',
        'Your guest has the best seat.',
        'The writing is running. Lift her out.',
      ],
      [
        'A little water on the toe.',
        'The pictures will get wet.',
        'The water never came that far.',
      ],
      ['Give it something to lean on.', 'Both her hands are full.', 'The pictures hold it up.'],
      [
        'She eats it under close supervision.',
        'She won’t come until the evening.',
        'The guest already has half the bread.',
      ],
    ],
    challenge: 'Lift the curtain',
    ending: [
      'مَاذَا تَقُولُ وَرَقَتُكِ يَا أُمِّي؟ هَلْ شَبِعَتْ؟',
      'Mum, what does your paper say? Has she had enough?',
    ],
  },
  'MUM-PAL-6': {
    kind: 'echo',
    title: 'What carried upstairs',
    intro:
      'Let the sounds of the kitchen describe the night. Touch each word in order. Try covering the example and doing the sequence by the light from Mum’s window.',
    pieces: [
      ['إِبْرَةٌ', 'Needle'],
      ['طَبَقٌ', 'Plate'],
      ['خَيْطٌ', 'Thread'],
      ['وَرَقٌ', 'Paper'],
      ['صَمْتٌ', 'Silence'],
      ['خُطْوَةٌ', 'Step'],
    ],
    rounds: [
      [
        [
          'تَدَحْرَجَتِ الْإِبْرَةُ فَوَقَعَتْ فِي الطَّبَقِ.',
          'The needle rolls and lands on the plate.',
        ],
        [0, 1],
      ],
      [
        [
          'فَكَّتْ خَيْطًا وَوَضَعَتْ بَيْنَ الصَّفَحَاتِ وَرَقَةً ثُمَّ سَكَنَتْ.',
          'She unpicked a thread. A slip between the pages and a pause.',
        ],
        [2, 3, 4],
      ],
      [
        [
          'خَاطَتْ غُرْزَتَيْنِ وَأَعَادَتِ الْإِبْرَةَ إِلَى الطَّبَقِ.',
          'Two stitches. She puts her needle back on the plate.',
        ],
        [0, 2, 0, 2, 0, 1],
      ],
      [
        [
          'سَمِعَتْ خَدِيجَةَ عِنْدَ الْبَابِ ثُمَّ تَوَقَّفَتْ. وَخُطْوَتَانِ مِنْ فَوْقِهَا.',
          'She hears Khadija’s step at the door and stops. Two more steps above her.',
        ],
        [5, 4, 5, 5],
      ],
    ],
    ending: ['أَتَسْمَعِينَنِي الْآنَ يَا أَمَلُ؟', 'Can you hear me now, Amal?'],
  },
};
