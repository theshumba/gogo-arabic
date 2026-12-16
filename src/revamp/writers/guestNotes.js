// Information a visitor hands over in a note, order, register or conversation.
export const guestNotes = {
  'STR-LIB-02/1': {
    heading: 'Lay out the two entries',
    steps: ['Find the shorter text.', 'Now find the shortest work with its own cover.'],
    order: [2, 0],
    clue: 'The folded sheet wins on words. Only the two-page volume is bound.',
    rows: [
      {
        ar: 'ثَلَاثُونَ كَلِمَةً بَيْنَ غِلَافَيْنِ.',
        tr: 'Thalāthūna kalimatan bayna ghilāfayn.',
        en: 'Thirty words between two covers.',
      },
      { ar: 'مِلَفُّ الْعَنَاوِينِ.', tr: 'Milaffu l-ʿanāwīn.', en: 'A file of titles.' },
      {
        ar: 'عِشْرُونَ كَلِمَةً عَلَى وَرَقَةٍ.',
        tr: 'ʿIshrūna kalimatan ʿalā waraqah.',
        en: 'Twenty words on a sheet.',
      },
    ],
  },
  'STR-LIB-06/1': {
    heading: 'A box and a margin',
    steps: [
      'Which observation goes in the box for today?',
      'Place the dated observation of the dripping in the margin.',
    ],
    order: [1, 2],
    clue: 'Leave out the claim that there has never been a leak.',
    rows: [
      {
        ar: 'لَمْ يَتَسَرَّبِ الْمَاءُ قَطُّ.',
        tr: 'Lam yatasarrabi l-māʾu qaṭṭ.',
        en: 'There has never been a leak.',
      },
      { ar: 'الْيَوْمَ لَا بَلَلَ.', tr: 'Al-yawma lā balal.', en: 'No dampness today.' },
      {
        ar: 'سَقَطَتْ قَطَرَاتٌ أَمْسِ.',
        tr: 'Saqaṭat qaṭarātun ams.',
        en: 'Drops fell yesterday.',
      },
    ],
  },
  'STR-LIB-08/1': {
    heading: 'Three readings of a single word',
    steps: [
      'Put aside the meaning that needs a person watching in secret.',
      'Set aside the part of the body.',
      'Which meaning fits the palms and the pool?',
    ],
    order: [1, 0, 2],
    clue: 'The first two could watch something. The last meaning fits something flowing through a valley.',
    rows: [
      { ar: 'عَيْنٌ تُبْصِرُ.', tr: 'ʿAynun tubṣir.', en: 'An eye that sees.' },
      {
        ar: 'عَيْنٌ تَنْقُلُ الْأَخْبَارَ سِرًّا.',
        tr: 'ʿAynun tanqulu l-akhbāra sirran.',
        en: 'A spy who passes on news in secret.',
      },
      {
        ar: 'عَيْنٌ يَنْبَعُ مِنْهَا الْمَاءُ.',
        tr: 'ʿAynun yanbaʿu minhā l-māʾ.',
        en: 'A spring from which water rises.',
      },
    ],
  },
  'STR-LIB-12/1': {
    heading: 'An interruption is no permission',
    steps: ['Choose the one detail that could authorise collection.'],
    order: [2],
    clue: 'A familiar voice and a family connection tell you who he is. Only Nadim can say who may collect his book.',
    rows: [
      { ar: 'هُوَ أَخُو نَدِيمٍ.', tr: 'Huwa akhū Nadīm.', en: 'He is Nadim’s brother.' },
      {
        ar: 'يُقَاطِعُ مِثْلَ أَخِيهِ.',
        tr: 'Yuqāṭiʿu mithla akhīh.',
        en: 'He interrupts like his brother.',
      },
      {
        ar: 'أَذِنَ نَدِيمٌ لِأَخِيهِ بِالِاسْتِلَامِ.',
        tr: 'Adhina Nadīmun li-akhīhi bi-l-istilām.',
        en: 'Nadim gave his brother permission to collect it.',
      },
    ],
  },
  'STR-MKT-03/1': {
    heading: 'Look under the shopping list',
    steps: [
      'The cook has drawn yesterday’s pots. Read the pair of pots.',
      'Add the amount for each.',
      'Work out the total to order today.',
    ],
    order: [2, 0, 1],
    clue: 'There are two circles, one for each pot. Each needs five onions.',
    rows: [
      { ar: 'خَمْسٌ لِكُلِّ قِدْرٍ.', tr: 'Khamsun li-kulli qidr.', en: 'Five for each pot.' },
      {
        ar: 'عَشْرُ بَصَلَاتٍ لِلْقِدْرَيْنِ.',
        tr: 'ʿAshru baṣalātin li-l-qidrayn.',
        en: 'Ten onions for both pots.',
      },
      { ar: 'قِدْرَانِ لِلْحَسَاءِ.', tr: 'Qidrāni li-l-ḥasāʾ.', en: 'Two soup pots.' },
      { ar: 'سَبْعُ بَصَلَاتٍ فَقَطْ.', tr: 'Sabʿu baṣalātin faqaṭ.', en: 'Only seven onions.' },
    ],
  },
  'STR-MKT-05/1': {
    heading: 'Count what belongs to you',
    steps: [
      'What is the correct change from ten after a price of seven?',
      'How many coins go back to the seller?',
    ],
    order: [1, 2],
    clue: 'Count from seven to ten. The fourth coin must go back.',
    rows: [
      { ar: 'أَرْبَعَةُ دَرَاهِمَ.', tr: 'Arbaʿatu darāhim.', en: 'Four dirhams.' },
      { ar: 'ثَلَاثَةُ دَرَاهِمَ.', tr: 'Thalāthatu darāhim.', en: 'Three dirhams.' },
      { ar: 'دِرْهَمٌ وَاحِدٌ.', tr: 'Dirhamun wāḥid.', en: 'One dirham.' },
    ],
  },
  'STR-MKT-09/1': {
    heading: 'The school purchase order',
    steps: [
      'First, keep the quantity.',
      'Set the size requirement beside it.',
      'Finish with the deadline.',
    ],
    order: [3, 0, 2],
    clue: 'The buyer needs forty equal pieces when spring begins. There was no request for expensive decoration.',
    rows: [
      { ar: 'بِحَجْمٍ وَاحِدٍ.', tr: 'Bi-ḥajmin wāḥid.', en: 'All one size.' },
      {
        ar: 'بِزَخْرَفَةٍ غَالِيَةٍ.',
        tr: 'Bi-zakhrafatin ghāliyah.',
        en: 'With costly decoration.',
      },
      {
        ar: 'عِنْدَ حُلُولِ الرَّبِيعِ.',
        tr: 'ʿInda ḥulūli r-rabīʿ.',
        en: 'By the coming of spring.',
      },
      { ar: 'أَرْبَعُونَ قِطْعَةً.', tr: 'Arbaʿūna qiṭʿah.', en: 'Forty pieces.' },
    ],
  },
  'STR-MKT-11/1': {
    heading: 'Strong praise needs a source',
    steps: ['Which sentence recounts something you know first hand?'],
    order: [1],
    clue: 'Choose a particular action you witnessed. Speaking for the entire market would require many conversations.',
    rows: [
      { ar: 'يُحِبُّهُ الْجَمِيعُ.', tr: 'Yuḥibbuhu l-jamīʿ.', en: 'Everyone likes him.' },
      {
        ar: 'شَاهَدْتُهُ يُعِيدُ الْمِحْفَظَةَ.',
        tr: 'Shāhadtuhu yuʿīdu l-miḥfaẓah.',
        en: 'I saw him give the purse back.',
      },
      {
        ar: 'لَمْ يُخْطِئْ فِي حَيَاتِهِ.',
        tr: 'Lam yukhṭiʾ fī ḥayātih.',
        en: 'He has never made a mistake.',
      },
    ],
  },
  'STR-FRM-02/1': {
    heading: 'Three things to remember',
    steps: [
      'Put the herder’s name first.',
      'Give her location next.',
      'Save the place of discovery for the final line.',
    ],
    order: [1, 2, 0],
    clue: 'Name Maryam, then the red gate where she stands, then the bridge where the lamb was found.',
    rows: [
      { ar: 'عِنْدَ الْجِسْرِ.', tr: 'ʿInda l-jisr.', en: 'By the bridge.' },
      { ar: 'مَرْيَمُ الرَّاعِيَةُ.', tr: 'Maryamu r-rāʿiyah.', en: 'Maryam the herder.' },
      {
        ar: 'بِجَانِبِ الْبَابِ الْأَحْمَرِ.',
        tr: 'Bi-jānibi l-bābi l-aḥmar.',
        en: 'Beside the red gate.',
      },
    ],
  },
  'STR-FRM-04/1': {
    heading: 'Only one of the nine',
    steps: ['Which question would distinguish the nephew from the rest?'],
    order: [0],
    clue: 'All nine are in blue caps in the same field. Just one looks after the gate.',
    rows: [
      {
        ar: 'مَنْ يَحْمِلُ مِفْتَاحَ الْبَوَّابَةِ؟',
        tr: 'Man yaḥmilu miftāḥa l-bawwābah?',
        en: 'Who carries the gate key?',
      },
      {
        ar: 'مَنْ يَعْمَلُ فِي الْحَقْلِ الْبَعِيدِ؟',
        tr: 'Man yaʿmalu fi l-ḥaqli l-baʿīd?',
        en: 'Who works in the far field?',
      },
      {
        ar: 'مَنْ يَلْبَسُ قُبَّعَةً زَرْقَاءَ؟',
        tr: 'Man yalbasu qubbaʿatan zarqāʾ?',
        en: 'Who wears a blue cap?',
      },
    ],
  },
  'STR-FRM-11/1': {
    heading: 'Eleven seed labels',
    steps: [
      'Find the ground grain.',
      'Take out what comes from the baker’s oven.',
      'Find the liquid pressed from seeds.',
      'Lift what comes from a loom.',
    ],
    order: [2, 8, 1, 5],
    clue: 'The four products are flour, bread, oil and cloth. Leave the seven plant names on their packets.',
    rows: [
      { ar: 'قَمْحٌ.', tr: 'Qamḥ.', en: 'Wheat.' },
      { ar: 'زَيْتٌ.', tr: 'Zayt.', en: 'Oil.' },
      { ar: 'دَقِيقٌ.', tr: 'Daqīq.', en: 'Flour.' },
      { ar: 'فُولٌ.', tr: 'Fūl.', en: 'Broad beans.' },
      { ar: 'شَعِيرٌ.', tr: 'Shaʿīr.', en: 'Barley.' },
      { ar: 'قُمَاشٌ.', tr: 'Qumāsh.', en: 'Cloth.' },
      { ar: 'سِمْسِمٌ.', tr: 'Simsim.', en: 'Sesame.' },
      { ar: 'قُطْنٌ.', tr: 'Quṭn.', en: 'Cotton.' },
      { ar: 'خُبْزٌ.', tr: 'Khubz.', en: 'Bread.' },
      { ar: 'عَدَسٌ.', tr: 'ʿAdas.', en: 'Lentils.' },
      { ar: 'ذُرَةٌ.', tr: 'Dhurah.', en: 'Maize.' },
    ],
  },
  'STR-FRM-12/1': {
    heading: 'One little word',
    steps: ['Set the phrase that caused the confusion.', 'Now set the words for a dry bank.'],
    order: [0, 2],
    clue: 'The cart is beside the water. The driver first used the word meaning in.',
    rows: [
      { ar: 'فِي الْقَنَاةِ.', tr: 'Fi l-qanāh.', en: 'In the canal.' },
      { ar: 'عَبْرَ الْقَنَاةِ.', tr: 'ʿAbra l-qanāh.', en: 'Across the canal.' },
      {
        ar: 'عَلَى ضَفَّةِ الْقَنَاةِ.',
        tr: 'ʿAlā ḍaffati l-qanāh.',
        en: 'On the bank of the canal.',
      },
    ],
  },
  'STR-CMP-02/1': {
    heading: 'The council slip',
    steps: [
      'Bring the rider the sentence in which noon replaces dawn and the eastern well stays the destination.',
    ],
    order: [1],
    clue: 'Time is the part that changed. The direction is still the same.',
    rows: [
      {
        ar: 'تَغَيَّرَتِ الْوِجْهَةُ وَبَقِيَ الْمَوْعِدُ.',
        tr: 'Taghayyarati l-wijhatu wa-baqiya l-mawʿid.',
        en: 'The destination changed and the time stayed the same.',
      },
      {
        ar: 'تَغَيَّرَ الْمَوْعِدُ وَبَقِيَتِ الْوِجْهَةُ.',
        tr: 'Taghayyara l-mawʿidu wa-baqiyati l-wijhah.',
        en: 'The time changed and the destination stayed the same.',
      },
    ],
  },
  'STR-CMP-03/1': {
    heading: 'Mark the moving things',
    steps: [
      'Which landmark belongs on both maps in the same place?',
      'Which feature needs a new position?',
    ],
    order: [2, 0],
    clue: 'The well remains. It is the tent circle that moves.',
    rows: [
      { ar: 'دَائِرَةُ الْخِيَامِ.', tr: 'Dāʾiratu l-khiyām.', en: 'The ring of tents.' },
      { ar: 'تَارِيخُ الرَّسْمِ.', tr: 'Tārīkhu r-rasm.', en: 'The date of the drawing.' },
      { ar: 'مَكَانُ الْبِئْرِ.', tr: 'Makānu l-biʾr.', en: 'The site of the well.' },
    ],
  },
  'STR-CMP-09/1': {
    heading: 'The custom at this table',
    steps: [
      'In this Camp, what comes before questions about the journey?',
      'Which evening will be hers to speak, if she chooses?',
    ],
    order: [1, 0],
    clue: 'Offer food and rest first. This is only the second evening. Here, the guest is given until the third.',
    rows: [
      {
        ar: 'مَسَاءُ الْيَوْمِ الثَّالِثِ.',
        tr: 'Masāʾu l-yawmi th-thālith.',
        en: 'The third evening.',
      },
      { ar: 'الطَّعَامُ وَالرَّاحَةُ.', tr: 'Aṭ-ṭaʿāmu wa-r-rāḥah.', en: 'Food and rest.' },
      {
        ar: 'مَسَاءُ الْيَوْمِ الْأَوَّلِ.',
        tr: 'Masāʾu l-yawmi l-awwal.',
        en: 'The first evening.',
      },
    ],
  },
  'STR-CMP-10/1': {
    heading: 'A message from the host',
    steps: [
      'Set the number of missing companions first.',
      'The host pencilled in one hour. Which line agrees?',
      'The host also marked a hill. Which words name it?',
    ],
    order: [2, 0, 1],
    clue: 'The traveller was with two friends at the hill an hour ago.',
    rows: [
      { ar: 'قَبْلَ سَاعَةٍ.', tr: 'Qabla sāʿah.', en: 'An hour ago.' },
      { ar: 'عِنْدَ التَّلِّ.', tr: 'ʿInda t-tall.', en: 'By the hill.' },
      { ar: 'رَفِيقَانِ.', tr: 'Rafīqān.', en: 'Two companions.' },
      { ar: 'يَوْمَ أَمْسِ.', tr: 'Yawma ams.', en: 'Yesterday.' },
    ],
  },
  'STR-MTN-01/1': {
    heading: 'The soup ledger',
    steps: [
      'Enter the party size.',
      'Count the three people seated.',
      'How many are still away from the table?',
    ],
    order: [1, 2, 0],
    clue: 'Four places and just three people. There is a bowl for one more.',
    rows: [
      { ar: 'شَخْصٌ وَاحِدٌ.', tr: 'Shakhṣun wāḥid.', en: 'One person.' },
      { ar: 'أَرْبَعَةُ أَشْخَاصٍ.', tr: 'Arbaʿatu ashkhāṣ.', en: 'Four people.' },
      { ar: 'ثَلَاثَةُ أَشْخَاصٍ.', tr: 'Thalāthatu ashkhāṣ.', en: 'Three people.' },
    ],
  },
  'STR-MTN-03/1': {
    heading: 'The joiner’s sketches',
    steps: ['Find a square window above a narrow arch.'],
    order: [2],
    clue: 'Check the shape of the window as well as the width of the arch.',
    rows: [
      {
        ar: 'نَافِذَةٌ مُسْتَدِيرَةٌ فَوْقَ قَوْسٍ ضَيِّقٍ.',
        tr: 'Nāfidhatun mustadīratun fawqa qawsin ḍayyiq.',
        en: 'A round window above a narrow arch.',
      },
      {
        ar: 'نَافِذَةٌ مُرَبَّعَةٌ فَوْقَ قَوْسٍ وَاسِعٍ.',
        tr: 'Nāfidhatun murabbaʿatun fawqa qawsin wāsiʿ.',
        en: 'A square window above a wide arch.',
      },
      {
        ar: 'نَافِذَةٌ مُرَبَّعَةٌ فَوْقَ قَوْسٍ ضَيِّقٍ.',
        tr: 'Nāfidhatun murabbaʿatun fawqa qawsin ḍayyiq.',
        en: 'A square window above a narrow arch.',
      },
    ],
  },
  'STR-MTN-06/1': {
    heading: 'The courier’s request',
    steps: [
      'Separate the person the courier asked for.',
      'Now find what he could sit on.',
      'What else could you offer for the wet shoes?',
    ],
    order: [0, 2, 1],
    clue: 'The postmaster is the only one he requested. You can offer a seat and a dry towel.',
    rows: [
      { ar: 'أَمِينُ الْبَرِيدِ.', tr: 'Amīnu l-barīd.', en: 'The postmaster.' },
      { ar: 'مِنْشَفَةٌ جَافَّةٌ.', tr: 'Minshafatun jāffah.', en: 'A dry towel.' },
      { ar: 'مَقْعَدٌ خَالٍ.', tr: 'Maqʿadun khāl.', en: 'A free seat.' },
    ],
  },
  'STR-MTN-10/1': {
    heading: 'Take over the count',
    steps: [
      'What comes right after the pupil’s last number?',
      'Count one more to help her while she points.',
    ],
    order: [2, 1],
    clue: 'Twenty-seven is followed by twenty-eight and then twenty-nine.',
    rows: [
      {
        ar: 'سَبْعٌ وَعِشْرُونَ خُطْوَةً.',
        tr: 'Sabʿun wa-ʿishrūna khuṭwah.',
        en: 'Twenty-seven steps.',
      },
      {
        ar: 'تِسْعٌ وَعِشْرُونَ خُطْوَةً.',
        tr: 'Tisʿun wa-ʿishrūna khuṭwah.',
        en: 'Twenty-nine steps.',
      },
      {
        ar: 'ثَمَانٍ وَعِشْرُونَ خُطْوَةً.',
        tr: 'Thamānin wa-ʿishrūna khuṭwah.',
        en: 'Twenty-eight steps.',
      },
    ],
  },
  'STR-CST-01/1': {
    heading: 'Bring the sentence home',
    steps: [
      'Choose the person the sailor will wait for.',
      'Place the meeting spot in the middle.',
      'End with the time.',
    ],
    order: [2, 0, 1],
    clue: 'His sister, the bench and the sunset. Read all three as one sentence.',
    rows: [
      {
        ar: 'عِنْدَ الْمَقْعَدِ الْقَدِيمِ.',
        tr: 'ʿInda l-maqʿadi l-qadīm.',
        en: 'By the old bench.',
      },
      { ar: 'وَقْتَ الْغُرُوبِ.', tr: 'Waqta l-ghurūb.', en: 'At sunset.' },
      { ar: 'أَنْتَظِرُ أُخْتِي.', tr: 'Antaẓiru ukhtī.', en: 'I await my sister.' },
    ],
  },
  'STR-CST-02/1': {
    heading: 'The ferry register',
    steps: ['Find the name from the family’s invitation.', 'Choose the ship still at the quay.'],
    order: [1, 0],
    clue: 'The invitation carries one word. The ship they can see carries two.',
    rows: [
      { ar: 'نَجْمُ الصَّبَاحِ.', tr: 'Najmu ṣ-ṣabāḥ.', en: 'Morning Star.' },
      { ar: 'الصَّبَاحُ.', tr: 'Aṣ-ṣabāḥ.', en: 'Morning.' },
      { ar: 'نَجْمُ الْمَسَاءِ.', tr: 'Najmu l-masāʾ.', en: 'Evening Star.' },
    ],
  },
  'STR-CST-06/1': {
    heading: 'A bird in each box',
    steps: [
      'Three birds are circling the ship. Which count belongs outside the form?',
      'Which number matches the four on the roof?',
    ],
    order: [1, 2],
    clue: 'Keep the three flying birds separate from the four perched above the office.',
    rows: [
      { ar: 'سَبْعَةُ طُيُورٍ.', tr: 'Sabʿatu ṭuyūr.', en: 'Seven birds.' },
      { ar: 'ثَلَاثَةُ طُيُورٍ.', tr: 'Thalāthatu ṭuyūr.', en: 'Three birds.' },
      { ar: 'أَرْبَعَةٌ عَلَى السَّطْحِ.', tr: 'Arbaʿatun ʿala s-saṭḥ.', en: 'Four on the roof.' },
    ],
  },
  'STR-CST-07/1': {
    heading: 'Four entries for the collector',
    steps: [
      'Match the private family joke.',
      'Find the name from the hour of the first crossing.',
      'What grew next to the captain’s house?',
      'Finish with what the returning sailor did first.',
    ],
    order: [2, 3, 0, 1],
    clue: 'Thursday stays private. Dawn gives a time, the palm is a tree and the returning sailor greeted his family.',
    rows: [
      {
        ar: 'النَّخْلَةُ بِجَانِبِ الْبَيْتِ.',
        tr: 'An-nakhlatu bi-jānibi l-bayt.',
        en: 'The palm beside the house.',
      },
      {
        ar: 'التَّحِيَّةُ عِنْدَ الْعَوْدَةِ.',
        tr: 'At-taḥiyyatu ʿinda l-ʿawdah.',
        en: 'The greeting on coming home.',
      },
      {
        ar: 'الْخَمِيسُ سِرٌّ عَائِلِيٌّ.',
        tr: 'Al-khamīsu sirrun ʿāʾilī.',
        en: 'Thursday, a family secret.',
      },
      {
        ar: 'الْفَجْرُ وَقْتُ الْعُبُورِ.',
        tr: 'Al-fajru waqtu l-ʿubūr.',
        en: 'Dawn, the hour of crossing.',
      },
    ],
  },
  'STR-CST-11/1': {
    heading: 'Time before the sailing',
    steps: ['Choose the number of minutes the passenger has left to decide.'],
    order: [2],
    clue: 'A quarter of an hour is fifteen minutes.',
    rows: [
      { ar: 'عَشْرُ دَقَائِقَ.', tr: 'ʿAshru daqāʾiq.', en: 'Ten minutes.' },
      { ar: 'نِصْفُ سَاعَةٍ.', tr: 'Niṣfu sāʿah.', en: 'Half an hour.' },
      { ar: 'خَمْسَ عَشْرَةَ دَقِيقَةً.', tr: 'Khamsa ʿashrata daqīqah.', en: 'Fifteen minutes.' },
    ],
  },
  'STR-PAL-02/1': {
    heading: 'Two papers in one envelope',
    steps: [
      'Set aside the copyist’s week of work for safekeeping.',
      'Find the paper that records her attendance.',
    ],
    order: [2, 0],
    clue: 'An invitation tells you why you were invited. The attendance card bears your entry details.',
    rows: [
      { ar: 'بَطَاقَةُ الْحُضُورِ.', tr: 'Biṭāqatu l-ḥuḍūr.', en: 'Attendance card.' },
      { ar: 'خَتْمُ الْمَكْتَبِ.', tr: 'Khatmu l-maktab.', en: 'Office seal.' },
      { ar: 'نُسْخَةُ الدَّعْوَةِ.', tr: 'Nuskhatu d-daʿwah.', en: 'Copy of the invitation.' },
    ],
  },
  'STR-PAL-04/1': {
    heading: 'A letter in three parts',
    steps: ['Keep the room number.', 'Set the time next. Leave the visitor’s guess on the desk.'],
    order: [1, 2],
    clue: 'The letter names the second hall and noon. It says nothing about a prize.',
    rows: [
      {
        ar: 'يُرِيدُونَ مَنْحِي جَائِزَةً.',
        tr: 'Yurīdūna manḥī jāʾizah.',
        en: 'They want to give me a prize.',
      },
      { ar: 'الْقَاعَةُ الثَّانِيَةُ.', tr: 'Al-qāʿatu th-thāniyah.', en: 'The second hall.' },
      {
        ar: 'السَّاعَةُ الثَّانِيَةَ عَشْرَةَ ظُهْرًا.',
        tr: 'As-sāʿatu th-thāniyata ʿashrata ẓuhran.',
        en: 'Twelve noon.',
      },
    ],
  },
  'STR-PAL-06/1': {
    heading: 'On the stonecutter’s card',
    steps: [
      'Keep the greeting.',
      'Take out the one that could be read as setting aside the garden for visitors alone.',
    ],
    order: [1, 0],
    clue: 'Start with the word for welcome. A different preposition can make the same visitors sound like owners.',
    rows: [
      {
        ar: 'الْحَدِيقَةُ لِلزُّوَّارِ.',
        tr: 'Al-ḥadīqatu li-z-zuwwār.',
        en: 'The garden is for the visitors.',
      },
      {
        ar: 'مَرْحَبًا بِزُوَّارِ الْحَدِيقَةِ.',
        tr: 'Marḥaban bi-zuwwāri l-ḥadīqah.',
        en: 'Welcome to the garden’s visitors.',
      },
    ],
  },
  'STR-PAL-07/1': {
    heading: 'Choose the right list',
    steps: ['Find the short label that fits the visitor’s request to withdraw the old petition.'],
    order: [2],
    clue: 'She wants to take the old petition back. She is happy with the settlement.',
    rows: [
      {
        ar: 'تَقْدِيمُ عَرِيضَةٍ جَدِيدَةٍ.',
        tr: 'Taqdīmu ʿarīḍatin jadīdah.',
        en: 'Submitting a new petition.',
      },
      {
        ar: 'تَعْدِيلُ عَرِيضَةٍ سَابِقَةٍ.',
        tr: 'Taʿdīlu ʿarīḍatin sābiqah.',
        en: 'Amending a previous petition.',
      },
      { ar: 'سَحْبُ عَرِيضَةٍ.', tr: 'Saḥbu ʿarīḍah.', en: 'Withdrawing a petition.' },
    ],
  },
  'STR-PAL-09/1': {
    heading: 'How far has the idea travelled?',
    steps: [
      'Name the idea offered to the group.',
      'Name the discussion yet to happen.',
      'Leave the final decision until the end.',
    ],
    order: [1, 2, 0],
    clue: 'An idea is proposed. The group discusses it. A decision may follow.',
    rows: [
      { ar: 'قَرَارٌ.', tr: 'Qarār.', en: 'Decision.' },
      { ar: 'اِقْتِرَاحٌ.', tr: 'Iqtirāḥ.', en: 'Proposal.' },
      { ar: 'مُنَاقَشَةٌ.', tr: 'Munāqashah.', en: 'Discussion.' },
    ],
  },
  'STR-PAL-11/1': {
    heading: 'A meeting on her terms',
    steps: ['Which message leaves the decision with Sakina?'],
    order: [1],
    clue: 'Ask the question and give her room to answer.',
    rows: [
      {
        ar: 'وَعَدْتُهُ بِاللِّقَاءِ.',
        tr: 'Waʿadtuhu bi-l-liqāʾ.',
        en: 'I promised him the meeting.',
      },
      {
        ar: 'هَلْ تُنَاسِبُكِ الزِّيَارَةُ؟',
        tr: 'Hal tunāsibuki z-ziyārah?',
        en: 'Would the visit suit you?',
      },
      { ar: 'سَيَدْخُلُ الْآنَ.', tr: 'Sayadkhulu l-ān.', en: 'He’ll come in now.' },
    ],
  },
};
