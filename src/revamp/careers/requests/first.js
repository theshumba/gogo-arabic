// Eight original draft scenes adapted from RETURN 11-List-6-work.
// One job per trade. Both answers are meant to be humane and playable.
import { request, path, line, again } from './form.js';

export const first = [
  request(
    'WRK-BAK-1',
    'Home',
    0,
    'loaf',
    'khubz',
    0,
    'A softer loaf',
    'Salim',
    'He taps the edge of a loaf. People are waiting behind him, so he lowers his voice.',
    line(
      'أُرِيدُ خُبْزًا لَيِّنًا. هَلْ عِنْدَكُمْ رَغِيفٌ أَلْيَنُ مِنْ هَذَا؟',
      'Urīdu khubzan layyinan. Hal ʿindakum raghīfun alyanu min hādhā?',
      'I’d like soft bread. Have you got anything softer than this?'
    ),
    path(
      2,
      'trade',
      line('هَلْ أَنْزِعُ الْقِشْرَةَ؟', 'Hal anziʿu l-qishra?', 'Shall I take off the crust?'),
      line(
        'نَعَمْ، فَالْخُبْزُ مِنَ الدَّاخِلِ طَرِيٌّ.',
        'Naʿam, fa-l-khubzu mina d-dākhili ṭariyy.',
        'Yes. The inside of the loaf is soft.'
      ),
      line(
        'سَأَنْزِعُ الْقِشْرَةَ عَنِ الرَّغِيفِ.',
        'Sa-anziʿu l-qishrata ʿani r-raghīf.',
        'I’ll take the crust off the loaf.'
      ),
      line(
        'هَذَا مَا أَرَدْتُهُ. ضَعْهُ فِي كِيسِي، مِنْ فَضْلِكَ.',
        'Hādhā mā aradtuh. Ḍaʿhu fī kīsī, min faḍlik.',
        'That’s what I wanted. Put it in my bag, please.'
      ),
      'Salim leaves a cloth bag on your hook. Next time he only needs to point to it.'
    ),
    path(
      3,
      'share',
      line(
        'هَلْ أُقَطِّعُهُ قِطَعًا صَغِيرَةً؟',
        'Hal uqaṭṭiʿuhu qiṭaʿan ṣaghīra?',
        'Shall I cut it into small pieces?'
      ),
      line(
        'نَعَمْ، سَأَضَعُهَا فِي الْحَسَاءِ.',
        'Naʿam, sa-aḍaʿuhā fi l-ḥasāʾ.',
        'Yes. I’ll put them in my soup.'
      ),
      line(
        'سَأُقَطِّعُ الْخُبْزَ لِلْحَسَاءِ.',
        'Sa-uqaṭṭiʿu l-khubza li-l-ḥasāʾ.',
        'I’ll cut up the bread for the soup.'
      ),
      line(
        'شُكْرًا. سَآكُلُ مَعَ الْجَمِيعِ الْيَوْمَ.',
        'Shukran. Sa-ākulu maʿa l-jamīʿi l-yawm.',
        'Thank you. Today I’ll eat with everyone.'
      ),
      'The cook now sets out a little bowl of bread pieces for anyone who wants some.'
    ),
    again(
      2,
      3,
      'A cook holds up a round loaf. Which question offers the help he needs?',
      line(
        'لَدَيَّ عَشَرَةُ أَطْبَاقٍ مِنَ الْحَسَاءِ وَرَغِيفٌ وَاحِدٌ.',
        'Ladayya ʿasharatu aṭbāqin mina l-ḥasāʾi wa-raghīfun wāḥid.',
        'I have ten bowls of soup and one loaf.'
      ),
      1,
      'Cutting up the bread lets the cook put a piece in every bowl.'
    )
  ),

  request(
    'WRK-POT-1',
    'Marketplace',
    15,
    'jar',
    'jarra',
    0,
    'One last drop',
    'Maha',
    'She sets a jar on your bench. A dark ring spreads through the cloth beneath it.',
    line(
      'كُلَّمَا صَبَبْتُ الْمَاءَ، سَالَ بَعْضُهُ عَلَى الْجَرَّةِ.',
      'Kullamā ṣababtu l-māʾa, sāla baʿḍuhu ʿala l-jarra.',
      'Whenever I pour water, some runs down the jar.'
    ),
    path(
      1,
      'share',
      line(
        'كَمْ تَضَعِينَ فِيهَا مِنَ الْمَاءِ؟',
        'Kam taḍaʿīna fīhā mina l-māʾ?',
        'How much water do you put in it?'
      ),
      line(
        'أَمْلَؤُهَا إِلَى آخِرِهَا. عِنْدَنَا ضُيُوفٌ كَثِيرُونَ.',
        'Amlaʾuhā ilā ākhirihā. ʿIndanā ḍuyūfun kathīrūn.',
        'I fill it to the brim. We have a lot of guests.'
      ),
      line(
        'سَأَصْنَعُ جَرَّةً أَكْبَرَ قَلِيلًا.',
        'Sa-aṣnaʿu jarratan akbara qalīlan.',
        'I’ll make a slightly larger jar.'
      ),
      line(
        'الْآنَ يَبْقَى فَرَاغٌ فَوْقَ الْمَاءِ.',
        'Al-āna yabqā farāghun fawqa l-māʾ.',
        'Now there’s space above the water.'
      ),
      'Maha gives the tea host a pencilled fill line for the larger jars.'
    ),
    path(
      4,
      'trade',
      line('مَتَى تَسْقُطُ الْقَطْرَةُ؟', 'Matā tasquṭu l-qaṭra?', 'When does the drop fall?'),
      line(
        'بَعْدَ أَنْ أَرْفَعَ الْجَرَّةَ عَنِ الْكُوبِ.',
        'Baʿda an arfaʿa l-jarrata ʿani l-kūb.',
        'After I lift the jar away from the cup.'
      ),
      line(
        'سَأُجَرِّبُ فَمًا أَضْيَقَ.',
        'Sa-ujarribu faman aḍyaq.',
        'I’ll try a narrower opening.'
      ),
      line(
        'صَبَبْتُ ثَلَاثَ مَرَّاتٍ وَالْقُمَاشُ جَافٌّ!',
        'Ṣababtu thalātha marrātin wa-l-qumāshu jāff!',
        'I poured three times and the cloth is dry!'
      ),
      'She leaves the dry cloth for you to use when testing other jars.'
    ),
    again(
      3,
      6,
      'A tea host brings an empty jug. Ask about the amount, while the kettle is still cold.',
      line(
        'أُرِيدُ أَنْ أَقِيسَ الْمَاءَ قَبْلَ أَنْ أَغْلِيَهُ.',
        'Urīdu an aqīsa l-māʾa qabla an aghliyah.',
        'I want to measure the water before I boil it.'
      ),
      0,
      'The first question asks how much. The other asks when.'
    )
  ),

  request(
    'WRK-WEA-6',
    'Camp',
    16,
    'cloth',
    'qumash',
    0,
    'A pattern in the air',
    'Nawal',
    'She traces a small shape on the table, then folds her hands and waits for you to say it back.',
    line(
      'رَأَيْتُ النَّقْشَ مَرَّةً وَاحِدَةً. يَدِي تَذْكُرُهُ أَفْضَلَ مِنِّي.',
      'Raʾaytu n-naqsha marratan wāḥida. Yadī tadhkuruhu afḍala minnī.',
      'I only saw the pattern once. My hand remembers it better than I do.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ يَلْتَقِي الْخَطَّانِ فِي الْوَسَطِ؟',
        'Hal yaltaqi l-khaṭṭāni fi l-wasaṭ?',
        'Do the two lines meet in the middle?'
      ),
      line(
        'يَكَادَانِ يَلْتَقِيَانِ. بَيْنَهُمَا خَيْطٌ أَبْيَضُ.',
        'Yakādāni yaltaqiyān. Baynahumā khayṭun abyaḍ.',
        'They almost meet. There is a white thread between them.'
      ),
      line(
        'سَأَتْرُكُ خَيْطًا أَبْيَضَ بَيْنَهُمَا.',
        'Sa-atruku khayṭan abyaḍa baynahumā.',
        'I’ll leave a white thread between them.'
      ),
      line(
        'هُوَ ذَاكَ! كُنْتُ أَنْسَى الْخَيْطَ.',
        'Huwa dhāk! Kuntu ansa l-khayṭ.',
        'That’s it! I kept forgetting the thread.'
      ),
      'Nawal ties a short white thread around the sample to help her remember.'
    ),
    path(
      7,
      'share',
      line(
        'أَيْنَ يَبْدَأُ اللَّوْنُ الثَّانِي؟',
        'Ayna yabdaʾu l-lawnu th-thānī?',
        'Where does the second colour begin?'
      ),
      line(
        'عِنْدَ الطَّرَفِ، بَعْدَ ثَلَاثَةِ خُيُوطٍ حُمْرٍ.',
        'ʿInda ṭ-ṭaraf, baʿda thalāthati khuyūṭin ḥumr.',
        'At the edge, after three red threads.'
      ),
      line(
        'سَأَبْدَأُ بِثَلَاثَةِ خُيُوطٍ حُمْرٍ.',
        'Sa-abdaʾu bi-thalāthati khuyūṭin ḥumr.',
        'I’ll begin with three red threads.'
      ),
      line(
        'هَكَذَا كَانَ طَرَفُ ثَوْبِ أُمِّي.',
        'Hākadhā kāna ṭarafu thawbi ummī.',
        'That’s what the edge of my mother’s dress looked like.'
      ),
      'The tailor keeps the three-thread border on a card under Nawal’s name.'
    ),
    again(
      17,
      2,
      'A tailor has both colours. Ask about the change from one to the next.',
      line(
        'عِنْدِي خَيْطَانِ، أَزْرَقُ وَأَصْفَرُ. مِنْ أَيْنَ أَبْدَأُ؟',
        'ʿIndī khayṭān, azraqu wa-aṣfar. Min ayna abdaʾ?',
        'I have two threads, a blue one and a yellow one. Where do I start?'
      ),
      1,
      'The tailor needs a starting point for the second colour.'
    )
  ),

  request(
    'WRK-GRO-3',
    'Farmland',
    8,
    'leaf',
    'nafidha',
    0,
    'Mint in the dark',
    'Huda',
    'She brings a kitchen pot. When you turn it towards the window she shakes her head.',
    line(
      'أُرِيدُ نَعْنَاعًا لِلْمَطْبَخِ، وَلَيْسَ فِيهِ نَافِذَةٌ.',
      'Urīdu naʿnāʿan li-l-maṭbakh, wa-laysa fīhi nāfidha.',
      'I want mint for the kitchen, and there isn’t a window in there.'
    ),
    path(
      3,
      'share',
      line(
        'أَيْنَ تَدْخُلُ الشَّمْسُ فِي الصَّبَاحِ؟',
        'Ayna tadkhulu sh-shamsu fi ṣ-ṣabāḥ?',
        'Where does the sun come in during the morning?'
      ),
      line(
        'عِنْدَ بَابِ الدَّارِ، بِجَانِبِ الْمَقْعَدِ.',
        'ʿInda bābi d-dār, bi-jānibi l-maqʿad.',
        'At the front door, beside the seat.'
      ),
      line(
        'سَنَضَعُ النَّعْنَاعَ عِنْدَ الْبَابِ.',
        'Sanaḍaʿu n-naʿnāʿa ʿinda l-bāb.',
        'We’ll put the mint by the door.'
      ),
      line(
        'سَأَقْطِفُ وَرَقَةً كُلَّمَا دَخَلْتُ.',
        'Sa-aqṭifu waraqatan kullamā dakhalt.',
        'I’ll pick a leaf each time I come in.'
      ),
      'The doorstep becomes a herb shelf. The morning visitors take turns tending it.'
    ),
    path(
      1,
      'trade',
      line(
        'هَلْ عَلَى السَّطْحِ مَكَانٌ لِلزَّرْعِ؟',
        'Hal ʿala s-saṭḥi makānun li-z-zarʿ?',
        'Is there room to grow things on the roof?'
      ),
      line(
        'نَعَمْ، وَأَصْعَدُ إِلَيْهِ كُلَّ يَوْمٍ.',
        'Naʿam, wa-aṣʿadu ilayhi kulla yawm.',
        'Yes, and I go up there every day.'
      ),
      line(
        'سَأَخْتَارُ أَصِيصًا خَفِيفًا لِلسَّطْحِ.',
        'Sa-akhtāru aṣīṣan khafīfan li-s-saṭḥ.',
        'I’ll choose a light pot for the roof.'
      ),
      line(
        'سَأَحْمِلُهُ مَعِي هَذَا الْمَسَاءَ.',
        'Sa-aḥmiluhu maʿī hādha l-masāʾ.',
        'I’ll take it up with me this evening.'
      ),
      'Her old kitchen pot now holds the cut sprigs. The plant lives upstairs.'
    ),
    again(
      38,
      3,
      'A steward is choosing a bright breakfast room. Ask about the morning light.',
      line(
        'يُحِبُّ ضَيْفِي أَنْ يَأْكُلَ فِي الشَّمْسِ.',
        'Yuḥibbu ḍayfī an yaʾkula fi sh-shams.',
        'My guest likes eating in the sun.'
      ),
      0,
      'The morning question works for a guest’s room as well as a kitchen.'
    )
  ),
];
