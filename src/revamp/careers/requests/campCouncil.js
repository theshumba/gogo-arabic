import { request, path, line, again } from './form.js';
export const campCouncil = [
  request(
    'PET-CMP-1',
    'Camp',
    11,
    'letter',
    'rabiSeason',
    0,
    'The old spring crossing',
    'Yusra',
    'The herders cross the meadow each spring. The new keeper has asked for the written permission. Nobody has ever needed any paper before.',
    line(
      'مُنْذُ صِغَرِي وَنَحْنُ نَعْبُرُ هُنَا كُلَّ رَبِيعٍ. أَيْنَ أَجِدُ إِذْنًا لَمْ يُكْتَبْ؟',
      'Mundhu ṣigharī wa-naḥnu naʿburu hunā kulla rabīʿ. Ayna ajidu idhnan lam yuktab?',
      'We’ve crossed here every spring since I was little. Where do I find permission that was never written down?'
    ),
    path(
      4,
      'trade',
      line(
        'مَنْ شَهِدَ الْعُبُورَ فِي السَّنَوَاتِ الْمَاضِيَةِ؟',
        'Man shahida l-ʿubūra fi s-sanawāti l-māḍiya?',
        'Who witnessed the crossing in previous years?'
      ),
      line(
        'رَاعِيَانِ وَحَارِسُ الْمَرْعَى السَّابِقُ.',
        'Rāʿiyāni wa-ḥārisu l-marʿa s-sābiq.',
        'Two herders and the previous keeper of the pasture.'
      ),
      line(
        'نَجْمَعُ شَهَادَاتِ مَنْ حَضَرُوا.',
        'Najmaʿu shahādāti man ḥaḍarū.',
        'We collect statements from those who were there.'
      ),
      line(
        'سَأَبْدَأُ بِالْحَارِسِ السَّابِقِ.',
        'Sa-abdaʾu bi-l-ḥārisi s-sābiq.',
        'I’ll begin with the previous keeper.'
      ),
      'The former keeper remembers the bend by the almond tree. His drawing accompanies the herders’ accounts.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَطْلُبُ إِذْنًا مَكْتُوبًا لِهَذَا الرَّبِيعِ؟',
        'Hal naṭlubu idhnan maktūban li-hādha r-rabīʿ?',
        'Shall we request written permission for this spring?'
      ),
      line(
        'نَعَمْ، مَعَ تَحْدِيدِ الْمَسَارِ.',
        'Naʿam, maʿa taḥdīdi l-masār.',
        'Yes, with the route specified.'
      ),
      line(
        'نَطْلُبُ إِذْنًا بِالْعُبُورِ هَذَا الرَّبِيعَ.',
        'Naṭlubu idhnan bi-l-ʿubūri hādha r-rabīʿ.',
        'We request permission to cross this spring.'
      ),
      line(
        'سَأُرِيهِمُ الطَّرِيقَ بِنَفْسِي.',
        'Sa-urīhimu ṭ-ṭarīqa bi-nafsī.',
        'I’ll show them the way myself.'
      ),
      'The keeper and Yusra walk the crossing together. A second copy of their route stays at the gate.'
    ),
    again(
      23,
      2,
      'A scribe wants to record the crossing from memory. Ask who actually saw it.',
      line(
        'مَنْ يَسْتَطِيعُ أَنْ يَصِفَ لَنَا مَا جَرَى؟',
        'Man yastaṭīʿu an yaṣifa lanā mā jarā?',
        'Who can describe what took place?'
      ),
      0,
      'A witness can speak from personal experience.'
    )
  ),
  request(
    'PET-CMP-2',
    'Camp',
    10,
    'road',
    'bir',
    0,
    'The well with a new cover',
    'Suad',
    'The well on the spring route has a cover and a notice. It was closed because nobody came for eleven months. The keeper has never met the travelling families.',
    line(
      'غِبْنَا أَحَدَ عَشَرَ شَهْرًا، وَلَكِنَّنَا نَعُودُ فِي الشَّهْرِ نَفْسِهِ كُلَّ عَامٍ.',
      'Ghibnā aḥada ʿashara shahran, wa-lākinnanā naʿūdu fi sh-shahri nafsihi kulla ʿām.',
      'We were away for eleven months, but we return in the same month every year.'
    ),
    path(
      2,
      'trade',
      line(
        'فِي أَيِّ شَهْرٍ تَصِلُونَ؟',
        'Fī ayyi shahrin taṣilūn?',
        'In which month do you arrive?'
      ),
      line(
        'فِي أَوَّلِ شَهْرٍ مِنَ الرَّبِيعِ.',
        'Fī awwali shahrin mina r-rabīʿ.',
        'In the first month of spring.'
      ),
      line(
        'نُسَجِّلُ مَوْعِدَ الْوُصُولِ السَّنَوِيِّ.',
        'Nusajjilu mawʿida l-wuṣūli s-sanawī.',
        'We record the annual arrival date.'
      ),
      line(
        'سَأُرْسِلُ خَبَرًا إِذَا تَأَخَّرْنَا.',
        'Sa-ursilu khabaran idhā taʾakhkharnā.',
        'I’ll send word if we’re late.'
      ),
      'A spring mark goes on the keeper’s calendar. Next year he can expect the caravan.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ يُبَلِّغُ الْحَارِسَ قَبْلَ وُصُولِكُمْ؟',
        'Man yuballighu l-ḥārisa qabla wuṣūlikum?',
        'Who will notify the keeper before you arrive?'
      ),
      line(
        'صَاحِبُ الْخَانِ فِي الْقَرْيَةِ الْأُولَى.',
        'Ṣāḥibu l-khāni fi l-qaryati l-ūlā.',
        'The innkeeper in the first village.'
      ),
      line(
        'يُخْبِرُ صَاحِبُ الْخَانِ حَارِسَ الْبِئْرِ.',
        'Yukhbiru ṣāḥibu l-khāni ḥārisa l-biʾr.',
        'The innkeeper informs the well keeper.'
      ),
      line(
        'يَعْرِفُ أَسْمَاءَنَا كُلَّهَا.',
        'Yaʿrifu asmāʾanā kullahā.',
        'He knows all our names.'
      ),
      'The innkeeper puts a message envelope beside the visitors’ register for the day Suad arrives.'
    ),
    again(
      33,
      4,
      'A courier needs a contact who can notify a keeper. Ask for the person.',
      line('أَحْتَاجُ إِلَى اسْمٍ.', 'Aḥtāju ilā ism.', 'I need a name.'),
      1,
      '“Who” identifies someone to pass on the news.'
    )
  ),
  request(
    'PET-CMP-3',
    'Camp',
    34,
    'road',
    'kharita',
    0,
    'Between two towns',
    'Aziza',
    'The map calls it empty ground between two towns. Aziza can name every family who lives there, and all three names the place goes by.',
    line(
      'تَرَكْتُمْ بَيْنَ الْمَدِينَتَيْنِ فَرَاغًا. هُنَاكَ نَسْكُنُ.',
      'Taraktum bayna l-madīnatayni farāghan. Hunāka naskun.',
      'You left a blank between the two towns. That’s where we live.'
    ),
    path(
      2,
      'trade',
      line(
        'أَيَّ اسْمٍ تَسْتَعْمِلُونَ هُنَا؟',
        'Ayya ismin tastaʿmilūna hunā?',
        'Which name do you use here?'
      ),
      line(
        'نَقُولُ وَادِي اللَّوْزِ، لِكَثْرَةِ أَشْجَارِهِ.',
        'Naqūlu Wādī l-lawzi, li-kathrati ashjārih.',
        'We call it Almond Valley for all its trees.'
      ),
      line(
        'نَكْتُبُ وَادِي اللَّوْزِ بَيْنَ الْمَدِينَتَيْنِ.',
        'Naktubu Wādī l-lawzi bayna l-madīnatayn.',
        'We write Almond Valley between the two towns.'
      ),
      line(
        'سَيَجِدُنَا سَاعِي الْبَرِيدِ أَخِيرًا.',
        'Sayajidunā sāʿī l-barīdi akhīran.',
        'The postman will finally find us.'
      ),
      'The valley name fills a blank below a bend in the road. The courier writes it in his own route book.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تَنْتَقِلُونَ إِذَا جَاءَ الصَّيْفُ؟',
        'Hal tantaqilūna idhā jāʾa ṣ-ṣayf?',
        'Do you move when summer comes?'
      ),
      line(
        'نَعَمْ، نَنْزِلُ قُرْبَ الْبِئْرِ.',
        'Naʿam, nanzilu qurba l-biʾr.',
        'Yes, we camp near the well.'
      ),
      line(
        'نُبَيِّنُ مَوْضِعَ الْمُخَيَّمِ فِي كُلِّ فَصْلٍ.',
        'Nubayyinu mawḍiʿa l-mukhayyami fī kulli faṣl.',
        'We show the camp’s location in each season.'
      ),
      line(
        'سَأَدُلُّكُمْ عَلَى طَرِيقِ الصَّيْفِ.',
        'Sa-adullukum ʿalā ṭarīqi ṣ-ṣayf.',
        'I’ll show you the summer route.'
      ),
      'Aziza gives the mapmaker a summer route and a winter one. The two lines meet at the almond trees.'
    ),
    again(
      33,
      4,
      'A courier must address letters to a place with several names. Ask what people call it.',
      line(
        'أَيَّ اسْمٍ أَكْتُبُ عَلَى الظَّرْفِ؟',
        'Ayya ismin aktubu ʿala ẓ-ẓarf?',
        'Which name shall I write on the envelope?'
      ),
      0,
      'Ask about local usage to address the letters.'
    )
  ),
  request(
    'PET-CMP-4',
    'Camp',
    24,
    'book',
    'madrasa',
    0,
    'The school that packs up',
    'Firyal',
    'Firyal lists two mats, eight slates, a chest and a teacher. The school can leave at sunrise. A child has drawn a question mark in the space for tomorrow’s lesson.',
    line(
      'خَطَّطْتُ لِكُلِّ شَيْءٍ إِلَّا مَا يَحْدُثُ يَوْمَ الرَّحِيلِ.',
      'Khaṭṭaṭtu li-kulli shayʾin illā mā yaḥduthu yawma r-raḥīl.',
      'I’ve planned everything except what happens on moving day.'
    ),
    path(
      1,
      'trade',
      line(
        'كَيْفَ يَدْرُسُونَ وَالْأَلْوَاحُ فِي الصُّنْدُوقِ؟',
        'Kayfa yadrusūna wa-l-alwāḥu fi ṣ-ṣundūq?',
        'How will they study while the slates are in the chest?'
      ),
      line(
        'يَسْتَطِيعُونَ وَصْفَ الطَّرِيقِ بِالْكَلَامِ.',
        'Yastaṭīʿūna waṣfa ṭ-ṭarīqi bi-l-kalām.',
        'They can describe the route aloud.'
      ),
      line(
        'نَخْتَارُ دَرْسًا شَفَهِيًّا يَوْمَ الرَّحِيلِ.',
        'Nakhtāru darsan shafahiyyan yawma r-raḥīl.',
        'We choose an oral lesson for moving day.'
      ),
      line(
        'سَيَصِفُ كُلُّ طِفْلٍ مَا يَرَاهُ.',
        'Sayaṣifu kullu ṭiflin mā yarāh.',
        'Each child will describe what they see.'
      ),
      'The chest stays packed. At the first rest each pupil supplies a sentence for the route book.'
    ),
    path(
      3,
      'share',
      line(
        'أَيْنَ يَلْتَقِي التَّلَامِيذُ بَعْدَ الْوُصُولِ؟',
        'Ayna yaltaqī t-talāmīdhu baʿda l-wuṣūl?',
        'Where will the pupils meet after arrival?'
      ),
      line(
        'لَمْ أُحَدِّدْ مَكَانًا بَعْدُ.',
        'Lam uḥaddid makānan baʿd.',
        'I haven’t chosen a place yet.'
      ),
      line(
        'نَلْتَقِي عِنْدَ أَوَّلِ خَيْمَةٍ.',
        'Naltaqī ʿinda awwali khayma.',
        'We meet by the first tent.'
      ),
      line(
        'سَأَفْرُشُ هُنَاكَ الْحَصِيرَتَيْنِ.',
        'Sa-afrushu hunāka l-ḥaṣīratayn.',
        'I’ll lay out both mats there.'
      ),
      'Firyal sets a slate by the first tent. The children recognise their school before the rest of camp is unpacked.'
    ),
    again(
      40,
      4,
      'The coordinator has a list of pupils and a date. Fill the gap for the meeting place.',
      line(
        'أَعْرِفُ مَتَى نَلْتَقِي وَلَا أَعْرِفُ أَيْنَ.',
        'Aʿrifu matā naltaqī wa-lā aʿrifu ayn.',
        'I know when we meet but I don’t know where.'
      ),
      1,
      'The question beginning with “where” completes the invitation.'
    )
  ),
  request(
    'PET-CMP-5',
    'Camp',
    11,
    'letter',
    'waad',
    0,
    'When the grass returns',
    'Murad',
    'One herder can repeat the old promise word for word. The other remembers a rainy morning and exactly who attended. Both are certain they settled the question of grazing.',
    line(
      'أَحْفَظُ الْوَعْدَ وَلَا أَذْكُرُ يَوْمَهُ. جَارِي عَلَى الْعَكْسِ تَمَامًا.',
      'Aḥfaẓu l-waʿda wa-lā adhkuru yawmah. Jārī ʿala l-ʿaksi tamāman.',
      'I remember the promise but not the day. My neighbour is exactly the opposite.'
    ),
    path(
      2,
      'trade',
      line(
        'مَا الَّذِي قِيلَ بِالْحَرْفِ؟',
        'Mā lladhī qīla bi-l-ḥarf?',
        'What was said word for word?'
      ),
      line(
        'لَكُمُ الْمَرْعَى حَتَّى يَنْمُوَ الْعُشْبُ عِنْدَكُمْ.',
        'Lakumu l-marʿā ḥattā yanmuwa l-ʿushbu ʿindakum.',
        'The pasture is yours until the grass grows back at your place.'
      ),
      line(
        'نَنْقُلُ الْوَعْدَ كَمَا سَمِعَهُ مُرَادٌ.',
        'Nanqulu l-waʿda kamā samiʿahu Murād.',
        'We record the promise as Murad heard it.'
      ),
      line(
        'لَمْ يُذْكَرْ شَهْرٌ فِي الْوَعْدِ.',
        'Lam yudhkar shahrun fi l-waʿd.',
        'The promise didn’t mention a month.'
      ),
      'Murad’s line ends at the return of the grass. The clerk leaves a date out of the quotation.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ حَضَرَ فِي ذَلِكَ الصَّبَاحِ؟',
        'Man ḥaḍara fī dhālika ṣ-ṣabāḥ?',
        'Who was there that morning?'
      ),
      line(
        'جَارِي وَأَخُوهُ وَأُمِّي وَأَنَا.',
        'Jārī wa-akhūhu wa-ummī wa-anā.',
        'My neighbour, his brother, my mother and I.'
      ),
      line(
        'نَسْأَلُ الْحَاضِرِينَ عَنْ يَوْمِ اللِّقَاءِ.',
        'Nasʾalu l-ḥāḍirīna ʿan yawmi l-liqāʾ.',
        'We ask those present about the date of the meeting.'
      ),
      line(
        'كَانَتْ أُمِّي تُسَجِّلُ أَيَّامَ الْمَطَرِ.',
        'Kānat ummī tusajjilu ayyāma l-maṭar.',
        'My mother used to record rainy days.'
      ),
      'Murad’s mother brings a weather book. The four witnesses mark the first wet morning of the month.'
    ),
    again(
      26,
      4,
      'An archivist has a date but needs the words someone used. Ask for an exact quotation.',
      line('لَا أُرِيدُ مُلَخَّصًا.', 'Lā urīdu mulakhkhaṣan.', 'I don’t want a summary.'),
      0,
      '“Word for word” asks for the original expression.'
    )
  ),
  request(
    'PET-CMP-6',
    'Camp',
    24,
    'letter',
    'adad',
    0,
    'Counting tents',
    'Firyal',
    'The school has received one slate for each tent. Firyal fits her family’s six names on a single slate, then asks where they should do their sums.',
    line(
      'عَدُّوا الْخِيَامَ وَنَسُوا مَنْ فِيهَا.',
      'ʿAddū l-khiyāma wa-nasū man fīhā.',
      'They counted the tents and forgot who was in them.'
    ),
    path(
      4,
      'trade',
      line(
        'كَمْ تِلْمِيذًا فِي خَيْمَتِكُمْ؟',
        'Kam tilmīdhan fī khaymatikum?',
        'How many pupils are in your tent?'
      ),
      line(
        'ثَلَاثَةٌ مِنْ أَصْلِ سِتَّةِ أَشْخَاصٍ.',
        'Thalāthatun min aṣli sittati ashkhāṣ.',
        'Three out of six people.'
      ),
      line(
        'نَعُدُّ التَّلَامِيذَ قَبْلَ تَوْزِيعِ الْأَلْوَاحِ.',
        'Naʿuddu t-talāmīdha qabla tawzīʿi l-alwāḥ.',
        'We count pupils before handing out slates.'
      ),
      line(
        'سَأَسْأَلُ كُلَّ أُسْرَةٍ عَنِ الْعَدَدِ.',
        'Sa-asʾalu kulla usratin ʿani l-ʿadad.',
        'I’ll ask each family for the number.'
      ),
      'Three slates reach Firyal’s tent. The next shipment is counted in pupils.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَطْلُبُ الْعَدَدَ دُونَ الْأَسْمَاءِ؟',
        'Hal naṭlubu l-ʿadada dūna l-asmāʾ?',
        'Shall we ask for the count without names?'
      ),
      line(
        'نَعَمْ، فَلَا حَاجَةَ إِلَى نَشْرِ الْأَسْمَاءِ.',
        'Naʿam, fa-lā ḥājata ilā nashri l-asmāʾ.',
        'Yes, there’s no need to publish names.'
      ),
      line(
        'نَنْشُرُ الْعَدَدَ وَنَحْفَظُ الْأَسْمَاءَ.',
        'Nanshuru l-ʿadada wa-naḥfaẓu l-asmāʾ.',
        'We publish the count and protect the names.'
      ),
      line(
        'أَسْتَطِيعُ الْآنَ أَنْ أَمْسَحَ اللَّوْحَ.',
        'Astaṭīʿu l-āna an amsaḥa l-lawḥ.',
        'Now I can wipe the slate.'
      ),
      'Firyal wipes the names off the slate. The public chart gives totals for people and pupils in separate columns.'
    ),
    again(
      40,
      1,
      'A coordinator is arranging seats for a public meeting. Ask how to keep the guest list private.',
      line(
        'أَحْتَاجُ إِلَى الْعَدَدِ فَقَطْ.',
        'Aḥtāju ila l-ʿadadi faqaṭ.',
        'I only need the count.'
      ),
      1,
      'Ask for the number without identifying anyone.'
    )
  ),
];
export const campCouncilStops = {
  'PET-CMP-1': {
    who: 'The former keeper',
    station: 2,
    title: 'Past practice and present permission',
    prompt: 'What does the former keeper confirm?',
    speech: line(
      'رَأَيْتُهُمْ يَعْبُرُونَ كُلَّ عَامٍ.',
      'Raʾaytuhum yaʿburūna kulla ʿām.',
      'I saw them cross every year.'
    ),
    options: [
      line('إِذْنٌ دَائِمٌ', 'Idhnun dāʾim', 'Permanent permission'),
      line('عَادَةٌ سَنَوِيَّةٌ', 'ʿĀdatun sanawiyya', 'An annual practice'),
      line('إِذْنٌ مَكْتُوبٌ', 'Idhnun maktūb', 'Written permission'),
    ],
    sequence: [1, 2],
    outcome: 'The witness can confirm a practice. The new keeper asks for a document.',
    further: [
      {
        who: 'The new keeper',
        prompt: 'What is he asking to see?',
        speech: line(
          'أَرْجُو أَنْ تُرُونِي الْإِذْنَ مَكْتُوبًا.',
          'Arjū an turūnī l-idhna maktūban.',
          'Please show me written permission.'
        ),
      },
    ],
  },
  'PET-CMP-2': {
    station: 4,
    title: 'Count the absences',
    prompt: 'Which phrase means eleven months away?',
    speech: line(
      'غِبْنَا أَحَدَ عَشَرَ شَهْرًا، لَا أَحَدَ عَشَرَ يَوْمًا.',
      'Ghibnā aḥada ʿashara shahran, lā aḥada ʿashara yawman.',
      'We were away for eleven months, not eleven days.'
    ),
    options: [
      line('أَحَدَ عَشَرَ شَهْرًا', 'Aḥada ʿashara shahran', 'Eleven months'),
      line('أَحَدَ عَشَرَ يَوْمًا', 'Aḥada ʿashara yawman', 'Eleven days'),
      line('شَهْرًا وَاحِدًا', 'Shahran wāḥidan', 'One month'),
    ],
    sequence: [0],
    outcome: 'The number is identical in two choices. The unit carries the difference.',
  },
  'PET-CMP-3': {
    station: 7,
    title: 'Two ways to describe a place',
    prompt: 'Pick the phrase that places the camp between the towns.',
    speech: line(
      'نَقَعُ بَيْنَهُمَا، وَهُمَا عَلَى جَانِبَيْنِ مُخْتَلِفَيْنِ.',
      'Naqaʿu baynahumā, wa-humā ʿalā jānibayni mukhtalifayn.',
      'We lie between them, one town on each side.'
    ),
    options: [
      line('دَاخِلَ الْمَدِينَةِ', 'Dākhila l-madīna', 'Inside the town'),
      line('قُرْبَ الْبِئْرِ', 'Qurba l-biʾr', 'Near the well'),
      line('بَيْنَ الْمَدِينَتَيْنِ', 'Bayna l-madīnatayn', 'Between the two towns'),
    ],
    sequence: [2, 1],
    outcome: '“Between them” points to the pair of towns. In summer the well is the landmark.',
    further: [
      {
        who: 'A courier',
        prompt: 'Choose the expression that locates the camp near water.',
        speech: line(
          'فِي الصَّيْفِ أَجِدُهُمْ عِنْدَ الْبِئْرِ.',
          'Fi ṣ-ṣayfi ajiduhum ʿinda l-biʾr.',
          'In summer I find them by the well.'
        ),
      },
    ],
  },
  'PET-CMP-4': {
    station: 4,
    route: [4, 2],
    title: 'Complete the plan',
    prompt: 'Supply the question word for a reply about place.',
    speech: line('عِنْدَ الْخَيْمَةِ الْأُولَى.', 'ʿInda l-khaymati l-ūlā.', 'By the first tent.'),
    options: [
      line('كَيْفَ؟', 'Kayf?', 'How?'),
      line('أَيْنَ؟', 'Ayn?', 'Where?'),
      line('مَتَى؟', 'Matā?', 'When?'),
    ],
    sequence: [1, 0],
    outcome: 'The first reply locates a tent. The second describes a method.',
    further: [
      {
        who: 'A pupil',
        prompt: 'Which question word asks for this way of learning?',
        speech: line(
          'نَتَعَلَّمُ بِوَصْفِ مَا نَرَاهُ.',
          'Nataʿallamu bi-waṣfi mā narāh.',
          'We learn by describing what we see.'
        ),
      },
    ],
  },
  'PET-CMP-5': {
    station: 4,
    title: 'Two different kinds of memory',
    prompt: 'What part of the record can Murad supply?',
    speech: line(
      'أَسْتَطِيعُ أَنْ أُكَرِّرَ كُلَّ كَلِمَةٍ.',
      'Astaṭīʿu an ukarrira kulla kalima.',
      'I can repeat every word.'
    ),
    options: [
      line('نَصُّ الْوَعْدِ', 'Naṣṣu l-waʿd', 'The wording of the promise'),
      line('وَقْتُ اللِّقَاءِ', 'Waqtu l-liqāʾ', 'The time of the meeting'),
      line('مَسَاحَةُ الْمَرْعَى', 'Misāḥatu l-marʿā', 'The area of the pasture'),
    ],
    sequence: [0, 1],
    outcome: 'One preserves words and the other remembers a time. Neither speaker gives an area.',
    further: [
      {
        who: 'The neighbour',
        prompt: 'What detail does the other witness remember?',
        speech: line(
          'كَانَ ذَلِكَ صَبَاحَ أَوَّلِ يَوْمٍ مَطِيرٍ.',
          'Kāna dhālika ṣabāḥa awwali yawmin maṭīr.',
          'It was the morning of the first rainy day.'
        ),
      },
    ],
  },
  'PET-CMP-6': {
    station: 2,
    title: 'Two tents and a slate',
    prompt: 'How many pupils live in Firyal’s tent?',
    speech: line(
      'نَحْنُ سِتَّةٌ وَمِنَّا ثَلَاثَةُ تَلَامِيذَ.',
      'Naḥnu sittatun wa-minnā thalāthatu talāmīdh.',
      'There are six of us, including three pupils.'
    ),
    options: ['num_5', 'num_3', 'num_2', 'num_6'],
    sequence: [1, 2, 0],
    outcome: 'Three pupils plus two pupils need five slates. The teacher has her own.',
    further: [
      {
        who: 'A second family',
        prompt: 'How many pupils live in the second tent?',
        speech: line(
          'فِي خَيْمَتِنَا تِلْمِيذَانِ وَمُعَلِّمَةٌ.',
          'Fī khaymatinā tilmīdhāni wa-muʿallima.',
          'Our tent has two pupils and one teacher.'
        ),
      },
      {
        who: 'The teacher',
        prompt: 'Enter the total number of slates for pupils in these two tents.',
        speech: line(
          'لِكُلِّ تِلْمِيذٍ لَوْحٌ وَاحِدٌ.',
          'Li-kulli tilmīdhin lawḥun wāḥid.',
          'One slate for each pupil.'
        ),
      },
    ],
  },
};
