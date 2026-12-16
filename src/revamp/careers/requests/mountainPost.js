import { request, path, line, again } from './form.js';
export const mountainPost = [
  request(
    'SCR-MTN-01',
    'Mountain',
    25,
    'letter',
    'thalj',
    0,
    'Something other than sugar',
    'Nayla',
    'Her cousin has never seen snow. Four attempts at describing it have ended with a picture of a sugar bowl.',
    line(
      'كُلَّمَا وَصَفْتُ الثَّلْجَ تَخَيَّلَتْ سُكَّرًا.',
      'Kullamā waṣaftu th-thalja takhayyalat sukkaran.',
      'Whenever I describe snow she imagines sugar.'
    ),
    path(
      2,
      'trade',
      line(
        'مَاذَا يَحْدُثُ لَهُ فِي يَدِكِ؟',
        'Mādhā yaḥduthu lahu fī yadik?',
        'What happens to it in your hand?'
      ),
      line(
        'يَذُوبُ وَيُبَلِّلُ أَصَابِعِي.',
        'Yadhūbu wa-yuballilu aṣābiʿī.',
        'It melts and wets my fingers.'
      ),
      line(
        'يَصِيرُ الثَّلْجُ مَاءً فِي يَدِي.',
        'Yaṣīru th-thalju māʾan fī yadī.',
        'Snow turns to water in my hand.'
      ),
      line(
        'لَنْ تَفْتَحَ عُلْبَةَ السُّكَّرِ الْآنَ.',
        'Lan taftaḥa ʿulbata s-sukkari l-ān.',
        'She won’t open the sugar tin now.'
      ),
      'A small wet mark on the sheet gives Nayla an idea for a second drawing.'
    ),
    path(
      3,
      'share',
      line(
        'كَيْفَ يَبْدُو الطَّرِيقُ بَعْدَهُ؟',
        'Kayfa yabdū ṭ-ṭarīqu baʿdah?',
        'What does the road look like afterwards?'
      ),
      line(
        'أَبْيَضُ إِلَّا مَوَاضِعَ أَقْدَامِنَا.',
        'Abyaḍu illā mawāḍiʿa aqdāminā.',
        'White except for our footprints.'
      ),
      line(
        'تَظْهَرُ آثَارُ أَقْدَامِنَا فِي الثَّلْجِ.',
        'Taẓharu āthāru aqdāminā fi th-thalj.',
        'Our footprints show in the snow.'
      ),
      line('سَأَرْسُمُ أَثَرَ قَدَمِي.', 'Sa-arsumu athara qadamī.', 'I’ll draw my footprint.'),
      'The illustrator leaves most of the road white. Five little marks cross it.'
    ),
    again(
      27,
      4,
      'An illustrator wants a view of the road after a storm. Ask for its appearance.',
      line('مَرَّ الْإِعْصَارُ.', 'Marra l-iʿṣār.', 'The storm has passed.'),
      1,
      'The question about the road asks how a scene has changed.'
    ),
    [
      line('لَيْتَكِ تَرَيْنَهُ.', 'Laytaki taraynah.', 'I wish you could see it.'),
      line(
        'أَصِفُ لَكِ الْبَرْدَ غَدًا.',
        'Aṣifu laki l-barda ghadan.',
        'I’ll describe the cold tomorrow.'
      ),
    ]
  ),
  request(
    'SCR-MTN-02',
    'Mountain',
    23,
    'letter',
    'iyada',
    0,
    'One thing left unsaid',
    'Hadi',
    'After a visit to the clinic Hadi wants to correct something he told the nurse. He asks for a private note.',
    line(
      'سَأَلَتْنِي الْمُمَرِّضَةُ مَتَى بَدَأَ الْأَلَمُ. لَمْ أُجِبْ بِدِقَّةٍ.',
      'Saʾalatnī l-mumarriḍatu matā badaʾa l-alam. Lam ujib bi-diqqa.',
      'The nurse asked when the pain started. I didn’t answer accurately.'
    ),
    path(
      4,
      'trade',
      line('مَاذَا تَذَكَّرْتَ الْآنَ؟', 'Mādhā tadhakkarta l-ān?', 'What do you remember now?'),
      line(
        'بَدَأَ قَبْلَ السَّفَرِ بِيَوْمٍ.',
        'Badaʾa qabla s-safari bi-yawm.',
        'It began a day before the trip.'
      ),
      line(
        'بَدَأَ الْأَلَمُ قَبْلَ السَّفَرِ بِيَوْمٍ.',
        'Badaʾa l-alamu qabla s-safari bi-yawm.',
        'The pain began a day before the journey.'
      ),
      line(
        'سَأَحْمِلُ الرِّسَالَةَ إِلَيْهَا.',
        'Sa-aḥmilu r-risālata ilayhā.',
        'I’ll take the letter to her.'
      ),
      'Hadi checks the date against his travel ticket and seals the correction.'
    ),
    path(
      3,
      'share',
      line(
        'أَتُفَضِّلُ أَنْ تَتَحَدَّثَ إِلَيْهَا مُبَاشَرَةً؟',
        'A-tufaḍḍilu an tataḥaddatha ilayhā mubāsharatan?',
        'Would you prefer to speak to her directly?'
      ),
      line('نَعَمْ، عَلَى انْفِرَادٍ.', 'Naʿam, ʿalā infirād.', 'Yes, privately.'),
      line(
        'أَوَدُّ تَصْحِيحَ جَوَابِي عَلَى انْفِرَادٍ.',
        'Awaddu taṣḥīḥa jawābī ʿalā infirād.',
        'I’d like to correct my answer privately.'
      ),
      line(
        'هَذَا يَكْفِي لِلْمَكْتَبِ.',
        'Hādhā yakfī li-l-maktab.',
        'That’s enough for the desk.'
      ),
      'The nurse receives only a request to talk. Hadi keeps the details for the private conversation.'
    ),
    again(
      37,
      2,
      'A receptionist is updating the time of an old visit. Ask what the visitor now recalls.',
      line(
        'لَقَدْ تَذَكَّرْتُ شَيْئًا.',
        'Laqad tadhakkartu shayʾan.',
        'I’ve remembered something.'
      ),
      0,
      'The question invites a correction in the visitor’s own words.'
    ),
    [
      line('شُكْرًا لِوَقْتِكِ.', 'Shukran li-waqtik.', 'Thank you for your time.'),
      line('سَأَحْضُرُ بِنَفْسِي.', 'Sa-aḥḍuru bi-nafsī.', 'I’ll come in person.'),
    ]
  ),
  request(
    'SCR-MTN-03',
    'Mountain',
    18,
    'letter',
    'saqf',
    0,
    'The roof and the neighbour',
    'Husayn',
    'A storm lifted the roof. His daughter in the valley worries about every gust. He wants her to know the truth and where he’ll sleep tonight.',
    line(
      'لَا أَسْتَطِيعُ أَنْ أَقُولَ إِنَّ السَّقْفَ فِي مَكَانِهِ.',
      'Lā astaṭīʿu an aqūla inna s-saqfa fī makānih.',
      'I can’t say the roof is in place.'
    ),
    path(
      2,
      'trade',
      line('أَيْنَ تَبِيتُ اللَّيْلَةَ؟', 'Ayna tabītu l-layla?', 'Where will you spend tonight?'),
      line(
        'عِنْدَ جَارِي مَعَ أَهْلِهِ.',
        'ʿInda jārī maʿa ahlih.',
        'At my neighbour’s with his family.'
      ),
      line(
        'طَارَ السَّقْفُ وَأَنَا عِنْدَ جَارِي بِخَيْرٍ.',
        'Ṭāra s-saqfu wa-anā ʿinda jārī bi-khayr.',
        'The roof blew off and I’m well at my neighbour’s.'
      ),
      line(
        'سَتَعْرِفُ أَيْنَ تَجِدُنِي.',
        'Sataʿrifu ayna tajidunī.',
        'She’ll know where to find me.'
      ),
      'Husayn adds the neighbour’s address beneath his own.'
    ),
    path(
      3,
      'share',
      line('مَنْ سَيَأْتِي غَدًا؟', 'Man sayaʾtī ghadan?', 'Who’s coming tomorrow?'),
      line(
        'الْبَنَّاءُ لِيَرَى الْبَيْتَ.',
        'Al-bannāʾu li-yara l-bayt.',
        'The builder to see the house.'
      ),
      line(
        'فَقَدْنَا السَّقْفَ وَسَيَأْتِي الْبَنَّاءُ غَدًا.',
        'Faqadnā s-saqfa wa-sayaʾtī l-bannāʾu ghadan.',
        'We lost the roof and the builder is coming tomorrow.'
      ),
      line(
        'سَأُضِيفُ أَنِّي عِنْدَ جَارِي.',
        'Sa-uḍīfu annī ʿinda jārī.',
        'I’ll add that I’m at my neighbour’s.'
      ),
      'The steward notes the overnight address on the envelope and puts tomorrow’s appointment on the calendar.'
    ),
    again(
      38,
      1,
      'A late visitor needs a bed. Ask where he expects to stay.',
      line('وَصَلْتُ بَعْدَ الْغُرُوبِ.', 'Waṣaltu baʿda l-ghurūb.', 'I arrived after sunset.'),
      0,
      'The question asks for tonight’s lodging.'
    ),
    [
      line(
        'لَا تَقْلَقِي يَا بُنَيَّتِي.',
        'Lā taqlaqī yā bunayyatī.',
        'Don’t worry, my daughter.'
      ),
      line('سَأَكْتُبُ لَكِ غَدًا.', 'Sa-aktubu laki ghadan.', 'I’ll write to you tomorrow.'),
    ]
  ),
  request(
    'SCR-MTN-04',
    'Mountain',
    20,
    'letter',
    'nafidha',
    0,
    'Imad’s shutter',
    'Samar',
    'Imad has been a kind neighbour for years. His shutter has kept Samar awake since the first wind of autumn. She wants to keep the conversation friendly.',
    line(
      'يُسَلِّمُ عَلَيَّ عِمَادٌ كُلَّ صَبَاحٍ وَيَسْأَلُنِي كَيْفَ نِمْتُ.',
      'Yusallimu ʿalayya ʿImādun kulla ṣabāḥin wa-yasʾalunī kayfa nimt.',
      'Imad greets me every morning and asks how I slept.'
    ),
    path(
      4,
      'trade',
      line('مَتَى يَبْدَأُ الصَّوْتُ؟', 'Matā yabdaʾu ṣ-ṣawt?', 'When does the noise start?'),
      line(
        'كُلَّمَا هَبَّتِ الرِّيحُ لَيْلًا.',
        'Kullamā habbati r-rīḥu laylan.',
        'Whenever the wind blows at night.'
      ),
      line(
        'يُوقِظُنِي صَوْتُ نَافِذَتِكَ عِنْدَ هُبُوبِ الرِّيحِ.',
        'Yūqiẓunī ṣawtu nāfidhatika ʿinda hubūbi r-rīḥ.',
        'The sound of your window wakes me when the wind blows.'
      ),
      line(
        'غَدًا سَيَعْرِفُ جَوَابَ سُؤَالِهِ.',
        'Ghadan sayaʿrifu jawāba suʾālih.',
        'Tomorrow he’ll know the answer to his question.'
      ),
      'Samar slips the time beside her greeting. Imad knows which window to check.'
    ),
    path(
      6,
      'share',
      line(
        'هَلْ تَدْعِينَهُ لِيَسْمَعَ بِنَفْسِهِ؟',
        'Hal tadʿīnahu li-yasmaʿa bi-nafsih?',
        'Will you invite him to hear it for himself?'
      ),
      line(
        'عِنْدَ الْمَسَاءِ مَعَ الْجِيرَانِ.',
        'ʿInda l-masāʾi maʿa l-jīrān.',
        'In the evening with the neighbours.'
      ),
      line(
        'تَعَالَ لِتَسْمَعَ صَوْتَ النَّافِذَةِ مِنْ هُنَا.',
        'Taʿāla li-tasmaʿa ṣawta n-nāfidhati min hunā.',
        'Come and hear the window from here.'
      ),
      line('سَنَشْرَبُ الشَّايَ مَعًا.', 'Sanashrabu sh-shāya maʿan.', 'We’ll have tea together.'),
      'The tea host places a chair by the window where the rattling is loudest.'
    ),
    again(
      3,
      4,
      'The tea host is checking a new rattle from the cupboard. Ask when it starts.',
      line('أَسْمَعُ ضَجِيجًا أَحْيَانًا.', 'Asmaʿu ḍajījan aḥyānan.', 'Sometimes I hear a noise.'),
      0,
      'A time question helps locate when it happens.'
    ),
    [
      line(
        'أَرْجُو مُسَاعَدَتَكَ يَا عِمَادُ.',
        'Arjū musāʿadataka yā ʿImād.',
        'I’d appreciate your help, Imad.'
      ),
      line(
        'شُكْرًا لِحُسْنِ الْجِوَارِ.',
        'Shukran li-ḥusni l-jiwār.',
        'Thank you for being a good neighbour.'
      ),
    ]
  ),
  request(
    'SCR-MTN-05',
    'Mountain',
    17,
    'letter',
    'qalaq',
    0,
    'Inside the coat',
    'Maryam',
    'Her son has chosen to be a mountain guide. Maryam wishes he hadn’t. She has put an extra lining in the coat she’s sending him.',
    line(
      'لَا أُؤَيِّدُ اخْتِيَارَهُ. هَلْ أُرْسِلُ الْمِعْطَفَ عَلَى أَيِّ حَالٍ؟',
      'Lā uʾayyidu ikhtiyārah. Hal ursilu l-miʿṭafa ʿalā ayyi ḥāl?',
      'I don’t support his choice. Should I send the coat anyway?'
    ),
    path(
      2,
      'trade',
      line('مِمَّ تَخَافِينَ عَلَيْهِ؟', 'Mimma takhāfīna ʿalayh?', 'What do you fear for him?'),
      line(
        'مِنَ الْبَرْدِ فِي الْجَبَلِ.',
        'Mina l-bardi fi l-jabal.',
        'The cold on the mountain.'
      ),
      line(
        'أَخَافُ عَلَيْكَ مِنَ الْبَرْدِ فَخِطْتُ لَكَ مِعْطَفًا.',
        'Akhāfu ʿalayka mina l-bardi fa-khiṭtu laka miʿṭafan.',
        'I worry about the cold so I sewed you a coat.'
      ),
      line(
        'سَأَضَعُ الرِّسَالَةَ فِي الْجَيْبِ.',
        'Sa-aḍaʿu r-risālata fi l-jayb.',
        'I’ll put the letter in the pocket.'
      ),
      'The folded note just fits the inside pocket. Maryam stitches his initials beside it.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تُرِيدِينَ سَمَاعَ سَبَبِ اخْتِيَارِهِ؟',
        'Hal turīdīna samāʿa sababi khtiyārih?',
        'Would you like to hear why he chose it?'
      ),
      line(
        'نَعَمْ، لَمْ أَسْأَلْهُ بَعْدُ.',
        'Naʿam, lam asʾalhu baʿd.',
        'Yes, I haven’t asked yet.'
      ),
      line(
        'لِمَاذَا اخْتَرْتَ أَنْ تَكُونَ مُرْشِدًا؟',
        'Limādhā ikhtarta an takūna murshidan?',
        'Why did you choose to be a guide?'
      ),
      line(
        'سَأَسْمَعُهُ حَتَّى النِّهَايَةِ.',
        'Sa-asmaʿuhu ḥatta n-nihāya.',
        'I’ll hear him out.'
      ),
      'A guide takes the coat down the pass. The envelope has room for a reply.'
    ),
    again(
      32,
      4,
      'A woman does not understand a young guide’s decision. Ask whether she would hear him explain.',
      line(
        'لَا أَفْهَمُ لِمَاذَا اخْتَارَ ذَلِكَ.',
        'Lā afhamu limādhā ikhtāra dhālik.',
        'I don’t understand why he chose that.'
      ),
      1,
      'Asking about a reason invites an explanation.'
    ),
    [
      line('أُحِبُّكَ يَا بُنَيَّ.', 'Uḥibbuka yā bunayy.', 'I love you, my son.'),
      line(
        'اُكْتُبْ إِلَيَّ عِنْدَ الْوُصُولِ.',
        'Uktub ilayya ʿinda l-wuṣūl.',
        'Write to me when you arrive.'
      ),
    ]
  ),
  request(
    'SCR-MTN-06',
    'Mountain',
    38,
    'letter',
    'iada',
    0,
    'A list for the neighbour',
    'Adila',
    'Her neighbour borrows a great many things. Adila would like her blanket and two chairs back before the visitors arrive. She puts dates beside each item.',
    line(
      'الْكُرْسِيَّانِ عِنْدَهُ مُنْذُ أُسْبُوعٍ وَالْبَطَّانِيَّةُ مُنْذُ شَهْرٍ.',
      'Al-kursiyyāni ʿindahu mundhu usbūʿin wa-l-baṭṭāniyyatu mundhu shahr.',
      'He’s had the chairs for a week and the blanket for a month.'
    ),
    path(
      2,
      'trade',
      line('مَاذَا أَخَذَ أَوَّلًا؟', 'Mādhā akhadha awwalan?', 'What did he take first?'),
      line(
        'الْبَطَّانِيَّةَ عِنْدَ أَوَّلِ بَرْدٍ.',
        'Al-baṭṭāniyata ʿinda awwali bard.',
        'The blanket at the first cold spell.'
      ),
      line(
        'أَرْجُو إِعَادَةَ الْبَطَّانِيَّةِ وَالْكُرْسِيَّيْنِ.',
        'Arjū iʿādata l-baṭṭāniyati wa-l-kursiyyayn.',
        'Please return the blanket and both chairs.'
      ),
      line('سَأُضِيفُ التَّارِيخَيْنِ.', 'Sa-uḍīfu t-tārīkhayn.', 'I’ll add both dates.'),
      'Adila lists the earliest loan first. No other borrowed items go on the note.'
    ),
    path(
      3,
      'share',
      line('مَتَى يَصِلُ الضُّيُوفُ؟', 'Matā yaṣilu ḍ-ḍuyūf?', 'When do the guests arrive?'),
      line('غَدًا قَبْلَ الْمَسَاءِ.', 'Ghadan qabla l-masāʾ.', 'Tomorrow before evening.'),
      line(
        'أَحْتَاجُ إِلَى الْبَطَّانِيَّةِ وَالْكُرْسِيَّيْنِ لِضُيُوفِي غَدًا.',
        'Aḥtāju ila l-baṭṭāniyati wa-l-kursiyyayni li-ḍuyūfī ghadan.',
        'I need the blanket and both chairs for my guests tomorrow.'
      ),
      line('سَأَدْعُوهُ لِلْقَهْوَةِ.', 'Sa-adʿūhu li-l-qahwa.', 'I’ll invite him for coffee.'),
      'A coffee invitation sits below the two dates. Adila puts out an extra cup.'
    ),
    again(
      5,
      1,
      'A caterer needs the guests’ arrival time to arrange supper.',
      line(
        'مَتَى نُعِدُّ الطَّعَامَ؟',
        'Matā nuʿiddu ṭ-ṭaʿām?',
        'When should we prepare the food?'
      ),
      1,
      'Knowing when the guests arrive gives the caterer a time.'
    ),
    [
      line('شُكْرًا يَا جَارَنَا.', 'Shukran yā jāranā.', 'Thank you, neighbour.'),
      line('أَهْلًا بِكَ فِي بَيْتِنَا.', 'Ahlan bika fī baytinā.', 'You’re welcome at our house.'),
    ]
  ),
  request(
    'SCR-MTN-07',
    'Mountain',
    41,
    'letter',
    'shita',
    0,
    'Four sacks for winter',
    'Badr',
    'Four sacks of flour, a jar of oil and a pencilled question mark. His sister wants a hopeful letter. Badr has counted the sacks three times.',
    line(
      'عِنْدَنَا أَرْبَعَةُ أَكْيَاسٍ. هَلْ تَكْفِينَا لِلشِّتَاءِ؟',
      'ʿIndanā arbaʿatu akyās. Hal takfīnā li-sh-shitāʾ?',
      'We have four sacks. Are they enough for winter?'
    ),
    path(
      4,
      'trade',
      line(
        'كَمْ كِيسًا نَسْتَعْمِلُ كُلَّ شَهْرٍ؟',
        'Kam kīsan nastaʿmilu kulla shahr?',
        'How many sacks do we use each month?'
      ),
      line('كِيسًا وَاحِدًا فِي الْعَادَةِ.', 'Kīsan wāḥidan fi l-ʿāda.', 'Usually one.'),
      line(
        'يَكْفِينَا الدَّقِيقُ لِأَرْبَعَةِ أَشْهُرٍ فِي الْعَادَةِ.',
        'Yakfīnā d-daqīqu li-arbaʿati ashhurin fi l-ʿāda.',
        'The flour usually lasts us four months.'
      ),
      line('هَذَا تَقْدِيرٌ مَعْقُولٌ.', 'Hādhā taqdīrun maʿqūl.', 'That’s a reasonable estimate.'),
      'He keeps the word “usually” beside the count. Nobody has promised when winter will end.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ يُرَاجِعُ مَعَنَا الْأَعْدَادَ؟',
        'Man yurājiʿu maʿanā l-aʿdād?',
        'Who can check the figures with us?'
      ),
      line(
        'الطَّحَّانُ عِنْدَهُ دَفْتَرُ الْعَامِ الْمَاضِي.',
        'Aṭ-ṭaḥḥānu ʿindahu daftaru l-ʿāmi l-māḍī.',
        'The miller has last year’s book.'
      ),
      line(
        'عِنْدَنَا أَرْبَعَةُ أَكْيَاسٍ وَسَنُرَاجِعُ الْحِسَابَ.',
        'ʿIndanā arbaʿatu akyāsin wa-sanurājiʿu l-ḥisāb.',
        'We have four sacks and will check the figures.'
      ),
      line(
        'سَآخُذُ الْقَائِمَةَ إِلَيْهِ.',
        'Sa-ākhudhu l-qāʾimata ilayh.',
        'I’ll take him the list.'
      ),
      'Last year’s ledger gains a loose winter comparison sheet.'
    ),
    again(
      1,
      1,
      'The miller is planning deliveries. Ask about monthly use.',
      line('كَمْ نُرْسِلُ إِلَيْكُمْ؟', 'Kam nursilu ilaykum?', 'How much shall we send you?'),
      0,
      'The question specifies sacks per month.'
    ),
    [
      line('وَعِنْدَنَا جَرَّةُ زَيْتٍ.', 'Wa-ʿindanā jarratu zayt.', 'And we have a jar of oil.'),
      line('بِدَايَتُنَا جَيِّدَةٌ.', 'Bidāyatunā jayyida.', 'We’ve made a good start.'),
    ]
  ),
  request(
    'SCR-MTN-08',
    'Mountain',
    38,
    'letter',
    'shart',
    0,
    'A guest may return',
    'Mariam',
    'The guest left wet boots on a borrowed rug. The family would welcome him again on one condition. A shoe rack now stands by the door.',
    line(
      'نُرَحِّبُ بِهِ، وَلَكِنَّ الْبِسَاطَ لَمْ يَجِفَّ بَعْدُ.',
      'Nuraḥḥibu bihi, wa-lākinna l-bisāṭa lam yajiff baʿd.',
      'He’s welcome, but the rug still hasn’t dried.'
    ),
    path(
      2,
      'trade',
      line('أَيْنَ يَضَعُ حِذَاءَهُ؟', 'Ayna yaḍaʿu ḥidhāʾah?', 'Where should he put his shoes?'),
      line(
        'عَلَى الرَّفِّ عِنْدَ الْبَابِ.',
        'ʿAla r-raffi ʿinda l-bāb.',
        'On the shelf by the door.'
      ),
      line(
        'أَهْلًا بِكَ، اُتْرُكْ حِذَاءَكَ عِنْدَ الْبَابِ.',
        'Ahlan bika, utruk ḥidhāʾaka ʿinda l-bāb.',
        'Welcome. Leave your shoes by the door.'
      ),
      line('هَذَا طَلَبُنَا الْوَحِيدُ.', 'Hādhā ṭalabunā l-waḥīd.', 'That’s our only request.'),
      'A drawing on the card shows the new shelf.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ يَسْرِي الشَّرْطُ عَلَى الْجَمِيعِ؟',
        'Hal yasrī sh-sharṭu ʿala l-jamīʿ?',
        'Does the condition apply to everyone?'
      ),
      line(
        'نَعَمْ، حَتَّى أَهْلِ الْبَيْتِ.',
        'Naʿam, ḥattā ahli l-bayt.',
        'Yes, even the household.'
      ),
      line(
        'نَتْرُكُ أَحْذِيَتَنَا جَمِيعًا خَارِجَ الْغُرْفَةِ.',
        'Natruku aḥdhiyatanā jamīʿan khārija l-ghurfa.',
        'We all leave our shoes outside the room.'
      ),
      line(
        'سَأَضَعُ حِذَائِي هُنَاكَ أَوَّلًا.',
        'Sa-aḍaʿu ḥidhāʾī hunāka awwalan.',
        'I’ll put mine there first.'
      ),
      'The host copies the shared rule onto the invitation and sets her shoes outside.'
    ),
    again(
      3,
      4,
      'The tea host has a new house rule. Ask whom it covers.',
      line('هَلْ يَشْمَلُ الضُّيُوفَ؟', 'Hal yashmalu ḍ-ḍuyūf?', 'Does it include guests?'),
      1,
      '“Everyone” checks whether there are exceptions.'
    ),
    [
      line('سَنَفْرَحُ بِعَوْدَتِكَ.', 'Sanafraḥu bi-ʿawdatik.', 'We’ll be glad to see you again.'),
      line('شُكْرًا لِتَفَهُّمِكَ.', 'Shukran li-tafahhumik.', 'Thank you for understanding.'),
    ]
  ),
  request(
    'SCR-MTN-09',
    'Mountain',
    23,
    'letter',
    'dhikra',
    0,
    'Thirty years and half a pear',
    'Umar',
    'Umar’s brother gave him the larger half of a pear on a hard walk thirty years ago. Umar is finally writing to tell him he noticed.',
    line(
      'مَضَتْ ثَلَاثُونَ سَنَةً وَمَا زِلْتُ أَذْكُرُ تِلْكَ الثَّمَرَةَ.',
      'Maḍat thalāthūna sanatan wa-mā ziltu adhkuru tilka th-thamara.',
      'Thirty years have passed and I still remember that fruit.'
    ),
    path(
      2,
      'trade',
      line('مَاذَا أَعْطَاكَ أَخُوكَ؟', 'Mādhā aʿṭāka akhūk?', 'What did your brother give you?'),
      line(
        'الْقِطْعَةَ الْكُبْرَى وَهُوَ جَائِعٌ.',
        'Al-qiṭʿata l-kubrā wa-huwa jāʾiʿ.',
        'The larger piece, though he was hungry.'
      ),
      line(
        'أَذْكُرُ أَنَّكَ أَعْطَيْتَنِي الْقِطْعَةَ الْكُبْرَى.',
        'Adhkuru annaka aʿṭaytanī l-qiṭʿata l-kubrā.',
        'I remember you gave me the bigger piece.'
      ),
      line(
        'كُنْتُ أَعْرِفُ أَنَّهُ جَائِعٌ.',
        'Kuntu aʿrifu annahu jāʾiʿ.',
        'I knew he was hungry.'
      ),
      'Two uneven pieces of fruit appear under the final word.'
    ),
    path(
      6,
      'share',
      line(
        'هَلْ تُرِيدُ أَنْ تَدْعُوَهُ الْآنَ؟',
        'Hal turīdu an tadʿuwahu l-ān?',
        'Would you like to invite him now?'
      ),
      line(
        'نَعَمْ، عِنْدِي ثَمَرَتَانِ هَذِهِ الْمَرَّةَ.',
        'Naʿam, ʿindī thamaratāni hādhihi l-marra.',
        'Yes. I have two fruits this time.'
      ),
      line(
        'تَعَالَ يَا أَخِي فَلِكُلٍّ مِنَّا ثَمَرَةٌ.',
        'Taʿāla yā akhī fa-li-kullin minnā thamara.',
        'Come, brother. This time we each have a fruit.'
      ),
      line(
        'وَلَا نَحْتَاجُ إِلَى الْقِسْمَةِ.',
        'Wa-lā naḥtāju ila l-qisma.',
        'And there’s no need to divide them.'
      ),
      'The host puts two ripe pears on a plate for the brothers.'
    ),
    again(
      3,
      4,
      'A guest would like to see his brother again. Suggest an invitation.',
      line('لَمْ نَلْتَقِ مُنْذُ زَمَنٍ.', 'Lam naltaqi mundhu zaman.', 'We haven’t met in ages.'),
      1,
      'Inviting someone now can open a conversation.'
    ),
    [
      line(
        'مَا نَسِيتُ يَوْمَنَا ذَلِكَ.',
        'Mā nasītu yawmanā dhālik.',
        'I haven’t forgotten that day together.'
      ),
      line('شُكْرًا يَا أَخِي.', 'Shukran yā akhī.', 'Thank you, brother.'),
    ]
  ),
  request(
    'SCR-MTN-10',
    'Mountain',
    33,
    'letter',
    'ruju',
    0,
    'Note on the door',
    'Hani',
    'The family has gone to the upper terrace. Hani wants to leave a return time for his brother without telling everyone on the path where their spare key is.',
    line(
      'نَعُودُ قَبْلَ الْمَغْرِبِ إِلَّا إِذَا نَزَلَ الضَّبَابُ.',
      'Naʿūdu qabla l-maghribi illā idhā nazala ḍ-ḍabāb.',
      'We’ll return before sunset unless the fog comes down.'
    ),
    path(
      2,
      'trade',
      line(
        'مَاذَا نَكْتُبُ عَنِ الضَّبَابِ؟',
        'Mādhā naktubu ʿani ḍ-ḍabāb?',
        'What shall we write about the fog?'
      ),
      line(
        'نُؤَجِّلُ الرُّجُوعَ إِلَى الصَّبَاحِ.',
        'Nuʾajjilu r-rujūʿa ila ṣ-ṣabāḥ.',
        'We postpone the return until morning.'
      ),
      line(
        'نَعُودُ مَسَاءً وَإِنْ نَزَلَ الضَّبَابُ فَصَبَاحًا.',
        'Naʿūdu masāʾan wa-in nazala ḍ-ḍabābu fa-ṣabāḥan.',
        'We’re back in the evening, or in the morning if there’s fog.'
      ),
      line(
        'سَأُعَلِّقُهَا عَلَى الْبَابِ.',
        'Sa-uʿalliquhā ʿala l-bāb.',
        'I’ll hang it on the door.'
      ),
      'The door note gives two return times. Hani tells his brother about the key in person.'
    ),
    path(
      3,
      'share',
      line(
        'مَا الَّذِي يَخُصُّ أَخَاكَ وَحْدَهُ؟',
        'Mā lladhī yakhuṣṣu akhāka waḥdah?',
        'What concerns only your brother?'
      ),
      line('خَبَرُ الْمِفْتَاحِ.', 'Khabaru l-miftāḥ.', 'The note about the key.'),
      line(
        'يَا أَخِي، الْمِفْتَاحُ فِي مَكَانِهِ الْمُعْتَادِ.',
        'Yā akhī, al-miftāḥu fī makānihi l-muʿtād.',
        'Brother, the key is in its usual place.'
      ),
      line(
        'سَأُرْسِلُ هَذِهِ إِلَيْهِ وَحْدَهُ.',
        'Sa-ursilu hādhihi ilayhi waḥdah.',
        'I’ll send this to him alone.'
      ),
      'The steward passes on a sealed message. Only the times go on the door.'
    ),
    again(
      38,
      4,
      'A steward is separating a family letter from a public notice. Ask what concerns one relative.',
      line('مَاذَا لَا نَنْشُرُ؟', 'Mādhā lā nanshur?', 'What should we keep off the notice?'),
      1,
      'The brother’s part belongs in a separate message.'
    ),
    [
      line(
        'صَعِدْنَا إِلَى الْمُدَرَّجِ الْأَعْلَى.',
        'Ṣaʿidnā ila l-mudarraji l-aʿlā.',
        'We’ve gone to the upper terrace.'
      ),
      line(
        'سَنُرْسِلُ خَبَرًا إِنْ تَأَخَّرْنَا.',
        'Sanursilu khabaran in taʾakhkharnā.',
        'We’ll send word if we’re delayed.'
      ),
    ]
  ),
  request(
    'SCR-MTN-11',
    'Mountain',
    21,
    'book',
    'kitab',
    0,
    'One line from each house',
    'Nura',
    'A family is saving messages for their newborn daughter to read when she is older. Everyone on the terrace has brought a line. One neighbour brought a whole page.',
    line(
      'كَيْفَ نَجْمَعُ كُلَّ هَذِهِ الرَّسَائِلِ لِطِفْلَةٍ وَاحِدَةٍ؟',
      'Kayfa najmaʿu kulla hādhihi r-rasāʾili li-ṭiflatin wāḥida?',
      'How do we collect all these letters for one little girl?'
    ),
    path(
      2,
      'trade',
      line(
        'أَنَتْرُكُ لِكُلِّ بَيْتٍ سَطْرًا؟',
        'A-natruku li-kulli baytin saṭran?',
        'Shall we leave a line for each house?'
      ),
      line(
        'نَعَمْ، وَالصَّفْحَةَ الطَّوِيلَةَ فِي الْآخِرِ.',
        'Naʿam, wa-ṣ-ṣafḥata ṭ-ṭawīlata fi l-ākhir.',
        'Yes, with the long page at the end.'
      ),
      line(
        'لَكِ مِنْ كُلِّ بَيْتٍ سَطْرٌ.',
        'Laki min kulli baytin saṭr.',
        'Here is a line for you from every house.'
      ),
      line(
        'سَأَضَعُهُ فِي أَوَّلِ الْكِتَابِ.',
        'Sa-aḍaʿuhu fī awwali l-kitāb.',
        'I’ll put it at the start of the book.'
      ),
      'A slim paper spine leaves room for the extra page. Nobody has to shorten a message.'
    ),
    path(
      3,
      'share',
      line(
        'بِأَيِّ تَرْتِيبٍ نَقْرَأُهَا؟',
        'Bi-ayyi tartībin naqraʾuhā?',
        'In what order do we read them?'
      ),
      line(
        'مِنْ أَوَّلِ بَيْتٍ إِلَى بَيْتِهَا.',
        'Min awwali baytin ilā baytihā.',
        'From the first house to hers.'
      ),
      line(
        'تَبْدَأُ رَسَائِلُكِ عِنْدَ أَوَّلِ الطَّرِيقِ.',
        'Tabdaʾu rasāʾiluki ʿinda awwali ṭ-ṭarīq.',
        'Your letters begin at the start of the road.'
      ),
      line(
        'سَنَرْسُمُ بَابَ كُلِّ بَيْتٍ.',
        'Sanarsumu bāba kulli bayt.',
        'We’ll draw every doorway.'
      ),
      'Each slip bears a tiny door. Reading in order will take her up the hill to her own front step.'
    ),
    again(
      27,
      1,
      'An illustrator has a stack of stories with no page numbers. Ask about reading order.',
      line('مِنْ أَيْنَ نَبْدَأُ؟', 'Min ayna nabdaʾ?', 'Where do we begin?'),
      1,
      'A question about order fits a group of stories.'
    ),
    [
      line('كُنَّا نَنْتَظِرُكِ.', 'Kunnā nantaẓiruk.', 'We were waiting for you.'),
      line('مِنْ جِيرَانِكِ جَمِيعًا.', 'Min jīrāniki jamīʿan.', 'From all your neighbours.'),
    ]
  ),
  request(
    'SCR-MTN-12',
    'Mountain',
    31,
    'letter',
    'musaada',
    0,
    'The story of the pear trees',
    'Layla',
    'The porter who carried Layla up the mountain never told her his name. For the length of the climb he described an orchard and his three daughters.',
    line(
      'لَا أَعْرِفُ اسْمَهُ، وَلَكِنِّي أَعْرِفُ قِصَّةَ كُلِّ شَجَرَةٍ فِي بُسْتَانِهِ.',
      'Lā aʿrifu smah, wa-lākinnī aʿrifu qiṣṣata kulli shajaratin fī bustānih.',
      'I don’t know his name but I know the story of every tree in his orchard.'
    ),
    path(
      2,
      'trade',
      line('بِمَ بَدَأَ قِصَّتَهُ؟', 'Bi-ma badaʾa qiṣṣatah?', 'How did he begin his story?'),
      line(
        'بِثَلَاثِ شَجَرَاتٍ لِبَنَاتِهِ.',
        'Bi-thalāthi shajarātin li-banātih.',
        'With three trees for his daughters.'
      ),
      line(
        'شُكْرًا لِمَنْ حَمَلَنِي وَحَكَى لِي قِصَّةَ الشَّجَرَاتِ الثَّلَاثِ.',
        'Shukran li-man ḥamalanī wa-ḥakā lī qiṣṣata sh-shajarāti th-thalāth.',
        'Thank you to the man who carried me and told me the story of three trees.'
      ),
      line(
        'سَيَعْرِفُ نَفْسَهُ مِنْهَا.',
        'Sayaʿrifu nafsahu minhā.',
        'He’ll recognise himself from that.'
      ),
      'A notice at the porter’s desk describes the story. The sealed thanks stay with the clerk.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ يَعْرِفُ أَصْحَابَ الْبَسَاتِينِ؟',
        'Man yaʿrifu aṣḥāba l-basātīn?',
        'Who knows the orchard owners?'
      ),
      line(
        'بَائِعُ الْفَاكِهَةِ فِي الْوَادِي.',
        'Bāʾiʿu l-fākihati fi l-wādī.',
        'The fruit seller in the valley.'
      ),
      line(
        'أَبْحَثُ عَنْ حَمَّالٍ لَهُ بُسْتَانُ كُمَّثْرَى.',
        'Abḥathu ʿan ḥammālin lahu bustānu kummathrā.',
        'I’m looking for a porter with a pear orchard.'
      ),
      line('سَيَعْرِفُهُ الْبَائِعُ.', 'Sayaʿrifuhu l-bāʾiʿ.', 'The seller will know him.'),
      'The fruit seller recognises the orchard and offers to pass on the envelope.'
    ),
    again(
      9,
      4,
      'An orchard worker is looking for the owner of a neighbouring grove. Ask for a local contact.',
      line(
        'أَحْتَاجُ إِلَى مَنْ يَدُلُّنِي عَلَيْهِ.',
        'Aḥtāju ilā man yadullunī ʿalayh.',
        'I need someone who can point him out.'
      ),
      1,
      'The question identifies someone who knows local growers.'
    ),
    [
      line(
        'لَنْ أَنْسَى حَدِيثَ الْبُسْتَانِ.',
        'Lan ansā ḥadītha l-bustān.',
        'I won’t forget the orchard story.'
      ),
      line(
        'شُكْرًا لِصَبْرِكَ مَعِي.',
        'Shukran li-ṣabrika maʿī.',
        'Thank you for being patient with me.'
      ),
    ]
  ),
];
