// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-103',
    title: 'All but one',
    brief:
      'The neighbours arrange their tools for a photograph of their new garden. They want a record of which tools appeared in the picture and whose work could not be seen. One little word changes the whole count.',
    ask: 'What happens to the name following illā in a positive list here?',
    options: [
      'It is left out of the group described',
      'It always counts twice',
      'It must be the first one there',
    ],
    why: 'After a stated group in these affirmative sentences illā makes an exception. The excluded noun is accusative. If six neighbours came except one, five appeared. Negative sentences can work differently.',
    tip: 'Read the whole list before the word illā. Remove just what comes after it, if anything.',
    question: 'Is the group complete for this action?',
    bins: ['Everyone or everything', 'An exception'],
    finish:
      'Huda comes back from the well with a full watering can. The children make space for her watering can between the spades. They take another picture before anybody goes home.',
    example: [
      [
        0,
        'حَضَرَ الْجِيرَانُ السِّتَّةُ جَمِيعًا إِلَى الْحَدِيقَةِ فِي الصَّبَاحِ.',
        'All six neighbours came to the garden in the morning.',
      ],
      [
        1,
        'حَضَرَ الْجِيرَانُ السِّتَّةُ إِلَّا جَارًا وَاحِدًا كَانَ مُسَافِرًا.',
        'The six neighbours came except for one who was travelling.',
      ],
      [
        1,
        'وَضَعْنَا الْأَدَوَاتِ كُلَّهَا أَمَامَ الشَّجَرَةِ إِلَّا مِجْرَفَةً صَغِيرَةً.',
        'We put all the tools in front of the tree except a small spade.',
      ],
      [
        0,
        'وَضَعْنَا الْأَدَوَاتِ كُلَّهَا فِي الصُّنْدُوقِ عِنْدَ نِهَايَةِ الْعَمَلِ.',
        'We put all the tools in the chest when the work was done.',
      ],
      [
        0,
        'سَقَتْ هُدَى أَشْجَارَ الرُّمَّانِ الْعَشْرَ كُلَّهَا قَبْلَ الظُّهْرِ.',
        'Huda watered all ten pomegranate trees before noon.',
      ],
      [
        1,
        'سَقَتْ هُدَى أَشْجَارَ الرُّمَّانِ إِلَّا شَجَرَةً قُرْبَ الْبِئْرِ.',
        'Huda watered the pomegranate trees except for a tree by the well.',
      ],
    ],
    sort: [
      [1, 'رَجَعَ الْأَطْفَالُ إِلَّا سَعِيدًا.', 'The children came back except Said.'],
      [0, 'فَتَحْنَا النَّوَافِذَ كُلَّهَا مَعًا.', 'We opened all the windows together.'],
      [1, 'جَمَعْتُ الثِّمَارَ إِلَّا تُفَّاحَةً.', 'I gathered the fruit except for one apple.'],
      [
        1,
        'شَارَكَ التَّلَامِيذُ إِلَّا تِلْمِيذًا وَاحِدًا.',
        'The pupils took part except for one.',
      ],
      [0, 'وَقَفَ الْإِخْوَةُ جَمِيعًا هُنَا.', 'All the brothers stood here.'],
      [1, 'رَسَمْنَا الْأَشْجَارَ إِلَّا النَّخْلَةَ.', 'We drew the trees except for the palm.'],
      [0, 'وَصَلَتِ السِّلَالُ الثَّلَاثُ كُلُّهَا.', 'All three baskets arrived.'],
      [0, 'دَخَلَ الضُّيُوفُ جَمِيعًا بَعْدَ الظُّهْرِ.', 'All the guests came in after noon.'],
    ],
    ink: [
      [
        'The five children reached the garden except for Said.',
        'وَصَلَ الْأَطْفَالُ الْخَمْسَةُ إِلَى الْحَدِيقَةِ إِلَّا سَعِيدًا.',
        'سَعِيدٌ',
      ],
      [
        'We put all the tools in the chest before sunset.',
        'وَضَعْنَا الْأَدَوَاتِ كُلَّهَا فِي الصُّنْدُوقِ قَبْلَ الْغُرُوبِ.',
        'كُلُّهَا',
      ],
      [
        'I watered the trees in the orchard except for one small tree.',
        'سَقَيْتُ أَشْجَارَ الْبُسْتَانِ إِلَّا شَجَرَةً صَغِيرَةً وَاحِدَةً.',
        'شَجَرَةٌ',
      ],
      [
        'All three baskets arrived at the village gate early.',
        'وَصَلَتِ السِّلَالُ الثَّلَاثُ كُلُّهَا إِلَى بَابِ الْقَرْيَةِ مُبَكِّرَةً.',
        'كُلَّهَا',
      ],
      [
        'The pupils drew all the flowers except the red flower.',
        'رَسَمَ التَّلَامِيذُ الْأَزْهَارَ كُلَّهَا إِلَّا الزَّهْرَةَ الْحَمْرَاءَ.',
        'الزَّهْرَةُ',
      ],
      [
        'All the neighbours stood in the garden beside the old well.',
        'وَقَفَ الْجِيرَانُ جَمِيعًا فِي الْحَدِيقَةِ بِجَانِبِ الْبِئْرِ الْقَدِيمَةِ.',
        'إِلَّا',
      ],
    ],
    note: [
      'عَمِلَ سِتَّةُ جِيرَانٍ فِي الْحَدِيقَةِ. وَضَعَ كُلُّ وَاحِدٍ مِنْهُمْ أَدَاتَهُ أَمَامَ شَجَرَةِ الرُّمَّانِ لِيَلْتَقِطُوا صُورَةً لِلْأَدَوَاتِ. عِنْدَمَا نَظَرَتْ سَلْمَى إِلَى الصُّورَةِ عَدَّتْ خَمْسَ أَدَوَاتٍ فَقَطْ. قَالَتْ لَهَا أُمُّهَا «ظَهَرَتْ أَدَوَاتُ الْجِيرَانِ كُلُّهَا إِلَّا مِرَشَّةَ هُدَى. أَخَذَتْهَا إِلَى الْبِئْرِ لِتَمْلَأَهَا». جَاءَتْ هُدَى تَحْمِلُ الْمِرَشَّةَ بِكِلْتَا يَدَيْهَا.',
      'Six neighbours worked in the garden. Each put a tool in front of the pomegranate tree so they could take a picture of the tools. When Salma looked at the picture she counted only five. Her mother said, “All the neighbours’ tools appear except Huda’s watering can. She took it to the well to fill it.” Huda returned carrying the can in both hands.',
      'How many tools will be in the next picture if all the others stay?',
      'Six',
      'Five',
      'Seven',
      'Add the one Huda has just brought back to what Salma saw.',
    ],
  },
  {
    id: 'PAT-104',
    title: 'Only',
    brief:
      'Someone has written “only” on the margin of a food order. Did only the baker carry it, did she carry only bread, or was it for one family alone?',
    ask: 'Where should the reader look for the limit?',
    options: ['At the words beside faqaṭ', 'Always at the start', 'Always at the largest number'],
    why: 'Faqaṭ means only. Placing it close after different parts of a sentence can focus attention on the person, the thing or the recipient. In a real conversation stress and context can matter too. Here the seller has left a confirming clue.',
    tip: 'Read back from faqaṭ to the nearest group of words. Compare it with the same food order in the examples.',
    question: 'What is limited?',
    bins: ['Who did it', 'What was carried', 'Who received it'],
    finish:
      'The baker draws three boxes on the next order. The runner now has somewhere to put each restriction. One box is for the person taking the order out of the shop.',
    example: [
      [
        0,
        'حَمَلَتِ الْخَبَّازَةُ فَقَطْ خُبْزًا لِلْجِيرَانِ دُونَ مُسَاعَدَةِ أَحَدٍ.',
        'Only the baker carried bread for the neighbours, with no one helping.',
      ],
      [
        1,
        'حَمَلَتِ الْخَبَّازَةُ خُبْزًا فَقَطْ لِلْجِيرَانِ وَتَرَكَتِ الْحَلِيبَ.',
        'The baker carried only bread for the neighbours and left the milk.',
      ],
      [
        2,
        'حَمَلَتِ الْخَبَّازَةُ خُبْزًا لِلْجِيرَانِ فَقَطْ وَأَجَّلَتْ طَلَبَ الْمَدْرَسَةِ.',
        'The baker took bread only to the neighbours and left the school order for later.',
      ],
      [
        2,
        'أَرْسَلَ أَبِي تَمْرًا لِعَمِّي فَقَطْ وَسَيُرْسِلُ لِخَالِي غَدًا.',
        'Father sent dates only to my paternal uncle. Tomorrow he’ll send some to my maternal uncle.',
      ],
      [
        0,
        'أَرْسَلَ أَبِي فَقَطْ تَمْرًا لِعَمِّي أَمَّا أَخِي فَلَمْ يُرْسِلْ شَيْئًا.',
        'Only Father sent dates to my uncle. My brother sent nothing.',
      ],
      [
        1,
        'أَرْسَلَ أَبِي تَمْرًا فَقَطْ لِعَمِّي وَبَقِيَ التِّينُ هُنَا.',
        'Father sent only dates to my uncle and the figs stayed here.',
      ],
    ],
    sort: [
      [1, 'حَمَلَتْ هُدَى مَاءً فَقَطْ لِلْعُمَّالِ.', 'Huda carried only water to the workers.'],
      [2, 'وَزَّعْنَا التَّمْرَ عَلَى الْأَطْفَالِ فَقَطْ.', 'We gave dates only to the children.'],
      [0, 'خَرَجَ مَازِنٌ فَقَطْ مَعَ الْعَرَبَةِ.', 'Only Mazin went out with the cart.'],
      [1, 'أَحْضَرَ سَعِيدٌ خُبْزًا فَقَطْ لِأُمِّهِ.', 'Said brought only bread for Mother.'],
      [0, 'سَاعَدَنِي أَخِي فَقَطْ فِي الْحَمْلِ.', 'Only my brother helped me carry things.'],
      [2, 'أَرْسَلْتُ الْحَلِيبَ لِجَارَتِي فَقَطْ.', 'I sent the milk only to my neighbour.'],
      [
        1,
        'نَقَلْنَا الْأَكْيَاسَ فَقَطْ إِلَى الْحَمَّالِ.',
        'We took only the bags to the porter.',
      ],
      [0, 'جَاءَتْ سَلْمَى فَقَطْ لِتُسَاعِدَنِي.', 'Only Salma came to help me.'],
    ],
    ink: [
      [
        'Only the baker carried bread to the neighbours this morning.',
        'حَمَلَتِ الْخَبَّازَةُ فَقَطْ خُبْزًا لِلْجِيرَانِ هٰذَا الصَّبَاحَ.',
        'أَيْضًا',
      ],
      [
        'The baker carried only bread to the neighbours this morning.',
        'حَمَلَتِ الْخَبَّازَةُ خُبْزًا فَقَطْ لِلْجِيرَانِ هٰذَا الصَّبَاحَ.',
        'أَيْضًا',
      ],
      [
        'The baker carried bread only to the neighbours this morning.',
        'حَمَلَتِ الْخَبَّازَةُ خُبْزًا لِلْجِيرَانِ فَقَطْ هٰذَا الصَّبَاحَ.',
        'أَيْضًا',
      ],
      [
        'Only my brother brought water to the workers before noon.',
        'أَحْضَرَ أَخِي فَقَطْ مَاءً لِلْعُمَّالِ قَبْلَ الظُّهْرِ.',
        'جَمِيعًا',
      ],
      [
        'My brother brought only water to the workers before noon.',
        'أَحْضَرَ أَخِي مَاءً فَقَطْ لِلْعُمَّالِ قَبْلَ الظُّهْرِ.',
        'جَمِيعًا',
      ],
      [
        'My brother brought water only to the workers before noon.',
        'أَحْضَرَ أَخِي مَاءً لِلْعُمَّالِ فَقَطْ قَبْلَ الظُّهْرِ.',
        'جَمِيعًا',
      ],
    ],
    note: [
      'قَرَأَ الْفَتَى عَلَى الْوَرَقَةِ «خُذْ خُبْزًا فَقَطْ لِلْمَدْرَسَةِ». وَضَعَ الْخُبْزَ فِي سَلَّةٍ وَالْحَلِيبَ فِي سَلَّةٍ أُخْرَى وَحَمَلَهُمَا مَعًا. قَالَتْ لَهُ الْخَبَّازَةُ «لِمَنْ هٰذَا الْحَلِيبُ؟» قَالَ «لِلْمَدْرَسَةِ. ظَنَنْتُ أَنَّنِي لَنْ أَذْهَبَ إِلَّا إِلَى الْمَدْرَسَةِ». أَشَارَتْ إِلَى الْكَلِمَةِ الَّتِي تَسْبِقُ «فَقَطْ». وَضَعَ الْفَتَى إِحْدَى السَّلَّتَيْنِ عَلَى الطَّاوِلَةِ وَخَرَجَ.',
      'The boy read, “Take only bread to the school.” He put bread in one basket and milk in another and carried both. The baker asked who the milk was for. “The school. I thought I was only going to the school,” he said. She pointed at the word before “only”. He left one basket on the table and went out.',
      'Which basket did he leave behind?',
      'The milk',
      'The bread',
      'Both baskets',
      'Does the restriction come beside the food or beside the destination?',
    ],
  },
];
