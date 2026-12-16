import { request, path, line, again } from './form.js';
export const joiners = [
  request(
    'WRK-JOI-2',
    'Farmland',
    14,
    'bench',
    'bab',
    2,
    'A door by description',
    'Lina',
    'You cannot enter the room. The doorway grows narrower towards one end. Lina can stand inside with a measuring cord.',
    line(
      'الْفَتْحَةُ غَيْرُ مُسْتَقِيمَةٍ. أَصِفُهَا لَكَ مِنَ الدَّاخِلِ.',
      'Al-fatḥatu ghayru mustaqīma. Aṣifuhā laka mina d-dākhil.',
      'The opening is uneven. I’ll describe it to you from inside.'
    ),
    path(
      4,
      'trade',
      line('أَيُّ الطَّرَفَيْنِ أَضْيَقُ؟', 'Ayyu ṭ-ṭarafayni aḍyaq?', 'Which end is narrower?'),
      line(
        'الْأَعْلَى أَضْيَقُ بِإِصْبَعَيْنِ مِنَ الْأَسْفَلِ.',
        'Al-aʿlā aḍyaqu bi-iṣbaʿayni mina l-asfal.',
        'The top is two finger widths narrower than the bottom.'
      ),
      line(
        'الْفَتْحَةُ أَوْسَعُ مِنْ أَسْفَلُ.',
        'Al-fatḥatu awsaʿu min asfal.',
        'The opening is wider at the bottom.'
      ),
      line(
        'سَأُعَلِّمُ الْأَسْفَلَ بِخَيْطٍ أَحْمَرَ.',
        'Sa-uʿallimu l-asfala bi-khayṭin aḥmar.',
        'I’ll mark the bottom with red thread.'
      ),
      'The lower measurement gets a red thread. Lina can turn the sketch the right way up.'
    ),
    path(
      3,
      'share',
      line(
        'هَلِ الْجَانِبَانِ مُتَسَاوِيَانِ؟',
        'Hali l-jānibāni mutasāwiyān?',
        'Are the two sides equal?'
      ),
      line(
        'لَا. الْجَانِبُ الْأَيْمَنُ أَطْوَلُ قَلِيلًا.',
        'Lā. Al-jānibu l-aymanu aṭwalu qalīlan.',
        'No. The right side is slightly longer.'
      ),
      line(
        'الْيَمِينُ أَطْوَلُ مِنَ الْيَسَارِ.',
        'Al-yamīnu aṭwalu mina l-yasār.',
        'The right is longer than the left.'
      ),
      line(
        'هَذَا صَحِيحٌ إِذَا نَظَرْتَ مِنَ الدَّاخِلِ.',
        'Hādhā ṣaḥīḥun idhā naẓarta mina d-dākhil.',
        'That’s right if you’re looking from inside.'
      ),
      'The builder adds “seen from inside” to the two vertical measurements. The outside sketch is reversed.'
    ),
    again(
      18,
      7,
      'A builder has two upright posts and a level top. Ask about the sides.',
      line(
        'يَبْدُو أَنَّ أَحَدَ الْعَمُودَيْنِ أَقْصَرُ.',
        'Yabdū anna aḥada l-ʿamūdayni aqṣar.',
        'It looks as though one of the posts is shorter.'
      ),
      1,
      'Ask about equal sides to compare lengths. Width is a different measurement.'
    )
  ),
  request(
    'WRK-JOI-3',
    'Farmland',
    14,
    'bench',
    'sunduq',
    7,
    'For one reader',
    'Khalil',
    'A little wooden box has a second lid. Khalil asks that the opening instructions go to his sister alone.',
    line(
      'فِي الصُّنْدُوقِ مُفَاجَأَةٌ لِأُخْتِي. لَا تُخْبِرْ أَحَدًا غَيْرَهَا.',
      'Fi ṣ-ṣundūqi mufājaʾatun li-ukhtī. Lā tukhbir aḥadan ghayrahā.',
      'There’s a surprise for my sister in the box. Please tell nobody else.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ أَكْتُبُ لَهَا رِسَالَةً؟',
        'Hal aktubu lahā risāla?',
        'Shall I write her a letter?'
      ),
      line(
        'نَعَمْ. سَلِّمْهَا إِلَيْهَا بِنَفْسِكَ.',
        'Naʿam. Sallimhā ilayhā bi-nafsik.',
        'Yes. Give it to her yourself.'
      ),
      line(
        'اِرْفَعِي الْغِطَاءَ الصَّغِيرَ أَوَّلًا.',
        'Irfaʿī l-ghiṭāʾa ṣ-ṣaghīra awwalan.',
        'Lift the small lid first.'
      ),
      line(
        'سَأُخْبِرُهَا أَنَّ لَهَا رِسَالَةً هُنَا.',
        'Sa-ukhbiruhā anna lahā risālatan hunā.',
        'I’ll tell her she has a letter here.'
      ),
      'The scribe seals the instructions. Khalil’s sister opens them at the counter herself.'
    ),
    path(
      2,
      'trade',
      line('مَتَى تَأْتِي أُخْتُكَ؟', 'Matā taʾtī ukhtuk?', 'When is your sister coming?'),
      line(
        'غَدًا فِي الصَّبَاحِ. سَتَأْتِي وَحْدَهَا.',
        'Ghadan fi ṣ-ṣabāḥ. Sataʾtī waḥdahā.',
        'Tomorrow morning. She’ll come alone.'
      ),
      line(
        'سَأَشْرَحُ لَهَا طَرِيقَةَ الْفَتْحِ.',
        'Sa-ashraḥu lahā ṭarīqata l-fatḥ.',
        'I’ll explain to her how to open it.'
      ),
      line(
        'هَكَذَا تَبْقَى الْمُفَاجَأَةُ بَيْنَنَا.',
        'Hākadhā tabqā l-mufājaʾatu baynanā.',
        'That keeps the surprise between us.'
      ),
      'His sister arrives to find two practice lids on the bench. She lifts the little one first. No written directions remain.'
    ),
    again(
      23,
      1,
      'A customer is too far away to come to the workshop. Offer to write to her.',
      line(
        'هِيَ فِي قَرْيَةٍ بَعِيدَةٍ وَلَا تَسْتَطِيعُ الْحُضُورَ.',
        'Hiya fī qaryatin baʿīdatin wa-lā tastaṭīʿu l-ḥuḍūr.',
        'She’s in a distant village and can’t attend.'
      ),
      0,
      'An offer to write reaches someone who cannot visit in person.'
    )
  ),
  request(
    'WRK-JOI-4',
    'Farmland',
    14,
    'bench',
    'khashab',
    6,
    'The fourth repair',
    'Huda',
    'A loose card under an empty cradle lists four people. Each has tried to stop a squeak.',
    line(
      'حَرَّكْنَا الْمَهْدَ فَسَمِعْنَا الصَّوْتَ نَفْسَهُ. أَرْبَعَةٌ حَاوَلُوا إِصْلَاحَهُ.',
      'Ḥarraknā l-mahda fa-samiʿnā ṣ-ṣawta nafsah. Arbaʿatun ḥāwalū iṣlāḥah.',
      'We moved the cradle and heard the same sound. Four people have tried to fix it.'
    ),
    path(
      4,
      'trade',
      line('مَنْ غَيَّرَ مَكَانَهُ؟', 'Man ghayyara makānah?', 'Who moved it to another place?'),
      line(
        'أُمِّي. اخْتَفَى الصَّوْتُ فِي الْغُرْفَةِ الْأُخْرَى.',
        'Ummī. Ikhtafā ṣ-ṣawtu fi l-ghurfati l-ukhrā.',
        'My mother. The sound disappeared in the other room.'
      ),
      line(
        'لِنَفْحَصْ أَرْضَ الْغُرْفَةِ أَوَّلًا.',
        'Li-nafḥaṣ arḍa l-ghurfati awwalan.',
        'Let’s check the floor of the room first.'
      ),
      line(
        'الصَّوْتُ يَأْتِي مِنْ تَحْتِ قَدَمِي!',
        'Aṣ-ṣawtu yaʾtī min taḥti qadamī!',
        'The sound is coming from under my foot!'
      ),
      'A chalk mark identifies a creaking floorboard. The cradle leaves the workshop unchanged.'
    ),
    path(
      3,
      'share',
      line('مَتَى صَمَتَ الْمَهْدُ؟', 'Matā ṣamata l-mahd?', 'When did the cradle fall silent?'),
      line(
        'عِنْدَمَا حَمَلَهُ أَخِي. عَادَ الصَّوْتُ عِنْدَمَا وَضَعَهُ.',
        'ʿIndamā ḥamalahu akhī. ʿĀda ṣ-ṣawtu ʿindamā waḍaʿah.',
        'When my brother lifted it. The sound came back when he put it down.'
      ),
      line(
        'سَنَسْأَلُ النَّجَّارَ عَنِ الْأَرْضِيَّةِ.',
        'Sanasʾalu n-najjāra ʿani l-arḍiyya.',
        'We’ll ask the carpenter about the flooring.'
      ),
      line(
        'هَلْ نَأْخُذُهُ إِلَى الْغُرْفَةِ؟',
        'Hal naʾkhudhuhu ila l-ghurfa?',
        'Shall we take him to the room?'
      ),
      'The repairer books a house call with the carpenter. Huda takes the four names home to thank them.'
    ),
    again(
      20,
      2,
      'A bench appears in a different room every morning. Ask who has moved it.',
      line(
        'كَانَ هَذَا الْمَقْعَدُ عِنْدَ النَّافِذَةِ أَمْسِ.',
        'Kāna hādhā l-maqʿadu ʿinda n-nāfidhati ams.',
        'This seat was by the window yesterday.'
      ),
      0,
      'The question about changing its place works for a bench as well as a cradle.'
    )
  ),
  request(
    'WRK-JOI-5',
    'Farmland',
    14,
    'bench',
    'raff',
    4,
    'A gap behind the shelf',
    'Saeed',
    'There is a gap between the shelf and the wall in every drawing. Saeed insists on keeping it.',
    line(
      'أُرِيدُ رَفًّا لَا يَلْمَسُ الْجِدَارَ أَبَدًا.',
      'Urīdu raffan lā yalmasu l-jidāra abadan.',
      'I want a shelf that never touches the wall.'
    ),
    path(
      3,
      'share',
      line('مَاذَا عَلَى الْجِدَارِ؟', 'Mādhā ʿala l-jidār?', 'What’s on the wall?'),
      line(
        'رَسْمٌ قَدِيمٌ رَسَمَتْهُ ابْنَتِي قَبْلَ سَفَرِهَا.',
        'Rasmun qadīmun rasamat-hu bnatī qabla safarihā.',
        'An old picture my daughter drew before she left.'
      ),
      line(
        'نَتْرُكُ فَرَاغًا لِلرَّسْمِ.',
        'Natruku farāghan li-r-rasm.',
        'We’ll leave a space for the drawing.'
      ),
      line(
        'تَظَلُّ الشَّجَرَةُ ظَاهِرَةً مِنَ الْبَابِ.',
        'Taẓallu sh-shajaratu ẓāhiratan mina l-bāb.',
        'The tree will still be visible from the door.'
      ),
      'The illustrator marks the tree on the room plan. The shelf ends just below its branches.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ تَحْتَاجُ إِلَى الْمُرُورِ خَلْفَهُ؟',
        'Hal taḥtāju ila l-murūri khalfah?',
        'Do you need to get behind it?'
      ),
      line(
        'نَعَمْ، لِأُنَظِّفَ الْجِدَارَ دُونَ أَنْ أُمِيلَ الرَّفَّ.',
        'Naʿam, li-unaẓẓifa l-jidāra dūna an umīla r-raff.',
        'Yes, to clean the wall without tilting the shelf.'
      ),
      line(
        'نَتْرُكُ مَمَرًّا خَلْفَ الرَّفِّ.',
        'Natruku mamarran khalfa r-raff.',
        'We’ll leave a passage behind the shelf.'
      ),
      line(
        'هَكَذَا أَصِلُ إِلَى الرَّسْمِ بِسُهُولَةٍ.',
        'Hākadhā aṣilu ila r-rasmi bi-suhūla.',
        'That way I can reach the drawing easily.'
      ),
      'A band on Saeed’s plan marks the clear passage. He tries the walk before agreeing to the layout.'
    ),
    again(
      27,
      6,
      'An artist is about to use a room for a show. Ask what’s already hanging there.',
      line(
        'هَلْ هُنَاكَ مَكَانٌ لِلَوْحَةِ الْأُخْرَى؟',
        'Hal hunāka makānun li-l-lawḥati l-ukhrā?',
        'Is there room for the other picture?'
      ),
      0,
      'Ask about what’s on the wall to work out which space is free.'
    )
  ),
  request(
    'WRK-JOI-6',
    'Farmland',
    14,
    'bench',
    'maqad',
    1,
    'One long leg',
    'Fadil',
    'He has drawn a bench with one leg longer than the rest. Beneath it his wife has written that the other three are too short.',
    line(
      'هَذِهِ الرِّجْلُ طَوِيلَةٌ. زَوْجَتِي تَقُولُ إِنَّ الثَّلَاثَ الْأُخْرَى قَصِيرَةٌ.',
      'Hādhihi r-rijlu ṭawīla. Zawjatī taqūlu inna th-thalātha l-ukhrā qaṣīra.',
      'This leg is long. My wife says the other three are short.'
    ),
    path(
      4,
      'trade',
      line(
        'مَا الِارْتِفَاعُ الَّذِي تُرِيدُهُ؟',
        'Mā l-irtifāʿu lladhī turīduh?',
        'What height do you want?'
      ),
      line(
        'أُرِيدُهُ بِارْتِفَاعِ هَذَا الْكُرْسِيِّ.',
        'Urīduhu bi-rtifāʿi hādhā l-kursiyy.',
        'I want it as high as this chair.'
      ),
      line(
        'نَقِيسُ الْمَقْعَدَ بِالْكُرْسِيِّ.',
        'Naqīsu l-maqʿada bi-l-kursiyy.',
        'We’ll measure the bench against the chair.'
      ),
      line(
        'ثَلَاثُ أَرْجُلٍ تُسَاوِي أَرْجُلَ الْكُرْسِيِّ.',
        'Thalāthu arjulin tusāwī arjula l-kursiyy.',
        'Three legs match the chair legs.'
      ),
      'The chair sets the target. Fadil takes away a sketch with just the one long leg circled.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ يَجْلِسُ عَلَيْهِ عَادَةً؟',
        'Man yajlisu ʿalayhi ʿādatan?',
        'Who usually sits on it?'
      ),
      line(
        'زَوْجَتِي أَكْثَرُ مِنِّي. تُفَضِّلُ الْمَقْعَدَ الْمُرْتَفِعَ.',
        'Zawjatī aktharu minnī. Tufaḍḍilu l-maqʿada l-murtafiʿ.',
        'My wife more often than me. She prefers a high bench.'
      ),
      line(
        'نَعْتَمِدُ طُولَ الرِّجْلِ الرَّابِعَةِ.',
        'Naʿtamidu ṭūla r-rijli r-rābiʿa.',
        'We’ll use the length of the fourth leg.'
      ),
      line(
        'إِذًا كَانَتْ عَلَى حَقٍّ فِي رَأْيِهَا.',
        'Idhan kānat ʿalā ḥaqqin fī raʾyihā.',
        'Then she had a point after all.'
      ),
      'The upholsterer sets a higher sample seat aside for the person who sits there most.'
    ),
    again(
      19,
      2,
      'A customer is ordering a cushion for a window seat. The maker needs a height.',
      line(
        'عَرَفْتُ الطُّولَ وَالْعَرْضَ. بَقِيَ قِيَاسٌ وَاحِدٌ.',
        'ʿAraftu ṭ-ṭūla wa-l-ʿarḍ. Baqiya qiyāsun wāḥid.',
        'I’ve got the length and width. One measurement is missing.'
      ),
      0,
      'The word for height completes the set of three measurements.'
    )
  ),
  request(
    'WRK-JOI-7',
    'Farmland',
    14,
    'bench',
    'itar',
    3,
    'A rough little picture',
    'Sawsan',
    'You find the picture wrapped in four layers of cloth. The paint has run. The owner says she would part with her house before parting with this.',
    line(
      'لَا تُغَطُّوا شَيْئًا مِنْ هَذِهِ اللَّوْحَةِ. هِيَ أَغْلَى عِنْدِي مِنْ بَيْتِي.',
      'Lā tughaṭṭū shayʾan min hādhihi l-lawḥa. Hiya aghlā ʿindī min baytī.',
      'Don’t cover any of this picture. I value it more than my house.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلِ الْحَافَةُ جُزْءٌ مِنَ اللَّوْحَةِ؟',
        'Hali l-ḥāfatu juzʾun mina l-lawḥa?',
        'Is the edge part of the picture?'
      ),
      line(
        'نَعَمْ. هُنَاكَ كَتَبَ أَبِي اسْمِي لِأَوَّلِ مَرَّةٍ.',
        'Naʿam. Hunāka kataba abī smī li-awwali marra.',
        'Yes. That’s where my father wrote my name for the first time.'
      ),
      line(
        'يَبْقَى الِاسْمُ خَارِجَ حَافَةِ الْخَشَبِ.',
        'Yabqā l-ismu khārija ḥāfati l-khashab.',
        'The name stays clear of the wooden edge.'
      ),
      line(
        'لَقَدْ رَأَيْتَهُ مَعَ أَنَّهُ صَغِيرٌ جِدًّا.',
        'Laqad raʾaytahu maʿa annahu ṣaghīrun jiddan.',
        'You saw it even though it’s so small.'
      ),
      'The frame leaves space around a tiny handwritten name. Sawsan holds the corner up to the light.'
    ),
    path(
      4,
      'share',
      line('هَلْ نُظْهِرُ الْوَجْهَيْنِ؟', 'Hal nuẓhiru l-wajhayn?', 'Shall we show both sides?'),
      line(
        'نَعَمْ، خَلْفَهَا رِسَالَةٌ بِخَطِّ أَبِي.',
        'Naʿam, khalfahā risālatun bi-khaṭṭi abī.',
        'Yes. On the back is a letter in my father’s hand.'
      ),
      line(
        'يُقْرَأُ الْخَطُّ مِنَ الْخَلْفِ.',
        'Yuqraʾu l-khaṭṭu mina l-khalf.',
        'The writing can be read from the back.'
      ),
      line(
        'لَنْ أَحْتَاجَ إِلَى فَتْحِ الْإِطَارِ كُلَّ يَوْمٍ.',
        'Lan aḥtāja ilā fatḥi l-iṭāri kulla yawm.',
        'I won’t have to open the frame every day.'
      ),
      'The archivist records the piece as a picture and a letter. Sawsan can turn it round to read it.'
    ),
    again(
      26,
      1,
      'A postcard bears a drawing on one side and a date on the other. Ask whether to display both.',
      line(
        'تَارِيخُ الرِّحْلَةِ مَكْتُوبٌ عَلَى ظَهْرِ الْبِطَاقَةِ.',
        'Tārīkhu r-riḥlati maktūbun ʿalā ẓahri l-biṭāqa.',
        'The journey date is written on the back of the card.'
      ),
      1,
      'The dual here refers to the two sides of a flat object.'
    )
  ),
  request(
    'WRK-JOI-8',
    'Farmland',
    14,
    'bench',
    'sahib',
    5,
    'The ladder returns',
    'Hamid',
    'A familiar ladder has come back from the fields, again. Its owner wants a name on it. Four names are already pencilled on the side.',
    line(
      'أُرِيدُ اسْمًا يَدُلُّ النَّاسَ عَلَى صَاحِبِ السُّلَّمِ.',
      'Urīdu sman yadullu n-nāsa ʿalā ṣāḥibi s-sullam.',
      'I want a name that tells people who owns the ladder.'
    ),
    path(
      3,
      'share',
      line(
        'أَيُّ هَذِهِ الْأَسْمَاءِ اسْمُكَ؟',
        'Ayyu hādhihi l-asmāʾi smuk?',
        'Which of these names is yours?'
      ),
      line(
        'لَيْسَ بَيْنَهَا اسْمِي. هَؤُلَاءِ اسْتَعَارُوهُ مِنِّي.',
        'Laysa baynahā smī. Hāʾulāʾi staʿārūhu minnī.',
        'Mine isn’t there. These people borrowed it from me.'
      ),
      line(
        'صَاحِبُ السُّلَّمِ هُوَ حَامِدٌ.',
        'Ṣāḥibu s-sullami huwa Ḥāmid.',
        'The owner of the ladder is Hamid.'
      ),
      line(
        'وَتَبْقَى أَسْمَاءُ الْمُسْتَعِيرِينَ فِي الدَّفْتَرِ.',
        'Wa-tabqā asmāʾu l-mustaʿīrīna fi d-daftar.',
        'And the borrowers’ names can stay in the book.'
      ),
      'The storekeeper moves four names to the loan register. Only Hamid’s name stays on the ladder.'
    ),
    path(
      1,
      'trade',
      line('إِلَى أَيْنَ نُعِيدُهُ؟', 'Ilā ayna nuʿīduh?', 'Where shall we return it?'),
      line(
        'إِلَى بَيْتِ حَامِدٍ عِنْدَ النَّخْلَةِ.',
        'Ilā bayti Ḥāmidin ʿinda n-nakhla.',
        'To Hamid’s house by the palm tree.'
      ),
      line(
        'سُلَّمُ حَامِدٍ عِنْدَ النَّخْلَةِ.',
        'Sullamu Ḥāmidin ʿinda n-nakhla.',
        'Hamid’s ladder, by the palm tree.'
      ),
      line(
        'الْآنَ يَعْرِفُونَ الِاسْمَ وَالْمَكَانَ.',
        'Al-āna yaʿrifūna l-isma wa-l-makān.',
        'Now they know the name and the place.'
      ),
      'A palm mark joins Hamid’s name. This time the ladder goes home before the cart.'
    ),
    again(
      41,
      6,
      'A man brings a borrowed book to the storekeeper. You know the owner’s name but not where it goes.',
      line(
        'الِاسْمُ عَلَى الْغِلَافِ وَالْعُنْوَانُ مَفْقُودٌ.',
        'Al-ismu ʿala l-ghilāfi wa-l-ʿunwānu mafqūd.',
        'The name is on the cover. The address is missing.'
      ),
      1,
      'Ask for the destination. The masculine ending can stand for the book too.'
    )
  ),
];
export const joinersStops = {
  'WRK-JOI-2': {
    station: 1,
    title: 'Inside and outside',
    prompt: 'Choose the side Lina sees, then the side you see facing her.',
    speech: line(
      'أُشِيرُ إِلَى يَمِينِي وَأَنْتَ تَقِفُ أَمَامِي.',
      'Ushīru ilā yamīnī wa-anta taqifu amāmī.',
      'I’m pointing to my right and you’re standing opposite me.'
    ),
    options: ['yamin', 'yasar'],
    sequence: [0, 1],
    outcome: 'Her right appears on your left when you face one another.',
  },
  'WRK-JOI-4': {
    station: 1,
    title: 'Four attempts',
    prompt: 'Rebuild the list in the order Huda gives.',
    speech: line(
      'بَدَأَ أَبِي بِالْخَشَبِ، ثُمَّ جَرَّبَتْ أُخْتِي الْقُمَاشَ، ثُمَّ حَمَلَهُ أَخِي وَنَقَلَتْهُ أُمِّي.',
      'Badaʾa abī bi-l-khashab, thumma jarrabat ukhtī l-qumāsh, thumma ḥamalahu akhī wa-naqalat-hu ummī.',
      'Father checked the wood, my sister tried cloth, then my brother lifted it and Mother moved it.'
    ),
    options: [
      line('الْقُمَاشُ', 'Al-qumāsh', 'The cloth'),
      line('النَّقْلُ', 'An-naql', 'Moving it'),
      line('الْخَشَبُ', 'Al-khashab', 'The wood'),
      line('الْحَمْلُ', 'Al-ḥaml', 'Lifting it'),
    ],
    sequence: [2, 0, 3, 1],
    outcome:
      'The two moves came after checking the wood and trying cloth. Only the moves changed the sound.',
  },
};
