// Short editing tasks for the harbour paper. Printed sets stay in the reader’s copy.
export const dispatches = {
  'NEW-06/1': {
    heading: 'Separate each claim',
    steps: [
      'Pick the sailmaker’s explanation.',
      'Which problem did the trader report?',
      'Put the porter’s observation last.',
    ],
    order: [2, 0, 1],
    clue: 'Rain can soak sailcloth. A trader can receive a late delivery. A porter can measure the coil.',
    rows: [
      { ar: 'تَأَخَّرَتِ الْعَرَبَةُ.', tr: 'Taʾakhkharati l-ʿarabah.', en: 'The cart was late.' },
      { ar: 'زَادَ طُولُ الْحَبْلِ.', tr: 'Zāda ṭūlu l-ḥabl.', en: 'The rope grew longer.' },
      {
        ar: 'أَفْسَدَ الْمَطَرُ الْخُيُوطَ.',
        tr: 'Afsada l-maṭaru l-khuyūṭ.',
        en: 'The rain spoiled the threads.',
      },
    ],
  },
  'NEW-08/1': {
    heading: 'An identifying detail',
    steps: ['Which detail would distinguish one oar from the others?'],
    order: [2],
    clue: 'The clerk has seven short wooden oars, all with blades.',
    rows: [
      { ar: 'مِجْدَافٌ مِنْ خَشَبٍ.', tr: 'Mijdāfun min khashab.', en: 'An oar made of wood.' },
      { ar: 'طَرَفُهُ عَرِيضٌ.', tr: 'Ṭarafuhu ʿarīḍ.', en: 'Its end is wide.' },
      {
        ar: 'أَثَرُ إِصْلَاحٍ قَدِيمٍ.',
        tr: 'Atharu iṣlāḥin qadīm.',
        en: 'The trace of an old repair.',
      },
    ],
  },
  'NEW-09/1': {
    heading: 'A claim with a source',
    steps: ['Choose the statement Badr can make from his own experience.'],
    order: [1],
    clue: 'The second line keeps the claim within one person’s experience.',
    rows: [
      {
        ar: 'هَذِهِ أَطْوَلُ سَمَكَةٍ فِي الْبَحْرِ.',
        tr: 'Hādhihi aṭwalu samakatin fi l-baḥr.',
        en: 'This is the longest fish in the sea.',
      },
      {
        ar: 'هَذِهِ أَطْوَلُ سَمَكَةٍ صِدْتُهَا.',
        tr: 'Hādhihi aṭwalu samakatin ṣidtuhā.',
        en: 'This is the longest fish I have caught.',
      },
      {
        ar: 'لَمْ يَرَ أَحَدٌ مِثْلَهَا.',
        tr: 'Lam yara aḥadun mithlahā.',
        en: 'Nobody has seen one like it.',
      },
    ],
  },
  'NEW-10/1': {
    heading: 'The tide table',
    steps: ['Find yesterday’s printed line.', 'Set the right time for today.'],
    order: [2, 0],
    clue: 'Today is Tuesday. The observation and the Tuesday column both show nine.',
    rows: [
      {
        ar: 'الثُّلَاثَاءُ، السَّاعَةُ التَّاسِعَةُ.',
        tr: 'Ath-thulāthāʾ, as-sāʿatu t-tāsiʿah.',
        en: 'Tuesday, nine o’clock.',
      },
      {
        ar: 'الْأَرْبِعَاءُ، السَّاعَةُ الْعَاشِرَةُ.',
        tr: 'Al-arbiʿāʾ, as-sāʿatu l-ʿāshirah.',
        en: 'Wednesday, ten o’clock.',
      },
      {
        ar: 'الْإِثْنَيْنِ، السَّاعَةُ الثَّامِنَةُ.',
        tr: 'Al-ithnayn, as-sāʿatu th-thāminah.',
        en: 'Monday, eight o’clock.',
      },
    ],
  },
  'NEW-11/1': {
    heading: 'A rumour in disguise',
    steps: ['Take out the question which could spread a rumour.'],
    order: [0],
    clue: 'Only one question suggests a purpose for the visit.',
    rows: [
      {
        ar: 'هَلْ جَاءَ لِإِغْلَاقِ الْمِينَاءِ؟',
        tr: 'Hal jāʾa li-ighlāqi l-mīnāʾ?',
        en: 'Did he come to close the port?',
      },
      { ar: 'مِنْ أَيْنَ جَاءَ؟', tr: 'Min ayna jāʾ?', en: 'Where did he come from?' },
      { ar: 'مَاذَا اِشْتَرَى؟', tr: 'Mādhā shtarā?', en: 'What did he buy?' },
    ],
  },
  'NEW-12/1': {
    heading: 'Mays’s notebook',
    steps: [
      'Keep the place.',
      'Set the time beneath it.',
      'Keep only the observation of the pair. Two lines are left for you.',
    ],
    order: [3, 1, 4],
    clue: 'The old steps come first. The morning comes next. We saw only two together.',
    printed: true,
    rows: [
      { ar: 'أَكَلْتُ رَغِيفًا.', tr: 'Akaltu raghīfan.', en: 'I ate a loaf.' },
      {
        ar: 'بَدَأْتُ عِنْدَ الشُّرُوقِ.',
        tr: 'Badaʾtu ʿinda sh-shurūq.',
        en: 'I began at sunrise.',
      },
      {
        ar: 'كُنْتُ أَحْمِلُ دَفْتَرَيْنِ.',
        tr: 'Kuntu aḥmilu daftarayn.',
        en: 'I carried two notebooks.',
      },
      {
        ar: 'رَاقَبْتُ مِنَ الدَّرَجِ الْقَدِيمِ.',
        tr: 'Rāqabtu mina d-daraji l-qadīm.',
        en: 'I watched from the old steps.',
      },
      {
        ar: 'رَأَيْتُ فُقْمَتَيْنِ تَسْبَحَانِ.',
        tr: 'Raʾaytu fuqmatayni tasbaḥān.',
        en: 'I saw two seals swimming.',
      },
    ],
  },
  'NEW-13/1': {
    heading: 'Get the right people to the counter',
    steps: [
      'Name the one job whose street we know.',
      'Set the cloth worker second.',
      'End with the woodworker.',
    ],
    order: [2, 0, 3],
    clue: 'Put the specific street first. The dyer follows and the joiner comes last.',
    printed: true,
    rows: [
      { ar: 'إِلَى الصَّبَّاغِ.', tr: 'Ilā ṣ-ṣabbāgh.', en: 'To the dyer.' },
      { ar: 'إِلَى الْحَمَّالِ.', tr: 'Ila l-ḥammāl.', en: 'To the porter.' },
      {
        ar: 'إِلَى خَبَّازِ شَارِعِ النَّخِيلِ.',
        tr: 'Ilā khabbāzi shāriʿi n-nakhīl.',
        en: 'To the baker on Palm Street.',
      },
      { ar: 'إِلَى النَّجَّارِ.', tr: 'Ila n-najjār.', en: 'To the joiner.' },
    ],
  },
  'NEW-14/1': {
    heading: 'Where the story grew',
    steps: [
      'Start with the walker.',
      'Keep the report of another person’s words.',
      'Which slip adds a guess?',
      'Who turned that guess into a false certainty?',
    ],
    order: [2, 1, 0, 3],
    clue: 'Look for saw, he said, perhaps and definitely, in that order.',
    rows: [
      {
        ar: 'رُبَّمَا أُغْلِقَ الطَّرِيقُ.',
        tr: 'Rubbamā ughliqa ṭ-ṭarīq.',
        en: 'Perhaps the road was closed.',
      },
      {
        ar: 'قَالَ إِنَّهُ رَأَى الثَّلْجَ.',
        tr: 'Qāla innahu raʾā th-thalj.',
        en: 'He said he saw the snow.',
      },
      {
        ar: 'شَاهَدْتُ الثَّلْجَ بِنَفْسِي.',
        tr: 'Shāhadtu th-thalja bi-nafsī.',
        en: 'I saw the snow myself.',
      },
      {
        ar: 'الْقَرْيَةُ مَعْزُولَةٌ بِلَا شَكٍّ.',
        tr: 'Al-qaryatu maʿzūlatun bi-lā shakk.',
        en: 'The village is certainly cut off.',
      },
    ],
  },
  'NEW-15/2': {
    heading: 'Count or weight',
    steps: ['Find the observation.', 'Now identify the comparison we cannot yet make.'],
    order: [1, 0],
    clue: 'The miller counted forty sacks. No scales have moved.',
    rows: [
      {
        ar: 'الْمَحْصُولُ أَثْقَلُ مِنْ قَبْلُ.',
        tr: 'Al-maḥṣūlu athqalu min qabl.',
        en: 'The harvest is heavier than before.',
      },
      {
        ar: 'فِي السَّاحَةِ أَرْبَعُونَ كِيسًا.',
        tr: 'Fi s-sāḥati arbaʿūna kīsan.',
        en: 'There are forty sacks in the yard.',
      },
      {
        ar: 'اِخْتَفَتْ عَشَرَةُ أَكْيَاسٍ.',
        tr: 'Ikhtafat ʿasharatu akyās.',
        en: 'Ten sacks have disappeared.',
      },
    ],
  },
  'NEW-16/1': {
    heading: 'Set the figures',
    steps: ['Set last year’s figure.', 'Add this year’s.', 'Which line gives the change?'],
    order: [2, 1, 0],
    clue: 'One hundred minus ninety gives a loss of ten, rather than ten sacks.',
    rows: [
      {
        ar: 'نَقْصٌ قَدْرُهُ عَشَرَةُ أَرْطَالٍ.',
        tr: 'Naqṣun qadruhu ʿasharatu arṭāl.',
        en: 'A loss of ten pounds.',
      },
      { ar: 'تِسْعُونَ رِطْلًا.', tr: 'Tisʿūna riṭlan.', en: 'Ninety pounds.' },
      { ar: 'مِئَةُ رِطْلٍ.', tr: 'Miʾatu riṭl.', en: 'A hundred pounds.' },
      { ar: 'عَشَرَةُ أَكْيَاسٍ.', tr: 'ʿAsharatu akyās.', en: 'Ten sacks.' },
    ],
  },
  'NEW-17/1': {
    heading: 'Two little verbs',
    steps: ['Find Dana’s version.', 'Now set what Rami understood.'],
    order: [2, 0],
    clue: 'Look at the last word in each line. Handing over and starting work are different commitments.',
    rows: [
      { ar: 'عِنْدَ الْفَجْرِ نَبْدَأُ.', tr: 'ʿInda l-fajri nabdaʾ.', en: 'At dawn we start.' },
      { ar: 'عِنْدَ الْفَجْرِ نَتَّفِقُ.', tr: 'ʿInda l-fajri nattafiq.', en: 'At dawn we agree.' },
      {
        ar: 'عِنْدَ الْفَجْرِ نُسَلِّمُ.',
        tr: 'ʿInda l-fajri nusallim.',
        en: 'At dawn we deliver.',
      },
    ],
  },
  'NEW-18/1': {
    heading: 'The promise in the verb',
    steps: ['Keep the line which reports an intention.'],
    order: [1],
    clue: 'The captain has yet to sign. Choose the verb which means to plan.',
    rows: [
      { ar: 'رَحَلَ زَكِيٌّ.', tr: 'Raḥala Zakiyy.', en: 'Zaki left.' },
      {
        ar: 'يُخَطِّطُ زَكِيٌّ لِلرَّحِيلِ.',
        tr: 'Yukhaṭṭiṭu Zakiyyun li-r-raḥīl.',
        en: 'Zaki plans to leave.',
      },
      {
        ar: 'تَأَكَّدَ رَحِيلُ زَكِيٍّ.',
        tr: 'Taʾakkada raḥīlu Zakiyy.',
        en: 'Zaki’s departure was confirmed.',
      },
    ],
  },
  'NEW-20/1': {
    heading: 'The interviewer’s notebook',
    steps: ['Ask about the material.', 'Ask about the origin.', 'End on the unanswered question.'],
    order: [0, 2, 1],
    clue: 'Distinguish what, where and who.',
    rows: [
      {
        ar: 'مِمَّ صُنِعَ الْقُمَاشُ؟',
        tr: 'Mimma ṣuniʿa l-qumāsh?',
        en: 'What was the cloth made of?',
      },
      { ar: 'مَنْ وَرَّدَهُ لَكُمْ؟', tr: 'Man warradahu lakum?', en: 'Who supplied it to you?' },
      {
        ar: 'مِنْ أَيْنَ جَاءَ الْقُمَاشُ؟',
        tr: 'Min ayna jāʾa l-qumāsh?',
        en: 'Where did the cloth come from?',
      },
    ],
  },
  'NEW-21/2': {
    heading: 'Two days, one sailing',
    steps: ['Give the name on the hull first.', 'Now set the day on the ticket.'],
    order: [1, 0],
    clue: 'The name stays with the boat. The day belongs to the next voyage.',
    rows: [
      { ar: 'الْأَحَدُ.', tr: 'Al-aḥad.', en: 'Sunday.' },
      { ar: 'الْخَمِيسُ.', tr: 'Al-khamīs.', en: 'Thursday.' },
      { ar: 'الْجُمُعَةُ.', tr: 'Al-jumuʿah.', en: 'Friday.' },
    ],
  },
  'NEW-22/1': {
    heading: 'The surveyor’s words',
    steps: [
      'Set the discovery first.',
      'What happened on the next search?',
      'Finish at the ledge.',
    ],
    order: [1, 2, 0],
    clue: 'Find the first sighting, then the failed search. Look for the word meaning again in the final line.',
    printed: true,
    rows: [
      {
        ar: 'ثُمَّ وَجَدْنَاهَا ثَانِيَةً تَحْتَ صَخْرَةٍ.',
        tr: 'Thumma wajadnāhā thāniyatan taḥta ṣakhrah.',
        en: 'Then we found it again under a rock.',
      },
      {
        ar: 'وَجَدْنَا عَيْنَ مَاءٍ عَذْبٍ فِي جَزِيرَةٍ.',
        tr: 'Wajadnā ʿayna māʾin ʿadhbin fī jazīrah.',
        en: 'We found a spring of fresh water on an island.',
      },
      {
        ar: 'عُدْنَا فَلَمْ نَجِدْهَا.',
        tr: 'ʿUdnā fa-lam najidhā.',
        en: 'We came back and couldn’t find it.',
      },
    ],
  },
  'NEW-23/2': {
    heading: 'Where to stop',
    steps: ['Which words can the readers honestly claim to have seen?'],
    order: [2],
    clue: 'They recognised the large heading. Nobody made out the details beneath it.',
    rows: [
      {
        ar: 'قَرَأْنَا الْخَبَرَ كُلَّهُ.',
        tr: 'Qaraʾnā l-khabara kullah.',
        en: 'We read the entire report.',
      },
      {
        ar: 'رَأَيْنَا السَّطْرَ الْأَخِيرَ.',
        tr: 'Raʾaynā s-saṭra l-akhīr.',
        en: 'We saw the final line.',
      },
      {
        ar: 'مَيَّزْنَا حُرُوفَ الْعُنْوَانِ.',
        tr: 'Mayyaznā ḥurūfa l-ʿunwān.',
        en: 'We made out the letters of the headline.',
      },
    ],
  },
  'NEW-24/1': {
    heading: 'The notice in the window',
    steps: ['Which entry can a cautious driver stand by?'],
    order: [0],
    clue: 'The driver is hopeful, with no fixed time for the repair.',
    rows: [
      {
        ar: 'قَدْ أَصِلُ يَوْمَ الْأَرْبِعَاءِ.',
        tr: 'Qad aṣilu yawma l-arbiʿāʾ.',
        en: 'I may arrive on Wednesday.',
      },
      {
        ar: 'أَعِدُكُمْ بِالْوُصُولِ يَوْمَ الْأَرْبِعَاءِ.',
        tr: 'Aʿidukum bi-l-wuṣūli yawma l-arbiʿāʾ.',
        en: 'I promise to arrive on Wednesday.',
      },
      {
        ar: 'وَصَلْتُ يَوْمَ الْأَرْبِعَاءِ.',
        tr: 'Waṣaltu yawma l-arbiʿāʾ.',
        en: 'I arrived on Wednesday.',
      },
    ],
  },
  'NEW-25/1': {
    heading: 'First of three lines',
    steps: ['Keep the instruction which takes her across the court. The next two lines are yours.'],
    order: [1],
    clue: 'She is at the gate. She has to cross the court before choosing a door.',
    printed: true,
    rows: [
      { ar: 'أَغْلِقِي الْبَابَ.', tr: 'Aghliqī l-bāb.', en: 'Close the door.' },
      {
        ar: 'اُعْبُرِي سَاحَةَ الْمَكْتَبَةِ.',
        tr: 'Uʿburī sāḥata l-maktabah.',
        en: 'Cross the Library court.',
      },
      { ar: 'عُودِي إِلَى الْبَوَّابَةِ.', tr: 'ʿŪdī ila l-bawwābah.', en: 'Go back to the gate.' },
    ],
  },
  'NEW-26/1': {
    heading: 'The age gap',
    steps: [
      'Choose the sailor’s estimate.',
      'Now the sister’s own age.',
      'Find her younger brother’s age if the gap is three years.',
    ],
    order: [1, 2, 0],
    clue: 'She is ninety-four. Subtract three from her age to find his.',
    rows: [
      { ar: 'وَاحِدٌ وَتِسْعُونَ.', tr: 'Wāḥidun wa-tisʿūn.', en: 'Ninety-one.' },
      { ar: 'مِئَةٌ.', tr: 'Miʾah.', en: 'One hundred.' },
      { ar: 'أَرْبَعَةٌ وَتِسْعُونَ.', tr: 'Arbaʿatun wa-tisʿūn.', en: 'Ninety-four.' },
    ],
  },
  'NEW-27/1': {
    heading: 'Three partial notices',
    steps: [
      'What did the islands confirm?',
      'Add the place from the valley.',
      'Finally, take the port’s share per household.',
    ],
    order: [2, 0, 1],
    clue: 'The islands supplied the day. The valley gave the place. The port named the amount.',
    rows: [
      { ar: 'مَخْزَنُ الْمِينَاءِ.', tr: 'Makhzanu l-mīnāʾ.', en: 'The port store.' },
      { ar: 'كِيسٌ لِكُلِّ بَيْتٍ.', tr: 'Kīsun li-kulli bayt.', en: 'A bag for every household.' },
      { ar: 'يَوْمُ الْخَمِيسِ.', tr: 'Yawmu l-khamīs.', en: 'Thursday.' },
    ],
  },
  'NEW-28/1': {
    heading: 'The outside of an envelope',
    steps: ['Which fact is both public and relevant to the delay?'],
    order: [2],
    clue: 'Keep only the mark that gives you the date.',
    rows: [
      { ar: 'عُنْوَانُ الْمُرْسِلِ.', tr: 'ʿUnwānu l-mursil.', en: 'The sender’s address.' },
      { ar: 'اِسْمُ الْمُسْتَلِمِ.', tr: 'Ismu l-mustalim.', en: 'The recipient’s name.' },
      {
        ar: 'تَارِيخُ خَتْمِ الْبَرِيدِ.',
        tr: 'Tārīkhu khatmi l-barīd.',
        en: 'The date on the postmark.',
      },
    ],
  },
  'NEW-29/1': {
    heading: 'Twelve lines into three',
    steps: [
      'Tell a new passenger where to wait.',
      'Set the moment they show a ticket.',
      'Finish with the detail that identifies a bag.',
    ],
    order: [3, 8, 1],
    clue: 'Look for the waiting place, the ticket at the gate and the bag number. The other slips deal with other errands.',
    printed: true,
    rows: [
      {
        ar: 'أَعِدِ الْقَلَمَ بَعْدَ الْكِتَابَةِ.',
        tr: 'Aʿidi l-qalama baʿda l-kitābah.',
        en: 'Return the pen after writing.',
      },
      {
        ar: 'تَحَقَّقْ مِنْ رَقْمِ الْحَقِيبَةِ.',
        tr: 'Taḥaqqaq min raqmi l-ḥaqībah.',
        en: 'Check the bag number.',
      },
      {
        ar: 'ضَعِ الرَّسَائِلَ فِي الصُّنْدُوقِ.',
        tr: 'Ḍaʿi r-rasāʾila fi ṣ-ṣundūq.',
        en: 'Put letters in the box.',
      },
      {
        ar: 'اِنْتَظِرْ فِي صَفِّ الرُّكَّابِ.',
        tr: 'Intaẓir fī ṣaffi r-rukkāb.',
        en: 'Wait in the passenger queue.',
      },
      {
        ar: 'اُكْتُبِ الشَّكْوَى فِي الدَّفْتَرِ.',
        tr: 'Uktubi sh-shakwā fi d-daftar.',
        en: 'Write any complaint in the book.',
      },
      {
        ar: 'رُدَّ الْكُتُبَ إِلَى الرَّفِّ.',
        tr: 'Rudda l-kutuba ila r-raff.',
        en: 'Return books to the shelf.',
      },
      {
        ar: 'اِسْأَلْ عَنِ الْمَفْقُودَاتِ فِي الْمَكْتَبِ.',
        tr: 'Isʾal ʿani l-mafqūdāti fi l-maktab.',
        en: 'Ask about lost property in the office.',
      },
      {
        ar: 'أَغْلِقِ النَّافِذَةَ عِنْدَ الْمَطَرِ.',
        tr: 'Aghliqi n-nāfidhata ʿinda l-maṭar.',
        en: 'Close the window when it rains.',
      },
      {
        ar: 'أَبْرِزِ التَّذْكِرَةَ عِنْدَ الْبَوَّابَةِ.',
        tr: 'Abrizi t-tadhkirata ʿinda l-bawwābah.',
        en: 'Show the ticket at the gate.',
      },
      {
        ar: 'أَخْبِرِ الْكَاتِبَ بِأَيِّ تَغْيِيرٍ.',
        tr: 'Akhbiri l-kātiba bi-ayyi taghyīr.',
        en: 'Tell the clerk of any change.',
      },
      {
        ar: 'أَعِدِ الْكُوبَ إِلَى الصِّينِيَّةِ.',
        tr: 'Aʿidi l-kūba ila ṣ-ṣīniyyah.',
        en: 'Return the cup to the tray.',
      },
      {
        ar: 'أَطْفِئِ الْمِصْبَاحَ عِنْدَ الْإِغْلَاقِ.',
        tr: 'Aṭfiʾi l-miṣbāḥa ʿinda l-ighlāq.',
        en: 'Turn out the lamp at closing time.',
      },
    ],
  },
  'NEW-30/1': {
    heading: 'A scale of certainty',
    steps: [
      'Set the possibility first.',
      'Now find the probability.',
      'Take out the outright promise.',
    ],
    order: [2, 0, 1],
    clue: 'The first leaves room for doubt. The second leans one way. The third leaves no room at all.',
    rows: [
      { ar: 'مِنَ الْمُرَجَّحِ.', tr: 'Mina l-murajjaḥ.', en: 'It is likely.' },
      { ar: 'بِلَا أَدْنَى شَكٍّ.', tr: 'Bi-lā adnā shakk.', en: 'Without the slightest doubt.' },
      { ar: 'مِنَ الْمُمْكِنِ.', tr: 'Mina l-mumkin.', en: 'It is possible.' },
    ],
  },
  'NEW-32/1': {
    heading: 'Before the launch',
    steps: ['Which decoration fell?', 'What did the wind carry?', 'Name what turned over last.'],
    order: [1, 0, 2],
    clue: 'First the flags. Then the paper. Then the dates.',
    rows: [
      { ar: 'أَوْرَاقُ الْخُطْبَةِ.', tr: 'Awrāqu l-khuṭbah.', en: 'The speech notes.' },
      { ar: 'أَعْلَامُ الزِّينَةِ.', tr: 'Aʿlāmu z-zīnah.', en: 'The decorative flags.' },
      { ar: 'صِينِيَّةُ التَّمْرِ.', tr: 'Ṣīniyyatu t-tamr.', en: 'The tray of dates.' },
    ],
  },
  'NEW-33/1': {
    heading: 'The timetable',
    steps: [
      'Copy the known lesson at eight.',
      'Leave the unknown hour open.',
      'Set the last lesson at ten.',
    ],
    order: [2, 0, 1],
    clue: 'The two known lessons are reading and drawing. A dash records a gap.',
    rows: [
      { ar: 'التَّاسِعَةُ، فَرَاغٌ.', tr: 'At-tāsiʿah, farāgh.', en: 'Nine, blank.' },
      { ar: 'الْعَاشِرَةُ، رَسْمٌ.', tr: 'Al-ʿāshirah, rasm.', en: 'Ten, drawing.' },
      { ar: 'الثَّامِنَةُ، قِرَاءَةٌ.', tr: 'Ath-thāminah, qirāʾah.', en: 'Eight, reading.' },
      { ar: 'التَّاسِعَةُ، عُطْلَةٌ.', tr: 'At-tāsiʿah, ʿuṭlah.', en: 'Nine, time off.' },
    ],
  },
  'NEW-34/1': {
    heading: 'Where the two accounts agree',
    steps: ['Keep the only claim about the key that both families support.'],
    order: [1],
    clue: 'The first family returned a key. The second family received a new one. Both describe a handover.',
    rows: [
      {
        ar: 'أَعَادُوا الْمِفْتَاحَ الْوَحِيدَ.',
        tr: 'Aʿādū l-miftāḥa l-waḥīd.',
        en: 'They returned the only key.',
      },
      { ar: 'تَمَّ تَسْلِيمُ مِفْتَاحٍ.', tr: 'Tamma taslīmu miftāḥ.', en: 'A key changed hands.' },
      {
        ar: 'ضَاعَ الْمِفْتَاحُ الْقَدِيمُ.',
        tr: 'Ḍāʿa l-miftāḥu l-qadīm.',
        en: 'The old key was lost.',
      },
    ],
  },
  'NEW-35/1': {
    heading: 'Two errands',
    steps: ['Send the visitor to the right destination.', 'Send the letter to the handover point.'],
    order: [2, 1],
    clue: 'The Camp itself is by the palms. The carrier meets the mail at the market.',
    rows: [
      {
        ar: 'عِنْدَ الْبِئْرِ الْقَدِيمَةِ.',
        tr: 'ʿInda l-biʾri l-qadīmah.',
        en: 'At the old well.',
      },
      { ar: 'فِي السُّوقِ.', tr: 'Fi s-sūq.', en: 'In the market.' },
      { ar: 'فِي الْوَادِي.', tr: 'Fi l-wādī.', en: 'In the valley.' },
    ],
  },
  'NEW-37/1': {
    heading: 'What you could have witnessed',
    steps: ['Which observation first became possible on your return?'],
    order: [0],
    clue: 'You missed the overflow. What did you see on the feet of the people who stayed?',
    rows: [
      {
        ar: 'رَأَيْتُ أَثَرَ الصَّابُونِ عَلَى النِّعَالِ.',
        tr: 'Raʾaytu athara ṣ-ṣābūni ʿala n-niʿāl.',
        en: 'I saw the effect of the soap on people’s sandals.',
      },
      {
        ar: 'شَاهَدْتُ الصَّابُونَ يَفِيضُ.',
        tr: 'Shāhadtu ṣ-ṣābūna yafīḍ.',
        en: 'I saw the soap overflow.',
      },
      { ar: 'أَنْقَذْتُ الْخَبَّازَ.', tr: 'Anqadhtu l-khabbāz.', en: 'I rescued the baker.' },
    ],
  },
  'NEW-38/1': {
    heading: 'A buyer’s question',
    steps: ['Keep the question which would tell the seller whether this is the right home.'],
    order: [1],
    clue: 'The seller’s concern is the bustle and activity at the quay.',
    rows: [
      {
        ar: 'مَا لَوْنُ سُورِ الْبُسْتَانِ؟',
        tr: 'Mā lawnu sūri l-bustān?',
        en: 'What colour is the orchard wall?',
      },
      {
        ar: 'هَلْ يَصِلُ ضَجِيجُ السُّفُنِ إِلَى الْبُسْتَانِ؟',
        tr: 'Hal yaṣilu ḍajīju s-sufuni ila l-bustān?',
        en: 'Does the noise of ships reach the orchard?',
      },
      {
        ar: 'مَا ثَمَنُ التُّفَّاحِ؟',
        tr: 'Mā thamanu t-tuffāḥ?',
        en: 'What is the price of apples?',
      },
    ],
  },
  'NEW-39/1': {
    heading: 'The two notebooks',
    steps: [
      'Find the request in the first account.',
      'Find the claim of possession in the second.',
    ],
    order: [2, 0],
    clue: 'The first describes asking. The second says the ferry is already ours.',
    rows: [
      {
        ar: 'لَدَيْنَا عَبَّارَةٌ ثَانِيَةٌ.',
        tr: 'Ladaynā ʿabbāratun thāniyah.',
        en: 'We have a second ferry.',
      },
      {
        ar: 'بِعْنَا الْعَبَّارَةَ الثَّانِيَةَ.',
        tr: 'Biʿnā l-ʿabbārata th-thāniyah.',
        en: 'We sold the second ferry.',
      },
      {
        ar: 'طَلَبْنَا عَبَّارَةً ثَانِيَةً.',
        tr: 'Ṭalabnā ʿabbāratan thāniyah.',
        en: 'We requested a second ferry.',
      },
    ],
  },
  'NEW-40/1': {
    heading: 'Cut an opinion',
    steps: ['Lift the editor’s own verdict before printing the two accounts.'],
    order: [1],
    clue: 'Individual claims need a speaker. The editor cannot decide who comes first.',
    rows: [
      {
        ar: 'نَحْتَاجُ إِلَى الضَّوْءِ لِلْقِرَاءَةِ.',
        tr: 'Naḥtāju ila ḍ-ḍawʾi li-l-qirāʾah.',
        en: 'We need light to read.',
      },
      {
        ar: 'الْأَوْلَوِيَّةُ لِأَهْلِ الْمِينَاءِ بِلَا شَكٍّ.',
        tr: 'Al-awlawiyyatu li-ahli l-mīnāʾi bi-lā shakk.',
        en: 'The port workers undoubtedly come first.',
      },
      {
        ar: 'لَا نَسْتَطِيعُ الْعَدَّ فِي الظَّلَامِ.',
        tr: 'Lā nastaṭīʿu l-ʿadda fi ẓ-ẓalām.',
        en: 'We can’t count in the dark.',
      },
    ],
  },
  'NEW-41/1': {
    heading: 'What a quiet desk can say',
    steps: ['Choose the statement the empty postbag supports.'],
    order: [2],
    clue: 'An empty bag only tells us about this delivery.',
    rows: [
      {
        ar: 'لَمْ يَحْدُثْ شَيْءٌ فِي الْعَالَمِ.',
        tr: 'Lam yaḥduth shayʾun fi l-ʿālam.',
        en: 'Nothing happened in the world.',
      },
      {
        ar: 'لَمْ يَكْتُبْ أَحَدٌ رِسَالَةً.',
        tr: 'Lam yaktub aḥadun risālah.',
        en: 'Nobody wrote a letter.',
      },
      {
        ar: 'لَمْ تَصِلْ رِسَالَةٌ فِي هَذِهِ الدُّفْعَةِ.',
        tr: 'Lam taṣil risālatun fī hādhihi d-dufʿah.',
        en: 'No letter arrived in this delivery.',
      },
    ],
  },
  'NEW-42/1': {
    heading: 'Three weeks of ink',
    steps: [
      'Find the claim in the second notebook.',
      'Now set the correction about a request.',
      'Finish with the captain’s conditional.',
    ],
    order: [1, 0, 2],
    clue: 'Begin with possession. Then use the past tense of the request. Finally restore the word “if”.',
    rows: [
      { ar: 'طَلَبْنَاهَا.', tr: 'Ṭalabnāhā.', en: 'We asked for it.' },
      { ar: 'هِيَ عِنْدَنَا.', tr: 'Hiya ʿindanā.', en: 'We have it.' },
      { ar: 'إِذَا طَلَبْنَاهَا...', tr: 'Idhā ṭalabnāhā…', en: 'If we asked for it…' },
    ],
  },
  'NEW-43/1': {
    heading: 'What goes in each column?',
    steps: [
      'Keep an observation first.',
      'Which line is only a guess?',
      'Choose the appeal that belongs at the end.',
    ],
    order: [1, 2, 0],
    clue: 'The porter knows what arrived. He cannot tell where it came from. It is the owner we seek.',
    rows: [
      {
        ar: 'مَنْ صَاحِبُ هَذَا الْقَارِبِ؟',
        tr: 'Man ṣāḥibu hādhā l-qārib?',
        en: 'Who owns this boat?',
      },
      {
        ar: 'شَاهَدْتُ قَارِبًا خَالِيًا.',
        tr: 'Shāhadtu qāriban khāliyan.',
        en: 'I saw an empty boat.',
      },
      {
        ar: 'لَعَلَّهُ جَاءَ مِنَ الْجَزِيرَةِ.',
        tr: 'Laʿallahu jāʾa mina l-jazīrah.',
        en: 'It may have come from the island.',
      },
    ],
  },
  'NEW-45/1': {
    heading: 'A common scale',
    steps: [
      'Four whole squares for the bridge.',
      'Ten half squares for the loaded cart.',
      'Give the difference in cubits.',
    ],
    order: [3, 0, 2],
    clue: 'Four whole cubits against five whole cubits leaves a difference of one.',
    rows: [
      { ar: 'خَمْسُ أَذْرُعٍ.', tr: 'Khamsu adhruʿ.', en: 'Five cubits.' },
      { ar: 'عَشْرُ أَذْرُعٍ.', tr: 'ʿAshru adhruʿ.', en: 'Ten cubits.' },
      { ar: 'ذِرَاعٌ وَاحِدَةٌ.', tr: 'Dhirāʿun wāḥidah.', en: 'One cubit.' },
      { ar: 'أَرْبَعُ أَذْرُعٍ.', tr: 'Arbaʿu adhruʿ.', en: 'Four cubits.' },
    ],
  },
  'NEW-47/2': {
    heading: 'For the glossary',
    steps: [
      'Set the old name in the first column.',
      'Give the younger sailors’ name alongside it.',
    ],
    order: [1, 0],
    clue: 'The Visitor came first, the Return later.',
    rows: [
      { ar: 'الْعَوْدَةُ.', tr: 'Al-ʿawdah.', en: 'The Return.' },
      { ar: 'الزَّائِرُ.', tr: 'Az-zāʾir.', en: 'The Visitor.' },
      { ar: 'الرَّحِيلُ.', tr: 'Ar-raḥīl.', en: 'The Departure.' },
    ],
  },
  'NEW-48/1': {
    heading: 'Five witnesses',
    steps: ['Which account tells you about the one act you can thank someone for?'],
    order: [3],
    clue: 'Keep the act of kindness. Leave the woman’s appearance and possessions private.',
    rows: [
      {
        ar: 'كَنَّا نَرَى قُبَّعَتَهَا.',
        tr: 'Kunnā narā qubbaʿatahā.',
        en: 'We could see her hat.',
      },
      {
        ar: 'حَمَلَتْ طَرْدًا كَبِيرًا.',
        tr: 'Ḥamalat ṭardan kabīran.',
        en: 'She carried a large parcel.',
      },
      { ar: 'مَشَتْ بِسُرْعَةٍ.', tr: 'Mashat bi-surʿah.', en: 'She walked quickly.' },
      {
        ar: 'سَلَّمَتْنِي الْكِتَابَ الْمَفْقُودَ.',
        tr: 'Sallamatnī l-kitāba l-mafqūd.',
        en: 'She handed me the missing book.',
      },
      {
        ar: 'رَأَيْتُ وَشَاحًا أَزْرَقَ.',
        tr: 'Raʾaytu wishāḥan azraq.',
        en: 'I saw a blue scarf.',
      },
    ],
  },
  'NEW-49/1': {
    heading: 'Name the gate twice',
    steps: ['Read the planned name with one dot.', 'Now the version carved with three.'],
    order: [1, 0],
    clue: 'The nūn of light has one dot. The thāʾ of bull has three.',
    rows: [
      { ar: 'بَابُ الثَّوْرِ.', tr: 'Bābu th-thawr.', en: 'The Gate of the Bull.' },
      { ar: 'بَابُ النُّورِ.', tr: 'Bābu n-nūr.', en: 'The Gate of Light.' },
    ],
  },
  'NEW-50/1': {
    heading: 'The year in columns',
    steps: ['Take the sea letters.', 'Now add the land letters.', 'Choose the actual total.'],
    order: [3, 1, 2],
    clue: 'Eighteen plus thirty-two is fifty. Leave sixty behind.',
    rows: [
      { ar: 'سِتُّونَ رِسَالَةً.', tr: 'Sittūna risālah.', en: 'Sixty letters.' },
      {
        ar: 'اِثْنَتَانِ وَثَلَاثُونَ رِسَالَةً.',
        tr: 'Ithnatāni wa-thalāthūna risālah.',
        en: 'Thirty-two letters.',
      },
      { ar: 'خَمْسُونَ رِسَالَةً.', tr: 'Khamsūna risālah.', en: 'Fifty letters.' },
      {
        ar: 'ثَمَانِيَ عَشْرَةَ رِسَالَةً.',
        tr: 'Thamāniya ʿashrata risālah.',
        en: 'Eighteen letters.',
      },
    ],
  },
  'NEW-51/1': {
    heading: 'Leave the door open',
    steps: ['Choose the mark that joins two parts of a single statement.'],
    order: [0],
    clue: 'The comma gives Luay a place to breathe and keeps the sentence going.',
    rows: [
      { ar: 'فَاصِلَةٌ.', tr: 'Fāṣilah.', en: 'A comma.' },
      { ar: 'نُقْطَةٌ.', tr: 'Nuqṭah.', en: 'A full stop.' },
      { ar: 'عَلَامَةُ اِسْتِفْهَامٍ.', tr: 'ʿAlāmatu istifhām.', en: 'A question mark.' },
    ],
  },
  'NEW-52/1': {
    heading: 'Read the letter first',
    steps: [
      'The reader begins by addressing you.',
      'Keep his criticism of the front row.',
      'Let the question stand.',
    ],
    order: [2, 0, 1],
    clue: 'Give him three lines. Keep his greeting, his criticism and the question. Leave out the printer’s request.',
    printed: true,
    rows: [
      {
        ar: 'تُعْطِي أَجْمَلَ السُّطُورِ لِمَنْ فِي الصَّفِّ الْأَوَّلِ.',
        tr: 'Tuʿṭī ajmala s-suṭūri li-man fi ṣ-ṣaffi l-awwal.',
        en: 'You give your best lines to those in the front row.',
      },
      {
        ar: 'فَأَيْنَ صَوْتُ مَنْ يَقِفُ خَلْفَكُمْ؟',
        tr: 'Fa-ayna ṣawtu man yaqifu khalfakum?',
        en: 'So where is the voice of the person behind you?',
      },
      {
        ar: 'إِلَى مُحَرِّرِ الصَّحِيفَةِ.',
        tr: 'Ilā muḥarriri ṣ-ṣaḥīfah.',
        en: 'To the editor of the paper.',
      },
      {
        ar: 'لِنَخْتَصِرِ الرِّسَالَةَ.',
        tr: 'Li-nakhtaṣiri r-risālah.',
        en: 'Let us shorten the letter.',
      },
    ],
  },
  'NEW-52/2': {
    heading: 'The new reader’s opening',
    steps: ['Keep the sentence that thanks the person who left the paper under the bench.'],
    order: [1],
    clue: 'The reader knows the paper was dry. There is no name for the person who left it.',
    printed: true,
    rows: [
      {
        ar: 'أَشْكُرُ لُؤَيًّا عَلَى خُطْبَتِهِ.',
        tr: 'Ashkuru Luʾayyan ʿalā khuṭbatih.',
        en: 'I thank Luay for his speech.',
      },
      {
        ar: 'شُكْرًا لِمَنْ تَرَكَ لِي نُسْخَةً جَافَّةً تَحْتَ الْمَقْعَدِ.',
        tr: 'Shukran li-man taraka lī nuskhatan jāffatan taḥta l-maqʿad.',
        en: 'Thank you to whoever left me a dry copy under the bench.',
      },
      {
        ar: 'أُرِيدُ مَقْعَدًا جَدِيدًا.',
        tr: 'Urīdu maqʿadan jadīdan.',
        en: 'I want a new seat.',
      },
    ],
  },
};
