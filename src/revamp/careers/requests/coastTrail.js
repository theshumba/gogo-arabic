import { request, path, line, again } from './form.js';
export const coastTrail = [
  request(
    'JOU-CST-1',
    'Coast',
    29,
    'road',
    'sahil',
    0,
    'What the tide covered',
    'Mays',
    'From the landing you can see the path between the little islands. It was clear earlier. On the return the tide has covered it.',
    line(
      'غَطَّى الْمَاءُ الطَّرِيقَ الَّذِي جِئْنَا مِنْهُ. لَا نَسْتَطِيعُ الْعَوْدَةَ مَشْيًا.',
      'Ghaṭṭa l-māʾu ṭ-ṭarīqa lladhī jiʾnā minh. Lā nastaṭīʿu l-ʿawdata mashyan.',
      'The water covered the way we came. We can’t walk back.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ نَنْتَظِرُ فِي الْمَحَطَّةِ؟',
        'Hal nantaẓiru fi l-maḥaṭṭa?',
        'Shall we wait at the station?'
      ),
      line(
        'نَعَمْ، حَتَّى يَفْتَحُوا الطَّرِيقَ مِنْ جَدِيدٍ.',
        'Naʿam, ḥattā yaftaḥu ṭ-ṭarīqa min jadīd.',
        'Yes, until they open the path again.'
      ),
      line(
        'نَنْتَظِرُ فَتْحَ الطَّرِيقِ.',
        'Nantaẓiru fatḥa ṭ-ṭarīq.',
        'We’ll wait for the path to open.'
      ),
      line(
        'لَدَيَّ وَقْتٌ لِأَكْتُبَ مَا رَأَيْنَاهُ.',
        'Ladayya waqtun li-aktuba mā raʾaynāh.',
        'I’ve got time to write about what we saw.'
      ),
      'Mays fills a page at the landing. The walking party waits for the crossing to reopen.'
    ),
    path(
      3,
      'share',
      line('مَتَى تَصِلُ الْعَبَّارَةُ؟', 'Matā taṣilu l-ʿabbāra?', 'When does the ferry arrive?'),
      line(
        'تَصِلُ بَعْدَ سَاعَةٍ. عِنْدَنَا تَذْكِرَتَانِ.',
        'Taṣilu baʿda sāʿa. ʿIndanā tadhkiratān.',
        'In an hour. We’ve got two tickets.'
      ),
      line(
        'سَنَعُودُ عَلَى مَتْنِ الْعَبَّارَةِ.',
        'Sanaʿūdu ʿalā matni l-ʿabbāra.',
        'We’ll come back on the ferry.'
      ),
      line(
        'أُفَضِّلُ مَقْعَدًا بِجَانِبِ النَّافِذَةِ.',
        'Ufaḍḍilu maqʿadan bi-jānibi n-nāfidha.',
        'I’d prefer a window seat.'
      ),
      'The pilot saves two places by the window. Mays can see the little islands all the way home.'
    ),
    again(
      28,
      6,
      'A visitor wants to know when to meet a passenger at the dock. Ask for the arrival time.',
      line(
        'سَتَصِلُ أُمِّي بِالْعَبَّارَةِ.',
        'Sataṣilu ummī bi-l-ʿabbāra.',
        'My mother is arriving by ferry.'
      ),
      1,
      'The question beginning with “when” asks for a time.'
    )
  ),
  request(
    'JOU-CST-2',
    'Coast',
    33,
    'cart',
    'ism',
    0,
    'One parcel left',
    'Alya',
    'Hani sent you out with Alya to make his morning deliveries. She has called every name on the list. A parcel remains.',
    line(
      'نَادَيْتُ كُلَّ الْأَسْمَاءِ. لِمَنْ هَذَا الطَّرْدُ الْأَخِيرُ؟',
      'Nādaytu kulla l-asmāʾ. Li-man hādhā ṭ-ṭardu l-akhīr?',
      'I called every name. Who’s this last parcel for?'
    ),
    path(
      1,
      'trade',
      line(
        'هَلْ تَكَرَّرَ اسْمٌ فِي الْقَائِمَةِ؟',
        'Hal takarrara smun fi l-qāʾima?',
        'Does any name occur twice on the list?'
      ),
      line(
        'اسْمُ هَانِي مَكْتُوبٌ فِي الْأَوَّلِ وَالْآخِرِ.',
        'Ismu Hānī maktūbun fi l-awwali wa-l-ākhir.',
        'Hani’s name is at the start and the end.'
      ),
      line(
        'الطَّرْدُ الْأَخِيرُ لِهَانِي نَفْسِهِ.',
        'Aṭ-ṭardu l-akhīru li-Hānī nafsih.',
        'The last parcel is for Hani himself.'
      ),
      line(
        'كُنْتُ أَظُنُّهُ تَوْقِيعَهُ!',
        'Kuntu aẓunnuhu tawqīʿah!',
        'I thought it was his signature!'
      ),
      'Hani’s parcel goes back to the stall. Alya puts a box around the recipient’s name.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ سَمِعَ الْجَمِيعُ النِّدَاءَ؟',
        'Hal samiʿa l-jamīʿu n-nidāʾ?',
        'Did everyone hear the call?'
      ),
      line(
        'لَمْ يَخْرُجْ صَاحِبُ الْبَيْتِ الْأَخِيرِ.',
        'Lam yakhruj ṣāḥibu l-bayti l-akhīr.',
        'The owner of the last house didn’t come out.'
      ),
      line(
        'نُعِيدُ الطَّرْدَ إِلَى الدُّكَّانِ.',
        'Nuʿīdu ṭ-ṭarda ila d-dukkān.',
        'We’ll return the parcel to the shop.'
      ),
      line(
        'سَأَتْرُكُ لَهُ خَبَرًا عِنْدَ الْبَابِ.',
        'Sa-atruku lahu khabaran ʿinda l-bāb.',
        'I’ll leave word for him at the door.'
      ),
      'The storekeeper keeps the parcel on the collection shelf. Alya leaves the pickup time at the door.'
    ),
    again(
      41,
      4,
      'Two tickets have the same customer name. Ask whether the name repeats on the original list.',
      line(
        'عِنْدِي بِطَاقَتَانِ وَعَلَيْهِمَا اسْمٌ وَاحِدٌ.',
        'ʿIndī biṭāqatāni wa-ʿalayhimā smun wāḥid.',
        'I have two cards with the same name.'
      ),
      0,
      'A repeated name is different from a missing reply to a call.'
    )
  ),
  request(
    'JOU-CST-3',
    'Coast',
    30,
    'leaf',
    'shajara',
    0,
    'Which tree stays',
    'Bilal',
    'Bilal sees a boat in every tree along the shore. He walks past the largest one without a word. On the way back you ask him why.',
    line(
      'أَرَى قَارِبًا فِي كُلِّ شَجَرَةٍ إِلَّا هَذِهِ.',
      'Arā qāriban fī kulli shajaratin illā hādhih.',
      'I see a boat in every tree except this one.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ يَسْتَرِيحُ فِي ظِلِّهَا؟',
        'Man yastarīḥu fī ẓillihā?',
        'Who rests in its shade?'
      ),
      line(
        'الصَّيَّادُونَ وَأَوْلَادُهُمْ بَعْدَ الظُّهْرِ.',
        'Aṣ-ṣayyādūna wa-awlāduhum baʿda ẓ-ẓuhr.',
        'The fishers and their children after noon.'
      ),
      line(
        'نَتْرُكُ الشَّجَرَةَ لِظِلِّهَا.',
        'Natruku sh-shajarata li-ẓillihā.',
        'We’ll keep the tree for its shade.'
      ),
      line(
        'أُرِيدُ أَنْ يَسْتَرِيحَ ابْنِي هُنَاكَ أَيْضًا.',
        'Urīdu an yastarīḥa bnī hunāka ayḍan.',
        'I’d like my son to rest there too.'
      ),
      'The gardener marks the tree as a resting place. The boat plan uses timber from the store.'
    ),
    path(
      2,
      'trade',
      line(
        'مَاذَا تَرَى فِي جِذْعِهَا؟',
        'Mādhā tarā fī jidhʿihā?',
        'What do you see in its trunk?'
      ),
      line(
        'فَجْوَةً كَبِيرَةً. الْحَجْمُ وَحْدَهُ لَا يَكْفِي.',
        'Fajwatan kabīra. Al-ḥajmu waḥdahu lā yakfī.',
        'A large hollow. Size alone isn’t enough.'
      ),
      line('هَذَا الْجِذْعُ أَجْوَفُ.', 'Hādhā l-jidhʿu ajwaf.', 'This trunk is hollow.'),
      line(
        'سَنَأْخُذُ الْخَشَبَ مِنَ الْمَخْزَنِ.',
        'Sanaʾkhudhu l-khashaba mina l-makhzan.',
        'We’ll get wood from the store.'
      ),
      'Bilal circles the hollow in his drawing. The big tree stays by the shore.'
    ),
    again(
      8,
      4,
      'A gardener wants to know who uses a tree at lunchtime. Ask about the shade.',
      line(
        'أَجِدُ مَقَاعِدَ تَحْتَ الشَّجَرَةِ كُلَّ يَوْمٍ.',
        'Ajidu maqāʿida taḥta sh-shajarati kulla yawm.',
        'I find seats under the tree every day.'
      ),
      0,
      'A question about people rather than the trunk will tell you who uses this spot.'
    )
  ),
  request(
    'JOU-CST-4',
    'Coast',
    4,
    'net',
    'shati',
    0,
    'A pocket full of sentences',
    'Layla',
    'One thing for each pocket, Layla says. At the fish stall she lays out a stone, a cork and a strand of blue thread. You lend her your third pocket.',
    line(
      'وَجَدْتُ هَذِهِ الْأَشْيَاءَ عَلَى الشَّاطِئِ. لِكُلِّ شَيْءٍ جُمْلَةٌ.',
      'Wajadtu hādhihi l-ashyāʾa ʿala sh-shāṭiʾ. Li-kulli shayʾin jumla.',
      'I found these things on the beach. One sentence for each.'
    ),
    path(
      4,
      'trade',
      line('مَا لَوْنُ الْخَيْطِ؟', 'Mā lawnu l-khayṭ?', 'What colour is the thread?'),
      line(
        'هُوَ أَزْرَقُ كَلَوْنِ الْبَحْرِ.',
        'Huwa azraqu ka-lawni l-baḥr.',
        'It’s blue like the sea.'
      ),
      line(
        'الْخَيْطُ أَزْرَقُ مِثْلَ الْبَحْرِ.',
        'Al-khayṭu azraqu mithla l-baḥr.',
        'The thread is blue like the sea.'
      ),
      line(
        'سَأَرْبِطُ بِهِ دَفْتَرِي.',
        'Sa-arbiṭu bihi daftarī.',
        'I’ll tie my notebook with it.'
      ),
      'Layla winds the thread twice around her book. You can spot it all the way down the quay.'
    ),
    path(
      3,
      'share',
      line('مَا شَكْلُ الْحَجَرِ؟', 'Mā shaklu l-ḥajar?', 'What shape is the stone?'),
      line(
        'يُشْبِهُ جَزِيرَةً صَغِيرَةً.',
        'Yushbihu jazīratan ṣaghīra.',
        'It looks like a little island.'
      ),
      line(
        'هَذَا الْحَجَرُ عَلَى شَكْلِ جَزِيرَةٍ.',
        'Hādhā l-ḥajaru ʿalā shakli jazīra.',
        'This stone is shaped like an island.'
      ),
      line(
        'هُنَا مِينَاءٌ صَغِيرٌ أَيْضًا!',
        'Hunā mīnāʾun ṣaghīrun ayḍan!',
        'There’s even a little harbour here!'
      ),
      'She outlines the stone on the page and lets you draw a tiny boat in the notch.'
    ),
    again(
      27,
      2,
      'An illustrator draws in black ink. Ask for the outline she needs.',
      line(
        'أَحْتَاجُ إِلَى رَسْمِ الْحَجَرِ.',
        'Aḥtāju ilā rasmi l-ḥajar.',
        'I need to draw the stone.'
      ),
      1,
      'The question about shape lets her trace the stone.'
    )
  ),
  request(
    'JOU-CST-5',
    'Coast',
    13,
    'road',
    'manara',
    4,
    'The lamp after dusk',
    'Usama',
    'Usama has walked to the lighthouse with you every evening this week. In the dark on the way back he asks you to name each place by its sound.',
    line(
      'نَرَى ضَوْءَ الْمَنَارَةِ. مَاذَا نَسْمَعُ؟',
      'Narā ḍawʾa l-manāra. Mādhā nasmaʿ?',
      'We can see the light of the lighthouse. What can we hear?'
    ),
    path(
      7,
      'trade',
      line(
        'هَلْ هَذَا صَوْتُ الرِّيحِ؟',
        'Hal hādhā ṣawtu r-rīḥ?',
        'Is that the sound of the wind?'
      ),
      line(
        'لَا، هَذَا صَوْتُ الْمَوْجِ تَحْتَ الرَّصِيفِ.',
        'Lā, hādhā ṣawtu l-mawji taḥta r-raṣīf.',
        'No, that’s the sound of waves under the pier.'
      ),
      line(
        'نَسْمَعُ الْمَوْجَ عِنْدَ الرَّصِيفِ.',
        'Nasmaʿu l-mawja ʿinda r-raṣīf.',
        'We hear the waves at the pier.'
      ),
      line(
        'الْآنَ أَسْمَعُ الرِّيحَ فَوْقَنَا.',
        'Al-āna asmaʿu r-rīḥa fawqanā.',
        'Now I can hear the wind above us.'
      ),
      'A line below the pier means waves. A line above it tells Usama where the wind caught the awning.'
    ),
    path(
      6,
      'share',
      line(
        'أَيْنَ صَوْتُ الْأَكْوَابِ؟',
        'Ayna ṣawtu l-akwāb?',
        'Where is the sound of cups coming from?'
      ),
      line(
        'مِنْ بَيْتِ خَالَتِي عِنْدَ آخِرِ الطَّرِيقِ.',
        'Min bayti khālatī ʿinda ākhiri ṭ-ṭarīq.',
        'From my aunt’s house at the end of the road.'
      ),
      line(
        'فِي آخِرِ الطَّرِيقِ شَايٌ سَاخِنٌ.',
        'Fī ākhiri ṭ-ṭarīqi shāyun sākhin.',
        'There’s hot tea at the end of the road.'
      ),
      line('وَكُوبٌ لَكَ أَيْضًا.', 'Wa-kūbun laka ayḍan.', 'And a cup for you too.'),
      'The last mark on your evening route is a cup. Usama’s aunt gives you both a seat.'
    ),
    again(
      3,
      1,
      'The host has put the tea down somewhere near the door. Follow the cups.',
      line('هَلْ سَمِعْتَ شَيْئًا؟', 'Hal samiʿta shayʾan?', 'Did you hear anything?'),
      1,
      'Asking about the cups locates the tea.'
    )
  ),
  request(
    'JOU-CST-6',
    'Coast',
    33,
    'letter',
    'rubban',
    5,
    'For whoever asks',
    'Captain Safiya',
    'You leave the ship at the headland. Captain Safiya has a message for the town but no particular person in mind. On foot, there’s time to decide how it travels.',
    line(
      'سَنَرْجِعُ يَوْمَ الْجُمُعَةِ. هَلْ تَنْقُلُ هَذَا الْخَبَرَ؟',
      'Sanarjiʿu yawma l-jumuʿa. Hal tanqulu hādhā l-khabar?',
      'We’ll return on Friday. Will you pass the news on?'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ أَكْتُبُهُ عِنْدَ الْمِينَاءِ؟',
        'Hal aktubuhu ʿinda l-mīnāʾ?',
        'Shall I write it at the port?'
      ),
      line(
        'نَعَمْ، عَلَى اللَّوْحَةِ قُرْبَ الْبَابِ.',
        'Naʿam, ʿala l-lawḥati qurba l-bāb.',
        'Yes, on the board near the door.'
      ),
      line(
        'تَعُودُ السَّفِينَةُ يَوْمَ الْجُمُعَةِ.',
        'Taʿūdu s-safīnatu yawma l-jumuʿa.',
        'The ship returns on Friday.'
      ),
      line(
        'اُتْرُكْ مَكَانًا لِلسَّاعَةِ.',
        'Utruk makānan li-s-sāʿa.',
        'Leave room for the time.'
      ),
      'The notice has a space for the hour. Safiya can fill it in when she knows.'
    ),
    path(
      3,
      'share',
      line('لِمَنْ أَقُولُ ذَلِكَ؟', 'Li-man aqūlu dhālik?', 'Whom shall I tell?'),
      line(
        'لِكُلِّ مَنْ يَسْأَلُ عَنَّا.',
        'Li-kulli man yasʾalu ʿannā.',
        'Anyone who asks about us.'
      ),
      line(
        'أُخْبِرُ مَنْ يَسْأَلُ عَنِ السَّفِينَةِ.',
        'Ukhbiru man yasʾalu ʿani s-safīna.',
        'I’ll tell whoever asks about the ship.'
      ),
      line('سَتَسْأَلُ أُمِّي أَوَّلًا.', 'Satasʾalu ummī awwalan.', 'My mother will ask first.'),
      'You stop for tea at the harbour house. Safiya’s mother is indeed the first person to ask.'
    ),
    again(
      23,
      4,
      'The scribe has chalk in his pocket. Ask whether to put the message in writing.',
      line('لَدَيَّ خَبَرٌ لِلنَّاسِ.', 'Ladayya khabarun li-n-nās.', 'I have news for everyone.'),
      0,
      'The question with “write” suggests a public notice.'
    )
  ),
];
export const coastTrailStops = {
  'JOU-CST-1': {
    station: 1,
    route: [1, 6],
    title: 'Two views',
    prompt: 'Choose the path earlier and the path now.',
    speech: line(
      'كَانَ الطَّرِيقُ ظَاهِرًا ثُمَّ غَطَّاهُ الْمَاءُ.',
      'Kāna ṭ-ṭarīqu ẓāhiran thumma ghaṭṭāhu l-māʾ.',
      'The path was visible and then the water covered it.'
    ),
    options: [
      line('ظَاهِرٌ', 'Ẓāhir', 'Visible'),
      line('مَغْمُورٌ بِالْمَاءِ', 'Maghmūrun bi-l-māʾ', 'Under water'),
    ],
    sequence: [0, 1],
    outcome:
      'The path changed with the tide. Both choices keep the party at the station until they can leave.',
  },
  'JOU-CST-2': {
    station: 4,
    route: [4, 6],
    title: 'Alya’s list',
    prompt: 'Name the first and last people she called.',
    speech: line(
      'هَانِي، ثُمَّ مَرْيَمُ، ثُمَّ سَعِيدٌ.',
      'Hānī, thumma Maryam, thumma Saʿīd.',
      'Hani, then Maryam, then Saeed.'
    ),
    options: [
      line('مَرْيَمُ', 'Maryam', 'Maryam'),
      line('هَانِي', 'Hānī', 'Hani'),
      line('سَعِيدٌ', 'Saʿīd', 'Saeed'),
    ],
    sequence: [1, 2],
    outcome: 'Alya called Hani first. Saeed was the last name she called.',
  },
  'JOU-CST-3': {
    station: 1,
    title: 'The order slip',
    prompt: 'Choose the source of wood Bilal agrees to use.',
    speech: line(
      'سَنَتْرُكُ الشَّجَرَةَ فِي مَكَانِهَا.',
      'Sanatruku sh-shajarata fī makānihā.',
      'We’ll leave the tree where it stands.'
    ),
    options: ['shajara', 'makhzan', 'sahil'],
    sequence: [1],
    outcome: 'The old tree stays by the shore. The store supplies the wood.',
  },
  'JOU-CST-4': {
    station: 3,
    route: [3, 4],
    title: 'Empty the pockets',
    prompt: 'Label the first and last find, in order.',
    speech: line(
      'أَوَّلًا الْحَجَرُ، ثُمَّ السَّدَّادَةُ، وَأَخِيرًا الْخَيْطُ.',
      'Awwalan al-ḥajaru, thumma s-saddādatu, wa-akhīran al-khayṭ.',
      'First the stone, then the cork and finally the thread.'
    ),
    options: [
      'khayt',
      line('السَّدَّادَةُ', 'As-saddāda', 'The cork'),
      line('الْحَجَرُ', 'Al-ḥajar', 'The stone'),
    ],
    sequence: [2, 0],
    outcome: 'The cork goes back to the fish stall between the two labels.',
  },
  'JOU-CST-5': {
    station: 5,
    route: [5, 6],
    title: 'Two landmarks in words',
    prompt: 'Put the places in walking order. You need no sound.',
    speech: line(
      'مَرَرْنَا بِالرَّصِيفِ قَبْلَ الْبَيْتِ.',
      'Mararnā bi-r-raṣīfi qabla l-bayt.',
      'We passed the pier before the house.'
    ),
    options: ['bayt', 'rasif', 'sahil'],
    sequence: [1, 0],
    outcome: 'The pier is first. The house comes at the end of the road.',
  },
  'JOU-CST-6': {
    station: 4,
    title: 'An unscheduled hour',
    prompt: 'Choose only the time the captain confirmed.',
    speech: line(
      'نَعْرِفُ الْيَوْمَ وَلَا نَعْرِفُ السَّاعَةَ.',
      'Naʿrifu l-yawma wa-lā naʿrifu s-sāʿa.',
      'We know the day but we don’t know the hour.'
    ),
    options: [
      line('عِنْدَ الْفَجْرِ', 'ʿInda l-fajr', 'At dawn'),
      line('عِنْدَ الظُّهْرِ', 'ʿInda ẓ-ẓuhr', 'At noon'),
      line('يَوْمَ الْجُمُعَةِ', 'Yawma l-jumuʿa', 'On Friday'),
    ],
    sequence: [2],
    outcome: 'Leave the hour open until the captain confirms it.',
  },
};
