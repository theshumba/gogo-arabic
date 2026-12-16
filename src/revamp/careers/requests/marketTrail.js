import { request, path, line, again } from './form.js';
export const marketTrail = [
  request(
    'JOU-MKT-1',
    'Marketplace',
    41,
    'road',
    'bab',
    0,
    'The warehouse round',
    'Suhayl',
    'You and Suhayl checked each door when the sellers left. On the return one stands open. He reaches for the evening register.',
    line(
      'كَانَ هَذَا الْبَابُ مُغْلَقًا حِينَ مَرَرْنَا. مَنْ فَتَحَهُ؟',
      'Kāna hādhā l-bābu mughlaqan ḥīna mararnā. Man fataḥah?',
      'This door was closed when we passed. Who opened it?'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَسْأَلُ صَاحِبَ الْمَخْزَنِ؟',
        'Hal nasʾalu ṣāḥiba l-makhzan?',
        'Shall we ask the warehouse owner?'
      ),
      line(
        'نَعَمْ. هُوَ فِي دُكَّانِهِ حَتَّى الْمَسَاءِ.',
        'Naʿam. Huwa fī dukkānihi ḥatta l-masāʾ.',
        'Yes. He’s at his shop until evening.'
      ),
      line(
        'وَجَدْنَا بَابَ الْمَخْزَنِ مَفْتُوحًا.',
        'Wajadnā bāba l-makhzani maftūḥan.',
        'We found the warehouse door open.'
      ),
      line(
        'هُوَ الَّذِي فَتَحَهُ لِاسْتِلَامِ الْبَضَائِعِ.',
        'Huwa lladhī fataḥahu li-stilāmi l-baḍāʾiʿ.',
        'He opened it to receive goods.'
      ),
      'The market clerk adds the late delivery to the evening book. The owner sees it before closing up.'
    ),
    path(
      1,
      'trade',
      line(
        'مَاذَا سَجَّلْنَا فِي الدَّفْتَرِ؟',
        'Mādhā sajjalnā fi d-daftar?',
        'What did we record in the book?'
      ),
      line(
        'سَجَّلْنَا وُصُولَ عَرَبَةٍ بَعْدَ الْإِغْلَاقِ.',
        'Sajjalnā wuṣūla ʿarabatin baʿda l-ighlāq.',
        'We recorded a cart arriving after closing.'
      ),
      line(
        'لِنَتَأَكَّدْ مِنْ وَقْتِ التَّسْلِيمِ.',
        'Li-nataʾakkad min waqti t-taslīm.',
        'Let’s confirm the delivery time.'
      ),
      line(
        'أَكَّدَ صَاحِبُ الْمَخْزَنِ الْمَوْعِدَ.',
        'Akkada ṣāḥibu l-makhzani l-mawʿid.',
        'The warehouse owner confirmed the time.'
      ),
      'A separate line records what Suhayl found on his return. The first entry stays intact.'
    ),
    again(
      35,
      2,
      'A market clerk has two accounts of a delivery. Ask to see the original record.',
      line(
        'لَدَيَّ وَصْلَانِ بِتَارِيخَيْنِ مُخْتَلِفَيْنِ.',
        'Ladayya waṣlāni bi-tārīkhayni mukhtalifayn.',
        'I’ve got two receipts with different dates.'
      ),
      1,
      'The question about the book takes you back to the written record.'
    )
  ),
  request(
    'JOU-MKT-2',
    'Marketplace',
    36,
    'road',
    'wazn',
    0,
    'A precise answer',
    'Mazhar',
    'You asked if the salt was heavy. Mazhar said yes and kept walking. This time you need a useful answer before you reach the stall.',
    line(
      'سَأَلْتَنِي هَلْ هُوَ ثَقِيلٌ فَأَجَبْتُكَ. مَاذَا تُرِيدُ أَنْ تَعْرِفَ؟',
      'Saʾaltanī hal huwa thaqīlun fa-ajabtuk. Mādhā turīdu an taʿrif?',
      'You asked if it was heavy and I answered. What do you want to know?'
    ),
    path(
      4,
      'trade',
      line(
        'كَمْ يَزِنُ كِيسُ الْمِلْحِ؟',
        'Kam yazinu kīsu l-milḥ?',
        'How much does the bag of salt weigh?'
      ),
      line(
        'يَزِنُ خَمْسَةَ كِيلُوغْرَامَاتٍ.',
        'Yazinu khamsata kīlūghrāmāt.',
        'It weighs five kilograms.'
      ),
      line(
        'وَزْنُ الْكِيسِ خَمْسَةُ كِيلُوغْرَامَاتٍ.',
        'Waznu l-kīsi khamsatu kīlūghrāmāt.',
        'The bag weighs five kilograms.'
      ),
      line('هَذَا سُؤَالٌ أَدَقُّ.', 'Hādhā suʾālun adaqq.', 'That’s a more precise question.'),
      'The bag gets a weight label instead of the word “heavy”.'
    ),
    path(
      3,
      'share',
      line(
        'كَمْ كِيسًا تَحْمِلُ الْعَرَبَةُ؟',
        'Kam kīsan taḥmilu l-ʿaraba?',
        'How many bags can the cart carry?'
      ),
      line(
        'أَرْبَعَةَ أَكْيَاسٍ فِي كُلِّ رِحْلَةٍ.',
        'Arbaʿata akyāsin fī kulli riḥla.',
        'Four bags each trip.'
      ),
      line(
        'نَحْتَاجُ إِلَى رِحْلَتَيْنِ لِثَمَانِيَةِ أَكْيَاسٍ.',
        'Naḥtāju ilā riḥlatayni li-thamāniyati akyās.',
        'We need two trips for eight bags.'
      ),
      line(
        'لَمْ تَسْأَلْنِي هَذِهِ الْمَرَّةَ إِنْ كَانَتْ كَبِيرَةً!',
        'Lam tasʾalnī hādhihi l-marrata in kānat kabīra!',
        'This time you didn’t ask if it was big!'
      ),
      'The porter puts two trips on the slate. Mazhar’s short answer fills both rows.'
    ),
    again(
      31,
      1,
      'A porter knows the weight of each sack. Find out the capacity of the cart.',
      line(
        'وَزَنَّا الْأَكْيَاسَ. بَقِيَ أَنْ نُرَتِّبَ الرِّحَلَاتِ.',
        'Wazannā l-akyās. Baqiya an nurattiba r-riḥalāt.',
        'We weighed the bags. We still have to plan the trips.'
      ),
      1,
      'Ask how many bags fit. Repeating the weight question would give you the same number again.'
    )
  ),
  request(
    'JOU-MKT-3',
    'Marketplace',
    15,
    'jar',
    'tin',
    0,
    'Describe the clay',
    'Salma',
    'Salma calls one clay buttery and the other sandy. She hands you a covered sample on the walk back to the market. Use touch and sight to describe it.',
    line(
      'صِفْ لِي الطِّينَ دُونَ أَنْ تَذْكُرَ اسْمَ الْمَكَانِ.',
      'Ṣif lī ṭ-ṭīna dūna an tadhkura sma l-makān.',
      'Describe the clay to me without naming the place.'
    ),
    path(
      2,
      'trade',
      line(
        'أَتُرِيدِينَ وَصْفَ الْمَلْمَسِ؟',
        'A-turīdīna waṣfa l-malmas?',
        'Would you like a description of the texture?'
      ),
      line(
        'نَعَمْ. مَاذَا تَشْعُرُ تَحْتَ أَصَابِعِكَ؟',
        'Naʿam. Mādhā tashʿuru taḥta aṣābiʿik?',
        'Yes. What do you feel under your fingers?'
      ),
      line(
        'الطِّينُ نَاعِمٌ مِثْلُ الزُّبْدَةِ.',
        'Aṭ-ṭīnu nāʿimun mithlu z-zubda.',
        'The clay is smooth like butter.'
      ),
      line(
        'هَذِهِ كَلِمَتِي الْمُفَضَّلَةُ أَيْضًا.',
        'Hādhihi kalimatī l-mufaḍḍalatu ayḍan.',
        'That’s my favourite word too.'
      ),
      'Salma labels the smooth clay by touch. The place name goes underneath the sample.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ أُقَارِنُ لَوْنَهُ بِالْجَرَّةِ؟',
        'Hal uqārinu lawnahu bi-l-jarra?',
        'Shall I compare its colour with the jar?'
      ),
      line(
        'ضَعْهُمَا مَعًا فِي الضَّوْءِ.',
        'Ḍaʿhumā maʿan fi ḍ-ḍawʾ.',
        'Put them together in the light.'
      ),
      line(
        'الطِّينُ أَفْتَحُ مِنَ الْجَرَّةِ.',
        'Aṭ-ṭīnu aftaḥu mina l-jarra.',
        'The clay is lighter than the jar.'
      ),
      line(
        'سَنَكْتُبُ ذَلِكَ عَلَى الْبِطَاقَةِ.',
        'Sanaktubu dhālika ʿala l-biṭāqa.',
        'We’ll write that on the card.'
      ),
      'The illustrator draws a light patch and a darker one, each beside the correct label.'
    ),
    again(
      27,
      1,
      'An artist is writing descriptions for visitors who explore the collection by touch. Ask her about texture.',
      line(
        'أُرِيدُ وَصْفًا لِمَنْ يَلْمِسُ الْأَشْيَاءَ بِيَدِهِ.',
        'Urīdu waṣfan li-man yalmisu l-ashyāʾa bi-yadih.',
        'I want a description for someone feeling the objects by hand.'
      ),
      0,
      'A texture comparison works here. A colour comparison wouldn’t answer her request.'
    )
  ),
  request(
    'JOU-MKT-4',
    'Marketplace',
    35,
    'letter',
    'daftar',
    0,
    'Back with a longer list',
    'Adnan',
    'Adnan hoped the family would be out. He dislikes asking for money back. At their door he learns why they needed it. On the way home he has lent them more.',
    line(
      'ذَهَبْنَا لِنَسْتَرِدَّ ثَلَاثَةَ دَرَاهِمَ فَأَقْرَضْتُهُمْ دِرْهَمَيْنِ آخَرَيْنِ.',
      'Dhahabnā li-nastaridda thalāthata darāhima fa-aqraḍtuhum dirhamayni ākharayn.',
      'We went to collect three dirhams and I lent them another two.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ نُسَجِّلُ الْمَبْلَغَيْنِ مَعًا؟',
        'Hal nusajjilu l-mablaghayni maʿan?',
        'Shall we record the two amounts together?'
      ),
      line(
        'نَعَمْ، وَنَكْتُبُ الْمَجْمُوعَ دُونَ زِيَادَةٍ.',
        'Naʿam, wa-naktubu l-majmūʿa dūna ziyāda.',
        'Yes. Write the total with nothing added.'
      ),
      line(
        'الْمَجْمُوعُ خَمْسَةُ دَرَاهِمَ فَقَطْ.',
        'Al-majmūʿu khamsatu darāhima faqaṭ.',
        'The total is just five dirhams.'
      ),
      line(
        'نُعْطِيهِمْ نُسْخَةً مِنَ الْحِسَابِ.',
        'Nuʿṭīhim nuskhatan mina l-ḥisāb.',
        'We’ll give them a copy of the account.'
      ),
      'Adnan and the family each have a copy of the five-dirham total. Both figures appear on the same line.'
    ),
    path(
      3,
      'share',
      line(
        'مَتَى يَسْتَطِيعُونَ السَّدَادَ؟',
        'Matā yastaṭīʿūna s-sadād?',
        'When can they repay it?'
      ),
      line(
        'بَعْدَ الْحَصَادِ. لَا حَاجَةَ إِلَى الِاسْتِعْجَالِ.',
        'Baʿda l-ḥaṣād. Lā ḥājata ila l-istiʿjāl.',
        'After harvest. There’s no need to hurry.'
      ),
      line(
        'نَنْتَظِرُ حَتَّى يَنْتَهِيَ الْحَصَادُ.',
        'Nantaẓiru ḥattā yantahiya l-ḥaṣād.',
        'We’ll wait until the harvest ends.'
      ),
      line(
        'وَلَا نَطْلُبُ أَكْثَرَ مِمَّا أَعْطَيْنَاهُمْ.',
        'Wa-lā naṭlubu akthara mimmā aʿṭaynāhum.',
        'And we’ll ask for no more than we gave them.'
      ),
      'The scribe writes “after harvest” on both slips. The amount stays the same.'
    ),
    again(
      23,
      4,
      'A scribe is recording the price of flour and a separate delivery charge. Offer to put the amounts together.',
      line(
        'عِنْدِي ثَمَنُ الدَّقِيقِ وَأُجْرَةُ النَّقْلِ.',
        'ʿIndī thamanu d-daqīqi wa-ujratu n-naql.',
        'I have the price of flour and the transport charge.'
      ),
      0,
      'The dual word for two amounts works here too.'
    )
  ),
  request(
    'JOU-MKT-5',
    'Marketplace',
    36,
    'jar',
    'lawn',
    6,
    'Without a coin',
    'Hala',
    'Hala likes walking through the market before it opens. She chooses one thing with her eyes alone. You have until the gate to work out which.',
    line(
      'اِخْتَرْتُ شَيْئًا وَلَمْ أَشْتَرِهِ. هَلْ عَرَفْتَ مَا هُوَ؟',
      'Ikhtartu shayʾan wa-lam ashtarih. Hal ʿarafta mā huwa?',
      'I chose something and didn’t buy it. Have you worked out what it is?'
    ),
    path(
      1,
      'trade',
      line('مَا لَوْنُهُ؟', 'Mā lawnuh?', 'What colour is it?'),
      line(
        'أَخْضَرُ مِنَ الْخَارِجِ وَأَبْيَضُ مِنَ الدَّاخِلِ.',
        'Akhḍaru mina l-khāriji wa-abyaḍu mina d-dākhil.',
        'Green outside and white inside.'
      ),
      line(
        'أَظُنُّهُ الْكُوبَ الْأَخْضَرَ.',
        'Aẓunnuhu l-kūba l-akhḍar.',
        'I think it’s the green cup.'
      ),
      line(
        'نَعَمْ، وَمِقْبَضُهُ إِلَى الْيَسَارِ.',
        'Naʿam, wa-miqbaḍuhu ila l-yasār.',
        'Yes, and its handle is on the left.'
      ),
      'Hala remembers the green cup by its handle. It stays on the shelf.'
    ),
    path(
      3,
      'share',
      line(
        'عِنْدَ أَيِّ دُكَّانٍ تَوَقَّفْنَا مَرَّتَيْنِ؟',
        'ʿInda ayyi dukkānin tawaqqafnā marratayn?',
        'Which stall did we stop at twice?'
      ),
      line(
        'عِنْدَ صَانِعِ الْفَخَّارِ. تَذَكَّرْ مَا كَانَ بِجَانِبِ الْإِبْرِيقِ.',
        'ʿInda ṣāniʿi l-fakhkhār. Tadhakkar mā kāna bi-jānibi l-ibrīq.',
        'The potter’s. Remember what was beside the jug.'
      ),
      line(
        'اِخْتَرْتِ الْكُوبَ الْمُجَاوِرَ لِلْإِبْرِيقِ.',
        'Ikhtarti l-kūba l-mujāwira li-l-ibrīq.',
        'You chose the cup next to the jug.'
      ),
      line(
        'أَصَبْتَ. غَدًا دَوْرُكَ فِي الِاخْتِيَارِ.',
        'Aṣabt. Ghadan dawruka fi l-ikhtiyār.',
        'You got it. Tomorrow it’s your turn to choose.'
      ),
      'The potter leaves the two pieces together. Tomorrow Hala will do the guessing.'
    ),
    again(
      15,
      2,
      'A potter remembers the shape of a missing cup but needs a colour for the label.',
      line(
        'أَعْرِفُ شَكْلَ الْكُوبِ. مَاذَا أَكْتُبُ فِي خَانَةِ اللَّوْنِ؟',
        'Aʿrifu shakla l-kūb. Mādhā aktubu fī khānati l-lawn?',
        'I know the shape of the cup. What do I put in the colour box?'
      ),
      0,
      'A short question can ask about one property without asking for the whole description.'
    )
  ),
  request(
    'JOU-MKT-6',
    'Marketplace',
    3,
    'jar',
    'sahib',
    1,
    'Six cups',
    'Rida',
    'One borrowed cup leaves the house with Rida. Every stop on the way to return it turns into a visit. Now the basket holds six cups.',
    line(
      'خَرَجْنَا بِكُوبٍ وَاحِدٍ وَهَا نَحْنُ نَعُودُ بِسِتَّةٍ!',
      'Kharajnā bi-kūbin wāḥidin wa-hā naḥnu naʿūdu bi-sitta!',
      'We set out with one cup and now we’re coming back with six!'
    ),
    path(
      3,
      'share',
      line('لِمَنْ هَذِهِ الْأَكْوَابُ؟', 'Li-man hādhihi l-akwāb?', 'Whose cups are these?'),
      line(
        'أَعْطَتْنَا كُلُّ أُسْرَةٍ كُوبَيْنِ لِنُعِيدَهُمَا.',
        'Aʿṭatnā kullu usratin kūbayni li-nuʿīdahumā.',
        'Each household gave us two cups to return.'
      ),
      line(
        'نَكْتُبُ اسْمًا لِكُلِّ زَوْجٍ.',
        'Naktubu sman li-kulli zawj.',
        'We’ll write a name for each pair.'
      ),
      line(
        'يَكْفِي إِذًا ثَلَاثُ بِطَاقَاتٍ.',
        'Yakfī idhan thalāthu biṭāqāt.',
        'Three labels will do then.'
      ),
      'The courier ties a label to each pair. Tomorrow’s route has only three stops.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ أَعَدْنَا الْكُوبَ الْأَوَّلَ؟',
        'Hal aʿadnā l-kūba l-awwal?',
        'Did we return the first cup?'
      ),
      line(
        'نَعَمْ. وَهَذِهِ السِّتَّةُ هَدِيَّةٌ لِبَيْتِ الضِّيَافَةِ.',
        'Naʿam. Wa-hādhihi s-sittatu hadiyyatun li-bayti ḍ-ḍiyāfa.',
        'Yes. These six are a gift for the guest house.'
      ),
      line(
        'سِتَّةُ أَكْوَابٍ لِبَيْتِ الضِّيَافَةِ.',
        'Sittatu akwābin li-bayti ḍ-ḍiyāfa.',
        'Six cups for the guest house.'
      ),
      line(
        'وَالْكُوبُ الْأَوَّلُ عِنْدَ صَاحِبِهِ.',
        'Wa-l-kūbu l-awwalu ʿinda ṣāḥibih.',
        'And the first cup is with its owner.'
      ),
      'Six new places are set for tea. The original cup is back at its own house.'
    ),
    again(
      33,
      5,
      'A tray of unmarked cups has reached dispatch. Ask for the owners.',
      line(
        'لَا أَجِدُ أَيَّ اسْمٍ عَلَى الصِّينِيَّةِ.',
        'Lā ajidu ayya smin ʿala ṣ-ṣīniyya.',
        'I can’t find a name on the tray.'
      ),
      0,
      'Use “whose” when the number is clear and the owners are unknown.'
    )
  ),
];
export const marketTrailStops = {
  'JOU-MKT-1': {
    station: 4,
    route: [4, 6],
    title: 'Two observations',
    prompt: 'Record what Suhayl saw on the outward and return walks.',
    speech: line(
      'أَصِفُ مَا رَأَيْتُهُ مَرَّتَيْنِ.',
      'Aṣifu mā raʾaytuhu marratayn.',
      'I’m describing what I saw on the two visits.'
    ),
    options: [
      line('مَفْتُوحٌ', 'Maftūḥ', 'Open'),
      line('مُغْلَقٌ', 'Mughlaq', 'Closed'),
      line('مَكْسُورٌ', 'Maksūr', 'Broken'),
    ],
    sequence: [1, 0],
    outcome: 'Closed first, open later. Neither observation says the door was broken.',
  },
  'JOU-MKT-2': {
    station: 2,
    title: 'One more question',
    prompt: 'Which question will make Mazhar give you a number?',
    speech: line(
      'لَدَيَّ مِلْحٌ كَثِيرٌ فِي الْمَخْزَنِ.',
      'Ladayya milḥun kathīrun fi l-makhzan.',
      'I have plenty of salt in the storehouse.'
    ),
    options: [
      line('هَلْ عِنْدَكَ مِلْحٌ؟', 'Hal ʿindaka milḥ?', 'Do you have salt?'),
      line('أَيْنَ الْمِلْحُ؟', 'Ayna l-milḥ?', 'Where is the salt?'),
      line('كَمْ كِيسًا عِنْدَكَ؟', 'Kam kīsan ʿindak?', 'How many bags have you got?'),
    ],
    sequence: [2],
    outcome: 'The first question allows yes. The second asks where. The third asks how many.',
  },
  'JOU-MKT-3': {
    station: 4,
    route: [4, 6],
    title: 'Two samples',
    prompt: 'Choose Salma’s descriptions in the order she gives them.',
    speech: line(
      'الْأَوَّلُ كَالزُّبْدَةِ وَالثَّانِي مِثْلُ الرَّمْلِ.',
      'Al-awwalu ka-z-zubdati wa-th-thānī mithlu r-raml.',
      'The first is like butter and the second is like sand.'
    ),
    options: [line('خَشِنٌ', 'Khashin', 'Rough'), line('نَاعِمٌ', 'Nāʿim', 'Smooth')],
    sequence: [1, 0],
    outcome: 'Her comparison describes a smooth sample first, then a grainy one.',
  },
  'JOU-MKT-4': {
    station: 1,
    title: 'A plain account',
    prompt: 'Choose the total actually lent.',
    speech: line(
      'ثَلَاثَةٌ مِنْ قَبْلُ وَاثْنَانِ الْيَوْمَ.',
      'Thalāthatun min qablu wa-thnāni l-yawm.',
      'Three before and two today.'
    ),
    options: [
      line('دِرْهَمَانِ', 'Dirhamān', 'Two dirhams'),
      line('ثَلَاثَةُ دَرَاهِمَ', 'Thalāthatu darāhim', 'Three dirhams'),
      line('خَمْسَةُ دَرَاهِمَ', 'Khamsatu darāhim', 'Five dirhams'),
    ],
    sequence: [2],
    outcome: 'Three plus two gives five. No interest or fees are added.',
  },
  'JOU-MKT-5': {
    station: 4,
    route: [4, 6],
    title: 'The clue',
    prompt: 'Choose the object, then the side its handle faces.',
    speech: line(
      'أَشْرَبُ مِنْهُ، وَمِقْبَضُهُ إِلَى يَسَارِي.',
      'Ashrabu minh, wa-miqbaḍuhu ilā yasārī.',
      'I drink from it. Its handle is to my left.'
    ),
    options: ['yamin', line('كُوبٌ', 'Kūb', 'A cup'), 'yasar'],
    sequence: [1, 2],
    outcome: 'A cup and a handle to the left. Hala only wanted to look.',
  },
  'JOU-MKT-6': {
    station: 4,
    route: [4, 7],
    title: 'Two counts',
    prompt: 'Mark what Rida carried away from home, then what came back.',
    speech: line(
      'كُوبٌ وَاحِدٌ فِي الذَّهَابِ وَسِتَّةُ أَكْوَابٍ فِي الْعَوْدَةِ.',
      'Kūbun wāḥidun fi dh-dhahābi wa-sittatu akwābin fi l-ʿawda.',
      'One cup on the way out and six on the return.'
    ),
    options: [
      line('سَبْعَةٌ', 'Sabʿa', 'Seven'),
      line('سِتَّةٌ', 'Sitta', 'Six'),
      line('وَاحِدٌ', 'Wāḥid', 'One'),
    ],
    sequence: [2, 1],
    outcome: 'One out, six back. The first cup stayed with its owner.',
  },
};
