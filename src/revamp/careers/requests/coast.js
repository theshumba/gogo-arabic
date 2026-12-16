import { request, path, line, again } from './form.js';
export const coast = [
  request(
    'WRK-FIS-1',
    'Coast',
    4,
    'net',
    'samaka',
    4,
    'Just enough',
    'Zaynab',
    'A folded order sticks to the scale pan. One large fish glints in the shallows. The fisher waits to hear whether to keep it.',
    line(
      'أَنَا وَحْدِي الْيَوْمَ. أُرِيدُ سَمَكَةً وَاحِدَةً فِي حَجْمِ كَفِّي.',
      'Anā waḥdī l-yawm. Urīdu samakatan wāḥidatan fī ḥajmi kaffī.',
      'I’m on my own today. I’d like one fish the size of my palm.'
    ),
    path(
      1,
      'trade',
      line(
        'هَلْ هَذِهِ أَكْبَرُ مِمَّا تَحْتَاجِينَ؟',
        'Hal hādhihi akbaru mimmā taḥtājīn?',
        'Is this bigger than you need?'
      ),
      line(
        'ضِعْفُ مَا أَحْتَاجُ إِلَيْهِ. أَعِيدُوهَا إِلَى الْمَاءِ.',
        'Ḍiʿfu mā aḥtāju ilayh. Aʿīdūhā ila l-māʾ.',
        'Twice what I need. Put it back in the water.'
      ),
      line(
        'سَنُعِيدُ الْكَبِيرَةَ إِلَى الْمَاءِ.',
        'Sanuʿīdu l-kabīrata ila l-māʾ.',
        'We’ll put the big one back in the water.'
      ),
      line(
        'هَذِهِ الصَّغِيرَةُ تَكْفِينِي.',
        'Hādhihi ṣ-ṣaghīratu takfīnī.',
        'This smaller one is enough for me.'
      ),
      'The big fish swims away. A palm outline on the order slip marks Zaynab’s usual portion.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ أَحْفَظُ لَكِ هَذَا الْقِيَاسَ؟',
        'Hal aḥfaẓu laki hādhā l-qiyās?',
        'Shall I keep this measurement for you?'
      ),
      line(
        'نَعَمْ، خُصُوصًا حِينَ أَطْلُبُ غَدَاءً لِشَخْصٍ وَاحِدٍ.',
        'Naʿam, khuṣūṣan ḥīna aṭlubu ghadāʾan li-shakhṣin wāḥid.',
        'Yes, especially when I order lunch for one.'
      ),
      line(
        'نَخْتَارُ سَمَكَةً بِحَجْمِ الْكَفِّ.',
        'Nakhtāru samakatan bi-ḥajmi l-kaff.',
        'We’ll choose a fish the size of a palm.'
      ),
      line(
        'دَعُوا الْكَبِيرَةَ تَعُودُ إِلَى الْبَحْرِ.',
        'Daʿū l-kabīrata taʿūdu ila l-baḥr.',
        'Let the big one go back to sea.'
      ),
      'The caterer adds the size to his lunch cards. The tempting large catch goes back unharmed.'
    ),
    again(
      5,
      7,
      'The caterer has written down a visitor’s exact portion. Ask whether to keep the measurement for next time.',
      line(
        'سَأَطْلُبُ الْمِقْدَارَ نَفْسَهُ يَوْمَ الْجُمُعَةِ.',
        'Sa-aṭlubu l-miqdāra nafsahu yawma l-jumʿa.',
        'I’ll order the same amount on Friday.'
      ),
      1,
      'Her measurement is settled. The useful question is whether to save it.'
    )
  ),
  request(
    'WRK-FIS-2',
    'Coast',
    4,
    'net',
    'ism',
    7,
    'An unnamed kind',
    'Walid',
    'One of the words on the order has been rubbed through. Walid points to the gap. He cannot eat one kind of fish and has forgotten its name.',
    line(
      'لَا أَسْتَطِيعُ أَكْلَ نَوْعٍ مِنَ السَّمَكِ. نَسِيتُ اسْمَهُ.',
      'Lā astaṭīʿu akla nawʿin mina s-samak. Nasītu smah.',
      'I can’t eat one kind of fish. I’ve forgotten its name.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَتْرُكُ السَّمَكَ كُلَّهُ الْيَوْمَ؟',
        'Hal natruku s-samaka kullahu l-yawm?',
        'Shall we leave out all the fish today?'
      ),
      line(
        'نَعَمْ، لَنْ أُخَمِّنَ الِاسْمَ.',
        'Naʿam, lan ukhammina l-ism.',
        'Yes. I won’t guess the name.'
      ),
      line(
        'لَا سَمَكَ فِي طَلَبِ الْيَوْمِ.',
        'Lā samaka fī ṭalabi l-yawm.',
        'No fish in today’s order.'
      ),
      line(
        'سَأَخْتَارُ غَدَائِي فِي الْبَيْتِ.',
        'Sa-akhtāru ghadāʾī fi l-bayt.',
        'I’ll choose my lunch at home.'
      ),
      'The cook receives the cancellation before starting work. No substitute goes into the bag.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ نُؤَجِّلُ الطَّلَبَ حَتَّى نَتَأَكَّدَ؟',
        'Hal nuʾajjilu ṭ-ṭalaba ḥattā nataʾakkad?',
        'Shall we put the order off until we’re sure?'
      ),
      line(
        'هَذَا أَفْضَلُ. عِنْدِي وَرَقَةٌ بِالِاسْمِ فِي الْبَيْتِ.',
        'Hādhā afḍal. ʿIndī waraqatun bi-l-ismi fi l-bayt.',
        'That’s better. I have the name written down at home.'
      ),
      line(
        'نَنْتَظِرُ الْوَرَقَةَ قَبْلَ الشِّرَاءِ.',
        'Nantaẓiru l-waraqata qabla sh-shirāʾ.',
        'We’ll wait for the paper before buying.'
      ),
      line(
        'لَا تَضَعُوا شَيْئًا فِي السَّلَّةِ الْآنَ.',
        'Lā taḍaʿū shayʾan fi s-sallati l-ān.',
        'Please leave the basket empty for now.'
      ),
      'The basket stays empty. A clean clip waits for Walid’s written note.'
    ),
    again(
      2,
      4,
      'A cook cannot tell how many tables are booked. Ask to wait for confirmation.',
      line(
        'عَدَدُ الْمَوَائِدِ غَيْرُ وَاضِحٍ فِي الدَّفْتَرِ.',
        'ʿAdadu l-mawāʾidi ghayru wāḍiḥin fi d-daftar.',
        'The number of tables in the book is unclear.'
      ),
      1,
      'You can ask to postpone an order whenever a detail needs checking.'
    )
  ),
  request(
    'WRK-FIS-3',
    'Coast',
    4,
    'net',
    'dayf',
    2,
    'A guest at supper',
    'Latifa',
    'The order for eight has a margin note about the ninth person. He hates fish. His host would like to know what he means by that.',
    line(
      'ضَيْفُنَا لَا يُحِبُّ السَّمَكَ. لَمْ أَسْأَلْهُ عَنِ السَّبَبِ.',
      'Ḍayfunā lā yuḥibbu s-samak. Lam asʾalhu ʿani s-sabab.',
      'Our guest doesn’t like fish. I didn’t ask him why.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تُزْعِجُهُ الرَّائِحَةُ؟',
        'Hal tuzʿijuhu r-rāʾiḥa?',
        'Does the smell bother him?'
      ),
      line(
        'نَعَمْ، حَتَّى إِذَا جَلَسَ بَعِيدًا عَنِ الْمَطْبَخِ.',
        'Naʿam, ḥattā idhā jalasa baʿīdan ʿani l-maṭbakh.',
        'Yes, even when he sits far from the kitchen.'
      ),
      line(
        'نُقَدِّمُ الْأَرُزَّ وَالْعَدَسَ لِلْجَمِيعِ.',
        'Nuqaddimu l-aruzza wa-l-ʿadasa li-l-jamīʿ.',
        'We’ll serve rice and lentils to everyone.'
      ),
      line(
        'هَذَا طَبَقُهُ الْمُفَضَّلُ!',
        'Hādhā ṭabaquhu l-mufaḍḍal!',
        'That’s his favourite dish!'
      ),
      'The caterer changes the menu for all nine. There is no special plate to explain.'
    ),
    path(
      1,
      'trade',
      line(
        'مَاذَا يُفَضِّلُ أَنْ يَأْكُلَ؟',
        'Mādhā yufaḍḍilu an yaʾkul?',
        'What would he prefer to eat?'
      ),
      line(
        'يُحِبُّ الْخُضَارَ. لَا يُحِبُّ طَعْمَ السَّمَكِ فَقَطْ.',
        'Yuḥibbu l-khuḍār. Lā yuḥibbu ṭaʿma s-samaki faqaṭ.',
        'He likes vegetables. It’s just the taste of fish he dislikes.'
      ),
      line(
        'نَضَعُ الْخُضَارَ فِي طَبَقٍ مُسْتَقِلٍّ.',
        'Naḍaʿu l-khuḍāra fī ṭabaqin mustaqill.',
        'We’ll put the vegetables on a separate plate.'
      ),
      line(
        'وَسَأَضَعُهُ فِي وَسَطِ الْمَائِدَةِ.',
        'Wa-sa-aḍaʿuhu fī wasaṭi l-māʾida.',
        'And I’ll put it in the middle of the table.'
      ),
      'The ninth place stays with the others. A platter of vegetables sits within everyone’s reach.'
    ),
    again(
      5,
      2,
      'The guest enjoys the food but always moves away when the lid comes off. Ask about the smell.',
      line(
        'يَفْتَحُ النَّافِذَةَ عِنْدَمَا نَكْشِفُ الْقِدْرَ.',
        'Yaftaḥu n-nāfidhata ʿindamā nakshifu l-qidr.',
        'He opens the window when we uncover the pot.'
      ),
      0,
      'The food is already chosen. Ask whether the smell is bothering him.'
    )
  ),
  request(
    'WRK-FIS-4',
    'Coast',
    4,
    'net',
    'habl',
    6,
    'The borrowed net',
    'Yasir',
    'A hiring slip rests beneath a coil of rope. There is a small old tear that both of you can see.',
    line(
      'أَسْتَأْجِرُ الشَّبَكَةَ لِيَوْمٍ وَاحِدٍ. مَنْ يُصْلِحُهَا إِنْ تَمَزَّقَتْ؟',
      'Astaʾjiru sh-shabakata li-yawmin wāḥid. Man yuṣliḥuhā in tamazzaqat?',
      'I’m hiring the net for one day. Who mends it if it tears?'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ نُسَجِّلُ حَالَتَهَا الْآنَ؟',
        'Hal nusajjilu ḥālatahā l-ān?',
        'Shall we record its condition now?'
      ),
      line(
        'نَعَمْ. هَذَا الثَّقْبُ كَانَ هُنَا قَبْلَ أَنْ آخُذَهَا.',
        'Naʿam. Hādhā th-thaqbu kāna hunā qabla an ākhudhahā.',
        'Yes. This hole was here before I took it.'
      ),
      line(
        'الثَّقْبُ الْقَدِيمُ عَلَى صَاحِبِ الشَّبَكَةِ.',
        'Ath-thaqbu l-qadīmu ʿalā ṣāḥibi sh-shabaka.',
        'The old hole is the net owner’s responsibility.'
      ),
      line(
        'وَأُصْلِحُ مَا أُمَزِّقُهُ أَنَا.',
        'Wa-uṣliḥu mā umazziquhu anā.',
        'And I’ll mend anything I tear myself.'
      ),
      'The faded patch is circled on both copies. Yasir signs for damage he causes, nothing earlier.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تَنْتَظِرُ حَتَّى نُصْلِحَهَا؟',
        'Hal tantaẓiru ḥattā nuṣliḥahā?',
        'Will you wait while we mend it?'
      ),
      line(
        'نَعَمْ. وَمَاذَا عَنْ أَيِّ تَمَزُّقٍ جَدِيدٍ؟',
        'Naʿam. Wa-mādhā ʿan ayyi tamazzuqin jadīd?',
        'Yes. What about a new tear?'
      ),
      line(
        'نَفْحَصُ الضَّرَرَ مَعًا عِنْدَ الْعَوْدَةِ.',
        'Nafḥaṣu ḍ-ḍarara maʿan ʿinda l-ʿawda.',
        'We’ll inspect the damage together on return.'
      ),
      line(
        'وَأَتَحَمَّلُ تَكْلِفَةَ مَا أَتْلَفْتُهُ أَنَا.',
        'Wa-ataḥammalu taklifata mā atlaftuhu anā.',
        'And I’ll cover the cost of what I damage myself.'
      ),
      'The repairer mends the old hole before the hire starts and sets aside a time for the joint check.'
    ),
    again(
      20,
      2,
      'A man is collecting a torn bag. The seam needs a few more stitches. Ask him to wait.',
      line(
        'هَلْ آخُذُ الْحَقِيبَةَ الْآنَ؟',
        'Hal ākhudhu l-ḥaqībata l-ān?',
        'Shall I take the bag now?'
      ),
      1,
      'The feminine ending in the offer refers to a bag this time, instead of a net.'
    )
  ),
  request(
    'WRK-FIS-5',
    'Coast',
    4,
    'net',
    'mawj',
    3,
    'An hour on the pier',
    'Tariq',
    'The child has made a mark on the pier for every minute of his fishing lesson. There are three. He has already asked to go home twice.',
    line(
      'مَضَتْ ثَلَاثُ دَقَائِقَ وَلَمْ يَحْدُثْ شَيْءٌ. مَتَى نَبْدَأُ؟',
      'Maḍat thalāthu daqāʾiqa wa-lam yaḥduth shayʾ. Matā nabdaʾ?',
      'Three minutes have gone by and nothing has happened. When do we start?'
    ),
    path(
      4,
      'trade',
      line(
        'مَاذَا تَغَيَّرَ فِي الْمَاءِ؟',
        'Mādhā taghayyara fi l-māʾ?',
        'What has changed in the water?'
      ),
      line(
        'كَانَتِ الصَّخْرَةُ ظَاهِرَةً. الْآنَ غَطَّاهَا الْمَاءُ.',
        'Kānati ṣ-ṣakhratu ẓāhira. Al-āna ghaṭṭāhā l-māʾ.',
        'The rock was showing. Now the water covers it.'
      ),
      line(
        'سَنُرَاقِبُ الصَّخْرَةَ كُلَّ عَشْرِ دَقَائِقَ.',
        'Sanurāqibu ṣ-ṣakhrata kulla ʿashri daqāʾiq.',
        'We’ll watch the rock every ten minutes.'
      ),
      line(
        'هَلْ أَرْسُمُ خَطَّ الْمَاءِ هُنَا؟',
        'Hal arsumu khaṭṭa l-māʾi hunā?',
        'Can I draw the waterline here?'
      ),
      'At the end of the hour six pencil lines climb a rock in Tariq’s notebook. There are no fish in the basket.'
    ),
    path(
      1,
      'share',
      line(
        'مَا الصَّوْتُ الَّذِي تَسْمَعُهُ؟',
        'Mā ṣ-ṣawtu lladhī tasmaʿuh?',
        'What sound do you hear?'
      ),
      line(
        'مَوْجَةٌ ثُمَّ سُكُوتٌ ثُمَّ مَوْجَتَانِ.',
        'Mawjatun thumma sukūtun thumma mawjatān.',
        'One wave, then quiet, then two waves.'
      ),
      line(
        'لِنَعُدَّ الْمَوْجَاتِ بَيْنَ قَارِبَيْنِ.',
        'Li-naʿudda l-mawjāti bayna qāribayn.',
        'Let’s count the waves between two boats.'
      ),
      line(
        'مَضَتِ السَّاعَةُ؟ لَمْ أَنْتَهِ مِنَ الْعَدِّ!',
        'Maḍati s-sāʿa? Lam antahi mina l-ʿadd!',
        'Has the hour gone? I haven’t finished counting!'
      ),
      'A teacher borrows the page of short wave marks for tomorrow’s class. Tariq insists on adding the last one.'
    ),
    again(
      24,
      6,
      'A teacher takes a pupil outside with his eyes closed. Ask what reaches him by ear.',
      line(
        'لَا أَرَى الْبَحْرَ وَلَكِنَّنِي أَعْرِفُ أَنَّهُ قَرِيبٌ.',
        'Lā arā l-baḥra wa-lākinnanī aʿrifu annahu qarīb.',
        'I can’t see the sea, but I know it’s near.'
      ),
      1,
      'A question about sound can be answered without opening his eyes.'
    )
  ),
  request(
    'WRK-FIS-6',
    'Coast',
    4,
    'net',
    'qarib',
    5,
    'Three witnesses',
    'Mariam',
    'A paper pinned at dispatch has room for three signatures. Everyone agrees a fish went under the boat. The estimates of its length grow every time someone speaks.',
    line(
      'رَآهَا ثَلَاثَةٌ مِنَّا. كُلُّ وَاحِدٍ يَذْكُرُ حَجْمًا مُخْتَلِفًا.',
      'Raʾāhā thalāthatun minnā. Kullu wāḥidin yadhkuru ḥajman mukhtalifan.',
      'Three of us saw it. Each remembers a different size.'
    ),
    path(
      2,
      'trade',
      line('عَلَى مَاذَا اتَّفَقْتُمْ؟', 'ʿAlā mādhā ttafaqtum?', 'What did you agree on?'),
      line(
        'اتَّفَقْنَا عَلَى أَنَّهَا مَرَّتْ تَحْتَ الْقَارِبِ.',
        'Ittafaqnā ʿalā annahā marrat taḥta l-qārib.',
        'We agree it passed under the boat.'
      ),
      line(
        'مَرَّتْ سَمَكَةٌ تَحْتَ الْقَارِبِ.',
        'Marrat samakatun taḥta l-qārib.',
        'A fish passed under the boat.'
      ),
      line(
        'عَلَى هَذِهِ الْجُمْلَةِ نُوَقِّعُ جَمِيعًا.',
        'ʿAlā hādhihi l-jumlati nuwaqqiʿu jamīʿan.',
        'We’ll all sign that sentence.'
      ),
      'Three names fit beneath one short sentence. The space for length stays empty.'
    ),
    path(
      3,
      'share',
      line('هَلْ قَاسَهَا أَحَدٌ؟', 'Hal qāsahā aḥad?', 'Did anyone measure it?'),
      line(
        'لَا. أَفْلَتَتْ قَبْلَ أَنْ نَقِيسَهَا.',
        'Lā. Aflatat qabla an naqīsahā.',
        'No. It got away before we could measure it.'
      ),
      line(
        'أَفْلَتَتِ السَّمَكَةُ قَبْلَ الْقِيَاسِ.',
        'Aflatati s-samakatu qabla l-qiyās.',
        'The fish got away before it was measured.'
      ),
      line(
        'هَذَا صَحِيحٌ. وَقَّعَ الثَّلَاثَةُ.',
        'Hādhā ṣaḥīḥ. Waqqaʿa th-thalātha.',
        'That’s true. All three have signed.'
      ),
      'The scribe records why no measurement is given. The story about its size stays on the pier.'
    ),
    again(
      23,
      4,
      'The scribe must record a tree’s height. The visitors have given different guesses.',
      line(
        'يَقُولُ أَحَدُهُمْ إِنَّ الشَّجَرَةَ أَعْلَى مِنَ الْبَيْتِ.',
        'Yaqūlu aḥaduhum inna sh-shajarata aʿlā mina l-bayt.',
        'One of them says the tree is taller than the house.'
      ),
      1,
      'Ask whether anyone measured it. Both the tree and the fish take a feminine pronoun.'
    )
  ),
  request(
    'WRK-FIS-7',
    'Coast',
    4,
    'net',
    'num_9',
    1,
    'Nine doors',
    'Hamza',
    'Nine delivery baskets. Eighteen equal portions. Three large households ask whether a neighbour will need less.',
    line(
      'عِنْدَنَا ثَمَانِيَ عَشْرَةَ حِصَّةً لِتِسْعِ أُسَرٍ. كَيْفَ نَقْسِمُهَا؟',
      'ʿIndanā thamāniya ʿashrata ḥiṣṣatan li-tisʿi usar. Kayfa naqsimuhā?',
      'We have eighteen portions for nine households. How shall we divide them?'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ طَلَبَ أَحَدٌ أَقَلَّ مِنْ حِصَّتَيْنِ؟',
        'Hal ṭalaba aḥadun aqalla min ḥiṣṣatayn?',
        'Did anyone ask for fewer than two portions?'
      ),
      line(
        'لَمْ يَطْلُبْ أَحَدٌ ذَلِكَ حَتَّى الْآنَ.',
        'Lam yaṭlub aḥadun dhālika ḥatta l-ān.',
        'No one has asked for that yet.'
      ),
      line(
        'لِكُلِّ أُسْرَةٍ حِصَّتَانِ بِالتَّسَاوِي.',
        'Li-kulli usratin ḥiṣṣatāni bi-t-tasāwī.',
        'Two equal portions for each household.'
      ),
      line(
        'سَأَقْرَأُ الْقِسْمَةَ أَمَامَ الْجَمِيعِ.',
        'Sa-aqraʾu l-qismata amāma l-jamīʿ.',
        'I’ll read out the division in front of everyone.'
      ),
      'All nine baskets get a pair of marks. No one is asked to give up a share.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَسْأَلُ كُلَّ أُسْرَةٍ عَنْ حَاجَتِهَا؟',
        'Hal nasʾalu kulla usratin ʿan ḥājatihā?',
        'Shall we ask each household what it needs?'
      ),
      line(
        'سَأَلْنَاهُمْ. ثَلَاثُ أُسَرٍ تُرِيدُ حِصَّةً وَاحِدَةً فَقَطْ.',
        'Saʾalnāhum. Thalāthu usarin turīdu ḥiṣṣatan wāḥidatan faqaṭ.',
        'We asked. Three households want just one portion each.'
      ),
      line(
        'نُوَزِّعُ الْبَاقِيَ حَسَبَ الطَّلَبِ.',
        'Nuwazziʿu l-bāqiya ḥasaba ṭ-ṭalab.',
        'We’ll share the rest according to the requests.'
      ),
      line(
        'ثَلَاثٌ تَأْخُذُ وَاحِدَةً، وَثَلَاثٌ تَأْخُذُ اثْنَتَيْنِ، وَثَلَاثٌ تَأْخُذُ ثَلَاثًا.',
        'Thalāthun taʾkhudhu wāḥida, wa-thalāthun taʾkhudhu thnatayn, wa-thalāthun taʾkhudhu thalāthan.',
        'Three take one each, three take two and three take three.'
      ),
      'The coordinator reads back all nine requests. The three extra portions go where the neighbours asked for them.'
    ),
    again(
      40,
      2,
      'A coordinator has blankets to share and no list of household needs. Suggest asking first.',
      line(
        'لَا أَعْرِفُ كَمْ بَطَّانِيَّةً تَحْتَاجُ إِلَيْهَا كُلُّ أُسْرَةٍ.',
        'Lā aʿrifu kam baṭṭāniyyatan taḥtāju ilayhā kullu usra.',
        'I don’t know how many blankets each family needs.'
      ),
      1,
      'Ask about need before dividing supplies. It’s the same courtesy with blankets or food.'
    )
  ),
];
export const coastStops = {
  'WRK-FIS-4': {
    station: 1,
    title: 'Two marks on the net',
    prompt: 'Who is responsible for each mark, in the order Yasir names them?',
    speech: line(
      'ثَقْبٌ قَدِيمٌ وَتَمَزُّقٌ سَبَّبْتُهُ أَنَا.',
      'Thaqbun qadīmun wa-tamazzuqun sabbabtuhu anā.',
      'An old hole and a tear I caused myself.'
    ),
    options: [
      line('الْمُسْتَأْجِرُ', 'Al-mustaʾjir', 'The hirer'),
      line('صَاحِبُ الشَّبَكَةِ', 'Ṣāḥibu sh-shabaka', 'The net owner'),
      line('الْمُصْلِحُ', 'Al-muṣliḥ', 'The repairer'),
    ],
    sequence: [1, 0],
    outcome: 'The owner covers the old hole. Yasir accepts damage he causes himself.',
  },
  'WRK-FIS-5': {
    station: 7,
    title: 'By the water',
    prompt: 'Follow the sound in Tariq’s description.',
    speech: line(
      'مَوْجَةٌ وَاحِدَةٌ ثُمَّ سُكُوتٌ ثُمَّ مَوْجَتَانِ مَعًا.',
      'Mawjatun wāḥidatun thumma sukūtun thumma mawjatāni maʿan.',
      'One wave, then silence, then two together.'
    ),
    options: [
      line('مَوْجَتَانِ', 'Mawjatān', 'Two waves'),
      line('مَوْجَةٌ وَاحِدَةٌ', 'Mawjatun wāḥida', 'One wave'),
      line('سُكُوتٌ', 'Sukūt', 'A pause'),
    ],
    sequence: [1, 2, 0],
    outcome: 'A single wave, a pause, and a pair of waves. The dual ending matters.',
  },
};
