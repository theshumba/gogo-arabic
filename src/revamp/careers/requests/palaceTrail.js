import { request, path, line, again } from './form.js';
export const palaceTrail = [
  request(
    'JOU-PAL-1',
    'Palace',
    33,
    'letter',
    'risala',
    0,
    'At the end of a year',
    'Raif',
    'Raif carries an answer to a family who applied for a place at school last winter. He has sent hundreds of letters. This is the first one he has seen arrive.',
    line(
      'مَضَتْ سَنَةٌ كَامِلَةٌ. مَاذَا أَقُولُ لَهُمْ؟',
      'Maḍat sanatun kāmila. Mādhā aqūlu lahum?',
      'A whole year has passed. What do I tell them?'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ نَبْدَأُ بِالْخَبَرِ؟',
        'Hal nabdaʾu bi-l-khabar?',
        'Shall we start with the news?'
      ),
      line(
        'نَعَمْ، لِبِنْتِهِمْ مَكَانٌ فِي الْمَدْرَسَةِ.',
        'Naʿam, li-bintihim makānun fi l-madrasa.',
        'Yes, there’s a place at school for their daughter.'
      ),
      line(
        'لِبِنْتِكُمْ مَكَانٌ فِي الْمَدْرَسَةِ.',
        'Li-bintikum makānun fi l-madrasa.',
        'There’s a place at school for your daughter.'
      ),
      line(
        'قَرَأَتِ الرِّسَالَةَ بِنَفْسِهَا.',
        'Qaraʾati r-risālata bi-nafsihā.',
        'She read the letter herself.'
      ),
      'Raif keeps a copy of the opening line. Back at his desk he moves good news to the top of the page.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَعْتَذِرُ عَنِ التَّأْخِيرِ؟',
        'Hal naʿtadhiru ʿani t-taʾkhīr?',
        'Shall we apologise for the delay?'
      ),
      line(
        'نَعَمْ، كَتَبُوا إِلَيْنَا ثَلَاثَ مَرَّاتٍ.',
        'Naʿam, katabū ilaynā thalātha marrāt.',
        'Yes, they wrote to us three times.'
      ),
      line(
        'نَعْتَذِرُ عَنْ طُولِ انْتِظَارِكُمْ.',
        'Naʿtadhiru ʿan ṭūli intiẓārikum.',
        'We’re sorry for the long wait.'
      ),
      line(
        'أَرَتْنِي أُمُّهَا دَفْتَرَ السَّنَةِ الْمَاضِيَةِ.',
        'Aratnī ummuhā daftara s-sanati l-māḍiya.',
        'Her mother showed me last year’s exercise book.'
      ),
      'The child has filled an exercise book at home while she waited. Raif asks the teacher to look at it when she starts.'
    ),
    again(
      24,
      2,
      'A teacher is writing to a family who waited several weeks for an answer. Ask how to acknowledge the wait.',
      line('تَأَخَّرْنَا فِي الرَّدِّ.', 'Taʾakhkharnā fi r-radd.', 'We were late replying.'),
      1,
      'The apology names the delay directly.'
    )
  ),
  request(
    'JOU-PAL-2',
    'Palace',
    23,
    'book',
    'palaceGalleryVowel',
    0,
    'One mark above the door',
    'Husayn',
    'Husayn held the ladder while you copied a high inscription. At the desk you read “books”. He reads “he wrote”. You turn the paper towards the light.',
    line(
      'قَرَأْتُ «كَتَبَ» وَقَرَأْتَ «كُتُبٌ». أَيُّنَا أَصَابَ؟',
      'Qaraʾtu “kataba” wa-qaraʾta “kutub”. Ayyunā aṣāb?',
      'I read “he wrote” and you read “books”. Which of us was right?'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ رَأَيْتَ حَرَكَةً فَوْقَ الْكَافِ؟',
        'Hal raʾayta ḥarakatan fawqa l-kāf?',
        'Did you see a vowel mark above the kāf?'
      ),
      line(
        'رَأَيْتُ خَطًّا صَغِيرًا، وَلَعَلَّهُ شَقٌّ.',
        'Raʾaytu khaṭṭan ṣaghīran, wa-laʿallahu shaqq.',
        'I saw a little stroke, but it may be a crack.'
      ),
      line(
        'لَا نَعْرِفُ حَرَكَةَ الْكَافِ.',
        'Lā naʿrifu ḥarakata l-kāf.',
        'We don’t know the vowel on the kāf.'
      ),
      line(
        'سَأَرْسُمُ الشَّقَّ فِي الْهَامِشِ.',
        'Sa-arsumu sh-shaqqa fi l-hāmish.',
        'I’ll draw the crack in the margin.'
      ),
      'A tiny zigzag in the margin keeps the uncertain stroke separate from the letters.'
    ),
    path(
      7,
      'share',
      line(
        'مَاذَا قَرَأْتَ بَعْدَ هَذِهِ الْكَلِمَةِ؟',
        'Mādhā qaraʾta baʿda hādhihi l-kalima?',
        'What did you read after this word?'
      ),
      line(
        'كَانَ هُنَاكَ اسْمٌ. لَمْ أَقْرَأْهُ كُلَّهُ.',
        'Kāna hunāka ism. Lam aqraʾhu kullah.',
        'There was a name. I couldn’t read all of it.'
      ),
      line(
        'نَحْتَاجُ إِلَى بَقِيَّةِ السَّطْرِ.',
        'Naḥtāju ilā baqiyyati s-saṭr.',
        'We need the rest of the line.'
      ),
      line(
        'سَنَعُودُ مَعَ النَّاسِخِ.',
        'Sanaʿūdu maʿa n-nāsikh.',
        'We’ll go back with the copyist.'
      ),
      'The copyist clips a blank strip to the page for the name. Both readings stay pencilled in.'
    ),
    again(
      25,
      4,
      'A translator wonders whether the first mark could be a scratch. Ask about the letter itself.',
      line(
        'لَا أَرَى أَوَّلَ الْكَلِمَةِ.',
        'Lā arā awwala l-kalima.',
        'I can’t see the start of the word.'
      ),
      0,
      'Ask about the vowel on the first letter.'
    )
  ),
  request(
    'JOU-PAL-3',
    'Palace',
    8,
    'leaf',
    'badhra',
    0,
    'The labels in Nashwa’s bag',
    'Nashwa',
    'At every gate Nashwa asked for a few seeds. Back at the palace all the labels have slipped off the packets. Three different colours of string offer a clue.',
    line(
      'عِنْدِي ثَلَاثَةُ أَكْيَاسٍ وَثَلَاثُ بِطَاقَاتٍ. أَيْنَ بُذُورُ الْبَصَلِ؟',
      'ʿIndī thalāthatu akyāsin wa-thalāthu biṭāqāt. Ayna budhūru l-baṣal?',
      'I have three bags and three labels. Where are the onion seeds?'
    ),
    path(
      1,
      'trade',
      line(
        'مَا لَوْنُ خَيْطِ كِيسِ الْبَصَلِ؟',
        'Mā lawnu khayṭi kīsi l-baṣal?',
        'What colour string was on the onion bag?'
      ),
      line(
        'قَالَ الْبُسْتَانِيُّ إِنَّهُ أَزْرَقُ.',
        'Qāla l-bustāniyyu innahu azraq.',
        'The gardener said it was blue.'
      ),
      line(
        'نُثَبِّتُ بِطَاقَةَ الْبَصَلِ بِالْخَيْطِ الْأَزْرَقِ.',
        'Nuthabbitu biṭāqata l-baṣali bi-l-khayṭi l-azraq.',
        'We attach the onion label with the blue string.'
      ),
      line(
        'هَذِهِ الْمَرَّةَ سَأَعْقِدُهُ مَرَّتَيْنِ.',
        'Hādhihi l-marrata sa-aʿqiduhu marratayn.',
        'This time I’ll knot it twice.'
      ),
      'Nashwa leaves a short piece of blue string beside the gardener’s name.'
    ),
    path(
      3,
      'share',
      line(
        'مِنْ أَيِّ بَابٍ أَخَذْنَا الْبَصَلَ؟',
        'Min ayyi bābin akhadhnā l-baṣal?',
        'Which gate did we get the onions from?'
      ),
      line(
        'مِنَ الْبَابِ الشَّرْقِيِّ. أَعْرِفُ صَاحِبَ الْبُسْتَانِ.',
        'Mina l-bābi sh-sharqī. Aʿrifu ṣāḥiba l-bustān.',
        'From the east gate. I know the owner of the garden.'
      ),
      line(
        'نَسْأَلُ صَاحِبَ الْبُسْتَانِ عَنِ الْكِيسِ.',
        'Nasʾalu ṣāḥiba l-bustāni ʿani l-kīs.',
        'We’ll ask the garden owner about the bag.'
      ),
      line('عَرَفَهُ مِنَ الْعُقْدَةِ.', 'ʿArafahu mina l-ʿuqda.', 'He recognised it by the knot.'),
      'The gardener shows you a loop in the blue knot. Nashwa writes the name of the gate on the reverse of the label.'
    ),
    again(
      41,
      4,
      'A storekeeper has bags from several gates. He keeps records by place.',
      line(
        'مِنْ أَيْنَ جَاءَ هَذَا الْكِيسُ؟',
        'Min ayna jāʾa hādha l-kīs?',
        'Where did this bag come from?'
      ),
      1,
      'A question about the gate gives a place of origin.'
    )
  ),
  request(
    'JOU-PAL-4',
    'Palace',
    39,
    'letter',
    'palaceArrivalPetition',
    0,
    'The bridge on the page',
    'Lina',
    'Until today Lina had only read the village’s petitions. She has now seen the bridge. The map shows a short crossing. From the nearest house the long way round takes half the morning.',
    line(
      'كَتَبْتُ أَنَّ الطَّرِيقَ قَصِيرٌ. أُرِيدُ تَغْيِيرَ الْجَوَابِ.',
      'Katabtu anna ṭ-ṭarīqa qaṣīr. Urīdu taghyīra l-jawāb.',
      'I wrote that the road was short. I want to change the reply.'
    ),
    path(
      7,
      'trade',
      line(
        'مِنْ أَيْنَ قِسْنَا الْمَسَافَةَ؟',
        'Min ayna qisnā l-masāfa?',
        'Where did we measure the distance from?'
      ),
      line(
        'مِنَ الْجِسْرِ نَفْسِهِ، بَعِيدًا عَنِ الْبُيُوتِ.',
        'Mina l-jisri nafsihi, baʿīdan ʿani l-buyūt.',
        'From the bridge itself, well away from the houses.'
      ),
      line(
        'نَقِيسُ الْمَسَافَةَ مِنْ أَوَّلِ بَيْتٍ.',
        'Naqīsu l-masāfata min awwali bayt.',
        'We measure the distance from the first house.'
      ),
      line(
        'سَأَرْسُمُ الطَّرِيقَ طَوِيلًا كَمَا رَأَيْنَاهُ.',
        'Sa-arsumu ṭ-ṭarīqa ṭawīlan kamā raʾaynāh.',
        'I’ll draw the road as long as we saw it.'
      ),
      'The revised map starts at a doorstep. Lina clips it to the petition before rewriting the reply.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَسْأَلُ أَهْلَ الْقَرْيَةِ عَنِ الْوَقْتِ؟',
        'Hal nasʾalu ahla l-qaryati ʿani l-waqt?',
        'Shall we ask the villagers about the time?'
      ),
      line(
        'نَعَمْ، فَهُمْ يَمْشُونَ هُنَا كُلَّ يَوْمٍ.',
        'Naʿam, fa-hum yamshūna hunā kulla yawm.',
        'Yes, they walk here every day.'
      ),
      line(
        'نَذْكُرُ وَقْتَ الْمَشْيِ فِي الْجَوَابِ.',
        'Nadhkuru waqta l-mashyi fi l-jawāb.',
        'We’ll mention the walking time in the reply.'
      ),
      line(
        'سَأَقْرَأُ عَلَيْهِمُ الْجَوَابَ قَبْلَ إِرْسَالِهِ.',
        'Sa-aqraʾu ʿalayhimu l-jawāba qabla irsālih.',
        'I’ll read them the answer before I send it.'
      ),
      'Two walkers add their times in the margin. Lina changes “short” to “most of a morning there and back”.'
    ),
    again(
      34,
      1,
      'Two surveyors recorded different lengths for the same road. Find out where they started.',
      line(
        'لِمَاذَا اخْتَلَفَ الْقِيَاسَانِ؟',
        'Limādhā ikhtalafa l-qiyāsān?',
        'Why were the two measurements different?'
      ),
      0,
      'Where a measurement begins can change the result.'
    )
  ),
  request(
    'JOU-PAL-5',
    'Palace',
    38,
    'road',
    'masafa',
    6,
    'As far as the first stone',
    'Sakina',
    'Sakina has looked at the first roadside marker from the palace window for months. Today you walk to it together. On the way back she stops to look at the window.',
    line(
      'كُنْتُ أَظُنُّ الْحَجَرَ قَرِيبًا. إِنَّهُ أَبْعَدُ مِمَّا يَبْدُو.',
      'Kuntu aẓunnu l-ḥajara qarīban. Innahu abʿadu mimmā yabdū.',
      'I thought the stone was close. It’s further than it looks.'
    ),
    path(
      3,
      'share',
      line(
        'أَيْنَ نَسْتَرِيحُ فِي طَرِيقِ الْعَوْدَةِ؟',
        'Ayna nastarīḥu fī ṭarīqi l-ʿawda?',
        'Where shall we rest on our way back?'
      ),
      line(
        'تَحْتَ الشَّجَرَةِ بَيْنَ الْحَجَرِ وَالْبَابِ.',
        'Taḥta sh-shajarati bayna l-ḥajari wa-l-bāb.',
        'Under the tree between the stone and the door.'
      ),
      line(
        'نَضَعُ مَقْعَدًا تَحْتَ الشَّجَرَةِ.',
        'Naḍaʿu maqʿadan taḥta sh-shajara.',
        'We’ll put a seat under the tree.'
      ),
      line(
        'سَأَجْلِسُ هُنَا غَدًا أَيْضًا.',
        'Sa-ajlisu hunā ghadan ayḍan.',
        'I’ll sit here tomorrow too.'
      ),
      'The steward moves a spare seat into the shade. Now the walk has a middle.'
    ),
    path(
      2,
      'trade',
      line(
        'كَيْفَ تَبْدُو النَّافِذَةُ مِنْ هُنَا؟',
        'Kayfa tabdū n-nāfidhatu min hunā?',
        'How does the window look from here?'
      ),
      line(
        'صَغِيرَةٌ جِدًّا، مِثْلَ نُقْطَةٍ.',
        'Ṣaghīratun jiddan, mithla nuqṭa.',
        'Very small, like a dot.'
      ),
      line(
        'تَبْدُو النَّافِذَةُ صَغِيرَةً مِنْ هُنَا.',
        'Tabdū n-nāfidhatu ṣaghīratan min hunā.',
        'The window looks small from here.'
      ),
      line(
        'سَأَرْسُمُهَا فِي طَرَفِ الصَّفْحَةِ.',
        'Sa-arsumuhā fī ṭarafi ṣ-ṣafḥa.',
        'I’ll draw it at the edge of the page.'
      ),
      'Sakina draws two views of the walk. Her window is a dot on one page and a frame on the next.'
    ),
    again(
      32,
      4,
      'A guide wants a pause before everyone heads home. Ask about a rest stop.',
      line('هَلْ نَتَوَقَّفُ قَلِيلًا؟', 'Hal natawaqqafu qalīlan?', 'Shall we stop for a while?'),
      0,
      'Rest belongs in the question about the return walk.'
    )
  ),
  request(
    'JOU-PAL-6',
    'Palace',
    41,
    'bench',
    'miftah',
    1,
    'The key without a door',
    'Hazim',
    'Every door in the palace opens with a key from Hazim’s ring. One key remains. It has a wooden tag and a small dark stain.',
    line(
      'جَرَّبْنَا كُلَّ بَابٍ. لِمَاذَا بَقِيَ هَذَا الْمِفْتَاحُ؟',
      'Jarrabnā kulla bāb. Limādhā baqiya hādha l-miftāḥ?',
      'We’ve tried every door. Why is this key left over?'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ فِي الْمَخْزَنِ دُرْجٌ مُغْلَقٌ؟',
        'Hal fi l-makhzani durjun mughlaq?',
        'Is there a locked drawer in the store?'
      ),
      line(
        'نَعَمْ، فِي مَكْتَبِ أَمِينِ الْمَخْزَنِ.',
        'Naʿam, fī maktabi amīni l-makhzan.',
        'Yes, in the storekeeper’s desk.'
      ),
      line(
        'نَسْأَلُ الْأَمِينَ عَنْ مِفْتَاحِ الدُّرْجِ.',
        'Nasʾalu l-amīna ʿan miftāḥi d-durj.',
        'We’ll ask the keeper about the drawer key.'
      ),
      line(
        'عَرَفَهُ حَالًا مِنَ الْخَشَبِ.',
        'ʿArafahu ḥālan mina l-khashab.',
        'He knew it at once from the wood.'
      ),
      'The drawer key gets its own hook by the desk. The storekeeper carves a matching tag.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ يَسْتَعْمِلُ الْحِبْرَ الْأَسْوَدَ؟',
        'Man yastaʿmilu l-ḥibra l-aswad?',
        'Who uses black ink?'
      ),
      line(
        'النَّاسِخُ. لَهُ صُنْدُوقٌ قَدِيمٌ هُنَا.',
        'An-nāsikh. Lahu ṣundūqun qadīmun hunā.',
        'The copyist. He keeps an old box here.'
      ),
      line(
        'نَعْرِضُ الْمِفْتَاحَ عَلَى النَّاسِخِ.',
        'Naʿriḍu l-miftāḥa ʿala n-nāsikh.',
        'We’ll show the key to the copyist.'
      ),
      line(
        'قَالَ إِنَّهُ مِفْتَاحُ صُنْدُوقِهِ.',
        'Qāla innahu miftāḥu ṣundūqih.',
        'He says it’s his box key.'
      ),
      'The copyist writes “box” on the old tag in the same black ink that made the stain.'
    ),
    again(
      23,
      7,
      'A scribe spots a stain on a borrowed pen. Ask who has used the black ink.',
      line('أَرَى بُقْعَةً سَوْدَاءَ.', 'Arā buqʿatan sawdāʾ.', 'I see a black mark.'),
      1,
      'The question about ink follows the colour of the stain.'
    )
  ),
];
export const palaceTrailStops = {
  'JOU-PAL-1': {
    station: 3,
    route: [3, 5],
    title: 'Two dates in the register',
    prompt: 'Enter the year of application, then the year of the reply.',
    speech: line(
      'قَدَّمُوا الطَّلَبَ فِي الْعَامِ الْمَاضِي، وَجَاءَ الْجَوَابُ هَذَا الْعَامَ.',
      'Qaddamū ṭ-ṭalaba fi l-ʿāmi l-māḍī, wa-jāʾa l-jawābu hādha l-ʿām.',
      'They applied last year and the answer came this year.'
    ),
    options: [
      line('هَذَا الْعَامَ', 'Hādha l-ʿām', 'This year'),
      line('الْعَامَ الْمَاضِيَ', 'Al-ʿāma l-māḍī', 'Last year'),
      line('الْعَامَ الْمُقْبِلَ', 'Al-ʿāma l-muqbil', 'Next year'),
    ],
    sequence: [1, 0],
    outcome: 'The application is a year older than the reply.',
  },
  'JOU-PAL-2': {
    station: 4,
    route: [4, 7],
    title: 'Keep both readings',
    prompt: 'Record the verb and then the plural noun.',
    speech: line(
      'نَكْتُبُ الْفِعْلَ أَوَّلًا وَنَضَعُ الِاسْمَ بَعْدَهُ.',
      'Naktubu l-fiʿla awwalan wa-naḍaʿu l-isma baʿdah.',
      'We’ll write the verb first and the noun after it.'
    ),
    options: [
      line('كُتُبٌ', 'Kutub', 'Books'),
      line('كَاتِبٌ', 'Kātib', 'Writer'),
      line('كَتَبَ', 'Kataba', 'He wrote'),
    ],
    sequence: [2, 0],
    outcome: 'The same three letters can carry two very different readings.',
  },
  'JOU-PAL-3': {
    station: 4,
    route: [4, 2],
    title: 'Tie the labels back',
    prompt: 'Choose the crop for the blue knot, then the red knot.',
    speech: line(
      'الْأَزْرَقُ لِلْبَصَلِ وَالْأَحْمَرُ لِلْجَزَرِ وَالْأَخْضَرُ لِلْفُولِ.',
      'Al-azraqu li-l-baṣali wa-l-aḥmaru li-l-jazari wa-l-akhḍaru li-l-fūl.',
      'Blue is for onions, red for carrots and green for beans.'
    ),
    options: ['basal', 'jazar', 'ful'],
    sequence: [0, 1],
    outcome: 'The gardener’s note restores two labels and leaves the beans with the green knot.',
  },
  'JOU-PAL-4': {
    station: 4,
    route: [4, 2],
    title: 'Replace the old map',
    prompt: 'Put the new starting point before the crossing.',
    speech: line(
      'مِنَ الْبَيْتِ إِلَى الْجِسْرِ، لَا مِنَ السُّوقِ.',
      'Mina l-bayti ila l-jisri, lā mina s-sūq.',
      'From the house to the bridge, not from the market.'
    ),
    options: ['suq', 'bayt', line('الْجِسْرُ', 'Al-jisr', 'The bridge')],
    sequence: [1, 2],
    outcome: 'The house is the start of the route the villagers asked about.',
  },
  'JOU-PAL-5': {
    station: 7,
    title: 'The changing view',
    prompt: 'Choose how far the stone seemed before the walk, then how it felt on foot.',
    speech: line(
      'مِنَ النَّافِذَةِ قَرِيبٌ، وَمِنَ الْبَابِ بَعِيدٌ.',
      'Mina n-nāfidhati qarīb, wa-mina l-bābi baʿīd.',
      'Close from the window, far from the door.'
    ),
    options: ['qareeb', 'baeed'],
    sequence: [0, 1],
    outcome: 'It looked close until Sakina tried the walk herself.',
  },
  'JOU-PAL-6': {
    station: 2,
    title: 'The wooden tag',
    prompt: 'Copy the object on the ring, then the material of the tag.',
    speech: line(
      'مِفْتَاحٌ مِنَ الْحَدِيدِ وَبِطَاقَةٌ مِنَ الْخَشَبِ.',
      'Miftāḥun mina l-ḥadīdi wa-biṭāqatun mina l-khashab.',
      'An iron key and a wooden tag.'
    ),
    options: ['khashab', 'hadid', 'miftah'],
    sequence: [2, 0],
    outcome: 'The key is iron. The tag is wood.',
  },
};
