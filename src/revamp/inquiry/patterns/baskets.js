// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-021',
    title: 'Plurals that change on the inside, second family',
    brief:
      'Tariq carries a basket of single objects to the stalls. His sister calls out two things sold in bundles. Which bundle goes with the sample?',
    ask: 'What do the matching bundles have in common?',
    options: [
      'An opening a and a long ā near the end',
      'A long ū in the middle',
      'An extra t at the end',
    ],
    why: 'For these examples, the plural starts with a short a carried by a hamza. Two main consonants come next, then a long ā, then the last consonant. A quiet middle w can be hidden in the singular, and a final round t may drop out. A pen and many pens still have q, l and m in that order.',
    tip: 'Keep the three main letters of the first word in mind. One of the two bundles has those letters and the new rhythm.',
    question: 'Each line opens with one sample. Which of the two bundles at the end matches it?',
    bins: ['First bundle', 'Second bundle'],
    finish:
      'The porter spots two bundles still on his cart. Tariq hands him a single pen. He laughs and unloads an entire box of them.',
    example: [
      [
        0,
        'قَلَمٌ وَاحِدٌ مِنْ هٰذِهِ الْعُلْبَةِ. أَقْلَامٌ أَمْ أَوْرَاقٌ؟',
        'One pen from this box. Pens or sheets?',
      ],
      [
        1,
        'وَرَقَةٌ وَاحِدَةٌ لِلرَّسْمِ عَلَى الطَّاوِلَةِ. أَقْلَامٌ أَمْ أَوْرَاقٌ؟',
        'One sheet for drawing on the table. Pens or sheets?',
      ],
      [
        0,
        'لَوْحٌ مِنْ خَشَبِ الزَّيْتُونِ لِلْبَابِ. أَلْوَاحٌ أَمْ أَبْوَابٌ؟',
        'One plank of olive wood for the door. Planks or doors?',
      ],
      [
        1,
        'بَابٌ مِنْ خَشَبِ الْجَوْزِ لِلْبَيْتِ. أَلْوَاحٌ أَمْ أَبْوَابٌ؟',
        'One walnut door for the house. Planks or doors?',
      ],
      [
        0,
        'قُفْلٌ مِنْ حَدِيدٍ لِصُنْدُوقِ جَدِّي. أَقْفَالٌ أَمْ أَحْبَالٌ؟',
        'One iron lock for Grandfather’s chest. Locks or ropes?',
      ],
      [
        1,
        'حَبْلٌ طَوِيلٌ لِرَبْطِ الْقَارِبِ بِالرَّصِيفِ. أَقْفَالٌ أَمْ أَحْبَالٌ؟',
        'One long rope to tie the boat to the quay. Locks or ropes?',
      ],
    ],
    sort: [
      [0, 'قَلَمٌ أَزْرَقُ. أَقْلَامٌ أَمْ أَقْفَالٌ؟', 'A blue pen. Pens or locks?'],
      [1, 'قُفْلٌ قَدِيمٌ. أَقْلَامٌ أَمْ أَقْفَالٌ؟', 'An old lock. Pens or locks?'],
      [0, 'حَبْلٌ قَصِيرٌ. أَحْبَالٌ أَمْ أَحْجَارٌ؟', 'A short rope. Ropes or stones?'],
      [1, 'حَجَرٌ أَبْيَضُ. أَحْبَالٌ أَمْ أَحْجَارٌ؟', 'A white stone. Ropes or stones?'],
      [1, 'لَوْحٌ ثَقِيلٌ. أَثْوَابٌ أَمْ أَلْوَاحٌ؟', 'A heavy plank. Garments or planks?'],
      [0, 'ثَوْبٌ جَدِيدٌ. أَثْوَابٌ أَمْ أَلْوَاحٌ؟', 'A new garment. Garments or planks?'],
      [1, 'كُوبٌ كَبِيرٌ. أَطْبَاقٌ أَمْ أَكْوَابٌ؟', 'A large cup. Plates or cups?'],
      [0, 'طَبَقٌ صَغِيرٌ. أَطْبَاقٌ أَمْ أَكْوَابٌ؟', 'A small plate. Plates or cups?'],
      [1, 'وَزْنٌ خَفِيفٌ. أَلْوَانٌ أَمْ أَوْزَانٌ؟', 'A light weight. Colours or weights?'],
      [0, 'لَوْنٌ فَاتِحٌ. أَلْوَانٌ أَمْ أَوْزَانٌ؟', 'A light colour. Colours or weights?'],
    ],
    ink: [
      [
        'I bought three pens for my little brother today.',
        'اِشْتَرَيْتُ ثَلَاثَةَ أَقْلَامٍ لِأَخِي الصَّغِيرِ هٰذَا الْيَوْمَ.',
        'أَقْفَالٍ',
      ],
      [
        'I put the large cups on the wooden shelf in our kitchen.',
        'وَضَعْتُ الْأَكْوَابَ الْكَبِيرَةَ عَلَى الرَّفِّ الْخَشَبِيِّ فِي مَطْبَخِنَا.',
        'الْأَثْوَابَ',
      ],
      [
        'We tied the planks together with very strong ropes.',
        'رَبَطْنَا الْأَلْوَاحَ بَعْضَهَا بِبَعْضٍ بِأَحْبَالٍ قَوِيَّةٍ جِدًّا.',
        'بِأَحْجَارٍ',
      ],
      [
        'Tariq carried the plates to the kitchen after lunch.',
        'حَمَلَ طَارِقٌ الْأَطْبَاقَ إِلَى الْمَطْبَخِ بَعْدَ الْغَدَاءِ.',
        'الطَّبَقَ',
      ],
      [
        'My sister chose three colours for the new garments.',
        'اِخْتَارَتْ أُخْتِي ثَلَاثَةَ أَلْوَانٍ لِلْأَثْوَابِ الْجَدِيدَةِ.',
        'أَلْوَاحٍ',
      ],
      [
        'In the morning we found five locks inside the old chest.',
        'فِي الصَّبَاحِ وَجَدْنَا خَمْسَةَ أَقْفَالٍ دَاخِلَ الصُّنْدُوقِ الْقَدِيمِ.',
        'أَقْلَامٍ',
      ],
    ],
    note: [
      'شَرَحَ طَارِقٌ لِلْحَمَّالِ طَرِيقَتَهُ فِي الْبَيْعِ. يَأْخُذُ مِنْ كُلِّ صُنْدُوقٍ شَيْئًا وَاحِدًا وَيَضَعُهُ أَمَامَ النَّاسِ. فَإِذَا اخْتَارَ أَحَدُهُمْ طَبَقًا فَتَحَ طَارِقٌ صُنْدُوقَ الْأَطْبَاقِ. وَفِي آخِرِ النَّهَارِ جَاءَتْ سَيِّدَةٌ تَطْلُبُ كُوبًا أَخْضَرَ. فَتَحَ الْحَمَّالُ صُنْدُوقَ الْأَكْوَابِ فَلَمْ يَجِدْ فِيهِ شَيْئًا. ضَحِكَ طَارِقٌ وَأَعْطَاهَا الْكُوبَ الَّذِي كَانَ أَمَامَهَا مُنْذُ الصَّبَاحِ.',
      'Tariq told the porter how he sold things. He put one item from each box on display. If someone chose a plate he opened the box of plates. At dusk a woman wanted a green cup. The porter opened the cup box and found nothing. Tariq laughed and gave her the cup that had been on display since morning.',
      'How could Tariq still sell a cup?',
      'One had been set aside for display',
      'The porter opened the box of plates',
      'The woman brought a spare',
      'Where did the first item from each box go?',
    ],
  },
];
