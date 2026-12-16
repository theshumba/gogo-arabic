import { request, path, line, again } from './form.js';
export const marketCouncil = [
  request(
    'PET-MKT-1',
    'Marketplace',
    35,
    'jar',
    'qiyas',
    0,
    'Two cups of the same size',
    'Harun',
    'Harun and Bashir have signed the same request for a single measure for grain. Harun brings his cup in his pocket. Bashir carries his with two hands.',
    line(
      'نُرِيدُ مِكْيَالًا وَاحِدًا لِلْجَمِيعِ. أَلَيْسَ كُوبِي مُنَاسِبًا؟',
      'Nurīdu mikyālan wāḥidan li-l-jamīʿ. A-laysa kūbī munāsiban?',
      'We want one measure for everyone. Won’t my cup do?'
    ),
    path(
      4,
      'trade',
      line(
        'كَمْ كُوبًا مِنْ هَذَا يَمْلَأُ ذَاكَ؟',
        'Kam kūban min hādhā yamlaʾu dhāk?',
        'How many cups of this size fill that one?'
      ),
      line(
        'ثَلَاثَةٌ. لَمْ أَتَوَقَّعْ ذَلِكَ.',
        'Thalātha. Lam atawaqqaʿ dhālik.',
        'Three. I didn’t expect that.'
      ),
      line(
        'نَكْتُبُ الْفَرْقَ بَيْنَ الْكُوبَيْنِ.',
        'Naktubu l-farqa bayna l-kūbayn.',
        'We write the difference between the cups.'
      ),
      line('لِيَرَهُ كُلُّ مُشْتَرٍ.', 'Li-yarahu kullu mushtarin.', 'So every buyer can see it.'),
      'At the grain stall three small scoops sit beside the large cup. Each seller can point to the comparison.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تَقْبَلَانِ مِكْيَالَ السُّوقِ؟',
        'Hal taqbalāni mikyāla s-sūq?',
        'Would you both accept the market measure?'
      ),
      line(
        'نَعَمْ، إِذَا رَأَيْنَا عَلَامَتَهُ.',
        'Naʿam, idhā raʾaynā ʿalāmatah.',
        'Yes, if we can see its mark.'
      ),
      line(
        'نَضَعُ مِكْيَالَ السُّوقِ أَمَامَ الْبَائِعَيْنِ.',
        'Naḍaʿu mikyāla s-sūqi amāma l-bāʾiʿayn.',
        'We put the market measure before both sellers.'
      ),
      line('هَذَا الْخَتْمُ وَاضِحٌ.', 'Hādhā l-khatmu wāḍiḥ.', 'That seal is clear.'),
      'The vendors recognise the market seal. A marked measure stays between their two stalls.'
    ),
    again(
      1,
      1,
      'A miller wants to compare a large scoop with a small one. Ask how many will fit.',
      line(
        'أَمَامِي كُوبَانِ مُخْتَلِفَانِ.',
        'Amāmī kūbāni mukhtalifān.',
        'I have two different cups before me.'
      ),
      0,
      'The number of small cups shows the difference in capacity.'
    )
  ),
  request(
    'PET-MKT-2',
    'Marketplace',
    38,
    'letter',
    'dajij',
    0,
    'The cheerful house',
    'Amina',
    'One house on the narrow street hosts large family suppers. Nobody minds the laughter at the table. The complaints begin when the guests go outside to say goodbye.',
    line(
      'تَطُولُ التَّحِيَّةُ عِنْدَ الْبَابِ وَيَسْتَيْقِظُ الْأَطْفَالُ.',
      'Taṭūlu t-taḥiyyatu ʿinda l-bābi wa-yastayqiẓu l-aṭfāl.',
      'The greetings at the door go on and the children wake up.'
    ),
    path(
      2,
      'trade',
      line('أَيْنَ يَرْتَفِعُ الصَّوْتُ؟', 'Ayna yartafiʿu ṣ-ṣawt?', 'Where does it get loud?'),
      line(
        'تَحْتَ نَافِذَةِ الْأَطْفَالِ.',
        'Taḥta nāfidhati l-aṭfāl.',
        'Under the children’s window.'
      ),
      line(
        'نُوَدِّعُ الضُّيُوفَ دَاخِلَ الْبَيْتِ.',
        'Nuwaddiʿu ḍ-ḍuyūfa dākhila l-bayt.',
        'We say goodbye to guests inside the house.'
      ),
      line(
        'لِيَبْقَ عِنْدَنَا وَقْتٌ لِفِنْجَانٍ آخَرَ!',
        'Li-yabqa ʿindanā waqtun li-finjānin ākhar!',
        'So we have time for another cup!'
      ),
      'The last round of coffee and the goodbyes move to the table. The window above the door stays open.'
    ),
    path(
      3,
      'share',
      line(
        'مَتَى يَنَامُ الْأَطْفَالُ؟',
        'Matā yanāmu l-aṭfāl?',
        'When do the children go to sleep?'
      ),
      line('بَعْدَ الْعَشَاءِ بِسَاعَةٍ.', 'Baʿda l-ʿashāʾi bi-sāʿa.', 'An hour after supper.'),
      line(
        'نَخْفِضُ أَصْوَاتَنَا بَعْدَ الْعَشَاءِ.',
        'Nakhfiḍu aṣwātanā baʿda l-ʿashāʾ.',
        'We lower our voices after supper.'
      ),
      line(
        'سَأُذَكِّرُ أَهْلِي بِنَفْسِي.',
        'Sa-udhakkiru ahlī bi-nafsī.',
        'I’ll remind my family myself.'
      ),
      'The host slips a reminder into the invitation. Amina’s children sleep through the next family visit.'
    ),
    again(
      3,
      6,
      'A tea host would like to know when to end a visit before the children’s bedtime.',
      line('لَا أُرِيدُ أَنْ أُوقِظَهُمْ.', 'Lā urīdu an ūqiẓahum.', 'I don’t want to wake them.'),
      1,
      'The question with “when” establishes bedtime.'
    )
  ),
  request(
    'PET-MKT-3',
    'Marketplace',
    39,
    'cart',
    'tabur',
    0,
    'The first place in the yard',
    'Rashid',
    'Two traders point to the same pitch. Rashid arrived first with one basket. His neighbour’s cart has five crates. The eldest trader in the yard has a third suggestion.',
    line(
      'وَصَلْتُ قَبْلَ الْجَمِيعِ. أَلَا يَحِقُّ لِي أَنْ أَخْتَارَ أَوَّلًا؟',
      'Waṣaltu qabla l-jamīʿ. A-lā yaḥiqqu lī an akhtāra awwalan?',
      'I arrived before everyone else. Shouldn’t I get first choice?'
    ),
    path(
      7,
      'trade',
      line(
        'أَيْنَ تَسَعُ السَّاحَةُ الْعَرَبَةَ؟',
        'Ayna tasaʿu s-sāḥatu l-ʿaraba?',
        'Where is there room for the cart in the yard?'
      ),
      line('عِنْدَ الْحَائِطِ فَقَطْ.', 'ʿInda l-ḥāʾiṭi faqaṭ.', 'Only by the wall.'),
      line(
        'نَتْرُكُ جَانِبَ الْحَائِطِ لِلْعَرَبَةِ.',
        'Natruku jāniba l-ḥāʾiṭi li-l-ʿaraba.',
        'We leave the space by the wall for the cart.'
      ),
      line(
        'إِذَنْ أَخْتَارُ أَوَّلًا مِنَ الْبَاقِي.',
        'Idhan akhtāru awwalan mina l-bāqī.',
        'Then I get first choice of the rest.'
      ),
      'The cart goes against the wall. Rashid chooses a place for his basket beside the gate.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا اقْتَرَحَ أَكْبَرُ التُّجَّارِ سِنًّا؟',
        'Mādhā iqtaraḥa akbaru t-tujjāri sinnan?',
        'What did the oldest trader suggest?'
      ),
      line(
        'أَنْ نَتَنَاوَبَ عَلَى هَذَا الْمَكَانِ.',
        'An natanāwaba ʿalā hādha l-makān.',
        'That we take turns using this spot.'
      ),
      line(
        'نَتَبَادَلُ الْمَكَانَ عِنْدَ الظُّهْرِ.',
        'Natabādalu l-makāna ʿinda ẓ-ẓuhr.',
        'We exchange places at noon.'
      ),
      line(
        'سَتَكُونُ السَّلَّةُ فَارِغَةً حِينَئِذٍ.',
        'Satakūnu s-sallatu fārighatan ḥīnaʾidhin.',
        'The basket will be empty by then.'
      ),
      'Rashid turns the ticket over at noon. The cart rolls in as he lifts the last date from the basket.'
    ),
    again(
      31,
      4,
      'A porter needs a place big enough to unload. Ask about the cart.',
      line(
        'أَيْنَ أُنْزِلُ الصَّنَادِيقَ؟',
        'Ayna unzilu ṣ-ṣanādīq?',
        'Where shall I unload the crates?'
      ),
      0,
      'The question about space identifies a place to unload.'
    )
  ),
  request(
    'PET-MKT-4',
    'Marketplace',
    35,
    'letter',
    'rukhsa',
    0,
    'His grandfather’s stall',
    'Khalil',
    'Khalil sets a wooden scoop on the desk. His grandfather sold flour by the gate. A new rule reserves that gate for deliveries. Khalil has never seen the notice.',
    line(
      'وَرِثْتُ الْمِغْرَفَةَ عَنْ جَدِّي. أَيْنَ أَبِيعُ الدَّقِيقَ؟',
      'Warithtu l-mighrafata ʿan jaddī. Ayna abīʿu d-daqīq?',
      'I inherited the scoop from my grandfather. Where can I sell flour?'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ قَرَأْتَ الْإِعْلَانَ الْجَدِيدَ؟',
        'Hal qaraʾta l-iʿlāna l-jadīd?',
        'Have you read the new notice?'
      ),
      line(
        'لَمْ أَرَهُ. مَتَى عُلِّقَ؟',
        'Lam arah. Matā ʿulliq?',
        'I didn’t see it. When did it go up?'
      ),
      line(
        'نُوَضِّحُ أَنَّ الْبَابَ لِلتَّسْلِيمِ فَقَطْ.',
        'Nuwaḍḍiḥu anna l-bāba li-t-taslīmi faqaṭ.',
        'We explain that the gate is for deliveries only.'
      ),
      line(
        'الْآنَ فَهِمْتُ سَبَبَ الزِّحَامِ.',
        'Al-āna fahimtu sababa z-ziḥām.',
        'Now I understand why it is so busy.'
      ),
      'Khalil carries the old scoop to another pitch. The date of the change is added to the notice.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ يُنَاسِبُكَ مَكَانٌ بِجَانِبِ الْمَطْحَنَةِ؟',
        'Hal yunāsibuka makānun bi-jānibi l-maṭḥana?',
        'Would a place by the mill suit you?'
      ),
      line(
        'نَعَمْ، إِنْ كَانَ لِلْبَيْعِ.',
        'Naʿam, in kāna li-l-bayʿ.',
        'Yes, if selling is allowed there.'
      ),
      line(
        'نَطْلُبُ مَكَانًا قُرْبَ الْمَطْحَنَةِ.',
        'Naṭlubu makānan qurba l-maṭḥana.',
        'We request a space near the mill.'
      ),
      line(
        'سَأَحْمِلُ الْمِغْرَفَةَ مَعِي.',
        'Sa-aḥmilu l-mighrafata maʿī.',
        'I’ll take the scoop with me.'
      ),
      'The miller shows Khalil his grandfather’s old initials on the mill wall. The market clerk reserves the empty pitch beside them.'
    ),
    again(
      1,
      2,
      'A miller is helping a new trader find a space close by. Offer the spot beside his mill.',
      line('عِنْدَنَا مَكَانٌ فَارِغٌ.', 'ʿIndanā makānun fārigh.', 'We have an empty space.'),
      1,
      'The offer of a place by the mill gives the seller a choice.'
    )
  ),
  request(
    'PET-MKT-5',
    'Marketplace',
    25,
    'letter',
    'shahid',
    0,
    'The complaint in the margin',
    'Nawal',
    'The first complaint says that Nawal moved a stall. Her reply says her neighbour did. Both women arrived after the stall had moved.',
    line(
      'اِتَّهَمَتْنِي جَارَتِي بِغَيْرِ دَلِيلٍ. أَنَا مُتَأَكِّدَةٌ أَنَّهَا فَعَلَتْ ذَلِكَ.',
      'Ittahamatnī jāratī bi-ghayri dalīl. Anā mutaʾakkidatun annahā faʿalat dhālik.',
      'My neighbour accused me without evidence. I’m certain she did it.'
    ),
    path(
      4,
      'trade',
      line(
        'مَا الَّذِي رَأَيْتِهِ بِنَفْسِكِ؟',
        'Mā lladhī raʾaytihi bi-nafsik?',
        'What did you see for yourself?'
      ),
      line(
        'رَأَيْتُ الطَّاوِلَةَ فِي غَيْرِ مَكَانِهَا.',
        'Raʾaytu ṭ-ṭāwilata fī ghayri makānihā.',
        'I saw the table out of place.'
      ),
      line(
        'وَجَدْنَا الطَّاوِلَةَ فِي مَكَانٍ آخَرَ.',
        'Wajadnā ṭ-ṭāwilata fī makānin ākhar.',
        'We found the table somewhere else.'
      ),
      line(
        'هَذَا مَا رَأَيْتُهُ فِعْلًا.',
        'Hādhā mā raʾaytuhu fiʿlan.',
        'That really is what I saw.'
      ),
      'The new account keeps the change of place. Both names come out of the accusation.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَدْعُو جَارَتَكِ لِنَسْمَعَ مِنْهَا؟',
        'Hal nadʿū jārataki li-nasmaʿa minhā?',
        'Shall we invite your neighbour to hear her side?'
      ),
      line(
        'نَعَمْ، بِشَرْطِ أَنْ تَسْمَعَنِي أَيْضًا.',
        'Naʿam, bi-sharṭi an tasmaʿanī ayḍan.',
        'Yes, provided she hears me too.'
      ),
      line(
        'نَسْمَعُ مِنْ كِلْتَا الْجَارَتَيْنِ.',
        'Nasmaʿu min kiltā l-jāratayn.',
        'We hear from both neighbours.'
      ),
      line(
        'سَأَتْرُكُ لَهَا الْكَلِمَةَ أَوَّلًا.',
        'Sa-atruku lahā l-kalimata awwalan.',
        'I’ll let her speak first.'
      ),
      'The two neighbours agree on a position for the table. A paper under its leg marks the spot.'
    ),
    again(
      34,
      2,
      'A surveyor is taking a statement from a woman who passed a moved marker. Ask what she actually saw.',
      line(
        'لَا أَعْرِفُ مَنْ نَقَلَ الْحَجَرَ.',
        'Lā aʿrifu man naqala l-ḥajar.',
        'I don’t know who moved the stone.'
      ),
      0,
      'Ask for her own observation. The person responsible is unknown.'
    )
  ),
  request(
    'PET-MKT-6',
    'Marketplace',
    23,
    'letter',
    'milh',
    0,
    'Three letters about salt',
    'Mazhar',
    'Three towns have written about the price of salt. The local details differ. In each letter the same sentence has been copied, right down to the same smudge.',
    line(
      'هَلْ نَعُدُّ هَذِهِ الْجُمْلَةَ ثَلَاثَ شَهَادَاتٍ؟',
      'Hal naʿuddu hādhihi l-jumlata thalātha shahādāt?',
      'Should we count this sentence as three statements?'
    ),
    path(
      2,
      'trade',
      line(
        'مَنْ كَتَبَ الْجُمْلَةَ أَوَّلًا؟',
        'Man kataba l-jumlata awwalan?',
        'Who wrote the sentence first?'
      ),
      line(
        'كَاتِبٌ وَاحِدٌ أَرْسَلَ نَمُوذَجًا لِلْبُلْدَانِ الثَّلَاثَةِ.',
        'Kātibun wāḥidun arsala namūdhajan li-l-buldāni th-thalātha.',
        'One clerk sent a model to the three towns.'
      ),
      line(
        'نَذْكُرُ مَصْدَرَ الْجُمْلَةِ الْمُشْتَرَكَ.',
        'Nadhkuru maṣdara l-jumlati l-mushtarak.',
        'We name the common source of the sentence.'
      ),
      line(
        'وَنَحْفَظُ الرَّسَائِلَ الثَّلَاثَ.',
        'Wa-naḥfaẓu r-rasāʾila th-thalāth.',
        'And we keep all three letters.'
      ),
      'One strip identifies the common wording. The three local accounts stay separate underneath.'
    ),
    path(
      3,
      'share',
      line(
        'مَا الَّذِي يَخْتَلِفُ مِنْ بَلَدٍ إِلَى آخَرَ؟',
        'Mā lladhī yakhtalifu min baladin ilā ākhar?',
        'What differs from town to town?'
      ),
      line(
        'ثَمَنُ الْكِيسِ وَوَزْنُهُ وَأُجْرَةُ النَّقْلِ.',
        'Thamanu l-kīsi wa-waznuhu wa-ujratu n-naql.',
        'The bag price, weight and transport cost.'
      ),
      line(
        'نَطْلُبُ وَزْنَ الْمِلْحِ فِي كُلِّ كِيسٍ.',
        'Naṭlubu wazna l-milḥi fī kulli kīs.',
        'We ask for the weight of salt in each bag.'
      ),
      line(
        'سَأَجْمَعُ الْأَوْزَانَ فِي جَدْوَلٍ.',
        'Sa-ajmaʿu l-awzāna fī jadwal.',
        'I’ll put the weights in a table.'
      ),
      'The middle town’s bags turn out to be twice the size. Mazhar adds a column for the cost of transport.'
    ),
    again(
      26,
      4,
      'An archivist sees the same opening in five old letters. Ask about authorship.',
      line(
        'تَتَكَرَّرُ هَذِهِ الْجُمْلَةُ.',
        'Tatakarraru hādhihi l-jumla.',
        'This sentence keeps turning up.'
      ),
      0,
      'The question with “who” locates the original writer.'
    )
  ),
];
export const marketCouncilStops = {
  'PET-MKT-1': {
    station: 2,
    title: 'The scoop test',
    prompt: 'How many small cups fill two large cups?',
    speech: line(
      'نَمْلَأُ الْكُوبَ الْكَبِيرَ بِثَلَاثَةِ أَكْوَابٍ صَغِيرَةٍ.',
      'Namlaʾu l-kūba l-kabīra bi-thalāthati akwābin ṣaghīra.',
      'We fill the large cup with three small cups.'
    ),
    options: ['num_3', 'num_6', 'num_2'],
    sequence: [1],
    outcome: 'Three for each large cup gives six small cups.',
  },
  'PET-MKT-2': {
    station: 4,
    title: 'The short version',
    prompt: 'Where are goodbyes disturbing the neighbours?',
    speech: line(
      'نَسْمَعُهُمْ عِنْدَ الْبَابِ فَقَطْ.',
      'Nasmaʿuhum ʿinda l-bābi faqaṭ.',
      'We only hear them by the door.'
    ),
    options: ['bab', 'tawila', 'matbakh'],
    sequence: [0],
    outcome: 'The doorway is under the window. Dinner itself can continue.',
  },
  'PET-MKT-3': {
    station: 4,
    route: [4, 3, 7],
    title: 'Three claims',
    prompt: 'Which principle is Rashid using?',
    speech: line(
      'لَوْ تَأَخَّرْتُ لَوَقَفْتُ فِي آخِرِ الصَّفِّ.',
      'Law taʾakhkhartu la-waqaftu fī ākhiri ṣ-ṣaff.',
      'If I’d been late I would have stood at the end of the queue.'
    ),
    options: [
      line('مِسَاحَةُ الْمَكَانِ', 'Misāḥatu l-makān', 'The size of the space'),
      line('التَّنَاوُبُ', 'At-tanāwub', 'Taking turns'),
      line('تَرْتِيبُ الْوُصُولِ', 'Tartību l-wuṣūl', 'The order of arrival'),
    ],
    sequence: [2, 0, 1],
    outcome: 'Three different principles apply. Time of arrival, space available and taking turns.',
    further: [
      {
        who: 'The cart owner',
        prompt: 'What does the owner need you to consider?',
        speech: line(
          'لَا تَتَّسِعُ الزَّاوِيَةُ لِعَرَبَتِي.',
          'Lā tattasiʿu z-zāwiyatu li-ʿarabatī.',
          'My cart won’t fit in the corner.'
        ),
      },
      {
        who: 'The oldest trader',
        prompt: 'Which arrangement is he suggesting?',
        speech: line(
          'لَكَ الصَّبَاحُ وَلِجَارِكَ بَعْدَ الظُّهْرِ.',
          'Laka ṣ-ṣabāḥu wa-li-jārika baʿda ẓ-ẓuhr.',
          'The morning is yours and the afternoon is your neighbour’s.'
        ),
      },
    ],
  },
  'PET-MKT-4': {
    station: 4,
    title: 'Read the notice',
    prompt: 'Which activity is allowed at the gate?',
    speech: line(
      'يُسْمَحُ بِتَسْلِيمِ الْبَضَائِعِ هُنَا وَلَا يُسْمَحُ بِبَيْعِهَا.',
      'Yusmaḥu bi-taslīmi l-baḍāʾiʿi hunā wa-lā yusmaḥu bi-bayʿihā.',
      'Goods may be delivered here but may not be sold.'
    ),
    options: [
      line('بَيْعُ الدَّقِيقِ', 'Bayʿu d-daqīq', 'Selling flour'),
      line('تَسْلِيمُ الدَّقِيقِ', 'Taslīmu d-daqīq', 'Delivering flour'),
    ],
    sequence: [1],
    outcome: 'The prohibition follows the second clause. It applies to selling at this gate.',
  },
  'PET-MKT-5': {
    station: 4,
    route: [4, 2],
    title: 'Observation or inference',
    prompt: 'Classify Nawal’s sentence.',
    speech: line(
      'أَظُنُّ أَنَّ جَارَتِي نَقَلَتِ الطَّاوِلَةَ.',
      'Aẓunnu anna jāratī naqalati ṭ-ṭāwila.',
      'I think my neighbour moved the table.'
    ),
    options: [
      line('مُشَاهَدَةٌ', 'Mushāhada', 'Observation'),
      line('ظَنٌّ', 'Ẓann', 'Supposition'),
    ],
    sequence: [1, 0],
    outcome: '“I think” marks the claim. “I saw” introduces what the neighbour observed.',
    further: [
      {
        who: 'The neighbour',
        prompt: 'Classify her account of the street.',
        speech: line(
          'رَأَيْتُ الطَّاوِلَةَ عِنْدَ الْبَابِ.',
          'Raʾaytu ṭ-ṭāwilata ʿinda l-bāb.',
          'I saw the table by the door.'
        ),
      },
    ],
  },
  'PET-MKT-6': {
    station: 4,
    title: 'A shared sentence',
    prompt: 'Which line can appear unchanged in all three towns?',
    speech: line(
      'يَخْتَلِفُ الثَّمَنُ وَلَكِنَّ الطَّلَبَ وَاحِدٌ.',
      'Yakhtalifu th-thamanu wa-lākinna ṭ-ṭalaba wāḥid.',
      'The price varies but the request is the same.'
    ),
    options: [
      line('ثَمَنُ الْكِيسِ دِرْهَمَانِ.', 'Thamanu l-kīsi dirhamān.', 'A bag costs two dirhams.'),
      line(
        'ثَمَنُ الْكِيسِ ثَلَاثَةُ دَرَاهِمَ.',
        'Thamanu l-kīsi thalāthatu darāhim.',
        'A bag costs three dirhams.'
      ),
      line(
        'نَطْلُبُ مُرَاجَعَةَ ثَمَنِ الْمِلْحِ.',
        'Naṭlubu murājaʿata thamani l-milḥ.',
        'We ask for a review of the price of salt.'
      ),
    ],
    sequence: [2],
    outcome: 'Only the request avoids giving a particular price.',
  },
};
