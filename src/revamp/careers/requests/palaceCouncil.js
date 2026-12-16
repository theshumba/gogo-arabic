import { request, path, line, again } from './form.js';
export const palaceCouncil = [
  request(
    'PET-PAL-1',
    'Palace',
    8,
    'leaf',
    'palaceGardensPergola',
    0,
    'Lunch among the roses',
    'Nashwa',
    'The gardeners have sent back four napkins and a wooden spoon. At the bottom of the basket is a petition from the people who look after the roses.',
    line(
      'لَا نَمْنَعُ الْمُوَظَّفِينَ مِنَ الْغَدَاءِ. نُرِيدُ أَلَّا يَجْلِسُوا بَيْنَ الْوُرُودِ.',
      'Lā namnaʿu l-muwaẓẓafīna mina l-ghadāʾ. Nurīdu allā yajlisū bayna l-wurūd.',
      'We aren’t stopping the staff having lunch. We want them to stop sitting among the roses.'
    ),
    path(
      4,
      'trade',
      line(
        'مَا الَّذِي أَصَابَ الْوُرُودَ؟',
        'Mā lladhī aṣāba l-wurūd?',
        'What happened to the roses?'
      ),
      line(
        'اِنْكَسَرَتْ أَغْصَانٌ تَحْتَ السِّلَالِ.',
        'Inkasarat aghṣānun taḥta s-silāl.',
        'Some branches broke under the baskets.'
      ),
      line(
        'نَطْلُبُ إِبْعَادَ السِّلَالِ عَنِ الْوُرُودِ.',
        'Naṭlubu ibʿāda s-silāli ʿani l-wurūd.',
        'We ask for baskets to be kept away from the roses.'
      ),
      line(
        'سَأُبَيِّنُ حُدُودَ الْحَوْضِ.',
        'Sa-ubayyinu ḥudūda l-ḥawḍ.',
        'I’ll mark the edge of the bed.'
      ),
      'The gardeners border the flowerbed with low markers. The office baskets wait on the path.'
    ),
    path(
      3,
      'share',
      line(
        'أَيْنَ يُمْكِنُ أَنْ يَجْلِسُوا بَدَلًا مِنْ ذَلِكَ؟',
        'Ayna yumkinu an yajlisū badalan min dhālik?',
        'Where could they sit instead?'
      ),
      line(
        'تَحْتَ الْعَرِيشَةِ طَاوِلَةٌ طَوِيلَةٌ.',
        'Taḥta l-ʿarīshati ṭāwilatun ṭawīla.',
        'There’s a long table under the pergola.'
      ),
      line(
        'نَدْعُوهُمْ إِلَى الْغَدَاءِ تَحْتَ الْعَرِيشَةِ.',
        'Nadʿūhum ila l-ghadāʾi taḥta l-ʿarīsha.',
        'We invite them to lunch under the pergola.'
      ),
      line(
        'سَأُحْضِرُ الْمَلْعَقَةَ الْخَشَبِيَّةَ.',
        'Sa-uḥḍiru l-milʿaqata l-khashabiyya.',
        'I’ll bring the wooden spoon.'
      ),
      'The gardeners and clerks share the long table. Its owner finally recognises the spoon.'
    ),
    again(
      5,
      1,
      'A caterer needs another lunch spot for a late group. Ask for an alternative.',
      line(
        'لَا يَتَّسِعُ الْمَكَانُ لَهُمْ.',
        'Lā yattasiʿu l-makānu lahum.',
        'There isn’t room for them.'
      ),
      1,
      'The word for “instead” invites a second suggestion.'
    )
  ),
  request(
    'PET-PAL-2',
    'Palace',
    40,
    'bench',
    'palaceCouncilParticipation',
    0,
    'A seat and a voice',
    'Lina',
    'The junior clerks have sent a petition asking for chairs. The storekeeper has counted enough chairs for everyone. Lina asks where they stand during a meeting.',
    line(
      'عِنْدَنَا كَرَاسٍ كَثِيرَةٌ، وَلَكِنَّنَا نَقِفُ وَرَاءَ الْبَابِ.',
      'ʿIndanā karāsin kathīra, wa-lākinnanā naqifu warāʾa l-bāb.',
      'We have plenty of chairs, but we stand behind the door.'
    ),
    path(
      2,
      'trade',
      line(
        'أَيْنَ تُوضَعُ الْكَرَاسِيُّ قَبْلَ الْجَلْسَةِ؟',
        'Ayna tūḍaʿu l-karāsiyyu qabla l-jalsa?',
        'Where are the chairs put before the meeting?'
      ),
      line(
        'فِي الْمَمَرِّ خَارِجَ الْقَاعَةِ.',
        'Fi l-mamarri khārija l-qāʿa.',
        'In the passage outside the hall.'
      ),
      line(
        'نَطْلُبُ مَقَاعِدَ دَاخِلَ قَاعَةِ الْمَجْلِسِ.',
        'Naṭlubu maqāʿida dākhila qāʿati l-majlis.',
        'We request seats inside the council chamber.'
      ),
      line(
        'هُنَاكَ نَسْمَعُ مَا يُقَالُ.',
        'Hunāka nasmaʿu mā yuqāl.',
        'There we can hear what is said.'
      ),
      'Two seats move from the corridor to the end of the long table. Lina can hear the questions before she writes the answers.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تُرِيدُونَ الْمُشَارَكَةَ فِي النِّقَاشِ؟',
        'Hal turīdūna l-mushārakata fi n-niqāsh?',
        'Do you want to take part in the discussion?'
      ),
      line(
        'نَعَمْ، نَكْتُبُ الْقَرَارَ وَلَا يَسْأَلُنَا أَحَدٌ.',
        'Naʿam, naktubu l-qarāra wa-lā yasʾalunā aḥad.',
        'Yes, we write the decision and nobody asks us.'
      ),
      line(
        'نَقْتَرِحُ دَوْرًا لِلْكَتَبَةِ فِي النِّقَاشِ.',
        'Naqtariḥu dawran li-l-katabati fi n-niqāsh.',
        'We propose a turn for the clerks in the discussion.'
      ),
      line(
        'سَأَبْدَأُ بِسُؤَالِ الْبُسْتَانِيِّ.',
        'Sa-abdaʾu bi-suʾāli l-bustānī.',
        'I’ll begin with the gardener’s question.'
      ),
      'The agenda leaves a space for the junior clerks. Lina writes the gardener’s unanswered question there.'
    ),
    again(
      24,
      4,
      'A teacher sees quiet pupils at the back of a meeting. Ask whether they would like to contribute.',
      line('لَمْ يَتَكَلَّمُوا بَعْدُ.', 'Lam yatakallamū baʿd.', 'They haven’t spoken yet.'),
      1,
      'Participation asks about a voice in the discussion.'
    )
  ),
  request(
    'PET-PAL-3',
    'Palace',
    23,
    'letter',
    'palaceCouncilVerification',
    0,
    'No name in the corner',
    'The writer',
    'A folded note asks for a rail beside the records queue. The writer says a signature would tell colleagues who has trouble standing there. The clerk asks what can be checked without a name.',
    line(
      'أَرْجُو أَنْ تَنْظُرُوا فِي الطَّلَبِ دُونَ أَنْ تَسْأَلُوا عَنِ اسْمِي.',
      'Arjū an tanẓurū fi ṭ-ṭalabi dūna an tasʾalū ʿani smī.',
      'Please consider the request without asking for my name.'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ نَسْتَطِيعُ فَحْصَ الْمَكَانِ؟',
        'Hal nastaṭīʿu faḥṣa l-makān?',
        'Can we inspect the place?'
      ),
      line(
        'نَعَمْ، يَطُولُ الصَّفُّ عِنْدَ الشُّبَّاكِ كُلَّ صَبَاحٍ.',
        'Naʿam, yaṭūlu ṣ-ṣaffu ʿinda sh-shubbāki kulla ṣabāḥ.',
        'Yes, the line at the window is long every morning.'
      ),
      line(
        'نَطْلُبُ مُعَايَنَةَ الْمَكَانِ صَبَاحًا.',
        'Naṭlubu muʿāyanata l-makāni ṣabāḥan.',
        'We request a morning inspection of the site.'
      ),
      line(
        'سَتَرَوْنَ الْمُشْكِلَةَ بِأَنْفُسِكُمْ.',
        'Satarawna l-mushkilata bi-anfusikum.',
        'You’ll see the problem for yourselves.'
      ),
      'The clerk spends a morning beside the queue. The public note records the wait and leaves the name blank.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَسْأَلُ الْمُنْتَظِرِينَ عَمَّا يَحْتَاجُونَ إِلَيْهِ؟',
        'Hal nasʾalu l-muntaẓirīna ʿammā yaḥtājūna ilayh?',
        'Shall we ask the people waiting what they need?'
      ),
      line(
        'نَعَمْ، مِنْ غَيْرِ أَنْ نَقْرَأَ عَلَيْهِمْ رِسَالَتِي.',
        'Naʿam, min ghayri an naqraʾa ʿalayhim risālatī.',
        'Yes, without reading them my letter.'
      ),
      line(
        'نَجْمَعُ اقْتِرَاحَاتِهِمْ دُونَ ذِكْرِ الْأَسْمَاءِ.',
        'Najmaʿu iqtirāḥātihim dūna dhikri l-asmāʾ.',
        'We collect suggestions without mentioning names.'
      ),
      line(
        'هَكَذَا أَسْتَطِيعُ أَنْ أُشَارِكَ.',
        'Hākadhā astaṭīʿu an ushārik.',
        'That way I can take part.'
      ),
      'A box for unsigned suggestions fills with slips. The request for a rail is joined by one for a seat.'
    ),
    again(
      18,
      4,
      'A builder needs to see a crowded entrance before preparing a drawing. Ask permission to visit.',
      line(
        'أُرِيدُ أَنْ أَرَى الْمَدْخَلَ.',
        'Urīdu an arā l-madkhal.',
        'I’d like to see the entrance.'
      ),
      0,
      'The inspection question asks about access to the place.'
    )
  ),
  request(
    'PET-PAL-4',
    'Palace',
    25,
    'letter',
    'palaceCouncilDisagreement',
    0,
    'Two wishes on one sheet',
    'Kamal and Nada',
    'Two members of one family sent a sheet signed at both ends. Kamal wants a gate in the courtyard wall. Nada wants a quiet place with no one passing through.',
    line(
      'نَتَّفِقُ عَلَى حَاجَةِ الْفِنَاءِ إِلَى تَغْيِيرٍ وَنَخْتَلِفُ فِي نَوْعِهِ.',
      'Nattafiqu ʿalā ḥājati l-fināʾi ilā taghyīrin wa-nakhtalifu fī nawʿih.',
      'We agree the courtyard needs a change. We disagree on the kind of change.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ نَكْتُبُ طَلَبَيْنِ مُنْفَصِلَيْنِ؟',
        'Hal naktubu ṭalabayni munfaṣilayn?',
        'Shall we write two separate requests?'
      ),
      line(
        'نَعَمْ، لِكَيْ يَبْقَى رَأْيُ كُلٍّ مِنَّا وَاضِحًا.',
        'Naʿam, li-kay yabqā raʾyu kullin minnā wāḍiḥan.',
        'Yes, so each of our opinions stays clear.'
      ),
      line(
        'نُسَجِّلُ كُلَّ رَأْيٍ عَلَى حِدَةٍ.',
        'Nusajjilu kulla raʾyin ʿalā ḥida.',
        'We record each opinion separately.'
      ),
      line(
        'سَنُوَقِّعُ كُلَّ طَلَبٍ عَلَى حِدَةٍ.',
        'Sanuwaqqiʿu kulla ṭalabin ʿalā ḥida.',
        'We’ll sign each request separately.'
      ),
      'Each person signs one page. The clerk ties the two petitions together by the corner.'
    ),
    path(
      3,
      'share',
      line(
        'مَتَى يَكْثُرُ الْمُرُورُ فِي الْفِنَاءِ؟',
        'Matā yakthuru l-murūru fi l-fināʾ?',
        'When do most people pass through the yard?'
      ),
      line(
        'صَبَاحًا، وَنَحْنُ نَطْلُبُ الْهُدُوءَ مَسَاءً.',
        'Ṣabāḥan, wa-naḥnu naṭlubu l-hudūʾa masāʾan.',
        'In the morning. We want quiet in the evening.'
      ),
      line(
        'نَقْتَرِحُ بَابًا يُغْلَقُ مَسَاءً.',
        'Naqtariḥu bāban yughlaqu masāʾan.',
        'We suggest a gate that closes in the evening.'
      ),
      line(
        'سَنُجَرِّبُ هَذَا الْحَلَّ مَعًا.',
        'Sanujarribu hādha l-ḥalla maʿan.',
        'We’ll try that together.'
      ),
      'A wooden marker announces the evening closing time for a trial week. Both signatures fit on one line.'
    ),
    again(
      39,
      4,
      'A planner has to decide which hours to reserve for a delivery. Find the busiest time in the courtyard.',
      line('أُرِيدُ تَجَنُّبَ الزِّحَامِ.', 'Urīdu tajannuba z-ziḥām.', 'I want to avoid crowds.'),
      1,
      'The question beginning with “when” gives the planner the busy period.'
    )
  ),
  request(
    'PET-PAL-5',
    'Palace',
    23,
    'letter',
    'shukran',
    0,
    'A form for thanks',
    'Rima',
    'The council forms have boxes for a request, a complaint and an objection. Rima has crossed all three out. She has come to thank the people who brought her mother a chair.',
    line(
      'لَا أَطْلُبُ شَيْئًا. أَرَدْتُ فَقَطْ أَنْ أَشْكُرَ مَنْ سَاعَدَ أُمِّي.',
      'Lā aṭlubu shayʾan. Aradtu faqaṭ an ashkura man sāʿada ummī.',
      'I’m not asking for anything. I just wanted to thank whoever helped my mother.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ نَكْتُبُ رِسَالَةَ شُكْرٍ؟',
        'Hal naktubu risālata shukr?',
        'Shall we write a letter of thanks?'
      ),
      line(
        'نَعَمْ، وَلْتَكُنْ قَصِيرَةً بِلُغَتِي.',
        'Naʿam, wa-l-takun qaṣīratan bi-lughatī.',
        'Yes, keep it short and in my own words.'
      ),
      line(
        'شُكْرًا لِمَنْ أَحْضَرَ الْكُرْسِيَّ لِأُمِّي.',
        'Shukran li-man aḥḍara l-kursiyya li-ummī.',
        'Thank you to whoever brought my mother the chair.'
      ),
      line(
        'هَذَا مَا أَرَدْتُ قَوْلَهُ.',
        'Hādhā mā aradtu qawlah.',
        'That’s what I wanted to say.'
      ),
      'Rima folds a short note under the clerk’s stamp. It reaches the porter who brought the chair.'
    ),
    path(
      3,
      'share',
      line(
        'أَنَفْتَحُ صَفْحَةً لِلشُّكْرِ فِي السِّجِلِّ؟',
        'A-naftaḥu ṣafḥatan li-sh-shukri fi s-sijill?',
        'Shall we start a page for thanks in the register?'
      ),
      line(
        'نَعَمْ، قَدْ يَحْتَاجُ إِلَيْهَا غَيْرِي.',
        'Naʿam, qad yaḥtāju ilayhā ghayrī.',
        'Yes, someone else might need it too.'
      ),
      line(
        'نُخَصِّصُ صَفْحَةً لِرَسَائِلِ الشُّكْرِ.',
        'Nukhaṣṣiṣu ṣafḥatan li-rasāʾili sh-shukr.',
        'We reserve a page for letters of thanks.'
      ),
      line(
        'هَلْ أَكْتُبُ أَنَا السَّطْرَ الْأَوَّلَ؟',
        'Hal aktubu anā s-saṭra l-awwal?',
        'Can I write the first line?'
      ),
      'Rima takes the first line. By closing time a second family has filled the one below.'
    ),
    again(
      26,
      4,
      'An archivist wants somewhere to keep messages of thanks for the whole year. Offer a place in the register.',
      line(
        'أَيْنَ نَحْفَظُ هَذِهِ الرَّسَائِلَ؟',
        'Ayna naḥfaẓu hādhihi r-rasāʾil?',
        'Where shall we keep these letters?'
      ),
      1,
      'The proposal about opening a page gives the messages a lasting home.'
    )
  ),
  request(
    'PET-PAL-6',
    'Palace',
    23,
    'letter',
    'palaceArrivalStatement',
    0,
    'The blank page with a signature',
    'Hazim',
    'At the bottom of a sheet is a single signature. Hazim, the gatekeeper, remembers the visitor waiting for a scribe. Her place in the queue came before anyone was free.',
    line(
      'وَقَّعَتْ صَاحِبَةُ الطَّلَبِ وَرَقَةً بَيْضَاءَ. لَا نَعْرِفُ مَاذَا تُرِيدُ.',
      'Waqqaʿat ṣāḥibatu ṭ-ṭalabi waraqatan bayḍāʾ. Lā naʿrifu mādhā turīd.',
      'The applicant signed a blank sheet. We don’t know what she wants.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ مَا زَالَتْ فِي قَاعَةِ الْقَصْرِ؟',
        'Hal mā zālat fī qāʿati l-qaṣr?',
        'Is she still in the palace hall?'
      ),
      line(
        'نَعَمْ، تَنْتَظِرُ عِنْدَ الْبَابِ مَعَ أُخْتِهَا.',
        'Naʿam, tantaẓiru ʿinda l-bābi maʿa ukhtihā.',
        'Yes, she’s waiting by the door with her sister.'
      ),
      line(
        'نَسْمَعُ طَلَبَهَا مِنْهَا مُبَاشَرَةً.',
        'Nasmaʿu ṭalabahā minhā mubāsharatan.',
        'We hear her request directly from her.'
      ),
      line(
        'سَأُحْضِرُ لَهُمَا كُرْسِيَّيْنِ.',
        'Sa-uḥḍiru lahumā kursiyyayn.',
        'I’ll bring them two chairs.'
      ),
      'The visitor dictates her request for a copy of a school record. Her sister waits beside her while the clerk reads it back.'
    ),
    path(
      4,
      'trade',
      line(
        'هَلْ نُعِيدُ إِلَيْهَا الْوَرَقَةَ أَوَّلًا؟',
        'Hal nuʿīdu ilayhā l-waraqata awwalan?',
        'Shall we give her the sheet back first?'
      ),
      line(
        'نَعَمْ، فَهِيَ لَمْ تُوَافِقْ بَعْدُ عَلَى نَصٍّ.',
        'Naʿam, fa-hiya lam tuwāfiq baʿdu ʿalā naṣṣ.',
        'Yes, she hasn’t agreed to any wording yet.'
      ),
      line(
        'نَقْرَأُ عَلَيْهَا النَّصَّ قَبْلَ التَّوْقِيعِ.',
        'Naqraʾu ʿalayhā n-naṣṣa qabla t-tawqīʿ.',
        'We read the text to her before she signs.'
      ),
      line(
        'سَأَدْعُوهَا إِلَى مَكْتَبِ الْكَاتِبِ.',
        'Sa-adʿūhā ilā maktabi l-kātib.',
        'I’ll invite her to the scribe’s desk.'
      ),
      'The original sheet goes back to its owner. On a fresh page she corrects a school name before signing.'
    ),
    again(
      38,
      2,
      'A steward has a signed page with no words. Ask about returning it to the owner before anyone writes.',
      line(
        'لَا نَمْلَأُ وَرَقَةً مُوَقَّعَةً بِغَيْرِ إِذْنٍ.',
        'Lā namlaʾu waraqatan muwaqqaʿatan bi-ghayri idhn.',
        'We don’t fill in a signed page without permission.'
      ),
      1,
      'Return the blank paper so the person can choose what to sign.'
    )
  ),
];
export const palaceCouncilStops = {
  'PET-PAL-1': {
    station: 2,
    title: 'Read the negative',
    prompt: 'What exactly do the gardeners want stopped?',
    speech: line(
      'نُرِيدُ حِمَايَةَ الْوُرُودِ وَلَا نُرِيدُ مَنْعَ الْغَدَاءِ.',
      'Nurīdu ḥimāyata l-wurūdi wa-lā nurīdu manʿa l-ghadāʾ.',
      'We want to protect the roses. We don’t want to ban lunch.'
    ),
    options: [
      line('تَنَاوُلُ الْغَدَاءِ', 'Tanāwulu l-ghadāʾ', 'Eating lunch'),
      line('الْجُلُوسُ بَيْنَ الْوُرُودِ', 'Al-julūsu bayna l-wurūd', 'Sitting among the roses'),
    ],
    sequence: [1],
    outcome: 'The objection concerns a place. The lunch break remains.',
  },
  'PET-PAL-2': {
    who: 'The storekeeper',
    station: 4,
    title: 'What the chairs mean',
    prompt: 'What has the storekeeper counted?',
    speech: line(
      'أَحْصَيْتُ كُلَّ مَقْعَدٍ فِي الْقَاعَةِ وَالْمَمَرِّ.',
      'Aḥṣaytu kulla maqʿadin fi l-qāʿati wa-l-mamarr.',
      'I counted every seat in the hall and the passage.'
    ),
    options: [
      line('إِبْدَاءُ الرَّأْيِ', 'Ibdāʾu r-raʾy', 'Expressing an opinion'),
      line('تَسْجِيلُ الْآرَاءِ', 'Tasjīlu l-ārāʾ', 'Recording opinions'),
      line('الْمَقَاعِدُ', 'Al-maqāʿid', 'Seats'),
    ],
    sequence: [2, 0],
    outcome: 'The stock count is accurate. The clerk wants a chance to speak.',
    further: [
      {
        who: 'A junior clerk',
        prompt: 'What is the missing part of her work?',
        speech: line(
          'نُسَجِّلُ آرَاءَ غَيْرِنَا وَلَا نُبْدِي رَأْيَنَا.',
          'Nusajjilu ārāʾa ghayrinā wa-lā nubdī raʾyanā.',
          'We record other people’s opinions but never express our own.'
        ),
      },
    ],
  },
  'PET-PAL-3': {
    station: 2,
    title: 'Separate a request from a fact',
    prompt: 'What does the writer want kept private?',
    speech: line(
      'لَا أُرِيدُ أَنْ يَعْرِفَ زُمَلَائِي مَنْ كَتَبَ هَذِهِ الْوَرَقَةَ.',
      'Lā urīdu an yaʿrifa zumalāʾī man kataba hādhihi l-waraqa.',
      'I don’t want my colleagues to know who wrote this note.'
    ),
    options: [
      line('لَوْنُ الْوَرَقَةِ', 'Lawnu l-waraqa', 'The colour of the paper'),
      line('هُوِيَّةُ الْكَاتِبِ', 'Huwiyyatu l-kātib', 'The writer’s identity'),
      line('مُدَّةُ انْتِظَارِهِ', 'Muddatu intiẓārih', 'The waiting time'),
    ],
    sequence: [1, 2],
    outcome: 'A person can time a queue without identifying the author.',
    further: [
      {
        who: 'The council clerk',
        prompt: 'What can the clerk check by observing the queue?',
        speech: line(
          'سَأَقِيسُ الْوَقْتَ مِنْ وُصُولِ الشَّخْصِ إِلَى دَوْرِهِ.',
          'Sa-aqīsu l-waqta min wuṣūli sh-shakhṣi ilā dawrih.',
          'I’ll measure the time from someone’s arrival to their turn.'
        ),
      },
    ],
  },
  'PET-PAL-4': {
    who: 'Kamal',
    station: 2,
    title: 'Read both signatures',
    prompt: 'Which request belongs to Kamal?',
    speech: line(
      'أُرِيدُ أَنْ أَصِلَ إِلَى السُّوقِ عَبْرَ الْفِنَاءِ.',
      'Urīdu an aṣila ila s-sūqi ʿabra l-fināʾ.',
      'I want to get to the market through the yard.'
    ),
    options: [
      line('الْهُدُوءُ مَسَاءً', 'Al-hudūʾu masāʾan', 'Evening quiet'),
      line('نَقْلُ السُّوقِ', 'Naqlu s-sūq', 'Moving the market'),
      line('الْمُرُورُ بِالْفِنَاءِ', 'Al-murūru bi-l-fināʾ', 'Passing through the yard'),
    ],
    sequence: [2, 0],
    outcome: 'Kamal wants access. Nada asks for evening quiet.',
    further: [
      {
        who: 'Nada',
        prompt: 'Which request belongs to Nada?',
        speech: line(
          'لَيْتَ لَنَا مَكَانًا هَادِئًا بَعْدَ الْغُرُوبِ.',
          'Layta lanā makānan hādiʾan baʿda l-ghurūb.',
          'If only we had a quiet place after sunset.'
        ),
      },
    ],
  },
  'PET-PAL-5': {
    station: 4,
    title: 'A new heading',
    prompt: 'Choose a heading that leaves Rima’s intention intact.',
    speech: line(
      'لَسْتُ هُنَا لِأَشْكُوَ بَلْ لِأَشْكُرَ.',
      'Lastu hunā li-ashkuwa bal li-ashkur.',
      'I’m here to thank people. I have no complaint.'
    ),
    options: [
      line('شَكْوَى', 'Shakwā', 'Complaint'),
      line('طَلَبٌ', 'Ṭalab', 'Request'),
      line('شُكْرٌ', 'Shukr', 'Thanks'),
    ],
    sequence: [2],
    outcome: 'The last consonant changes the verb. A complaint would turn her message around.',
  },
  'PET-PAL-6': {
    station: 6,
    route: [6, 3, 4],
    title: 'At the reception desk',
    prompt: 'What do you need first?',
    speech: line(
      'سَأَدُلُّكُمْ عَلَى صَاحِبَةِ الطَّلَبِ لِتَسْمَعُوا مِنْهَا.',
      'Sa-adullukum ʿalā ṣāḥibati ṭ-ṭalabi li-tasmaʿū minhā.',
      'I’ll take you to the applicant so you can hear her.'
    ),
    options: [
      line('نُسْخَةٌ مِنَ السِّجِلِّ', 'Nuskhatun mina s-sijill', 'A copy of the register'),
      line('قِرَاءَةُ النَّصِّ', 'Qirāʾatu n-naṣṣ', 'A readback of the text'),
      line('سَمَاعُ صَاحِبَةِ الطَّلَبِ', 'Samāʿu ṣāḥibati ṭ-ṭalab', 'Hearing the applicant'),
    ],
    sequence: [2, 0, 1],
    outcome:
      'First listen. Record the requested school copy. Read the text back so she can correct it.',
    further: [
      {
        who: 'The applicant',
        prompt: 'What is the visitor requesting?',
        speech: line(
          'أَحْتَاجُ إِلَى نُسْخَةٍ مِنْ سِجِلِّ الْمَدْرَسَةِ.',
          'Aḥtāju ilā nuskhatin min sijilli l-madrasa.',
          'I need a copy of the school register.'
        ),
      },
      {
        who: 'The applicant',
        prompt: 'What does she want before signing?',
        speech: line(
          'أَرْجُو أَنْ تَقْرَؤُوا عَلَيَّ مَا كَتَبْتُمْ.',
          'Arjū an taqraʾū ʿalayya mā katabtum.',
          'Please read back what you wrote.'
        ),
      },
    ],
  },
};
