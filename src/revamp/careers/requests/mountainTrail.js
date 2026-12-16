import { request, path, line, again } from './form.js';
export const mountainTrail = [
  request(
    'JOU-MTN-1',
    'Mountain',
    5,
    'cart',
    'dayf',
    0,
    'Faster than soup',
    'Nayla',
    'Hot soup goes down the terraces, news comes up. Before you reach the top, the neighbours there are already talking about it.',
    line(
      'سَبَقَنَا الْخَبَرُ إِلَى الْقِمَّةِ. مَنْ نَقَلَهُ؟',
      'Sabaqanā l-khabaru ila l-qimma. Man naqalah?',
      'The news reached the top before us. Who carried it?'
    ),
    path(
      2,
      'trade',
      line(
        'مَنْ تَسَلَّمَ الْحَسَاءَ أَوَّلًا؟',
        'Man tasallama l-ḥasāʾa awwalan?',
        'Who received the soup first?'
      ),
      line(
        'جَارَتُنَا. أَخْبَرَتِ ابْنَهَا وَهُوَ فِي طَرِيقِهِ إِلَى الْقِمَّةِ.',
        'Jāratunā. Akhbarati bnahā wa-huwa fī ṭarīqihi ila l-qimma.',
        'Our neighbour. She told her son on his way up.'
      ),
      line(
        'سَبَقَنَا ابْنُ الْجَارَةِ.',
        'Sabaqanā bnu l-jāra.',
        'The neighbour’s son got ahead of us.'
      ),
      line(
        'وَكَانَ يَحْمِلُ مِلْعَقَةً فَقَطْ!',
        'Wa-kāna yaḥmilu milʿaqatan faqaṭ!',
        'And he was only carrying a spoon!'
      ),
      'Nayla adds a spoon to the sketch of the first doorstep. It marks where the news started.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَسْأَلُهُمْ مَاذَا سَمِعُوا؟',
        'Hal nasʾaluhum mādhā samiʿū?',
        'Shall we ask them what they heard?'
      ),
      line(
        'نَعَمْ، فَقَدْ سَمِعُوا أَنَّنَا نَحْمِلُ الْخُبْزَ أَيْضًا.',
        'Naʿam, fa-qad samiʿū annanā naḥmilu l-khubza ayḍan.',
        'Yes. They heard we were bringing bread too.'
      ),
      line(
        'الْحَسَاءُ الْيَوْمَ وَالْخُبْزُ غَدًا.',
        'Al-ḥasāʾu l-yawma wa-l-khubzu ghadan.',
        'Soup today and bread tomorrow.'
      ),
      line(
        'سَأَطْلُبُ مِنَ الرَّسُولِ تَصْحِيحَ الْخَبَرِ.',
        'Sa-aṭlubu mina r-rasūli taṣḥīḥa l-khabar.',
        'I’ll ask the courier to correct the news.'
      ),
      'The courier carries a two-line menu. The neighbours move their bread baskets to tomorrow’s shelf.'
    ),
    again(
      33,
      1,
      'Two versions of an announcement reached the village. Ask what the villagers heard.',
      line(
        'لَا أَعْرِفُ أَيَّ خَبَرٍ وَصَلَ إِلَيْهِمْ.',
        'Lā aʿrifu ayya khabarin waṣala ilayhim.',
        'I don’t know which news reached them.'
      ),
      1,
      'Ask what people heard before repeating an announcement.'
    )
  ),
  request(
    'JOU-MTN-2',
    'Mountain',
    32,
    'road',
    'tariq',
    0,
    'The second station',
    'Iyad',
    'Iyad says he knows exactly where he is. He has passed the sign for the second station twice. You can offer company without asking him to explain.',
    line(
      'أَنَا لَسْتُ تَائِهًا. أَبْحَثُ عَنِ الْمَحَطَّةِ الثَّانِيَةِ فَقَطْ.',
      'Anā lastu tāʾihan. Abḥathu ʿani l-maḥaṭṭati th-thāniyati faqaṭ.',
      'I’m not lost. I’m just looking for the second station.'
    ),
    path(
      1,
      'trade',
      line('أَنَمْشِي مَعًا؟', 'A-namshī maʿan?', 'Shall we walk together?'),
      line(
        'إِنْ كُنْتَ ذَاهِبًا إِلَى هُنَاكَ أَيْضًا.',
        'In kunta dhāhiban ilā hunāka ayḍan.',
        'If you’re going there too.'
      ),
      line(
        'طَرِيقُنَا وَاحِدٌ حَتَّى الْمَحَطَّةِ.',
        'Ṭarīqunā wāḥidun ḥatta l-maḥaṭṭa.',
        'We’re going the same way as far as the station.'
      ),
      line(
        'شُكْرًا لَكَ عَلَى كُلِّ شَيْءٍ.',
        'Shukran laka ʿalā kulli shayʾ.',
        'Thank you for everything.'
      ),
      'The bench at the second station gains two places on your walking plan. Iyad never says what the thanks were for.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَتَأَكَّدُ مِنْ رَقْمِ الْمَحَطَّةِ؟',
        'Hal nataʾakkadu min raqmi l-maḥaṭṭa?',
        'Shall we check the station number?'
      ),
      line(
        'نَعَمْ. عَلَى بِطَاقَتِي الرَّقْمُ الثَّانِي.',
        'Naʿam. ʿAlā biṭāqati r-raqmu th-thānī.',
        'Yes. My card says number two.'
      ),
      line(
        'هَذِهِ هِيَ الْمَحَطَّةُ الثَّانِيَةُ.',
        'Hādhihi hiya l-maḥaṭṭatu th-thāniya.',
        'This is the second station.'
      ),
      line(
        'شُكْرًا. أَنْتَ تَعْرِفُ لِمَاذَا.',
        'Shukran. Anta taʿrifu limādhā.',
        'Thank you. You know why.'
      ),
      'The porter straightens the number card. On the way back Iyad waves from the right bench.'
    ),
    again(
      31,
      6,
      'Two trunks have similar labels. Check the station before loading them.',
      line(
        'أَحَدُ الصُّنْدُوقَيْنِ لِلْمَحَطَّةِ الْأُولَى.',
        'Aḥadu ṣ-ṣundūqayni li-l-maḥaṭṭati l-ūlā.',
        'One of the two boxes is for the first station.'
      ),
      1,
      'The number tells the porter where the trunk should go.'
    )
  ),
  request(
    'JOU-MTN-3',
    'Mountain',
    13,
    'leaf',
    'zahra',
    0,
    'The slow walker',
    'Badr',
    'Badr is well again. He stops at every low wall. On the way back you discover that he has seen things the rest of the party missed.',
    line(
      'لَا تَنْتَظِرُونِي عِنْدَ كُلِّ جِدَارٍ. أُحِبُّ أَنْ أَنْظُرَ قَلِيلًا.',
      'Lā tantaẓirūnī ʿinda kulli jidār. Uḥibbu an anẓura qalīlan.',
      'Don’t wait for me at every wall. I like to look for a little while.'
    ),
    path(
      2,
      'trade',
      line('مَاذَا وَجَدْتَ هُنَا؟', 'Mādhā wajadta hunā?', 'What have you found here?'),
      line(
        'زَهْرَةً صَغِيرَةً بَيْنَ حَجَرَيْنِ.',
        'Zahratan ṣaghīratan bayna ḥajarayn.',
        'A little flower between two stones.'
      ),
      line(
        'هُنَا زَهْرَةٌ لَمْ نَرَهَا.',
        'Hunā zahratun lam narahā.',
        'Here’s a flower we missed.'
      ),
      line(
        'وَهُنَاكَ وَاحِدَةٌ أُخْرَى.',
        'Wa-hunāka wāḥidatun ukhrā.',
        'And there’s another over there.'
      ),
      'The next walk includes a pause by the low wall. Badr leaves both flowers in place.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تُرِينَا مَا فَاتَنَا؟',
        'Hal turīnā mā fātanā?',
        'Will you show us what we missed?'
      ),
      line(
        'اُنْظُرُوا إِلَى الْبَابِ الصَّغِيرِ فِي آخِرِ الزُّقَاقِ.',
        'Unẓurū ila l-bābi ṣ-ṣaghīri fī ākhiri z-zuqāq.',
        'Look at the small door at the end of the lane.'
      ),
      line(
        'عَلَى الْبَابِ تَارِيخٌ قَدِيمٌ.',
        'ʿAla l-bābi tārīkhun qadīm.',
        'There’s an old date on the door.'
      ),
      line(
        'هَذِهِ سَنَةُ بِنَاءِ الْقَرْيَةِ.',
        'Hādhihi sanatu bināʾi l-qarya.',
        'That’s the year the village was built.'
      ),
      'The archivist copies the date from Badr’s sketch. The next party invites him to lead.'
    ),
    again(
      26,
      4,
      'The archivist noticed a detail everyone else walked past. Invite him to point it out to the group.',
      line(
        'لَمْ يَنْتَبِهْ أَحَدٌ إِلَى آخِرِ السَّطْرِ.',
        'Lam yantabih aḥadun ilā ākhiri s-saṭr.',
        'Nobody noticed the end of the line.'
      ),
      1,
      'The question with “us” includes the whole group in the discovery.'
    )
  ),
  request(
    'JOU-MTN-4',
    'Mountain',
    33,
    'letter',
    'waqt',
    0,
    'An errand for Samar',
    'Samar',
    'A messenger must reach the village clinic. On the way up Samar rehearses the names and address. On the way back she has time to ask how you are.',
    line(
      'طَلَبُوا مِنِّي أَنْ أَذْكُرَ الِاسْمَ وَالْمَكَانَ وَالْوَقْتَ بِالتَّرْتِيبِ.',
      'Ṭalabū minnī an adhkura l-isma wa-l-makāna wa-l-waqta bi-t-tartīb.',
      'They asked me to give the name, place and time in order.'
    ),
    path(
      2,
      'trade',
      line('مَنْ بَعَثَ الرِّسَالَةَ؟', 'Man baʿatha r-risāla?', 'Who sent the message?'),
      line(
        'جَارَتُنَا لَيْلَى، مِنَ الْبَيْتِ الْأَبْيَضِ، عِنْدَ الظُّهْرِ.',
        'Jāratunā Laylā, mina l-bayti l-abyaḍ, ʿinda ẓ-ẓuhr.',
        'Our neighbour Layla, from the white house, at noon.'
      ),
      line(
        'لَيْلَى، الْبَيْتُ الْأَبْيَضُ، الظُّهْرُ.',
        'Laylā, al-baytu l-abyaḍ, aẓ-ẓuhr.',
        'Layla, the white house, noon.'
      ),
      line(
        'نَعَمْ، هَذَا مَا قُلْتُهُ لِلطَّبِيبَةِ.',
        'Naʿam, hādhā mā qultuhu li-ṭ-ṭabība.',
        'Yes, that’s what I told the doctor.'
      ),
      'All three details reach the clinic. Samar shares her seat with you on the return.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ أَكْتُبُ التَّفَاصِيلَ لَكِ؟',
        'Hal aktubu t-tafāṣīla laki?',
        'Shall I write the details down for you?'
      ),
      line(
        'نَعَمْ، حَتَّى لَا أَنْسَى وَقْتَ الرِّسَالَةِ.',
        'Naʿam, ḥattā lā ansā waqta r-risāla.',
        'Yes, so I don’t forget the time of the message.'
      ),
      line(
        'أَرْسَلَتْ لَيْلَى الرِّسَالَةَ ظُهْرًا.',
        'Arsalat Laylā r-risālata ẓuhran.',
        'Layla sent the message at noon.'
      ),
      line(
        'تَسَلَّمَتِ الطَّبِيبَةُ الْوَرَقَةَ. كَيْفَ حَالُكَ أَنْتَ؟',
        'Tasallamati ṭ-ṭabībatu l-waraqa. Kayfa ḥāluka anta?',
        'The doctor got the note. How are you?'
      ),
      'The clinic keeps the written message. Samar asks how your own long day has gone.'
    ),
    again(
      37,
      4,
      'At the clinic a message arrived with a time and address but no sender. Ask who sent it.',
      line(
        'عِنْدِي الْوَقْتُ وَالْعُنْوَانُ. أَيْنَ الِاسْمُ؟',
        'ʿIndi l-waqtu wa-l-ʿunwān. Ayna l-ism?',
        'I have the time and address. Where’s the name?'
      ),
      0,
      'The question beginning with “who” supplies the missing sender.'
    )
  ),
  request(
    'JOU-MTN-5',
    'Mountain',
    23,
    'letter',
    'bayt',
    7,
    'Above the last house',
    'Adila',
    'Adila brought a blank card to the terrace above the last house. On the way down she stops to write a single line.',
    line(
      'كُنْتُ أُفَكِّرُ فِي شَيْءٍ أَقُولُهُ لِأُخْتِي. الْآنَ وَجَدْتُ الْكَلِمَاتِ.',
      'Kuntu ufakkiru fī shayʾin aqūluhu li-ukhtī. Al-āna wajadtu l-kalimāt.',
      'I was thinking of something to tell my sister. Now I’ve found the words.'
    ),
    path(
      1,
      'trade',
      line(
        'هَلْ تَكْفِي جُمْلَةٌ وَاحِدَةٌ؟',
        'Hal takfī jumlatun wāḥida?',
        'Is one sentence enough?'
      ),
      line(
        'نَعَمْ. أَدْعُوهَا إِلَى بَيْتِي فَقَطْ.',
        'Naʿam. Adʿūhā ilā baytī faqaṭ.',
        'Yes. I just want to invite her to my house.'
      ),
      line(
        'بَيْتِي مَفْتُوحٌ لَكِ دَائِمًا.',
        'Baytī maftūḥun laki dāʾiman.',
        'My house is always open to you.'
      ),
      line(
        'هَذِهِ هِيَ الْجُمْلَةُ الَّتِي أُرِيدُهَا.',
        'Hādhihi hiya l-jumlatu llatī urīduhā.',
        'That’s the sentence I want.'
      ),
      'A single line goes on the card. Adila leaves the rest blank.'
    ),
    path(
      3,
      'share',
      line(
        'أَتُرِيدِينَ لِقَاءَهَا هُنَا؟',
        'A-turīdīna liqāʾahā hunā?',
        'Would you like to meet her here?'
      ),
      line(
        'نَعَمْ، عِنْدَ آخِرِ بَيْتٍ فِي الْقَرْيَةِ.',
        'Naʿam, ʿinda ākhiri baytin fi l-qarya.',
        'Yes, at the last house in the village.'
      ),
      line(
        'نَلْتَقِي عِنْدَ آخِرِ بَيْتٍ.',
        'Naltaqī ʿinda ākhiri bayt.',
        'We’ll meet at the last house.'
      ),
      line(
        'سَأَنْتَظِرُهَا تَحْتَ الشَّجَرَةِ.',
        'Sa-antaẓiruhā taḥta sh-shajara.',
        'I’ll wait for her under the tree.'
      ),
      'The courier puts the invitation in the afternoon pouch. Adila picks the shady end of the terrace.'
    ),
    again(
      33,
      4,
      'A courier has room for a brief message. Ask whether a single sentence will fit the need.',
      line(
        'لَمْ يَبْقَ إِلَّا سَطْرٌ وَاحِدٌ عَلَى الْبِطَاقَةِ.',
        'Lam yabqa illā saṭrun wāḥidun ʿala l-biṭāqa.',
        'There’s only one line left on the card.'
      ),
      0,
      'Ask how much needs to be said before shortening a message.'
    )
  ),
  request(
    'JOU-MTN-6',
    'Mountain',
    25,
    'road',
    'satr',
    6,
    'The low door',
    'Rahat',
    'A covered road passes through a low door. The writing is above it. Rahat ducked and missed the words. Now he wants to know what they said.',
    line(
      'رَأَيْتُ السَّطْرَ وَلَمْ أَقْرَأْهُ. مَاذَا كَانَ مَكْتُوبًا؟',
      'Raʾaytu s-saṭra wa-lam aqraʾh. Mādhā kāna maktūban?',
      'I saw the line and didn’t read it. What was written there?'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ أَقْرَؤُهُ لَكَ كَمَا هُوَ؟',
        'Hal aqraʾuhu laka kamā huwa?',
        'Shall I read it to you as it is?'
      ),
      line('نَعَمْ، كَلِمَةً كَلِمَةً.', 'Naʿam, kalimatan kalima.', 'Yes, word by word.'),
      line(
        'هَذَا طَرِيقُ السُّوقِ الْقَدِيمَةِ.',
        'Hādhā ṭarīqu s-sūqi l-qadīma.',
        'This is the road to the old market.'
      ),
      line(
        'إِذًا الْقَدِيمَةُ هِيَ السُّوقُ!',
        'Idhan al-qadīmatu hiya s-sūq!',
        'Then it’s the market that’s old!'
      ),
      'Rahat copies the exact words onto his card. He underlines the last two together.'
    ),
    path(
      3,
      'share',
      line('هَلْ نَشْرَحُ الْمَعْنَى؟', 'Hal nashraḥu l-maʿnā?', 'Shall we explain the meaning?'),
      line(
        'نَعَمْ، لَا أَعْرِفُ إِلَى أَيْنَ يُؤَدِّي الْمَمَرُّ.',
        'Naʿam, lā aʿrifu ilā ayna yuʾaddī l-mamarr.',
        'Yes. I don’t know where the passage leads.'
      ),
      line(
        'الْمَمَرُّ يُؤَدِّي إِلَى السُّوقِ.',
        'Al-mamarru yuʾaddī ila s-sūq.',
        'The passage leads to the market.'
      ),
      line(
        'فَهِمْتُ لِمَاذَا يَمُرُّ التُّجَّارُ هُنَا.',
        'Fahimtu limādhā yamurru t-tujjāru hunā.',
        'I see why the traders pass through here.'
      ),
      'The guide writes “market” beneath the covered road. Rahat can now explain the sign in his own words.'
    ),
    again(
      32,
      1,
      'A visitor wants the precise wording of a sign. Offer to read it without changing a word.',
      line(
        'أُرِيدُ الْكَلِمَاتِ نَفْسَهَا، لَا شَرْحًا.',
        'Urīdu l-kalimāti nafsahā, lā sharḥan.',
        'I want the words themselves, not an explanation.'
      ),
      0,
      'The words “as it is” offer an exact reading.'
    )
  ),
];
export const mountainTrailStops = {
  'JOU-MTN-1': {
    station: 1,
    route: [1, 6],
    title: 'Up and down',
    prompt: 'Choose what went down, then what came up.',
    speech: line(
      'نَزَلْنَا بِالْحَسَاءِ وَصَعِدْنَا بِالْخَبَرِ.',
      'Nazalnā bi-l-ḥasāʾi wa-ṣaʿidnā bi-l-khabar.',
      'We went down with soup and up with news.'
    ),
    options: [
      line('الْخَبَرُ', 'Al-khabar', 'The news'),
      line('الْحَسَاءُ', 'Al-ḥasāʾ', 'The soup'),
      'khubz',
    ],
    sequence: [1, 0],
    outcome: 'Soup went down the terraces. News came up them.',
  },
  'JOU-MTN-2': {
    station: 4,
    title: 'Ticket and sign',
    prompt: 'Match the station on Iyad’s ticket.',
    speech: line(
      'لَا أُرِيدُ الْأُولَى وَلَا الثَّالِثَةَ.',
      'Lā urīdu l-ūlā wa-lā th-thālitha.',
      'I don’t want the first or the third.'
    ),
    options: [
      line('الْمَحَطَّةُ الثَّالِثَةُ', 'Al-maḥaṭṭatu th-thālitha', 'Third station'),
      line('الْمَحَطَّةُ الْأُولَى', 'Al-maḥaṭṭatu l-ūlā', 'First station'),
      line('الْمَحَطَّةُ الثَّانِيَةُ', 'Al-maḥaṭṭatu th-thāniya', 'Second station'),
    ],
    sequence: [2],
    outcome: 'The feminine form of “second” matches the word for station.',
  },
  'JOU-MTN-3': {
    station: 1,
    route: [1, 7],
    title: 'Badr’s pace',
    prompt: 'Choose what he did at each wall, in order.',
    speech: line(
      'أَتَوَقَّفُ أَوَّلًا ثُمَّ أَنْظُرُ حَوْلِي.',
      'Atawaqqafu awwalan thumma anẓuru ḥawlī.',
      'First I stop and then I look around.'
    ),
    options: [
      line('أَتَوَقَّفُ', 'Atawaqqaf', 'I stop'),
      line('أَنْظُرُ', 'Anẓur', 'I look'),
      line('أُسْرِعُ', 'Usriʿ', 'I hurry'),
    ],
    sequence: [0, 1],
    outcome: 'Stopping gave him time to see the details.',
  },
  'JOU-MTN-4': {
    station: 4,
    route: [4, 6, 7],
    title: 'Three facts',
    prompt: 'Rehearse the order requested at the desk.',
    speech: line(
      'أَوَّلًا لَيْلَى، ثُمَّ الْبَيْتُ الْأَبْيَضُ، ثُمَّ الظُّهْرُ.',
      'Awwalan Laylā, thumma l-baytu l-abyaḍ, thumma ẓ-ẓuhr.',
      'First Layla, then the white house, then noon.'
    ),
    options: [
      line('الْبَيْتُ الْأَبْيَضُ', 'Al-baytu l-abyaḍ', 'The white house'),
      line('الظُّهْرُ', 'Aẓ-ẓuhr', 'Noon'),
      line('لَيْلَى', 'Laylā', 'Layla'),
    ],
    sequence: [2, 0, 1],
    outcome: 'The name, then the place, then the time.',
  },
  'JOU-MTN-5': {
    station: 4,
    route: [4, 2],
    title: 'The terrace',
    prompt: 'Choose the two places on the way down.',
    speech: line(
      'نَتْرُكُ الشَّجَرَةَ وَنَصِلُ إِلَى الْبَيْتِ.',
      'Natruku sh-shajarata wa-naṣilu ila l-bayt.',
      'We leave the tree and reach the house.'
    ),
    options: ['bayt', 'shajara'],
    sequence: [1, 0],
    outcome: 'Tree first, then house. The invitation is for Adila’s sister.',
  },
  'JOU-MTN-6': {
    station: 4,
    route: [4, 7],
    title: 'What the sign names',
    prompt: 'Choose the route first and its destination second.',
    speech: line(
      'سَمِعْتُ كَلِمَةَ الطَّرِيقِ قَبْلَ كَلِمَةِ السُّوقِ.',
      'Samiʿtu kalimata ṭ-ṭarīqi qabla kalimati s-sūq.',
      'I heard the word “road” before “market”.'
    ),
    options: ['suq', 'bayt', 'tariq'],
    sequence: [2, 0],
    outcome: 'Road comes first. Market is the destination.',
  },
};
