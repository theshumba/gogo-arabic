import { request, path, line, again } from './form.js';
export const coastCouncil = [
  request(
    'PET-CST-1',
    'Coast',
    39,
    'road',
    'misbah',
    0,
    'A light on the outer rock',
    'Layla',
    'Fishers ask for a lamp on the rock outside the harbour. The woman who records the gulls’ nests has sent the same drawing with a circle around the same rock.',
    line(
      'نَحْتَاجُ إِلَى ضَوْءٍ عِنْدَ الْمَدْخَلِ. لِمَاذَا تَرْفُضُ جَارَتُنَا؟',
      'Naḥtāju ilā ḍawʾin ʿinda l-madkhal. Limādhā tarfuḍu jāratunā?',
      'We need a light by the entrance. Why does our neighbour object?'
    ),
    path(
      4,
      'trade',
      line(
        'أَيْنَ تَبْنِي النَّوَارِسُ أَعْشَاشَهَا؟',
        'Ayna tabnī n-nawārisu aʿshāshahā?',
        'Where do the gulls build their nests?'
      ),
      line(
        'عَلَى الصَّخْرَةِ الَّتِي اخْتَرْنَاهَا.',
        'ʿAla ṣ-ṣakhrati llatī ikhtarnāhā.',
        'On the very rock we chose.'
      ),
      line(
        'نُرْفِقُ خَرِيطَةَ الْأَعْشَاشِ بِالطَّلَبِ.',
        'Nurfiqu kharīṭata l-aʿshāshi bi-ṭ-ṭalab.',
        'We attach a map of the nests to the request.'
      ),
      line(
        'سَأَطْلُبُ مِنْهَا أَنْ تَرْسُمَهَا.',
        'Sa-aṭlubu minhā an tarsumahā.',
        'I’ll ask her to draw it.'
      ),
      'The surveyor receives two drawings on the same sheet. A cluster of dots marks the nesting area.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ بَحَثْتُمْ عَنْ مَكَانٍ آخَرَ؟',
        'Hal baḥathtum ʿan makānin ākhar?',
        'Have you looked for another place?'
      ),
      line(
        'لَدَيْنَا اقْتِرَاحٌ مِنْ حَارِسِ الْمِينَاءِ.',
        'Ladaynā iqtirāḥun min ḥārisi l-mīnāʾ.',
        'We have a suggestion from the harbour keeper.'
      ),
      line(
        'نَدْرُسُ الْمَوْضِعَيْنِ مَعَ أَهْلِ الْمِينَاءِ.',
        'Nadrusu l-mawḍiʿayni maʿa ahli l-mīnāʾ.',
        'We study both sites with the harbour community.'
      ),
      line(
        'سَتَحْضُرُ جَارَتُنَا أَيْضًا.',
        'Sataḥḍuru jāratunā ayḍan.',
        'Our neighbour will come too.'
      ),
      'The harbour keeper adds a second location to the agenda. Both groups bring their drawings to the same meeting.'
    ),
    again(
      34,
      7,
      'A surveyor cannot use the first site proposed for a shelter. Ask for another location.',
      line('نَحْتَاجُ إِلَى بَدِيلٍ.', 'Naḥtāju ilā badīl.', 'We need an alternative.'),
      1,
      'The second question invites a different location.'
    )
  ),
  request(
    'PET-CST-2',
    'Coast',
    31,
    'cart',
    'rasif',
    0,
    'Before the ferry',
    'Hani',
    'Crates take the middle of the quay, wet nets hang over the rail and six passengers stand in a very straight line several steps from the boat. Hani hands you the ferry timetable.',
    line(
      'لِمَنْ يَكُونُ الرَّصِيفُ عِنْدَ وُصُولِ الْعَبَّارَةِ؟',
      'Li-man yakūnu r-raṣīfu ʿinda wuṣūli l-ʿabbāra?',
      'Who gets the quay when the ferry arrives?'
    ),
    path(
      2,
      'trade',
      line(
        'مَتَى تُنْقَلُ الصَّنَادِيقُ؟',
        'Matā tunqalu ṣ-ṣanādīq?',
        'When are the crates moved?'
      ),
      line(
        'عَادَةً عِنْدَ وُصُولِ الرُّكَّابِ.',
        'ʿĀdatan ʿinda wuṣūli r-rukkāb.',
        'Usually as the passengers arrive.'
      ),
      line(
        'نَنْقُلُ الصَّنَادِيقَ قَبْلَ وُصُولِ الرُّكَّابِ.',
        'Nanqulu ṣ-ṣanādīqa qabla wuṣūli r-rukkāb.',
        'We move the crates before the passengers arrive.'
      ),
      line(
        'يُمْكِنُنِي الْبَدْءُ مُبَكِّرًا.',
        'Yumkinunī l-badʾu mubakkiran.',
        'I can start early.'
      ),
      'The morning porter signs up for the earlier round. His ticket shows the crate time just above the passenger time.'
    ),
    path(
      3,
      'share',
      line(
        'أَيْنَ يَنْتَظِرُ الرُّكَّابُ؟',
        'Ayna yantaẓiru r-rukkāb?',
        'Where do the passengers wait?'
      ),
      line(
        'بَيْنَ الشِّبَاكِ وَالصَّنَادِيقِ.',
        'Bayna sh-shibāki wa-ṣ-ṣanādīq.',
        'Between the nets and the crates.'
      ),
      line(
        'نُخَصِّصُ مَمَرًّا لِرُكَّابِ الْعَبَّارَةِ.',
        'Nukhaṣṣiṣu mamarran li-rukkābi l-ʿabbāra.',
        'We reserve a lane for ferry passengers.'
      ),
      line(
        'سَأَضَعُ اللَّافِتَةَ عِنْدَ أَوَّلِهِ.',
        'Sa-aḍaʿu l-lāfitata ʿinda awwalih.',
        'I’ll put a sign at the start of it.'
      ),
      'A ticket-shaped sign shows the passenger lane. The people with nets lend their spare chalk to mark it.'
    ),
    again(
      40,
      4,
      'A coordinator needs a time for the delivery crew. Ask when the goods move.',
      line(
        'أَكْتُبُ جَدْوَلَ النَّقْلِ.',
        'Aktubu jadwala n-naql.',
        'I’m writing the transport timetable.'
      ),
      0,
      'The passive verb asks when the crates are moved.'
    )
  ),
  request(
    'PET-CST-3',
    'Coast',
    38,
    'net',
    'mawsim',
    0,
    'The month without nets',
    'Mays',
    'The youngest and oldest fishers have signed in different inks. They agree on a pause while fish lay eggs. One signature has a date and the other has a question mark.',
    line(
      'اِتَّفَقْنَا عَلَى التَّوَقُّفِ عَنِ الصَّيْدِ. وَاخْتَلَفْنَا فِي مَوْعِدِ الْبِدَايَةِ.',
      'Ittafaqnā ʿala t-tawaqqufi ʿani ṣ-ṣayd. Wa-khtalafnā fī mawʿidi l-bidāya.',
      'We’ve agreed to stop fishing. We disagree about the starting date.'
    ),
    path(
      4,
      'trade',
      line(
        'عَلَى مَاذَا اعْتَمَدْتُمَا فِي تَحْدِيدِ الْمَوْعِدِ؟',
        'ʿAlā mādhā iʿtamadtumā fī taḥdīdi l-mawʿid?',
        'What did you two rely on when choosing the date?'
      ),
      line(
        'عَلَى مُلَاحَظَاتِ الْعَامِ الْمَاضِي.',
        'ʿAlā mulāḥaẓāti l-ʿāmi l-māḍī.',
        'Last year’s observations.'
      ),
      line(
        'نُرَاجِعُ مُلَاحَظَاتِ هَذَا الْعَامِ أَيْضًا.',
        'Nurājiʿu mulāḥaẓāti hādha l-ʿāmi ayḍan.',
        'We’ll review this year’s observations too.'
      ),
      line(
        'سَأَطْلُبُ سِجِلَّ الْمِينَاءِ.',
        'Sa-aṭlubu sijilla l-mīnāʾ.',
        'I’ll ask for the harbour register.'
      ),
      'The register supplies a second column beside last year’s dates. The fishers take both to the harbour meeting.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ سَيُخْبِرُ بَقِيَّةَ الصَّيَّادِينَ؟',
        'Man sayukhbiru baqiyyata ṣ-ṣayyādīn?',
        'Who will tell the rest of the fishers?'
      ),
      line(
        'نَذْهَبُ إِلَيْهِمْ مَعًا بَعْدَ اتِّفَاقِنَا.',
        'Nadhhabu ilayhim maʿan baʿda ittifāqinā.',
        'We’ll go together once we agree.'
      ),
      line(
        'نَدْعُو الصَّيَّادِينَ لِتَحْدِيدِ الْمَوْعِدِ مَعًا.',
        'Nadʿū ṣ-ṣayyādīna li-taḥdīdi l-mawʿidi maʿan.',
        'We invite the fishers to set the date together.'
      ),
      line(
        'هَكَذَا يَسْمَعُ الْجَمِيعُ السَّبَبَ.',
        'Hākadhā yasmaʿu l-jamīʿu s-sabab.',
        'That way everyone hears why.'
      ),
      'The oldest fisher carries the invitation. The youngest adds a second copy for crews still away.'
    ),
    again(
      13,
      2,
      'A weather scout sees two dates on the seasonal calendar. Ask the pair who made it about their evidence.',
      line(
        'كَيْفَ اخْتَارَا هَذَا الْيَوْمَ؟',
        'Kayfa ikhtārā hādha l-yawm?',
        'How did the two of them choose this day?'
      ),
      0,
      'The verb addressed to two people asks what they based the date on.'
    )
  ),
  request(
    'PET-CST-4',
    'Coast',
    40,
    'road',
    'abbara',
    0,
    'Six satchels',
    'Safiya',
    'A ferry for six passengers would cost more than their six families have. The captain sets out six school satchels. The regular crossing arrives just as lessons finish.',
    line(
      'كَيْفَ يَصِلُ الْأَطْفَالُ إِلَى الْمَدْرَسَةِ قَبْلَ بَدْءِ الدَّرْسِ؟',
      'Kayfa yaṣilu l-aṭfālu ila l-madrasati qabla badʾi d-dars?',
      'How can the children reach school before lessons begin?'
    ),
    path(
      2,
      'trade',
      line(
        'مَتَى تَعُودُ الْعَبَّارَةُ الْفَارِغَةُ؟',
        'Matā taʿūdu l-ʿabbāratu l-fārigha?',
        'When does the empty ferry come back?'
      ),
      line(
        'فِي الصَّبَاحِ، قَبْلَ الدَّرْسِ بِسَاعَةٍ.',
        'Fi ṣ-ṣabāḥi, qabla d-darsi bi-sāʿa.',
        'In the morning, an hour before class.'
      ),
      line(
        'نَطْلُبُ تَوَقُّفًا إِضَافِيًّا فِي الصَّبَاحِ.',
        'Naṭlubu tawaqqufan iḍāfiyyan fi ṣ-ṣabāḥ.',
        'We request an extra stop in the morning.'
      ),
      line(
        'سَأَدْرُسُ الْمَوْعِدَ مَعَ الطَّاقَمِ.',
        'Sa-adrusu l-mawʿida maʿa ṭ-ṭāqam.',
        'I’ll study the timetable with the crew.'
      ),
      'The captain pencils an additional morning stop onto the return timetable for the crew to consider.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ سَأَلْتُمْ مُدِيرَةَ الْمَدْرَسَةِ؟',
        'Hal saʾaltum mudīrata l-madrasa?',
        'Have you asked the headteacher?'
      ),
      line(
        'نَعَمْ، تَعْرِفُ أُسَرًا أُخْرَى تَحْتَاجُ إِلَى الرِّحْلَةِ.',
        'Naʿam, taʿrifu usaran ukhrā taḥtāju ila r-riḥla.',
        'Yes, she knows other families who need the crossing.'
      ),
      line(
        'نَجْمَعُ طَلَبَاتِ الْأُسَرِ فِي الْمَدْرَسَةِ.',
        'Najmaʿu ṭalabāti l-usari fi l-madrasa.',
        'We collect family requests at school.'
      ),
      line(
        'سَنَعْرِفُ عَدَدَ الْمَقَاعِدِ الْمَطْلُوبَةِ.',
        'Sanaʿrifu ʿadada l-maqāʿidi l-maṭlūba.',
        'We’ll know how many seats are needed.'
      ),
      'The headteacher circulates a second form to nearby villages. The captain holds off on fixing the route until the replies come in.'
    ),
    again(
      24,
      4,
      'A teacher thinks another school can help. Ask whether anyone spoke to its head.',
      line(
        'لَعَلَّ عِنْدَ الْمُدِيرَةِ خَبَرًا.',
        'Laʿalla ʿinda l-mudīrati khabaran.',
        'Perhaps the headteacher knows something.'
      ),
      1,
      'The question names the headteacher directly.'
    )
  ),
  request(
    'PET-CST-5',
    'Coast',
    26,
    'letter',
    'safina',
    0,
    'Two names in the mist',
    'Bilal',
    'Two witnesses have described the ship that damaged a line of baskets and sailed on. They agree on the paint and disagree about the dots in its name.',
    line(
      'قَرَأْتُ «الْبَحْرَ» وَقَرَأَ زَمِيلِي «الْفَجْرَ». لَمْ تَتَوَقَّفِ السَّفِينَةُ.',
      'Qaraʾtu “al-baḥra” wa-qaraʾa zamīlī “al-fajr”. Lam tatawaqqafi s-safīna.',
      'I read “The Sea” and my colleague read “Dawn”. The ship didn’t stop.'
    ),
    path(
      4,
      'trade',
      line('فِيمَ اتَّفَقْتُمَا؟', 'Fīma ittafaqtumā?', 'What did you two agree on?'),
      line(
        'رَأَيْنَا خَطًّا أَزْرَقَ تَحْتَ الْكِتَابَةِ.',
        'Raʾaynā khaṭṭan azraqa taḥta l-kitāba.',
        'We saw a blue stripe below the writing.'
      ),
      line(
        'نُسَجِّلُ اللَّوْنَ وَنَتَحَقَّقُ مِنِ اسْمِهَا.',
        'Nusajjilu l-lawna wa-nataḥaqqaqu mini ismihā.',
        'We record the colour and check the name.'
      ),
      line(
        'سَأَرْسُمُ الْخَطَّ فِي مَكَانِهِ.',
        'Sa-arsumu l-khaṭṭa fī makānih.',
        'I’ll draw the stripe where it was.'
      ),
      'The port record shows a blue stripe and an empty line for the name. Bilal brings the damaged baskets for the clerk to count.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَكْتُبُ مَا قَرَأَهُ كُلُّ شَاهِدٍ؟',
        'Hal naktubu mā qaraʾahu kullu shāhid?',
        'Shall we write down what each witness read?'
      ),
      line(
        'نَعَمْ، دُونَ أَنْ نَجْزِمَ بِإِحْدَى الْقِرَاءَتَيْنِ.',
        'Naʿam, dūna an najzima bi-iḥda l-qirāʾatayn.',
        'Yes, without deciding on either reading.'
      ),
      line(
        'نُوَثِّقُ الْقِرَاءَتَيْنِ فِي سَطْرَيْنِ.',
        'Nuwaththiqu l-qirāʾatayni fī saṭrayn.',
        'We document the two readings on two lines.'
      ),
      line(
        'سَيُوَقِّعُ كُلٌّ مِنَّا تَحْتَ سَطْرِهِ.',
        'Sayuwaqqiʿu kullun minnā taḥta saṭrih.',
        'Each of us will sign under our own line.'
      ),
      'Two signed observations go into the book. No ship is listed as responsible while the name remains uncertain.'
    ),
    again(
      23,
      2,
      'A scribe needs one statement both witnesses can sign. Ask about common ground.',
      line(
        'نُرِيدُ جُمْلَةً يَقْبَلُهَا الشَّاهِدَانِ.',
        'Nurīdu jumlatan yaqbaluhā sh-shāhidān.',
        'We want a sentence that both witnesses accept.'
      ),
      0,
      'The dual verb asks what the pair agreed on.'
    )
  ),
  request(
    'PET-CST-6',
    'Coast',
    23,
    'letter',
    'ism',
    0,
    'The two boat names',
    'Hani',
    'For every name Hani suggests someone has a story about an unlucky crossing. The owner wants a name the crew can use without another argument.',
    line(
      'كُلَّمَا اقْتَرَحْتُ اسْمًا ذَكَرَ أَحَدُهُمْ حَادِثَةً قَدِيمَةً.',
      'Kullamā iqtaraḥtu isman dhakara aḥaduhum ḥādithatan qadīma.',
      'Every time I propose a name someone remembers an old incident.'
    ),
    path(
      4,
      'trade',
      line(
        'مَا الَّذِي يُمَيِّزُ هَذَا الْقَارِبَ؟',
        'Mā lladhī yumayyizu hādha l-qārib?',
        'What distinguishes this boat?'
      ),
      line(
        'لَهُ شِرَاعٌ أَبْيَضُ يَعْرِفُهُ الْجَمِيعُ.',
        'Lahu shirāʿun abyaḍu yaʿrifuhu l-jamīʿ.',
        'It has a white sail everyone recognises.'
      ),
      line(
        'نَقْتَرِحُ اسْمَ الشِّرَاعِ الْأَبْيَضِ.',
        'Naqtariḥu isma sh-shirāʿi l-abyaḍ.',
        'We suggest the name White Sail.'
      ),
      line(
        'سَيَعْرِفُهُ النَّاسُ مِنْ بَعِيدٍ.',
        'Sayaʿrifuhu n-nāsu min baʿīd.',
        'People will recognise it from afar.'
      ),
      'The new name describes the white sail. The clerk keeps the old name beside it in the register.'
    ),
    path(
      3,
      'share',
      line(
        'بِمَ يُنَادِيهِ الْبَحَّارَةُ؟',
        'Bi-ma yunādīhi l-baḥḥāra?',
        'What do the sailors call it?'
      ),
      line(
        'يَقُولُونَ قَارِبُ الْجَزِيرَةِ.',
        'Yaqūlūna qāribu l-jazīra.',
        'They say Island Boat.'
      ),
      line(
        'نَخْتَارُ مَا يَقُولُهُ الْبَحَّارَةُ.',
        'Nakhtāru mā yaqūluhu l-baḥḥāra.',
        'We choose what the sailors say.'
      ),
      line(
        'لَا نَحْتَاجُ إِلَى اسْمٍ ثَالِثٍ.',
        'Lā naḥtāju ilā ismin thālith.',
        'We don’t need a third name.'
      ),
      'The timetable and crew use the same name at last. The passengers know which boat visits the island.'
    ),
    again(
      29,
      7,
      'A sail maker has to identify a boat among several at anchor. Ask about a distinguishing detail.',
      line('كَيْفَ أَعْرِفُ الْقَارِبَ؟', 'Kayfa aʿrifu l-qārib?', 'How do I recognise the boat?'),
      0,
      'A visible feature distinguishes the boat at a distance.'
    )
  ),
];
export const coastCouncilStops = {
  'PET-CST-1': {
    station: 2,
    title: 'What they agree on',
    prompt: 'Which part of the request does the fisher insist on?',
    speech: line(
      'نُرِيدُ ضَوْءًا وَلَوْ فِي مَكَانٍ آخَرَ.',
      'Nurīdu ḍawʾan wa-law fī makānin ākhar.',
      'We want a light, even if it goes somewhere else.'
    ),
    options: ['daw', 'mawdi', 'kharita'],
    sequence: [0, 1],
    outcome: 'Both can consider a different location. “Bal” introduces the actual objection.',
    further: [
      {
        who: 'The neighbour',
        prompt: 'What exactly does the neighbour object to?',
        speech: line(
          'لَا أَعْتَرِضُ عَلَى الضَّوْءِ بَلْ عَلَى مَوْضِعِهِ.',
          'Lā aʿtariḍu ʿala ḍ-ḍawʾi bal ʿalā mawḍiʿih.',
          'I have no objection to the light, only to its location.'
        ),
      },
    ],
  },
  'PET-CST-2': {
    station: 1,
    route: [1, 4, 3],
    title: 'Three calls at the quay',
    prompt: 'What goes first in the new schedule?',
    speech: line(
      'أُخْرِجُ الصَّنَادِيقَ قَبْلَ الْجَمِيعِ.',
      'Ukhriju ṣ-ṣanādīqa qabla l-jamīʿ.',
      'I take out the crates before anyone else.'
    ),
    options: [
      line('الرُّكَّابُ', 'Ar-rukkāb', 'Passengers'),
      line('الشِّبَاكُ', 'Ash-shibāk', 'Nets'),
      line('الصَّنَادِيقُ', 'Aṣ-ṣanādīq', 'Crates'),
    ],
    sequence: [2, 0, 1],
    outcome: 'Crates first, passengers next, then nets after the departure.',
    further: [
      {
        who: 'A ferry passenger',
        prompt: 'Who passes next?',
        speech: line(
          'نَمُرُّ بَعْدَ الْحَمَّالِ وَقَبْلَ الصَّيَّادِينَ.',
          'Namurru baʿda l-ḥammāli wa-qabla ṣ-ṣayyādīn.',
          'We go after the porter and before the fishers.'
        ),
      },
      {
        who: 'A fisher',
        prompt: 'What goes out last?',
        speech: line(
          'نَنْشُرُ الشِّبَاكَ بَعْدَ رَحِيلِ الْعَبَّارَةِ.',
          'Nanshuru sh-shibāka baʿda raḥīli l-ʿabbāra.',
          'We spread the nets after the ferry leaves.'
        ),
      },
    ],
  },
  'PET-CST-3': {
    station: 2,
    title: 'What is settled',
    prompt: 'Which point has already been agreed?',
    speech: line(
      'كِلَانَا يُؤَيِّدُ وَقْفَ الصَّيْدِ مُدَّةَ شَهْرٍ.',
      'Kilānā yuʾayyidu waqfa ṣ-ṣaydi muddata shahr.',
      'We both support pausing fishing for one month.'
    ),
    options: [
      line('تَارِيخُ الْبِدَايَةِ', 'Tārīkhu l-bidāya', 'The starting date'),
      line('مُدَّةُ التَّوَقُّفِ', 'Muddatu t-tawaqquf', 'The length of the pause'),
    ],
    sequence: [1, 0],
    outcome: 'The month is the agreed duration. Its first day is still open.',
    further: [
      {
        who: 'The older fisher',
        prompt: 'Which point remains open?',
        speech: line(
          'لَمْ نُحَدِّدْ بَعْدُ مَتَى يَبْدَأُ الشَّهْرُ.',
          'Lam nuḥaddid baʿdu matā yabdaʾu sh-shahr.',
          'We haven’t fixed when the month starts yet.'
        ),
      },
    ],
  },
  'PET-CST-4': {
    station: 4,
    title: 'Catch the distinction',
    prompt: 'What does the request require?',
    speech: line(
      'لَا نَطْلُبُ عَبَّارَةً خَاصَّةً، بَلْ وُصُولًا قَبْلَ الدَّرْسِ.',
      'Lā naṭlubu ʿabbāratan khāṣṣatan, bal wuṣūlan qabla d-dars.',
      'We aren’t asking for a private ferry. We want to arrive before lessons.'
    ),
    options: [
      line('عَبَّارَةٌ خَاصَّةٌ', 'ʿAbbāratun khāṣṣa', 'A private ferry'),
      line('دَرْسٌ أَقْصَرُ', 'Darsun aqṣar', 'A shorter lesson'),
      line('وُصُولٌ مُبَكِّرٌ', 'Wuṣūlun mubakkir', 'Early arrival'),
    ],
    sequence: [2],
    outcome:
      'The families have asked to arrive before school starts. Any suitable crossing can be considered.',
  },
  'PET-CST-5': {
    station: 4,
    title: 'Read two accounts',
    prompt: 'Copy Bilal’s reading without changing it.',
    speech: line(
      'أَنَا قَرَأْتُ كَلِمَةَ الْبَحْرِ.',
      'Anā qaraʾtu kalimata l-baḥr.',
      'I read the word for the sea.'
    ),
    options: [
      line('الْفَجْرُ', 'Al-fajr', 'Dawn'),
      line('خَطٌّ أَزْرَقُ', 'Khaṭṭun azraq', 'A blue stripe'),
      line('الْبَحْرُ', 'Al-baḥr', 'The sea'),
    ],
    sequence: [2, 0, 1],
    outcome: 'Record the different names as observations. Only the blue stripe is agreed by both.',
    further: [
      {
        who: 'A second witness',
        prompt: 'Record the other reading.',
        speech: line(
          'أَمَّا أَنَا فَقَدْ رَأَيْتُ كَلِمَةَ الْفَجْرِ.',
          'Ammā anā fa-qad raʾaytu kalimata l-fajr.',
          'As for me, I saw the word for dawn.'
        ),
      },
      {
        who: 'The clerk',
        prompt: 'Which observation can we confirm from both accounts?',
        speech: line(
          'وَصَفَ كِلَاهُمَا خَطًّا أَزْرَقَ.',
          'Waṣafa kilāhumā khaṭṭan azraq.',
          'Both described a blue stripe.'
        ),
      },
    ],
  },
  'PET-CST-6': {
    station: 2,
    title: 'Use the definite form',
    prompt: 'Choose the name meaning “The White Sail”.',
    speech: line(
      'نُعَرِّفُ الْمَوْصُوفَ وَالصِّفَةَ مَعًا.',
      'Nuʿarrifu l-mawṣūfa wa-ṣ-ṣifata maʿan.',
      'We make the noun and adjective definite together.'
    ),
    options: [
      line('شِرَاعٌ أَبْيَضُ', 'Shirāʿun abyaḍ', 'A white sail'),
      line('الشِّرَاعُ الْأَبْيَضُ', 'Ash-shirāʿu l-abyaḍ', 'The white sail'),
      line('الشِّرَاعُ أَبْيَضُ', 'Ash-shirāʿu abyaḍ', 'The sail is white'),
    ],
    sequence: [1],
    outcome:
      'The first expression is indefinite. The second is a name. The third makes a statement.',
  },
};
