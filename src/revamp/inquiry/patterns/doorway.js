// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-001',
    title: 'The l that disappears',
    brief:
      'Hamid wants to read the signs aloud to his little brother. Wafa has written the same two letters at the front of every name. Sometimes Hamid can only hear one.',
    ask: 'Look at the two columns. What tells Hamid whether to sound the l in “the”?',
    options: [
      'The next consonant',
      'The last vowel in the word',
      'The number of words in the line',
    ],
    why: 'With a sun letter, the l of the article blends into the next consonant. You hear that consonant doubled. With a moon letter you hear the l itself.',
    tip: 'Look just past the l. A little w over the next letter is a doubling mark. The small circle over the l means you sound the l with no vowel.',
    question:
      'Listen for the first “the” on this slip, or read its marks. Which column does it belong in?',
    bins: ['I hear the l', 'The next sound doubles'],
    finish:
      'Hamid pins a matched pair on the door. His brother traces the same two letters on both signs and reads them out differently.',
    example: [
      [
        0,
        'الْبَابُ مَفْتُوحٌ عَلَى فِنَاءِ الْمَدْرَسَةِ.',
        'The door opens onto the school courtyard.',
      ],
      [
        1,
        'الشَّمْسُ تَدْخُلُ مِنْ نَافِذَةِ فَصْلِنَا.',
        'Sunlight comes in through our classroom window.',
      ],
      [
        0,
        'الْقَمَرُ يَظْهَرُ فَوْقَ سَطْحِ الْبَيْتِ.',
        'The moon appears above the roof of the house.',
      ],
      [
        1,
        'النَّافِذَةُ تَطِلُّ عَلَى حَدِيقَةٍ صَغِيرَةٍ.',
        'The window overlooks a small garden.',
      ],
      [
        0,
        'الْجِدَارُ قَصِيرٌ عِنْدَ مَدْخَلِ الْفِنَاءِ.',
        'The wall is low by the entrance to the courtyard.',
      ],
      [1, 'الطَّرِيقُ إِلَى بَيْتِ أَخِي قَصِيرٌ.', 'The road to my brother’s house is short.'],
    ],
    sort: [
      [0, 'الْمَاءُ فِي الْحَوْضِ.', 'The water is in the basin.'],
      [1, 'مَاذَا سَيَفْعَلُ الرَّاعِي؟', 'What will the shepherd do?'],
      [0, 'الْكِتَابُ فِي الْبَيْتِ.', 'The book is in the house.'],
      [1, 'هٰذِهِ وَثِيقَةُ السُّوقِ.', 'This is the market document.'],
      [0, 'مَا قَرَارُ الْمَجْلِسِ؟', 'What is the council’s decision?'],
      [1, 'لِمَاذَا هَذَا التَّأْخِيرُ؟', 'Why this delay?'],
      [0, 'كَانَ الْوَادِي آخِرَ مَوْقِعٍ.', 'The valley was the last site.'],
      [1, 'نَلْتَقِي فِي الظِّلِّ.', 'We meet in the shade.'],
      [0, 'أَحْمِلُ الْحُزْمَتَيْنِ وَحْدِي.', 'I carry the two bundles on my own.'],
      [1, 'هَذِهِ قِمَّةٌ فِي الصُّورَةِ.', 'This is a peak in the picture.'],
      [0, 'مَا شَكْلُ الْعَلَامَةِ؟', 'What shape is the sign?'],
      [1, 'نَلْتَقِي فِي الشَّمْسِ.', 'We meet in the sun.'],
      [0, 'نَذْهَبُ إِلَى الْخَيْمَةِ.', 'We go to the tent.'],
      [1, 'هَلِ الطَّلَبُ جَاهِزٌ؟', 'Is the order ready?'],
    ],
    ink: [
      [
        'The little door is on the right of the road to the school.',
        'الْبَابُ الصَّغِيرُ عَلَى يَمِينِ الطَّرِيقِ إِلَى الْمَدْرَسَةِ.',
        'الْكَبِيرُ',
      ],
      [
        'The sun shines on the roof of our house in the morning.',
        'تَسْطَعُ الشَّمْسُ عَلَى سَطْحِ بَيْتِنَا فِي الصَّبَاحِ.',
        'الْقَمَرُ',
      ],
      [
        'The water runs from the spring to the large basin.',
        'يَجْرِي الْمَاءُ مِنَ الْعَيْنِ إِلَى الْحَوْضِ الْكَبِيرِ.',
        'الصَّغِيرِ',
      ],
      [
        'We sit in the shade of the tree after the long lesson.',
        'نَجْلِسُ فِي ظِلِّ الشَّجَرَةِ بَعْدَ الدَّرْسِ الطَّوِيلِ.',
        'قَبْلَ',
      ],
      [
        'My brother reads the book by the window in the evening.',
        'يَقْرَأُ أَخِي الْكِتَابَ عِنْدَ النَّافِذَةِ فِي الْمَسَاءِ.',
        'الصَّبَاحِ',
      ],
      [
        'We return to the house when the moon appears above the wall.',
        'نَعُودُ إِلَى الْبَيْتِ حِينَ يَظْهَرُ الْقَمَرُ فَوْقَ الْجِدَارِ.',
        'خَلْفَ',
      ],
    ],
    note: [
      'فِي الصَّبَاحِ رَأَيْتُ أَخِي الصَّغِيرَ عِنْدَ بَابِ الْمَدْرَسَةِ. كَانَ يَنْظُرُ إِلَى لَوْحَتَيْنِ عَلَى الْجِدَارِ. قَرَأَ كَلِمَةَ الشَّمْسِ، ثُمَّ قَرَأَ كَلِمَةَ الْقَمَرِ. مَرَّ بِإِصْبَعِهِ عَلَى اللَّامِ فِي كُلِّ كَلِمَةٍ. ثُمَّ سَأَلَنِي عَنِ الطَّرِيقِ إِلَى السُّوقِ. قُلْتُ لَهُ إِنَّ فِي سُؤَالِهِ لَامَيْنِ لَا نَسْمَعُهُمَا. فَضَحِكَ وَعَادَ إِلَى اللَّوْحَتَيْنِ لِيَبْحَثَ عَنْ مِثَالٍ آخَرَ.',
      'In the morning I saw my little brother at the school gate. He was looking at two signs on the wall. He read the word for the sun and then the moon. He ran his finger over the l in each word. Then he asked how to get to the market. I told him he had asked a question with two l’s we could not hear. He laughed and went back to the signs to find another example.',
      'Which two names in his question hid the l?',
      'The road and the market',
      'The moon and the school',
      'The wall and the gate',
      'He has stopped reading signs. Look for the place he wants to go and the way to get there.',
    ],
  },
];
