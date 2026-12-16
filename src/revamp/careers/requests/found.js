// The coastal stand belongs to a fish seller in the Grocer room.
// Discovery belongs to a particular physical desk in each workshop.
import { request, path, line, again } from './form.js';

export const found = [
  request(
    'WRK-FIS-8',
    'Coast',
    4,
    'net',
    'samaka',
    1,
    'Before the fire is lit',
    'Bilal',
    'His empty basket is back at the fish stall. Your mark is on the handle. Someone promised him the first catch.',
    line(
      'وَعَدْتُمُونِي بِسَمَكَةٍ لِلْغَدَاءِ. هَلْ أُشْعِلُ النَّارَ؟',
      'Waʿadtumūnī bi-samakatin li-l-ghadāʾ. Hal ushʿilu n-nār?',
      'You promised me a fish for lunch. Shall I light the fire?'
    ),
    path(
      3,
      'share',
      line(
        'لَمْ نَصِدْ شَيْئًا. هَلْ تَقْبَلُ بَدِيلًا؟',
        'Lam naṣid shayʾan. Hal taqbalu badīlan?',
        'We caught nothing. Would you accept a substitute?'
      ),
      line(
        'نَعَمْ، عِنْدِي أَرُزٌّ. هَلْ عِنْدَكُمْ عَدَسٌ؟',
        'Naʿam, ʿindī aruzz. Hal ʿindakum ʿadas?',
        'Yes, I’ve got rice. Do you have lentils?'
      ),
      line(
        'سَأُرْسِلُ كِيسًا مِنَ الْعَدَسِ.',
        'Sa-ursilu kīsan mina l-ʿadas.',
        'I’ll send a bag of lentils.'
      ),
      line(
        'حَسَنًا، غَدَاؤُنَا الْيَوْمَ أَرُزٌّ وَعَدَسٌ.',
        'Ḥasanan, ghadāʾunā l-yawma aruzzun wa-ʿadas.',
        'All right. Today’s lunch is rice and lentils.'
      ),
      'Bilal hangs a small lentil bag inside the fish basket as a reminder of the second menu.'
    ),
    path(
      4,
      'trade',
      line(
        'لَا سَمَكَ الْيَوْمَ. هَلْ تَنْتَظِرُ إِلَى الْغَدِ؟',
        'Lā samaka l-yawm. Hal tantaẓiru ila l-ghad?',
        'There is no fish today. Can you wait until tomorrow?'
      ),
      line(
        'أَنْتَظِرُ، وَلَكِنْ أَخْبِرُونِي قَبْلَ الظُّهْرِ.',
        'Antaẓir, wa-lākin akhbirūnī qabla ẓ-ẓuhr.',
        'I’ll wait, but let me know before noon.'
      ),
      line(
        'سَنُخْبِرُكَ قَبْلَ الظُّهْرِ.',
        'Sanukhbiruka qabla ẓ-ẓuhr.',
        'We’ll let you know before noon.'
      ),
      line(
        'شُكْرًا. سَأُبْقِي الْحَطَبَ جَافًّا.',
        'Shukran. Sa-ubqi l-ḥaṭaba jāffan.',
        'Thank you. I’ll keep the firewood dry.'
      ),
      'Your board says “News by noon”. Bilal knows what you can promise even on an empty morning.'
    ),
    again(
      5,
      6,
      'A caterer needs a different meal today. Which reply offers one?',
      line(
        'سَيَصِلُ الضُّيُوفُ بَعْدَ سَاعَةٍ. مَا الَّذِي يُمْكِنُ أَنْ نُقَدِّمَهُ؟',
        'Sayaṣilu ḍ-ḍuyūfu baʿda sāʿa. Mā lladhī yumkinu an nuqaddimah?',
        'The guests arrive in an hour. What can we serve?'
      ),
      0,
      'The word for an alternative leaves the caterer time to change the menu.'
    )
  ),

  request(
    'WRK-JOI-1',
    'Farmland',
    14,
    'bench',
    'kursi',
    4,
    'A very tall guest',
    'Idris',
    'A tall man has left a chair at inspection. The seat is sound. On the table, just above it, there are two scuff marks.',
    line(
      'أُرِيدُ كُرْسِيًّا جَدِيدًا. رُكْبَتَايَ تَصْطَدِمَانِ بِالطَّاوِلَةِ.',
      'Urīdu kursiyyan jadīdan. Rukbatāya taṣṭadimāni bi-ṭ-ṭāwila.',
      'I want a new chair. My knees bump against the table.'
    ),
    path(
      2,
      'trade',
      line(
        'هَلْ نَرْفَعُ الطَّاوِلَةَ قَلِيلًا؟',
        'Hal narfaʿu ṭ-ṭāwilata qalīlan?',
        'Shall we raise the table a little?'
      ),
      line(
        'نَعَمْ، فَأَنَا أُحِبُّ كُرْسِيِّي الْقَدِيمَ.',
        'Naʿam, fa-anā uḥibbu kursiyyī l-qadīm.',
        'Yes. I’m rather fond of my old chair.'
      ),
      line(
        'سَنَرْفَعُ الطَّاوِلَةَ قَلِيلًا.',
        'Sanarfaʿu ṭ-ṭāwilata qalīlan.',
        'We’ll raise the table a little.'
      ),
      line(
        'الْآنَ أَجْلِسُ وَأَمُدُّ سَاقَيَّ.',
        'Al-āna ajlisu wa-amuddu sāqayy.',
        'Now I can sit and stretch my legs.'
      ),
      'The chair goes home unchanged. You keep the two scuff marks on the sketch as a measuring point.'
    ),
    path(
      3,
      'share',
      line(
        'أَيْنَ تُرِيدُ أَنْ تَجْلِسَ؟',
        'Ayna turīdu an tajlis?',
        'Where would you like to sit?'
      ),
      line(
        'عِنْدَ الطَّرَفِ، لَكِنَّ هَذَا اللَّوْحَ يُضَايِقُنِي.',
        'ʿInda ṭ-ṭaraf, lākinna hādha l-lawḥa yuḍāyiqunī.',
        'At the end, but this board gets in my way.'
      ),
      line(
        'سَنَتْرُكُ مَكَانًا لِرُكْبَتَيْكَ.',
        'Sanatruku makānan li-rukbatayk.',
        'We’ll leave room for your knees.'
      ),
      line(
        'أَسْتَطِيعُ الْآنَ أَنْ أَجْلِسَ مَعَ أَوْلَادِي.',
        'Astaṭīʿu l-āna an ajlisa maʿa awlādī.',
        'Now I can sit with my children.'
      ),
      'The upholsterer marks a clear place at the end of the table on the family plan.'
    ),
    again(
      19,
      2,
      'A visitor tries the seats in a waiting room. Ask about his preferred place.',
      line(
        'هَذَا الْمَقْعَدُ مُرِيحٌ، وَلَكِنَّهُ بَعِيدٌ عَنِ النَّافِذَةِ.',
        'Hādha l-maqʿadu murīḥ, wa-lākinnahu baʿīdun ʿani n-nāfidha.',
        'This seat is comfortable, but it is a long way from the window.'
      ),
      1,
      'The visitor likes the seat. He wants to choose where to put it.'
    )
  ),

  request(
    'WRK-BIN-1',
    'Library',
    21,
    'book',
    'safha',
    7,
    'The unfinished book',
    'Yusuf',
    'The author has tucked one more page under the cover. He looks away whenever somebody mentions a final page count.',
    line(
      'أُرِيدُ غِلَافًا لِكِتَابِي. لَمْ أَكْتُبِ الصَّفْحَةَ الْأَخِيرَةَ بَعْدُ.',
      'Urīdu ghilāfan li-kitābī. Lam aktubi ṣ-ṣafḥata l-akhīrata baʿd.',
      'I want a cover for my book. I haven’t written the last page yet.'
    ),
    path(
      1,
      'trade',
      line(
        'هَلْ تَحْتَاجُ إِلَى أَوْرَاقٍ بَيْضَاءَ؟',
        'Hal taḥtāju ilā awrāqin bayḍāʾ?',
        'Do you need blank sheets?'
      ),
      line(
        'نَعَمْ، أَكْتُبُ نِهَايَةً جَدِيدَةً كُلَّ لَيْلَةٍ.',
        'Naʿam, aktubu nihāyatan jadīdatan kulla layla.',
        'Yes. Each night I write a new ending.'
      ),
      line(
        'سَأَتْرُكُ أَوْرَاقًا فِي آخِرِ الْكِتَابِ.',
        'Sa-atruku awrāqan fī ākhiri l-kitāb.',
        'I’ll leave some sheets at the back of the book.'
      ),
      line(
        'رُبَّمَا أَكْتُبُ بَدَايَةً أُخْرَى أَيْضًا.',
        'Rubbamā aktubu bidāyatan ukhrā ayḍan.',
        'Perhaps I’ll write another beginning too.'
      ),
      'Yusuf names the blank gathering “The endings”. You stamp its number on the sample.'
    ),
    path(
      2,
      'share',
      line(
        'هَلْ تُرِيدُ أَنْ تُغَيِّرَ تَرْتِيبَ الصَّفَحَاتِ؟',
        'Hal turīdu an tughayyira tartība ṣ-ṣafaḥāt?',
        'Do you want to change the order of the pages?'
      ),
      line(
        'نَعَمْ، رُبَّمَا صَارَ الْفَصْلُ الثَّالِثُ أَوَّلًا.',
        'Naʿam, rubbamā ṣāra l-faṣlu th-thālithu awwalan.',
        'Yes. Chapter three might come first.'
      ),
      line(
        'سَأَرْبِطُ الصَّفَحَاتِ بِشَرِيطَيْنِ.',
        'Sa-arbiṭu ṣ-ṣafaḥāti bi-sharīṭayn.',
        'I’ll tie the pages with two ribbons.'
      ),
      line(
        'أَخِيرًا أَسْتَطِيعُ أَنْ أُقَدِّمَ الْفَصْلَ الثَّالِثَ!',
        'Akhīran astaṭīʿu an uqaddima l-faṣla th-thālith!',
        'At last I can move chapter three to the front!'
      ),
      'The scribe slips a set of removable ties into the book. The first tag now reads “three”.'
    ),
    again(
      23,
      1,
      'A scribe has run out of space. Offer him supplies.',
      line(
        'بَقِيَتْ لِي رِسَالَتَانِ، وَاسْتَعْمَلْتُ آخِرَ وَرَقَةٍ.',
        'Baqiyat lī risālatān, wa-staʿmaltu ākhira waraqa.',
        'I have two more letters to write, and I’ve used the last sheet.'
      ),
      0,
      'Offering blank sheets helps him finish the letters.'
    )
  ),

  request(
    'WRK-GUI-1',
    'Mountain',
    32,
    'road',
    'tariq',
    6,
    'Three speeds',
    'Samir',
    'There are four cups of tea on the rest table. Three are empty. One traveller hasn’t even sat down yet.',
    line(
      'نَحْنُ أَرْبَعَةٌ، وَلِكُلٍّ مِنَّا سُرْعَةٌ. كَيْفَ نَبْقَى مَعًا؟',
      'Naḥnu arbaʿa, wa-li-kullin minnā surʿa. Kayfa nabqā maʿan?',
      'There are four of us, each with our own pace. How do we stay together?'
    ),
    path(
      3,
      'share',
      line(
        'مَنْ يَمْشِي فِي الْمُقَدِّمَةِ؟',
        'Man yamshī fi l-muqaddima?',
        'Who walks at the front?'
      ),
      line(
        'أَنَا أَسْرَعُهُمْ. لَعَلِّي أَمْشِي فِي الْخَلْفِ.',
        'Anā asraʿuhum. Laʿallī amshī fi l-khalf.',
        'I’m the fastest. Perhaps I should walk at the back.'
      ),
      line(
        'سَنَمْشِي بِسُرْعَةِ أَبْطَئِنَا.',
        'Sanamshī bi-surʿati abṭaʾinā.',
        'We’ll walk at the pace of the slowest among us.'
      ),
      line(
        'صَارَ أَخِي يَقُودُنَا، وَهُوَ سَعِيدٌ.',
        'Ṣāra akhī yaqūdunā, wa-huwa saʿīd.',
        'My brother is leading us now, and he’s happy.'
      ),
      'Samir gives the front place to his brother. The porter walks beside Samir at the back.'
    ),
    path(
      2,
      'trade',
      line(
        'أَيْنَ نَتَوَقَّفُ لِلرَّاحَةِ؟',
        'Ayna natawaqqafu li-r-rāḥa?',
        'Where shall we stop to rest?'
      ),
      line(
        'عِنْدَ كُلِّ شَجَرَةٍ كَبِيرَةٍ. نَرَاهَا جَمِيعًا.',
        'ʿInda kulli shajaratin kabīra. Narāhā jamīʿan.',
        'At each large tree. We can all see them.'
      ),
      line(
        'سَنَنْتَظِرُ عِنْدَ كُلِّ شَجَرَةٍ كَبِيرَةٍ.',
        'Sanantaẓiru ʿinda kulli shajaratin kabīra.',
        'We’ll wait at each large tree.'
      ),
      line(
        'وَصَلْنَا مَعًا، وَعَدَدْنَا خَمْسَ شَجَرَاتٍ.',
        'Waṣalnā maʿan, wa-ʿadadnā khamsa shajarāt.',
        'We arrived together and counted five trees.'
      ),
      'Five small green circles mark shared stops on the next copy of your map.'
    ),
    again(
      31,
      5,
      'A porter is arranging a line of carts. Ask about the leader.',
      line(
        'الْعَرَبَاتُ جَاهِزَةٌ. نَحْتَاجُ إِلَى مَنْ يَدُلُّنَا عَلَى الطَّرِيقِ.',
        'Al-ʿarabātu jāhiza. Naḥtāju ilā man yadullunā ʿala ṭ-ṭarīq.',
        'The carts are ready. We need someone to show us the way.'
      ),
      0,
      'The question about who walks first helps choose the leader.'
    )
  ),
];
