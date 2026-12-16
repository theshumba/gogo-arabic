import { request, path, line, again } from './form.js';
export const palacePost = [
  request(
    'SCR-PAL-01',
    'Palace',
    8,
    'letter',
    'istiraha',
    0,
    'A well rehearsed day off',
    'Mansur',
    'The gardener has prepared a long speech. His first request for leave only needs one line and a plan for the seedlings.',
    line(
      'حَفِظْتُ خِطَابِي وَنَسِيتُ الطَّلَبَ.',
      'Ḥafiẓtu khiṭābī wa-nasītu ṭ-ṭalab.',
      'I memorised my speech and forgot the request.'
    ),
    path(
      2,
      'trade',
      line('أَيَّ يَوْمٍ تُرِيدُ؟', 'Ayya yawmin turīd?', 'Which day would you like?'),
      line('يَوْمَ الْخَمِيسِ.', 'Yawma l-khamīs.', 'Thursday.'),
      line(
        'أَطْلُبُ إِجَازَةً يَوْمَ الْخَمِيسِ.',
        'Aṭlubu ijāzatan yawma l-khamīs.',
        'I request leave on Thursday.'
      ),
      line(
        'سَأَسْقِي الشَّتَلَاتِ قَبْلَ ذَهَابِي.',
        'Saʾasqī sh-shatalāti qabla dhahābī.',
        'I’ll water the seedlings before I go.'
      ),
      'The clerk marks Thursday in pencil. The gardener folds his longer speech into a paper fan.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ سَيَسْقِي الشَّتَلَاتِ؟',
        'Man sayasqī sh-shatalāt?',
        'Who will water the seedlings?'
      ),
      line('زَمِيلِي وَافَقَ.', 'Zamīlī wāfaq.', 'My colleague agreed.'),
      line(
        'أَسْتَأْذِنُ لِيَوْمٍ وَزَمِيلِي يَنُوبُ عَنِّي.',
        'Astaʾdhinu li-yawmin wa-zamīlī yanūbu ʿannī.',
        'I request a day away with my colleague covering for me.'
      ),
      line(
        'وَسَأَنُوبُ عَنْهُ بَعْدَ ذَلِكَ.',
        'Wa-saʾanūbu ʿanhu baʿda dhālik.',
        'And I’ll cover for him later.'
      ),
      'Two names are pencilled beside the watering round. The second gardener can choose a day away too.'
    ),
    again(
      10,
      1,
      'The gardener will be away. Check who will water the young plants.',
      line(
        'الْحَدِيقَةُ تَحْتَاجُ إِلَى السَّقْيِ.',
        'Al-ḥadīqatu taḥtāju ilā s-saqy.',
        'The garden needs watering.'
      ),
      1,
      'An agreed task needs a person to carry it out.'
    ),
    [
      line(
        'وَشُكْرًا لِتَفَهُّمِكُمْ.',
        'Wa-shukran li-tafahhumikum.',
        'Thank you for understanding.'
      ),
      line('أَنْتَظِرُ إِذْنَكُمْ.', 'Antaẓiru idhnakum.', 'I await your permission.'),
    ]
  ),
  request(
    'SCR-PAL-02',
    'Palace',
    23,
    'letter',
    'qarar',
    0,
    'A letter by noon',
    'Bashir',
    'A clerk has polished the brass inkwell for the next occupant. He wants a dignified resignation sent by noon.',
    line(
      'قَرَّرْتُ أَنْ أَتْرُكَ عَمَلِي.',
      'Qarrartu an atruka ʿamalī.',
      'I have decided to leave my job.'
    ),
    path(
      5,
      'trade',
      line(
        'مَتَى نُسَلِّمُ الرِّسَالَةَ؟',
        'Matā nusallimu r-risālah?',
        'When shall we deliver the letter?'
      ),
      line('قَبْلَ الظُّهْرِ.', 'Qabla ẓ-ẓuhr.', 'Before noon.'),
      line(
        'أَتَقَدَّمُ إِلَيْكُمْ بِاسْتِقَالَتِي الْيَوْمَ.',
        'Ataqaddamu ilaykum bi-stiqālatī l-yawm.',
        'I submit my resignation to you today.'
      ),
      line('هَذَا يَكْفِي.', 'Hādhā yakfī.', 'That’s enough.'),
      'The short letter reaches the office before noon. The clerk takes a dated copy.'
    ),
    path(
      1,
      'share',
      line(
        'مَاذَا تَتْرُكُ لِخَلَفِكَ؟',
        'Mādhā tatruku li-khalafik?',
        'What are you leaving for your successor?'
      ),
      line('مِفْتَاحًا وَسِجِلًّا.', 'Miftāḥan wa-sijillan.', 'A key and a register.'),
      line(
        'أُقَدِّمُ اسْتِقَالَتِي وَأَضَعُ السِّجِلَّ بَيْنَ أَيْدِيكُمْ.',
        'Uqaddimu stiqālatī wa-aḍaʿu s-sijilla bayna aydīkum.',
        'I tender my resignation and put the register in your hands.'
      ),
      line(
        'وَالْمِفْتَاحُ فِي الظَّرْفِ.',
        'Wa-l-miftāḥu fi ẓ-ẓarf.',
        'And the key is in the envelope.'
      ),
      'The noon envelope arrives with a little clink. The desk remains in the steward’s care.'
    ),
    again(
      33,
      4,
      'A courier asks for the time of delivery.',
      line('مَعِي رِسَالَةٌ عَاجِلَةٌ.', 'Maʿī risālatun ʿājilah.', 'I have an urgent letter.'),
      0,
      'Delivery time matters to the courier.'
    ),
    [
      line('لَكُمْ خَالِصُ شُكْرِي.', 'Lakum khāliṣu shukrī.', 'My sincere thanks to you.'),
      line('مَعَ فَائِقِ التَّقْدِيرِ.', 'Maʿa fāʾiqi t-taqdīr.', 'With the highest regard.'),
    ]
  ),
  request(
    'SCR-PAL-03',
    'Palace',
    23,
    'letter',
    'ruju',
    0,
    'The same desk at three',
    'Bashir',
    'The brass inkwell is still shining. It is three o’clock and Bashir would very much like to keep his job.',
    line(
      'هَلْ يُمْكِنُنِي سَحْبُ اسْتِقَالَتِي؟',
      'Hal yumkinunī saḥbu stiqālatī?',
      'Can I withdraw my resignation?'
    ),
    path(
      4,
      'trade',
      line('مَتَى قَدَّمْتَهَا؟', 'Matā qaddamtahā?', 'When did you submit it?'),
      line('عِنْدَ الظُّهْرِ.', 'ʿInda ẓ-ẓuhr.', 'At noon.'),
      line(
        'أَرْجُو سَحْبَ اسْتِقَالَتِي السَّابِقَةِ.',
        'Arjū saḥba stiqālatī s-sābiqah.',
        'I ask to withdraw my earlier resignation.'
      ),
      line(
        'قَبْلَ ثَلَاثِ سَاعَاتٍ فَقَطْ.',
        'Qabla thalāthi sāʿātin faqaṭ.',
        'Just three hours ago.'
      ),
      'The second letter is clipped to the first. Both times remain legible while the office considers it.'
    ),
    path(
      3,
      'share',
      line(
        'مَعَ مَنْ تُرِيدُ الْحَدِيثَ؟',
        'Maʿa man turīdu l-ḥadīth?',
        'Who would you like to speak with?'
      ),
      line('مَعَ رَئِيسِ الدِّيوَانِ.', 'Maʿa raʾīsi d-dīwān.', 'With the head of the office.'),
      line(
        'أَطْلُبُ لِقَاءً لِمُنَاقَشَةِ بَقَائِي.',
        'Aṭlubu liqāʾan li-munāqashati baqāʾī.',
        'I ask for a meeting to discuss staying on.'
      ),
      line(
        'سَأَشْرَحُ لَهُ تَرَدُّدِي.',
        'Saʾashraḥu lahu taraddudī.',
        'I’ll explain my hesitation to him.'
      ),
      'An extra chair appears by the office door. Bashir has a chance to explain himself before closing.'
    ),
    again(
      26,
      4,
      'A new request refers to an earlier letter. Find the time of the first submission.',
      line(
        'هَذِهِ نُسْخَةٌ مِنَ الرِّسَالَةِ.',
        'Hādhihi nuskhatun mina r-risālah.',
        'This is a copy of the letter.'
      ),
      0,
      'A time helps identify the original entry.'
    ),
    [
      line('لَقَدْ تَسَرَّعْتُ.', 'Laqad tasarraʿt.', 'I acted too hastily.'),
      line(
        'شُكْرًا لِصَبْرِكُمْ مَعِي.',
        'Shukran li-ṣabrikum maʿī.',
        'Thank you for your patience with me.'
      ),
    ]
  ),
  request(
    'SCR-PAL-04',
    'Palace',
    39,
    'letter',
    'qubul',
    0,
    'Nine years later',
    'Jabir',
    'His request to move to the sunny office was granted this morning. Over nine years his little window plant has learnt to like the shade.',
    line(
      'تَعَوَّدْتُ مَكَانِي بَعْدَ تِسْعِ سَنَوَاتٍ.',
      'Taʿawwadtu makānī baʿda tisʿi sanawāt.',
      'I’ve grown used to my place after nine years.'
    ),
    path(
      2,
      'trade',
      line('هَلْ تُرِيدُ الْبَقَاءَ؟', 'Hal turīdu l-baqāʾ?', 'Do you want to stay?'),
      line('نَعَمْ، هُنَا.', 'Naʿam, hunā.', 'Yes, here.'),
      line(
        'أُفَضِّلُ الْبَقَاءَ فِي مَكْتَبِي.',
        'Ufaḍḍilu l-baqāʾa fī maktabī.',
        'I prefer to stay in my office.'
      ),
      line('وَنَبْتَتِي أَيْضًا.', 'Wa-nabtatī ayḍan.', 'So does my plant.'),
      'The planner cancels the move. A tiny pencilled leaf marks the old window.'
    ),
    path(
      5,
      'share',
      line(
        'لِمَنْ نَعْرِضُ الْمَكَانَ؟',
        'Li-man naʿriḍu l-makān?',
        'Who should we offer the place to?'
      ),
      line(
        'لِمَنْ يَلِينِي فِي الْقَائِمَةِ.',
        'Li-man yalīnī fi l-qāʾimah.',
        'Whoever is next on the list.'
      ),
      line(
        'أَتَنَازَلُ عَنْ دَوْرِي لِمَنْ يَلِينِي.',
        'Atanāzalu ʿan dawrī li-man yalīnī.',
        'I give up my turn to the next person.'
      ),
      line(
        'لَعَلَّهُ مَا زَالَ يَنْتَظِرُ.',
        'Laʿallahu mā zāla yantaẓir.',
        'Perhaps he’s still waiting.'
      ),
      'The next person receives an offer that same afternoon. Jabir keeps the shady desk.'
    ),
    again(
      38,
      5,
      'A hall now has an empty seat. Ask who should get the offer.',
      line('بَقِيَ مَقْعَدٌ شَاغِرٌ.', 'Baqiya maqʿadun shāghir.', 'There’s a seat free.'),
      1,
      'Choose the next recipient.'
    ),
    [
      line(
        'شُكْرًا لِقَبُولِ طَلَبِي.',
        'Shukran li-qabūli ṭalabī.',
        'Thank you for granting my request.'
      ),
      line('تَغَيَّرَتْ ظُرُوفِي.', 'Taghayyarat ẓurūfī.', 'My circumstances have changed.'),
    ]
  ),
  request(
    'SCR-PAL-05',
    'Palace',
    2,
    'letter',
    'milaqa',
    0,
    'For the unseen cook',
    'Zayd',
    'He has never seen the woman who cooks the soup. He recognises her by the lemon added at the end.',
    line(
      'أَعْرِفُ حَسَاءَهَا مِنْ أَوَّلِ مِلْعَقَةٍ.',
      'Aʿrifu ḥasāʾahā min awwali milʿaqah.',
      'I recognise her soup from the first spoonful.'
    ),
    path(
      6,
      'share',
      line('مَا الَّذِي أَعْجَبَكَ؟', 'Mā lladhī aʿjabak?', 'What did you like?'),
      line('طَعْمُ اللَّيْمُونِ.', 'Ṭaʿmu l-laymūn.', 'The taste of lemon.'),
      line(
        'شُكْرًا لَكِ عَلَى حَسَاءِ اللَّيْمُونِ.',
        'Shukran laki ʿalā ḥasāʾi l-laymūn.',
        'Thank you for the lemon soup.'
      ),
      line('سَتَعْرِفُ أَنِّي لَاحَظْتُ.', 'Sataʿrifu annī lāḥaẓt.', 'She’ll know I noticed.'),
      'The note returns with an empty bowl. A tiny pencil drawing of a lemon sits in one corner.'
    ),
    path(
      3,
      'trade',
      line(
        'مَا الَّذِي تُرِيدُ تَعَلُّمَهُ؟',
        'Mā lladhī turīdu taʿallumah?',
        'What do you want to learn?'
      ),
      line('وَقْتَ إِضَافَةِ اللَّيْمُونِ.', 'Waqta iḍāfati l-laymūn.', 'When to add the lemon.'),
      line(
        'مَتَى تُضِيفِينَ اللَّيْمُونَ إِلَى الْحَسَاءِ؟',
        'Matā tuḍīfīna l-laymūna ilā l-ḥasāʾ?',
        'When do you add the lemon to the soup?'
      ),
      line('سَأُجَرِّبُ فِي بَيْتِي.', 'Saʾujarribu fī baytī.', 'I’ll try it at home.'),
      'The cook sends a short reply with the tray. Zayd tucks the timing note in his recipe book.'
    ),
    again(
      24,
      2,
      'A new pupil wants a lesson. Ask what he would like to learn.',
      line('أُرِيدُ دَرْسًا خَاصًّا.', 'Urīdu darsan khāṣṣan.', 'I’d like a private lesson.'),
      1,
      'Ask what the pupil wants to learn next.'
    ),
    [
      line('طَهْيُكِ مُتْقَنٌ.', 'Ṭahyuki mutqan.', 'Your cooking is skilful.'),
      line(
        'أَعْجَبَنِي الْحَسَاءُ كَثِيرًا.',
        'Aʿjabanī l-ḥasāʾu kathīran.',
        'I very much enjoyed the soup.'
      ),
    ]
  ),
  request(
    'SCR-PAL-06',
    'Palace',
    5,
    'letter',
    'ghadaa',
    0,
    'A question over lunch',
    'Nadia',
    'Her son works at the palace and writes home about everything except lunch. She wants a general answer without putting his name on paper.',
    line(
      'لَا تَذْكُرِ اسْمَ ابْنِي مِنْ فَضْلِكَ.',
      'Lā tadhkuri sma bnī min faḍlik.',
      'Please don’t mention my son’s name.'
    ),
    path(
      1,
      'trade',
      line(
        'عَنْ أَيِّ وَجْبَةٍ نَسْأَلُ؟',
        'ʿAn ayyi wajbatin nasʾal?',
        'Which meal shall we ask about?'
      ),
      line('عَنِ الْغَدَاءِ.', 'ʿAni l-ghadāʾ.', 'Lunch.'),
      line(
        'مَاذَا تُقَدِّمُونَ لِلْعَامِلِينَ عِنْدَ الظُّهْرِ؟',
        'Mādhā tuqaddimūna li-l-ʿāmilīna ʿinda ẓ-ẓuhr?',
        'What do you serve the staff at noon?'
      ),
      line('تَكْفِينِي قَائِمَةُ الْيَوْمِ.', 'Takfīnī qāʾimatu l-yawm.', 'Today’s menu will do.'),
      'The kitchen sends a public menu. Nobody has to report what one young man ate.'
    ),
    path(
      3,
      'share',
      line('مَا الَّذِي يُقْلِقُكِ؟', 'Mā lladhī yuqliquk?', 'What worries you?'),
      line('قِصَرُ وَقْتِ الرَّاحَةِ.', 'Qiṣaru waqti r-rāḥah.', 'How short the break is.'),
      line(
        'هَلْ لِلْعَامِلِينَ وَقْتٌ كَافٍ لِلْغَدَاءِ؟',
        'Hal li-l-ʿāmilīna waqtun kāfin li-l-ghadāʾ?',
        'Do the staff have enough time for lunch?'
      ),
      line(
        'يَعْمَلُونَ سَاعَاتٍ طَوِيلَةً.',
        'Yaʿmalūna sāʿātin ṭawīlah.',
        'They work long hours.'
      ),
      'A copy of the lunch rota goes to the waiting room. His name stays out of the exchange.'
    ),
    again(
      37,
      6,
      'A visitor seems worried about her family. Invite her to tell you why.',
      line('لَا أَنَامُ مِنَ الْقَلَقِ.', 'Lā anāmu mina l-qalaq.', 'I can’t sleep for worry.'),
      1,
      'Give the visitor room to name her concern.'
    ),
    [
      line(
        'أَشْكُرُكُمْ عَلَى عِنَايَتِكُمْ.',
        'Ashkurukum ʿalā ʿināyatikum.',
        'Thank you for your care.'
      ),
      line(
        'يَكْفِينِي جَوَابٌ عَامٌّ.',
        'Yakfīnī jawābun ʿāmm.',
        'A general reply is enough for me.'
      ),
    ]
  ),
  request(
    'SCR-PAL-07',
    'Palace',
    24,
    'letter',
    'ihtimal',
    0,
    'One seat might open',
    'Rima',
    'The copying class is full. One trainee has yet to confirm. Rima must tell the next applicant exactly how much hope to keep.',
    line('بَقِيَ اِحْتِمَالٌ ضَئِيلٌ.', 'Baqiya iḥtimālun ḍaʾīl.', 'There’s a small chance left.'),
    path(
      4,
      'trade',
      line(
        'كَمْ مَقْعَدًا قَدْ يَشْغَرُ؟',
        'Kam maqʿadan qad yashghar?',
        'How many seats might open?'
      ),
      line('مَقْعَدٌ وَاحِدٌ فَقَطْ.', 'Maqʿadun wāḥidun faqaṭ.', 'Just one seat.'),
      line(
        'لَا مَكَانَ الْآنَ، وَقَدْ يَشْغَرُ مَقْعَدٌ.',
        'Lā makāna l-āna, wa-qad yashgharu maqʿad.',
        'There’s no room now. A seat may open.'
      ),
      line('لَمْ نَعِدْهُ بِشَيْءٍ.', 'Lam naʿidhu bi-shayʾ.', 'We haven’t promised him anything.'),
      'The applicant sees the limit in writing. He can keep his other plans in place.'
    ),
    path(
      5,
      'share',
      line('مَتَى يَتَّضِحُ الْأَمْرُ؟', 'Matā yattaḍiḥu l-amr?', 'When will things become clear?'),
      line('صَبَاحَ الْأَحَدِ.', 'Ṣabāḥa l-aḥad.', 'Sunday morning.'),
      line(
        'تَعَذَّرَ قَبُولُكَ حَالِيًّا، وَسَنُرَاسِلُكَ يَوْمَ الْأَحَدِ.',
        'Taʿadhdhara qabūluka ḥāliyyan, wa-sanurāsiluka yawma l-aḥad.',
        'We can’t take you now. We will write on Sunday.'
      ),
      line(
        'سَأَكْتُبُ حَتَّى لَوْ لَمْ يَتَغَيَّرْ شَيْءٌ.',
        'Saʾaktubu ḥattā law lam yataghayyar shayʾ.',
        'I’ll write even if nothing changes.'
      ),
      'A Sunday reminder joins the attendance roll. The applicant knows when to expect a definite answer.'
    ),
    again(
      38,
      4,
      'A workshop is nearly full. Ask for the exact number of possible openings.',
      line(
        'قَدْ تَتَوَفَّرُ أَمَاكِنُ.',
        'Qad tatawaffaru amākin.',
        'Some places may become available.'
      ),
      0,
      'Count the openings before offering a place.'
    ),
    [
      line(
        'لَا نَضْمَنُ لَكَ مَقْعَدًا.',
        'Lā naḍmanu laka maqʿadan.',
        'We cannot guarantee you a seat.'
      ),
      line('نَشْكُرُكَ عَلَى صَبْرِكَ.', 'Nashkuruka ʿalā ṣabrik.', 'Thank you for your patience.'),
    ]
  ),
  request(
    'SCR-PAL-08',
    'Palace',
    24,
    'letter',
    'rafd',
    0,
    'No second list',
    'Rima',
    'A second applicant asks about the last copying class of the year. All places are taken and every trainee has arrived.',
    line(
      'لَا أُرِيدُ أَنْ يَنْتَظِرَ عَبَثًا.',
      'Lā urīdu an yantaẓira ʿabathan.',
      'I don’t want him waiting in vain.'
    ),
    path(
      2,
      'trade',
      line('لِمَ رُفِضَ طَلَبُهُ؟', 'Lima rufiḍa ṭalabuh?', 'Why was his application refused?'),
      line('لِاكْتِمَالِ الْعَدَدِ.', 'Li-ktimāli l-ʿadad.', 'The class is full.'),
      line(
        'نَعْتَذِرُ عَنْ رَفْضِ طَلَبِكَ لِاكْتِمَالِ الْعَدَدِ.',
        'Naʿtadhiru ʿan rafḍi ṭalabika li-ktimāli l-ʿadad.',
        'We’re sorry to decline your application because the class is full.'
      ),
      line(
        'لَا عَيْبَ فِي خَطِّهِ.',
        'Lā ʿayba fī khaṭṭih.',
        'There’s nothing wrong with his handwriting.'
      ),
      'The applicant takes his sample home knowing his penmanship was never in question.'
    ),
    path(
      3,
      'share',
      line('هَلْ يُفِيدُ الِانْتِظَارُ؟', 'Hal yufīdu l-intiẓār?', 'Would waiting help?'),
      line('لَا، أُغْلِقَ التَّسْجِيلُ.', 'Lā, ughliqa t-tasjīl.', 'No, registration is closed.'),
      line(
        'نَأْسَفُ، أُغْلِقَ التَّسْجِيلُ نِهَائِيًّا.',
        'Naʾsafu, ughliqa t-tasjīlu nihāʾiyyan.',
        'We’re sorry. Registration has closed for good.'
      ),
      line('سَيَسْتَرِدُّ وَقْتَهُ.', 'Sayastariddu waqtah.', 'He’ll get his time back.'),
      'The applicant can leave the waiting room in time to catch the afternoon ferry.'
    ),
    again(
      40,
      5,
      'A visitor wants to know if staying longer might help.',
      line(
        'أَبْقَى هُنَا أَمْ أَنْصَرِفُ؟',
        'Abqā hunā am anṣarif?',
        'Shall I stay here or leave?'
      ),
      1,
      'The key question is whether to wait.'
    ),
    [
      line('نُقَدِّرُ جُهْدَكَ.', 'Nuqaddiru juhdak.', 'We value your effort.'),
      line('مَعَ صَادِقِ الِاحْتِرَامِ.', 'Maʿa ṣādiqi l-iḥtirām.', 'With sincere respect.'),
    ]
  ),
  request(
    'SCR-PAL-09',
    'Palace',
    26,
    'letter',
    'maktub',
    0,
    'The unsigned page',
    'Nabil',
    'An unsigned letter asks to have an old notebook back. The owner has drawn a pear tree and folded the page twice. Pin a discreet answer in the hall.',
    line(
      'لِمَنْ أَكْتُبُ وَالِاسْمُ غَائِبٌ؟',
      'Li-man aktubu wa-l-ismu ghāʾib?',
      'Who am I writing to when there’s no name?'
    ),
    path(
      7,
      'share',
      line('مَاذَا رَسَمَ الْكَاتِبُ؟', 'Mādhā rasama l-kātib?', 'What did the writer draw?'),
      line('شَجَرَةَ كُمَّثْرَى.', 'Shajarata kummathrā.', 'A pear tree.'),
      line(
        'إِلَى رَاسِمِ الشَّجَرَةِ، دَفْتَرُكَ مَحْفُوظٌ.',
        'Ilā rāsimi sh-shajarati, daftaruka maḥfūẓ.',
        'To the person who drew the tree, your notebook is safe.'
      ),
      line(
        'سَأَسْأَلُهُ عَنْ نَوْعِهَا.',
        'Saʾasʾaluhu ʿan nawʿihā.',
        'I’ll ask him what kind it was.'
      ),
      'A little tree marks the notice. Its fruit remains a detail only the writer should know.'
    ),
    path(
      4,
      'trade',
      line('كَيْفَ طَوَى الْوَرَقَةَ؟', 'Kayfa ṭawā l-waraqah?', 'How did he fold the page?'),
      line('طَوَاهَا مَرَّتَيْنِ.', 'Ṭawāhā marratayn.', 'He folded it twice.'),
      line(
        'يَا صَاحِبَ الرِّسَالَةِ الْمَطْوِيَّةِ، وَجَدْنَا دَفْتَرَكَ.',
        'Yā ṣāḥiba r-risālati l-maṭwiyyati, wajadnā daftarak.',
        'To the writer of the folded letter, we’ve found your notebook.'
      ),
      line(
        'وَسَأَحْفَظُ الرَّسْمَ سِرًّا.',
        'Wa-saʾaḥfaẓu r-rasma sirran.',
        'I’ll keep the drawing secret.'
      ),
      'The clerk pins up a folded note. The writer can identify the notebook by describing the hidden drawing.'
    ),
    again(
      27,
      2,
      'An illustrator needs to know what picture the author supplied.',
      line(
        'مَعَ الْمَخْطُوطِ رَسْمٌ.',
        'Maʿa l-makhṭūṭi rasm.',
        'There’s a drawing with the manuscript.'
      ),
      0,
      'Ask about the drawing itself.'
    ),
    [
      line('رَاجِعْ أَمِينَ الْمَكْتَبَةِ.', 'Rājiʿ amīna l-maktabah.', 'See the librarian.'),
      line(
        'نَنْتَظِرُكَ فِي الْقَاعَةِ.',
        'Nantaẓiruka fi l-qāʿah.',
        'We’ll wait for you in the hall.'
      ),
    ]
  ),
  request(
    'SCR-PAL-10',
    'Palace',
    22,
    'letter',
    'hudu',
    0,
    'Three minutes looking down',
    'Hala',
    'A shy librarian must welcome visitors. The floor tiles have three blue corners in her line of sight. Give her a line she can read with her eyes lowered.',
    line(
      'أَخَافُ أَنْ أَنْسَى كَلَامِي.',
      'Akhāfu an ansā kalāmī.',
      'I’m afraid I’ll forget what to say.'
    ),
    path(
      2,
      'trade',
      line(
        'بِأَيِّ جُمْلَةٍ تَبْدَئِينَ؟',
        'Bi-ayyi jumlatin tabdaʾīn?',
        'Which sentence will you start with?'
      ),
      line('بِتَرْحِيبٍ قَصِيرٍ.', 'Bi-tarḥībin qaṣīr.', 'With a short welcome.'),
      line(
        'أَهْلًا بِكُمْ فِي مَكْتَبَتِنَا.',
        'Ahlan bikum fī maktabatinā.',
        'Welcome to our library.'
      ),
      line(
        'أَسْتَطِيعُ قِرَاءَتَهَا بِهُدُوءٍ.',
        'Astaṭīʿu qirāʾatahā bi-hudūʾ.',
        'I can read that calmly.'
      ),
      'A large welcome goes on the first cue card. She can glance down at a blue corner between each minute.'
    ),
    path(
      6,
      'share',
      line(
        'مَنْ تُرِيدِينَ أَنْ تَشْكُرِي؟',
        'Man turīdīna an tashkurī?',
        'Who do you want to thank?'
      ),
      line('الْقُرَّاءَ الصِّغَارَ.', 'Al-qurrāʾa ṣ-ṣighār.', 'Our young readers.'),
      line(
        'أَشْكُرُ أَطْفَالَنَا عَلَى رُسُومِهِمْ.',
        'Ashkuru aṭfālanā ʿalā rusūmihim.',
        'I thank our children for their drawings.'
      ),
      line('سَأَنْظُرُ إِلَى الرُّسُومِ.', 'Saʾanẓuru ilā r-rusūm.', 'I’ll look at the drawings.'),
      'Three drawings sit near her feet. She introduces each one in a minute and finishes on the thank you.'
    ),
    again(
      25,
      3,
      'A speaker wants help with her opening. Ask for the first sentence.',
      line('أُرِيدُ بَدَايَةً سَهْلَةً.', 'Urīdu bidāyatan sahlah.', 'I’d like an easy opening.'),
      0,
      'The first sentence can ease her into the speech.'
    ),
    [
      line('تَفَضَّلُوا بِالدُّخُولِ.', 'Tafaḍḍalū bi-d-dukhūl.', 'Please come in.'),
      line(
        'أَتَمَنَّى لَكُمْ قِرَاءَةً مُفِيدَةً.',
        'Atamannā lakum qirāʾatan mufīdah.',
        'I wish you rewarding reading.'
      ),
    ]
  ),
  request(
    'SCR-PAL-11',
    'Palace',
    25,
    'letter',
    'wadih',
    0,
    'One page, eight worlds',
    'Nadim',
    'A child, a captain and Nadim must all find the new entrance. Only one page can go out to the eight worlds.',
    line(
      'قَرَأْتُ الْإِعْلَانَ وَلَمْ أَفْهَمْهُ.',
      'Qaraʾtu l-iʿlāna wa-lam afhamh.',
      'I read the notice and didn’t understand it.'
    ),
    path(
      7,
      'trade',
      line(
        'مَاذَا نَرَى عِنْدَ الْبَابِ؟',
        'Mādhā narā ʿinda l-bāb?',
        'What do we see at the door?'
      ),
      line('نَخْلَةً طَوِيلَةً.', 'Nakhlatan ṭawīlah.', 'A tall palm.'),
      line(
        'الْمَدْخَلُ الْجَدِيدُ بِجَانِبِ النَّخْلَةِ.',
        'Al-madkhalu l-jadīdu bi-jānibi n-nakhlah.',
        'The new entrance is beside the palm.'
      ),
      line('يَعْرِفُهَا الْجَمِيعُ.', 'Yaʿrifuhā l-jamīʿ.', 'Everybody knows it.'),
      'The palm is drawn above a single sentence. The child spots it before the captain does.'
    ),
    path(
      3,
      'share',
      line(
        'مِنْ أَيْنَ يَأْتِي الزُّوَّارُ؟',
        'Min ayna yaʾtī z-zuwwār?',
        'Where do visitors come from?'
      ),
      line('مِنَ السَّاحَةِ.', 'Mina s-sāḥah.', 'From the square.'),
      line(
        'مِنَ السَّاحَةِ خُذُوا الطَّرِيقَ الْأَيْمَنَ.',
        'Mina s-sāḥati khudhū ṭ-ṭarīqa l-ayman.',
        'From the square take the road on the right.'
      ),
      line('سَأَرْسُمُ سَهْمًا.', 'Saʾarsumu sahman.', 'I’ll draw an arrow.'),
      'An arrow marks the turn on all eight copies. Nadim follows his own directions to the new door.'
    ),
    again(
      32,
      5,
      'A guide needs to know where the visitors are coming from.',
      line('سَأُرَافِقُ الزُّوَّارَ.', 'Saʾurāfiqu z-zuwwār.', 'I’ll accompany the visitors.'),
      1,
      'A direction depends on the starting point.'
    ),
    [
      line('الْبَابُ الْقَدِيمُ مُغْلَقٌ.', 'Al-bābu l-qadīmu mughlaq.', 'The old door is closed.'),
      line('أَهْلًا بِالْجَمِيعِ.', 'Ahlan bi-l-jamīʿ.', 'Everyone is welcome.'),
    ]
  ),
  request(
    'SCR-PAL-12',
    'Palace',
    38,
    'letter',
    'ubur',
    0,
    'Years after the rain',
    'Faris',
    'Faris once opened the gate for a traveller carrying a bundle of papers under his coat. He still wonders whether the pages survived.',
    line(
      'هَلْ تَظُنُّ أَنَّهُ يَذْكُرُنِي؟',
      'Hal taẓunnu annahu yadhkurunī?',
      'Do you think he remembers me?'
    ),
    path(
      3,
      'share',
      line('بِمَ تُذَكِّرُهُ؟', 'Bima tudhakkiruh?', 'What will you remind him of?'),
      line('بِلَيْلَةِ الْمَطَرِ.', 'Bi-laylati l-maṭar.', 'The rainy night.'),
      line(
        'أَنَا فَارِسٌ، فَتَحْتُ لَكَ الْبَابَ تِلْكَ اللَّيْلَةَ.',
        'Anā Fārisun, fataḥtu laka l-bāba tilka l-laylah.',
        'I’m Faris. I opened the gate for you that night.'
      ),
      line(
        'لَعَلَّهُ يَذْكُرُ الْبَابَ.',
        'Laʿallahu yadhkuru l-bāb.',
        'Perhaps he remembers the gate.'
      ),
      'A sketch of the old arch travels with the letter. The gatekeeper has finally put his name to the memory.'
    ),
    path(
      4,
      'trade',
      line(
        'مَاذَا تُرِيدُ أَنْ تَعْرِفَ؟',
        'Mādhā turīdu an taʿrif?',
        'What would you like to know?'
      ),
      line('مَصِيرَ تِلْكَ الْأَوْرَاقِ.', 'Maṣīra tilka l-awrāq.', 'What became of those papers.'),
      line(
        'هَلْ سَلِمَتْ أَوْرَاقُكَ مِنَ الْمَطَرِ؟',
        'Hal salimat awrāquka mina l-maṭar?',
        'Did your papers survive the rain?'
      ),
      line(
        'طَالَمَا تَسَاءَلْتُ عَنْهَا.',
        'Ṭālamā tasāʾaltu ʿanhā.',
        'I’ve often wondered about them.'
      ),
      'A dry envelope for a reply rests inside. There’s space in the archive for the traveller’s side of the story.'
    ),
    again(
      26,
      6,
      'An archivist meets a visitor with an old question. Ask what he wants to know.',
      line(
        'لِي سُؤَالٌ مُنْذُ سَنَوَاتٍ.',
        'Lī suʾālun mundhu sanawāt.',
        'I’ve had a question for years.'
      ),
      1,
      'Let the visitor choose the subject.'
    ),
    [
      line('لَعَلَّكَ بِخَيْرٍ.', 'Laʿallaka bi-khayr.', 'I hope you’re well.'),
      line(
        'تَحِيَّاتِي مِنْ عِنْدِ الْبَابِ.',
        'Taḥiyyātī min ʿindi l-bāb.',
        'Greetings from the gate.'
      ),
    ]
  ),
];
