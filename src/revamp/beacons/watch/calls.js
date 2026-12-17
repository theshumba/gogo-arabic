// Draft pilot calls for human review. Keep a shore request beside its two
// receipts. The person you meet depends on what the preceding crew sent on.
const call = (post, ar, en, word, hint) => ({ post, ar, en, word, hint });
const pair = (ar, en) => ({ ar, en });
export const kits = [
  null,
  {
    ...pair('حَبْلٌ مَتِينٌ', 'A strong rope'),
    water: 'The lock opens on three beats out of four.',
    land: 'Wind two turns of the winch at once.',
  },
  {
    ...pair('سِتَارٌ لِلرِّيحِ', 'A windscreen'),
    water: 'The arrows cannot carry the boat away.',
    land: 'The arrows cannot push the cart aside.',
  },
];
export const aids = [
  pair('فِي الشَّمَالِ عَلَامَةٌ وَاحِدَةٌ.', 'One mark in the north.'),
  pair('فِي الْوَسَطِ عَلَامَتَانِ.', 'Two marks in the middle.'),
  pair('فِي الْجَنُوبِ ثَلَاثُ عَلَامَاتٍ.', 'Three marks in the south.'),
];
export const wrong = [
  pair(
    'لَا أَحَدَ مِنَّا طَلَبَ النَّجْدَةَ. سَلْ أَهْلَ الْوَسَطِ أَوِ الْجَنُوبِ.',
    'None of us called for help. Ask the people in the middle or in the south.'
  ),
  pair(
    'لَقَدْ عَبَرْنَا جَمِيعًا. بَقِيَ فَرِيقٌ فِي أَحَدِ الطَّرَفَيْنِ.',
    'We have all crossed. A crew is still waiting at one end.'
  ),
  pair(
    'وَصَلَتْ إِلَيْنَا قَارُورَةُ الْمَاءِ. اِبْحَثْ عَنْ رِفَاقِكَ إِلَى الشَّمَالِ مِنْ هُنَا.',
    'Our water bottle arrived. Look for your companions north of here.'
  ),
];
export const logs = [
  {
    title: 'A light in the figs',
    detail: 'The last ferry has gone dark. The surveyor has a sketch of a safe landing.',
    steps: [
      [
        call(
          0,
          'اِنْقَطَعَ ضَوْءُ الْمَنَارَةِ. خُذْ رَسْمَ السَّاحِلِ مِنْ سَلْمَى عِنْدَ الْعَلَمِ الشَّمَالِيِّ.',
          'The lighthouse has gone dark. Pick up the drawing of the coast from Salma at the northern flag.',
          'الشَّمَالِيِّ',
          'northern'
        ),
      ],
      [
        call(
          2,
          'أَنْزِلِ الْحَبْلَ لِلْبَحَّارِ الَّذِي رَفَعَ ثَلَاثَ عَلَامَاتٍ. مَعَهُ زُجَاجُ الْمِصْبَاحِ.',
          'Lower the rope to the sailor who raised three marks. He has the lamp glass.',
          'ثَلَاثَ',
          'three'
        ),
        call(
          1,
          'خُذِ السِّتَارَ إِلَى مَرْيَمَ. مَرْكَبُهَا بَيْنَ الْمَرْكَبَيْنِ، وَفِيهِ مِصْبَاحٌ آخَرُ.',
          'Take the screen to Maryam. Her boat is between the two boats. It has a spare lamp.',
          'بَيْنَ',
          'between'
        ),
      ],
      [
        call(
          1,
          'يَرْفَعُ حَامِدٌ سَلَّةَ التِّينِ بِحَبْلٍ قَدِيمٍ. اِلْحَقْ بِهِ عِنْدَ الْعَلَمِ الْأَوْسَطِ.',
          'Hamid is lifting the fig basket with an old rope. Join him at the middle flag.',
          'الْأَوْسَطِ',
          'middle'
        ),
        call(
          0,
          'غَطِّ السِّلَالَ الَّتِي فِي أَقْصَى الشَّمَالِ. مِنْ هُنَاكَ نَرَى ضَوْءَ الْعَبَّارَةِ.',
          'Cover the baskets in the far north. From there we can see the ferry light.',
          'أَقْصَى',
          'farthest'
        ),
      ],
    ],
    thanks: [
      pair('هَذَا مَكَانُ الرَّصِيفِ عَلَى الرَّسْمِ.', 'Here is the pier on the drawing.'),
      pair('عَادَ الضَّوْءُ إِلَى الْمَنَارَةِ.', 'The light is back in the lighthouse.'),
      pair(
        'تَحْتَ آخِرِ سَلَّةٍ مِصْبَاحٌ صَغِيرٌ.',
        'There is a little lamp under the last basket.'
      ),
    ],
    end: pair(
      'رَأَى رَبَّانُ السَّفِينَةِ مِصْبَاحَيْنِ، أَحَدُهُمَا عَلَى السَّاحِلِ وَالْآخَرُ بَيْنَ أَشْجَارِ التِّينِ.',
      'The captain saw two lamps, one on the coast and one among the fig trees.'
    ),
  },
  {
    title: 'The copper mirror',
    detail:
      'A boatwright is stranded below the glassworks. A scrap of copper could tell the shore where to look.',
    steps: [
      [
        call(
          2,
          'اِنْكَسَرَتِ الْعَدَسَةُ. اِنْزِلْ عِنْدَ آخِرِ عَلَمٍ إِذَا سِرْتَ مِنَ الشَّمَالِ إِلَى الْجَنُوبِ.',
          'The lens has broken. Land at the last flag as you go from north to south.',
          'آخِرِ',
          'last'
        ),
      ],
      [
        call(
          0,
          'يَنْتَظِرُ النَّجَّارُ حَبْلًا فِي الطَّرَفِ الشَّمَالِيِّ. يَحْمِلُ لَوْحًا يَعْكِسُ الضَّوْءَ.',
          'The carpenter is waiting for a rope at the north end. He carries a sheet that reflects light.',
          'الطَّرَفِ',
          'end'
        ),
        call(
          2,
          'أَبْعَدَتِ الرِّيحُ الْقَارِبَ عَنِ الْوَسَطِ. اِنْشُرِ السِّتَارَ عِنْدَ الْعَلَمِ الَّذِي فِي الْجَنُوبِ.',
          'The wind carried the boat away from the middle. Spread the screen at the flag in the south.',
          'الْجَنُوبِ',
          'south'
        ),
      ],
      [
        call(
          2,
          'نُرِيدُ أَنْ نُعَلِّقَ الْمِرْآةَ. مَنْ يَرْبِطُهَا بِالْحَبْلِ؟ تَجِدُهُ تَحْتَ الْعَلَامَاتِ الثَّلَاثِ.',
          'We want to hang the mirror. Who will tie it with the rope? You will find him under the three marks.',
          'الثَّلَاثِ',
          'the three'
        ),
        call(
          1,
          'تَقِفُ صَانِعَةُ النُّحَاسِ فِي الْوَسَطِ. اُحْجُبْ عَنْهَا الرِّيحَ حَتَّى تَفْرُغَ مِنَ الْعَمَلِ.',
          'The coppersmith is in the middle. Shield her from the wind until she finishes work.',
          'الْوَسَطِ',
          'the middle'
        ),
      ],
    ],
    thanks: [
      pair('لَا نَحْتَاجُ إِلَى عَدَسَةٍ جَدِيدَةٍ الْيَوْمَ.', 'We do not need a new lens today.'),
      pair('هَلْ رَأَيْتَ لَمْعَةَ النُّحَاسِ؟', 'Did you see the flash of copper?'),
      pair('أَدِرِ الْمِرْآةَ نَحْوَ الْقِمَّةِ.', 'Turn the mirror towards the summit.'),
    ],
    end: pair(
      'جَاءَ الْجَوَابُ مِنْ أَعْلَى الْجَبَلِ. لَمْعَتَانِ قَصِيرَتَانِ، ثُمَّ لَمْعَةٌ طَوِيلَةٌ.',
      'The answer came from the mountaintop. Two short flashes, then one long one.'
    ),
  },
  {
    title: 'The tide on a slate',
    detail:
      'Salt workers are cut off. A class at Reed School has been measuring the water for a month.',
    steps: [
      [
        call(
          1,
          'لَمْ يَصِلْ إِلَيْنَا خَبَرُ الْمَدِّ. اِسْأَلْ رَاشِدًا عِنْدَ الْعَلَمِ الَّذِي لَهُ عَلَامَتَانِ.',
          'News of the tide has not reached us. Ask Rashid at the flag with two marks.',
          'عَلَامَتَانِ',
          'two marks'
        ),
      ],
      [
        call(
          1,
          'مَعَ عُمَّالِ الْمِلْحِ مَاءٌ قَلِيلٌ. مُدَّ إِلَيْهِمُ الْحَبْلَ عِنْدَ الرَّصِيفِ الْأَوْسَطِ.',
          'The salt workers have little water. Stretch the rope out to them at the middle pier.',
          'الْأَوْسَطِ',
          'middle'
        ),
        call(
          0,
          'بَقِيَ قَارِبٌ وَاحِدٌ فِي الشَّمَالِ. شُدَّ السِّتَارَ قَبْلَ أَنْ تَصِلَ إِلَيْهِ.',
          'One boat remains in the north. Fasten the screen before you reach it.',
          'الشَّمَالِ',
          'north'
        ),
      ],
      [
        call(
          0,
          'اِرْبِطِ الْأَلْوَاحَ بِالْحَبْلِ. تَنْتَظِرُكَ الْمُعَلِّمَةُ عِنْدَ أَوَّلِ عَلَمٍ مِنْ جِهَةِ الشَّمَالِ.',
          'Tie the slates with the rope. The teacher waits at the first flag from the north.',
          'أَوَّلِ',
          'first'
        ),
        call(
          2,
          'سَتَحْمِلُ الرِّيحُ أَوْرَاقَ التَّلَامِيذِ. ضَعِ السِّتَارَ خَلْفَ آخِرِ صَفٍّ فِي الْجَنُوبِ.',
          'The wind will carry away the pupils’ papers. Set the screen behind the last row in the south.',
          'خَلْفَ',
          'behind'
        ),
      ],
    ],
    thanks: [
      pair(
        'سَجَّلْنَا اِرْتِفَاعَ الْمَاءِ كُلَّ يَوْمٍ.',
        'We recorded the water level each day.'
      ),
      pair(
        'زَالَ الْمِلْحُ عَنِ اللَّوْحِ وَبَقِيَ الْخَطُّ.',
        'The salt came off the slate and the line remained.'
      ),
      pair('هَذَا خَطُّ زَمِيلَتِي.', 'This is my classmate’s line.'),
    ],
    end: pair(
      'نَقَلَ الْعُمَّالُ رَسْمَ التَّلَامِيذِ إِلَى جِدَارِ الْمِينَاءِ، وَتَرَكُوا مَكَانًا لِقِيَاسِ الْغَدِ.',
      'The workers copied the pupils’ diagram onto the harbour wall and left a space for tomorrow’s measurement.'
    ),
  },
  {
    title: 'The miller’s envelope',
    detail:
      'The dam is holding. The miller and the lock keeper are on opposite banks with half a letter each.',
    steps: [
      [
        call(
          1,
          'قَسَمَتِ الرِّيحُ الرِّسَالَةَ نِصْفَيْنِ. أَوَّلُهَا عِنْدَ الطَّحَّانِ بَيْنَ الْعَلَمَيْنِ الْأَحْمَرِ وَالْبَنَفْسَجِيِّ.',
          'The wind tore the letter in two. The first half is with the miller between the red and violet flags.',
          'بَيْنَ',
          'between'
        ),
      ],
      [
        call(
          2,
          'أَمْسِكْ بِطَرَفِ الْحَبْلِ. يَحْمِلُ الْحَارِسُ نِصْفَ الرِّسَالَةِ فِي أَقْصَى الْجَنُوبِ.',
          'Hold the end of the rope. The keeper has half the letter in the far south.',
          'أَقْصَى الْجَنُوبِ',
          'far south'
        ),
        call(
          0,
          'رَفَعَ الْحَارِسُ وَرَقَةً شَمَالَ الْبَوَّابَةِ الْوُسْطَى. خُذْ إِلَيْهِ السِّتَارَ.',
          'The keeper raised a sheet of paper north of the middle gate. Take him the screen.',
          'شَمَالَ',
          'north of'
        ),
      ],
      [
        call(
          0,
          'اِجْمَعِ الْكِيسَيْنِ بِحَبْلٍ وَاحِدٍ. هُمَا عِنْدَ الْعَلَمِ الَّذِي لَيْسَ شَمَالَهُ عَلَمٌ.',
          'Bind both sacks with one rope. They are at the flag with no flag north of it.',
          'لَيْسَ',
          'there is no'
        ),
        call(
          1,
          'هَبَّتِ الرِّيحُ عَلَى الْخَرُّوبِ. اِنْشُرِ السِّتَارَ حَيْثُ تَرَى عَلَامَتَيْنِ فَقَطْ.',
          'The wind blew over the carob pods. Spread the screen where you see just two marks.',
          'عَلَامَتَيْنِ',
          'two marks'
        ),
      ],
    ],
    thanks: [
      pair('يَقُولُ أَوَّلُ السَّطْرِ «اِفْتَحْ».', 'The line begins with “open”.'),
      pair(
        'وَيَقُولُ آخِرُهُ «بَعْدَ عُبُورِ الْقَارِبِ».',
        'It ends with “after the boat crosses”.'
      ),
      pair('عَبَرَ الْقَارِبُ الْآنَ.', 'The boat has crossed now.'),
    ],
    end: pair(
      'لَمَّا اِجْتَمَعَ النِّصْفَانِ عَرَفَ الطَّحَّانُ مَتَى يَفْتَحُ الْبَوَّابَةَ، فَدَارَتْ رَحَاهُ مِنْ جَدِيدٍ.',
      'With the halves together the miller knew when to open the gate, and his millstone turned again.'
    ),
  },
  {
    title: 'A meal in a red cloth',
    detail:
      'The mountain lift is stuck. The dyers are using their washing lines to get supper to the crew.',
    steps: [
      [
        call(
          0,
          'تَوَقَّفَ الْمِصْعَدُ قَبْلَ الْغُرُوبِ. تَنْتَظِرُ لَيْلَى مَعَ الطَّعَامِ شَمَالَ الْعَلَمِ ذِي الْعَلَامَتَيْنِ.',
          'The lift stopped before sunset. Layla is waiting with food north of the flag with two marks.',
          'شَمَالَ',
          'north of'
        ),
      ],
      [
        call(
          1,
          'أَنْزَلَتْ لَيْلَى الطَّعَامَ بِالْحَبْلِ. فِي أَيِّ قَارِبٍ وَقَعَ؟ فِي الْقَارِبِ الَّذِي فِي وَسَطِ الْمَرْسَى.',
          'Layla lowered the food on the rope. Which boat did it land in? The one in the middle of the harbour.',
          'وَسَطِ',
          'in the middle of'
        ),
        call(
          2,
          'ضَعِ السِّتَارَ إِلَى جَانِبِ الْقِدْرِ. أَبْعَدُ الْقَوَارِبِ عَنِ الشَّمَالِ يَحْمِلُهَا.',
          'Put the screen beside the pot. The boat farthest from the north carries it.',
          'أَبْعَدُ',
          'farthest'
        ),
      ],
      [
        call(
          2,
          'رَبَطَ الصَّبَّاغُ الْقُمَاشَ الْأَحْمَرَ بِالْحَبْلِ. خُذْهُ مِنْ آخِرِ عَلَمٍ فِي الْجَنُوبِ.',
          'The dyer tied the red cloth to the rope. Collect it from the last flag in the south.',
          'الْجَنُوبِ',
          'south'
        ),
        call(
          0,
          'أَبْعِدِ السِّتَارَ عَنِ الْقُمَاشِ الْمَبْلُولِ. تَجِدُ حَبْلَ الْغَسِيلِ تَحْتَ الْعَلَامَةِ الْوَحِيدَةِ.',
          'Move the screen away from the wet cloth. The washing line is under the single mark.',
          'الْوَحِيدَةِ',
          'only one'
        ),
      ],
    ],
    thanks: [
      pair('مَا زَالَ الْخُبْزُ سَاخِنًا.', 'The bread is still hot.'),
      pair(
        'وَجَدْنَا مِغْرَفَةً فِي قَاعِ الْقَارِبِ.',
        'We found a ladle in the bottom of the boat.'
      ),
      pair('لِلْعُمَّالِ سِتَّةُ أَرْغِفَةٍ.', 'There are six loaves for the workers.'),
    ],
    end: pair(
      'عَادَ الْقُمَاشُ الْأَحْمَرُ إِلَى السُّوقِ. فِي كُلِّ زَاوِيَةٍ مِنْهُ عُقْدَةٌ تَشْكُرُ الْخَبَّازَةَ.',
      'The red cloth came back to market. A knot in each corner thanked the baker.'
    ),
  },
  {
    title: 'The warm side of the well',
    detail:
      'Two walkers have lost the path in the fog. The citrus grower has a spare room if someone can find them.',
    steps: [
      [
        call(
          2,
          'غَطَّى الضَّبَابُ الطَّرِيقَ. مَرَّ الْمُسَافِرَانِ بِالْعَلَمِ الْأَوْسَطِ وَتَابَعَا السَّيْرَ جَنُوبًا.',
          'Fog covered the path. The two travellers passed the middle flag and continued south.',
          'جَنُوبًا',
          'southwards'
        ),
      ],
      [
        call(
          0,
          'اِسْحَبْ بِالْحَبْلِ قَارِبَ الْبَرِيدِ. فِيهِ بَطَّانِيَّتَانِ وَهُوَ شَمَالَ الْقَارِبَيْنِ الْآخَرَيْنِ.',
          'Tow the mail boat with the rope. It has two blankets and lies north of both other boats.',
          'شَمَالَ',
          'north of'
        ),
        call(
          1,
          'أَقِمِ السِّتَارَ حَوْلَ الْبَطَّانِيَّتَيْنِ. نَقَلْنَاهُمَا مِنَ الْجَنُوبِ إِلَى الْوَسَطِ.',
          'Put up the screen around the two blankets. We moved them from the south to the middle.',
          'إِلَى الْوَسَطِ',
          'to the middle'
        ),
      ],
      [
        call(
          1,
          'تَحْتَ الْعَلَمِ الْأَوْسَطِ بِئْرٌ. سَاعِدْ صَاحِبَ الْبُسْتَانِ عَلَى رَفْعِ الدَّلْوِ بِالْحَبْلِ.',
          'There is a well under the middle flag. Help the grower raise the bucket with the rope.',
          'تَحْتَ',
          'under'
        ),
        call(
          2,
          'لَيْسَ عَلَى بَابِ الْغُرْفَةِ سِتَارٌ. خُذْ سِتَارَكَ إِلَى الْعَلَمِ الَّذِي عَلَيْهِ ثَلَاثُ عَلَامَاتٍ.',
          'There is no screen at the door. Take yours to the flag with three marks on it.',
          'ثَلَاثُ',
          'three'
        ),
      ],
    ],
    thanks: [
      pair('نَرَى دُخَانًا وَرَاءَ الْبُسْتَانِ.', 'We see smoke behind the orchard.'),
      pair('لِكُلِّ مُسَافِرٍ بَطَّانِيَّةٌ.', 'A blanket for each traveller.'),
      pair('الْمَاءُ دَافِئٌ وَالْغُرْفَةُ جَاهِزَةٌ.', 'The water is warm and the room is ready.'),
    ],
    end: pair(
      'عَلَّقَ الْمُسَافِرَانِ عِنْدَ الْبَابِ رَسْمًا لِلطَّرِيقِ مِنَ الْبِئْرِ إِلَى أَوَّلِ دَرَجَةٍ فَوْقَ الضَّبَابِ.',
      'The travellers hung a drawing at the door showing the way from the well to the first step above the fog.'
    ),
  },
];
export function message(col, stage, kit) {
  return logs[col].steps[stage][stage ? kit - 1 : 0];
}
