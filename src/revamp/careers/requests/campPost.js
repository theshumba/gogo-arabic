import { request, path, line, again } from './form.js';
export const campPost = [
  request(
    'SCR-CMP-01',
    'Camp',
    11,
    'letter',
    'bayt',
    0,
    'A visit instead of a move',
    'Nuh',
    'His cousin has found him a room in town. Nuh has decided to stay with the camp. He has crossed out every sentence that begins “Your town is too…”',
    line(
      'أُحِبُّ زِيَارَةَ الْمَدِينَةِ وَلَا أُرِيدُ السَّكَنَ فِيهَا.',
      'Uḥibbu ziyārata l-madīnati wa-lā urīdu s-sakana fīhā.',
      'I like visiting town. I don’t want to live there.'
    ),
    path(
      2,
      'trade',
      line('مَا الَّذِي يُبْقِيكَ هُنَا؟', 'Mā lladhī yubqīka hunā?', 'What keeps you here?'),
      line(
        'عَمَلِي مَعَ أَهْلِي فِي الْمَرْعَى.',
        'ʿAmalī maʿa ahlī fi l-marʿā.',
        'My work with my family in the pasture.'
      ),
      line(
        'سَأَبْقَى هُنَا لِأَعْمَلَ مَعَ أَهْلِي.',
        'Sa-abqā hunā li-aʿmala maʿa ahlī.',
        'I’ll stay here to work with my family.'
      ),
      line(
        'لَمْ نَقُلْ شَيْئًا يُزْعِجُهُ.',
        'Lam naqul shayʾan yuzʿijuh.',
        'We haven’t said anything to upset him.'
      ),
      'The message explains the decision in terms of home. Nuh adds a pressed leaf from the pasture.'
    ),
    path(
      3,
      'share',
      line(
        'أَتَعْرِضُ عَلَيْهِ زِيَارَةً قَصِيرَةً؟',
        'A-taʿriḍu ʿalayhi ziyāratan qaṣīra?',
        'Would you suggest a short visit?'
      ),
      line('لَيْلَتَيْنِ فِي الصَّيْفِ.', 'Laylatayni fi ṣ-ṣayf.', 'Two nights in summer.'),
      line(
        'سَأَزُورُكَ لَيْلَتَيْنِ وَأَعُودُ إِلَى الْمُخَيَّمِ.',
        'Sa-azūruka laylatayni wa-aʿūdu ila l-mukhayyam.',
        'I’ll visit you for two nights and return to camp.'
      ),
      line(
        'سَنَشْرَبُ الشَّايَ عِنْدَ النَّهْرِ.',
        'Sanashrabu sh-shāya ʿinda n-nahr.',
        'We’ll drink tea by the river.'
      ),
      'The guide puts two nights in town on the summer route. The camp is still home.'
    ),
    again(
      32,
      4,
      'A guide cannot join a traveller for a month. Suggest a shorter visit.',
      line(
        'لَيْسَ عِنْدِي شَهْرٌ كَامِلٌ.',
        'Laysa ʿindī shahrun kāmil.',
        'I haven’t got a whole month.'
      ),
      1,
      'A short visit gives the traveller another option.'
    ),
    [
      line(
        'شُكْرًا لِأَنَّكَ فَكَّرْتَ فِيَّ.',
        'Shukran li-annaka fakkarta fiyya.',
        'Thank you for thinking of me.'
      ),
      line('أُحِبُّ زِيَارَتَكَ.', 'Uḥibbu ziyāratak.', 'I love visiting you.'),
    ]
  ),
  request(
    'SCR-CMP-02',
    'Camp',
    11,
    'letter',
    'jamal',
    0,
    'The camel who answers twice',
    'Aziza',
    'A missing camel answers to its owner’s call with two low sounds. The camp keeper asks you to prepare a note for whoever finds it.',
    line(
      'جَمَلِي يَعْرِفُ صَوْتِي. كَيْفَ يَعْرِفُهُ غَيْرِي؟',
      'Jamalī yaʿrifu ṣawtī. Kayfa yaʿrifuhu ghayrī?',
      'My camel knows my voice. How will anyone else recognise him?'
    ),
    path(
      4,
      'trade',
      line(
        'مَاذَا يَفْعَلُ حِينَ تُنَادِينَهُ؟',
        'Mādhā yafʿalu ḥīna tunādīnah?',
        'What does he do when you call him?'
      ),
      line('يُجِيبُنِي مَرَّتَيْنِ.', 'Yujībunī marratayn.', 'He answers me twice.'),
      line(
        'جَمَلُ عَزِيزَةَ يُجِيبُهَا مَرَّتَيْنِ.',
        'Jamalu ʿAzīzata yujībuhā marratayn.',
        'Aziza’s camel answers her twice.'
      ),
      line('وَيُحِبُّ التَّمْرَ.', 'Wa-yuḥibbu t-tamr.', 'And he loves dates.'),
      'Aziza adds a small picture of dates beside the two marks for the calls.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا يُحِبُّ أَنْ يَأْكُلَ؟',
        'Mādhā yuḥibbu an yaʾkul?',
        'What does he like to eat?'
      ),
      line(
        'يُحِبُّ التَّمْرَ الَّذِي أَحْمِلُهُ.',
        'Yuḥibbu t-tamra lladhī aḥmiluh.',
        'He likes the dates I carry.'
      ),
      line(
        'جَمَلُ عَزِيزَةَ يُحِبُّ التَّمْرَ.',
        'Jamalu ʿAzīzata yuḥibbu t-tamr.',
        'Aziza’s camel likes dates.'
      ),
      line(
        'اُذْكُرْ أَنَّهُ يُجِيبُنِي مَرَّتَيْنِ.',
        'Udhkur annahu yujībunī marratayn.',
        'Mention that he answers me twice.'
      ),
      'The keeper adds two short marks for the call below Aziza’s name.'
    ),
    again(
      12,
      2,
      'A stable hand wants to know a horse’s favourite food. Ask his owner.',
      line(
        'مَاذَا أَضَعُ فِي السَّلَّةِ؟',
        'Mādhā aḍaʿu fi s-salla?',
        'What shall I put in the basket?'
      ),
      1,
      'The question about eating can refer to a horse just as easily.'
    ),
    [
      line(
        'أَخْبِرُوا أَمِينَ الْمُخَيَّمِ.',
        'Akhbirū amīna l-mukhayyam.',
        'Tell the camp keeper.'
      ),
      line(
        'نَنْتَظِرُ خَبَرًا عَنْهُ.',
        'Nantaẓiru khabaran ʿanh.',
        'We’re waiting for news of him.'
      ),
    ]
  ),
  request(
    'SCR-CMP-03',
    'Camp',
    10,
    'letter',
    'ittifaq',
    0,
    'The first note between camps',
    'Rafi',
    'Both camps have avoided the well meeting since the argument. Someone has to write first. Rafi sets down two empty water jars.',
    line(
      'مَنْ يَكْتُبُ أَوَّلًا يُحْرَجُ. وَمَنْ يَنْتَظِرُ يَعْطَشُ.',
      'Man yaktubu awwalan yuḥraj. Wa-man yantaẓiru yaʿṭash.',
      'Whoever writes first is embarrassed. Whoever waits goes thirsty.'
    ),
    path(
      2,
      'trade',
      line('مَا حَاجَتُنَا الْمُشْتَرَكَةُ؟', 'Mā ḥājatunā l-mushtaraka?', 'What do we both need?'),
      line(
        'مَاءُ الْبِئْرِ فِي الصَّبَاحِ.',
        'Māʾu l-biʾri fi ṣ-ṣabāḥ.',
        'Water from the well in the morning.'
      ),
      line(
        'نَحْتَاجُ جَمِيعًا إِلَى مَاءِ الْبِئْرِ.',
        'Naḥtāju jamīʿan ilā māʾi l-biʾr.',
        'We all need the water from the well.'
      ),
      line(
        'هَذِهِ بِدَايَةٌ نَتَّفِقُ عَلَيْهَا.',
        'Hādhihi bidāyatun nattafiqu ʿalayhā.',
        'That’s an opening we agree on.'
      ),
      'Rafi sends the first line without the old list of grievances.'
    ),
    path(
      6,
      'share',
      line(
        'هَلْ نَدْعُوهُمْ إِلَى الشَّايِ؟',
        'Hal nadʿūhum ila sh-shāy?',
        'Shall we invite them to tea?'
      ),
      line(
        'عِنْدَ الشَّجَرَةِ بَيْنَ الْمُخَيَّمَيْنِ.',
        'ʿInda sh-shajarati bayna l-mukhayyamayn.',
        'By the tree between the camps.'
      ),
      line(
        'لِنَتَحَدَّثْ عَنِ الْبِئْرِ عِنْدَ الشَّجَرَةِ.',
        'Li-nataḥaddath ʿani l-biʾri ʿinda sh-shajara.',
        'Let’s talk about the well by the tree.'
      ),
      line('سَأَحْمِلُ أَنَا الشَّايَ.', 'Sa-aḥmilu anā sh-shāy.', 'I’ll bring the tea myself.'),
      'The host sends two cups with the invitation, one for each camp.'
    ),
    again(
      3,
      4,
      'A host has extra places at the tea table. Suggest inviting the visitors.',
      line('لَدَيْنَا أَكْوَابٌ كَافِيَةٌ.', 'Ladaynā akwābun kāfiya.', 'We have enough cups.'),
      1,
      'The invitation offers a meeting over tea.'
    ),
    [
      line('نَنْتَظِرُ اقْتِرَاحَكُمْ.', 'Nantaẓiru iqtirāḥakum.', 'We await your suggestion.'),
      line(
        'سَلَامُنَا لِأَهْلِ الْمُخَيَّمِ.',
        'Salāmunā li-ahli l-mukhayyam.',
        'Our greetings to everyone in camp.'
      ),
    ]
  ),
  request(
    'SCR-CMP-04',
    'Camp',
    23,
    'letter',
    'dayf',
    0,
    'Three days as a guest',
    'The traveller',
    'A traveller spent three nights in camp. His hosts never asked his name. He sits holding the pen above the line for a signature.',
    line(
      'أَكْرَمُونِي ثَلَاثَةَ أَيَّامٍ وَلَمْ يَسْأَلُونِي عَنِ اسْمِي.',
      'Akramūnī thalāthata ayyāmin wa-lam yasʾalūnī ʿani smī.',
      'They looked after me for three days without asking my name.'
    ),
    path(
      2,
      'trade',
      line('مَاذَا كَانُوا يُنَادُونَكَ؟', 'Mādhā kānū yunādūnak?', 'What did they call you?'),
      line('يَا ضَيْفَنَا.', 'Yā ḍayfanā.', 'Our guest.'),
      line(
        'يَشْكُرُكُمْ ضَيْفُكُمْ عَلَى ثَلَاثَةِ أَيَّامٍ كَرِيمَةٍ.',
        'Yashkurukum ḍayfukum ʿalā thalāthati ayyāmin karīma.',
        'Your guest thanks you for three generous days.'
      ),
      line(
        'سَيَعْرِفُونَنِي مِنْ هَذِهِ الْكَلِمَةِ.',
        'Sayaʿrifūnanī min hādhihi l-kalima.',
        'They’ll know me by that word.'
      ),
      'The signature says “your guest”. A small cup drawn beside it is the one he used.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تَرْغَبُ فِي ذِكْرِ اسْمِكَ الْآنَ؟',
        'Hal targhabu fī dhikri smika l-ān?',
        'Would you like to give your name now?'
      ),
      line('نَعَمْ، اِسْمِي عَادِلٌ.', 'Naʿam, ismī ʿĀdil.', 'Yes, my name is Adil.'),
      line(
        'أَنَا عَادِلٌ، ضَيْفُكُمْ مُنْذُ ثَلَاثَةِ أَيَّامٍ.',
        'Anā ʿĀdilun, ḍayfukum mundhu thalāthati ayyām.',
        'I’m Adil, your guest for the past three days.'
      ),
      line(
        'سَأَضَعُ اسْمِي بَعْدَ الشُّكْرِ.',
        'Sa-aḍaʿu smī baʿda sh-shukr.',
        'I’ll put my name after the thanks.'
      ),
      'The host carries a sealed letter with the traveller’s name inside.'
    ),
    again(
      3,
      4,
      'A visitor has left a thank-you card unsigned. Ask if he wants to add his name.',
      line(
        'تَرَكْتُ هَذَا السَّطْرَ فَارِغًا.',
        'Taraktu hādhā s-saṭra fārighan.',
        'I left this line blank.'
      ),
      1,
      'The choice of giving a name stays with the guest.'
    ),
    [
      line('شُكْرًا لِكَرَمِكُمْ.', 'Shukran li-karamikum.', 'Thank you for your kindness.'),
      line(
        'أَشْكُرُكُمْ عَلَى حُسْنِ الضِّيَافَةِ.',
        'Ashkurukum ʿalā ḥusni ḍ-ḍiyāfa.',
        'Thank you for your hospitality.'
      ),
    ]
  ),
  request(
    'SCR-CMP-05',
    'Camp',
    23,
    'letter',
    'masmu',
    0,
    'A line only he knows',
    'Suad',
    'News at the well is read to everyone. Suad wants one line for her son alone. She remembers two cups from his childhood.',
    line(
      'سَيَسْمَعُ الْجَمِيعُ رِسَالَتِي. أُرِيدُ سَطْرًا يَفْهَمُهُ ابْنِي وَحْدَهُ.',
      'Sayasmaʿu l-jamīʿu risālatī. Urīdu saṭran yafhamuhu bnī waḥdah.',
      'Everyone will hear my letter. I want one line only my son understands.'
    ),
    path(
      2,
      'trade',
      line('أَيَّ كُوبٍ كَانَ يَخْتَارُ؟', 'Ayya kūbin kāna yakhtār?', 'Which cup did he choose?'),
      line(
        'الْأَزْرَقَ كُلَّمَا أَرَادَ زِيَارَةَ جَدَّتِهِ.',
        'Al-azraqa kullamā arāda ziyārata jaddatih.',
        'The blue one whenever he wanted to visit his grandmother.'
      ),
      line(
        'الْكُوبُ الْأَزْرَقُ عَلَى الرَّفِّ.',
        'Al-kūbu l-azraqu ʿala r-raff.',
        'The blue cup is on the shelf.'
      ),
      line(
        'هُوَ يَعْرِفُ مَعْنَى ذَلِكَ.',
        'Huwa yaʿrifu maʿnā dhālik.',
        'He knows what that means.'
      ),
      'The words about the cup go on the public sheet. The reason stays with Suad.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا كَانَ يَضَعُ فِي الْكُوبِ؟',
        'Mādhā kāna yaḍaʿu fi l-kūb?',
        'What did he put in the cup?'
      ),
      line(
        'تَمْرَتَيْنِ، وَاحِدَةً لِي وَأُخْرَى لَهُ.',
        'Tamratayni, wāḥidatan lī wa-ukhrā lah.',
        'Two dates, one for me and one for him.'
      ),
      line(
        'تَرَكْتُ لَكَ تَمْرَتَيْنِ فِي الْكُوبِ.',
        'Taraktu laka tamratayni fi l-kūb.',
        'I’ve left two dates for you in the cup.'
      ),
      line(
        'سَيَبْتَسِمُ حِينَ يَسْمَعُهَا.',
        'Sayabtasimu ḥīna yasmaʿuhā.',
        'He’ll smile when he hears it.'
      ),
      'The reader rehearses the line without explaining it. Only Suad knows why there are two dates.'
    ),
    again(
      3,
      1,
      'A host has found something in a guest’s cup. Ask what he used to put in it.',
      line('لَا أَعْرِفُ عَادَتَهُ.', 'Lā aʿrifu ʿādatah.', 'I don’t know his habit.'),
      1,
      'Ask what was inside the cup.'
    ),
    [
      line('أَنَا بِخَيْرٍ يَا بُنَيَّ.', 'Anā bi-khayrin yā bunayy.', 'I’m well, my son.'),
      line('أُمُّكَ تَذْكُرُكَ.', 'Ummuka tadhkuruk.', 'Your mother thinks of you.'),
    ]
  ),
  request(
    'SCR-CMP-06',
    'Camp',
    35,
    'letter',
    'hisab',
    0,
    'What the traveller owes',
    'Harun',
    'Harun lists a meal, a blanket and the morning someone walked beside him after bad news. There is no price for the last entry.',
    line(
      'أَسْتَطِيعُ أَنْ أَدْفَعَ ثَمَنَ الطَّعَامِ. كَيْفَ أَدْفَعُ ثَمَنَ الصُّحْبَةِ؟',
      'Astaṭīʿu an adfaʿa thamana ṭ-ṭaʿām. Kayfa adfaʿu thamana ṣ-ṣuḥba?',
      'I can pay for the food. How do I pay for the company?'
    ),
    path(
      2,
      'trade',
      line(
        'مَا الَّذِي لَهُ ثَمَنٌ مُحَدَّدٌ؟',
        'Mā lladhī lahu thamanun muḥaddad?',
        'What has a set price?'
      ),
      line(
        'الطَّعَامُ وَالْبَطَّانِيَّةُ فَقَطْ.',
        'Aṭ-ṭaʿāmu wa-l-baṭṭāniyya faqaṭ.',
        'Just the food and blanket.'
      ),
      line(
        'أُسَدِّدُ ثَمَنَ الطَّعَامِ وَالْبَطَّانِيَّةِ.',
        'Usaddidu thamana ṭ-ṭaʿāmi wa-l-baṭṭāniyya.',
        'I’ll pay for the food and blanket.'
      ),
      line(
        'وَأَشْكُرُهُ فِي رِسَالَةٍ أُخْرَى.',
        'Wa-ashkuruhu fī risālatin ukhrā.',
        'I’ll thank him in a separate letter.'
      ),
      'The clerk puts the two priced items on one slip and finds another sheet for the thanks.'
    ),
    path(
      3,
      'share',
      line('مَاذَا فَعَلَ رَفِيقُكَ؟', 'Mādhā faʿala rafīquk?', 'What did your companion do?'),
      line(
        'مَشَى مَعِي حَتَّى هَدَأْتُ.',
        'Mashā maʿī ḥattā hadaʾt.',
        'He walked with me until I felt calmer.'
      ),
      line(
        'شُكْرًا لِأَنَّكَ مَشَيْتَ مَعِي ذَلِكَ الصَّبَاحَ.',
        'Shukran li-annaka mashayta maʿī dhālika ṣ-ṣabāḥ.',
        'Thank you for walking with me that morning.'
      ),
      line('لَا أَضَعُ رَقَمًا هُنَا.', 'Lā aḍaʿu raqaman hunā.', 'I won’t put a number here.'),
      'The guide takes a personal note. The meal and blanket stay in the account book.'
    ),
    again(
      32,
      4,
      'A guide is describing a companion who helped during a delay. Ask about his actions.',
      line('سَاعَدَنِي رَفِيقِي.', 'Sāʿadanī rafīqī.', 'My companion helped me.'),
      1,
      'The question invites the story of what the companion did.'
    ),
    [
      line('لَنْ أَنْسَى صُحْبَتَكَ.', 'Lan ansā ṣuḥbatak.', 'I won’t forget your company.'),
      line(
        'أَتَمَنَّى أَنْ أَرُدَّ الْجَمِيلَ.',
        'Atamannā an arudda l-jamīl.',
        'I hope to return the kindness.'
      ),
    ]
  ),
  request(
    'SCR-CMP-07',
    'Camp',
    40,
    'letter',
    'tahdhir',
    0,
    'The taste at the first well',
    'Suad',
    'The well keeper asks for a warning to the next camp. She wants an observation, a date and a person to contact while the water is checked.',
    line(
      'تَغَيَّرَ طَعْمُ الْمَاءِ. لَا نَعْرِفُ السَّبَبَ بَعْدُ.',
      'Taghayyara ṭaʿmu l-māʾ. Lā naʿrifu s-sababa baʿd.',
      'The taste of the water changed. We don’t yet know why.'
    ),
    path(
      4,
      'trade',
      line(
        'مَتَى لَاحَظْتُمُ التَّغَيُّرَ؟',
        'Matā lāḥaẓtumu t-taghayyur?',
        'When did you notice the change?'
      ),
      line(
        'مُنْذُ أَمْسِ، وَالْمَرَارَةُ شَدِيدَةٌ.',
        'Mundhu amsi, wa-l-marāratu shadīda.',
        'Since yesterday. It’s very bitter.'
      ),
      line(
        'مَاءُ الْبِئْرِ شَدِيدُ الْمَرَارَةِ مُنْذُ أَمْسِ.',
        'Māʾu l-biʾri shadīdu l-marārati mundhu ams.',
        'The well water has been very bitter since yesterday.'
      ),
      line(
        'سَأَكْتُبُ اسْمَ الْمَسْؤُولِ.',
        'Sa-aktubu sma l-masʾūl.',
        'I’ll write the name of the person in charge.'
      ),
      'The report is dated and signed. The keeper leaves the cause blank pending inspection.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ يُرَاجِعُ خَبَرَ الْبِئْرِ؟',
        'Man yurājiʿu khabara l-biʾr?',
        'Who is checking the report about the well?'
      ),
      line(
        'أَمِينُ الْمَاءِ، وَقَدْ طَلَبَ فَحْصًا.',
        'Amīnu l-māʾi, wa-qad ṭalaba faḥṣan.',
        'The water steward. He’s requested an inspection.'
      ),
      line(
        'أَبْلَغْنَا أَمِينَ الْمَاءِ بِمَرَارَةِ الْمَاءِ أَمْسِ.',
        'Ablaghnā amīna l-māʾi bi-marārati l-māʾi ams.',
        'We told the water steward about the bitter water yesterday.'
      ),
      line(
        'سَنُرْسِلُ نَتِيجَةَ الْفَحْصِ.',
        'Sanursilu natījata l-faḥṣ.',
        'We’ll send the inspection result.'
      ),
      'The next camp gets the steward’s name and a place to collect his update.'
    ),
    again(
      10,
      2,
      'The irrigator is dating a report about a change in the channel. Ask the witnesses when it happened.',
      line('لَاحَظْنَا شَيْئًا جَدِيدًا.', 'Lāḥaẓnā shayʾan jadīdan.', 'We noticed something new.'),
      0,
      'The time question lets the team date the report.'
    ),
    [
      line(
        'نَنْتَظِرُ نَتِيجَةَ الْفَحْصِ.',
        'Nantaẓiru natījata l-faḥṣ.',
        'We await the inspection result.'
      ),
      line('رَاجِعُوا أَمِينَ الْمَاءِ.', 'Rājiʿū amīna l-māʾ.', 'Check with the water steward.'),
    ]
  ),
  request(
    'SCR-CMP-08',
    'Camp',
    32,
    'letter',
    'murshid',
    0,
    'Mahdi’s apprentice',
    'Fahd',
    'Fahd wants to be a guide. He points to the tent where he took a wrong turn on his way to ask you for this letter.',
    line(
      'أَحْلُمُ بِأَنْ أُصْبِحَ مُرْشِدًا مِثْلَ مَهْدِيٍّ. وَأَضَلُّ الطَّرِيقَ كَثِيرًا.',
      'Aḥlumu bi-an uṣbiḥa murshidan mithla Mahdī. Wa-aḍillu ṭ-ṭarīqa kathīran.',
      'I dream of becoming a guide like Mahdi. And I often lose my way.'
    ),
    path(
      2,
      'trade',
      line(
        'مَا أَصْعَبُ شَيْءٍ عَلَيْكَ؟',
        'Mā aṣʿabu shayʾin ʿalayk?',
        'What’s the hardest thing for you?'
      ),
      line(
        'تَذَكُّرُ الطَّرِيقِ عِنْدَ الرُّجُوعِ.',
        'Tadhakkuru ṭ-ṭarīqi ʿinda r-rujūʿ.',
        'Remembering the way back.'
      ),
      line(
        'أَضِلُّ الطَّرِيقَ عِنْدَ الْعَوْدَةِ، فَهَلْ تُعَلِّمُنِي؟',
        'Aḍillu ṭ-ṭarīqa ʿinda l-ʿawdati, fa-hal tuʿallimunī?',
        'I get lost on the way back. Will you teach me?'
      ),
      line(
        'سَيَعْرِفُ مِنْ أَيْنَ يَبْدَأُ.',
        'Sayaʿrifu min ayna yabdaʾ.',
        'He’ll know where to start.'
      ),
      'Mahdi’s first exercise is waiting on the back of the letter, a route to read in both directions.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا تَفْعَلُ إِذَا ضَلَلْتَ الطَّرِيقَ؟',
        'Mādhā tafʿalu idhā ḍalalta ṭ-ṭarīq?',
        'What do you do if you lose your way?'
      ),
      line('أَطْلُبُ الْمُسَاعَدَةَ.', 'Aṭlubu l-musāʿada.', 'I ask for help.'),
      line(
        'أَضِلُّ أَحْيَانًا وَأَطْلُبُ مُسَاعَدَتَكَ.',
        'Aḍillu aḥyānan wa-aṭlubu musāʿadatak.',
        'I sometimes get lost and I ask for your help.'
      ),
      line(
        'سَأَرْسُمُ مَوْضِعَ الْخَيْمَةِ.',
        'Sa-arsumu mawḍiʿa l-khayma.',
        'I’ll draw the spot where the tent is.'
      ),
      'The teacher marks the turn that confused Fahd. He can show it to Mahdi on a short walk.'
    ),
    again(
      24,
      4,
      'A teacher is planning a pupil’s first lesson. Ask where he struggles.',
      line(
        'أُرِيدُ دَرْسًا يُفِيدُنِي.',
        'Urīdu darsan yufīdunī.',
        'I’d like a lesson that helps me.'
      ),
      0,
      'The question asks which part is hard.'
    ),
    [
      line(
        'أُرِيدُ أَنْ أَتَعَلَّمَ الْإِرْشَادَ.',
        'Urīdu an ataʿallama l-irshād.',
        'I want to learn to guide.'
      ),
      line('هَلْ أُرَافِقُكَ غَدًا؟', 'Hal urāfiquka ghadan?', 'May I go with you tomorrow?'),
    ]
  ),
  request(
    'SCR-CMP-09',
    'Camp',
    33,
    'letter',
    'unwan',
    0,
    'The man with the blue thread',
    'Sami',
    'Sami has lost a customer’s address. The customer repairs bags in the market and always carries the same blue thread. The courier offers to ask at the stalls.',
    line(
      'أَذْكُرُ الرَّجُلَ وَلَا أَذْكُرُ عُنْوَانَهُ.',
      'Adhkuru r-rajula wa-lā adhkuru ʿunwānah.',
      'I remember the man but not his address.'
    ),
    path(
      2,
      'trade',
      line('بِمَ يَعْرِفُهُ التُّجَّارُ؟', 'Bi-ma yaʿrifuhu t-tujjār?', 'How do traders know him?'),
      line(
        'بِخَيْطِهِ الْأَزْرَقِ الْمَشْهُورِ.',
        'Bi-khayṭihi l-azraqi l-mashhūr.',
        'By his famous blue thread.'
      ),
      line(
        'إِلَى مُصْلِحِ الْحَقَائِبِ صَاحِبِ الْخَيْطِ الْأَزْرَقِ.',
        'Ilā muṣliḥi l-ḥaqāʾibi ṣāḥibi l-khayṭi l-azraq.',
        'To the bag repairer with the blue thread.'
      ),
      line(
        'لَنْ يَخْتَلِطَ عَلَيْهِمْ أَمْرُهُ.',
        'Lan yakhtaliṭa ʿalayhim amruh.',
        'They won’t mistake him.'
      ),
      'A blue strand holds the envelope closed. The courier can ask about the repairer without opening the letter.'
    ),
    path(
      3,
      'share',
      line(
        'أَيْنَ رَأَيْتَهُ آخِرَ مَرَّةٍ؟',
        'Ayna raʾaytahu ākhira marra?',
        'Where did you last see him?'
      ),
      line('فِي دُكَّانِ الْخَيَّاطِ.', 'Fī dukkāni l-khayyāṭ.', 'In the tailor’s shop.'),
      line(
        'يُرْجَى سُؤَالُ الْخَيَّاطِ عَنْ مُصْلِحِ الْحَقَائِبِ.',
        'Yurjā suʾālu l-khayyāṭi ʿan muṣliḥi l-ḥaqāʾib.',
        'Please ask the tailor for the bag repairer.'
      ),
      line(
        'هُمَا يَعْمَلَانِ مَعًا أَحْيَانًا.',
        'Humā yaʿmalāni maʿan aḥyānan.',
        'They sometimes work together.'
      ),
      'The tailor agrees to keep the sealed note for his colleague.'
    ),
    again(
      17,
      4,
      'A tailor is trying to locate a missing roll of cloth. Ask for its last known location.',
      line(
        'كَانَ عِنْدِي قُمَاشٌ أَزْرَقُ.',
        'Kāna ʿindī qumāshun azraq.',
        'I had some blue cloth.'
      ),
      1,
      'The masculine pronoun can refer to cloth as well as a person.'
    ),
    [
      line(
        'بِلُطْفِكُمْ، سَلِّمُوهَا لَهُ.',
        'Bi-luṭfikum, sallimūhā lah.',
        'Kindly pass it to him.'
      ),
      line(
        'شُكْرًا لِمَنْ يُوَصِّلُهَا.',
        'Shukran li-man yuwaṣṣiluhā.',
        'Thank you to whoever delivers it.'
      ),
    ]
  ),
  request(
    'SCR-CMP-10',
    'Camp',
    16,
    'letter',
    'nawl',
    0,
    'One empty stool',
    'Haniya',
    'A neighbour moved away and took her shuttle. Every morning someone still sets a stool beside the loom. Nobody wants to beg her to come back.',
    line(
      'مَكَانُهَا خَالٍ وَلَا نُرِيدُ أَنْ نُحْرِجَهَا.',
      'Makānuhā khālin wa-lā nurīdu an nuḥrijahā.',
      'Her place is empty. We don’t want to embarrass her.'
    ),
    path(
      2,
      'trade',
      line('مَاذَا تَرَكْتُمْ لَهَا؟', 'Mādhā taraktum lahā?', 'What have you left for her?'),
      line(
        'مَقْعَدَهَا إِلَى جَانِبِ النَّوْلِ.',
        'Maqʿadahā ilā jānibi n-nawl.',
        'Her seat beside the loom.'
      ),
      line(
        'مَقْعَدُكِ بِجَانِبِ النَّوْلِ مَا زَالَ هُنَا.',
        'Maqʿaduki bi-jānibi n-nawli mā zāla hunā.',
        'Your seat beside the loom is still here.'
      ),
      line(
        'سَأَرْبِطُ الرِّسَالَةَ بِخَيْطٍ مِنْ عَمَلِنَا.',
        'Sa-arbiṭu r-risālata bi-khayṭin min ʿamalinā.',
        'I’ll tie the letter with thread from our work.'
      ),
      'A gold thread goes with the note. The stool stays beside the loom.'
    ),
    path(
      6,
      'share',
      line(
        'هَلْ نَدْعُوهَا لِزِيَارَةٍ فَقَطْ؟',
        'Hal nadʿūhā li-ziyāratin faqaṭ?',
        'Shall we just invite her to visit?'
      ),
      line(
        'نَعَمْ، يَوْمَ نُتِمُّ الْبِسَاطَ.',
        'Naʿam, yawma nutimmu l-bisāṭ.',
        'Yes, the day we finish the rug.'
      ),
      line(
        'يَسُرُّنَا أَنْ تَزُورِينَا حِينَ يَكْتَمِلُ الْبِسَاطُ.',
        'Yasurrunā an tazūrīnā ḥīna yaktamilu l-bisāṭ.',
        'We’d love you to visit when the rug is finished.'
      ),
      line(
        'سَأُعِدُّ لَهَا شَايَهَا الْمُفَضَّلَ.',
        'Sa-uʿiddu lahā shāyahā l-mufaḍḍal.',
        'I’ll make her favourite tea.'
      ),
      'The tea host puts a little striped cup aside. No work is expected of the guest.'
    ),
    again(
      3,
      1,
      'A regular helper has retired. Invite her back as a guest.',
      line('نَرْغَبُ فِي رُؤْيَتِهَا.', 'Narghabu fī ruʾyatihā.', 'We’d like to see her.'),
      1,
      'The word “just” keeps the visit free of obligations.'
    ),
    [
      line('نَشْتَاقُ إِلَى حَدِيثِكِ.', 'Nashtāqu ilā ḥadīthik.', 'We miss talking with you.'),
      line(
        'اُكْتُبِي حِينَ يَسْمَحُ وَقْتُكِ.',
        'Uktubī ḥīna yasmaḥu waqtuk.',
        'Write when you have time.'
      ),
    ]
  ),
  request(
    'SCR-CMP-11',
    'Camp',
    33,
    'road',
    'dhakira',
    0,
    'Nine days to remember',
    'Mahdi',
    'A messenger who does not read has to repeat the news nine days from now. Mahdi asks for a line short enough to keep in mind.',
    line(
      'هَلْ نَجْعَلُهَا ثَلَاثَ كَلِمَاتٍ؟',
      'Hal najʿaluhā thalātha kalimāt?',
      'Can we make it three words?'
    ),
    path(
      2,
      'trade',
      line('أَيْنَ وَمَتَى نَلْتَقِي؟', 'Ayna wa-matā naltaqī?', 'Where and when do we meet?'),
      line('عِنْدَ الْبِئْرِ ظُهْرًا.', 'ʿInda l-biʾri ẓuhran.', 'By the well at noon.'),
      line(
        'مَوْعِدُنَا الْبِئْرُ ظُهْرًا.',
        'Mawʿidunā l-biʾru ẓuhran.',
        'Our meeting place is the well at noon.'
      ),
      line('ثَلَاثُ كَلِمَاتٍ فَقَطْ.', 'Thalāthu kalimātin faqaṭ.', 'Just three words.'),
      'Three dots mark three beats on the page. The messenger repeats the phrase without looking.'
    ),
    path(
      3,
      'share',
      line(
        'أَيَّ كَلِمَةٍ يَذْكُرُهَا أَوَّلًا؟',
        'Ayya kalimatin yadhkuruhā awwalan?',
        'Which word does he remember first?'
      ),
      line('الظُّهْرَ، ثُمَّ الْبِئْرَ.', 'Aẓ-ẓuhra, thumma l-biʾr.', 'Noon and then the well.'),
      line('ظُهْرًا عِنْدَ الْبِئْرِ.', 'Ẓuhran ʿinda l-biʾr.', 'At noon by the well.'),
      line('يَسْهُلُ حِفْظُهَا هَكَذَا.', 'Yashulu ḥifẓuhā hākadhā.', 'That’s easy to remember.'),
      'The guide begins with the time. The messenger repeats the three words back in the same order.'
    ),
    again(
      32,
      7,
      'Two walkers have agreed to meet again. Ask for both details.',
      line('سَنَجْتَمِعُ مَرَّةً أُخْرَى.', 'Sanajtamiʿu marratan ukhrā.', 'We’ll meet again.'),
      0,
      'Where and when together make a complete appointment.'
    ),
    [
      line('ظُهْرًا.', 'Ẓuhran.', 'At noon.'),
      line('عِنْدَ الْبِئْرِ.', 'ʿInda l-biʾr.', 'By the well.'),
    ]
  ),
  request(
    'SCR-CMP-12',
    'Camp',
    31,
    'letter',
    'tasheeh',
    0,
    'Two tents away',
    'Qasim',
    'Qasim blamed the camel driver for a delay this morning. It was his own forgotten bag. He could walk two tents and apologise but cannot get the first words out.',
    line(
      'أَخْطَأْتُ فِي حَقِّهِ. أَعْرِفُ ذَلِكَ.',
      'Akhṭaʾtu fī ḥaqqih. Aʿrifu dhālik.',
      'I wronged him. I know that.'
    ),
    path(
      2,
      'trade',
      line('مَنْ نَسِيَ الْحَقِيبَةَ؟', 'Man nasiya l-ḥaqība?', 'Who forgot the bag?'),
      line('أَنَا، لَا هُوَ.', 'Anā, lā huw.', 'I did. He didn’t.'),
      line(
        'أَنَا نَسِيتُ الْحَقِيبَةَ وَظَلَمْتُكَ.',
        'Anā nasītu l-ḥaqībata wa-ẓalamtuk.',
        'I forgot the bag and I was unfair to you.'
      ),
      line(
        'سَأَقُولُهَا لَهُ بِنَفْسِي.',
        'Sa-aqūluhā lahu bi-nafsī.',
        'I’ll say it to him myself.'
      ),
      'Qasim takes the note just far enough to read it once before speaking.'
    ),
    path(
      6,
      'share',
      line(
        'هَلْ تَدْعُوهُ لِلْحَدِيثِ؟',
        'Hal tadʿūhu li-l-ḥadīth?',
        'Will you invite him to talk?'
      ),
      line('إِنْ قَبِلَ اعْتِذَارِي.', 'In qabila iʿtidhārī.', 'If he accepts my apology.'),
      line(
        'أَعْتَذِرُ عَنْ ظُلْمِي لَكَ هَذَا الصَّبَاحَ.',
        'Aʿtadhiru ʿan ẓulmī laka hādha ṣ-ṣabāḥ.',
        'I apologise for treating you unfairly this morning.'
      ),
      line(
        'سَأَنْتَظِرُهُ خَارِجَ خَيْمَتِي.',
        'Sa-antaẓiruhu khārija khaymatī.',
        'I’ll wait outside my tent.'
      ),
      'The host offers the driver a choice of visiting now or talking later.'
    ),
    again(
      3,
      4,
      'A host has heard only one side of an argument. Suggest hearing from the other person.',
      line(
        'لَمْ أَسْمَعْ مِنْهُ بَعْدُ.',
        'Lam asmaʿ minhu baʿd.',
        'I haven’t heard from him yet.'
      ),
      1,
      'An invitation leaves room for his answer.'
    ),
    [
      line('الْخَطَأُ خَطَئِي.', 'Al-khaṭaʾu khaṭaʾī.', 'It was my mistake.'),
      line(
        'أَرْجُو أَنْ تَسْمَحَ لِي بِالْكَلَامِ.',
        'Arjū an tasmaḥa lī bi-l-kalām.',
        'I hope you’ll let me speak.'
      ),
    ]
  ),
];
