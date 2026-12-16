// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-039',
    title: 'One and two',
    brief:
      'A stallholder says “a loaf” or “two loaves” without adding a separate number. A collector of words is certain she must have swallowed it. He listens again.',
    ask: 'Where can the number two be heard?',
    options: ['In the ending of the noun itself', 'In the article', 'In the first vowel only'],
    why: 'A singular noun on its own can name one thing. The dual ending names two. Here it sounds like āni as a subject, and ayni after a preposition or as an object. Number words can be added for emphasis but the stallholder can manage without them.',
    tip: 'Compare a loaf on the counter with two loaves bought. Look for the extra two letters before you hunt for a number word.',
    question: 'Count the goods in the line. Is the named product single or a pair?',
    bins: ['One', 'Two'],
    finish:
      'The collector adds a single line to his notebook. Then he buys a pair of loaves and shows the stallholder his two empty hands.',
    example: [
      [
        0,
        'عَلَى الطَّاوِلَةِ رَغِيفٌ سَاخِنٌ خَرَجَ مِنَ الْفُرْنِ قَبْلَ لَحْظَةٍ.',
        'On the table is one hot loaf fresh from the oven.',
      ],
      [
        1,
        'عَلَى الطَّاوِلَةِ رَغِيفَانِ سَاخِنَانِ خَرَجَا مِنَ الْفُرْنِ قَبْلَ لَحْظَةٍ.',
        'On the table are two hot loaves fresh from the oven.',
      ],
      [
        0,
        'اِشْتَرَيْتُ رَغِيفًا لِأُمِّي فِي طَرِيقِ الْعَوْدَةِ مِنَ السُّوقِ.',
        'I bought a loaf for Mother on the way back from market.',
      ],
      [
        1,
        'اِشْتَرَيْتُ رَغِيفَيْنِ لِأُمِّي فِي طَرِيقِ الْعَوْدَةِ مِنَ السُّوقِ.',
        'I bought two loaves for Mother on the way back from market.',
      ],
      [
        0,
        'وَضَعَ الْبَائِعُ التَّمْرَ فِي سَلَّةٍ مِنَ السَّعَفِ.',
        'The seller put the dates in one basket of palm leaves.',
      ],
      [
        1,
        'وَضَعَ الْبَائِعُ التَّمْرَ فِي سَلَّتَيْنِ مِنَ السَّعَفِ.',
        'The seller put the dates in two baskets of palm leaves.',
      ],
    ],
    sort: [
      [1, 'عِنْدَنَا كُوبَانِ مِنَ اللَّبَنِ.', 'We have two cups of milk.'],
      [0, 'طَلَبَتْ أُمِّي رَغِيفًا سَاخِنًا.', 'Mother asked for a hot loaf.'],
      [0, 'فِي السَّلَّةِ تُفَّاحَةٌ حَمْرَاءُ.', 'There is a red apple in the basket.'],
      [1, 'أَعْطَيْتُ أَخِي تُفَّاحَتَيْنِ.', 'I gave my brother two apples.'],
      [1, 'فَوْقَ الرَّفِّ طَبَقَانِ صَغِيرَانِ.', 'Two small plates are on the shelf.'],
      [0, 'أَخَذْتُ كُوبًا مِنَ الْمَاءِ.', 'I took a cup of water.'],
      [0, 'هُنَا كِيسٌ مِنَ الدَّقِيقِ.', 'Here is a sack of flour.'],
      [1, 'حَمَلْنَا كِيسَيْنِ مِنَ الْقَمْحِ.', 'We carried two sacks of wheat.'],
    ],
    ink: [
      [
        'I bought two hot loaves from the village bakery this morning.',
        'اِشْتَرَيْتُ رَغِيفَيْنِ سَاخِنَيْنِ مِنْ مَخْبَزِ الْقَرْيَةِ هٰذَا الصَّبَاحَ.',
        'رَغِيفًا',
      ],
      [
        'There are two red apples in the small straw basket.',
        'فِي سَلَّةِ الْقَشِّ الصَّغِيرَةِ تُفَّاحَتَانِ حَمْرَاوَانِ.',
        'تُفَّاحَةٌ',
      ],
      [
        'Mother put a cup of milk on the wooden table.',
        'وَضَعَتْ أُمِّي كُوبًا مِنَ اللَّبَنِ عَلَى الطَّاوِلَةِ الْخَشَبِيَّةِ.',
        'كُوبَيْنِ',
      ],
      [
        'I carried two sacks of wheat to the door of the store.',
        'حَمَلْتُ كِيسَيْنِ مِنَ الْقَمْحِ إِلَى بَابِ الْمَخْزَنِ.',
        'كِيسَانِ',
      ],
      [
        'There are two white plates on the shelf beside the window.',
        'عَلَى الرَّفِّ بِجَانِبِ النَّافِذَةِ طَبَقَانِ أَبْيَضَانِ.',
        'طَبَقَيْنِ',
      ],
      [
        'We shared a hot loaf after we returned from the market.',
        'تَقَاسَمْنَا رَغِيفًا سَاخِنًا بَعْدَ عَوْدَتِنَا مِنَ السُّوقِ.',
        'رَغِيفَيْنِ',
      ],
    ],
    note: [
      'تَرَكَتْ لِي أُمِّي وَرَقَةً عَلَى الْمَائِدَةِ. كَتَبَتْ فِيهَا أَنَّ فِي الْمَطْبَخِ رَغِيفَيْنِ وَأَنَّ عَلَيَّ أَنْ آخُذَ رَغِيفًا مَعِي إِلَى الْمَدْرَسَةِ. لَمَّا دَخَلْتُ الْمَطْبَخَ لَمْ أَجِدْ إِلَّا رَغِيفًا وَاحِدًا. خِفْتُ أَنْ يَبْقَى أَخِي بِلَا فَطُورٍ. سَمِعْتُ صَوْتَهُ عِنْدَ الْبَابِ وَهُوَ يُنَادِينِي وَفِي يَدِهِ رَغِيفٌ يَأْكُلُ مِنْهُ.',
      'Mother’s note said there were two loaves in the kitchen and I should take one to school. I found only one and worried that my brother would have no breakfast. I heard him calling me at the door. He was already eating a loaf.',
      'Why was it fine to take the last loaf?',
      'My brother already had the other',
      'The note said there were three',
      'My brother was still asleep',
      'Count the loaf in his hand as well as the one inside.',
    ],
  },
];
