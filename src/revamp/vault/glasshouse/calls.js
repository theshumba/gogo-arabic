// Each call gives an order, not the left-to-right positions of the signs.
// The hand bell is for the keeper. The call never asks for a human or an
// animal to be targeted. Arabic is draft text awaiting language review.
const calls = [
  [
    'Oasis',
    'The spring behind the glass',
    'maa jarra salla',
    [
      '01',
      'نَحْتَاجُ إِلَى الْمَاءِ أَوَّلًا، ثُمَّ إِلَى الْجَرَّةِ.',
      'We need the water first, then the jar.',
    ],
    [
      '21',
      'ضَعِ السَّلَّةَ عَلَى الْأَرْضِ قَبْلَ أَنْ تَأْخُذَ الْجَرَّةَ.',
      'Put the basket down before you take the jar.',
    ],
    [
      '10',
      'لَا تَطْلُبِ الْمَاءَ حَتَّى تَجِدَ الْجَرَّةَ.',
      'Do not ask for water until you find the jar.',
    ],
    'Water goes through a line of clay pipes into the bakery garden.',
  ],
  [
    'Library',
    'Ink in the channels',
    'kitab qalam risala',
    [
      '20',
      'سَلِّمِ الرِّسَالَةَ، ثُمَّ رُدَّ الْكِتَابَ إِلَيَّ.',
      'Deliver the letter, then return the book to me.',
    ],
    [
      '02',
      'اِفْتَحِ الْكِتَابَ وَأَخْرِجْ مِنْهُ الرِّسَالَةَ.',
      'Open the book and take the letter out of it.',
    ],
    [
      '12',
      'أَعْطِنِي الْقَلَمَ قَبْلَ أَنْ تَقْرَأَ الرِّسَالَةَ.',
      'Give me the pen before you read the letter.',
    ],
    'A drop of green ink finds its way from the pen tray to the blotter.',
  ],
  [
    'Marketplace',
    'The striped awning',
    'suq mizan tamr',
    ['12', 'هَاتِ الْمِيزَانَ ثُمَّ زِنِ التَّمْرَ.', 'Bring the scales, then weigh the dates.'],
    ['02', 'اِذْهَبْ إِلَى السُّوقِ وَاشْتَرِ التَّمْرَ.', 'Go to the market and buy dates.'],
    [
      '20',
      'اِجْمَعِ التَّمْرَ قَبْلَ الذَّهَابِ إِلَى السُّوقِ.',
      'Gather the dates before going to the market.',
    ],
    'The red stripes run the full length of the market without a gap.',
  ],
  [
    'Farmland',
    'The flour lift',
    'qamh daqiq furn',
    ['01', 'يَدْخُلُ الْقَمْحُ وَيَخْرُجُ الدَّقِيقُ.', 'Wheat goes in and flour comes out.'],
    [
      '21',
      'أَوْقِدِ الْفُرْنَ قَبْلَ أَنْ تَأْتِيَ بِالدَّقِيقِ.',
      'Light the oven before you fetch flour.',
    ],
    [
      '12',
      'ذَهَبْتُ بِالدَّقِيقِ إِلَى صَاحِبِ الْفُرْنِ.',
      'I took the flour to the owner of the oven.',
    ],
    'A wooden scoop slides out of the wall with exactly enough flour for the morning shift.',
  ],
  [
    'Camp',
    'An hour before sunset',
    'fanus zayt ghurub',
    [
      '10',
      'أَحْضِرِ الزَّيْتَ لِنَمْلَأَ الْفَانُوسَ.',
      'Bring oil so that we can fill the lantern.',
    ],
    ['02', 'عَلِّقِ الْفَانُوسَ قَبْلَ الْغُرُوبِ.', 'Hang the lantern before sunset.'],
    [
      '20',
      'بَعْدَ الْغُرُوبِ تَرَى الْفَانُوسَ مِنْ بَعِيدٍ.',
      'After sunset you can see the lantern from far away.',
    ],
    'Far down the hill a lantern swings twice in answer.',
  ],
  [
    'Mountain',
    'The high orchard',
    'thalj zahra shams',
    [
      '02',
      'سَقَطَ الثَّلْجُ لَيْلًا وَطَلَعَتِ الشَّمْسُ صَبَاحًا.',
      'Snow fell at night and the sun rose in the morning.',
    ],
    [
      '10',
      'تَفَتَّحَتِ الزَّهْرَةُ قَبْلَ أَنْ يَنْزِلَ الثَّلْجُ.',
      'The flower opened before the snow fell.',
    ],
    [
      '21',
      'مَا إِنْ طَلَعَتِ الشَّمْسُ حَتَّى تَفَتَّحَتِ الزَّهْرَةُ.',
      'As soon as the sun rose, the flower opened.',
    ],
    'A line of clear water threads its way under the roots of the oldest pear tree.',
  ],
  [
    'Coast',
    'The sound of the lock',
    'qanaa maabar rih',
    [
      '01',
      'نَسِيرُ عَلَى طُولِ الْقَنَاةِ حَتَّى نَبْلُغَ الْمَعْبَرَ.',
      'We follow the canal until we reach the crossing.',
    ],
    [
      '20',
      'هَدَأَتِ الرِّيحُ فَدَخَلْنَا الْقَنَاةَ.',
      'The wind died down, so we entered the canal.',
    ],
    [
      '12',
      'مَرَرْنَا بِالْمَعْبَرِ قَبْلَ أَنْ تَشْتَدَّ الرِّيحُ.',
      'We passed the crossing before the wind picked up.',
    ],
    'The lock opens quietly and a boat brings the morning letters into town.',
  ],
  [
    'Palace',
    'The folding screens',
    'sitar bab tawila',
    [
      '102',
      'اِفْتَحِ الْبَابَ وَارْفَعِ السِّتَارَ ثُمَّ قَرِّبِ الطَّاوِلَةَ.',
      'Open the door and raise the curtain, then move the table closer.',
    ],
    [
      '201',
      'أَبْعِدِ الطَّاوِلَةَ وَأَسْدِلِ السِّتَارَ قَبْلَ إِغْلَاقِ الْبَابِ.',
      'Move the table away and lower the curtain before closing the door.',
    ],
    [
      '012',
      'مِنْ وَرَاءِ السِّتَارِ رَأَيْتُ الْبَابَ ثُمَّ لَاحَتْ لِيَ الطَّاوِلَةُ.',
      'From behind the curtain I saw the door, then the table came into view.',
    ],
    'The folds fall straight. There is enough room for the whole school to sit on the gallery floor.',
  ],
  [
    'Oasis',
    'The dry garden',
    'bir bayt nakhla',
    [
      '021',
      'اِبْدَأْ عِنْدَ الْبِئْرِ وَمُرَّ بِالنَّخْلَةِ فِي طَرِيقِكَ إِلَى الْبَيْتِ.',
      'Start at the well and pass the palm tree on your way home.',
    ],
    [
      '102',
      'خَرَجْتُ مِنَ الْبَيْتِ وَمَلَأْتُ دَلْوِي مِنَ الْبِئْرِ لِأَسْقِيَ النَّخْلَةَ.',
      'I left home and filled my bucket at the well to water the palm tree.',
    ],
    [
      '210',
      'سِرْ مِنَ النَّخْلَةِ إِلَى الْبَيْتِ ثُمَّ تَابِعْ حَتَّى تَصِلَ إِلَى الْبِئْرِ.',
      'Walk from the palm tree to the house, then on to the well.',
    ],
    'The baker has left an empty jar under the spout. By the time you reach the gate it is full.',
  ],
  [
    'Library',
    'The bindery',
    'qutn khayt kitab',
    [
      '012',
      'يُغْزَلُ الْقُطْنُ فَيَصِيرُ خَيْطًا نَخِيطُ بِهِ الْكِتَابَ.',
      'Cotton is spun into thread which we use to stitch the book.',
    ],
    [
      '201',
      'ضَعِ الْكِتَابَ جَانِبًا وَأَحْضِرِ الْقُطْنَ ثُمَّ الْخَيْطَ.',
      'Put the book aside and fetch the cotton, then the thread.',
    ],
    [
      '120',
      'قَطَعْتُ الْخَيْطَ عَنِ الْكِتَابِ وَوَضَعْتُهُ فَوْقَ الْقُطْنِ.',
      'I cut the thread off the book and laid it on the cotton.',
    ],
    'The first volume opens on a line that had slipped into the seam.',
  ],
  [
    'Marketplace',
    'Cloth on the roof',
    'sibgh qutn nawl',
    [
      '210',
      'نَظِّفِ النَّوْلَ وَهَاتِ الْقُطْنَ قَبْلَ أَنْ تَفْتَحَ وِعَاءَ الصِّبْغِ.',
      'Clean the loom and fetch the cotton before opening the dye pot.',
    ],
    [
      '012',
      'جَفَّ الصِّبْغُ عَلَى الْقُطْنِ فَحَمَلْنَاهُ إِلَى النَّوْلِ.',
      'The dye dried on the cotton so we carried it to the loom.',
    ],
    [
      '102',
      'زِنِ الْقُطْنَ وَاخْتَرِ الصِّبْغَ ثُمَّ عُدْ إِلَى النَّوْلِ.',
      'Weigh the cotton and choose the dye, then return to the loom.',
    ],
    'Two dyed lengths of cloth drift apart and frame a view down to the street.',
  ],
  [
    'Farmland',
    'The first rain',
    'matar turab shajara',
    [
      '012',
      'يَهْطِلُ الْمَطَرُ عَلَى التُّرَابِ فَتَرْتَوِي الشَّجَرَةُ.',
      'Rain falls on the soil and the tree gets its drink.',
    ],
    [
      '210',
      'تَحْتَ الشَّجَرَةِ حَفَرْتُ فِي التُّرَابِ قَبْلَ نُزُولِ الْمَطَرِ.',
      'Under the tree I dug in the soil before the rain came.',
    ],
    [
      '120',
      'قَلَبْنَا التُّرَابَ وَغَرَسْنَا الشَّجَرَةَ ثُمَّ انْتَظَرْنَا الْمَطَرَ.',
      'We turned the soil and planted the tree, then waited for rain.',
    ],
    'One branch dips under the weight of the water and springs up again.',
  ],
  [
    'Coast',
    'Three lights on the pier',
    'qamar fanus shams',
    [
      '201',
      'غَابَتِ الشَّمْسُ وَطَلَعَ الْقَمَرُ ثُمَّ أَضَأْنَا الْفَانُوسَ.',
      'The sun set and the moon rose, then we lit the lantern.',
    ],
    [
      '102',
      'أَطْفَأْتُ الْفَانُوسَ قَبْلَ أَنْ يَغِيبَ الْقَمَرُ وَتَطْلُعَ الشَّمْسُ.',
      'I put out the lantern before the moon set and the sun rose.',
    ],
    [
      '021',
      'اِخْتَفَى الْقَمَرُ وَطَلَعَتِ الشَّمْسُ فَأَعَدْتُ الْفَانُوسَ إِلَى مَكَانِهِ.',
      'The moon vanished and the sun rose, so I put the lantern back.',
    ],
    'At the end of the pier the relief keeper can finally see the path.',
  ],
  [
    'Palace',
    'A place at the long table',
    'khubz maa tamr',
    [
      '120',
      'صُبَّ الْمَاءَ وَوَزِّعِ التَّمْرَ وَدَعِ الْخُبْزَ إِلَى النِّهَايَةِ.',
      'Pour the water and share out the dates. Leave the bread until last.',
    ],
    [
      '021',
      'قَطَعْنَا الْخُبْزَ وَأَكَلْنَا التَّمْرَ ثُمَّ شَرِبْنَا الْمَاءَ.',
      'We cut the bread and ate the dates, then drank the water.',
    ],
    [
      '210',
      'هٰذِهِ سَلَّةُ التَّمْرِ، وَبَعْدَهَا جَرَّةُ الْمَاءِ، وَآخِرُ مَا نَحْمِلُهُ الْخُبْزُ.',
      'Here is the basket of dates, followed by the water jar. The last thing we carry is the bread.',
    ],
    'The table opens by one more place. The first glass is for the keeper who showed you in.',
  ],
];
export const gardens = calls.map(([district, name, keys, a, b, c, after], id) => ({
  id,
  district,
  name,
  words: keys.split(' '),
  after,
  notes: [a, b, c].map(([order, ar, en]) => ({ order, ar, en })),
}));
