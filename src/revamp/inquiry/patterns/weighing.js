// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-043',
    title: 'Twenty to ninety',
    brief:
      'A shopkeeper hears twenty, then something and twenty, then something and thirty. She has turned her back on the counting board. Tell her which stack to reach for before the clerk says the last noun.',
    ask: 'How do you say a number between two full tens?',
    options: [
      'The unit, then “and”, then the ten',
      'The ten first every time',
      'A plural noun between the halves',
    ],
    why: 'For twenty to ninety the tens keep their form for both genders. A unit comes before the ten with “and” in between. One and two agree with the noun. Three to nine use the contrary rule again. The counted noun stays singular, and the tens change their case ending like a regular masculine plural.',
    tip: 'Find the long word for the ten. If another number comes before it, the w at the opening of the ten joins them.',
    question: 'Is this a whole ten or is there a smaller number added?',
    bins: ['A whole ten', 'With extra units'],
    finish:
      'The shopkeeper lifts the correct stack without looking round. It helps that the clerk always takes a breath just before he says “and”.',
    example: [
      [
        0,
        'عِنْدِي عِشْرُونَ كِتَابًا فِي صُنْدُوقٍ تَحْتَ طَاوِلَةِ الْبَيْعِ.',
        'I have twenty books in a chest under the sales table.',
      ],
      [
        1,
        'عِنْدِي وَاحِدٌ وَعِشْرُونَ كِتَابًا فِي صُنْدُوقٍ آخَرَ.',
        'I have twenty-one books in another chest.',
      ],
      [
        0,
        'فِي الدُّرْجِ ثَلَاثُونَ وَرَقَةً مِنَ الْوَرَقِ السَّمِيكِ.',
        'In the drawer are thirty sheets of thick paper.',
      ],
      [
        1,
        'فِي الدُّرْجِ الثَّانِي إِحْدَى وَثَلَاثُونَ وَرَقَةً مِنَ النَّوْعِ نَفْسِهِ.',
        'The second drawer holds thirty-one sheets of the same kind.',
      ],
      [
        1,
        'بِعْنَا ثَلَاثَةً وَأَرْبَعِينَ قَلَمًا أَزْرَقَ فِي يَوْمٍ وَاحِدٍ.',
        'We sold forty-three blue pens in one day.',
      ],
      [
        1,
        'بِعْنَا ثَلَاثًا وَأَرْبَعِينَ مِسْطَرَةً مِنَ الْخَشَبِ فِي يَوْمَيْنِ.',
        'We sold forty-three wooden rulers in two days.',
      ],
    ],
    sort: [
      [0, 'وَصَلَ خَمْسُونَ طَرْدًا الْيَوْمَ.', 'Fifty parcels arrived today.'],
      [1, 'عَدَدْنَا خَمْسَةً وَخَمْسِينَ طَرْدًا.', 'We counted fifty-five parcels.'],
      [0, 'نَسَخْتُ سِتِّينَ صَفْحَةً بِيَدِي.', 'I copied sixty pages by hand.'],
      [1, 'قَرَأْتُ سَبْعًا وَسِتِّينَ صَفْحَةً.', 'I read sixty-seven pages.'],
      [1, 'حَضَرَ اثْنَانِ وَسَبْعُونَ طَالِبًا.', 'Seventy-two male pupils came.'],
      [0, 'بَقِيَ ثَمَانُونَ دَفْتَرًا فَقَطْ.', 'Only eighty notebooks remained.'],
      [1, 'بِعْنَا تِسْعَةً وَثَمَانِينَ دَفْتَرًا.', 'We sold eighty-nine notebooks.'],
      [0, 'عِنْدَنَا تِسْعُونَ حَقِيبَةً جَدِيدَةً.', 'We have ninety new bags.'],
    ],
    ink: [
      [
        'In this chest there are twenty small books about animals.',
        'فِي هٰذَا الصُّنْدُوقِ عِشْرُونَ كِتَابًا صَغِيرًا عَنِ الْحَيَوَانَاتِ.',
        'عِشْرِينَ',
      ],
      [
        'I bought twenty-one pens for the boys in my class.',
        'اِشْتَرَيْتُ وَاحِدًا وَعِشْرِينَ قَلَمًا لِطُلَّابِ صَفِّي.',
        'وَعِشْرُونَ',
      ],
      [
        'My sister read thirty-four pages from the new book.',
        'قَرَأَتْ أُخْتِي أَرْبَعًا وَثَلَاثِينَ صَفْحَةً مِنَ الْكِتَابِ الْجَدِيدِ.',
        'أَرْبَعَةً',
      ],
      [
        'There are forty-three chairs in the big reading room.',
        'فِي قَاعَةِ الْقِرَاءَةِ الْكَبِيرَةِ ثَلَاثَةٌ وَأَرْبَعُونَ كُرْسِيًّا.',
        'ثَلَاثٌ',
      ],
      [
        'The seller counted fifty sheets of thick paper this morning.',
        'عَدَّ الْبَائِعُ خَمْسِينَ وَرَقَةً مِنَ الْوَرَقِ السَّمِيكِ هٰذَا الصَّبَاحَ.',
        'خَمْسُونَ',
      ],
      [
        'We sold ninety-six notebooks during the first week of school.',
        'بِعْنَا سِتَّةً وَتِسْعِينَ دَفْتَرًا فِي الْأُسْبُوعِ الْأَوَّلِ مِنَ الدِّرَاسَةِ.',
        'سِتًّا',
      ],
    ],
    note: [
      'قَالَ لِي الْكَاتِبُ إِنَّ فِي الْمَخْزَنِ سَبْعَةً وَعِشْرِينَ صُنْدُوقًا. لَمْ أَسْمَعْ أَوَّلَ الْعَدَدِ لِأَنَّ الْعَرَبَةَ مَرَّتْ بِجَانِبِي فِي تِلْكَ اللَّحْظَةِ. حَمَلْتُ عِشْرِينَ صُنْدُوقًا إِلَى الْخَارِجِ وَأَغْلَقْتُ الْبَابَ. سَأَلَنِي الْكَاتِبُ عَنِ الصَّنَادِيقِ الْبَاقِيَةِ. فَتَحْتُ الْبَابَ مَرَّةً أُخْرَى فَرَأَيْتُ صَفًّا قَصِيرًا خَلْفَ الْعَرَبَةِ. عِنْدَئِذٍ فَهِمْتُ مَا فَاتَنِي مِنْ كَلَامِهِ.',
      'The clerk said there were twenty-seven boxes in the store. I missed the beginning of the number when a cart passed me. I carried twenty boxes out and shut the door. When he asked about the remaining boxes, I opened it again and saw a short row behind the cart. Then I understood what I had missed.',
      'How many boxes were behind the cart?',
      'Seven',
      'Twenty',
      'Seventy',
      'The part the cart drowned out comes before the word for twenty.',
    ],
  },
];
