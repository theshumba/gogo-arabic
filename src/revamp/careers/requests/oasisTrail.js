import { request, path, line, again } from './form.js';
export const oasisTrail = [
  request(
    'JOU-OAS-2',
    'Oasis',
    9,
    'road',
    'nakhla',
    0,
    'One tree too many',
    'Salim',
    'Out beside the groves, young Salim counts aloud. His finger follows the trunks on a folded drawing. The number changes on the way back.',
    line(
      'عَدَدْتُ إِحْدَى عَشْرَةَ نَخْلَةً فِي الذَّهَابِ، وَالْآنَ أَعُدُّ اثْنَتَيْ عَشْرَةَ!',
      'ʿAdadtu iḥdā ʿashrata nakhlatan fi dh-dhahāb, wa-l-āna aʿuddu thnatay ʿashra!',
      'I counted eleven palms going out and now I count twelve!'
    ),
    path(
      2,
      'trade',
      line(
        'مِنْ أَيْنَ بَدَأْتَ الْعَدَّ؟',
        'Min ayna badaʾta l-ʿadd?',
        'Where did you start counting?'
      ),
      line(
        'مِنَ الْبَابِ. هُنَاكَ نَخْلَةٌ عَدَدْتُهَا مَرَّتَيْنِ.',
        'Mina l-bāb. Hunāka nakhlatun ʿadadtuhā marratayn.',
        'From the gate. There’s one palm there I counted twice.'
      ),
      line(
        'عِنْدَ الْبَابِ نَخْلَةٌ وَاحِدَةٌ.',
        'ʿInda l-bābi nakhlatun wāḥida.',
        'There’s one palm by the gate.'
      ),
      line(
        'بَدَأْتُ بِهَا وَانْتَهَيْتُ بِهَا!',
        'Badaʾtu bihā wa-ntahaytu bihā!',
        'I started with it and ended with it!'
      ),
      'Salim draws a ring round the first palm so he knows when to stop.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا كَانَ خَلْفَ الْجِدَارِ؟',
        'Mādhā kāna khalfa l-jidār?',
        'What was behind the wall?'
      ),
      line(
        'نَخْلَةٌ صَغِيرَةٌ لَمْ أَرَهَا مِنَ الْجَانِبِ الْآخَرِ.',
        'Nakhlatun ṣaghīratun lam arahā mina l-jānibi l-ākhar.',
        'A little palm I couldn’t see from the other side.'
      ),
      line(
        'ظَهَرَتِ النَّخْلَةُ فِي الْعَوْدَةِ.',
        'Ẓaharati n-nakhlatu fi l-ʿawda.',
        'The palm came into view on the way back.'
      ),
      line(
        'سَأَرْسُمُهَا حَتَّى لَا أَنْسَاهَا.',
        'Sa-arsumuhā ḥattā lā ansāhā.',
        'I’ll draw it so I don’t forget it.'
      ),
      'The surveyor lends Salim a pencil. A short palm rises behind the wall on the second map.'
    ),
    again(
      34,
      7,
      'A surveyor has different totals for the doors along a lane. Ask where the count began.',
      line(
        'اخْتَلَفَ الْعَدَدُ عِنْدَمَا رَجَعْتُ.',
        'Ikhtalafa l-ʿadadu ʿindamā rajaʿt.',
        'The total changed when I came back.'
      ),
      0,
      'An agreed starting point gives two counts the same boundary.'
    )
  ),
  request(
    'JOU-OAS-3',
    'Oasis',
    32,
    'road',
    'alama',
    0,
    'Marks on the road',
    'Nabil',
    'Nabil has read each old marker aloud. Halfway back he closes his notebook and gives you a turn.',
    line(
      'قَرَأْتُ لَكَ الْعَلَامَاتِ فِي الذَّهَابِ. الْآنَ دَوْرُكَ.',
      'Qaraʾtu laka l-ʿalāmāti fi dh-dhahāb. Al-āna dawruk.',
      'I read the marks to you on the way out. Now it’s your turn.'
    ),
    path(
      2,
      'trade',
      line('مَاذَا تَعْنِي الدَّائِرَةُ؟', 'Mādhā taʿni d-dāʾira?', 'What does the circle mean?'),
      line(
        'فِي هَذَا الطَّرِيقِ تَعْنِي بِئْرًا.',
        'Fī hādhā ṭ-ṭarīqi taʿnī biʾran.',
        'On this road it means a well.'
      ),
      line(
        'الدَّائِرَةُ عَلَامَةُ الْبِئْرِ هُنَا.',
        'Ad-dāʾiratu ʿalāmatu l-biʾri hunā.',
        'Here the circle marks the well.'
      ),
      line(
        'نَعَمْ، وَهَذَا دَلْوُهَا خَلْفَ الْحَجَرِ.',
        'Naʿam, wa-hādhā dalwuhā khalfa l-ḥajar.',
        'Yes, and here’s its bucket behind the stone.'
      ),
      'Nabil shuts the notebook. You can now find the well on this road by its circle.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ أَصِفُ الْعَلَامَةَ قَبْلَ أَنْ أَقْرَأَهَا؟',
        'Hal aṣifu l-ʿalāmata qabla an aqraʾahā?',
        'Shall I describe the mark before reading it?'
      ),
      line(
        'نَعَمْ. انْظُرْ إِلَى الْخَطِّ وَالْأَوْرَاقِ فَوْقَهُ.',
        'Naʿam. Unẓur ila l-khaṭṭi wa-l-awrāqi fawqah.',
        'Yes. Look at the line and the leaves above it.'
      ),
      line(
        'هَذِهِ عَلَامَةُ بُسْتَانِ النَّخِيلِ.',
        'Hādhihi ʿalāmatu bustāni n-nakhīl.',
        'This is the mark for the date grove.'
      ),
      line(
        'قَرَأْتَهَا قَبْلَ أَنْ تَرَى الْبُسْتَانَ.',
        'Qaraʾtahā qabla an tara l-bustān.',
        'You read it before you saw the grove.'
      ),
      'The illustrator adds the little palm to Nabil’s key to this particular road.'
    ),
    again(
      27,
      4,
      'An illustrator has a sign you can’t read quite yet. Offer a description first.',
      line(
        'صِفْ لِي مَا تَرَاهُ فِي أَعْلَى الْحَجَرِ.',
        'Ṣif lī mā tarāhu fī aʿla l-ḥajar.',
        'Describe what you see at the top of the stone.'
      ),
      1,
      'Describing a shape gives you a way to start even before you know its name.'
    )
  ),
  request(
    'JOU-OAS-4',
    'Oasis',
    36,
    'road',
    'hadiqa',
    0,
    'Four surprises',
    'Rashida',
    'Rashida was meant to buy a single bar of soap for a family celebration. Now you know the scent, the wrapping, the hiding place and who will present it.',
    line(
      'وَعَدْتُ أَلَّا أَقُولَ شَيْئًا عَنْ هَدِيَّةِ الْعُرْسِ. هَلْ أَخْبَرْتُكَ عَنِ الصَّابُونِ؟',
      'Waʿadtu allā aqūla shayʾan ʿan hadiyyati l-ʿurs. Hal akhbartuka ʿani ṣ-ṣābūn?',
      'I promised not to say a thing about the wedding present. Did I tell you about the soap?'
    ),
    path(
      1,
      'trade',
      line('هَلْ أَحْتَفِظُ بِالسِّرِّ؟', 'Hal aḥtafiẓu bi-s-sirr?', 'Shall I keep the secret?'),
      line(
        'بِالْأَسْرَارِ الْأَرْبَعَةِ مِنْ فَضْلِكَ!',
        'Bi-l-asrāri l-arbaʿati min faḍlik!',
        'All four secrets, please!'
      ),
      line(
        'سَتَبْقَى الْهَدِيَّةُ مُفَاجَأَةً.',
        'Satabqā l-hadiyyatu mufājaʾa.',
        'The gift will stay a surprise.'
      ),
      line(
        'سَأَتَكَلَّمُ عَنِ الطَّقْسِ فَقَطْ.',
        'Sa-atakallamu ʿani ṭ-ṭaqsi faqaṭ.',
        'I’ll talk about the weather instead.'
      ),
      'A plain knot hides the scented soap. Rashida spends the walk home describing a very small cloud.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا نَكْتُبُ عَلَى الْغِلَافِ؟',
        'Mādhā naktubu ʿala l-ghilāf?',
        'What shall we write on the wrapping?'
      ),
      line(
        'لَا تَكْتُبْ مَا فِي الدَّاخِلِ. اُكْتُبْ مَكَانَ التَّسْلِيمِ.',
        'Lā taktub mā fi d-dākhil. Uktub makāna t-taslīm.',
        'Don’t write what’s inside. Write where to deliver it.'
      ),
      line(
        'التَّسْلِيمُ عِنْدَ بَابِ الْحَدِيقَةِ.',
        'At-taslīmu ʿinda bābi l-ḥadīqa.',
        'Delivery at the garden gate.'
      ),
      line(
        'أَحْسَنْتَ. لَمْ تَذْكُرِ الْوَرْدَ وَلَا الشَّرِيطَ!',
        'Aḥsant. Lam tadhkuri l-warda wa-lā sh-sharīṭ!',
        'Well done. You didn’t mention the roses or the ribbon!'
      ),
      'The courier receives only a location. The other details stay off the delivery label.'
    ),
    again(
      33,
      2,
      'A courier needs an address on a gift box. Offer to label it.',
      line(
        'لَا عُنْوَانَ عَلَى هَذِهِ الْهَدِيَّةِ.',
        'Lā ʿunwāna ʿalā hādhihi l-hadiyya.',
        'There’s no address on this present.'
      ),
      1,
      'Ask about the words for the wrapping. The contents needn’t be discussed.'
    )
  ),
  request(
    'JOU-OAS-5',
    'Oasis',
    10,
    'road',
    'maa',
    6,
    'Who should know',
    'Khadija',
    'A route to the head of the spring lies under a folded napkin. Khadija has never seen the source. On the way back she folds the map very small.',
    line(
      'رَأَيْتُ مَنْبَعَ الْعَيْنِ لِأَوَّلِ مَرَّةٍ. مَنْ يَحْتَاجُ إِلَى هَذِهِ الْخَرِيطَةِ؟',
      'Raʾaytu manbaʿa l-ʿayni li-awwali marra. Man yaḥtāju ilā hādhihi l-kharīṭa?',
      'I saw the source of the spring for the first time. Who needs this map?'
    ),
    path(
      3,
      'share',
      line('مَنْ يَعْتَنِي بِالْعَيْنِ؟', 'Man yaʿtanī bi-l-ʿayn?', 'Who looks after the spring?'),
      line(
        'أَهْلُ الْقَرْيَةِ. يَتَنَاوَبُونَ عَلَى خِدْمَتِهَا.',
        'Ahlu l-qarya. Yatanāwabūna ʿalā khidmatihā.',
        'The villagers. They take turns looking after it.'
      ),
      line(
        'الْخَرِيطَةُ لِمَنْ يَعْتَنِي بِالْعَيْنِ.',
        'Al-kharīṭatu li-man yaʿtanī bi-l-ʿayn.',
        'The map is for those who look after the spring.'
      ),
      line(
        'سَأُسَلِّمُهَا لَهُمْ عِنْدَ اجْتِمَاعِهِمْ.',
        'Sa-usallimuhā lahum ʿinda jtimāʿihim.',
        'I’ll give it to them at their meeting.'
      ),
      'The coordinator reserves a place for the spring map beside the village rota.'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ تَكْفِي رِسَالَةٌ لِأَهْلِ الْقَرْيَةِ؟',
        'Hal takfī risālatun li-ahli l-qarya?',
        'Would a letter to the villagers be enough?'
      ),
      line(
        'نَعَمْ. سَأَسْأَلُهُمْ قَبْلَ نَشْرِ الْخَرِيطَةِ.',
        'Naʿam. Sa-asʾaluhum qabla nashri l-kharīṭa.',
        'Yes. I’ll ask them before sharing the map.'
      ),
      line(
        'هَلْ نُرْسِلُ لَكُمُ الْخَرِيطَةَ؟',
        'Hal nursilu lakumu l-kharīṭa?',
        'Shall we send you the map?'
      ),
      line(
        'سَتَبْقَى مَعِي حَتَّى يَصِلَ الرَّدُّ.',
        'Satabqā maʿī ḥattā yaṣila r-radd.',
        'It’ll stay with me until the reply arrives.'
      ),
      'The folded map stays in Khadija’s bag. A single question goes to the village.'
    ),
    again(
      40,
      6,
      'A coordinator is drawing up the next rota. Find the people responsible for the spring.',
      line(
        'نَحْتَاجُ إِلَى أَسْمَاءِ الْقَائِمِينَ عَلَيْهَا.',
        'Naḥtāju ilā asmāʾi l-qāʾimīna ʿalayhā.',
        'We need the names of the people in charge of it.'
      ),
      0,
      'Ask who looks after the spring to identify the people for the rota.'
    )
  ),
  request(
    'JOU-OAS-6',
    'Oasis',
    32,
    'road',
    'iyab',
    7,
    'Jaddah’s road',
    'Jaddah',
    'The walking plan has no destination. Jaddah walks slowly and points out her favourite places. On the return she names the people who used them.',
    line(
      'فِي الذَّهَابِ أَرَيْتُكَ الطَّرِيقَ. فِي الْعَوْدَةِ سَأُحَدِّثُكَ عَنْ أُخْتِي.',
      'Fi dh-dhahābi araytuka ṭ-ṭarīq. Fi l-ʿawdati sa-uḥaddithuka ʿan ukhtī.',
      'On the way out I showed you the road. On the way back I’ll tell you about my sister.'
    ),
    path(
      2,
      'trade',
      line('أَيْنَ كَانَتْ تَجْلِسُ؟', 'Ayna kānat tajlis?', 'Where did she sit?'),
      line(
        'عَلَى الْمَقْعَدِ الَّذِي مَرَرْنَا بِهِ عِنْدَ الْيَاسَمِينِ.',
        'ʿAla l-maqʿadi lladhī mararnā bihi ʿinda l-yāsamīn.',
        'On the seat we passed beside the jasmine.'
      ),
      line(
        'هُنَا كَانَتْ تَجْلِسُ أُخْتُكِ.',
        'Hunā kānat tajlisu ukhtuk.',
        'Your sister used to sit here.'
      ),
      line(
        'وَكُنْتُ أَجْلِسُ إِلَى يَمِينِهَا.',
        'Wa-kuntu ajlisu ilā yamīnihā.',
        'And I sat on her right.'
      ),
      'Jaddah chooses the right end of the seat. You stay for the rest of the story.'
    ),
    path(
      3,
      'share',
      line('هَلْ أَكْتُبُ قِصَّتَهَا؟', 'Hal aktubu qiṣṣatahā?', 'Shall I write her story?'),
      line(
        'نَعَمْ، وَابْدَأْ مِنْ هَذَا الْبَيْتِ.',
        'Naʿam, wa-bdaʾ min hādhā l-bayt.',
        'Yes. Begin at this house.'
      ),
      line(
        'مِنْ هَذَا الْبَيْتِ بَدَأَتِ الْحِكَايَةُ.',
        'Min hādhā l-bayti badaʾati l-ḥikāya.',
        'The story began at this house.'
      ),
      line(
        'لَمْ أَتَوَقَّعْ أَنْ نَعُودَ بِكِتَابٍ!',
        'Lam atawaqqaʿ an naʿūda bi-kitāb!',
        'I didn’t expect us to come back with a book!'
      ),
      'The archivist gives Jaddah the first copy of a small walking history. The road has no final stop yet.'
    ),
    again(
      26,
      4,
      'A neighbour has brought an oral history about her grandmother. Offer to put it on paper.',
      line(
        'لَا أُرِيدُ أَنْ يَنْسَى أَوْلَادِي حِكَايَةَ جَدَّتِي.',
        'Lā urīdu an yansā awlādī ḥikāyata jaddatī.',
        'I don’t want my children to forget my grandmother’s story.'
      ),
      1,
      'Her story can now refer to a grandmother instead of a sister.'
    )
  ),
];
export const oasisTrailStops = {
  'JOU-OAS-2': {
    station: 1,
    route: [1, 6],
    title: 'Two passes',
    prompt: 'Mark the totals in the order Salim first reported them.',
    speech: line(
      'أَوَّلًا إِحْدَى عَشْرَةَ، ثُمَّ اثْنَتَا عَشْرَةَ.',
      'Awwalan iḥdā ʿashra, thumma thnatā ʿashra.',
      'First eleven, then twelve.'
    ),
    options: [
      line('اثْنَتَا عَشْرَةَ نَخْلَةً', 'Ithnatā ʿashrata nakhla', 'Twelve palms'),
      line('عَشْرُ نَخَلَاتٍ', 'ʿAshru nakhalāt', 'Ten palms'),
      line('إِحْدَى عَشْرَةَ نَخْلَةً', 'Iḥdā ʿashrata nakhla', 'Eleven palms'),
    ],
    sequence: [2, 0],
    outcome: 'Eleven going out, twelve coming back. Keep both counts until you know why.',
  },
  'JOU-OAS-3': {
    station: 1,
    route: [1, 6, 7],
    title: 'Nabil’s key',
    prompt: 'Read the marks aloud or silently. Choose the places and objects they stand for.',
    speech: line(
      'دَائِرَةٌ لِلْبِئْرِ، وَخَطٌّ لِلطَّرِيقِ، وَأَوْرَاقٌ لِلنَّخْلَةِ.',
      'Dāʾiratun li-l-biʾr, wa-khaṭṭun li-ṭ-ṭarīq, wa-awrāqun li-n-nakhla.',
      'A circle for the well, a line for the road and leaves for the palm.'
    ),
    options: ['tariq', 'bir', 'nakhla'],
    sequence: [1, 0, 2],
    outcome: 'The old road uses a circle, line and leaves. Nabil’s key applies to this route.',
  },
  'JOU-OAS-4': {
    station: 4,
    title: 'The safe label',
    prompt: 'Choose the only line that gives a destination without revealing a surprise.',
    speech: line(
      'لَا تَذْكُرِ الرَّائِحَةَ وَلَا اللَّوْنَ.',
      'Lā tadhkuri r-rāʾiḥata wa-lā l-lawn.',
      'Don’t mention the scent or the colour.'
    ),
    options: [
      line('صَابُونٌ بِرَائِحَةِ الْوَرْدِ.', 'Ṣābūnun bi-rāʾiḥati l-ward.', 'Rose-scented soap.'),
      line('إِلَى بَابِ الْحَدِيقَةِ.', 'Ilā bābi l-ḥadīqa.', 'To the garden gate.'),
      line('شَرِيطٌ أَحْمَرُ.', 'Sharīṭun aḥmar.', 'A red ribbon.'),
    ],
    sequence: [1],
    outcome: 'Only the destination belongs on this parcel.',
  },
  'JOU-OAS-5': {
    station: 1,
    route: [1, 7],
    title: 'Downstream',
    prompt: 'Follow the water, beginning at its source.',
    speech: line(
      'يَخْرُجُ الْمَاءُ مِنَ الْعَيْنِ وَيَصِلُ إِلَى الْحَدِيقَةِ.',
      'Yakhruju l-māʾu mina l-ʿayni wa-yaṣilu ila l-ḥadīqa.',
      'The water comes from the spring and reaches the garden.'
    ),
    options: ['hadiqa', line('الْعَيْنُ', 'Al-ʿayn', 'The spring'), 'bir'],
    sequence: [1, 0],
    outcome: 'The spring supplies the garden. A well would be another starting point.',
  },
  'JOU-OAS-6': {
    station: 1,
    route: [1, 6],
    title: 'Remembered places',
    prompt: 'Mark the two places where the sisters stopped, in order.',
    speech: line(
      'نَخْرُجُ مِنَ الْبَيْتِ، ثُمَّ نَقِفُ عِنْدَ النَّخْلَةِ، ثُمَّ نَسْتَرِيحُ عَلَى الْمَقْعَدِ.',
      'Nakhruju mina l-bayt, thumma naqifu ʿinda n-nakhla, thumma nastarīḥu ʿala l-maqʿad.',
      'We leave the house, stop beside the palm tree and then rest on the seat.'
    ),
    options: ['bayt', 'maqad', 'nakhla'],
    sequence: [2, 1],
    outcome: 'The house was the starting point. They stopped at the palm and the seat.',
  },
};
