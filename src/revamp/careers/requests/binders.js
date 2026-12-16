import { request, path, line, again } from './form.js';
export const binders = [
  request(
    'WRK-BIN-2',
    'Library',
    21,
    'book',
    'kitab',
    4,
    'The missing middle',
    'Salwa',
    'At the centre of a much-loved book the page numbers start again. The paper changes colour. Salwa has always thought this was one long story.',
    line(
      'هَذَا كِتَابِي مُنْذُ طُفُولَتِي. لِمَاذَا تَنْظُرُ إِلَى الْوَسَطِ؟',
      'Hādhā kitābī mundhu ṭufūlatī. Limādhā tanẓuru ila l-wasaṭ?',
      'This has been my book since childhood. Why are you looking at the middle?'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تَوَدِّينَ مَعْرِفَةَ مَا وَجَدْتُ؟',
        'Hal tawaddīna maʿrifata mā wajadt?',
        'Would you like to know what I found?'
      ),
      line(
        'نَعَمْ، وَلَكِنْ لَا تُغَيِّرْ تَرْتِيبَ الْأَوْرَاقِ.',
        'Naʿam, wa-lākin lā tughayyir tartība l-awrāq.',
        'Yes, but please don’t change the order of the pages.'
      ),
      line(
        'هُنَا نِصْفَانِ مِنْ كِتَابَيْنِ مُخْتَلِفَيْنِ.',
        'Hunā niṣfāni min kitābayni mukhtalifayn.',
        'Here are two halves from different books.'
      ),
      line(
        'سَأَبْحَثُ عَنِ النِّصْفَيْنِ الْآخَرَيْنِ.',
        'Sa-abḥathu ʿani n-niṣfayni l-ākharayn.',
        'I’ll look for the other two halves.'
      ),
      'The librarian starts a search under two titles. Salwa keeps her familiar order intact.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ أَضَعُ عَلَامَةً عِنْدَ بِدَايَةِ الْجُزْءِ الثَّانِي؟',
        'Hal aḍaʿu ʿalāmatan ʿinda bidāyati l-juzʾi th-thānī?',
        'Shall I mark the start of the second part?'
      ),
      line(
        'نَعَمْ. سَأَقْرَأُهُ مِنْ هُنَا لِأَفْهَمَ سَبَبَ الِاخْتِلَافِ.',
        'Naʿam. Sa-aqraʾuhu min hunā li-afhama sababa l-ikhtilāf.',
        'Yes. I’ll read from here to understand the difference.'
      ),
      line(
        'هُنَا يَبْدَأُ التَّرْقِيمُ مِنْ جَدِيدٍ.',
        'Hunā yabdaʾu t-tarqīmu min jadīd.',
        'The numbering starts again here.'
      ),
      line(
        'سَأَقْرَأُ الْعُنْوَانَيْنِ بِنَفْسِي.',
        'Sa-aqraʾu l-ʿunwānayni bi-nafsī.',
        'I’ll read both titles myself.'
      ),
      'A removable paper tab marks the seam. Salwa takes her book to the window to compare the two titles.'
    ),
    again(
      22,
      1,
      'A reader asked you to look for the end of an old story. Ask her whether she wants to hear your discovery.',
      line(
        'لَا أَدْرِي إِنْ كُنْتُ أُرِيدُ مَعْرِفَةَ النِّهَايَةِ.',
        'Lā adrī in kuntu urīdu maʿrifata n-nihāya.',
        'I don’t know if I want to know the ending.'
      ),
      0,
      'Let the reader decide how much she wants to hear.'
    )
  ),
  request(
    'WRK-BIN-3',
    'Library',
    21,
    'book',
    'miftah',
    2,
    'A closed diary',
    'Kamil',
    'A locked diary lies in a cloth wrap. The key is lost. Kamil keeps one hand on the cover as he speaks.',
    line(
      'ضَاعَ مِفْتَاحُ دَفْتَرِي. لَا أُرِيدُ أَنْ يَقْرَأَ أَحَدٌ مَا فِيهِ.',
      'Ḍāʿa miftāḥu daftarī. Lā urīdu an yaqraʾa aḥadun mā fīh.',
      'I’ve lost the key to my diary. I don’t want anyone to read what’s in it.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تُرِيدُ أَنْ تَبْقَى مَعَهُ؟',
        'Hal turīdu an tabqā maʿah?',
        'Would you like to stay with it?'
      ),
      line(
        'نَعَمْ. سَأَحْمِلُهُ بِنَفْسِي إِلَى صَاحِبِ الدُّكَّانِ.',
        'Naʿam. Sa-aḥmiluhu bi-nafsī ilā ṣāḥibi d-dukkān.',
        'Yes. I’ll carry it to the shopkeeper myself.'
      ),
      line(
        'سَنَحْجِزُ لَكَ مَوْعِدًا خَاصًّا.',
        'Sanaḥjizu laka mawʿidan khāṣṣan.',
        'We’ll book a private appointment for you.'
      ),
      line(
        'هَذَا كُلُّ مَا كُنْتُ أَرْجُوهُ.',
        'Hādhā kullu mā kuntu arjūh.',
        'That’s all I hoped for.'
      ),
      'The repairer reserves the quiet hour. The diary stays with Kamil.'
    ),
    path(
      1,
      'trade',
      line(
        'هَلْ نَتْرُكُهُ مُغْلَقًا الْآنَ؟',
        'Hal natrukuhu mughlaqan al-ān?',
        'Shall we leave it closed for now?'
      ),
      line(
        'نَعَمْ، وَأَحْتَاجُ إِلَى شَيْءٍ أَكْتُبُ فِيهِ الْيَوْمَ.',
        'Naʿam, wa-aḥtāju ilā shayʾin aktubu fīhi l-yawm.',
        'Yes. I need something to write in today.'
      ),
      line(
        'هَذَا دَفْتَرٌ صَغِيرٌ مُؤَقَّتٌ.',
        'Hādhā daftarun ṣaghīrun muʾaqqat.',
        'Here’s a small temporary notebook.'
      ),
      line(
        'سَأَنْقُلُ الصَّفَحَاتِ بَعْدَ أَنْ أَجِدَ الْمِفْتَاحَ.',
        'Sa-anqulu ṣ-ṣafaḥāti baʿda an ajida l-miftāḥ.',
        'I’ll transfer the pages after I find the key.'
      ),
      'A loose gathering fits inside the cloth wrap. No one asks what was written in the locked diary.'
    ),
    again(
      20,
      6,
      'Someone is leaving a family clock for repair. He says it has never been out of his sight. Offer to let him stay.',
      line(
        'هَذَا الْمُنَبِّهُ لِوَالِدِي. لَا أُحِبُّ أَنْ أَتْرُكَهُ هُنَا.',
        'Hādhā l-munabbihu li-wālidī. Lā uḥibbu an atrukahu hunā.',
        'This alarm clock belongs to my father. I don’t like leaving it here.'
      ),
      0,
      'The object has changed. The concern about leaving it is the same.'
    )
  ),
  request(
    'WRK-BIN-4',
    'Library',
    21,
    'book',
    'maa',
    1,
    'On the boat',
    'Nadir',
    'The order says “for a wet place”. The sailor has included a corner torn from his last notebook. The ink has nearly disappeared.',
    line(
      'أَكْتُبُ عَلَى ظَهْرِ الْقَارِبِ. كُلَّمَا عُدْتُ وَجَدْتُ الْوَرَقَ مُبَلَّلًا.',
      'Aktubu ʿalā ẓahri l-qārib. Kullamā ʿudtu wajadtu l-waraqa muballalan.',
      'I write on deck. Every time I get back the paper is wet.'
    ),
    path(
      2,
      'trade',
      line(
        'أَهِيَ قَطَرَاتٌ أَمْ مَوْجَةٌ كَامِلَةٌ؟',
        'A-hiya qaṭarātun am mawjatun kāmila?',
        'Is it a few drops or a whole wave?'
      ),
      line(
        'قَطَرَاتٌ عَلَى أَطْرَافِ الصَّفَحَاتِ.',
        'Qaṭarātun ʿalā aṭrāfi ṣ-ṣafaḥāt.',
        'Drops along the edges of the pages.'
      ),
      line(
        'نَتْرُكُ هَامِشًا وَاسِعًا حَوْلَ الْكِتَابَةِ.',
        'Natruku hāmishan wāsiʿan ḥawla l-kitāba.',
        'We’ll leave a wide margin around the writing.'
      ),
      line(
        'سَأَكْتُبُ فِي الْوَسَطِ هَذِهِ الْمَرَّةَ.',
        'Sa-aktubu fi l-wasaṭi hādhihi l-marra.',
        'I’ll write in the middle this time.'
      ),
      'The first sheet has a generous border. Nadir tests the space with a long place name.'
    ),
    path(
      3,
      'share',
      line(
        'أَيْنَ تَضَعُ الدَّفْتَرَ بَعْدَ الْكِتَابَةِ؟',
        'Ayna taḍaʿu d-daftara baʿda l-kitāba?',
        'Where do you put the notebook after writing?'
      ),
      line(
        'عَلَى مَقْعَدٍ. أَحْيَانًا تُغَطِّيهِ الْمَوْجَةُ كُلَّهُ.',
        'ʿAlā maqʿad. Aḥyānan tughaṭṭīhi l-mawjatu kullah.',
        'On a seat. Sometimes a wave covers it completely.'
      ),
      line(
        'يَحْتَاجُ الدَّفْتَرُ إِلَى كِيسٍ مُحْكَمٍ.',
        'Yaḥtāju d-daftaru ilā kīsin muḥkam.',
        'The notebook needs a bag that closes tightly.'
      ),
      line(
        'سَأَطْلُبُ كِيسًا مِنْ صَانِعِ الْأَشْرِعَةِ.',
        'Sa-aṭlubu kīsan min ṣāniʿi l-ashriʿa.',
        'I’ll ask the sail maker for a bag.'
      ),
      'A book-sized pattern goes to the sail maker. Nadir leaves the old sheet as a reminder to test the bag first.'
    ),
    again(
      29,
      4,
      'A sail maker is judging how much water reaches a seat. Ask about the amount.',
      line(
        'يَصِلُ مَاءُ الْبَحْرِ إِلَى هَذَا الْمَقْعَدِ.',
        'Yaṣilu māʾu l-baḥri ilā hādhā l-maqʿad.',
        'Sea water reaches this seat.'
      ),
      0,
      'The choice between drops and a wave gives an idea of how wet the seat gets.'
    )
  ),
  request(
    'WRK-BIN-5',
    'Library',
    21,
    'book',
    'tartib',
    5,
    'Start at the end',
    'Ilyas',
    'Someone has numbered the pages in pencil. The owner wants his stories exactly as he left them. He turns to the last page first.',
    line(
      'لَا تُرَتِّبِ الصَّفَحَاتِ حَسَبَ الْأَرْقَامِ. لِي تَرْتِيبٌ آخَرُ.',
      'Lā turattibi ṣ-ṣafaḥāti ḥasaba l-arqām. Lī tartībun ākhar.',
      'Don’t arrange the pages by number. I have another order.'
    ),
    path(
      4,
      'trade',
      line(
        'بِأَيِّ صَفْحَةٍ نَبْدَأُ؟',
        'Bi-ayyi ṣafḥatin nabdaʾ?',
        'Which page shall we start with?'
      ),
      line(
        'بِالثَّالِثَةِ. فِيهَا خَرِيطَةُ الْبَلْدَةِ.',
        'Bi-th-thālitha. Fīhā kharīṭatu l-balda.',
        'The third. There’s a map of the town on it.'
      ),
      line(
        'الْخَرِيطَةُ قَبْلَ الصَّفْحَةِ الْأُولَى.',
        'Al-kharīṭatu qabla ṣ-ṣafḥati l-ūlā.',
        'The map goes before the first page.'
      ),
      line(
        'الْآنَ يَرَى الْقَارِئُ الْمَكَانَ قَبْلَ الْقِصَّةِ.',
        'Al-āna yarā l-qāriʾu l-makāna qabla l-qiṣṣa.',
        'Now the reader sees the place before the story.'
      ),
      'The map opens the book. The pencilled page numbers survive in the margin.'
    ),
    path(
      3,
      'share',
      line('هَلْ نُضِيفُ فِهْرِسًا؟', 'Hal nuḍīfu fihrisan?', 'Shall we add a contents page?'),
      line(
        'نَعَمْ، عَلَى وَرَقَةٍ مُنْفَصِلَةٍ لِمَنْ يَسْتَعِيرُ الْكِتَابَ.',
        'Naʿam, ʿalā waraqatin munfaṣilatin li-man yastaʿīru l-kitāb.',
        'Yes, on a separate sheet for anyone who borrows the book.'
      ),
      line(
        'نُرْفِقُ فِهْرِسًا بِتَرْتِيبِ الْقِرَاءَةِ.',
        'Nurfiqu fihrisan bi-tartībi l-qirāʾa.',
        'We’ll include a contents page in reading order.'
      ),
      line(
        'لَنْ يَضِيعَ أَحَدٌ بَيْنَ الصَّفَحَاتِ.',
        'Lan yaḍīʿa aḥadun bayna ṣ-ṣafaḥāt.',
        'No one will get lost among the pages.'
      ),
      'The archivist slips the reading order inside the cover. It can travel with the next borrower.'
    ),
    again(
      26,
      1,
      'A reader has arrived before the catalogue is ready. Ask where to begin reading.',
      line(
        'هَذَا الْمُجَلَّدُ كَبِيرٌ وَلَدَيْنَا وَقْتٌ قَصِيرٌ.',
        'Hādhā l-mujalladu kabīrun wa-ladaynā waqtun qaṣīr.',
        'The volume is big and our time is short.'
      ),
      0,
      'The page question gets the reader started straight away.'
    )
  ),
  request(
    'WRK-BIN-6',
    'Library',
    21,
    'book',
    'qari',
    7,
    'One gloved finger',
    'Lutfi',
    'A small field book must fit in a coat pocket. Its reader wears thick gloves outdoors and wants to open it with one finger.',
    line(
      'يَدِي كَبِيرَةٌ وَالْكِتَابُ صَغِيرٌ. لَا أَسْتَطِيعُ تَقْلِيبَ الصَّفَحَاتِ بِالْقُفَّازِ.',
      'Yadī kabīratun wa-l-kitābu ṣaghīr. Lā astaṭīʿu taqlība ṣ-ṣafaḥāti bi-l-quffāz.',
      'My hand is big and the book is small. I can’t turn the pages with my glove on.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ تَفْتَحُهُ عَلَى صَفْحَةٍ وَاحِدَةٍ؟',
        'Hal taftaḥuhu ʿalā ṣafḥatin wāḥida?',
        'Do you open it to the same page?'
      ),
      line(
        'نَعَمْ، أَحْتَاجُ إِلَى الْجَدْوَلِ كُلَّ سَاعَةٍ.',
        'Naʿam, aḥtāju ila l-jadwali kulla sāʿa.',
        'Yes. I need the table every hour.'
      ),
      line(
        'لِلْجَدْوَلِ لِسَانٌ وَرَقِيٌّ عَرِيضٌ.',
        'Li-l-jadwali lisānun waraqiyyun ʿarīḍ.',
        'A wide paper tab for the table.'
      ),
      line(
        'الْآنَ أَجِدُهُ بِإِصْبَعٍ وَاحِدَةٍ.',
        'Al-āna ajiduhu bi-iṣbaʿin wāḥida.',
        'Now I can find it with one finger.'
      ),
      'A broad tab sticks out beside the table. Lutfi tries it with the thickest glove he owns.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تُفَضِّلُ حَلْقَةً مِنَ الْقُمَاشِ؟',
        'Hal tufaḍḍilu ḥalqatan mina l-qumāsh?',
        'Would you prefer a loop of cloth?'
      ),
      line(
        'إِنْ كَانَتْ وَاسِعَةً بِقَدْرِ إِصْبَعِي فَنَعَمْ.',
        'In kānat wāsiʿatan bi-qadri iṣbaʿī fa-naʿam.',
        'Yes, if it’s wide enough for my finger.'
      ),
      line(
        'نُثَبِّتُ حَلْقَةً فِي الْغِلَافِ.',
        'Nuthabbitu ḥalqatan fi l-ghilāf.',
        'We’ll attach a loop to the cover.'
      ),
      line(
        'تَدْخُلُ إِصْبَعِي مَعَ الْقُفَّازِ بِسُهُولَةٍ.',
        'Tadkhulu iṣbaʿī maʿa l-quffāzi bi-suhūla.',
        'My finger fits easily even with the glove.'
      ),
      'The tailor saves the loop measurement on a card. Lutfi can open his book without removing his glove.'
    ),
    again(
      17,
      4,
      'A customer wants a softer handle on a cloth bag. Offer a loop.',
      line(
        'هَذَا الْمِقْبَضُ قَاسٍ عَلَى يَدِي.',
        'Hādhā l-miqbaḍu qāsin ʿalā yadī.',
        'This handle is hard on my hand.'
      ),
      1,
      'A loop of cloth can help with a cover or a bag.'
    )
  ),
  request(
    'WRK-BIN-7',
    'Library',
    21,
    'book',
    'risala',
    3,
    'Two drawers of letters',
    'Sakina',
    'Two drawers arrive at the bindery. Dates run forward in one and backwards in the other. Sakina asks for a box that keeps them in order.',
    line(
      'أُرِيدُ صُنْدُوقًا لِرَسَائِلِي. لَا تُغَيِّرُوا تَرْتِيبَهَا.',
      'Urīdu ṣundūqan li-rasāʾilī. Lā tughayyirū tartībahā.',
      'I want a box for my letters. Don’t change their order.'
    ),
    path(
      1,
      'trade',
      line(
        'مَنْ رَتَّبَ الدُّرْجَ الْأَوَّلَ؟',
        'Man rattaba d-durja l-awwal?',
        'Who arranged the first drawer?'
      ),
      line(
        'أُمِّي. كَانَتْ تَضَعُ الْأَقْدَمَ فِي الْمُقَدِّمَةِ.',
        'Ummī. Kānat taḍaʿu l-aqdama fi l-muqaddima.',
        'My mother. She put the oldest at the front.'
      ),
      line(
        'نَحْفَظُ تَرْتِيبَ كُلِّ دُرْجٍ.',
        'Naḥfaẓu tartība kulli durj.',
        'We’ll keep the order of each drawer.'
      ),
      line(
        'هَكَذَا أَجِدُ رَسَائِلَ أُمِّي كَمَا تَرَكَتْهَا.',
        'Hākadhā ajidu rasāʾila ummī kamā tarakat-hā.',
        'Then I can find my mother’s letters just as she left them.'
      ),
      'Two compartments keep the separate orders. Sakina ties her mother’s letters in white.'
    ),
    path(
      4,
      'share',
      line(
        'هَلْ نَكْتُبُ دَلِيلًا لِلرَّسَائِلِ؟',
        'Hal naktubu dalīlan li-r-rasāʾil?',
        'Shall we write a guide to the letters?'
      ),
      line(
        'نَعَمْ. أَنَا أَبْدَأُ بِالْأَحْدَثِ وَأُمِّي بِالْأَقْدَمِ.',
        'Naʿam. Anā abdaʾu bi-l-aḥdathi wa-ummī bi-l-aqdam.',
        'Yes. I start with the newest and my mother with the oldest.'
      ),
      line(
        'الْأَقْدَمُ هُنَا وَالْأَحْدَثُ هُنَاكَ.',
        'Al-aqdamu hunā wa-l-aḥdathu hunāk.',
        'The oldest here and the newest there.'
      ),
      line(
        'هَذَا مَا سَيَحْتَاجُ إِلَيْهِ أَوْلَادِي.',
        'Hādhā mā sayaḥtāju ilayhi awlādī.',
        'That’s what my children will need.'
      ),
      'The archivist writes two arrows on a loose card. The next generation can start at either end.'
    ),
    again(
      26,
      6,
      'A family has donated letters to the archive. New readers need a way in.',
      line(
        'عِنْدَنَا مِئَةُ رِسَالَةٍ وَلَا نَعْرِفُ مِنْ أَيْنَ نَبْدَأُ.',
        'ʿIndanā miʾatu risālatin wa-lā naʿrifu min ayna nabdaʾ.',
        'We have a hundred letters and don’t know where to begin.'
      ),
      1,
      'Offer a guide. No drawer is mentioned this time.'
    )
  ),
  request(
    'WRK-BIN-8',
    'Library',
    21,
    'book',
    'ghilaf',
    6,
    'A quiet cover',
    'Ayman',
    'The request at the tea table is for a cover without a word on it. Three people have already stopped to ask what is inside.',
    line(
      'لَا أُرِيدُ عُنْوَانًا وَلَا اسْمًا. كُلُّ مَنْ يَمُرُّ يَسْأَلُنِي عَنِ الْكِتَابِ.',
      'Lā urīdu ʿunwānan wa-lā sman. Kullu man yamurru yasʾalunī ʿani l-kitāb.',
      'I don’t want a title or a name. Everyone passing asks about the book.'
    ),
    path(
      1,
      'trade',
      line(
        'هَلْ يُنَاسِبُكَ غِلَافٌ بَسِيطٌ؟',
        'Hal yunāsibuka ghilāfun basīṭ?',
        'Would a plain cover suit you?'
      ),
      line(
        'نَعَمْ، مِثْلَ بَقِيَّةِ الدَّفَاتِرِ عَلَى الرَّفِّ.',
        'Naʿam, mithla baqiyyati d-dafātiri ʿala r-raff.',
        'Yes, like the rest of the notebooks on the shelf.'
      ),
      line(
        'غِلَافٌ بُنِّيٌّ بِلَا كِتَابَةٍ.',
        'Ghilāfun bunniyyun bi-lā kitāba.',
        'A brown cover with no writing.'
      ),
      line(
        'لَا يَلْفِتُ النَّظَرَ الْآنَ.',
        'Lā yalfitu n-naẓara l-ān.',
        'It doesn’t draw attention now.'
      ),
      'The cover matches the row of brown notebooks. Ayman recognises his by its weight.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا نَقُولُ لِمَنْ يَسْأَلُ؟',
        'Mādhā naqūlu li-man yasʾal?',
        'What do we say to anyone who asks?'
      ),
      line(
        'قُولُوا إِنَّهُ كِتَابٌ خَاصٌّ. هَذَا يَكْفِي.',
        'Qūlū innahu kitābun khāṣṣ. Hādhā yakfī.',
        'Say it’s a private book. That’s enough.'
      ),
      line(
        'هَذَا كِتَابٌ خَاصٌّ بِصَاحِبِهِ.',
        'Hādhā kitābun khāṣṣun bi-ṣāḥibih.',
        'This book is private to its owner.'
      ),
      line(
        'شُكْرًا لِأَنَّكَ لَمْ تَسْأَلْنِي عَنْهُ.',
        'Shukran li-annaka lam tasʾalnī ʿanh.',
        'Thank you for not asking me about it.'
      ),
      'The librarian agrees on a short answer for the desk. The cover stays blank.'
    ),
    again(
      22,
      5,
      'A reader wants to leave a parcel at the desk. Agree on a reply to curious visitors.',
      line(
        'سَيَسْأَلُ النَّاسُ عَنْ هَذِهِ الرُّزْمَةِ.',
        'Sayasʾalu n-nāsu ʿan hādhihi r-ruzma.',
        'People will ask about this parcel.'
      ),
      1,
      'The question about how to answer leaves the contents private.'
    )
  ),
];
export const bindersStops = {
  'WRK-BIN-5': {
    station: 2,
    title: 'Reading order',
    prompt: 'Put the pages in the owner’s order. Keep their original numbers.',
    speech: line(
      'الثَّالِثَةُ قَبْلَ الْأُولَى وَالثَّانِيَةُ فِي النِّهَايَةِ.',
      'Ath-thālithatu qabla l-ūlā wa-th-thāniyatu fi n-nihāya.',
      'The third before the first, and the second at the end.'
    ),
    options: [
      line('الْأُولَى', 'Al-ūlā', 'The first'),
      line('الثَّانِيَةُ', 'Ath-thāniya', 'The second'),
      line('الثَّالِثَةُ', 'Ath-thālitha', 'The third'),
    ],
    sequence: [2, 0, 1],
    outcome: 'Page three comes first. Pages one and two follow.',
  },
  'WRK-BIN-7': {
    station: 2,
    title: 'Two starting points',
    prompt: 'Choose the first letter for the mother, then the first for Sakina.',
    speech: line(
      'تَبْدَأُ أُمِّي بِأَوَّلِ الشَّهْرِ وَأَنَا بِآخِرِهِ.',
      'Tabdaʾu ummī bi-awwali sh-shahri wa-anā bi-ākhirih.',
      'Mother starts at the beginning of the month and I start at the end.'
    ),
    options: [
      line('آخِرُ يَوْمٍ', 'Ākhiru yawm', 'Last day'),
      line('مُنْتَصَفُ الشَّهْرِ', 'Muntaṣafu sh-shahr', 'Middle of the month'),
      line('أَوَّلُ يَوْمٍ', 'Awwalu yawm', 'First day'),
    ],
    sequence: [2, 0],
    outcome: 'The oldest starts the first drawer. The newest starts the second.',
  },
};
