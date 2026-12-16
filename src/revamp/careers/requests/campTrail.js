import { request, path, line, again } from './form.js';
export const campTrail = [
  request(
    'JOU-CMP-1',
    'Camp',
    31,
    'road',
    'khayma',
    0,
    'The last tent peg',
    'Aziza',
    'The camp has moved. Aziza’s list has a mark beside every item. While unpacking she holds up a tent rope with nothing to fasten it to.',
    line(
      'وَضَعْتُ عَلَامَةً أَمَامَ كُلِّ شَيْءٍ. كَيْفَ نَسِينَا الْوَتَدَ؟',
      'Waḍaʿtu ʿalāmatan amāma kulli shayʾ. Kayfa nasīnā l-watad?',
      'I put a mark beside everything. How did we forget the peg?'
    ),
    path(
      2,
      'trade',
      line('أَيْنَ كَانَ آخِرُ وَتَدٍ؟', 'Ayna kāna ākhiru watad?', 'Where was the last peg?'),
      line(
        'عِنْدَ مَدْخَلِ الْخَيْمَةِ الْقَدِيمَةِ.',
        'ʿInda madkhali l-khaymati l-qadīma.',
        'By the entrance to the old tent.'
      ),
      line(
        'نَعُودُ إِلَى الْمَدْخَلِ الْقَدِيمِ.',
        'Naʿūdu ila l-madkhali l-qadīm.',
        'We’ll go back to the old entrance.'
      ),
      line('هَا هُوَ تَحْتَ الْحَصِيرِ!', 'Hā huwa taḥta l-ḥaṣīr!', 'There it is under the mat!'),
      'The peg travels back in Aziza’s bag. She adds a final look under the mat to her list.'
    ),
    path(
      3,
      'share',
      line('مَتَى وَضَعْتِ الْعَلَامَةَ؟', 'Matā waḍaʿti l-ʿalāma?', 'When did you make the mark?'),
      line(
        'قَبْلَ أَنْ أَضَعَ الْوَتَدَ فِي الصُّنْدُوقِ.',
        'Qabla an aḍaʿa l-watada fi ṣ-ṣundūq.',
        'Before putting the peg in the box.'
      ),
      line(
        'نَضَعُ الْعَلَامَةَ بَعْدَ التَّعْبِئَةِ.',
        'Naḍaʿu l-ʿalāmata baʿda t-taʿbiʾa.',
        'We’ll make the mark after packing.'
      ),
      line(
        'الْآنَ وَضَعْتُهُ فِي الصُّنْدُوقِ حَقًّا.',
        'Al-āna waḍaʿtuhu fi ṣ-ṣundūqi ḥaqqan.',
        'Now I really have put it in the box.'
      ),
      'The storekeeper saves the peg until Aziza returns to collect it. She draws the new mark in his presence.'
    ),
    again(
      41,
      4,
      'A storekeeper has marked a box as present. Ask her when she made that mark.',
      line(
        'هَذِهِ عَلَامَتِي وَالصُّنْدُوقُ غَيْرُ مَوْجُودٍ.',
        'Hādhihi ʿalāmatī wa-ṣ-ṣundūqu ghayru mawjūd.',
        'That’s my mark and the box isn’t here.'
      ),
      1,
      'The question about timing helps distinguish packing from an earlier count.'
    )
  ),
  request(
    'JOU-CMP-2',
    'Camp',
    10,
    'road',
    'bir',
    0,
    'The second well',
    'Suad',
    'Suad listens to water falling into two buckets and describes the difference. On the walk back the waterskins are heavy. Suad’s conversation is light.',
    line(
      'هَلْ سَمِعْتَ الْفَرْقَ بَيْنَ صَوْتَيِ الْمَاءِ؟',
      'Hal samiʿta l-farqa bayna ṣawtayi l-māʾ?',
      'Did you hear the difference between the two sounds of water?'
    ),
    path(
      2,
      'trade',
      line('أَيُّهُمَا أَعْلَى صَوْتًا؟', 'Ayyuhumā aʿlā ṣawtan?', 'Which one sounds louder?'),
      line(
        'الثَّانِي. كَانَ الدَّلْوُ فَارِغًا.',
        'Ath-thānī. Kāna d-dalwu fārighan.',
        'The second. The bucket was empty.'
      ),
      line(
        'صَوْتُ الدَّلْوِ الْفَارِغِ أَعْلَى.',
        'Ṣawtu d-dalwi l-fārighi aʿlā.',
        'The empty bucket sounds louder.'
      ),
      line(
        'أَمَّا الْقِرْبَةُ الْمُمْتَلِئَةُ فَأَثْقَلُ!',
        'Ammā l-qirbatu l-mumtaliʾatu fa-athqal!',
        'But a full waterskin is heavier!'
      ),
      'Suad draws two buckets on the path card, one full and one empty.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَتَبَادَلُ الْحِمْلَ؟',
        'Hal natabādalu l-ḥiml?',
        'Shall we take turns carrying the load?'
      ),
      line(
        'نَعَمْ، أَحْمِلُ الْمَاءَ وَتَحْمِلُ أَنْتَ الْحَدِيثَ.',
        'Naʿam, aḥmilu l-māʾa wa-taḥmilu anta l-ḥadīth.',
        'Yes. I’ll carry the water and you carry the conversation.'
      ),
      line(
        'نَتَبَادَلُ الْأَدْوَارَ فِي الْمُنْتَصَفِ.',
        'Natabādalu l-adwāra fi l-muntaṣaf.',
        'We’ll swap roles halfway.'
      ),
      line('حَانَ دَوْرِي فِي الْكَلَامِ!', 'Ḥāna dawrī fi l-kalām!', 'My turn to talk!'),
      'The porter waits at the halfway mark. Suad has a story ready before she sets the bag down.'
    ),
    again(
      31,
      4,
      'Two heavy baskets must go back to the market. Offer to share the carrying.',
      line(
        'الطَّرِيقُ طَوِيلٌ وَالسَّلَّتَانِ ثَقِيلَتَانِ.',
        'Aṭ-ṭarīqu ṭawīlun wa-s-sallatāni thaqīlatān.',
        'The way is long and the two baskets are heavy.'
      ),
      1,
      'Taking turns works with baskets as well as waterskins.'
    )
  ),
  request(
    'JOU-CMP-3',
    'Camp',
    12,
    'road',
    'alama',
    0,
    'A line of tracks',
    'Rafi',
    'Rafi points to marks in dry ground. He reads them as a sequence of events, then asks you to read them backwards on your return.',
    line(
      'هُنَا مَرَّتْ عَرَبَةٌ ثُمَّ تَوَقَّفَتْ. مَاذَا تَرَى بَعْدَ ذَلِكَ؟',
      'Hunā marrat ʿarabatun thumma tawaqqafat. Mādhā tarā baʿda dhālik?',
      'A cart came past here and stopped. What do you see after that?'
    ),
    path(
      2,
      'trade',
      line(
        'لِمَنْ هَذِهِ الْخُطُوَاتُ؟',
        'Li-man hādhihi l-khuṭuwāt?',
        'Whose footsteps are these?'
      ),
      line(
        'لِلسَّائِقِ. نَزَلَ مِنَ الْعَرَبَةِ وَمَشَى إِلَى الْبِئْرِ.',
        'Li-s-sāʾiq. Nazala mina l-ʿarabati wa-mashā ila l-biʾr.',
        'The driver’s. He got out of the cart and walked to the well.'
      ),
      line(
        'تَنْتَهِي الْخُطُوَاتُ عِنْدَ الْبِئْرِ.',
        'Tantahi l-khuṭuwātu ʿinda l-biʾr.',
        'The footsteps end at the well.'
      ),
      line('قَرَأْتَ آخِرَ السَّطْرِ.', 'Qaraʾta ākhira s-saṭr.', 'You’ve read the last line.'),
      'Rafi pins a small wheel next to the beginning of the line. The footprints end at the water.'
    ),
    path(
      3,
      'share',
      line('هَلْ أَرْسُمُ الْأَثَرَ؟', 'Hal arsumu l-athar?', 'Shall I draw the track?'),
      line(
        'نَعَمْ، وَمَيِّزْ أَثَرَ الْعَجَلَةِ مِنْ أَثَرِ الْقَدَمِ.',
        'Naʿam, wa-mayyiz athara l-ʿajalati min athari l-qadam.',
        'Yes. Distinguish the wheel mark from the footprint.'
      ),
      line(
        'خَطٌّ لِلْعَجَلَةِ وَنُقَطٌ لِلْخُطُوَاتِ.',
        'Khaṭṭun li-l-ʿajalati wa-nuqaṭun li-l-khuṭuwāt.',
        'A line for the wheel and dots for the footsteps.'
      ),
      line(
        'أَسْتَطِيعُ قِرَاءَةَ رَسْمِكَ.',
        'Astaṭīʿu qirāʾata rasmik.',
        'I can read your drawing.'
      ),
      'The illustrator uses your line and dot key beneath the sketch. Rafi follows it back to the cart.'
    ),
    again(
      27,
      1,
      'An artist needs a copy of a mark that rain will soon wash away. Offer a drawing.',
      line(
        'سَيَخْتَفِي الْأَثَرُ عِنْدَ نُزُولِ الْمَطَرِ.',
        'Sayakhtafi l-atharu ʿinda nuzūli l-maṭar.',
        'The track will disappear when the rain falls.'
      ),
      1,
      'Ask to draw it while it is still visible.'
    )
  ),
  request(
    'JOU-CMP-4',
    'Camp',
    16,
    'road',
    'wazn',
    0,
    'After the sale',
    'Haniya',
    'Haniya dislikes selling. The wool is gone and the coins are counted. Only on the road back does she find the words she wanted at the stall.',
    line(
      'بِعْتُ الصُّوفَ بِسُرْعَةٍ. لَمْ أَسْأَلْ عَنِ الثَّمَنِ لِكُلِّ كِيلُوغْرَامٍ.',
      'Biʿtu ṣ-ṣūfa bi-surʿa. Lam asʾal ʿani th-thamani li-kulli kīlūghrām.',
      'I sold the wool in a hurry. I didn’t ask the price per kilogram.'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ نَتَدَرَّبُ عَلَى السُّؤَالِ؟',
        'Hal natadarrabu ʿala s-suʾāl?',
        'Shall we practise the question?'
      ),
      line(
        'نَعَمْ. تَكُونُ أَنْتَ الْمُشْتَرِيَ هَذِهِ الْمَرَّةَ.',
        'Naʿam. Takūnu anta l-mushtariya hādhihi l-marra.',
        'Yes. You be the buyer this time.'
      ),
      line(
        'كَمْ تَدْفَعُ لِكُلِّ كِيلُوغْرَامٍ؟',
        'Kam tadfaʿu li-kulli kīlūghrām?',
        'How much do you pay per kilogram?'
      ),
      line(
        'سَأَسْأَلُ قَبْلَ الْبَيْعِ فِي الْمَرَّةِ الْقَادِمَةِ.',
        'Sa-asʾalu qabla l-bayʿi fi l-marrati l-qādima.',
        'I’ll ask before selling next time.'
      ),
      'Haniya tucks the question beside her scales. Your practice changes no money.'
    ),
    path(
      3,
      'share',
      line('مَاذَا يُبَيِّنُ الْوَصْلُ؟', 'Mādhā yubayyinu l-waṣl?', 'What does the receipt show?'),
      line(
        'الْوَزْنَ وَالْمَبْلَغَ الْكُلِّيَّ فَقَطْ.',
        'Al-wazna wa-l-mablagha l-kulliyya faqaṭ.',
        'Just the weight and the total.'
      ),
      line(
        'نَطْلُبُ ثَمَنَ الْوَحْدَةِ أَيْضًا.',
        'Naṭlubu thamana l-waḥdati ayḍan.',
        'We’ll ask for the unit price too.'
      ),
      line(
        'هَذَا مَا نَقَصَ وَصْلِي.',
        'Hādhā mā naqaṣa waṣlī.',
        'That’s what my receipt was missing.'
      ),
      'The market clerk adds a unit-price column to Haniya’s next receipt.'
    ),
    again(
      35,
      2,
      'A stallholder knows the words for a refund but hesitates to ask. Offer practice.',
      line(
        'أَعْرِفُ السُّؤَالَ وَلَكِنِّي أَتَرَدَّدُ.',
        'Aʿrifu s-suʾāla wa-lākinnī ataraddad.',
        'I know the question but I hesitate.'
      ),
      0,
      'A rehearsal lets a speaker try something before the next conversation.'
    )
  ),
  request(
    'JOU-CMP-5',
    'Camp',
    12,
    'road',
    'khayma',
    4,
    'What Murad left',
    'Murad',
    'Last year’s camp is quiet. A note about a wooden spoon lies beside a drawing of the fire pit. Murad bends down and picks it up.',
    line(
      'وَجَدْتُ مِلْعَقَتِي الْخَشَبِيَّةَ حَيْثُ تَرَكْتُهَا قَبْلَ عَامٍ.',
      'Wajadtu milʿaqati l-khashabiyyata ḥaythu taraktuhā qabla ʿām.',
      'I found my wooden spoon where I left it a year ago.'
    ),
    path(
      1,
      'trade',
      line(
        'مَاذَا سَتَتْرُكُ هَذِهِ الْمَرَّةَ؟',
        'Mādhā satatruku hādhihi l-marra?',
        'What will you leave this time?'
      ),
      line(
        'سَأَتْرُكُ رِسَالَةَ شُكْرٍ لِمَنْ وَجَدَهَا.',
        'Sa-atruku risālata shukrin li-man wajadahā.',
        'I’ll leave a thank-you note for whoever found it.'
      ),
      line(
        'شُكْرًا لِمَنْ حَفِظَ مِلْعَقَتِي.',
        'Shukran li-man ḥafiẓa milʿaqatī.',
        'Thank you to whoever kept my spoon.'
      ),
      line(
        'سَأَضَعُهَا فِي دَفْتَرِ الْمُخَيَّمِ.',
        'Sa-aḍaʿuhā fī daftari l-mukhayyam.',
        'I’ll put it in the camp book.'
      ),
      'A note of thanks takes the spoon’s place in the camp register.'
    ),
    path(
      3,
      'share',
      line('مَنْ أَعَادَهَا إِلَى هُنَا؟', 'Man aʿādahā ilā hunā?', 'Who brought it back here?'),
      line(
        'الطَّبَّاخُ. كَانَ يَحْفَظُهَا مَعَ أَدَوَاتِهِ.',
        'Aṭ-ṭabbākh. Kāna yaḥfaẓuhā maʿa adawātih.',
        'The cook. He kept it with his utensils.'
      ),
      line(
        'نَتْرُكُ لِلطَّبَّاخِ هَدِيَّةً صَغِيرَةً.',
        'Natruku li-ṭ-ṭabbākhi hadiyyatan ṣaghīra.',
        'We’ll leave a small gift for the cook.'
      ),
      line('لَدَيَّ كِيسٌ مِنَ التَّمْرِ.', 'Ladayya kīsun mina t-tamr.', 'I have a bag of dates.'),
      'The cook finds a packet of dates where the spoon used to be.'
    ),
    again(
      2,
      4,
      'A cooking pot has reappeared after a long absence. Find out who returned it.',
      line(
        'عَادَتِ الْقِدْرُ إِلَى مَكَانِهَا.',
        'ʿĀdati l-qidru ilā makānihā.',
        'The pot is back in its place.'
      ),
      1,
      'The pronoun fits both the spoon and the pot.'
    )
  ),
  request(
    'JOU-CMP-6',
    'Camp',
    32,
    'road',
    'layl',
    7,
    'The road in daylight',
    'Mahdi',
    'A dark blue route card lies beneath Mahdi’s day map. The return walk is in daylight. The group struggles to recognise the same places.',
    line(
      'رَأَيْنَا هَذَا الْمَكَانَ لَيْلًا. لِمَاذَا يَبْدُو مُخْتَلِفًا فِي النَّهَارِ؟',
      'Raʾaynā hādhā l-makāna laylan. Limādhā yabdū mukhtalifan fi n-nahār?',
      'We saw this place at night. Why does it look different by day?'
    ),
    path(
      1,
      'trade',
      line(
        'مَا الَّذِي كَانَ تَحْتَ النَّجْمِ؟',
        'Mā lladhī kāna taḥta n-najm?',
        'What was below the star?'
      ),
      line(
        'رَأَيْتُ قِمَّةً. الْآنَ أَرَى الْبُيُوتَ تَحْتَهَا.',
        'Raʾaytu qimma. Al-āna ara l-buyūta taḥtahā.',
        'I saw a peak. Now I see houses beneath it.'
      ),
      line(
        'هَذِهِ هِيَ الْقِمَّةُ نَفْسُهَا.',
        'Hādhihi hiya l-qimmatu nafsuhā.',
        'It’s the same peak.'
      ),
      line(
        'نَعَمْ، لَمْ نَرَ الْبُيُوتَ لَيْلًا.',
        'Naʿam, lam nara l-buyūta laylan.',
        'Yes. We couldn’t see the houses at night.'
      ),
      'One outline on the night drawing gains a row of little roofs in daylight.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَسْأَلُ عَنْ مَكَانِ الْبِئْرِ؟',
        'Hal nasʾalu ʿan makāni l-biʾr?',
        'Shall we ask where the well is?'
      ),
      line(
        'نَعَمْ، كَانَتْ قُرْبَ شَجَرَةٍ طَوِيلَةٍ.',
        'Naʿam, kānat qurba shajaratin ṭawīla.',
        'Yes. It was near a tall tree.'
      ),
      line(
        'أَيْنَ الْبِئْرُ الْقَرِيبَةُ مِنَ الشَّجَرَةِ؟',
        'Ayna l-biʾru l-qarībatu mina sh-shajara?',
        'Where is the well near the tree?'
      ),
      line(
        'تَعَرَّفَ الدَّلِيلُ عَلَى وَصْفِنَا.',
        'Taʿarrafa d-dalīlu ʿalā waṣfinā.',
        'The guide recognised our description.'
      ),
      'The surveyor joins the well and the tall tree on both drawings.'
    ),
    again(
      34,
      2,
      'A surveyor needs a landmark below the star on an old drawing. Ask about that detail.',
      line(
        'هَذَا نَجْمٌ وَتَحْتَهُ خَطٌّ دَاكِنٌ.',
        'Hādhā najmun wa-taḥtahu khaṭṭun dākin.',
        'Here’s a star with a dark line below it.'
      ),
      0,
      'This is a question about relative position in a picture.'
    )
  ),
];
export const campTrailStops = {
  'JOU-CMP-1': {
    station: 1,
    route: [1, 4],
    title: 'Next time',
    prompt: 'Choose the new packing order.',
    speech: line(
      'نَضَعُ الْوَتَدَ فِي الصُّنْدُوقِ ثُمَّ نَضَعُ الْعَلَامَةَ.',
      'Naḍaʿu l-watada fi ṣ-ṣundūqi thumma naḍaʿu l-ʿalāma.',
      'We put the peg in the box, then we make the mark.'
    ),
    options: ['alama', 'watad'],
    sequence: [1, 0],
    outcome: 'Peg first, mark second.',
  },
  'JOU-CMP-2': {
    station: 1,
    title: 'An observation',
    prompt: 'Which thing did Suad actually compare?',
    speech: line(
      'أَصِفُ مَا سَمِعْتُهُ فَقَطْ.',
      'Aṣifu mā samiʿtuhu faqaṭ.',
      'I’m only describing what I heard.'
    ),
    options: [
      line('الصَّوْتُ', 'Aṣ-ṣawt', 'Sound'),
      line('اللَّوْنُ', 'Al-lawn', 'Colour'),
      line('الطَّعْمُ', 'Aṭ-ṭaʿm', 'Taste'),
    ],
    sequence: [0],
    outcome: 'The sound was different. It tells us nothing here about water quality.',
  },
  'JOU-CMP-3': {
    station: 4,
    route: [4, 1, 6],
    title: 'Read it backwards',
    prompt: 'Begin at the well and return to the cart.',
    speech: line(
      'الْعَرَبَةُ ثُمَّ الْخُطُوَاتُ ثُمَّ الْبِئْرُ.',
      'Al-ʿarabatu thumma l-khuṭuwātu thumma l-biʾr.',
      'The cart, then the footsteps, then the well.'
    ),
    options: ['araba', 'bir', line('الْخُطُوَاتُ', 'Al-khuṭuwāt', 'The footsteps')],
    sequence: [1, 2, 0],
    outcome: 'Well, footsteps, cart. You read the same marks from the other end.',
  },
  'JOU-CMP-4': {
    station: 1,
    title: 'Read the receipt',
    prompt: 'Which two facts did Haniya already have, in the order she reads them?',
    speech: line(
      'أَقْرَأُ الْوَزْنَ أَوَّلًا ثُمَّ الْمَجْمُوعَ.',
      'Aqraʾu l-wazna awwalan thumma l-majmūʿ.',
      'I read the weight first and then the total.'
    ),
    options: [
      line('الْمَجْمُوعُ', 'Al-majmūʿ', 'The total'),
      line('ثَمَنُ الْوَحْدَةِ', 'Thamanu l-waḥda', 'The unit price'),
      'wazn',
    ],
    sequence: [2, 0],
    outcome: 'Weight and total were already there. Unit price was missing.',
  },
  'JOU-CMP-5': {
    station: 2,
    route: [2, 6],
    title: 'Out and back',
    prompt: 'Choose what was lost, then what was found.',
    speech: line(
      'تَرَكْتُ مِلْعَقَةً وَوَجَدْتُ الْمِلْعَقَةَ نَفْسَهَا.',
      'Taraktu milʿaqatan wa-wajadtu l-milʿaqata nafsahā.',
      'I left a spoon and found the very same spoon.'
    ),
    options: [
      line('مِلْعَقَةٌ', 'Milʿaqa', 'A spoon'),
      line('قِدْرٌ', 'Qidr', 'A pot'),
      line('كِيسٌ', 'Kīs', 'A bag'),
    ],
    sequence: [0, 0],
    outcome: 'It’s the same spoon. Choose it on both visits.',
  },
  'JOU-CMP-6': {
    station: 4,
    route: [4, 6],
    title: 'Light changes',
    prompt: 'When did you see each drawing’s details? Choose the times in order.',
    speech: line(
      'خَرَجْنَا لَيْلًا وَعُدْنَا نَهَارًا.',
      'Kharajnā laylan wa-ʿudnā nahāran.',
      'We set off at night and returned by day.'
    ),
    options: ['nahar', 'layl'],
    sequence: [1, 0],
    outcome: 'Night first, then day. The place stayed the same.',
  },
};
