// Original draft requests. One distinct riddle for each of the three
// specialities. A number identifies a market ware. Named items belong
// to the kitchen or the workbench. The employer can always supply the lot.
export const notices = {
  Baker: [
    [
      'Flour',
      'daqiq',
      'مَا الَّذِي نَخَلْنَاهُ قَبْلَ أَنْ نَعْجِنَ؟',
      'What did we sift before kneading?',
    ],
    [
      'Raisins',
      'zabib',
      'جَفَّ الْعِنَبُ فِي الشَّمْسِ. مَاذَا صَارَ؟',
      'We dried the grapes in the sun. What did they become?',
    ],
    [1, 'furn', 'أَيْنَ نَضَعُ الْأَرْغِفَةَ لِتَنْضَجَ؟', 'Where do we put the loaves to bake?'],
  ],
  Miller: [
    [
      'Wheat',
      'qamh',
      'أَيُّ حَبٍّ نَطْحَنُهُ فَيَصِيرُ دَقِيقًا؟',
      'Which grain are we grinding into flour?',
    ],
    [
      'Stone',
      'mathana',
      'أَيْنَ يَعْمَلُ مَنْ يُدِيرُ الرَّحَى؟',
      'Where does the person turning the stone work?',
    ],
    [
      'Flour',
      'kis',
      'فِيمَ نَحْمِلُ الدَّقِيقَ إِلَى الْخَبَّازِ؟',
      'What do we carry flour to the baker in?',
    ],
  ],
  Cook: [
    [
      'Egg',
      'fatur',
      'مَا اسْمُ أَوَّلِ وَجْبَةٍ فِي النَّهَارِ؟',
      'What is the first meal of the day called?',
    ],
    [
      'Tomato paste',
      'qidr',
      'أَيْنَ يَغْلِي الْحَسَاءُ عَلَى النَّارِ؟',
      'What does the soup come to a boil in?',
    ],
    ['Bread', 'ashaa', 'كَيْفَ نُسَمِّي وَجْبَةَ الْمَسَاءِ؟', 'What do we call the evening meal?'],
  ],
  'Tea host': [
    [
      3,
      'siniyya',
      'عَلَى أَيِّ شَيْءٍ نَحْمِلُ الْأَكْوَابَ مَعًا؟',
      'What do we carry all the cups on?',
    ],
    [
      0,
      'tamr',
      'مَاذَا جَمَعْنَا مِنَ النَّخْلِ هَذَا الصَّبَاحَ؟',
      'What did we pick from the palms this morning?',
    ],
    [
      7,
      'dayf',
      'مَنْ نُرَحِّبُ بِهِ إِذَا جَاءَ إِلَى بَيْتِنَا؟',
      'Who do we welcome when they come to our house?',
    ],
  ],
  Grocer: [
    [
      'Salt',
      'daqiq',
      'مَا هَذَا الْمَسْحُوقُ الْأَبْيَضُ الَّذِي تَأْتِي بِهِ الطَّاحُونَةُ؟',
      'Which white powder comes from the mill?',
    ],
    [
      'Carrot',
      'samaka',
      'مَا الَّذِي وَصَلَ مِنَ الْبَحْرِ وَعَلَيْهِ قُشُورٌ؟',
      'Which item arrived from the sea covered in scales?',
    ],
    [
      'Honey',
      'asal',
      'أَيُّ شَيْءٍ مِنْ عَمَلِ النَّحْلِ عَلَى الرَّفِّ؟',
      'Which thing on the shelf is made by bees?',
    ],
  ],
  Caterer: [
    [
      'Cheese',
      'wajba',
      'مَا الَّذِي يَجْمَعُ الْخُبْزَ وَالْجُبْنَ وَالْفَاكِهَةَ فِي وَقْتٍ وَاحِدٍ؟',
      'What brings bread, cheese and fruit together at a single sitting?',
    ],
    [
      'Bread',
      'siniyya',
      'لِأَيِّ شَيْءٍ حَافَةٌ تَمْنَعُ الْكَأْسَ مِنَ السُّقُوطِ؟',
      'Which thing has a rim to keep a glass from falling off?',
    ],
    [
      1,
      'fariq',
      'مَا اسْمُ الْجَمَاعَةِ الَّتِي تُعِدُّ الْوَلِيمَةَ مَعًا؟',
      'What do we call the group preparing the feast together?',
    ],
  ],
  Beekeeper: [
    [
      2,
      'asal',
      'مَاذَا نَأْخُذُ مِنَ الْخَلِيَّةِ لِنُحَلِّيَ بِهِ الشَّايَ؟',
      'Which product of the hive sweetens our tea?',
    ],
    [4, 'zahra', 'مِنْ أَيْنَ تَأْخُذُ النَّحْلَةُ الرَّحِيقَ؟', 'Where does the bee find nectar?'],
    [
      'Beeswax',
      'sham',
      'مِنْ أَيِّ مَادَّةٍ تَبْنِي النَّحْلَةُ بُيُوتَ الْعَسَلِ؟',
      'What material does a bee use to build the cells for honey?',
    ],
  ],
  Farmer: [
    [
      'Wheat',
      'badhra',
      'مَا الَّذِي نَضَعُهُ فِي التُّرَابِ لِتَخْرُجَ مِنْهُ نَبْتَةٌ؟',
      'What do we put in the soil for a plant to grow from?',
    ],
    [
      'Date',
      'hasad',
      'مَا اسْمُ عَمَلِنَا حِينَ نَجْمَعُ السَّنَابِلَ النَّاضِجَةَ؟',
      'What is the work of gathering the ripe ears of grain called?',
    ],
    [
      'Onion',
      'turab',
      'مَا الَّذِي نُقَلِّبُهُ بِالْمِحْرَاثِ بَيْنَ زَرْعَتَيْنِ؟',
      'What do we turn with a plough between plantings?',
    ],
  ],
  Gardener: [
    [
      'Reed',
      'nabta',
      'مَاذَا خَرَجَ مِنَ الْبَذْرَةِ وَلَهُ وَرَقَتَانِ؟',
      'What came up from the seed with two leaves?',
    ],
    [
      'Petals',
      'zahra',
      'أَيُّ جُزْءٍ مِنَ النَّبْتَةِ لَهُ بَتَلَاتٌ؟',
      'Which part of the plant has petals?',
    ],
    [
      'Cloth',
      'zill',
      'مَاذَا نَجِدُ تَحْتَ الشَّجَرَةِ إِذَا اشْتَدَّتِ الشَّمْسُ؟',
      'What do we find under the tree in strong sunshine?',
    ],
  ],
  'Orchard keeper': [
    [
      7,
      'nakhla',
      'أَيَّةُ شَجَرَةٍ يَنْضَجُ عَلَيْهَا التَّمْرُ؟',
      'Which tree does the date ripen on?',
    ],
    [
      'Dried fig',
      'salla',
      'فِيمَ نَضَعُ التِّينَ إِذَا فَرَغْنَا مِنْ فَرْزِهِ؟',
      'Where do we put the figs when we finish sorting?',
    ],
    [
      'Fibre',
      'huzma',
      'رَبَطْنَا عِدَّةَ عِيدَانٍ مَعًا. مَاذَا صَارَتْ؟',
      'We tied several sticks together. What have they become?',
    ],
  ],
  Irrigator: [
    [
      'Cord',
      'bir',
      'مِنْ أَيْنَ نَرْفَعُ الدَّلْوَ بِالْحَبْلِ؟',
      'Where do we lift the bucket from with the rope?',
    ],
    [
      'Bricks',
      'maa',
      'مَا الَّذِي يَجْرِي فِي الْقَنَاةِ إِلَى الْحَقْلِ؟',
      'What flows to the field through the channel?',
    ],
    [
      'Clay',
      'birka',
      'فِي أَيِّ حَوْضٍ صَغِيرٍ تَسْبَحُ الْأَسْمَاكُ فِي الْحَدِيقَةِ؟',
      'Which small body of water in the garden is home to the fish?',
    ],
  ],
  'Herd keeper': [
    [
      'Wheat',
      'qati',
      'مَاذَا نُسَمِّي هَذِهِ الْأَغْنَامَ إِذَا سَارَتْ مَعًا؟',
      'What do we call the sheep as a group?',
    ],
    [
      7,
      'maa',
      'بِمَ نَمْلَأُ حَوْضَ الشُّرْبِ قَبْلَ وُصُولِ الْقَطِيعِ؟',
      'What do we fill the drinking trough with before the flock comes?',
    ],
    [
      'Paper',
      'alama',
      'مَاذَا نَضَعُ فِي الدَّفْتَرِ عِنْدَ اسْمِ كُلِّ حَيَوَانٍ عَادَ؟',
      'What do we make beside the name of each animal that came back?',
    ],
  ],
  'Stable hand': [
    [
      'Carrot',
      'tibn',
      'مَا الَّذِي يَبْقَى مِنْ سُوقِ الْقَمْحِ بَعْدَ الدَّرْسِ؟',
      'What remains of the wheat stalks after threshing?',
    ],
    [
      'Cord',
      'habl',
      'مَا الَّذِي نَفْتِلُهُ مِنَ الْأَلْيَافِ وَنَرْبِطُ بِهِ الْحِمْلَ؟',
      'What do we twist from fibres and tie the load with?',
    ],
    [
      5,
      'hisan',
      'لِمَنْ نَفْرُشُ أَرْضَ الْإِسْطَبْلِ قَبْلَ عَوْدَتِهِ؟',
      'Who is the bedding in the stable for?',
    ],
  ],
  'Weather scout': [
    [
      'Paper',
      'sahab',
      'مَا الَّذِي يُغَطِّي السَّمَاءَ قَبْلَ نُزُولِ الْمَطَرِ؟',
      'What covers the sky before the rain?',
    ],
    [
      'Glass',
      'matar',
      'مَاذَا تَجْمَعُ هَذِهِ الْكَأْسُ تَحْتَ السَّحَابِ؟',
      'What does this cup collect under a cloud?',
    ],
    [
      5,
      'rih',
      'مَا الَّذِي يَرْفَعُ الْقُمَاشَ عَلَى رَأْسِ الْعَمُودِ؟',
      'What lifts the cloth at the top of the pole?',
    ],
  ],
  Carpenter: [
    [
      'Boards',
      'lawh',
      'مَاذَا قَطَعْنَا مِنَ الْخَشَبِ لِنَصْنَعَ مِنْهُ رَفًّا مُسَطَّحًا؟',
      'What flat piece did we cut from the wood to make a shelf?',
    ],
    [
      'Timber',
      'miqbad',
      'مَا الَّذِي نُمْسِكُ بِهِ لِنَفْتَحَ الْبَابَ؟',
      'Which part do we hold to open a door?',
    ],
    [
      'Varnish',
      'tawila',
      'مَا الَّذِي لَهُ أَرْبَعُ أَرْجُلٍ وَنَضَعُ عَلَيْهِ الطَّعَامَ؟',
      'What has four legs and holds the food at dinner?',
    ],
  ],
  Potter: [
    [
      'Clay',
      'jarra',
      'مَا اسْمُ الْوِعَاءِ الْكَبِيرِ الَّذِي نَحْفَظُ فِيهِ مَاءَ الشُّرْبِ؟',
      'Which large vessel do we keep drinking water in?',
    ],
    [
      7,
      'tin',
      'بِمَ نُشَكِّلُ الْمِقْبَضَ قَبْلَ أَنْ يَجِفَّ؟',
      'What do we shape the handle from before it dries?',
    ],
    [
      'Resin',
      'shaqq',
      'مِنْ أَيِّ مَوْضِعٍ رَفِيعٍ فِي الْجَرَّةِ يَتَسَرَّبُ الْمَاءُ؟',
      'What narrow opening in the jar lets water leak out?',
    ],
  ],
  Weaver: [
    [
      'Fibre',
      'suf',
      'مَا الَّذِي نَجُزُّهُ عَنْ ظَهْرِ الْخَرُوفِ ثُمَّ نَغْزِلُهُ؟',
      'What do we shear off a sheep’s back and spin?',
    ],
    [
      'Cloth',
      'qutn',
      'أَيُّ لِيفٍ أَبْيَضَ نَاعِمٍ نَأْخُذُهُ مِنَ النَّبَاتِ لِلْغَزْلِ؟',
      'Which soft white fibre for spinning comes from a plant?',
    ],
    [
      'Pigment',
      'sibgh',
      'مَاذَا نَضَعُ فِي الْمَاءِ لِيَتَغَيَّرَ لَوْنُ الْخَيْطِ؟',
      'What do we put in water to change the colour of the thread?',
    ],
  ],
  Tailor: [
    [
      5,
      'wishah',
      'مَا الَّذِي نَلُفُّهُ حَوْلَ الْعُنُقِ فِي الشِّتَاءِ؟',
      'What do we wrap round the neck in winter?',
    ],
    [
      'Cord',
      'maqass',
      'لِأَيِّ أَدَاةٍ نَصْلَانِ نَقُصُّ بِهِمَا الْقُمَاشَ؟',
      'Which tool has two blades for cutting fabric?',
    ],
    [
      'Cloth',
      'ruqaa',
      'مَاذَا نَخِيطُ عَلَى الثُّقْبِ لِنَسُدَّهُ؟',
      'What small piece do we sew over a hole to close it?',
    ],
  ],
  Builder: [
    [
      'Tile',
      'saqf',
      'أَيُّ جُزْءٍ مِنَ الْبَيْتِ يَقِينَا الْمَطَرَ مِنْ فَوْقِنَا؟',
      'Which part of the house keeps the rain off our heads?',
    ],
    [
      'Boards',
      'bab',
      'مَا الَّذِي نُرَكِّبُهُ فِي الْإِطَارِ لِنَدْخُلَ وَنَخْرُجَ؟',
      'What fits into a frame so we can go in and out?',
    ],
    [
      'Bricks',
      'shaqq',
      'مَا الَّذِي ظَهَرَ فِي الْحَائِطِ بَيْنَ اللَّبِنَاتِ وَيَحْتَاجُ إِلَى إِصْلَاحٍ؟',
      'What has opened up between the bricks and needs repairing?',
    ],
  ],
  Upholsterer: [
    [
      'Fibre',
      'wisada',
      'عَلَى مَاذَا نُرِيحُ الرَّأْسَ عِنْدَ النَّوْمِ؟',
      'What do we rest our heads on when we sleep?',
    ],
    [
      5,
      'sitar',
      'مَا الَّذِي نُسْدِلُهُ عَلَى النَّافِذَةِ فِي الْمَسَاءِ؟',
      'What do we draw across the window in the evening?',
    ],
    [
      'Cloth',
      'battaniya',
      'بِأَيِّ شَيْءٍ نَتَغَطَّى إِذَا بَرَدَ الْفِرَاشُ؟',
      'What do we cover ourselves with if the bed is cold?',
    ],
  ],
  Repairer: [
    [
      'Timber',
      'miqbad',
      'مَا الَّذِي انْكَسَرَ فَلَمْ نَسْتَطِعْ أَنْ نَرْفَعَ الدَّلْوَ بِالْيَدِ؟',
      'What broke so we could no longer lift the bucket by hand?',
    ],
    [
      'Resin',
      'samgh',
      'بِمَ نُلْصِقُ قِطْعَتَيْنِ مِنَ الْخَشَبِ؟',
      'What do we stick two pieces of wood together with?',
    ],
    [
      'Cord',
      'thuqb',
      'مِنْ أَيْنَ نُدْخِلُ الْخَيْطَ فِي رَأْسِ الْإِبْرَةِ؟',
      'Which opening does the thread pass through at the head of a needle?',
    ],
  ],
  Bookbinder: [
    [
      'Cord',
      'ibra',
      'أَيَّةُ أَدَاةٍ رَفِيعَةٍ تَحْمِلُ الْخَيْطَ بَيْنَ الصَّفَحَاتِ؟',
      'Which slim tool carries the thread between the pages?',
    ],
    [
      'Paper',
      'ghilaf',
      'مَا الَّذِي يَحْمِي أَوْرَاقَ الْكِتَابِ مِنَ الْخَارِجِ؟',
      'What protects the pages from the outside?',
    ],
    [
      'Boards',
      'mikbas',
      'أَيْنَ نَضَعُ الْكِتَابَ تَحْتَ ضَغْطٍ حَتَّى يَجِفَّ الصَّمْغُ؟',
      'Where do we put a book under pressure until the glue dries?',
    ],
  ],
  Librarian: [
    [
      6,
      'maktaba',
      'أَيْنَ نَسْتَعِيرُ الْكُتُبَ ثُمَّ نَرُدُّهَا إِلَى الرُّفُوفِ؟',
      'Where do we borrow books and put them back on the shelves?',
    ],
    [
      'Paper',
      'muallif',
      'مَنْ كَتَبَ الْكِتَابَ الَّذِي نَضَعُهُ فِي الْفِهْرِسِ؟',
      'Who wrote the book we are putting in the catalogue?',
    ],
    [
      'Cloth',
      'nuskha',
      'عِنْدَنَا كِتَابَانِ بِالْعُنْوَانِ نَفْسِهِ. مَاذَا نُسَمِّي كُلَّ وَاحِدٍ مِنْهُمَا؟',
      'We have two of the same book. What is each one called?',
    ],
  ],
  Scribe: [
    [
      'Pigment',
      'hibr',
      'بِمَ نَمْلَأُ الدَّوَاةَ قَبْلَ الْكِتَابَةِ؟',
      'What do we fill the inkwell with before writing?',
    ],
    [
      'Reed',
      'qalam',
      'أَيَّةُ أَدَاةٍ مِنَ الْقَصَبِ نَغْمِسُهَا فِي الْحِبْرِ؟',
      'Which reed tool do we dip into the ink?',
    ],
    [
      'Paper',
      'tawqi',
      'مَاذَا يَضَعُ صَاحِبُ الرِّسَالَةِ فِي آخِرِهَا لِنَعْرِفَ خَطَّهُ؟',
      'What does the sender put at the end of the letter so we recognise their hand?',
    ],
  ],
  Teacher: [
    [
      6,
      'qiraa',
      'مَا الْعَمَلُ الَّذِي نَتْبَعُ فِيهِ الْكَلِمَاتِ بِأَعْيُنِنَا لِنَفْهَمَهَا؟',
      'What are we doing when we follow words with our eyes to understand them?',
    ],
    [
      'Paper',
      'daftar',
      'فِيمَ يَجْمَعُ التِّلْمِيذُ تَمَارِينَهُ الْمَكْتُوبَةَ؟',
      'What book does a pupil keep written exercises in?',
    ],
    [
      'Reed',
      'muthallath',
      'أَيُّ شَكْلٍ لَهُ ثَلَاثَةُ أَضْلَاعٍ؟',
      'Which shape has three sides?',
    ],
  ],
  Translator: [
    [
      6,
      'mujam',
      'أَيْنَ نَبْحَثُ عَنْ مَعْنَى الْكَلِمَةِ الْجَدِيدَةِ؟',
      'Which reference book helps us find a new word’s meaning?',
    ],
    [
      'Paper',
      'qissa',
      'مَاذَا تَرْوِي لَنَا الْجَدَّةُ عَنْ رِحْلَتِهَا قَبْلَ النَّوْمِ؟',
      'What does Grandmother tell us about her journey at bedtime?',
    ],
    [
      3,
      'safha',
      'مَا الَّذِي نَقْلِبُهُ فِي الْكِتَابِ لِنَقْرَأَ مَا بَعْدَهُ؟',
      'Which part of the book do we turn to read the next one?',
    ],
  ],
  Archivist: [
    [
      'Beeswax',
      'dalil',
      'مَا الَّذِي نَبْحَثُ عَنْهُ لِنُثْبِتَ صِحَّةَ الْخَبَرِ؟',
      'What do we look for to show a report is true?',
    ],
    [
      6,
      'sijill',
      'فِي أَيِّ دَفْتَرٍ نَجْمَعُ أَسْمَاءَ الْوَارِدِينَ وَالصَّادِرِينَ؟',
      'Which book lists everyone who comes and goes?',
    ],
    [
      'Paper',
      'tarikh',
      'مَاذَا نَكْتُبُ عَنْ يَوْمِ الْوَثِيقَةِ وَشَهْرِهَا وَسَنَتِهَا؟',
      'What do we record using the day, month and year of the document?',
    ],
  ],
  Illustrator: [
    [
      'Reed',
      'mistara',
      'بِأَيَّةِ أَدَاةٍ نَرْسُمُ خَطًّا مُسْتَقِيمًا؟',
      'Which tool helps us draw a straight line?',
    ],
    [
      'Pigment',
      'fursha',
      'أَيَّةُ أَدَاةٍ لَهَا شَعْرٌ نَنْقُلُ بِهِ اللَّوْنَ إِلَى الْوَرَقِ؟',
      'Which tool has bristles that carry colour onto paper?',
    ],
    [
      'Paper',
      'waraqa',
      'عَلَى أَيِّ شَيْءٍ نَرْسُمُ الصُّورَةَ قَبْلَ أَنْ نَضَعَهَا فِي الْكِتَابِ؟',
      'What do we draw on before the picture goes in the book?',
    ],
  ],
  Pilot: [
    [
      'Glass',
      'shamal',
      'مَا الْجِهَةُ الَّتِي تُقَابِلُ الْجَنُوبَ؟',
      'Which direction is opposite south?',
    ],
    [
      'Paper',
      'ufuq',
      'مَا اسْمُ الْخَطِّ الَّذِي تَبْدُو السَّمَاءُ عِنْدَهُ مُلَاقِيَةً لِلْبَحْرِ؟',
      'What is the line where sea and sky seem to meet?',
    ],
    [
      0,
      'najm',
      'أَيُّ جِرْمٍ مُضِيءٍ نَرَاهُ نُقْطَةً صَغِيرَةً فِي اللَّيْلِ؟',
      'Which bright body appears as a point of light at night?',
    ],
  ],
  'Sail maker': [
    [
      5,
      'shiraa',
      'مَاذَا نَرْفَعُ عَلَى صَارِيَةِ السَّفِينَةِ لِتَدْفَعَنَا الرِّيحُ؟',
      'What do we hoist on the mast to catch the wind?',
    ],
    [
      'Cloth',
      'thuqb',
      'مَا الَّذِي سَنَسُدُّهُ بِالرُّقْعَةِ فِي وَسَطِ الشِّرَاعِ؟',
      'What will our patch cover in the middle of the sail?',
    ],
    [
      'Fibre',
      'habl',
      'بِأَيِّ شَيْءٍ نَشُدُّ الشِّرَاعَ إِلَى الصَّارِيَةِ؟',
      'What do we tie the sail to the mast with?',
    ],
  ],
  Shipwright: [
    [
      'Boards',
      'lawh',
      'مَا اسْمُ الْقِطْعَةِ الْمُسَطَّحَةِ مِنَ الْخَشَبِ فِي جَانِبِ السَّفِينَةِ؟',
      'What do we call a flat piece of wood in the side of a ship?',
    ],
    [
      'Timber',
      'safina',
      'مَا الَّذِي نَبْنِيهِ مِنَ الْأَلْوَاحِ لِنُسَافِرَ فِي الْبَحْرِ؟',
      'What are we building from planks for a sea voyage?',
    ],
    [
      'Resin',
      'shaqq',
      'مِنْ أَيْنَ دَخَلَ الْمَاءُ بَعْدَ أَنِ انْصَدَعَ اللَّوْحُ؟',
      'What let the water in after the plank split?',
    ],
  ],
  Porter: [
    [
      'Boards',
      'shihna',
      'مَا اسْمُ مَجْمُوعِ الْبَضَائِعِ الَّتِي وَصَلَتْ فِي سَفِينَةٍ وَاحِدَةٍ؟',
      'What do we call the goods that arrived together on one ship?',
    ],
    [
      'Stone',
      'wazn',
      'أَيَّ شَيْءٍ نَعْرِفُهُ عَنِ الطَّرْدِ بِوَضْعِهِ فِي الْمِيزَانِ؟',
      'What do the scales tell us about the parcel?',
    ],
    [
      'Cord',
      'rasif',
      'أَيْنَ نَقِفُ عَلَى حَافَةِ الْمِينَاءِ لِنُسَلِّمَ الْبَضَائِعَ إِلَى السَّفِينَةِ؟',
      'Where at the water’s edge do we stand to load the ship?',
    ],
  ],
  Guide: [
    [
      7,
      'wadi',
      'مَا اسْمُ الْأَرْضِ الْمُنْخَفِضَةِ بَيْنَ جَبَلَيْنِ؟',
      'What is the low ground between two mountains called?',
    ],
    [
      'Dried fig',
      'qimma',
      'مَاذَا نُسَمِّي أَعْلَى مَوْضِعٍ فِي الْجَبَلِ؟',
      'What is the highest point of a mountain called?',
    ],
    [
      0,
      'rafiq',
      'مَنْ يُشَارِكُنِي السَّفَرَ وَيَمْشِي مَعِي؟',
      'Who shares my journey and walks with me?',
    ],
  ],
  Courier: [
    [
      'Paper',
      'risala',
      'مَاذَا نَضَعُ فِي الظَّرْفِ بَعْدَ أَنْ نَكْتُبَ خَبَرَنَا؟',
      'What goes in the envelope after we write our news?',
    ],
    [
      'Cord',
      'tard',
      'مَا اسْمُ الْحِزْمَةِ الَّتِي نُرْسِلُهَا بِالْبَرِيدِ؟',
      'What do we call a bundle sent by post?',
    ],
    [
      'Beeswax',
      'wijha',
      'مَاذَا نُسَمِّي الْمَكَانَ الَّذِي يَقْصِدُهُ الرَّسُولُ؟',
      'What do we call the place a courier is heading for?',
    ],
  ],
  Surveyor: [
    [
      'Cord',
      'tul',
      'مَا الَّذِي نَقِيسُهُ مِنْ أَوَّلِ الْحَبْلِ إِلَى آخِرِهِ؟',
      'What are we measuring from one end of the rope to the other?',
    ],
    [
      'Reed',
      'khatt',
      'مَاذَا نَرْسُمُ بَيْنَ نُقْطَتَيْنِ بِالْمِسْطَرَةِ؟',
      'What do we draw between two points using a ruler?',
    ],
    [
      'Timber',
      'watad',
      'مَاذَا نَدُقُّ فِي الْأَرْضِ لِنَرْبِطَ الْحَبْلَ بِهِ؟',
      'What do we drive into the ground so we can tie the cord to it?',
    ],
  ],
  'Market clerk': [
    [
      'Date syrup',
      'sir',
      'مَاذَا نُعَلِّقُ عَلَى الرَّفِّ لِيَعْرِفَ النَّاسُ كَمْ يَدْفَعُونَ لِلْوَحْدَةِ؟',
      'Which figure on the shelf tells us how much one unit costs?',
    ],
    [
      'Paper',
      'fatura',
      'فِي أَيَّةِ وَرَقَةٍ نَذْكُرُ الْمُشْتَرَيَاتِ وَثَمَنَ كُلِّ وَاحِدَةٍ؟',
      'Which document lists purchases and the price of each?',
    ],
    [
      3,
      'majmu',
      'مَا اسْمُ النَّتِيجَةِ إِذَا جَمَعْنَا الْأَثْمَانَ كُلَّهَا؟',
      'What do we call the result of adding all the prices?',
    ],
  ],
  Trader: [
    [
      2,
      'talab',
      'مَاذَا يَبْعَثُ بِهِ الْمُشْتَرِي إِلَيْنَا لِنُجَهِّزَ لَهُ بَضَاعَتَهُ؟',
      'What does the customer send us so we can prepare the goods?',
    ],
    [
      'Date syrup',
      'badil',
      'مَاذَا نَقْتَرِحُ إِذَا نَفِدَ الشَّيْءُ الْمَطْلُوبُ؟',
      'What can we suggest when the item is out of stock?',
    ],
    [
      6,
      'shart',
      'مَا اسْمُ الْأَمْرِ الَّذِي يَتَوَقَّفُ عَلَيْهِ قَبُولُ الْعَرْضِ؟',
      'What do we call a requirement for accepting an offer?',
    ],
  ],
  Medic: [
    [
      'Paper',
      'mawid',
      'مَاذَا نُحَدِّدُ لِلزِّيَارَةِ بِالْيَوْمِ وَالسَّاعَةِ؟',
      'What do we arrange for a visit by setting a day and time?',
    ],
    [
      7,
      'iyada',
      'مَا اسْمُ الْمَكَانِ الَّذِي يَسْتَقْبِلُ فِيهِ الطَّبِيبُ زُوَّارَهُ؟',
      'Where does the doctor receive visitors?',
    ],
    [
      4,
      'raha',
      'مَاذَا نُسَمِّي الْوَقْتَ الَّذِي نَتَوَقَّفُ فِيهِ عَنِ الْعَمَلِ لِنَسْتَعِيدَ نَشَاطَنَا؟',
      'What do we call the break we take to get our energy back?',
    ],
  ],
  Steward: [
    [
      'Tea',
      'mudif',
      'مَنْ يُرَحِّبُ بِالضَّيْفِ فِي بَيْتِهِ؟',
      'Who welcomes a guest into their home?',
    ],
    [
      5,
      'wisada',
      'أَيُّ شَيْءٍ نَضَعُهُ عِنْدَ رَأْسِ السَّرِيرِ؟',
      'What do we put at the head of the bed?',
    ],
    [
      'Oil',
      'misbah',
      'أَيَّ شَيْءٍ نُضِيءُ لِمَنْ يَرْحَلُ قَبْلَ الْفَجْرِ؟',
      'What do we light for someone setting off before dawn?',
    ],
  ],
  Planner: [
    [
      'Stone',
      'tariq',
      'مَا الَّذِي يَرْبِطُ قَرْيَتَيْنِ وَتَسِيرُ عَلَيْهِ الْعَرَبَاتُ؟',
      'What joins two villages and carries the carts?',
    ],
    [
      'Tile',
      'majlis',
      'أَيْنَ يَجْتَمِعُ أَهْلُ الْقَرْيَةِ لِيَتَشَاوَرُوا؟',
      'Where do the villagers gather to discuss matters?',
    ],
    [
      'Glass',
      'mahatta',
      'أَيْنَ يَقِفُ الْقِطَارُ لِيَرْكَبَ النَّاسُ؟',
      'Where does a train stop to take on passengers?',
    ],
  ],
  Coordinator: [
    [
      1,
      'fariq',
      'مَا اسْمُ مَجْمُوعَةِ الْعُمَّالِ الَّذِينَ يَعْمَلُونَ مَعًا؟',
      'What do we call a group of people working together?',
    ],
    [
      'Paper',
      'mawid',
      'مَاذَا نُثْبِتُ فِي الْجَدْوَلِ عِنْدَمَا نَتَّفِقُ عَلَى سَاعَةِ اللِّقَاءِ؟',
      'What do we put in the diary when we settle on a time to meet?',
    ],
    [
      3,
      'ittifaq',
      'مَاذَا نُسَمِّي مَا تَوَصَّلْنَا إِلَيْهِ بَعْدَ أَنْ رَضِيَ الطَّرَفَانِ؟',
      'What have we reached when both sides are satisfied?',
    ],
  ],
  Storekeeper: [
    [
      6,
      'sijill',
      'فِي أَيِّ دَفْتَرٍ نَكْتُبُ مَا دَخَلَ الْمَخْزَنَ وَمَا خَرَجَ مِنْهُ؟',
      'Which book shows what comes in and out of the storehouse?',
    ],
    [
      'Reed',
      'salla',
      'أَيَّ وِعَاءٍ نَنْسُجُهُ مِنَ الْقَصَبِ لِحَمْلِ الْفَوَاكِهِ؟',
      'Which container do we weave from reeds to carry fruit?',
    ],
    [
      'Salt',
      'sunduq',
      'مَا الَّذِي نَصْنَعُهُ مِنْ أَلْوَاحٍ وَنُغْلِقُهُ بِغِطَاءٍ؟',
      'What do we make out of planks and close with a lid?',
    ],
  ],
};
