import { request, path, line, again } from './form.js';
export const oasisPost = [
  request(
    'SCR-OAS-01',
    'Oasis',
    23,
    'letter',
    'ruju',
    0,
    'The empty hook',
    'Salim',
    'A boy has come to write to his older brother on the road. He points to the empty hook where his pencil case used to hang. He has taken the chair beside it every evening.',
    line(
      'أَخَذَ أَخِي مِقْلَمَتِي مَعَهُ. أُرِيدُ أَنْ تَرْجِعَ.',
      'Akhadha akhī miqlamatī maʿah. Urīdu an tarjiʿ.',
      'My brother took my pencil case with him. I want it to come back.'
    ),
    path(
      2,
      'trade',
      line(
        'مَاذَا نَطْلُبُ مِنْهُ أَنْ يُحْضِرَ؟',
        'Mādhā naṭlubu minhu an yuḥḍir?',
        'What shall we ask him to bring?'
      ),
      line(
        'مِقْلَمَتِي، وَلْيُحْضِرْهَا بِنَفْسِهِ.',
        'Miqlamatī, wa-l-yuḥḍirhā bi-nafsih.',
        'My pencil case. Let him bring it himself.'
      ),
      line(
        'أَحْضِرْ مِقْلَمَتِي مَعَكَ يَا أَخِي.',
        'Aḥḍir miqlamatī maʿaka yā akhī.',
        'Bring my pencil case with you, brother.'
      ),
      line('أُحِبُّ كَلِمَةَ «مَعَكَ».', 'Uḥibbu kalimata “maʿak”.', 'I like the word “with you”.'),
      'Salim underlines “with you” and draws the little hook in the corner.'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ تَنْتَظِرُ عِنْدَ الْبَابِ؟',
        'Man tantaẓiru ʿinda l-bāb?',
        'Who are you waiting for by the door?'
      ),
      line(
        'أَخِي طَبْعًا. عِنْدِي مِقْلَمَةٌ أُخْرَى.',
        'Akhī ṭabʿan. ʿIndī miqlamatun ukhrā.',
        'My brother of course. I have another pencil case.'
      ),
      line(
        'يَا أَخِي، نَنْتَظِرُ عَوْدَتَكَ.',
        'Yā akhī, nantaẓiru ʿawdatak.',
        'Brother, we’re waiting for you to come home.'
      ),
      line(
        'هَلْ أَرْسُمُ كُرْسِيَّهُ هُنَا؟',
        'Hal arsumu kursiyyahu hunā?',
        'Can I draw his chair here?'
      ),
      'The boy draws the empty seat. The courier lets the ink dry before folding the letter.'
    ),
    again(
      33,
      6,
      'A courier sees a man waiting in the doorway with a note. Ask about the person he expects.',
      line(
        'لَنْ أَبْرَحَ هَذَا الْمَكَانَ.',
        'Lan abraḥa hādha l-makān.',
        'I won’t leave this spot.'
      ),
      1,
      '“Who” allows the visitor to name someone.'
    ),
    [
      line('اِشْتَقْتُ إِلَيْكَ.', 'Ishtaqtu ilayk.', 'I miss you.'),
      line('مَتَى تَعُودُ؟', 'Matā taʿūd?', 'When are you coming home?'),
    ]
  ),
  request(
    'SCR-OAS-02',
    'Oasis',
    23,
    'letter',
    'risala',
    0,
    'The space after “why”',
    'Khadija',
    'Her son has stopped writing. Khadija wants to know why without making him feel he has to defend himself. Her first draft starts with three questions.',
    line(
      'لَا أُرِيدُ أَنْ أَلُومَهُ. لِمَاذَا لَمْ يَكْتُبْ مُنْذُ شَهْرٍ؟',
      'Lā urīdu an alūmah. Limādhā lam yaktub mundhu shahr?',
      'I don’t want to blame him. Why hasn’t he written for a month?'
    ),
    path(
      4,
      'trade',
      line(
        'مَا أَقَلُّ مَا يُطَمْئِنُكِ؟',
        'Mā aqallu mā yuṭamʾinuk?',
        'What’s the least that would put your mind at rest?'
      ),
      line(
        'سَطْرٌ وَاحِدٌ يَقُولُ فِيهِ إِنَّهُ بِخَيْرٍ.',
        'Saṭrun wāḥidun yaqūlu fīhi innahu bi-khayr.',
        'One line saying he’s well.'
      ),
      line(
        'يَكْفِينِي سَطْرٌ مِنْكَ يُطَمْئِنُنِي.',
        'Yakfīnī saṭrun minka yuṭamʾinunī.',
        'One line from you is enough to reassure me.'
      ),
      line(
        'لَا حَاجَةَ إِلَى السُّؤَالِ الْآخَرِ.',
        'Lā ḥājata ila s-suʾāli l-ākhar.',
        'There’s no need for the other question.'
      ),
      'Khadija slips in a small blank card. There’s room for one line and his name.'
    ),
    path(
      3,
      'share',
      line(
        'بِأَيِّ خَبَرٍ نَبْدَأُ؟',
        'Bi-ayyi khabarin nabdaʾ?',
        'What news shall we start with?'
      ),
      line(
        'خَبَزْتُ الْيَوْمَ خُبْزَهُ الْمُفَضَّلَ.',
        'Khabaztu l-yawma khubzahu l-mufaḍḍal.',
        'I baked his favourite bread today.'
      ),
      line(
        'تَذَكَّرْتُكَ وَأَنَا أَخْبِزُ الْيَوْمَ.',
        'Tadhakkartuka wa-anā akhbizu l-yawm.',
        'I thought of you while I was baking today.'
      ),
      line('هَذِهِ بِدَايَةٌ أَلْطَفُ.', 'Hādhihi bidāyatun alṭaf.', 'That’s a gentler start.'),
      'A floury thumbprint appears beside the first line. Khadija leaves it there for him.'
    ),
    again(
      0,
      2,
      'A baker dictates a letter with three pieces of family news. Ask her which to put first.',
      line('عِنْدِي أَخْبَارٌ كَثِيرَةٌ.', 'ʿIndī akhbārun kathīra.', 'I have plenty of news.'),
      1,
      'The question about a beginning helps her choose an opening.'
    ),
    [
      line('اُكْتُبْ حِينَ تَسْتَطِيعُ.', 'Uktub ḥīna tastaṭīʿ.', 'Write when you can.'),
      line('سَلَامِي لَكَ يَا بُنَيَّ.', 'Salāmī laka yā bunayy.', 'My greetings to you, my son.'),
    ]
  ),
  request(
    'SCR-OAS-03',
    'Oasis',
    35,
    'jar',
    'fatura',
    0,
    'The jars on Hassan’s shelf',
    'Hassan',
    'Hassan has an empty space for three jars and a full line in his account book. He would like to see his customer again after the bill is settled.',
    line(
      'أَخَذَ ثَلَاثَ جِرَارٍ وَلَمْ يَدْفَعْ بَعْدُ. لَا أُرِيدُ أَنْ أَخْسَرَ زَبُونًا قَدِيمًا.',
      'Akhadha thalātha jirārin wa-lam yadfaʿ baʿd. Lā urīdu an akhsara zabūnan qadīman.',
      'He took three jars and hasn’t paid yet. I don’t want to lose an old customer.'
    ),
    path(
      2,
      'trade',
      line(
        'مَا الَّذِي يَظْهَرُ فِي الدَّفْتَرِ؟',
        'Mā lladhī yaẓharu fi d-daftar?',
        'What does the account book show?'
      ),
      line(
        'ثَلَاثُ جِرَارٍ وَخَانَةُ الدَّفْعِ فَارِغَةٌ.',
        'Thalāthu jirārin wa-khānatu d-dafʿi fārigha.',
        'Three jars and an empty payment box.'
      ),
      line(
        'ثَمَنُ الْجِرَارِ الثَّلَاثِ بَاقٍ فِي دَفْتَرِي.',
        'Thamanu l-jirāri th-thalāthi bāqin fī daftarī.',
        'The price of the three jars is still outstanding in my book.'
      ),
      line(
        'سَأُرْفِقُ نُسْخَةَ الْفَاتُورَةِ.',
        'Sa-urfiqu nuskhata l-fātūra.',
        'I’ll include a copy of the bill.'
      ),
      'The bill lists just the three jars. Hassan checks his own entry again before he seals it.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ تَعْرِضُ عَلَيْهِ مُرَاجَعَةَ الْحِسَابِ مَعًا؟',
        'Hal taʿriḍu ʿalayhi murājaʿata l-ḥisābi maʿan?',
        'Would you offer to review the account together?'
      ),
      line(
        'نَعَمْ، لَعَلِّي نَسِيتُ أَنْ أَكْتُبَ شَيْئًا.',
        'Naʿam, laʿallī nasītu an aktuba shayʾan.',
        'Yes, perhaps I forgot to record something.'
      ),
      line(
        'هَلْ نُرَاجِعُ حِسَابَ الْجِرَارِ مَعًا؟',
        'Hal nurājiʿu ḥisāba l-jirāri maʿan?',
        'Shall we go over the account for the jars together?'
      ),
      line(
        'سَأَنْتَظِرُهُ يَوْمَ السُّوقِ.',
        'Sa-antaẓiruhu yawma s-sūq.',
        'I’ll expect him on market day.'
      ),
      'The shopkeeper marks the page with a ribbon. The customer can go through the account with him in person.'
    ),
    again(
      36,
      4,
      'A trader would like to check a sale against his own records. Ask what was written.',
      line('لَا أَذْكُرُ الْمَبْلَغَ.', 'Lā adhkuru l-mablagh.', 'I don’t recall the amount.'),
      0,
      'The ledger question asks for the entry itself.'
    ),
    [
      line('أَشْكُرُكَ عَلَى ثِقَتِكَ.', 'Ashkuruka ʿalā thiqatik.', 'Thank you for your trust.'),
      line(
        'دُكَّانِي مَفْتُوحٌ لَكَ دَائِمًا.',
        'Dukkānī maftūḥun laka dāʾiman.',
        'My shop is always open to you.'
      ),
    ]
  ),
  request(
    'SCR-OAS-04',
    'Oasis',
    23,
    'letter',
    'huzn',
    0,
    'The fourth “fine”',
    'Maha',
    'Maha is writing to a friend who moved away. Three lines start with “Everything is fine”. She has left room for the same words on a fourth line.',
    line(
      'كُلُّ شَيْءٍ بِخَيْرٍ هُنَا. هَلْ قُلْتُ ذَلِكَ مِنْ قَبْلُ؟',
      'Kullu shayʾin bi-khayrin hunā. Hal qultu dhālika min qabl?',
      'Everything is fine here. Have I said that before?'
    ),
    path(
      2,
      'trade',
      line(
        'مَا الَّذِي تَغَيَّرَ بَعْدَ رَحِيلِهَا؟',
        'Mā lladhī taghayyara baʿda raḥīlihā?',
        'What has changed since she left?'
      ),
      line(
        'لَا يَجْلِسُ أَحَدٌ بِجَانِبِي فِي الْفَصْلِ.',
        'Lā yajlisu aḥadun bi-jānibī fi l-faṣl.',
        'Nobody sits beside me in class.'
      ),
      line(
        'مَقْعَدُكِ إِلَى جَانِبِي مَا زَالَ خَالِيًا.',
        'Maqʿaduki ilā jānibī mā zāla khāliyan.',
        'Your seat beside me is still empty.'
      ),
      line('سَتَفْهَمُ مَا أَقْصِدُ.', 'Satafhamu mā aqṣid.', 'She’ll know what I mean.'),
      'Maha leaves the fourth space for a tiny sketch of the empty seat.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا تُحِبِّينَ أَنْ تَسْأَلِيهَا؟',
        'Mādhā tuḥibbīna an tasʾalīhā?',
        'What would you like to ask her?'
      ),
      line(
        'هَلْ فِي بَيْتِهَا الْجَدِيدِ حَدِيقَةٌ؟',
        'Hal fī baytihā l-jadīdi ḥadīqa?',
        'Does her new house have a garden?'
      ),
      line(
        'صِفِي لِي بَيْتَكِ الْجَدِيدَ.',
        'Ṣifī lī baytaki l-jadīd.',
        'Describe your new house to me.'
      ),
      line(
        'سَأُرْسِلُ لَهَا رَسْمًا لِبَيْتِنَا.',
        'Sa-ursilu lahā rasman li-baytinā.',
        'I’ll send her a picture of our house.'
      ),
      'Maha and the illustrator leave half a page for the friend to draw her new street.'
    ),
    again(
      27,
      4,
      'An illustrator wants to draw a place as it looks since a friend moved away. Ask what is different.',
      line(
        'لَدَيَّ رَسْمٌ قَدِيمٌ فَقَطْ.',
        'Ladayya rasmun qadīmun faqaṭ.',
        'I only have an old drawing.'
      ),
      0,
      '“What changed” invites a comparison of the two scenes.'
    ),
    [
      line('أَفْتَقِدُ ضَحْكَتَكِ.', 'Aftaqidu ḍaḥkatik.', 'I miss your laugh.'),
      line(
        'هَلْ تَذْكُرِينَ شَجَرَتَنَا؟',
        'Hal tadhkurīna shajaratanā?',
        'Do you remember our tree?'
      ),
    ]
  ),
  request(
    'SCR-OAS-05',
    'Oasis',
    36,
    'cart',
    'wasf',
    0,
    'A mule for a patient buyer',
    'Harith',
    'Harith wants to sell his mule. Every time you mention a good quality he remembers an exception. At last he puts a basket of carrots on the desk.',
    line(
      'بَغْلِي قَوِيٌّ، وَيَتَوَقَّفُ كُلَّمَا رَأَى جَزَرَةً.',
      'Baghlī qawiyyun, wa-yatawaqqafu kullamā raʾā jazara.',
      'My mule is strong and stops whenever he sees a carrot.'
    ),
    path(
      4,
      'trade',
      line(
        'مَا الَّذِي يَجِبُ أَنْ يَعْرِفَهُ الْمُشْتَرِي؟',
        'Mā lladhī yajibu an yaʿrifahu l-mushtarī?',
        'What does the buyer need to know?'
      ),
      line(
        'أَنَّهُ لَا يَلِيقُ بِمَنْ يَسْتَعْجِلُ.',
        'Annahu lā yalīqu bi-man yastaʿjil.',
        'He isn’t suited to someone in a hurry.'
      ),
      line(
        'الْبَغْلُ قَوِيٌّ وَلَكِنَّهُ كَثِيرُ التَّوَقُّفِ.',
        'Al-baghlu qawiyyun wa-lākinnahu kathīru t-tawaqquf.',
        'The mule is strong but stops frequently.'
      ),
      line('لَا تَنْسَ الْجَزَرَةَ!', 'Lā tansa l-jazara!', 'Don’t forget the carrot!'),
      'The notice states both facts in one line. Harith draws a carrot below it.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ يَسْتَطِيعُ أَنْ يَرَاهُ قَبْلَ الشِّرَاءِ؟',
        'Hal yastaṭīʿu an yarāhu qabla sh-shirāʾ?',
        'Can he see it before buying?'
      ),
      line(
        'نَعَمْ، وَلْيَأْتِ وَقْتَ السُّوقِ.',
        'Naʿam, wa-l-yaʾti waqta s-sūq.',
        'Yes, let him come at market time.'
      ),
      line(
        'تَعَالَ لِتَرَى كَيْفَ يَتَوَقَّفُ الْبَغْلُ.',
        'Taʿāla li-tarā kayfa yatawaqqafu l-baghl.',
        'Come and see how the mule stops.'
      ),
      line(
        'سَيَرَى ذَلِكَ عِنْدَ أَوَّلِ سَلَّةٍ.',
        'Sayarā dhālika ʿinda awwali salla.',
        'He’ll see that by the first basket.'
      ),
      'Harith offers to meet by the vegetable stall so the buyer can decide after seeing the mule.'
    ),
    again(
      12,
      1,
      'A stable hand has described a horse to a customer. Ask if a visit is possible before a sale.',
      line(
        'يُرِيدُ الْمُشْتَرِي أَنْ يَزُورَنَا.',
        'Yurīdu l-mushtarī an yazūranā.',
        'The buyer wants to visit us.'
      ),
      1,
      'The visit lets him see for himself.'
    ),
    [
      line(
        'لَا أُخْفِي عَنْكَ شَيْئًا.',
        'Lā ukhfī ʿanka shayʾan.',
        'I’m hiding nothing from you.'
      ),
      line(
        'خُذْ وَقْتَكَ فِي الْقَرَارِ.',
        'Khudh waqtaka fi l-qarār.',
        'Take your time deciding.'
      ),
    ]
  ),
  request(
    'SCR-OAS-06',
    'Oasis',
    5,
    'letter',
    'palaceChanceryInvitation',
    0,
    'Names on the invitation',
    'Yasmin',
    'Yasmin can seat the two adults who teach her children. The little courtyard is full. She wants their children to know that they will be welcome another day.',
    line(
      'كَيْفَ أَدْعُوهُمَا وَحْدَهُمَا دُونَ أَنْ أَجْرَحَ أَحَدًا؟',
      'Kayfa adʿūhumā waḥdahumā dūna an ajraḥa aḥadan?',
      'How can I invite just the two of them without hurting anyone?'
    ),
    path(
      2,
      'trade',
      line(
        'أَنَذْكُرُ عَدَدَ الْمَقَاعِدِ؟',
        'A-nadhkuru ʿadada l-maqāʿid?',
        'Shall we mention the number of seats?'
      ),
      line(
        'نَعَمْ، حَجَزْتُ لَهُمَا مَقْعَدَيْنِ فَقَطْ.',
        'Naʿam, ḥajaztu lahumā maqʿadayni faqaṭ.',
        'Yes, I’ve reserved only two seats for them.'
      ),
      line(
        'حَجَزْنَا لَكُمَا وَحْدَكُمَا مَقْعَدَيْنِ.',
        'Ḥajaznā lakumā waḥdakumā maqʿadayn.',
        'We’ve saved two seats just for the two of you.'
      ),
      line(
        'سَأَكْتُبُ اسْمَيْهِمَا عَلَى الْبِطَاقَةِ.',
        'Sa-aktubu ismayhimā ʿala l-biṭāqa.',
        'I’ll write both names on the card.'
      ),
      'The card carries two names and the number of reserved places.'
    ),
    path(
      3,
      'share',
      line(
        'مَتَى نَدْعُو الْأَطْفَالَ؟',
        'Matā nadʿū l-aṭfāl?',
        'When shall we invite the children?'
      ),
      line(
        'غَدًا إِلَى الْحَدِيقَةِ مَعَ أَطْفَالِي.',
        'Ghadan ila l-ḥadīqati maʿa aṭfālī.',
        'Tomorrow to the garden with my children.'
      ),
      line(
        'نَدْعُوكُمَا الْيَوْمَ وَأَطْفَالَكُمَا غَدًا.',
        'Nadʿūkumā l-yawma wa-aṭfālakumā ghadan.',
        'We invite you two today and your children tomorrow.'
      ),
      line(
        'سَأُعِدُّ سَلَّةً لِلْغَدِ.',
        'Sa-uʿiddu sallatan li-l-ghad.',
        'I’ll prepare a basket for tomorrow.'
      ),
      'The courier ties two invitations together. The smaller envelope carries a drawing of the garden.'
    ),
    again(
      33,
      4,
      'A courier has a table booking in an envelope. Ask if they should state the capacity.',
      line(
        'هَلْ نُضِيفُ رَقَمًا إِلَى الرِّسَالَةِ؟',
        'Hal nuḍīfu raqaman ila r-risāla?',
        'Shall we add a number to the letter?'
      ),
      0,
      'The question about seats makes the reservation specific.'
    ),
    [
      line(
        'يُسْعِدُنِي حُضُورُكُمَا.',
        'Yusʿidunī ḥuḍūrukumā.',
        'I’d be delighted to see you both.'
      ),
      line('سَلَامِي لِلصِّغَارِ.', 'Salāmī li-ṣ-ṣighār.', 'My greetings to the little ones.'),
    ]
  ),
  request(
    'SCR-OAS-07',
    'Oasis',
    33,
    'letter',
    'takhir',
    0,
    'What the captain should hear',
    'Suhayb',
    'Suhayb missed the boat after promising to carry the mail. His first apology blames the sun, the road and a clock. The captain watched him leave the tea stall.',
    line(
      'إِذَا كَتَبْنَا أَنَّ الْوَقْتَ مَضَى بِسُرْعَةٍ، أَيَكْفِي ذَلِكَ؟',
      'Idhā katabnā anna l-waqta maḍā bi-surʿatin, a-yakfī dhālik?',
      'If we write that time went quickly, will that do?'
    ),
    path(
      4,
      'trade',
      line(
        'مَا الَّذِي تَأَخَّرْتَ عَنْهُ؟',
        'Mā lladhī taʾakhkharta ʿanh?',
        'What were you late for?'
      ),
      line(
        'وَعَدْتُ الْقُبْطَانَ بِتَسْلِيمِ الْبَرِيدِ قَبْلَ الرَّحِيلِ.',
        'Waʿadtu l-qubṭāna bi-taslīmi l-barīdi qabla r-raḥīl.',
        'I promised the captain I’d deliver the mail before departure.'
      ),
      line(
        'أَعْتَذِرُ عَنْ تَأَخُّرِي فِي تَسْلِيمِ الْبَرِيدِ.',
        'Aʿtadhiru ʿan taʾakhkhurī fī taslīmi l-barīd.',
        'I apologise for being late delivering the mail.'
      ),
      line(
        'لَمْ يَعُدْ لِلسَّاعَةِ ذَنْبٌ.',
        'Lam yaʿud li-s-sāʿati dhanb.',
        'The clock is off the hook now.'
      ),
      'The clock comes out of the apology. Suhayb writes his own name underneath.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا تَسْتَطِيعُ أَنْ تَفْعَلَ الْآنَ؟',
        'Mādhā tastaṭīʿu an tafʿala l-ān?',
        'What can you do now?'
      ),
      line(
        'أَحْمِلُ الْبَرِيدَ إِلَى الْمَرْسَى التَّالِي.',
        'Aḥmilu l-barīda ila l-marsa t-tālī.',
        'I can carry the mail to the next landing.'
      ),
      line(
        'تَأَخَّرْتُ وَسَأَلْحَقُ بِكُمْ عِنْدَ الْمَرْسَى التَّالِي.',
        'Taʾakhkhartu wa-sa-alḥaqu bikum ʿinda l-marsa t-tālī.',
        'I was late and I’ll catch up with you at the next landing.'
      ),
      line(
        'سَأُرْسِلُ الْخَبَرَ مَعَ الْحَمَّالِ.',
        'Sa-ursilu l-khabara maʿa l-ḥammāl.',
        'I’ll send word with the porter.'
      ),
      'The porter leaves with a note for the captain while Suhayb collects the mail.'
    ),
    again(
      31,
      1,
      'A porter has left a bag behind. Ask what he can do to put things right.',
      line(
        'مَا زَالَ الْكِيسُ فِي الْمَخْزَنِ.',
        'Mā zāla l-kīsu fi l-makhzan.',
        'The bag is still in the store.'
      ),
      1,
      'The question about an action now invites a remedy.'
    ),
    [
      line(
        'أَرْجُو أَنْ تَقْبَلَ اعْتِذَارِي.',
        'Arjū an taqbala iʿtidhārī.',
        'I hope you’ll accept my apology.'
      ),
      line(
        'سَأَحْضُرُ مُبَكِّرًا غَدًا.',
        'Sa-aḥḍuru mubakkiran ghadan.',
        'I’ll come early tomorrow.'
      ),
    ]
  ),
  request(
    'SCR-OAS-09',
    'Oasis',
    25,
    'letter',
    'rafd',
    0,
    'A kind refusal',
    'Yusuf',
    'His uncle has offered him a place in the family shop. Yusuf has just started teaching. He wants the answer to be a clear no and the next family meal to be an easy one.',
    line(
      'عَمِّي كَرِيمٌ مَعِي. هَلْ يَكُونُ الرَّفْضُ قِلَّةَ أَدَبٍ؟',
      'ʿAmmī karīmun maʿī. Hal yakūnu r-rafḍu qillata adab?',
      'My uncle is generous to me. Would refusing be rude?'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ نَبْدَأُ بِشُكْرِهِ عَلَى الْعَرْضِ؟',
        'Hal nabdaʾu bi-shukrihi ʿala l-ʿarḍ?',
        'Shall we start by thanking him for the offer?'
      ),
      line(
        'نَعَمْ، ثُمَّ أَقُولُ إِنِّي لَا أَسْتَطِيعُ الْقَبُولَ.',
        'Naʿam, thumma aqūlu innī lā astaṭīʿu l-qabūl.',
        'Yes, then I’ll say I can’t accept.'
      ),
      line(
        'أَشْكُرُكَ يَا عَمِّي وَأَعْتَذِرُ عَنِ الْقَبُولِ.',
        'Ashkuruka yā ʿammī wa-aʿtadhiru ʿani l-qabūl.',
        'Thank you, Uncle. I’m sorry I can’t accept.'
      ),
      line(
        'هَكَذَا لَا يَنْتَظِرُ جَوَابًا ثَانِيًا.',
        'Hākadhā lā yantaẓiru jawāban thāniyan.',
        'That way he won’t wait for a second answer.'
      ),
      'Yusuf adds an invitation to supper in the margin and stops there.'
    ),
    path(
      3,
      'share',
      line(
        'أَتُرِيدُ ذِكْرَ عَمَلِكَ الْجَدِيدِ؟',
        'A-turīdu dhikra ʿamalika l-jadīd?',
        'Do you want to mention your new work?'
      ),
      line(
        'نَعَمْ، سَأَبْقَى مَعَ تَلَامِيذِي.',
        'Naʿam, sa-abqā maʿa talāmīdhī.',
        'Yes, I’m staying with my pupils.'
      ),
      line(
        'اِخْتَرْتُ التَّدْرِيسَ فَلَا أَقْبَلُ الْعَرْضَ.',
        'Ikhtartu t-tadrīsa fa-lā aqbalu l-ʿarḍ.',
        'I’ve chosen teaching so I’m declining the offer.'
      ),
      line(
        'لَعَلَّهُ يَزُورُنِي فِي الْمَدْرَسَةِ.',
        'Laʿallahu yazūrunī fi l-madrasa.',
        'Perhaps he’ll visit me at school.'
      ),
      'The teacher finds a drawing by a pupil to enclose. His uncle can see where he will be working.'
    ),
    again(
      24,
      4,
      'A teacher is writing to a former tutor about his first job. Ask whether to mention it.',
      line(
        'أُرِيدُ أَنْ أُخْبِرَهُ بِمَا أَفْعَلُ الْآنَ.',
        'Urīdu an ukhbirahu bi-mā afʿalu l-ān.',
        'I want to tell him what I do now.'
      ),
      1,
      'The question about new work fits a first appointment.'
    ),
    [
      line('أُقَدِّرُ كَرَمَكَ.', 'Uqaddiru karamak.', 'I appreciate your generosity.'),
      line('أَرَاكَ يَوْمَ الْجُمُعَةِ.', 'Arāka yawma l-jumuʿa.', 'I’ll see you on Friday.'),
    ]
  ),
  request(
    'SCR-OAS-10',
    'Oasis',
    3,
    'letter',
    'hisab',
    0,
    'A guest in a hurry',
    'Rima',
    'A regular guest left before Rima brought the bill. An empty cup under the window is still warm. She wants to leave room for an honest mistake, including her own.',
    line(
      'لَعَلَّهُ نَسِيَ أَنْ يَدْفَعَ، وَلَعَلِّي نَسِيتُ أَنَا.',
      'Laʿallahu nasiya an yadfaʿa, wa-laʿallī nasītu anā.',
      'Perhaps he forgot to pay, or perhaps I’m the one who forgot.'
    ),
    path(
      2,
      'trade',
      line(
        'أَنَذْكُرُ مَا فِي الْفَاتُورَةِ فَقَطْ؟',
        'A-nadhkuru mā fi l-fātūrati faqaṭ?',
        'Shall we mention just what’s on the bill?'
      ),
      line('شَايٌ وَخُبْزٌ وَتَمْرٌ.', 'Shāyun wa-khubzun wa-tamr.', 'Tea, bread and dates.'),
      line(
        'هَذِهِ فَاتُورَةُ الشَّايِ وَالْخُبْزِ وَالتَّمْرِ.',
        'Hādhihi fātūratu sh-shāyi wa-l-khubzi wa-t-tamr.',
        'Here is the bill for tea, bread and dates.'
      ),
      line(
        'سَأَضَعُ التَّارِيخَ فَوْقَهَا.',
        'Sa-aḍaʿu t-tārīkha fawqahā.',
        'I’ll put the date at the top.'
      ),
      'A dated bill goes into the envelope. Rima leaves the guest’s reason for leaving out of it.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا نَقُولُ إِنْ كَانَ قَدْ دَفَعَ؟',
        'Mādhā naqūlu in kāna qad dafaʿ?',
        'What shall we say if he has already paid?'
      ),
      line(
        'نَطْلُبُ مِنْهُ أَنْ يُذَكِّرَنِي.',
        'Naṭlubu minhu an yudhakkiranī.',
        'We’ll ask him to remind me.'
      ),
      line(
        'إِنْ كُنْتَ قَدْ دَفَعْتَ فَذَكِّرْنِي.',
        'In kunta qad dafaʿta fa-dhakkirnī.',
        'If you’ve already paid, please remind me.'
      ),
      line(
        'وَسَأُصَحِّحُ حِسَابِي عِنْدَئِذٍ.',
        'Wa-sa-uṣaḥḥiḥu ḥisābī ʿindaʾidhin.',
        'Then I’ll correct my account.'
      ),
      'The clerk leaves a line for the guest’s answer before deciding whether any money is due.'
    ),
    again(
      35,
      4,
      'The clerk is drafting a reminder while the receipts are still being sorted. Allow for an earlier payment.',
      line(
        'قَدْ يَكُونُ دَفَعَ بِالْأَمْسِ.',
        'Qad yakūnu dafaʿa bi-l-ams.',
        'He may have paid yesterday.'
      ),
      1,
      'The conditional phrase makes room for either answer.'
    ),
    [
      line(
        'تَفَضَّلْ بِزِيَارَتِنَا مَرَّةً أُخْرَى.',
        'Tafaḍḍal bi-ziyāratinā marratan ukhrā.',
        'Please visit us again.'
      ),
      line('شُكْرًا لِوَقْتِكَ.', 'Shukran li-waqtik.', 'Thank you for your time.'),
    ]
  ),
  request(
    'SCR-OAS-11',
    'Oasis',
    23,
    'letter',
    'wusul',
    0,
    'Thanks before delivery',
    'Hanan',
    'Hanan knows her cousins posted a blanket. She hasn’t received it yet. The thank-you card has been ready for a week.',
    line(
      'أَخْشَى أَنْ يَقْلَقُوا إِذَا قُلْتُ إِنَّهَا لَمْ تَصِلْ.',
      'Akhshā an yaqlaqū idhā qultu innahā lam taṣil.',
      'I’m afraid they’ll worry if I say it hasn’t arrived.'
    ),
    path(
      2,
      'trade',
      line(
        'عَلَى مَاذَا تَشْكُرِينَهُمْ الْيَوْمَ؟',
        'ʿAlā mādhā tashkurīnahumu l-yawm?',
        'What are you thanking them for today?'
      ),
      line(
        'عَلَى أَنَّهُمْ تَذَكَّرُونِي مَعَ بَدْءِ الشِّتَاءِ.',
        'ʿAlā annahum tadhakkarūnī maʿa badʾi sh-shitāʾ.',
        'For thinking of me at the start of winter.'
      ),
      line(
        'شُكْرًا لِاهْتِمَامِكُمْ، مَا زِلْتُ أَنْتَظِرُ الطَّرْدَ.',
        'Shukran li-htimāmikum, mā ziltu antaẓiru ṭ-ṭard.',
        'Thank you for your care. I’m still waiting for the parcel.'
      ),
      line(
        'أُحِبُّ أَنَّنَا بَدَأْنَا بِالشُّكْرِ.',
        'Uḥibbu annanā badaʾnā bi-sh-shukr.',
        'I like that we began with thanks.'
      ),
      'Hanan posts the card with the parcel date underneath. The cousins can see what she’s waiting for.'
    ),
    path(
      3,
      'share',
      line(
        'مَتَى تُخْبِرِينَهُمْ بِوُصُولِهَا؟',
        'Matā tukhbirīnahum bi-wuṣūlihā?',
        'When will you tell them it’s arrived?'
      ),
      line('فِي الْيَوْمِ نَفْسِهِ.', 'Fi l-yawmi nafsih.', 'That same day.'),
      line(
        'شُكْرًا لَكُمْ، سَأَكْتُبُ حَالَمَا تَصِلُ الْبَطَّانِيَّةُ.',
        'Shukran lakum, sa-aktubu ḥālamā taṣilu l-baṭṭāniyya.',
        'Thank you. I’ll write as soon as the blanket arrives.'
      ),
      line(
        'سَأَحْتَفِظُ بِبِطَاقَةٍ ثَانِيَةٍ.',
        'Sa-aḥtafiẓu bi-biṭāqatin thāniya.',
        'I’ll keep a second card.'
      ),
      'A matching card waits by the door for the day the parcel arrives.'
    ),
    again(
      33,
      4,
      'A courier asks a woman to confirm delivery of a letter to its senders. Ask when she’ll do it.',
      line(
        'سَأُرْسِلُ خَبَرًا عَنِ الرِّسَالَةِ.',
        'Sa-ursilu khabaran ʿani r-risāla.',
        'I’ll send news of the letter.'
      ),
      1,
      'The question about arrival asks when she will notify the senders.'
    ),
    [
      line('لَا تَقْلَقُوا عَلَيَّ.', 'Lā taqlaqū ʿalayy.', 'Don’t worry about me.'),
      line('أُرْسِلُ إِلَيْكُمْ سَلَامِي.', 'Ursilu ilaykum salāmī.', 'I send you my greetings.'),
    ]
  ),
  request(
    'SCR-OAS-12',
    'Oasis',
    23,
    'letter',
    'satr',
    0,
    'A place to begin',
    'Halim',
    'Halim sits at the writing table without a message. His brother’s address is on the envelope. Between you and him the ink has dried on the tip of the pen.',
    line(
      'لَوْ عَرَفْتُ مَاذَا أَقُولُ لَكَتَبْتُهُ فِي الْبَيْتِ.',
      'Law ʿaraftu mādhā aqūlu la-katabtuhu fi l-bayt.',
      'If I knew what to say I’d have written it at home.'
    ),
    path(
      6,
      'share',
      line(
        'مَاذَا فَعَلْتَ هَذَا الصَّبَاحَ؟',
        'Mādhā faʿalta hādha ṣ-ṣabāḥ?',
        'What did you do this morning?'
      ),
      line(
        'أَعْدَدْتُ كُوبَيْنِ مِنَ الشَّايِ كَالْعَادَةِ.',
        'Aʿdadtu kūbayni mina sh-shāyi ka-l-ʿāda.',
        'I made two cups of tea as usual.'
      ),
      line(
        'أَعْدَدْتُ لَكَ كُوبًا هَذَا الصَّبَاحَ.',
        'Aʿdadtu laka kūban hādha ṣ-ṣabāḥ.',
        'I made you a cup this morning.'
      ),
      line(
        'الْآنَ عَرَفْتُ مَاذَا أَكْتُبُ بَعْدَهَا.',
        'Al-āna ʿaraftu mādhā aktubu baʿdahā.',
        'Now I know what to write next.'
      ),
      'The tea host brings a second cup. Halim fills the rest of the page in his own hand.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ تَبْدَأُ بِسُؤَالٍ بَسِيطٍ؟',
        'Hal tabdaʾu bi-suʾālin basīṭ?',
        'Will you start with a simple question?'
      ),
      line(
        'لَمْ أَسْأَلْهُ عَنْ حَالِهِ مُنْذُ زَمَنٍ.',
        'Lam asʾalhu ʿan ḥālihi mundhu zaman.',
        'I haven’t asked how he is in a long time.'
      ),
      line('كَيْفَ حَالُكَ يَا أَخِي؟', 'Kayfa ḥāluka yā akhī?', 'How are you, brother?'),
      line(
        'يَكْفِي هَذَا السُّؤَالُ الْيَوْمَ.',
        'Yakfī hādha s-suʾālu l-yawm.',
        'That question is enough for today.'
      ),
      'Halim folds the short question carefully. His brother’s address fits on the larger side.'
    ),
    again(
      3,
      4,
      'A visitor has come for tea after a busy morning. Ask him to tell you about it.',
      line(
        'وَصَلْتُ قَبْلَ الظُّهْرِ بِقَلِيلٍ.',
        'Waṣaltu qabla ẓ-ẓuhri bi-qalīl.',
        'I arrived just before noon.'
      ),
      0,
      'This morning is the time the visitor can tell you about.'
    ),
    [
      line('أَنْتَ عَلَى بَالِي.', 'Anta ʿalā bālī.', 'You’re on my mind.'),
      line(
        'أَتَنَاوَلُ الشَّايَ عِنْدَ النَّافِذَةِ.',
        'Atanāwalu sh-shāya ʿinda n-nāfidha.',
        'I’m having tea by the window.'
      ),
    ]
  ),
];
