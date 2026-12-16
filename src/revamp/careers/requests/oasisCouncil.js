import { request, path, line, again } from './form.js';
export const oasisCouncil = [
  request(
    'PET-OAS-1',
    'Oasis',
    24,
    'letter',
    'mawid',
    0,
    'The school bell',
    'Ibrahim',
    'The school’s first lesson starts while children are still arriving. Their families set out when they see the baker open. This week the bakery opened late.',
    line(
      'يَطْلُبُ الْآبَاءُ جَرَسًا لِلْمَدْرَسَةِ. مَنْ سَيَسْمَعُهُ؟',
      'Yaṭlubu l-ābāʾu jarasan li-l-madrasa. Man sayasmaʿuh?',
      'The parents are asking for a school bell. Who will hear it?'
    ),
    path(
      4,
      'trade',
      line(
        'مَنْ يَسْكُنُ قُرْبَ الْمَدْرَسَةِ؟',
        'Man yaskunu qurba l-madrasa?',
        'Who lives near the school?'
      ),
      line(
        'نِصْفُ التَّلَامِيذِ هُنَا وَالْبَاقُونَ عِنْدَ السُّوقِ.',
        'Niṣfu t-talāmīdhi hunā wa-l-bāqūna ʿinda s-sūq.',
        'Half the pupils are here and the rest live by the market.'
      ),
      line(
        'نُجَرِّبُ الْجَرَسَ عِنْدَ الْبَابِ.',
        'Nujarribu l-jarasa ʿinda l-bāb.',
        'We’ll try the bell at the door.'
      ),
      line(
        'سَأَسْأَلُ أَهْلَ السُّوقِ عَنْ صَوْتِهِ.',
        'Sa-asʾalu ahla s-sūqi ʿan ṣawtih.',
        'I’ll ask the market families about its sound.'
      ),
      'Ibrahim borrows a bell for one morning. A paper on the school door collects the names of streets where people heard it.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نُعَلِّقُ الْمَوْعِدَ فِي السُّوقِ؟',
        'Hal nuʿalliqu l-mawʿida fi s-sūq?',
        'Shall we post the time at the market?'
      ),
      line(
        'نَعَمْ، عِنْدَ الْخَبَّازِ سَاعَةٌ.',
        'Naʿam, ʿinda l-khabbāzi sāʿa.',
        'Yes, the baker has a clock.'
      ),
      line(
        'نَكْتُبُ وَقْتَ الدَّرْسِ تَحْتَ السَّاعَةِ.',
        'Naktubu waqta d-darsi taḥta s-sāʿa.',
        'We’ll write the lesson time below the clock.'
      ),
      line(
        'سَيَضَعُهَا الْخَبَّازُ فِي النَّافِذَةِ.',
        'Sayaḍaʿuhā l-khabbāzu fi n-nāfidha.',
        'The baker will put it in the window.'
      ),
      'The baker turns his clock to face the square. Families can see the time before he opens the shop.'
    ),
    again(
      0,
      2,
      'The baker agrees to display a timetable for deliveries. Suggest the market as a place for it.',
      line(
        'أَيْنَ يَرَى النَّاسُ الْمَوْعِدَ؟',
        'Ayna yarā n-nāsu l-mawʿid?',
        'Where will people see the time?'
      ),
      1,
      'Posting the time in the market answers the baker.'
    )
  ),
  request(
    'PET-OAS-2',
    'Oasis',
    35,
    'cart',
    'sabun',
    0,
    'Soap by the spring',
    'Rashida',
    'Rashida wants a place to sell soap beside the spring. Khadija has sent a second petition about the same spot. The path on the sketch is barely wider than a jar.',
    line(
      'أُرِيدُ أَنْ أَبِيعَ الصَّابُونَ هُنَا، وَخَدِيجَةُ تَرْفُضُ.',
      'Urīdu an abīʿa ṣ-ṣābūna hunā, wa-Khadījatu tarfuḍ.',
      'I want to sell soap here, but Khadija objects.'
    ),
    path(
      7,
      'trade',
      line(
        'كَمْ تَحْتَاجُ الْعَرَبَةُ مِنَ الْمَكَانِ؟',
        'Kam taḥtāju l-ʿarabatu mina l-makān?',
        'How much space does the cart need?'
      ),
      line('تَأْخُذُ نِصْفَ الطَّرِيقِ.', 'Taʾkhudhu niṣfa ṭ-ṭarīq.', 'It takes up half the path.'),
      line(
        'نَقْتَرِحُ مَكَانًا خَلْفَ الطَّرِيقِ.',
        'Naqtariḥu makānan khalfa ṭ-ṭarīq.',
        'We suggest a place behind the path.'
      ),
      line('هُنَاكَ ظِلٌّ أَيْضًا!', 'Hunāka ẓillun ayḍan!', 'There’s shade there too!'),
      'The surveyor draws the cart under a tree. Two people with water jars can pass each other.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا طَلَبَتْ خَدِيجَةُ بِالضَّبْطِ؟',
        'Mādhā ṭalabat Khadījatu bi-ḍ-ḍabṭ?',
        'What exactly did Khadija ask for?'
      ),
      line(
        'أَنْ يَبْقَى مَمَرُّ الْمَاءِ خَالِيًا.',
        'An yabqā mamarru l-māʾi khāliyan.',
        'For the path to the water to stay clear.'
      ),
      line(
        'نَتْرُكُ مَمَرَّ الْمَاءِ خَالِيًا.',
        'Natruku mamarra l-māʾi khāliyan.',
        'We’ll keep the path to the water clear.'
      ),
      line(
        'سَأَبِيعُ عِنْدَ بَابِ السُّوقِ.',
        'Sa-abīʿu ʿinda bābi s-sūq.',
        'I’ll sell at the market gate.'
      ),
      'Rashida takes a table by the gate. Khadija puts a small direction sign at the spring.'
    ),
    again(
      31,
      4,
      'A porter has to turn a cart beside a wall. Ask about space.',
      line(
        'هَلْ تَمُرُّ الْعَرَبَةُ مِنْ هُنَا؟',
        'Hal tamurru l-ʿarabatu min hunā?',
        'Can the cart get through here?'
      ),
      0,
      'The question about space will tell the porter if the cart fits.'
    )
  ),
  request(
    'PET-OAS-4',
    'Oasis',
    40,
    'road',
    'istiraha',
    0,
    'One stop earlier',
    'Safiya',
    'Safiya suggests stopping the caravan sooner. She has covered the paper with reasons about shade and water. There is a small blank space after her name.',
    line(
      'لِمَاذَا نَمْشِي حَتَّى الظُّهْرِ؟ هُنَاكَ شَجَرٌ قَبْلَ الْبِئْرِ.',
      'Limādhā namshī ḥattā ẓ-ẓuhr? Hunāka shajarun qabla l-biʾr.',
      'Why do we walk until noon? There are trees before the well.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ يَكْفِي الظِّلُّ لِلْقَافِلَةِ؟',
        'Hal yakfī ẓ-ẓillu li-l-qāfila?',
        'Is there enough shade for the caravan?'
      ),
      line(
        'نَعَمْ، وَيَسْهُلُ التَّوَقُّفُ هُنَاكَ.',
        'Naʿam, wa-yashulu t-tawaqqufu hunāk.',
        'Yes, and it is easy to stop there.'
      ),
      line(
        'نَتَوَقَّفُ عِنْدَ الشَّجَرِ قَبْلَ الظُّهْرِ.',
        'Natawaqqafu ʿinda sh-shajari qabla ẓ-ẓuhr.',
        'We’ll stop by the trees before noon.'
      ),
      line(
        'سَأُضِيفُ الْمَوْعِدَ إِلَى الْخَرِيطَةِ.',
        'Sa-uḍīfu l-mawʿida ila l-kharīṭa.',
        'I’ll add the time to the map.'
      ),
      'The guide moves the rest mark on the map. Safiya keeps her private reason to herself.'
    ),
    path(
      6,
      'share',
      line(
        'هَلْ تُرِيدِينَ أَنْ نَتَحَدَّثَ وَحْدَنَا؟',
        'Hal turīdīna an nataḥaddatha waḥdanā?',
        'Would you like us to talk in private?'
      ),
      line(
        'نَعَمْ، أُمِّي تَتْعَبُ قَبْلَ الظُّهْرِ.',
        'Naʿam, ummī tatʿabu qabla ẓ-ẓuhr.',
        'Yes, my mother gets tired before noon.'
      ),
      line(
        'نَطْلُبُ اسْتِرَاحَةً مِنْ غَيْرِ أَسْمَاءٍ.',
        'Naṭlubu istirāḥatan min ghayri asmāʾ.',
        'We ask for a rest without naming anyone.'
      ),
      line('هَذَا كُلُّ مَا أُرِيدُ.', 'Hādhā kullu mā urīd.', 'That’s all I want.'),
      'Safiya signs a request for an earlier rest. Her mother’s name stays off the public sheet.'
    ),
    again(
      32,
      3,
      'A woman in a walking party lowers her voice. Offer a private conversation.',
      line(
        'لَا أُرِيدُ أَنْ يَسْمَعَ الْجَمِيعُ.',
        'Lā urīdu an yasmaʿa l-jamīʿ.',
        'I don’t want everyone to hear.'
      ),
      1,
      '“Just us” makes the conversation private.'
    )
  ),
  request(
    'PET-OAS-5',
    'Oasis',
    8,
    'leaf',
    'zill',
    0,
    'A bench for whom',
    'Basma',
    'The plan shows six trees and two empty benches. The gardener has written three questions on the back. You turn it over together.',
    line(
      'مَنْ يَزْرَعُ الشَّجَرَ وَمَنْ يَسْقِيهِ وَمَنْ يَجْلِسُ فِي ظِلِّهِ؟',
      'Man yazraʿu sh-shajara wa-man yasqīhi wa-man yajlisu fī ẓillih?',
      'Who plants the trees, who waters them and who sits in their shade?'
    ),
    path(
      1,
      'trade',
      line(
        'هَلْ عِنْدَنَا مَاءٌ لِسِتِّ شَجَرَاتٍ؟',
        'Hal ʿindanā māʾun li-sitti shajarāt?',
        'Do we have water for six trees?'
      ),
      line(
        'لِثَلَاثٍ فَقَطْ فِي الصَّيْفِ.',
        'Li-thalāthin faqaṭ fi ṣ-ṣayf.',
        'Only for three in summer.'
      ),
      line(
        'يَزْرَعُ الْبُسْتَانِيُّ ثَلَاثَ شَجَرَاتٍ وَيَسْقِيهَا.',
        'Yazraʿu l-bustāniyyu thalātha shajarātin wa-yasqīhā.',
        'The gardener will plant and water three trees.'
      ),
      line(
        'وَالظِّلُّ لِكُلِّ مَنْ يَمُرُّ.',
        'Wa-ẓ-ẓillu li-kulli man yamurr.',
        'And the shade is for every passer-by.'
      ),
      'Three circles on the plan stay empty for now. The gardener puts a watering jug by the first bench.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ يَشْتَرِكُ الْجِيرَانُ فِي السَّقْيِ؟',
        'Hal yashtariku l-jīrānu fi s-saqy?',
        'Will the neighbours share the watering?'
      ),
      line(
        'نَعَمْ، وَيَزْرَعُهَا الْبُسْتَانِيُّ.',
        'Naʿam, wa-yazraʿuhā l-bustānī.',
        'Yes, and the gardener will plant them.'
      ),
      line(
        'يَسْقِي الْجِيرَانُ وَيَجْلِسُ الْجَمِيعُ.',
        'Yasqī l-jīrānu wa-yajlisu l-jamīʿ.',
        'The neighbours water and everyone can sit.'
      ),
      line(
        'سَأَكْتُبُ دَوْرَ كُلِّ بَيْتٍ.',
        'Sa-aktubu dawra kulli bayt.',
        'I’ll write down each household’s turn.'
      ),
      'Basma draws a line from each tree to the house that will bring water. Both benches face the road.'
    ),
    again(
      10,
      4,
      'An irrigator wants to share watering with nearby households. Ask who can help.',
      line(
        'لَا أَسْتَطِيعُ السَّقْيَ وَحْدِي.',
        'Lā astaṭīʿu s-saqya waḥdī.',
        'I can’t water everything alone.'
      ),
      1,
      'Ask about sharing the watering with the neighbours.'
    )
  ),
  request(
    'PET-OAS-6',
    'Oasis',
    38,
    'letter',
    'fajr',
    0,
    'One name missing',
    'Najib',
    'The neighbours have signed a letter about the cockerel. Every house is represented apart from the one whose yard it lives in.',
    line(
      'يُوقِظُنَا الدِّيكُ قَبْلَ الْفَجْرِ. نُرِيدُ حَلًّا.',
      'Yūqiẓunā d-dīku qabla l-fajr. Nurīdu ḥallan.',
      'The cockerel wakes us before dawn. We want a solution.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا يَقُولُ صَاحِبُ الدِّيكِ؟',
        'Mādhā yaqūlu ṣāḥibu d-dīk?',
        'What does the cockerel’s owner say?'
      ),
      line('لَمْ نَسْأَلْهُ بَعْدُ.', 'Lam nasʾalhu baʿd.', 'We haven’t asked him yet.'),
      line(
        'نَدْعُو صَاحِبَ الدِّيكِ إِلَى اللِّقَاءِ.',
        'Nadʿū ṣāḥiba d-dīki ila l-liqāʾ.',
        'We invite the cockerel’s owner to the meeting.'
      ),
      line(
        'سَأَحْمِلُ إِلَيْهِ الدَّعْوَةَ بِنَفْسِي.',
        'Sa-aḥmilu ilayhi d-daʿwata bi-nafsī.',
        'I’ll deliver his invitation myself.'
      ),
      'Najib takes a second cup to the owner’s doorstep. They discuss which yard is furthest from the bedrooms.'
    ),
    path(
      4,
      'trade',
      line(
        'مَتَى سَمِعْتُمُ الصَّوْتَ الْيَوْمَ؟',
        'Matā samiʿtumu ṣ-ṣawta l-yawm?',
        'When did you hear the sound today?'
      ),
      line(
        'عِنْدَ الْفَجْرِ. أَمَّا أَمْسِ فَقَبْلَهُ.',
        'ʿInda l-fajr. Ammā amsi fa-qablah.',
        'At dawn. Yesterday it was earlier.'
      ),
      line(
        'نَكْتُبُ وَقْتَ الصَّوْتِ كُلَّ يَوْمٍ.',
        'Naktubu waqta ṣ-ṣawti kulla yawm.',
        'We’ll record the time of the sound each day.'
      ),
      line(
        'سَأَطْلُبُ مِنْ صَاحِبِهِ أَنْ يُسَاعِدَنَا.',
        'Sa-aṭlubu min ṣāḥibihi an yusāʿidanā.',
        'I’ll ask its owner to help us.'
      ),
      'The owner adds his own times beside the neighbours’ entries. The line for dawn has more marks than anyone expected.'
    ),
    again(
      13,
      2,
      'A weather scout heard thunder in the early morning. Ask for today’s time.',
      line(
        'سَمِعْنَا الرَّعْدَ مَرَّتَيْنِ.',
        'Samiʿnā r-raʿda marratayn.',
        'We heard thunder twice.'
      ),
      1,
      'The question with “today” asks for a time.'
    )
  ),
];
export const oasisCouncilStops = {
  'PET-OAS-1': {
    station: 2,
    title: 'A reason for being late',
    prompt: 'What changed this week?',
    speech: line(
      'تَأَخَّرَ الْخَبَّازُ وَبَقِيَ وَقْتُ الدَّرْسِ كَمَا كَانَ.',
      'Taʾakhkhara l-khabbāzu wa-baqiya waqtu d-darsi kamā kān.',
      'The baker was late. The lesson time stayed the same.'
    ),
    options: [
      line('وَقْتُ الدَّرْسِ', 'Waqtu d-dars', 'Lesson time'),
      line('بَابُ الْمَدْرَسَةِ', 'Bābu l-madrasa', 'The school door'),
      line('وَقْتُ فَتْحِ الْمَخْبَزِ', 'Waqtu fatḥi l-makhbaz', 'The bakery opening time'),
    ],
    sequence: [2],
    outcome: 'The pupils relied on the bakery opening. The teacher kept the same hours.',
  },
  'PET-OAS-2': {
    station: 2,
    title: 'Write both requests',
    prompt: 'Name what Rashida sells, then what Khadija needs to carry.',
    speech: line(
      'تَبِيعُ رَشِيدَةُ الصَّابُونَ وَتَحْمِلُ خَدِيجَةُ الْمَاءَ.',
      'Tabīʿu Rashīdatu ṣ-ṣābūna wa-taḥmilu Khadījatu l-māʾ.',
      'Rashida sells soap. Khadija carries water.'
    ),
    options: ['maa', 'sabun', 'asal'],
    sequence: [1, 0],
    outcome: 'The soap belongs to the vendor. The water belongs in the jar.',
  },
  'PET-OAS-4': {
    station: 4,
    title: 'Before the well',
    prompt: 'Mark the requested place and then the usual stop.',
    speech: line(
      'الشَّجَرُ أَوَّلًا ثُمَّ الْبِئْرُ.',
      'Ash-shajaru awwalan thumma l-biʾr.',
      'The trees first and then the well.'
    ),
    options: ['bir', 'suq', line('شَجَرٌ', 'Shajar', 'Trees')],
    sequence: [2, 0],
    outcome: 'The trees offer a pause before the well.',
  },
  'PET-OAS-5': {
    station: 4,
    title: 'The two benches',
    prompt: 'Who can sit here?',
    speech: line(
      'هَذَانِ الْمَقْعَدَانِ لِلْجَمِيعِ.',
      'Hādhāni l-maqʿadāni li-l-jamīʿ.',
      'These two seats are for everyone.'
    ),
    options: [
      line('الْجِيرَانُ فَقَطْ', 'Al-jīrānu faqaṭ', 'Only the neighbours'),
      line('كُلُّ مَنْ يَمُرُّ', 'Kullu man yamurr', 'Every passer-by'),
      line('الْبُسْتَانِيُّ وَحْدَهُ', 'Al-bustāniyyu waḥdah', 'The gardener alone'),
    ],
    sequence: [1],
    outcome: 'Watering has a rota. Sitting in the shade does not.',
  },
  'PET-OAS-6': {
    station: 2,
    title: 'The last signature',
    prompt: 'Which person has yet to be heard?',
    speech: line(
      'وَقَّعَ الْجِيرَانُ إِلَّا صَاحِبَ الدِّيكِ.',
      'Waqqaʿa l-jīrānu illā ṣāḥiba d-dīk.',
      'The neighbours signed except for the cockerel’s owner.'
    ),
    options: [
      line('صَاحِبُ الدِّيكِ', 'Ṣāḥibu d-dīk', 'The cockerel’s owner'),
      line('كُلُّ الْجِيرَانِ', 'Kullu l-jīrān', 'All the neighbours'),
    ],
    sequence: [0],
    outcome: 'Only one name is missing. Keep a line for the owner.',
  },
};
