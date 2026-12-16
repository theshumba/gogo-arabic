import { request, path, line, again } from './form.js';
export const marketPost = [
  request(
    'SCR-MKT-01',
    'Marketplace',
    2,
    'letter',
    'taawid',
    0,
    'His friend’s pan',
    'Talib',
    'The smith is a close friend. Talib puts a larger bowl under the pan to catch the water dripping through it. He has decided to ask for a refund.',
    line(
      'أُرِيدُ ثَمَنَ الْمِقْلَاةِ، وَلَا أُرِيدُ أَنْ أَخْسَرَ صَدِيقِي.',
      'Urīdu thamana l-miqlāti, wa-lā urīdu an akhsara ṣadīqī.',
      'I want the price of the pan back and I don’t want to lose my friend.'
    ),
    path(
      4,
      'trade',
      line(
        'مَا الْعَيْبُ الَّذِي رَأَيْتَهُ؟',
        'Mā l-ʿaybu lladhī raʾaytah?',
        'What fault did you see?'
      ),
      line(
        'يَتَسَرَّبُ الْمَاءُ مِنْ قَاعِهَا.',
        'Yatasarrabu l-māʾu min qāʿihā.',
        'Water leaks from the bottom.'
      ),
      line(
        'أَرْجُو رَدَّ ثَمَنِ الْمِقْلَاةِ لِأَنَّهَا تُسَرِّبُ الْمَاءَ.',
        'Arjū radda thamani l-miqlāti li-annahā tusarribu l-māʾ.',
        'Please refund the pan because it leaks water.'
      ),
      line(
        'سَآخُذُهَا مَعِي لِيَرَاهَا.',
        'Sa-ākhudhuhā maʿī li-yarāhā.',
        'I’ll take it with me for him to see.'
      ),
      'The letter names one fault. The pan goes back with it, nested inside the larger bowl.'
    ),
    path(
      3,
      'share',
      line('بِمَ تُنَادِيهِ عَادَةً؟', 'Bi-ma tunādīhi ʿādatan?', 'What do you usually call him?'),
      line('أَقُولُ لَهُ يَا صَدِيقِي.', 'Aqūlu lahu yā ṣadīqī.', 'I call him my friend.'),
      line(
        'يَا صَدِيقِي، هَلْ أَسْتَرِدُّ ثَمَنَ الْمِقْلَاةِ؟',
        'Yā ṣadīqī, hal astariddu thamana l-miqlāh?',
        'My friend, can I have the money for the pan back?'
      ),
      line(
        'هَكَذَا يَعْرِفُ صَوْتِي.',
        'Hākadhā yaʿrifu ṣawtī.',
        'He’ll recognise my voice that way.'
      ),
      'Talib chooses the familiar greeting. The market clerk slips the receipt inside.'
    ),
    again(
      35,
      2,
      'The clerk has to record a returned item. Ask the customer about the fault.',
      line(
        'أُرِيدُ إِعَادَةَ هَذِهِ السِّلْعَةِ.',
        'Urīdu iʿādata hādhihi s-silʿa.',
        'I want to return these goods.'
      ),
      0,
      'A visible fault can be described independently of the maker.'
    ),
    [
      line('أُقَدِّرُ صَدَاقَتَنَا.', 'Uqaddiru ṣadāqatanā.', 'I value our friendship.'),
      line('سَأَزُورُكَ غَدًا.', 'Sa-azūruka ghadan.', 'I’ll visit you tomorrow.'),
    ]
  ),
  request(
    'SCR-MKT-02',
    'Marketplace',
    35,
    'letter',
    'mawid',
    0,
    'The fourth last reminder',
    'Sami',
    'The first three notes all said “last reminder”. Sami wants the borrowed scales back for Friday’s market and has no wish to write a fifth.',
    line(
      'كَيْفَ أَقُولُ «لِلْمَرَّةِ الْأَخِيرَةِ» بَعْدَ ثَلَاثِ مَرَّاتٍ؟',
      'Kayfa aqūlu “li-l-marrati l-akhīra” baʿda thalāthi marrāt?',
      'How do I say “for the last time” after saying it three times?'
    ),
    path(
      2,
      'trade',
      line(
        'مَتَى تَحْتَاجُ إِلَى الْمِيزَانِ؟',
        'Matā taḥtāju ila l-mīzān?',
        'When do you need the scales?'
      ),
      line(
        'قَبْلَ افْتِتَاحِ سُوقِ الْجُمُعَةِ.',
        'Qabla iftitāḥi sūqi l-jumuʿa.',
        'Before Friday’s market opens.'
      ),
      line(
        'أَحْتَاجُ إِلَى الْمِيزَانِ صَبَاحَ الْجُمُعَةِ.',
        'Aḥtāju ila l-mīzāni ṣabāḥa l-jumuʿa.',
        'I need the scales on Friday morning.'
      ),
      line(
        'هَذِهِ أَوَّلُ مَرَّةٍ أَذْكُرُ فِيهَا الْيَوْمَ.',
        'Hādhihi awwalu marratin adhkuru fīha l-yawm.',
        'That’s the first time I’ve given a day.'
      ),
      'Friday replaces “last”. Sami pins a duplicate to the stall.'
    ),
    path(
      3,
      'share',
      line(
        'أَتَسْتَطِيعُ أَنْ تَمُرَّ بِهِ الْخَمِيسَ؟',
        'A-tastaṭīʿu an tamurra bihi l-khamīs?',
        'Could you call on him on Thursday?'
      ),
      line(
        'نَعَمْ، أَمُرُّ بِدُكَّانِهِ كُلَّ أُسْبُوعٍ.',
        'Naʿam, amurru bi-dukkānihi kulla usbūʿ.',
        'Yes, I pass his shop every week.'
      ),
      line(
        'هَلْ آخُذُ الْمِيزَانَ مِنْكَ يَوْمَ الْخَمِيسِ؟',
        'Hal ākhudhu l-mīzāna minka yawma l-khamīs?',
        'Could I pick up the scales from you on Thursday?'
      ),
      line(
        'سَأَتْرُكُ لَهُ مَكَانًا فِي الْعَرَبَةِ.',
        'Sa-atruku lahu makānan fi l-ʿaraba.',
        'I’ll leave room for them on the cart.'
      ),
      'Thursday’s delivery sheet now includes a collection on the way home.'
    ),
    again(
      31,
      1,
      'The porter is passing a shop on Thursday. Ask if he can visit the owner then.',
      line(
        'أَذْهَبُ إِلَى هُنَاكَ مَرَّةً كُلَّ أُسْبُوعٍ.',
        'Adhhabu ilā hunāka marratan kulla usbūʿ.',
        'I go there once a week.'
      ),
      1,
      'Asking about Thursday gives him a specific day.'
    ),
    [
      line('شُكْرًا لِتَعَاوُنِكَ.', 'Shukran li-taʿāwunik.', 'Thank you for your help.'),
      line(
        'أَنْتَظِرُ جَوَابَكَ الْيَوْمَ.',
        'Antaẓiru jawābaka l-yawm.',
        'I’ll look out for your answer today.'
      ),
    ]
  ),
  request(
    'SCR-MKT-03',
    'Marketplace',
    36,
    'letter',
    'ardOffer',
    0,
    'Until the stalls close',
    'Husam',
    'The offer is short enough for one sign. Each time you copy it, Husam adds a new condition in smaller writing.',
    line(
      'جَرَّتَانِ بِثَمَنِ وَاحِدَةٍ، إِلَّا إِذَا كَانَتِ الثَّانِيَةُ كَبِيرَةً.',
      'Jarratāni bi-thamani wāḥidatin, illā idhā kānati th-thāniyatu kabīra.',
      'Two jars for the price of one, unless the second is large.'
    ),
    path(
      2,
      'trade',
      line(
        'أَيَّ حَجْمٍ تَقْصِدُ بِالْعَرْضِ؟',
        'Ayya ḥajmin taqṣidu bi-l-ʿarḍ?',
        'Which size is your offer for?'
      ),
      line(
        'الصَّغِيرَ فَقَطْ، حَتَّى تُغْلَقَ السُّوقُ الْيَوْمَ.',
        'Aṣ-ṣaghīra faqaṭ, ḥattā tughlaqa s-sūqu l-yawm.',
        'Only the small one, until the market closes today.'
      ),
      line(
        'جَرَّتَانِ صَغِيرَتَانِ بِثَمَنِ وَاحِدَةٍ حَتَّى الْإِغْلَاقِ الْيَوْمَ.',
        'Jarratāni ṣaghīratāni bi-thamani wāḥidatin ḥatta l-ighlāqi l-yawm.',
        'Two small jars for the price of one until closing today.'
      ),
      line('كَفَى سَطْرٌ وَاحِدٌ.', 'Kafā saṭrun wāḥid.', 'One line was enough.'),
      'The small jars go under the sign. The price of the larger ones stays on a separate shelf.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَذْكُرُ ثَمَنَ الزَّوْجِ مُبَاشَرَةً؟',
        'Hal nadhkuru thamana z-zawji mubāsharatan?',
        'Shall we state the price for the pair directly?'
      ),
      line(
        'نَعَمْ، دِرْهَمٌ وَاحِدٌ لِلصَّغِيرَتَيْنِ.',
        'Naʿam, dirhamun wāḥidun li-ṣ-ṣaghīratayn.',
        'Yes, one dirham for the small pair.'
      ),
      line(
        'الْجَرَّتَانِ الصَّغِيرَتَانِ بِدِرْهَمٍ حَتَّى الْإِغْلَاقِ الْيَوْمَ.',
        'Al-jarratāni ṣ-ṣaghīratāni bi-dirhamin ḥatta l-ighlāqi l-yawm.',
        'The two small jars cost a dirham until closing today.'
      ),
      line(
        'لَنْ أُضِيفَ شَرْطًا آخَرَ.',
        'Lan uḍīfa sharṭan ākhar.',
        'I won’t add another condition.'
      ),
      'The clerk places a pair beside the price. There is no fine print.'
    ),
    again(
      35,
      1,
      'A clerk wants to label two matching cups sold together. Ask about the total for both.',
      line('أَبِيعُهُمَا مَعًا.', 'Abīʿuhumā maʿan.', 'I sell them together.'),
      1,
      'The price for the pair answers the buyer’s question.'
    ),
    [
      line('الْعَرْضُ لِلْجَمِيعِ.', 'Al-ʿarḍu li-l-jamīʿ.', 'The offer is open to everyone.'),
      line('لَا شُرُوطَ أُخْرَى.', 'Lā shurūṭa ukhrā.', 'There are no other conditions.'),
    ]
  ),
  request(
    'SCR-MKT-04',
    'Marketplace',
    36,
    'letter',
    'sharik',
    0,
    'Nineteen years behind one counter',
    'Salma',
    'Salma and her business partner are closing their stall. She would like to begin with what went well. Their old sign still stands in the yard.',
    line(
      'تِسْعَ عَشْرَةَ سَنَةً عَمِلْنَا مَعًا. لَنْ أَبْدَأَ بِالْحِسَابِ.',
      'Tisʿa ʿashrata sanatan ʿamilnā maʿan. Lan abdaʾa bi-l-ḥisāb.',
      'We worked together nineteen years. I won’t begin with the accounts.'
    ),
    path(
      2,
      'trade',
      line(
        'مَاذَا تَذْكُرِينَ مِنَ الْيَوْمِ الْأَوَّلِ؟',
        'Mādhā tadhkurīna mina l-yawmi l-awwal?',
        'What do you remember from the first day?'
      ),
      line(
        'رَفَعْنَا اللَّافِتَةَ مَعًا.',
        'Rafaʿnā l-lāfitata maʿan.',
        'We put up the sign together.'
      ),
      line(
        'أَذْكُرُ يَوْمَ رَفَعْنَا لَافِتَتَنَا الْأُولَى.',
        'Adhkuru yawma rafaʿnā lāfitatanā l-ūlā.',
        'I remember the day we put up our first sign.'
      ),
      line('كَانَتْ مَائِلَةً قَلِيلًا.', 'Kānat māʾilatan qalīlan.', 'It was slightly crooked.'),
      'The old sign leans against the desk until the letter is finished.'
    ),
    path(
      3,
      'share',
      line(
        'عَلَى مَاذَا تَشْكُرِينَ شَرِيكَتَكِ؟',
        'ʿAlā mādhā tashkurīna sharīkatak?',
        'What do you thank your partner for?'
      ),
      line(
        'كَانَتْ تَفْتَحُ الدُّكَّانَ إِذَا مَرِضْتُ.',
        'Kānat taftaḥu d-dukkāna idhā mariḍt.',
        'She opened the shop when I was ill.'
      ),
      line(
        'شُكْرًا لِكُلِّ صَبَاحٍ فَتَحْتِ فِيهِ الدُّكَّانَ وَحْدَكِ.',
        'Shukran li-kulli ṣabāḥin fataḥti fīhi d-dukkāna waḥdak.',
        'Thank you for every morning you opened the shop alone.'
      ),
      line('هَذِهِ أَجْمَلُ بِدَايَةٍ.', 'Hādhihi ajmalu bidāya.', 'That’s the loveliest opening.'),
      'The clerk moves the final accounts to a separate page. The first page is all thanks.'
    ),
    again(
      26,
      4,
      'An archivist collecting a market history interviews a woman about her first day at work. Ask for a memory.',
      line('بِمَ أَبْدَأُ قِصَّتِي؟', 'Bi-ma abdaʾu qiṣṣatī?', 'Where do I begin my story?'),
      0,
      'Her first day gives the story a starting place.'
    ),
    [
      line(
        'سَنُغْلِقُ دُكَّانَنَا يَوْمَ الْخَمِيسِ.',
        'Sanughliqu dukkānanā yawma l-khamīs.',
        'We’ll close our shop on Thursday.'
      ),
      line(
        'تَنْتَهِي شَرَاكَتُنَا وَيَبْقَى امْتِنَانِي.',
        'Tantahī sharākatunā wa-yabqā imtinānī.',
        'Our partnership ends and my gratitude remains.'
      ),
    ]
  ),
  request(
    'SCR-MKT-05',
    'Marketplace',
    41,
    'letter',
    'haqiqa',
    0,
    'A reference for Munir',
    'Fadil',
    'Munir has asked for a reference. On busy mornings he waited to be asked twice. When he did set to work, every label went on straight.',
    line(
      'لَا أَسْتَطِيعُ أَنْ أَصِفَهُ بِالنَّشَاطِ.',
      'Lā astaṭīʿu an aṣifahu bi-n-nashāṭ.',
      'I can’t describe him as energetic.'
    ),
    path(
      4,
      'trade',
      line(
        'فِي أَيِّ عَمَلٍ كَانَ دَقِيقًا؟',
        'Fī ayyi ʿamalin kāna daqīqan?',
        'Which task did he do accurately?'
      ),
      line(
        'كَانَ يُثَبِّتُ الْبِطَاقَاتِ دُونَ خَطَإٍ.',
        'Kāna yuthabbitu l-biṭāqāti dūna khaṭaʾ.',
        'He attached the labels without a mistake.'
      ),
      line(
        'كَانَ مُنِيرٌ دَقِيقًا فِي وَضْعِ الْبِطَاقَاتِ.',
        'Kāna Munīrun daqīqan fī waḍʿi l-biṭāqāt.',
        'Munir placed labels accurately.'
      ),
      line('هَذَا مَا رَأَيْتُهُ.', 'Hādhā mā raʾaytuh.', 'That’s what I saw.'),
      'Fadil attaches a label in Munir’s handwriting. The reference speaks only of that task.'
    ),
    path(
      3,
      'share',
      line(
        'مَتَى كَانَ يُنْجِزُ عَمَلَهُ؟',
        'Matā kāna yunjizu ʿamalah?',
        'When did he get his work done?'
      ),
      line(
        'حِينَ نُحَدِّدُ لَهُ الْمُهِمَّةَ وَنُذَكِّرُهُ.',
        'Ḥīna nuḥaddidu lahu l-muhimmata wa-nudhakkiruh.',
        'When we set a task and reminded him.'
      ),
      line(
        'أَنْجَزَ عَمَلَهُ بَعْدَ التَّذْكِيرِ.',
        'Anjaza ʿamalahu baʿda t-tadhkīr.',
        'He completed his work after a reminder.'
      ),
      line(
        'سَأَقْرَؤُهَا عَلَيْهِ أَوَّلًا.',
        'Sa-aqraʾuhā ʿalayhi awwalan.',
        'I’ll read it to him first.'
      ),
      'Munir gets a chance to read the exact words before deciding to use them.'
    ),
    again(
      35,
      2,
      'A market clerk knows a former worker had a good eye for detail. Ask for an example.',
      line(
        'لَمْ يُخْطِئْ فِي ذَلِكَ الْعَمَلِ.',
        'Lam yukhṭiʾ fī dhālika l-ʿamal.',
        'He made no mistake doing that work.'
      ),
      0,
      'The accuracy question asks for the particular task.'
    ),
    [
      line(
        'عَمِلَ مَعَنَا شَهْرَيْنِ.',
        'ʿAmila maʿanā shahrayn.',
        'He worked with us for two months.'
      ),
      line(
        'هَذِهِ شَهَادَتِي عَنْ تَجْرِبَةٍ.',
        'Hādhihi shahādatī ʿan tajriba.',
        'This is my account from experience.'
      ),
    ]
  ),
  request(
    'SCR-MKT-06',
    'Marketplace',
    17,
    'letter',
    'liqa',
    0,
    'Why they should meet',
    'Hamid',
    'The tailor and the weaver have each received a warm paragraph of praise from Hamid. The space where he meant to explain the introduction is empty.',
    line(
      'أَعْرِفُهُمَا جَيِّدًا. أَلَا يَكْفِي أَنْ يَتَعَارَفَا؟',
      'Aʿrifuhumā jayyidan. A-lā yakfī an yataʿārafā?',
      'I know them both well. Isn’t it enough that they meet?'
    ),
    path(
      2,
      'trade',
      line(
        'مَاذَا يَحْتَاجُ إِلَيْهِ الْخَيَّاطُ؟',
        'Mādhā yaḥtāju ilayhi l-khayyāṭ?',
        'What does the tailor need?'
      ),
      line(
        'قُمَاشًا خَفِيفًا لِلصَّيْفِ.',
        'Qumāshan khafīfan li-ṣ-ṣayf.',
        'Light cloth for summer.'
      ),
      line(
        'أَدْعُوكُمَا لِاخْتِيَارِ قُمَاشٍ صَيْفِيٍّ.',
        'Adʿūkumā li-khtiyāri qumāshin ṣayfī.',
        'I invite you both to choose summer cloth.'
      ),
      line(
        'سَأُرْفِقُ عَيِّنَةً صَغِيرَةً.',
        'Sa-urfiqu ʿayyinatan ṣaghīra.',
        'I’ll enclose a small sample.'
      ),
      'A swatch of thin cotton sits between the two introductions.'
    ),
    path(
      3,
      'share',
      line(
        'مَاذَا يُرِيدُ النَّسَّاجُ أَنْ يَعْرِضَ؟',
        'Mādhā yurīdu n-nassāju an yaʿriḍ?',
        'What does the weaver want to show?'
      ),
      line(
        'حَاشِيَةً جَدِيدَةً لِلْأَكْمَامِ.',
        'Ḥāshiyatan jadīdatan li-l-akmām.',
        'A new trim for sleeves.'
      ),
      line(
        'أَقْتَرِحُ لِقَاءً لِرُؤْيَةِ الْحَاشِيَةِ الْجَدِيدَةِ.',
        'Aqtariḥu liqāʾan li-ruʾyati l-ḥāshiyati l-jadīda.',
        'I suggest a meeting to see the new trim.'
      ),
      line(
        'سَيُحْضِرُ النَّسَّاجُ نَمُوذَجًا.',
        'Sayuḥḍiru n-nassāju namūdhajan.',
        'The weaver will bring a sample.'
      ),
      'The weaver puts a finished sleeve by the door. Both guests know what they are meeting to discuss.'
    ),
    again(
      16,
      4,
      'A weaver is preparing samples for a tailor. Ask what his customer needs.',
      line('أَيَّ قُمَاشٍ أُحْضِرُ؟', 'Ayya qumāshin uḥḍir?', 'Which cloth shall I bring?'),
      0,
      'A question about the tailor identifies the customer’s need.'
    ),
    [
      line(
        'يَسُرُّنِي أَنْ أَجْمَعَ بَيْنَكُمَا.',
        'Yasurrunī an ajmaʿa baynakumā.',
        'I’m pleased to bring you together.'
      ),
      line('نَلْتَقِي فِي دُكَّانِي.', 'Naltaqī fī dukkānī.', 'We’ll meet at my shop.'),
    ]
  ),
  request(
    'SCR-MKT-07',
    'Marketplace',
    35,
    'letter',
    'rabiSeason',
    0,
    'A date in spring',
    'Zahra',
    'Zahra runs the stall alone since her husband died. She has crossed out every personal detail in the letter. A supplier has asked when she can pay.',
    line(
      'لَا أَطْلُبُ شَفَقَةً. أَطْلُبُ مُهْلَةً إِلَى الرَّبِيعِ.',
      'Lā aṭlubu shafaqa. Aṭlubu muhlatan ila r-rabīʿ.',
      'I want until spring to pay. I’m not asking for pity.'
    ),
    path(
      2,
      'trade',
      line(
        'مَتَى تُسَدِّدِينَ الْمَبْلَغَ؟',
        'Matā tusaddidīna l-mablagh?',
        'When will you pay the amount?'
      ),
      line(
        'فِي أَوَّلِ يَوْمٍ مِنَ الرَّبِيعِ.',
        'Fī awwali yawmin mina r-rabīʿ.',
        'On the first day of spring.'
      ),
      line(
        'أَقْتَرِحُ السَّدَادَ فِي أَوَّلِ الرَّبِيعِ.',
        'Aqtariḥu s-sadāda fī awwali r-rabīʿ.',
        'I propose paying at the start of spring.'
      ),
      line(
        'الْمَوْعِدُ وَاضِحٌ هَكَذَا.',
        'Al-mawʿidu wāḍiḥun hākadhā.',
        'That makes the date clear.'
      ),
      'The proposal fills one line. Zahra signs it with the name of her stall.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَطْلُبُ تَأْكِيدًا مَكْتُوبًا؟',
        'Hal naṭlubu taʾkīdan maktūban?',
        'Shall we ask for written confirmation?'
      ),
      line(
        'نَعَمْ، لِلْمَوْعِدِ وَالْمَبْلَغِ نَفْسِهِ.',
        'Naʿam, li-l-mawʿidi wa-l-mablaghi nafsih.',
        'Yes, for the date and the same amount.'
      ),
      line(
        'أَرْجُو تَأْكِيدَ التَّأْجِيلِ إِلَى الرَّبِيعِ.',
        'Arjū taʾkīda t-taʾjīli ila r-rabīʿ.',
        'Please confirm the extension until spring.'
      ),
      line(
        'سَأَحْفَظُ الرَّدَّ فِي دَفْتَرِي.',
        'Sa-aḥfaẓu r-radda fī daftarī.',
        'I’ll keep the reply in my book.'
      ),
      'A blank tab in the shop book waits for the supplier’s confirmation.'
    ),
    again(
      36,
      4,
      'Two traders agreed a date verbally. Ask if they should request a written record.',
      line('عِنْدَنَا وَعْدٌ شَفَهِيٌّ.', 'ʿIndanā waʿdun shafahī.', 'We have a verbal promise.'),
      1,
      'A confirmation in writing preserves the date.'
    ),
    [
      line(
        'يَبْقَى الْمَبْلَغُ كَمَا هُوَ.',
        'Yabqā l-mablaghu kamā huw.',
        'The amount stays the same.'
      ),
      line('أَنْتَظِرُ رَدَّكُمْ.', 'Antaẓiru raddakum.', 'I await your reply.'),
    ]
  ),
  request(
    'SCR-MKT-08',
    'Marketplace',
    4,
    'letter',
    'madkhal',
    0,
    'A new door for deliveries',
    'Bashir',
    'The grocer has moved. Customers have found him by following the smell of mint. The porters are still leaving boxes at the old door.',
    line(
      'كَتَبْتُ «اِنْتَقَلْنَا» وَنَسِيتُ الْعُنْوَانَ.',
      'Katabtu “intaqalnā” wa-nasītu l-ʿunwān.',
      'I wrote “We’ve moved” and forgot the address.'
    ),
    path(
      2,
      'trade',
      line(
        'مِنْ أَيِّ يَوْمٍ نَسْتَقْبِلُ الصَّنَادِيقَ هُنَاكَ؟',
        'Min ayyi yawmin nastaqbilu ṣ-ṣanādīqa hunāk?',
        'From what day are we taking boxes there?'
      ),
      line(
        'مِنَ الْيَوْمِ عِنْدَ بَابِ الْمَطْحَنَةِ.',
        'Mina l-yawmi ʿinda bābi l-maṭḥana.',
        'From today by the mill gate.'
      ),
      line(
        'يَا حَمَّالُونَ، سَلِّمُوا الصَّنَادِيقَ عِنْدَ الْمَطْحَنَةِ مِنَ الْيَوْمِ.',
        'Yā ḥammālūna, sallimū ṣ-ṣanādīqa ʿinda l-maṭḥanati mina l-yawm.',
        'Porters, deliver boxes by the mill from today.'
      ),
      line(
        'سَأُعَلِّقُهَا عَلَى الْبَابِ الْقَدِيمِ.',
        'Sa-uʿalliquhā ʿala l-bābi l-qadīm.',
        'I’ll hang it on the old door.'
      ),
      'Porters read the date at the old address before turning their carts.'
    ),
    path(
      3,
      'share',
      line(
        'كَيْفَ يَعْرِفُونَ الْمَدْخَلَ؟',
        'Kayfa yaʿrifūna l-madkhal?',
        'How do they recognise the entrance?'
      ),
      line(
        'الْبَابُ الْأَزْرَقُ مُقَابِلَ الْمَطْحَنَةِ.',
        'Al-bābu l-azraqu muqābila l-maṭḥana.',
        'The blue door opposite the mill.'
      ),
      line(
        'مِنَ الْيَوْمِ يَكُونُ التَّسْلِيمُ عِنْدَ الْبَابِ الْأَزْرَقِ.',
        'Mina l-yawmi yakūnu t-taslīmu ʿinda l-bābi l-azraq.',
        'From today delivery is at the blue door.'
      ),
      line(
        'وَسَأَرْسُمُ الْمَطْحَنَةَ عَلَى الْبِطَاقَةِ.',
        'Wa-sa-arsumu l-maṭḥanata ʿala l-biṭāqa.',
        'And I’ll draw the mill on the card.'
      ),
      'Each porter receives a card showing the mill with a blue square on the opposite side.'
    ),
    again(
      31,
      7,
      'Porters are on the right street but cannot find the door. Ask what to look for.',
      line(
        'كُلُّ الْأَبْوَابِ مُتَشَابِهَةٌ.',
        'Kullu l-abwābi mutashābiha.',
        'All the doors look alike.'
      ),
      1,
      'The question about recognising the entrance calls for a visible detail.'
    ),
    [
      line(
        'اِبْحَثُوا عَنْ لَافِتَةِ النَّعْنَاعِ.',
        'Ibḥathū ʿan lāfitati n-naʿnāʿ.',
        'Look for the mint sign.'
      ),
      line(
        'أَرْجُو إِبْلَاغَ بَقِيَّةِ الْحَمَّالِينَ.',
        'Arjū iblāgha baqiyyati l-ḥammālīn.',
        'Please tell the other porters.'
      ),
    ]
  ),
  request(
    'SCR-MKT-09',
    'Marketplace',
    36,
    'letter',
    'thaman',
    0,
    'No need to say it',
    'Rashid',
    'The merchant wants his competitor to know that business is going well. He has written “very well” twice above an ordinary order for wrapping paper.',
    line(
      'لَا أُرِيدُ أَنْ أَتَفَاخَرَ، وَلَكِنْ لِيَعْرِفْ أَنَّ الْعَمَلَ جَيِّدٌ.',
      'Lā urīdu an atafākhara, wa-lākin li-yaʿrif anna l-ʿamala jayyid.',
      'I don’t want to boast, but let him know business is good.'
    ),
    path(
      2,
      'trade',
      line(
        'كَمْ لَفَّةً تَحْتَاجُ إِلَيْهَا فِعْلًا؟',
        'Kam laffatan taḥtāju ilayhā fiʿlan?',
        'How many rolls do you actually need?'
      ),
      line(
        'عَشْرًا، أَيْ ضِعْفَ الْعَدَدِ السَّابِقِ.',
        'ʿAshran, ay ḍiʿfa l-ʿadadi s-sābiq.',
        'Ten, twice as many as before.'
      ),
      line(
        'أَطْلُبُ عَشْرَ لَفَّاتٍ مِنْ وَرَقِ التَّغْلِيفِ.',
        'Aṭlubu ʿashra laffātin min waraqi t-taghlīf.',
        'I’m ordering ten rolls of wrapping paper.'
      ),
      line(
        'سَيَذْكُرُ الْعَدَدَ الْقَدِيمَ.',
        'Sayadhkuru l-ʿadada l-qadīm.',
        'He’ll remember the old number.'
      ),
      'The order lists ten rolls. Rashid puts the page with the boasting back in his pocket.'
    ),
    path(
      3,
      'share',
      line(
        'مَتَى نَطْلُبُ الدُّفْعَةَ الثَّانِيَةَ؟',
        'Matā naṭlubu d-dufʿata th-thāniya?',
        'When shall we request the second batch?'
      ),
      line(
        'بَعْدَ أُسْبُوعٍ، فَالْمَخْزَنُ صَغِيرٌ.',
        'Baʿda usbūʿin, fa-l-makhzanu ṣaghīr.',
        'In a week. The store is small.'
      ),
      line(
        'نَحْتَاجُ إِلَى خَمْسِ لَفَّاتٍ كُلَّ أُسْبُوعٍ لِأُسْبُوعَيْنِ.',
        'Naḥtāju ilā khamsi laffātin kulla usbūʿin li-usbūʿayn.',
        'We need five rolls a week for two weeks.'
      ),
      line(
        'سَيَكْفِي الْمَكَانُ لِخَمْسٍ.',
        'Sayakfī l-makānu li-khams.',
        'There’s room for five.'
      ),
      'The keeper puts two dates on the order. The shop gets the same amount of paper without filling the store.'
    ),
    again(
      41,
      1,
      'A storekeeper has room for only half a delivery. Ask about timing the rest.',
      line(
        'نَسْتَقْبِلُ النِّصْفَ الْأَوَّلَ الْيَوْمَ.',
        'Nastaqbilu n-niṣfa l-awwala l-yawm.',
        'We’re receiving the first half today.'
      ),
      1,
      'The second batch needs a date.'
    ),
    [
      line('أَرْجُو تَأْكِيدَ الثَّمَنِ.', 'Arjū taʾkīda th-thaman.', 'Please confirm the price.'),
      line(
        'لَكُمْ مِنِّي أَطْيَبُ التَّحِيَّاتِ.',
        'Lakum minnī aṭyabu t-taḥiyyāt.',
        'My warm regards.'
      ),
    ]
  ),
  request(
    'SCR-MKT-10',
    'Marketplace',
    23,
    'letter',
    'palaceChanceryConciseness',
    0,
    'Six pages down to one line',
    'Adnan',
    'There is a reply to an insult on each of six sheets. Adnan’s hands stop shaking as you put the last five sheets to one side.',
    line(
      'قَرَأْتُ كَلَامَهُ مَرَّةً وَرَدَدْتُ عَلَيْهِ سِتَّ مَرَّاتٍ.',
      'Qaraʾtu kalāmahu marratan wa-radadtu ʿalayhi sitta marrāt.',
      'I read his words once and answered six times.'
    ),
    path(
      2,
      'trade',
      line(
        'مَا الَّذِي تَرْفُضُهُ فِي كَلَامِهِ؟',
        'Mā lladhī tarfuḍuhu fī kalāmih?',
        'What do you object to in his words?'
      ),
      line(
        'أُسْلُوبَهُ، وَلَا أُرِيدُ أَنْ أُهِينَهُ.',
        'Uslūbahu, wa-lā urīdu an uhīnah.',
        'His manner. I don’t want to insult him.'
      ),
      line(
        'لَا أَقْبَلُ هَذَا الْأُسْلُوبَ فِي الْحِوَارِ.',
        'Lā aqbalu hādha l-uslūba fi l-ḥiwār.',
        'I don’t accept this way of speaking to each other.'
      ),
      line('سَطْرٌ وَاحِدٌ يَكْفِي.', 'Saṭrun wāḥidun yakfī.', 'One line will do.'),
      'Adnan folds the single line. The long drafts go home with him.'
    ),
    path(
      6,
      'share',
      line(
        'أَتُفَضِّلُ أَنْ تَتَحَدَّثَا غَدًا؟',
        'A-tufaḍḍilu an tataḥaddathā ghadan?',
        'Would you prefer the two of you to talk tomorrow?'
      ),
      line('نَعَمْ، إِذَا هَدَأْنَا.', 'Naʿam, idhā hadaʾnā.', 'Yes, if we’ve calmed down.'),
      line(
        'لِنَتَحَدَّثْ غَدًا بِهُدُوءٍ.',
        'Li-nataḥaddath ghadan bi-hudūʾ.',
        'Let’s talk calmly tomorrow.'
      ),
      line(
        'سَأَنْتَظِرُهُ عِنْدَ مَحَلِّ الشَّايِ.',
        'Sa-antaẓiruhu ʿinda maḥalli sh-shāy.',
        'I’ll wait for him at the tea shop.'
      ),
      'The host reserves a quiet table. Adnan asks for a small slip to send the invitation.'
    ),
    again(
      3,
      4,
      'The tea host can offer the same table tomorrow. Ask whether the pair would prefer to wait.',
      line('لَدَيْنَا وَقْتٌ غَدًا.', 'Ladaynā waqtun ghadan.', 'We have time tomorrow.'),
      1,
      'The question about tomorrow suggests postponing the conversation.'
    ),
    [
      line('مَعَ تَحِيَّاتِي.', 'Maʿa taḥiyyātī.', 'Regards.'),
      line('بِاحْتِرَامٍ.', 'Bi-ḥtirām.', 'Respectfully.'),
    ]
  ),
  request(
    'SCR-MKT-11',
    'Marketplace',
    35,
    'jar',
    'diqqa',
    0,
    'Please read it back',
    'Muna',
    'The last order was twelve small green cups. Eleven blue bowls came instead. Muna has written today’s order on the outside of her basket as well as the slip.',
    line(
      'أُرِيدُ اثْنَيْ عَشَرَ كُوبًا صَغِيرًا أَخْضَرَ. أَعِدْهَا عَلَيَّ مِنْ فَضْلِكَ.',
      'Urīdu ithnay ʿashara kūban ṣaghīran akhḍar. Aʿidhā ʿalayya min faḍlik.',
      'I want twelve small green cups. Please read that back.'
    ),
    path(
      4,
      'trade',
      line(
        'أَأَذْكُرُ اللَّوْنَ وَالْحَجْمَ بَعْدَ الْعَدَدِ؟',
        'A-adhkuru l-lawna wa-l-ḥajma baʿda l-ʿadad?',
        'Shall I give colour and size after the number?'
      ),
      line(
        'نَعَمْ، وَلْيَكُنْ كُلُّ ذَلِكَ فِي سَطْرٍ.',
        'Naʿam, wa-l-yakun kullu dhālika fī saṭr.',
        'Yes, put it all on one line.'
      ),
      line(
        'نَطْلُبُ اثْنَيْ عَشَرَ كُوبًا أَخْضَرَ صَغِيرًا.',
        'Naṭlubu ithnay ʿashara kūban akhḍara ṣaghīran.',
        'We order twelve small green cups.'
      ),
      line('صَحِيحٌ، أَكْوَابٌ صَغِيرَةٌ.', 'Ṣaḥīḥ, akwābun ṣaghīra.', 'Correct, small cups.'),
      'The shop copy has all four details in one line. Muna checks them against her basket.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ نَطْلُبُ مِنْهُ تَأْكِيدَ الطَّلَبِ؟',
        'Hal naṭlubu minhu taʾkīda ṭ-ṭalab?',
        'Shall we ask him to confirm the order?'
      ),
      line(
        'قَبْلَ أَنْ يُرْسِلَ شَيْئًا.',
        'Qabla an yursila shayʾan.',
        'Before he sends anything.'
      ),
      line(
        'أَكِّدْ طَلَبَ اثْنَيْ عَشَرَ كُوبًا صَغِيرًا أَخْضَرَ.',
        'Akkid ṭalaba ithnay ʿashara kūban ṣaghīran akhḍar.',
        'Confirm the order for twelve small green cups.'
      ),
      line(
        'سَأُقَارِنُ الرَّدَّ بِمَا عِنْدِي.',
        'Sa-uqārinu r-radda bi-mā ʿindī.',
        'I’ll compare the reply with what I have.'
      ),
      'The potter reads all four details back to the clerk before packing a cup.'
    ),
    again(
      15,
      1,
      'A potter wants to set out a short order clearly. Ask about the order of its details.',
      line(
        'مَاذَا نَكْتُبُ بَعْدَ الْعَدَدِ؟',
        'Mādhā naktubu baʿda l-ʿadad?',
        'What do we write after the number?'
      ),
      0,
      'One question names colour and size together.'
    ),
    [
      line(
        'الرَّجَاءُ قِرَاءَةُ الطَّلَبِ مَرَّتَيْنِ.',
        'Ar-rajāʾu qirāʾatu ṭ-ṭalabi marratayn.',
        'Please read the order twice.'
      ),
      line('شُكْرًا لِدِقَّتِكَ.', 'Shukran li-diqqatik.', 'Thank you for your precision.'),
    ]
  ),
  request(
    'SCR-MKT-12',
    'Marketplace',
    14,
    'bench',
    'sani',
    0,
    'To Master Idris',
    'Rafi',
    'Rafi is frightened of the craftsman Idris and wants to be just like him. He has carried a scrap of wood round the market three times without going in.',
    line(
      'أَخَافُ أَنْ يَقُولَ لِي إِنِّي صَغِيرٌ.',
      'Akhāfu an yaqūla lī innī ṣaghīr.',
      'I’m afraid he’ll tell me I’m too young.'
    ),
    path(
      2,
      'trade',
      line(
        'مَا أَوَّلُ مَا تُرِيدُ أَنْ تَتَعَلَّمَهُ؟',
        'Mā awwalu mā turīdu an tataʿallamah?',
        'What do you want to learn first?'
      ),
      line(
        'كَيْفَ أَقِيسُ اللَّوْحَ بِدِقَّةٍ.',
        'Kayfa aqīsu l-lawḥa bi-diqqa.',
        'How to measure a board accurately.'
      ),
      line(
        'يَا أُسْتَاذُ، عَلِّمْنِي كَيْفَ أَقِيسُ الْخَشَبَ.',
        'Yā ustādhu, ʿallimnī kayfa aqīsu l-khashab.',
        'Master, teach me how to measure wood.'
      ),
      line(
        'هَذَا سُؤَالٌ أَسْتَطِيعُ طَرْحَهُ.',
        'Hādhā suʾālun astaṭīʿu ṭarḥah.',
        'That’s a question I can ask.'
      ),
      'Rafi puts a ruler beside the scrap of wood. He is ready to show Idris his first attempt.'
    ),
    path(
      3,
      'share',
      line('مَنْ سَيَدْخُلُ مَعَكَ؟', 'Man sayadkhulu maʿak?', 'Who will go in with you?'),
      line(
        'أَبِي. هُوَ يَعْرِفُ إِدْرِيسَ.',
        'Abī. Huwa yaʿrifu Idrīs.',
        'My father. He knows Idris.'
      ),
      line(
        'هَلْ أَزُورُ وَرْشَتَكَ مَعَ أَبِي؟',
        'Hal azūru warshataka maʿa abī?',
        'May I visit your workshop with my father?'
      ),
      line(
        'سَأُرِيهِمَا مَا صَنَعْتُ.',
        'Sa-urīhimā mā ṣanaʿt.',
        'I’ll show them both what I made.'
      ),
      'The teacher hands Rafi a visitor card with room for two names.'
    ),
    again(
      24,
      4,
      'A teacher wants to know who is accompanying a young visitor. Ask the boy.',
      line('لَسْتُ وَحْدِي.', 'Lastu waḥdī.', 'I’m not alone.'),
      1,
      '“Who” asks for the person coming along.'
    ),
    [
      line(
        'أَتَمَنَّى أَنْ أَتَعَلَّمَ مِنْكَ.',
        'Atamannā an ataʿallama mink.',
        'I hope to learn from you.'
      ),
      line('أُحِبُّ عَمَلَكَ.', 'Uḥibbu ʿamalak.', 'I love your work.'),
    ]
  ),
];
