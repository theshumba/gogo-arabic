// Draft teaching copy. Only an exact registered recording can play.
export default [
  {
    id: 'PAT-033',
    title: 'People named for their work',
    brief:
      'Three aprons have been left on a peg at the public baths. A little flour, a piece of cloth and a torn strap tell you who was here. The labels on the pegs tell you how to name their jobs.',
    ask: 'What happens to the middle consonant in each job name?',
    options: ['It is doubled before a long ā', 'It falls out', 'It becomes the first consonant'],
    why: 'Many trade names double the middle consonant of a three-letter root, then add a long ā before its last letter. A baker bakes. A weaver weaves. A porter carries. Other ways of naming a worker also exist.',
    tip: 'Compare the word that names the work with the one that names the person who does it. Look for the small doubling mark.',
    question: 'Does the first word name the worker or tell you what somebody did?',
    bins: ['The worker', 'The action'],
    finish:
      'The porter returns wearing a fourth apron. The tear in the strap belongs to the person who mends straps. Nobody had thought to ask him.',
    example: [
      [
        1,
        'خَبَزَ سَالِمٌ الْعَجِينَ فِي فُرْنِ الْقَرْيَةِ عِنْدَ الْفَجْرِ.',
        'Salim baked the dough in the village oven at dawn.',
      ],
      [
        0,
        'خَبَّازُ الْقَرْيَةِ يَعْرِفُ مَتَى يَسْخُنُ الْفُرْنُ بِمَا يَكْفِي.',
        'The village baker knows when the oven is hot enough.',
      ],
      [
        1,
        'نَسَجَ حَسَنٌ قِطْعَةً مِنَ الصُّوفِ لِبَابِ الْخَيْمَةِ الْكَبِيرَةِ.',
        'Hasan wove a piece of woollen cloth for the large tent door.',
      ],
      [
        0,
        'نَسَّاجُ الْحَيِّ يَخْتَارُ خُيُوطَهُ بِنَفْسِهِ مِنْ سُوقِ الصُّوفِ.',
        'The local weaver chooses his own threads at the wool market.',
      ],
      [
        1,
        'حَمَلَ عَادِلٌ كِيسَ الدَّقِيقِ مِنَ السُّوقِ إِلَى الْمَخْبَزِ.',
        'Adil carried the sack of flour from the market to the bakery.',
      ],
      [
        0,
        'حَمَّالُ السُّوقِ يَحْمِلُ كِيسًا وَاحِدًا فِي كُلِّ رِحْلَةٍ.',
        'The market porter carries one sack on each trip.',
      ],
    ],
    sort: [
      [0, 'خَبَّازٌ يَبِيعُ خُبْزًا سَاخِنًا.', 'A baker sells hot bread.'],
      [1, 'نَسَجَ أَبِي بِسَاطًا جَدِيدًا.', 'My father wove a new rug.'],
      [1, 'طَبَخَ خَالِي حَسَاءَ الْعَدَسِ.', 'My uncle cooked lentil soup.'],
      [0, 'طَبَّاخُ الْمَدْرَسَةِ يَعُدُّ الْأَطْبَاقَ.', 'The school cook counts the plates.'],
      [0, 'نَسَّاجٌ يَفْتَحُ بَابَ دُكَّانِهِ.', 'A weaver opens his shop door.'],
      [1, 'حَمَلَ عَمِّي سَلَّةَ الْخُبْزِ.', 'My uncle carried the bread basket.'],
      [0, 'رَسَّامٌ يَرْسُمُ خَرِيطَةَ الْحَيِّ.', 'An artist draws a neighbourhood map.'],
      [1, 'رَسَمَ أَخِي مَدْخَلَ الْحَمَّامِ.', 'My brother drew the entrance to the baths.'],
    ],
    ink: [
      [
        'The village baker made a small loaf for each child.',
        'خَبَزَ خَبَّازُ الْقَرْيَةِ رَغِيفًا صَغِيرًا لِكُلِّ طِفْلٍ.',
        'خُبْزُ',
      ],
      [
        'The market porter carried the sack to the door of the bakery.',
        'حَمَلَ حَمَّالُ السُّوقِ الْكِيسَ إِلَى بَابِ الْمَخْبَزِ.',
        'حِمْلُ',
      ],
      [
        'I saw the weaver choosing the red threads in the market.',
        'رَأَيْتُ النَّسَّاجَ يَخْتَارُ الْخُيُوطَ الْحَمْرَاءَ فِي السُّوقِ.',
        'النَّسِيجَ',
      ],
      [
        'The school cook put the soup on the long table.',
        'وَضَعَ طَبَّاخُ الْمَدْرَسَةِ الْحَسَاءَ عَلَى الطَّاوِلَةِ الطَّوِيلَةِ.',
        'طَبَخَ',
      ],
      [
        'My brother drew a lovely picture of the port at sunset.',
        'رَسَمَ أَخِي صُورَةً جَمِيلَةً لِلْمِينَاءِ عِنْدَ الْغُرُوبِ.',
        'رَسَّامٌ',
      ],
      [
        'We asked the artist for a new map of our village this morning.',
        'طَلَبْنَا مِنَ الرَّسَّامِ خَرِيطَةً جَدِيدَةً لِقَرْيَتِنَا هٰذَا الصَّبَاحَ.',
        'الرَّسْمِ',
      ],
    ],
    note: [
      'حَمَلَ الْخَبَّازُ كِيسَ الدَّقِيقِ إِلَى بَابِ الْحَمَّامِ وَتَرَكَهُ مَعَ الْحَمَّالِ. سَأَلَ صَبِيٌّ أَبَاهُ لِمَاذَا لَا يُسَمُّونَ الْخَبَّازَ حَمَّالًا وَقَدْ حَمَلَ الْكِيسَ وَحْدَهُ. سَأَلَهُ أَبُوهُ عَمَّا يَفْعَلُهُ الْخَبَّازُ كُلَّ صَبَاحٍ مِنْ قَبْلِ أَنْ يَسْتَيْقِظَ أَهْلُ الْحَيِّ. شَمَّ الصَّبِيُّ رَائِحَةَ الْخُبْزِ وَضَحِكَ. فِي ذٰلِكَ الْيَوْمِ حَمَلَ هُوَ أَيْضًا كِيسًا صَغِيرًا إِلَى الْبَيْتِ.',
      'The baker carried a flour sack to the baths and left it with the porter. A boy asked his father why they did not call the baker a porter when he had carried the sack himself. His father asked what the baker did every morning before the neighbourhood woke up. The boy smelled the bread and laughed. That day he too carried a small sack home.',
      'What was the father asking him to notice?',
      'A person’s regular trade',
      'The size of the sack',
      'Who arrived at the baths first',
      'The father asks about every morning.',
    ],
  },
];
