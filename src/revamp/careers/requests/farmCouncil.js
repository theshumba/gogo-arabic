import { request, path, line, again } from './form.js';
export const farmCouncil = [
  request(
    'PET-FRM-1',
    'Farmland',
    34,
    'road',
    'arid',
    0,
    'A bridge wide enough',
    'Wael',
    'The last bridge was wide enough for the councillor who crossed it on foot. Beside the plan for the new one Wael has drawn two circles and a long line.',
    line(
      'قُلْنَا لَهُمْ إِنَّ الْجِسْرَ ضَيِّقٌ. فَسَأَلُونَا عَنِ الْعَرْضِ الْمَطْلُوبِ.',
      'Qulnā lahum inna l-jisra ḍayyiq. Fa-saʾalūnā ʿani l-ʿarḍi l-maṭlūb.',
      'We told them the bridge was narrow. They asked how wide we needed it to be.'
    ),
    path(
      7,
      'trade',
      line(
        'مَا أَعْرَضُ شَيْءٍ يَعْبُرُ الْجِسْرَ؟',
        'Mā aʿraḍu shayʾin yaʿburu l-jisr?',
        'What’s the widest thing that crosses the bridge?'
      ),
      line(
        'عَرَبَةُ الْقَمْحِ إِذَا امْتَلَأَتْ بِالْأَكْيَاسِ.',
        'ʿArabatu l-qamḥi idhā imtalaʾat bi-l-akyās.',
        'The wheat cart when it’s full of sacks.'
      ),
      line(
        'نَقِيسُ عَرْضَ الْعَرَبَةِ وَهِيَ مُحَمَّلَةٌ.',
        'Naqīsu ʿarḍa l-ʿarabati wa-hiya muḥammala.',
        'We measure the width of the loaded cart.'
      ),
      line(
        'سَأُحْضِرُهَا يَوْمَ الْحَصَادِ.',
        'Sa-uḥḍiruhā yawma l-ḥaṣād.',
        'I’ll bring it on harvest day.'
      ),
      'The surveyor draws the overhanging sacks on Wael’s plan. The wheels alone would have given a narrower measurement.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ يَعْبُرُ مَعَ الْعَرَبَةِ؟',
        'Man yaʿburu maʿa l-ʿaraba?',
        'Who crosses with the cart?'
      ),
      line(
        'أَنَا أَمْشِي بِجَانِبِهَا وَفِي يَدِي سَلَّةٌ.',
        'Anā amshī bi-jānibihā wa-fī yadī salla.',
        'I walk beside it with a basket in my hand.'
      ),
      line(
        'نَطْلُبُ مَمَرًّا لِمَنْ يَمْشِي.',
        'Naṭlubu mamarran li-man yamshī.',
        'We ask for a path for walkers.'
      ),
      line(
        'هَذَا مَا نَسِينَا ذِكْرَهُ مِنْ قَبْلُ.',
        'Hādhā mā nasīnā dhikrahu min qabl.',
        'That’s what we forgot to mention last time.'
      ),
      'The surveyor leaves a separate strip on the drawing for people on foot. Wael draws in his basket.'
    ),
    again(
      31,
      1,
      'A porter has to fit a delivery through an open gate. Find the widest load that regularly crosses the bridge beyond it.',
      line(
        'هَلْ يَمُرُّ كُلُّ شَيْءٍ؟',
        'Hal yamurru kullu shayʾ?',
        'Will everything fit through?'
      ),
      0,
      'The superlative asks about the widest object.'
    )
  ),
  request(
    'PET-FRM-2',
    'Farmland',
    10,
    'letter',
    'qanaa',
    0,
    'Those who drink from it',
    'Lubna',
    'An old paper assigns channel repairs to everyone who drinks from it. Only two of the five families it names still live by the channel. A new road has brought six more.',
    line(
      'أَنَتَّبِعُ الْأَسْمَاءَ الْمَكْتُوبَةَ أَمِ الشَّرْطَ الَّذِي فَوْقَهَا؟',
      'A-nattabiʿu l-asmāʾa l-maktūbata ami sh-sharṭa lladhī fawqahā?',
      'Do we follow the names on the paper or the condition above them?'
    ),
    path(
      4,
      'trade',
      line(
        'مَتَى كُتِبَتْ هَذِهِ الْقَائِمَةُ؟',
        'Matā kutibat hādhihi l-qāʾima?',
        'When was this list written?'
      ),
      line(
        'قَبْلَ أَنْ تُبْنَى الْبُيُوتُ الْجَدِيدَةُ.',
        'Qabla an tubnā l-buyūtu l-jadīda.',
        'Before the new houses were built.'
      ),
      line(
        'نُضِيفُ قَائِمَةً جَدِيدَةً مَعَ التَّارِيخِ.',
        'Nuḍīfu qāʾimatan jadīdatan maʿa t-tārīkh.',
        'We add a new list with the date.'
      ),
      line(
        'وَنُبْقِي الْأَصْلَ كَمَا هُوَ.',
        'Wa-nubqī l-aṣla kamā huw.',
        'And we keep the original as it is.'
      ),
      'Lubna dates the new list in the margin. The old names are still legible underneath.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ يَشْرَبُ كُلُّ جَارٍ مِنَ الْقَنَاةِ؟',
        'Hal yashrabu kullu jārin mina l-qanāh?',
        'Does every neighbour drink from the channel?'
      ),
      line(
        'لَا، بَعْضُهُمْ يَأْخُذُ الْمَاءَ مِنَ الْبِئْرِ.',
        'Lā, baʿḍuhum yaʾkhudhu l-māʾa mina l-biʾr.',
        'No, some get their water from the well.'
      ),
      line(
        'نَسْأَلُ كُلَّ أُسْرَةٍ عَنْ مَصْدَرِ مَائِهَا.',
        'Nasʾalu kulla usratin ʿan maṣdari māʾihā.',
        'We ask every family about its water source.'
      ),
      line(
        'سَأَبْدَأُ بِالْبَيْتِ الَّذِي عِنْدَ الْجِسْرِ.',
        'Sa-abdaʾu bi-l-bayti lladhī ʿinda l-jisr.',
        'I’ll start with the house by the bridge.'
      ),
      'A jug symbol appears by each home that uses the channel. Two households volunteer to carry water to the repair crew.'
    ),
    again(
      26,
      2,
      'An archivist has two competing versions of an old list. Ask about the date.',
      line('أَيُّهُمَا أَقْدَمُ؟', 'Ayyuhumā aqdam?', 'Which one is older?'),
      0,
      'The passive verb “was written” asks for the date of the list.'
    )
  ),
  request(
    'PET-FRM-3',
    'Farmland',
    8,
    'leaf',
    'hadiqa',
    0,
    'Before the gardener writes',
    'Kamil',
    'Kamil’s goat found its way into the council garden. He has brought two seedlings and a long explanation. The gardener hasn’t even finished counting the nibbled plants.',
    line(
      'جِئْتُ قَبْلَ أَنْ يَشْكُوَ الْبُسْتَانِيُّ. كَانَ الْبَابُ مَفْتُوحًا.',
      'Jiʾtu qabla an yashkuwa l-bustānī. Kāna l-bābu maftūḥan.',
      'I came before the gardener could complain. The door was open.'
    ),
    path(
      4,
      'trade',
      line(
        'كَمْ نَبْتَةً أَكَلَتِ الْعَنْزُ؟',
        'Kam nabtatan akalati l-ʿanz?',
        'How many plants did the goat eat?'
      ),
      line(
        'أَكَلَتْ نَبْتَتَيْنِ وَتَرَكَتِ الْبَاقِيَ.',
        'Akalat nabtatayni wa-tarakati l-bāqī.',
        'She ate two plants and left the rest.'
      ),
      line(
        'يَزْرَعُ كَامِلٌ نَبْتَتَيْنِ مَكَانَهُمَا.',
        'Yazraʿu Kāmilun nabtatayni makānahumā.',
        'Kamil plants two in their place.'
      ),
      line('أَحْضَرْتُهُمَا مَعِي.', 'Aḥḍartuhumā maʿī.', 'I brought them both with me.'),
      'The gardener sets out the replacements beside the missing plants. Kamil stays to water them.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ أَغْلَقَ الْبَابَ بَعْدَ ذَلِكَ؟',
        'Man aghlaqa l-bāba baʿda dhālik?',
        'Who closed the door afterwards?'
      ),
      line(
        'أَغْلَقْتُهُ وَلَكِنَّهُ انْفَتَحَ ثَانِيَةً.',
        'Aghlaqtuhu wa-lākinnahu infataḥa thāniya.',
        'I closed it but it swung open again.'
      ),
      line(
        'نَطْلُبُ فَحْصَ بَابِ الْحَدِيقَةِ.',
        'Naṭlubu faḥṣa bābi l-ḥadīqa.',
        'We request an inspection of the garden gate.'
      ),
      line(
        'وَأَتَكَفَّلُ أَنَا بِالنَّبْتَتَيْنِ.',
        'Wa-atakaffalu anā bi-n-nabtatayn.',
        'And I’ll take care of the two plants.'
      ),
      'Kamil leaves his seedlings. The carpenter confirms that even a breeze opens the old gate.'
    ),
    again(
      20,
      2,
      'A repairer is checking a latch. Ask who last shut the door.',
      line('مَنْ كَانَ عِنْدَ الْبَابِ؟', 'Man kāna ʿinda l-bāb?', 'Who was by the door?'),
      1,
      'The question with “closed” gives the repairer a witness to ask.'
    )
  ),
  request(
    'PET-FRM-4',
    'Farmland',
    38,
    'letter',
    'muhla',
    0,
    'Only a little time',
    'Faris',
    'After a poor harvest Faris knows exactly what he owes in rent. His petition gives the amount twice. He has drawn a line through the proposed date.',
    line(
      'لَا أَطْلُبُ مَالًا. أَعْرِفُ مَا عَلَيَّ.',
      'Lā aṭlubu mālan. Aʿrifu mā ʿalayy.',
      'I’m not asking for money. I know what I owe.'
    ),
    path(
      2,
      'trade',
      line(
        'أَتَطْلُبُ مُهْلَةً إِلَى مَا بَعْدَ الْحَصَادِ؟',
        'A-taṭlubu muhlatan ilā mā baʿda l-ḥaṣād?',
        'Are you asking for time until after the harvest?'
      ),
      line(
        'نَعَمْ، دُونَ أَنْ يَتَغَيَّرَ الْمَبْلَغُ.',
        'Naʿam, dūna an yataghayyara l-mablagh.',
        'Yes, with the amount unchanged.'
      ),
      line(
        'نَطْلُبُ تَأْجِيلَ الدَّفْعِ إِلَى مَا بَعْدَ الْحَصَادِ.',
        'Naṭlubu taʾjīla d-dafʿi ilā mā baʿda l-ḥaṣād.',
        'We ask to defer payment until after the harvest.'
      ),
      line('الْآنَ أَسْتَطِيعُ أَنْ أُوَقِّعَ.', 'Al-āna astaṭīʿu an uwaqqiʿ.', 'Now I can sign.'),
      'The farmer dates the request by the next harvest. The rent figure stays the same.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَطْلُبُ تَقْسِيمَ الْمَبْلَغِ عَلَى دَفْعَتَيْنِ؟',
        'Hal naṭlubu taqsīma l-mablaghi ʿalā dafʿatayn?',
        'Shall we ask to split the amount into two payments?'
      ),
      line(
        'نِصْفٌ بَعْدَ الْحَصَادِ وَنِصْفٌ بَعْدَ الْبَيْعِ.',
        'Niṣfun baʿda l-ḥaṣādi wa-niṣfun baʿda l-bayʿ.',
        'Half after the harvest and half after the sale.'
      ),
      line(
        'نَقْتَرِحُ دَفْعَتَيْنِ بِلَا زِيَادَةٍ.',
        'Naqtariḥu dafʿatayni bi-lā ziyāda.',
        'We propose two payments with no increase.'
      ),
      line(
        'هَذَا يُنَاسِبُنِي إِنْ وَافَقَ صَاحِبُ الْأَرْضِ.',
        'Hādhā yunāsibunī in wāfaqa ṣāḥibu l-arḍ.',
        'That suits me if the landowner agrees.'
      ),
      'The steward brings two matching copies of the proposal to the meeting. The full sum appears below the two equal shares.'
    ),
    again(
      7,
      4,
      'A date grower hopes to pay after the harvest in a single payment. Clarify his request.',
      line(
        'أَحْتَاجُ إِلَى مَزِيدٍ مِنَ الْوَقْتِ.',
        'Aḥtāju ilā mazīdin mina l-waqt.',
        'I need more time.'
      ),
      0,
      'Ask whether he wants an extension, keeping one payment.'
    )
  ),
  request(
    'PET-FRM-5',
    'Farmland',
    39,
    'road',
    'masar',
    0,
    'Round the wheat',
    'Samira',
    'The farmer and the people taking a shortcut have signed the same petition. On the back are two sets of footprints, one right through the wheat and one along its edge.',
    line(
      'تَمُرُّ الْأَقْدَامُ وَسْطَ الْقَمْحِ، وَيُرِيدُ أَصْحَابُهَا طَرِيقًا آخَرَ.',
      'Tamurru l-aqdāmu wasṭa l-qamḥi, wa-yurīdu aṣḥābuhā ṭarīqan ākhar.',
      'Feet pass through the wheat, and their owners want another road.'
    ),
    path(
      7,
      'trade',
      line(
        'هَلْ نَتْبَعُ حَافَةَ الْحَقْلِ؟',
        'Hal natbaʿu ḥāfata l-ḥaql?',
        'Shall we follow the edge of the field?'
      ),
      line(
        'نَعَمْ، مِنْ شَجَرَةِ التِّينِ إِلَى الْقَنَاةِ.',
        'Naʿam, min shajarati t-tīni ila l-qanāh.',
        'Yes, from the fig tree to the channel.'
      ),
      line(
        'يَمُرُّ الطَّرِيقُ بِحَافَةِ الْحَقْلِ.',
        'Yamurru ṭ-ṭarīqu bi-ḥāfati l-ḥaql.',
        'The road follows the edge of the field.'
      ),
      line(
        'سَأَرْسُمُ سَهْمًا عِنْدَ الشَّجَرَةِ.',
        'Sa-arsumu sahman ʿinda sh-shajara.',
        'I’ll draw an arrow by the tree.'
      ),
      'The proposed route curves past the fig tree. The patch of wheat at the bend has room to grow again.'
    ),
    path(
      3,
      'share',
      line(
        'أَيْنَ يَسْتَعْجِلُ الْمَارَّةُ؟',
        'Ayna yastaʿjilu l-mārra?',
        'Where are the passers-by hurrying?'
      ),
      line(
        'عِنْدَ بَابِ الْمَدْرَسَةِ قَبْلَ الدَّرْسِ.',
        'ʿInda bābi l-madrasati qabla d-dars.',
        'By the school gate before class.'
      ),
      line(
        'نَقْتَرِحُ فَتْحَ الْبَابِ الْجَانِبِيِّ.',
        'Naqtariḥu fatḥa l-bābi l-jānibī.',
        'We suggest opening the side gate.'
      ),
      line(
        'عِنْدَئِذٍ يَقْصُرُ الطَّرِيقُ حَوْلَ الْحَقْلِ.',
        'ʿIndaʾidhin yaqṣuru ṭ-ṭarīqu ḥawla l-ḥaql.',
        'Then the path around the field is shorter.'
      ),
      'The teacher opens the side gate before lessons. Children arrive along the boundary with clean shoes.'
    ),
    again(
      34,
      4,
      'A surveyor has marked the edge of a garden. Ask whether to follow the boundary of the field beside it.',
      line(
        'أَيْنَ نَرْسُمُ الْمَسَارَ؟',
        'Ayna narsumu l-masār?',
        'Where shall we draw the route?'
      ),
      0,
      'The edge of the field is a boundary you can follow.'
    )
  ),
  request(
    'PET-FRM-6',
    'Farmland',
    34,
    'road',
    'khutwa',
    0,
    'Two paces east',
    'Ilyas',
    'Ilyas wants the field marker moved back to where his father remembered it. His neighbour is taller. You have just watched each man take two paces.',
    line(
      'تَحَرَّكَ الْحَجَرُ خُطْوَتَيْنِ شَرْقًا فِي أَيَّامِ أَبِي.',
      'Taḥarraka l-ḥajaru khuṭwatayni sharqan fī ayyāmi abī.',
      'The stone moved two paces east in my father’s day.'
    ),
    path(
      4,
      'trade',
      line(
        'خُطْوَتَيْنِ بِقِيَاسِ مَنْ؟',
        'Khuṭwatayni bi-qiyāsi man?',
        'Two paces by whose measure?'
      ),
      line(
        'بِقِيَاسِ أَبِي، وَكَانَ أَقْصَرَ مِنِّي.',
        'Bi-qiyāsi abī, wa-kāna aqṣara minnī.',
        'My father’s, and he was shorter than me.'
      ),
      line(
        'نَحْتَاجُ إِلَى قِيَاسٍ مُشْتَرَكٍ.',
        'Naḥtāju ilā qiyāsin mushtarak.',
        'We need a common measure.'
      ),
      line(
        'سَأَطْلُبُ مِنْ جَارِي أَنْ يَحْضُرَ.',
        'Sa-aṭlubu min jārī an yaḥḍur.',
        'I’ll ask my neighbour to attend.'
      ),
      'Both men agree to measure at the same time with the same rule. The marker stays where it is until then.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ ذُكِرَ الْحَجَرُ فِي وَثِيقَةٍ؟',
        'Hal dhukira l-ḥajaru fī wathīqa?',
        'Was the stone mentioned in a document?'
      ),
      line(
        'نَعَمْ، فِي رَسْمٍ عِنْدَ عَمِّي.',
        'Naʿam, fī rasmin ʿinda ʿammī.',
        'Yes, in a drawing my uncle keeps.'
      ),
      line(
        'نُقَارِنُ الرَّسْمَ بِالْحَدِّ الْحَالِيِّ.',
        'Nuqārinu r-rasma bi-l-ḥaddi l-ḥālī.',
        'We compare the drawing with the present boundary.'
      ),
      line(
        'فِي الرَّسْمِ بِئْرٌ مَا زَالَتْ هُنَا.',
        'Fi r-rasmi biʾrun mā zālat hunā.',
        'There’s a well in the drawing that’s still here.'
      ),
      'The archivist marks the well on a new copy. Both families can point to the same starting place.'
    ),
    again(
      26,
      2,
      'An archivist wants written evidence of a boundary. Ask about a record.',
      line(
        'لَا يَكْفِي أَنْ نَذْكُرَ الْمَكَانَ.',
        'Lā yakfī an nadhkura l-makān.',
        'Remembering the place is not enough.'
      ),
      1,
      '“Was it mentioned” asks for evidence in writing.'
    )
  ),
];
export const farmCouncilStops = {
  'PET-FRM-1': {
    station: 4,
    title: 'Match the description',
    prompt: 'Which adjective describes the bridge as it is now?',
    speech: line(
      'الْجِسْرُ أَضْيَقُ مِمَّا نَحْتَاجُ إِلَيْهِ.',
      'Al-jisru aḍyaqu mimmā naḥtāju ilayh.',
      'The bridge is narrower than we need.'
    ),
    options: [
      line('طَوِيلٌ', 'Ṭawīl', 'Long'),
      line('أَوْسَعَ', 'Awsaʿa', 'Wider'),
      line('ضَيِّقٌ', 'Ḍayyiq', 'Narrow'),
    ],
    sequence: [2, 1],
    outcome: 'The old bridge is narrow. The petition asks for a wider one.',
    further: [
      {
        who: 'The surveyor',
        prompt: 'Which comparative adjective finishes the request?',
        speech: line(
          'نُرِيدُ جِسْرًا أَوْسَعَ مِنَ الْقَدِيمِ.',
          'Nurīdu jisran awsaʿa mina l-qadīm.',
          'We want a bridge wider than the old one.'
        ),
      },
    ],
  },
  'PET-FRM-2': {
    station: 3,
    route: [3, 4, 2],
    title: 'Apply the old wording',
    prompt: 'Does the family meet the condition of drinking from the channel?',
    speech: line(
      'نَسْقِي الزَّرْعَ مِنَ الْقَنَاةِ وَنَشْرَبُ مِنَ الْبِئْرِ.',
      'Nasqī z-zarʿa mina l-qanāti wa-nashrabu mina l-biʾr.',
      'We irrigate from the channel and drink from the well.'
    ),
    options: [
      line('يَنْطَبِقُ الشَّرْطُ.', 'Yanṭabiqu sh-sharṭ.', 'The condition applies.'),
      line('لَا يَنْطَبِقُ الشَّرْطُ.', 'Lā yanṭabiqu sh-sharṭ.', 'The condition does not apply.'),
      line('لَا نَعْرِفُ بَعْدُ.', 'Lā naʿrifu baʿd.', 'We don’t know yet.'),
    ],
    sequence: [1, 0, 2],
    outcome: 'Drinking water is the condition. The last speaker only mentioned a field.',
    further: [
      {
        who: 'A new household',
        prompt: 'Does the condition apply here?',
        speech: line(
          'اِنْتَقَلْنَا أَمْسِ، وَمَاءُ شُرْبِنَا مِنَ الْقَنَاةِ.',
          'Intaqalnā amsi, wa-māʾu shurbinā mina l-qanāh.',
          'We moved yesterday and our drinking water comes from the channel.'
        ),
      },
      {
        who: 'A distant house',
        prompt: 'Can you tell from these words alone?',
        speech: line(
          'لَنَا حَقْلٌ عِنْدَ الْقَنَاةِ.',
          'Lanā ḥaqlun ʿinda l-qanāh.',
          'We have a field by the channel.'
        ),
      },
    ],
  },
  'PET-FRM-3': {
    station: 2,
    title: 'The dual in a report',
    prompt: 'Choose the form after the verb “I replaced” as its object.',
    speech: line(
      'عَوَّضْتُ صَاحِبَ الْحَدِيقَةِ عَنِ الضَّرَرِ وَاسْتَبْدَلْتُ نَبْتَتَيْنِ.',
      'ʿAwwaḍtu ṣāḥiba l-ḥadīqati ʿani ḍ-ḍarari wa-stabdaltu nabtatayn.',
      'I compensated the garden owner for the damage and replaced two plants.'
    ),
    options: [
      line('نَبْتَتَانِ', 'Nabtatāni', 'Two plants in the nominative'),
      line('نَبْتَةً', 'Nabtatan', 'One plant in the accusative'),
      line('نَبْتَتَيْنِ', 'Nabtatayni', 'Two plants in the accusative'),
    ],
    sequence: [2],
    outcome: 'The dual direct object takes the ending heard in “nabtatayni”.',
  },
  'PET-FRM-4': {
    station: 4,
    title: 'Keep his meaning',
    prompt: 'What does Faris want changed?',
    speech: line(
      'إِنَّمَا أُرِيدُ وَقْتًا أَطْوَلَ لِلدَّفْعِ.',
      'Innamā urīdu waqtan aṭwala li-d-dafʿ.',
      'All I want is more time to pay.'
    ),
    options: [
      line('الْمَبْلَغُ', 'Al-mablagh', 'The amount'),
      line('الْمَوْعِدُ', 'Al-mawʿid', 'The date'),
      line('الْحَقْلُ', 'Al-ḥaql', 'The field'),
    ],
    sequence: [1, 0],
    outcome: 'The date changes. The amount is fixed.',
    further: [
      {
        who: 'The steward',
        prompt: 'What must stay the same?',
        speech: line(
          'لَا نَزِيدُ الْأُجْرَةَ وَلَا نُنْقِصُهَا.',
          'Lā nazīdu l-ujrata wa-lā nunqiṣuhā.',
          'We neither raise nor lower the rent.'
        ),
      },
    ],
  },
  'PET-FRM-5': {
    station: 2,
    title: 'A small change of place',
    prompt: 'Which expression describes the present shortcut?',
    speech: line(
      'يَشُقُّ الطَّرِيقُ الْحَقْلَ نِصْفَيْنِ.',
      'Yashuqqu ṭ-ṭarīqu l-ḥaqla niṣfayn.',
      'The path divides the field in half.'
    ),
    options: [
      line('فَوْقَ الْحَقْلِ', 'Fawqa l-ḥaql', 'Above the field'),
      line('حَوْلَ الْحَقْلِ', 'Ḥawla l-ḥaql', 'Around the field'),
      line('وَسْطَ الْحَقْلِ', 'Wasṭa l-ḥaql', 'Through the middle of the field'),
    ],
    sequence: [2, 1],
    outcome: 'The old path divides the crop. The new path goes round it.',
    further: [
      {
        who: 'The walkers',
        prompt: 'Choose the expression for the new route.',
        speech: line(
          'نَرْضَى بِأَنْ نَدُورَ حَوْلَهُ.',
          'Narḍā bi-an nadūra ḥawlah.',
          'We’re happy to go around it.'
        ),
      },
    ],
  },
  'PET-FRM-6': {
    who: 'The clerk',
    station: 7,
    title: 'Reverse the direction',
    prompt: 'Which way did Ilyas say the stone moved?',
    speech: line(
      'قَالَ إِنَّهُ تَحَرَّكَ نَحْوَ الشَّرْقِ.',
      'Qāla innahu taḥarraka naḥwa sh-sharq.',
      'He said it moved towards the east.'
    ),
    options: ['sharq', 'gharb', 'shamal'],
    sequence: [0, 1],
    outcome: 'East is the reported movement. West would reverse it.',
    further: [
      {
        who: 'The surveyor',
        prompt: 'Which direction would the reverse journey take?',
        speech: line(
          'نَرْسُمُ سَهْمًا فِي اتِّجَاهٍ مُعَاكِسٍ.',
          'Narsumu sahman fī ittijāhin muʿākis.',
          'We draw an arrow in the opposite direction.'
        ),
      },
    ],
  },
};
