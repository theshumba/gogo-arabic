import { edition, page, ink, line } from './forms.js';
export const plays = [
  edition(
    'PLA-2',
    'Library',
    'A very small sneeze',
    'Huda has given Leen and Layla one step between the Library and the tea room. They can perform a comedy there if they whisper. A torn note appears to say that the Library itself has caught a cold. Can you find the first word?',
    [
      page(
        'The step',
        'Huda',
        'daraj',
        'The actors meet on the step between two rooms. Leen stands on the Library side. Layla has come from the tea room with an empty tray. Have each of them name one rule.',
        'Where may they whisper?',
        line('نَهْمِسُ *عَلَى *الدَّرَجَةِ.', 'Nahmisu ʿala d-darajah.', 'We whisper on the step.'),
        ink(
          'هُنَا لَا نَتَكَلَّمُ.',
          'Hunā lā natakallam.',
          'Here we don’t talk.',
          'Leen turns towards the silent readers.'
        ),
        ink(
          'هَذِهِ غُرْفَةُ الْهُدُوءِ.',
          'Hādhihi ghurfatu l-hudūʾ.',
          'This is the quiet room.',
          'Leen almost closes the door.'
        ),
        ink(
          'وَهُنَا لَا تَدْخُلُ الْكُتُبُ.',
          'Wa-hunā lā tadkhulu l-kutub.',
          'And here no books come in.',
          'Layla bars the tea room with her tray.'
        ),
        ink(
          'وَهُنَا نَهْمِسُ فَقَطْ.',
          'Wa-hunā nahmisu faqaṭ.',
          'And here we only whisper.',
          'She claims the step for both of them.'
        )
      ),
      page(
        'Something on the tray',
        'Rima',
        'waraqa',
        'A little folded paper has turned up on the tray. Leen spots it. Layla has yet to notice it. Make her answer as a tea server would.',
        'What has she carried in?',
        line(
          'حَمَلَتْ *وَرَقَةً عَلَى الصِّينِيَّةِ.',
          'Ḥamalat waraqatan ʿala ṣ-ṣīniyyah.',
          'She carried a piece of paper on the tray.'
        ),
        ink(
          'عَلَى صِينِيَّتِكِ وَرَقَةٌ.',
          'ʿAlā ṣīniyyatiki waraqah.',
          'There’s a piece of paper on your tray.',
          'Leen points with one finger.'
        ),
        ink(
          'مَا هَذَا تَحْتَ يَدِكِ؟',
          'Mā hādhā taḥta yadik?',
          'What’s that under your hand?',
          'Leen leans sideways.'
        ),
        ink(
          'طَلَبٌ آخَرُ لِلشَّايِ؟',
          'Ṭalabun ākharu li-sh-shāy?',
          'Another order for tea?',
          'Layla counts the empty places.'
        ),
        ink(
          'أَيْنَ الْكُوبُ؟',
          'Ayna l-kūb?',
          'Where’s the cup?',
          'She turns the tray upside down.'
        )
      ),
      page(
        'The missing edge',
        'Leen',
        'mumazzaq',
        'The note falls. One corner has been torn away. Let Leen find the damage and Layla offer the wrong kind of help.',
        'What’s missing?',
        line('يَنْقُصُهَا *طَرَفٌ.', 'Yanquṣuhā ṭaraf.', 'An edge is missing.'),
        ink(
          'هَذِهِ الْوَرَقَةُ مُمَزَّقَةٌ.',
          'Hādhihi l-waraqatu mumazzaqah.',
          'This note is torn.',
          'Leen holds the paper up.'
        ),
        ink('أَيْنَ طَرَفُهَا؟', 'Ayna ṭarafuhā?', 'Where’s its corner?', 'She searches the tray.'),
        ink('عِنْدِي سُكَّرٌ.', 'ʿIndī sukkar.', 'I’ve got sugar.', 'Layla offers a spoon.'),
        ink(
          'هَلْ تُرِيدِينَ عَسَلًا؟',
          'Hal turīdīna ʿasalā?',
          'Would you like honey?',
          'She offers the whole jar.'
        )
      ),
      page(
        'Read what you can',
        'Leen',
        'maktaba',
        'Read just the two surviving words. Keep the strange thought in the women’s voices. Layla has never seen a building sneeze.',
        'What is the last action on the slip?',
        line('الْمَكْتَبَةِ *عَطَسَتْ.', 'Al-maktabati ʿaṭasat.', '…the Library sneezed.'),
        ink(
          'هُنَا «الْمَكْتَبَةِ عَطَسَتْ».',
          'Hunā “al-maktabati ʿaṭasat”.',
          'Here it says “…the Library sneezed.”',
          'Leen covers the missing bit.'
        ),
        ink(
          'أَقْرَأُ كَلِمَتَيْنِ، «الْمَكْتَبَةِ عَطَسَتْ».',
          'Aqraʾu kalimatayn, “al-maktabati ʿaṭasat”.',
          'I can read two words, “…the Library sneezed.”',
          'She taps the two words.'
        ),
        ink(
          'الْمَكْتَبَةُ كُلُّهَا؟',
          'Al-maktabatu kulluhā?',
          'The whole Library?',
          'Layla opens her arms very wide.'
        ),
        ink(
          'وَأَيْنَ أَنْفُهَا؟',
          'Wa-ayna anfuhā?',
          'And where’s its nose?',
          'She peers at the handle of the door.'
        )
      ),
      page(
        'One sneeze or two?',
        'Huda',
        'udhun',
        'Somebody sneezes again beyond the door. The actors stop. A pause is enough for a quiet performance. Let them listen and count.',
        'How often has it happened?',
        line('سَمِعْنَاهَا *مَرَّتَيْنِ.', 'Samiʿnāhā marratayn.', 'We heard it twice.'),
        ink(
          'هَلْ سَمِعْتِ ذَلِكَ؟',
          'Hal samiʿti dhālik?',
          'Did you hear that?',
          'Leen puts a hand to her ear.'
        ),
        ink(
          'هُنَاكَ عَطْسَةٌ أُخْرَى.',
          'Hunāka ʿaṭsatun ukhrā.',
          'There’s another sneeze.',
          'She holds still with her hand halfway up.'
        ),
        ink(
          'هَذِهِ الثَّانِيَةُ.',
          'Hādhihi th-thāniyah.',
          'That’s the second one.',
          'Layla raises two fingers.'
        ),
        ink(
          'عَطْسَتَانِ فِي دَقِيقَةٍ!',
          'ʿAṭsatāni fī daqīqah!',
          'Two sneezes in a minute!',
          'She passes the tray from hand to hand.'
        )
      ),
      page(
        'A window open',
        'Rima',
        'nafidha',
        'Now Leen can look through the door. Find a real reason for the cold in the room. Layla immediately decides something must be done about the building.',
        'Which opening lets the wind in?',
        line(
          'الرِّيحُ تَدْخُلُ مِنَ *النَّافِذَةِ.',
          'Ar-rīḥu tadkhulu mina n-nāfidhah.',
          'The wind is coming in through the window.'
        ),
        ink(
          'النَّافِذَةُ مَفْتُوحَةٌ.',
          'An-nāfidhatu maftūḥah.',
          'The window’s open.',
          'The corner of the note flutters.'
        ),
        ink(
          'هُنَا هَوَاءٌ بَارِدٌ.',
          'Hunā hawāʾun bārid.',
          'There’s cold air here.',
          'Leen draws her hands into her sleeves.'
        ),
        ink(
          'إِذَنْ أَصَابَ الْمَكْتَبَةَ زُكَامٌ!',
          'Idhan aṣāba l-maktabata zukām!',
          'Then the Library’s caught a cold!',
          'Layla tiptoes away from the draught.'
        ),
        ink(
          'أَعْرِفُ الْآنَ سَبَبَ الْعَطْسِ.',
          'Aʿrifu l-āna sababa l-ʿaṭs.',
          'Now I know what caused the sneezing.',
          'She examines the doorway very seriously.'
        )
      ),
      page(
        'Three cupboards',
        'Layla',
        'battaniya',
        'Layla has gone through the linen cupboard. Give Leen a question about what she fetched. Layla answers as if covering a room were the easiest thing in the world.',
        'What has she fetched?',
        line('جَاءَتْ *بِبَطَّانِيَّةٍ.', 'Jāʾat bi-baṭṭāniyyah.', 'She brought a blanket.'),
        ink(
          'مَا هَذَا عَلَى كَتِفِكِ؟',
          'Mā hādhā ʿalā katifik?',
          'What’s that on your shoulder?',
          'Leen edges towards the step.'
        ),
        ink(
          'أَأَفْرَغْتِ الْخِزَانَةَ؟',
          'A-afraghti l-khizānah?',
          'Have you emptied the cupboard?',
          'She looks anxiously into the tea room.'
        ),
        ink(
          'بَطَّانِيَّةٌ لِلْمَكْتَبَةِ.',
          'Baṭṭāniyyatun li-l-maktabah.',
          'A blanket for the Library.',
          'Layla shakes out an enormous blanket.'
        ),
        ink(
          'أَخَذْتُ أَكْبَرَ بَطَّانِيَّةٍ.',
          'Akhadhtu akbara baṭṭāniyyah.',
          'I took the biggest blanket.',
          'One corner lands on Leen’s foot.'
        )
      ),
      page(
        'A corner short',
        'Leen',
        'arid',
        'The blanket barely reaches from one actor to the other. Leen compares its width to the room. Layla proposes an alarming way to make it fit.',
        'Which is wider?',
        line(
          '*الْغُرْفَةُ أَعْرَضُ مِنَ الْبَطَّانِيَّةِ.',
          'Al-ghurfatu aʿraḍu mina l-baṭṭāniyyah.',
          'The room is wider than the blanket.'
        ),
        ink(
          'لَا تَكْفِي لِلْغُرْفَةِ.',
          'Lā takfī li-l-ghurfah.',
          'It won’t cover the room.',
          'Leen holds the short end.'
        ),
        ink(
          'الْغُرْفَةُ أَوْسَعُ مِنْ هَذِهِ.',
          'Al-ghurfatu awsaʿu min hādhih.',
          'The room’s wider than this.',
          'She measures the gap with her arms.'
        ),
        ink(
          'نُقَرِّبُ الْجِدَارَيْنِ قَلِيلًا.',
          'Nuqarribu l-jidārayni qalīlā.',
          'We’ll move the two walls a little closer.',
          'Layla presses the air between her hands.'
        ),
        ink(
          'نَطْوِي الْغُرْفَةَ إِذَنْ.',
          'Naṭwi l-ghurfata idhan.',
          'Then we’ll fold the room.',
          'She folds an empty corner.'
        )
      ),
      page(
        'A place for the shelves',
        'Huda',
        'raff',
        'They try the blanket over the nearest shelf. The readers can’t see the books. Give Layla a quick answer that would work only in a comedy.',
        'What has disappeared?',
        line('لَا نَرَى *الْكُتُبَ.', 'Lā nara l-kutub.', 'We can’t see the books.'),
        ink(
          'أَيْنَ ذَهَبَتْ كُتُبُنَا؟',
          'Ayna dhahabat kutubunā?',
          'Where have our books gone?',
          'Leen feels along an invisible shelf.'
        ),
        ink(
          'كَيْفَ نَقْرَأُ تَحْتَ الْبَطَّانِيَّةِ؟',
          'Kayfa naqraʾu taḥta l-baṭṭāniyyah?',
          'How do we read under a blanket?',
          'She tries lifting one corner.'
        ),
        ink(
          'نَتَذَكَّرُ مَا قَرَأْنَا.',
          'Natadhakkaru mā qaraʾnā.',
          'We remember what we’ve read.',
          'Layla concentrates very hard.'
        ),
        ink(
          'نَقْرَأُ غَدًا.',
          'Naqraʾu ghadā.',
          'We’ll read tomorrow.',
          'She smooths out a crease.'
        )
      ),
      page(
        'A note in the dark',
        'Huda',
        'khatt',
        'A folded message comes from under the blanket. Have Leen identify the writer and Layla guess why the note is so small.',
        'Whose hand do they recognise?',
        line('هَذَا خَطُّ *هُدَى.', 'Hādhā khaṭṭu Hudā.', 'This is Huda’s handwriting.'),
        ink(
          'هُدَى تَكْتُبُ إِلَيْنَا.',
          'Hudā taktubu ilaynā.',
          'Huda’s writing to us.',
          'Leen feels a paper by her hand.'
        ),
        ink(
          'أَعْرِفُ خَطَّ هُدَى.',
          'Aʿrifu khaṭṭa Hudā.',
          'I know Huda’s handwriting.',
          'She holds the slip against the light.'
        ),
        ink(
          'تَكْتُبُ بِصَوْتٍ خَافِتٍ.',
          'Taktubu bi-ṣawtin khāfit.',
          'She’s writing quietly.',
          'Layla reads with a finger to her lips.'
        ),
        ink(
          'حَتَّى الْحُرُوفُ تَهْمِسُ!',
          'Ḥatta l-ḥurūfu tahmis!',
          'Even the letters are whispering!',
          'She almost needs a lens.'
        )
      ),
      page(
        'Read it more slowly',
        'Huda',
        'qiraa',
        'Huda’s message asks them to read the first note again, this time right to the end of the first surviving word. Pick a line about listening closely.',
        'What did Huda underline?',
        line(
          'وَضَعَتْ خَطًّا تَحْتَ *آخِرِ *الْكَلِمَةِ.',
          'Waḍaʿat khaṭṭan taḥta ākhiri l-kalimah.',
          'She underlined the end of the word.'
        ),
        ink(
          'تَقُولُ هُدَى «اِقْرَآ مَرَّةً أُخْرَى».',
          'Taqūlu Hudā “iqraʾā marratan ukhrā”.',
          'Huda says “Read it once more, both of you.”',
          'Leen produces the first note.'
        ),
        ink(
          'تُرِيدُ مِنَّا أَنْ نَقْرَأَ بِبُطْءٍ.',
          'Turīdu minnā an naqraʾa bi-buṭʾ.',
          'She wants us to read slowly.',
          'She follows the line with a finger.'
        ),
        ink(
          'فَلْنَسْمَعْ آخِرَ الْكَلِمَةِ.',
          'Fa-l-nasmaʿ ākhira l-kalimah.',
          'Let’s hear the end of the word.',
          'Layla stands very close.'
        ),
        ink(
          'اِقْرَئِي وَأَنَا أَسْتَمِعُ.',
          'Iqraʾī wa-anā astamiʿ.',
          'You read and I’ll listen.',
          'Layla brings a chair.'
        )
      ),
      page(
        'A line under the letter',
        'Leen',
        'taht',
        'Leen points at the short stroke under the last letter of “the Library”. A kasra at the end suggests the word belongs with another word. Let Layla search for the missing piece of paper.',
        'What’s under the last letter?',
        line(
          'تَحْتَ التَّاءِ *كَسْرَةٌ.',
          'Taḥta t-tāʾi kasrah.',
          'There’s a kasra under the tāʾ.'
        ),
        ink(
          'هُنَا كَسْرَةٌ صَغِيرَةٌ.',
          'Hunā kasratun ṣaghīrah.',
          'Here’s a little kasra.',
          'Leen bends above the paper.'
        ),
        ink(
          'تَقُولُ «الْمَكْتَبَةِ» بِالْكَسْرِ.',
          'Taqūlu “al-maktabati” bi-l-kasr.',
          'It says “al-maktabati”, with a kasra.',
          'She mouths the final short vowel.'
        ),
        ink(
          'فَمَاذَا قَبْلَهَا؟',
          'Fa-mādhā qablahā?',
          'Then what comes before it?',
          'Layla turns the tray over again.'
        ),
        ink(
          'نَحْتَاجُ إِلَى أَوَّلِ السَّطْرِ.',
          'Naḥtāju ilā awwali s-saṭr.',
          'We need the start of the line.',
          'She searches for a strip of paper.'
        ),
        3
      ),
      page(
        'A small white triangle',
        'Rima',
        'muthallath',
        'Leen sees a triangle of paper under a saucer. Layla has found several. Write a misunderstanding between the shape of the sugar and the shape of the paper.',
        'Where did the corner hide?',
        line(
          'تَحْتَ *الطَّبَقِ الصَّغِيرِ.',
          'Taḥta ṭ-ṭabaqi ṣ-ṣaghīr.',
          'Under the little plate.'
        ),
        ink(
          'أَعْطِينِي الْمُثَلَّثَ الْأَبْيَضَ.',
          'Aʿṭīni l-muthallatha l-abyaḍ.',
          'Give me the white triangle.',
          'Leen points to the tray.'
        ),
        ink(
          'أَرَى شَيْئًا أَبْيَضَ تَحْتَ الطَّبَقِ.',
          'Arā shayʾan abyaḍa taḥta ṭ-ṭabaq.',
          'I see something white under the saucer.',
          'Leen peers over the edge.'
        ),
        ink(
          'قِطْعَةَ سُكَّرٍ أُخْرَى؟',
          'Qiṭʿata sukkarin ukhrā?',
          'Another lump of sugar?',
          'Layla brings a spoon again.'
        ),
        ink(
          'هَلْ تَضَعِينَهُ فِي الشَّايِ؟',
          'Hal taḍaʿīnahu fi sh-shāy?',
          'Do you put it in tea?',
          'She doubles the imaginary order.'
        )
      ),
      page(
        'Paper, please',
        'Huda',
        'waraqa',
        'Several readers are watching now. Let Leen correct the order with a whisper and Layla return the missing piece with a server’s courtesy.',
        'Which object must she bring?',
        line(
          'أُرِيدُ *الْوَرَقَةَ يَا لَيْلَى.',
          'Urīdu l-waraqata yā Laylā.',
          'The paper, Layla, please.'
        ),
        ink(
          'وَرَقًا يَا لَيْلَى، وَرَقًا!',
          'Waraqan yā Laylā, waraqā!',
          'Paper, Layla, paper!',
          'The whisper gets dangerously loud.'
        ),
        ink(
          'تَرَكْتِ الْوَرَقَةَ عَلَى الصِّينِيَّةِ.',
          'Tarakti l-waraqata ʿala ṣ-ṣīniyyah.',
          'You’ve left the paper on the tray.',
          'Leen asks with both palms open.'
        ),
        ink(
          'تَفَضَّلِي وَرَقَتَكِ.',
          'Tafaḍḍalī waraqatak.',
          'Here’s your paper.',
          'Layla serves the tiny scrap.'
        ),
        ink(
          'وَرَقَةٌ وَاحِدَةٌ بِغَيْرِ سُكَّرٍ.',
          'Waraqatun wāḥidatun bi-ghayri sukkar.',
          'One paper without sugar.',
          'She puts the spoon back.'
        )
      ),
      page(
        'Amina?',
        'Leen',
        'ism',
        'The scrap has a single word. Alone, it looks like the name Amina. Next to “the Library” it gives a job. Allow Layla to guess the name first.',
        'Which word was missing?',
        line(
          'فِي أَوَّلِ السَّطْرِ *«أَمِينَةُ».',
          'Fī awwali s-saṭri “Amīnatu”.',
          'At the beginning of the line is “amīnatu”.'
        ),
        ink(
          'هَا هِيَ كَلِمَةُ «أَمِينَةُ».',
          'Hā hiya kalimatu “amīnatu”.',
          'Here’s the word “amīnatu”.',
          'Leen holds up the scrap.'
        ),
        ink(
          'أَقْرَأُ هُنَا «أَمِينَةُ».',
          'Aqraʾu hunā “amīnatu”.',
          'Here I read “amīnatu”.',
          'She traces the first word.'
        ),
        ink(
          'مَنْ أَمِينَةُ؟',
          'Man Amīnah?',
          'Who is Amina?',
          'Layla tries to find her among the spectators.'
        ),
        ink(
          'هَلْ نَعْرِفُ فَتَاةً بِهَذَا الِاسْمِ؟',
          'Hal naʿrifu fatātan bi-hādha l-ism?',
          'Do we know a girl with that name?',
          'She checks her order book.'
        ),
        3
      ),
      page(
        'Put them together',
        'Huda',
        'satr',
        'Leen slides the two scraps together. Read from right to left. “The librarian” is two words. Let Layla finally work out who sits at the desk.',
        'Which words name a job?',
        line(
          '*أَمِينَةُ *الْمَكْتَبَةِ عَطَسَتْ.',
          'Amīnatu l-maktabati ʿaṭasat.',
          'The librarian sneezed.'
        ),
        ink(
          'ضَعِي «أَمِينَةُ» قَبْلَ «الْمَكْتَبَةِ».',
          'Ḍaʿī “amīnatu” qabla “al-maktabati”.',
          'Put “amīnatu” before “al-maktabati”.',
          'Leen joins the scraps.'
        ),
        ink(
          'اِقْرَئِي الْكَلِمَتَيْنِ مَعًا.',
          'Iqraʾi l-kalimatayni maʿā.',
          'Read both words together.',
          'She passes Layla the mended line.'
        ),
        ink(
          'أَمِينَةُ الْمَكْتَبَةِ! هِيَ هُدَى!',
          'Amīnatu l-maktabah! Hiya Hudā!',
          'The librarian! That’s Huda!',
          'Layla points to the desk.'
        ),
        ink(
          'آهِ، تَقْصِدُ أَمِينَةَ الْمَكْتَبَةِ!',
          'Āh, taqṣidu amīnata l-maktabah!',
          'Oh, it means the librarian!',
          'She looks up at Huda.'
        )
      ),
      page(
        'No blanket needed',
        'Layla',
        'saghir',
        'The reader behind the shelf comes out. It is Huda. Read the meaning of the whole line without a raised voice. Layla still holds the enormous blanket.',
        'Who sneezed?',
        line('عَطَسَتْ *هُدَى وَحْدَهَا.', 'ʿAṭasat Hudā waḥdahā.', 'Only Huda sneezed.'),
        ink(
          'هُدَى هِيَ الَّتِي عَطَسَتْ.',
          'Hudā hiya llatī ʿaṭasat.',
          'Huda is the one who sneezed.',
          'Leen gives Huda the note.'
        ),
        ink(
          'فَهِمْنَا الْآنَ مَنْ عَطَسَ.',
          'Fahimna l-āna man ʿaṭas.',
          'Now we know who sneezed.',
          'She sets down the two pieces.'
        ),
        ink(
          'إِذَنْ تَكْفِي بَطَّانِيَّةٌ صَغِيرَةٌ.',
          'Idhan takfī baṭṭāniyyatun ṣaghīrah.',
          'Then a little blanket will do.',
          'Layla folds the blanket many times.'
        ),
        ink(
          'هَذِهِ أَكْبَرُ مِنْ هُدَى!',
          'Hādhihi akbaru min Hudā!',
          'This one’s bigger than Huda!',
          'She hides herself behind it.'
        )
      ),
      page(
        'Another order',
        'Rima',
        'mandil',
        'One more note arrives on the step. Huda asks for a handkerchief. Echo the old sugar joke without using the same line.',
        'What did Huda request?',
        line(
          'أُرِيدُ *مِنْدِيلًا مِنْ فَضْلِكُمَا.',
          'Urīdu mindīlan min faḍlikumā.',
          'A handkerchief, please, you two.'
        ),
        ink(
          'هُدَى تَطْلُبُ مِنْدِيلًا.',
          'Hudā taṭlubu mindīlā.',
          'Huda wants a handkerchief.',
          'Leen taps the word twice.'
        ),
        ink(
          'هَذِهِ الْمَرَّةَ تُرِيدُ مِنْدِيلًا.',
          'Hādhihi l-marrata turīdu mindīlā.',
          'This time she’d like a handkerchief.',
          'She carefully straightens every corner.'
        ),
        ink(
          'مَعَ السُّكَّرِ أَمْ بِدُونِهِ؟',
          'Maʿa s-sukkari am bi-dūnih?',
          'With or without sugar?',
          'Layla offers the spoon once more.'
        ),
        ink(
          'وَاحِدًا أَمِ اثْنَيْنِ؟',
          'Wāḥidan ami thnayn?',
          'One or two?',
          'She opens her order book.'
        )
      ),
      page(
        'The readers have a complaint',
        'Huda',
        'hudu',
        'The readers pass the actors a request. Keep both women on the step. Nobody in the quiet room may speak. What could be louder than their whispers?',
        'What bothers the readers?',
        line(
          'نَسْمَعُ *ضَحِكَ *النَّاسِ.',
          'Nasmaʿu ḍaḥika n-nās.',
          'We can hear people laughing.'
        ),
        ink(
          'يَقُولُونَ إِنَّ الصَّوْتَ مُرْتَفِعٌ.',
          'Yaqūlūna inna ṣ-ṣawta murtafiʿ.',
          'They say it’s too loud.',
          'Leen holds up another slip.'
        ),
        ink(
          'طَلَبُوا مِنَّا الْهُدُوءَ.',
          'Ṭalabū minna l-hudūʾ.',
          'They’ve asked us for quiet.',
          'Leen bows towards the readers.'
        ),
        ink(
          'وَلَكِنَّنَا نَهْمِسُ!',
          'Wa-lākinnanā nahmis!',
          'But we’re whispering!',
          'Layla whispers her protest.'
        ),
        ink(
          'هَلْ أَصْوَاتُنَا عَالِيَةٌ؟',
          'Hal aṣwātunā ʿāliyah?',
          'Are our voices loud?',
          'She covers her mouth with the order book.'
        ),
        0
      ),
      page(
        'A note for the front row',
        'Huda',
        'waraqa',
        'Read the last request aloud in a whisper. Then take it to the audience. Layla must find a way to let everyone laugh in a room full of notes.',
        'What should the audience use?',
        line('اِسْتَعْمِلُوا *الْوَرَقَ.', 'Istaʿmilū l-waraq.', 'Use paper.'),
        ink(
          'الضَّحِكُ عَالٍ جِدًّا.',
          'Aḍ-ḍaḥiku ʿālin jiddā.',
          'The laughter is very loud.',
          'Leen glances at the nearest spectator.'
        ),
        ink(
          'الْجُمْهُورُ يَضْحَكُ يَا لَيْلَى.',
          'Al-jumhūru yaḍḥaku yā Laylā.',
          'The audience is laughing, Layla.',
          'She turns the note towards the front row.'
        ),
        ink(
          'اُكْتُبُوا ضَحِكَكُمْ هُنَا.',
          'Uktubū ḍaḥikakum hunā.',
          'Write your laughter here.',
          'Layla holds out a blank sheet.'
        ),
        ink(
          'لِكُلِّ ضَحْكَةٍ وَرَقَةٌ!',
          'Li-kulli ḍaḥkatin waraqah!',
          'A piece of paper for every laugh!',
          'She passes the tray across the front row.'
        )
      ),
    ],
    { voices: ['Leen', 'Layla'] }
  ),
  edition(
    'PLA-3',
    'Marketplace',
    'The honest scales',
    'Othman puts down his coat and holds out both hands. He will be the market scales until supper. You play everyone who comes to weigh something, from the grocer who forgot his sleeve to the boy with an empty basket.',
    [
      page(
        'The first customer',
        'The grocer',
        'mizan',
        'Othman stands between two empty baskets swinging from his hands. Start with a minimum of ceremony. Give the grocer a reason to hurry.',
        'Which baskets are empty?',
        line('*الْكِفَّتَانِ فَارِغَتَانِ.', 'Al-kiffatāni fārighatān.', 'Both pans are empty.'),
        ink(
          'أَنَا مِيزَانُ السُّوقِ.',
          'Anā mīzānu s-sūq.',
          'I’m the market scales.',
          'Othman makes the baskets hang at the same height.'
        ),
        ink(
          'صَبَاحُ الْخَيْرِ، مَاذَا نَزِنُ؟',
          'Ṣabāḥu l-khayr, mādhā nazin?',
          'Good morning. What shall we weigh?',
          'He opens his palms.'
        ),
        ink(
          'زِنْ لِي هَذَا الْعَدَسَ بِسُرْعَةٍ.',
          'Zin lī hādha l-ʿadasa bi-surʿah.',
          'Weigh these lentils for me quickly.',
          'The grocer rolls up one sleeve.'
        ),
        ink(
          'الْعَدَسَ أَوَّلًا، فَالنَّاسُ يَنْتَظِرُونَ.',
          'Al-ʿadasa awwalan, fa-n-nāsu yantaẓirūn.',
          'Lentils first. People are waiting.',
          'The grocer squeezes past the queue.'
        )
      ),
      page(
        'Breakfast for a sleeve',
        'The grocer',
        'wazn',
        'The left basket hangs too low. The grocer’s sleeve has fallen in with the lentils. Let Othman offer to weigh that too. The grocer wants his clothes back.',
        'What went in by mistake?',
        line(
          'وَقَعَ *الْكُمُّ فِي الْكِفَّةِ.',
          'Waqaʿa l-kummu fi l-kiffah.',
          'The sleeve fell in the pan.'
        ),
        ink(
          'هَلْ أَزِنُ كُمَّكَ مَعَ الْعَدَسِ؟',
          'Hal azinu kummaka maʿa l-ʿadas?',
          'Shall I weigh your sleeve with the lentils?',
          'Othman glances down at a strip of cloth.'
        ),
        ink(
          'عِنْدِي عَدَسٌ وَنِصْفُ قَمِيصٍ.',
          'ʿIndī ʿadasun wa-niṣfu qamīṣ.',
          'I have lentils and half a shirt.',
          'He tries to find the other half.'
        ),
        ink(
          'بِعِ الْعَدَسَ وَاتْرُكْ لِي قَمِيصِي.',
          'Biʿi l-ʿadasa wa-truk lī qamīṣī.',
          'Sell the lentils and leave me my shirt.',
          'The grocer withdraws his elbow.'
        ),
        ink(
          'هَذَا الْكُمُّ لَيْسَ لِلْبَيْعِ.',
          'Hādha l-kummu laysa li-l-bayʿ.',
          'That sleeve’s not for sale.',
          'The grocer rolls up the other sleeve.'
        )
      ),
      page(
        'Cloth by the arm',
        'The tailor',
        'qumash',
        'One actor changes a rolled sleeve into a tailor’s measuring arm. Othman sees more cloth. The tailor needs length rather than weight. Let the hands change position for this customer.',
        'Which measure does the tailor want?',
        line('أَحْتَاجُ إِلَى *الطُّولِ.', 'Aḥtāju ila ṭ-ṭūl.', 'I need the length.'),
        ink(
          'قُمَاشٌ آخَرُ لِلْوَزْنِ؟',
          'Qumāshun ākharu li-l-wazn?',
          'More cloth to weigh?',
          'Othman lowers a basket.'
        ),
        ink(
          'أَيْنَ أَضَعُ هَذَا الثَّوْبَ؟',
          'Ayna aḍaʿu hādha th-thawb?',
          'Where shall I put this garment?',
          'He examines the long strip.'
        ),
        ink(
          'اِفْتَحْ ذِرَاعَيْكَ لِأَقِيسَ الطُّولَ.',
          'Iftaḥ dhirāʿayka li-aqīsa ṭ-ṭūl.',
          'Spread your arms so I can measure the length.',
          'The tailor checks Othman’s arm span.'
        ),
        ink(
          'أُرِيدُ ذِرَاعًا مِنْهُ فَقَطْ.',
          'Urīdu dhirāʿan minhu faqaṭ.',
          'I only want a cubit of it.',
          'The tailor borrows one arm.'
        )
      ),
      page(
        'A short measure',
        'The tailor',
        'dhiraa',
        'Othman folds an elbow. Yesterday this customer used the tallest porter in the square to measure a cubit. Make the tailor see the difficulty.',
        'Whose forearm did he use yesterday?',
        line(
          'قِسْتُهُ بِذِرَاعِ *الْحَمَّالِ.',
          'Qistuhu bi-dhirāʿi l-ḥammāl.',
          'I measured it with the porter’s forearm.'
        ),
        ink(
          'ذِرَاعِي أَقْصَرُ مِنْ ذِرَاعِهِ.',
          'Dhirāʿī aqṣaru min dhirāʿih.',
          'My forearm is shorter than his.',
          'Othman offers the shorter arm.'
        ),
        ink(
          'أَيُّ ذِرَاعٍ تَعْنِي؟',
          'Ayyu dhirāʿin taʿnī?',
          'Whose cubit do you mean?',
          'He tries both elbows.'
        ),
        ink(
          'سَأَرْجِعُ إِلَى الْمِسْطَرَةِ.',
          'Sa-arjiʿu ila l-misṭarah.',
          'I’ll go back to the ruler.',
          'The tailor retrieves a wooden measure.'
        ),
        ink(
          'أَحْتَاجُ إِلَى مِقْيَاسٍ ثَابِتٍ.',
          'Aḥtāju ilā miqyāsin thābit.',
          'I need a fixed measure.',
          'He takes the cloth to his table.'
        )
      ),
      page(
        'A jar with a hat',
        'The porter',
        'jarra',
        'The long measure becomes a porter’s shoulder pole. A cloth rises over a jar of bread leaven. The porter swears the parcel was smaller a moment ago. Ask about the earlier reading.',
        'How heavy was it at the gate?',
        line(
          'كَانَ وَزْنُهَا *أَرْبَعَةَ *أَثْقَالٍ.',
          'Kāna waznuhā arbaʿata athqāl.',
          'It weighed four weights.'
        ),
        ink(
          'كَمْ كَانَ وَزْنُ الْجَرَّةِ قَبْلَ سَاعَةٍ؟',
          'Kam kāna waznu l-jarrati qabla sāʿah?',
          'What did the jar weigh an hour ago?',
          'Othman looks at the cloth on top.'
        ),
        ink(
          'بِكَمْ ثِقْلًا وَزَنَهَا الْحَارِسُ؟',
          'Bi-kam thiqlan wazanaha l-ḥāris?',
          'How many weights did the guard use for it?',
          'He looks towards the gate.'
        ),
        ink(
          'بِأَرْبَعَةٍ، وَلَمْ تَكُنْ لَهَا هَذِهِ الْقُبَّعَةُ.',
          'Bi-arbaʿatin, wa-lam takun lahā hādhihi l-qubbaʿah.',
          'Four. It didn’t have that hat.',
          'The porter salutes the parcel.'
        ),
        ink(
          'أَرْبَعَةُ أَثْقَالٍ، وَكَانَتْ أَصْغَرَ.',
          'Arbaʿatu athqālin, wa-kānat aṣghar.',
          'Four weights, and it was smaller.',
          'He tries to put one hand over the swelling cloth.'
        )
      ),
      page(
        'The same four',
        'The porter',
        'khubz',
        'The second weighing also takes four weights. Give Othman the number. Let the porter work out how bread leaven can take up more room in his basket without a different reading.',
        'What has grown?',
        line('زَادَ *حَجْمُ *الْعَجِينِ.', 'Zāda ḥajmu l-ʿajīn.', 'The dough increased in volume.'),
        ink(
          'مَا زَالَ الْوَزْنُ أَرْبَعَةَ أَثْقَالٍ.',
          'Mā zāla l-waznu arbaʿata athqāl.',
          'It still weighs four weights.',
          'Othman holds very still.'
        ),
        ink(
          'أَرْبَعَةٌ كَمَا قُلْتَ.',
          'Arbaʿatun kamā qult.',
          'Four, as you said.',
          'He offers the jar back to the porter.'
        ),
        ink(
          'كَبُرَ الْعَجِينُ فَقَطْ.',
          'Kabura l-ʿajīnu faqaṭ.',
          'Only the dough got bigger.',
          'The porter makes a dome with one hand.'
        ),
        ink(
          'إِذَنْ أَحْتَاجُ إِلَى سَلَّةٍ أَوْسَعَ.',
          'Idhan aḥtāju ilā sallatin awsaʿ.',
          'Then I need a wider basket.',
          'He holds the parcel at arm’s length.'
        ),
        4
      ),
      page(
        'A basket of onions',
        'The shopper',
        'basal',
        'Now put the basket on Othman’s left. The customer asks for the price of onions. Othman wants to know if she’s buying the basket as well.',
        'Who owns the basket?',
        line(
          'السَّلَّةُ *لِلزَّبُونَةِ.',
          'As-sallatu li-z-zabūnah.',
          'The basket belongs to the customer.'
        ),
        ink(
          'هَلْ تَشْتَرِينَ السَّلَّةَ أَيْضًا؟',
          'Hal tashtarīna s-sallata ayḍā?',
          'Are you buying the basket too?',
          'Othman hands it politely to the shopper.'
        ),
        ink(
          'لِمَنْ هَذِهِ السَّلَّةُ؟',
          'Li-man hādhihi s-sallah?',
          'Whose basket is this?',
          'He looks for a name on the handle.'
        ),
        ink(
          'هِيَ لِي وَقَدْ جِئْتُ بِهَا مِنْ بَيْتِي.',
          'Hiya lī wa-qad jiʾtu bihā min baytī.',
          'It’s mine. I brought it from home.',
          'The shopper protects the handle.'
        ),
        ink(
          'السَّلَّةُ سَلَّتِي وَأَنَا أَشْتَرِي الْبَصَلَ.',
          'As-sallatu sallatī wa-anā ashtari l-baṣal.',
          'It’s my basket and I’m buying the onions.',
          'She tips out the onions.'
        )
      ),
      page(
        'Take away two',
        'The shopper',
        'hisab',
        'Onions and basket together weigh eight units. The basket on its own weighs two. Let Othman tell the shopper one fact and leave her the pleasure of doing the sum.',
        'What does the empty basket weigh?',
        line(
          'وَزْنُ السَّلَّةِ الْفَارِغَةِ *ثِقْلَانِ.',
          'Waznu s-sallati l-fārighati thiqlān.',
          'The empty basket weighs two units.'
        ),
        ink(
          'الْمَجْمُوعُ ثَمَانِيَةٌ.',
          'Al-majmūʿu thamāniyah.',
          'The total is eight.',
          'Othman shows eight fingers.'
        ),
        ink(
          'اِطْرَحِي وَزْنَ السَّلَّةِ مِنْ ثَمَانِيَةٍ.',
          'Iṭraḥī wazna s-sallati min thamāniyah.',
          'Take the basket’s weight away from eight.',
          'He lowers two fingers.'
        ),
        ink(
          'بَقِيَتْ سِتَّةُ أَثْقَالٍ مِنَ الْبَصَلِ.',
          'Baqiyat sittatu athqālin mina l-baṣal.',
          'That leaves six units of onions.',
          'She counts on her fingers too.'
        ),
        ink(
          'أَدْفَعُ ثَمَنَ سِتَّةٍ فَقَطْ.',
          'Adfaʿu thamana sittatin faqaṭ.',
          'I pay for only six.',
          'She folds the receipt round her coins.'
        )
      ),
      page(
        'An empty pan',
        'The assistant',
        'farigh',
        "The onions are gone. The left pan still hangs low. Somebody is leaning on it again. Call for empty hands. Let the assistant blame the first customer's sleeve.",
        'Which side is down?',
        line(
          'الْكِفَّةُ *الْيُسْرَى أَسْفَلُ.',
          'Al-kiffatu l-yusrā asfal.',
          'The left pan is lower.'
        ),
        ink(
          'اِرْفَعُوا أَيْدِيَكُمْ عَنِّي!',
          'Irfaʿū aydiyakum ʿannī!',
          'Take your hands off me!',
          'Othman tries to raise his left hand.'
        ),
        ink(
          'مَنْ يَضْغَطُ عَلَى هَذِهِ الْكِفَّةِ؟',
          'Man yaḍghaṭu ʿalā hādhihi l-kiffah?',
          'Who’s pressing on this pan?',
          'He looks accusingly at the front row.'
        ),
        ink(
          'هَلْ أَعَادَ الْبَقَّالُ كُمَّهُ؟',
          'Hal aʿāda l-baqqālu kummah?',
          'Did the grocer put his sleeve back?',
          'The assistant points at the grocer’s empty place.'
        ),
        ink(
          'فَتِّشُوا عَنْ نِصْفِ قَمِيصٍ!',
          'Fattishū ʿan niṣfi qamīṣ!',
          'Look for half a shirt!',
          'He checks for a hidden sleeve.'
        )
      ),
      page(
        'The resting clerk',
        'The clerk',
        'katif',
        'The second actor steps across the scale and becomes a tired clerk leaning on a table. He is resting his papers on the same pan. Give him a reason to move.',
        'What belongs to the clerk?',
        line(
          'الْمَلَفَّاتُ *لِلْكَاتِبِ.',
          'Al-malaffātu li-l-kātib.',
          'The files belong to the clerk.'
        ),
        ink(
          'يَا كَاتِبُ، هَلْ هَذِهِ الْكِفَّةُ مَكْتَبُكَ؟',
          'Yā kātib, hal hādhihi l-kiffatu maktabuk?',
          'Clerk, is this pan your desk?',
          'Othman pushes the stack towards him.'
        ),
        ink(
          'هَلْ أَكْتُبُ لَكَ وَزْنَ أَوْرَاقِكَ؟',
          'Hal aktubu laka wazna awrāqik?',
          'Shall I record the weight of your papers?',
          'The heavier pan goes lower.'
        ),
        ink(
          'أَرَحْتُ كَتِفِي لَحْظَةً.',
          'Araḥtu katifī laḥẓah.',
          'I rested my shoulder for a moment.',
          'The clerk takes the files back.'
        ),
        ink(
          'ظَنَنْتُهَا طَاوِلَةً صَغِيرَةً.',
          'Ẓanantuhā ṭāwilatan ṣaghīrah.',
          'I thought it was a little table.',
          'He brushes off the pan with his sleeve.'
        )
      ),
      page(
        'A sealed box',
        'The sweeper',
        'sunduq',
        'When Othman finally puts both baskets down, a small brass box shows beneath the table. The sweeper has seen the seal on it before. Keep a name out of the exchange.',
        'What mark is on the box?',
        line(
          'عَلَى غِطَائِهِ *سُنْبُلَةٌ.',
          'ʿAlā ghiṭāʾihi sunbulah.',
          'There’s an ear of wheat on the lid.'
        ),
        ink(
          'مَا الَّذِي ظَهَرَ تَحْتَ الطَّاوِلَةِ؟',
          'Mā lladhī ẓahara taḥta ṭ-ṭāwilah?',
          'What’s that showing under the table?',
          'Othman sets both baskets aside.'
        ),
        ink(
          'مُنْذُ مَتَى وَهَذَا الصُّنْدُوقُ هُنَا؟',
          'Mundhu matā wa-hādha ṣ-ṣundūqu hunā?',
          'How long has this box been here?',
          'He makes room for the sweeper.'
        ),
        ink(
          'رَأَيْتُ هَذَا الْخَتْمَ مِنْ قَبْلُ.',
          'Raʾaytu hādha l-khatma min qabl.',
          'I’ve seen this seal before.',
          'The sweeper turns the box.'
        ),
        ink(
          'أَعْرِفُ رَسْمَ السُّنْبُلَةِ.',
          'Aʿrifu rasma s-sunbulah.',
          'I recognise that drawing of an ear of wheat.',
          'She traces the shape in the dust.'
        )
      ),
      page(
        'Two brass weights',
        'Iman',
        'mutashabih',
        'The seal is open in this scene. A bright brass weight and one from the box carry the same number. Give Iman the idea of comparing them before she accepts either one.',
        'What do they have in common?',
        line(
          'عَلَيْهِمَا *الرَّقَمُ *نَفْسُهُ.',
          'ʿAlayhima r-raqamu nafsuh.',
          'They have the same number on them.'
        ),
        ink(
          'عِنْدِي ثِقْلَانِ مُتَشَابِهَانِ.',
          'ʿIndī thiqlāni mutashābihān.',
          'I have two similar weights.',
          'Othman holds out his empty hands.'
        ),
        ink(
          'هَلْ يَكْفِي أَنْ يَتَّفِقَ الرَّقَمَانِ؟',
          'Hal yakfī an yattafiqa r-raqamān?',
          'Is it enough for the numbers to agree?',
          'He holds up two identical labels.'
        ),
        ink(
          'لِنُقَارِنْ بَيْنَهُمَا.',
          'Li-nuqārin baynahumā.',
          'Let’s compare them.',
          'Iman puts a weight into each basket.'
        ),
        ink(
          'ضَعْ هَذَا هُنَا وَذَاكَ هُنَاكَ.',
          'Ḍaʿ hādhā hunā wa-dhāka hunāk.',
          'Put this one here and that one there.',
          'She stands back to watch.'
        )
      ),
      page(
        'Change places',
        'Iman',
        'yasar',
        'The weight from the box is lighter. The clerk might still be leaning on the left. Exchange the pans’ contents. Have Iman ask to see the effect move with the weight.',
        'Which one is lighter?',
        line(
          'ثِقْلُ *الصُّنْدُوقِ أَخَفُّ.',
          'Thiqlu ṣ-ṣundūqi akhaff.',
          'The weight from the box is lighter.'
        ),
        ink(
          'اِرْتَفَعَتْ هَذِهِ الْكِفَّةُ.',
          'Irtafaʿat hādhihi l-kiffah.',
          'This pan rose.',
          'Othman raises his right hand.'
        ),
        ink(
          'الْيُمْنَى أَعْلَى مِنَ الْيُسْرَى.',
          'Al-yumnā aʿlā mina l-yusrā.',
          'The right is higher than the left.',
          'He looks up at his right hand.'
        ),
        ink(
          'بَدِّلْ مَكَانَ الثِّقْلَيْنِ.',
          'Baddil makāna th-thiqlayn.',
          'Swap the two weights round.',
          'Iman crosses one hand over the other.'
        ),
        ink(
          'هَلْ تَرْتَفِعُ الْأُخْرَى إِذَا عَكَسْنَا الْوَضْعَ؟',
          'Hal tartafiʿu l-ukhrā idhā ʿakasna l-waḍʿ?',
          'Will the other rise if we reverse them?',
          'She turns to the audience for an opinion.'
        )
      ),
      page(
        'No names',
        'The clerk',
        'dalil',
        'The left hand rises this time. The clerk’s pencil is ready to write a name. Give him something he can be sure of, and keep his restraint visible.',
        'Which fact can he write?',
        line(
          'نَعْرِفُ *الْفَرْقَ وَلَا نَعْرِفُ صَاحِبَ الصُّنْدُوقِ.',
          'Naʿrifu l-farqa wa-lā naʿrifu ṣāḥiba ṣ-ṣundūq.',
          'We know the difference and we don’t know who owned the box.'
        ),
        ink(
          'اِرْتَفَعَتِ الْيُسْرَى هَذِهِ الْمَرَّةَ.',
          'Irtafaʿati l-yusrā hādhihi l-marrah.',
          'The left went up this time.',
          'Othman raises his left hand.'
        ),
        ink(
          'ثِقْلُ الصُّنْدُوقِ أَخَفُّ فِي الْجَانِبَيْنِ.',
          'Thiqlu ṣ-ṣundūqi akhaffu fi l-jānibayn.',
          'The weight from the box is lighter on both sides.',
          'He sets it apart.'
        ),
        ink(
          'أُسَجِّلُ النَّتِيجَةَ بِغَيْرِ اسْمٍ.',
          'Usajjilu n-natījata bi-ghayri sm.',
          'I’ll record the result without a name.',
          'The clerk leaves the owner’s line blank.'
        ),
        ink(
          'أَصِفُ مَا رَأَيْتُ فَقَطْ.',
          'Aṣifu mā raʾaytu faqaṭ.',
          'I’ll describe only what I saw.',
          'His pencil stops at the second line.'
        )
      ),
      page(
        'A second queue',
        'The grocer',
        'tartib',
        'The grocer returns. He wants his morning sale checked in case he left anyone short. Find a way to repeat a first line with one changed detail.',
        'Which goods did he bring back?',
        line(
          'عَادَ بِكِيسِ *الْعَدَسِ.',
          'ʿĀda bi-kīsi l-ʿadas.',
          'He came back with the bag of lentils.'
        ),
        ink(
          'أَنَزِنُ الْعَدَسَ مَرَّةً أُخْرَى؟',
          'A-nazinu l-ʿadasa marratan ukhrā?',
          'Shall we weigh the lentils again?',
          'Othman eyes the grocer’s sleeves.'
        ),
        ink(
          'مَاذَا نُعِيدُ أَوَّلًا؟',
          'Mādhā nuʿīdu awwalā?',
          'What shall we do over first?',
          'He opens the empty basket.'
        ),
        ink(
          'الْعَدَسَ وَحْدَهُ هَذِهِ الْمَرَّةَ.',
          'Al-ʿadasa waḥdahu hādhihi l-marrah.',
          'Just the lentils this time.',
          'The grocer rolls up both sleeves.'
        ),
        ink(
          'الْعَدَسَ. تَرَكْتُ الْكُمَّ فِي الْبَيْتِ.',
          'Al-ʿadas. Taraktu l-kumma fi l-bayt.',
          'Lentils. I left the sleeve at home.',
          'He produces a sleeveless jacket.'
        ),
        1
      ),
      page(
        'The queue stays',
        'The shopper',
        'intizar',
        'The shopper has come back as well. The new weights agree with the ones used that morning. Have Othman offer to check her basket again, and let her explain why she’s really there.',
        'Why is she still in the square?',
        line(
          'أَنْتَظِرُ *دَوْرِي فِي الْمُسَاعَدَةِ.',
          'Antaẓiru dawrī fi l-musāʿadah.',
          'I’m waiting my turn to help.'
        ),
        ink(
          'هَلْ نُعِيدُ وَزْنَ الْبَصَلِ؟',
          'Hal nuʿīdu wazna l-baṣal?',
          'Shall we weigh the onions again?',
          'Othman lowers one basket.'
        ),
        ink(
          'أَتُرِيدِينَ فَحْصَ السَّلَّةِ؟',
          'A-turīdīna faḥṣa s-sallah?',
          'Would you like the basket checked?',
          'He gestures towards the scales.'
        ),
        ink(
          'بَلْ جِئْتُ لِأُمْسِكَ لَكَ الْكِفَّةَ.',
          'Bal jiʾtu li-umsika laka l-kiffah.',
          'Actually I came to hold the pan for you.',
          'She takes the handle gently.'
        ),
        ink(
          'يَدَاكَ مُتْعَبَتَانِ، دَعْنِي أُسَاعِدْكَ.',
          'Yadāka mutʿabatān, daʿnī usāʿidk.',
          'Your hands are tired. Let me help.',
          'She turns up her sleeves.'
        )
      ),
      page(
        'A favour by weight',
        'The boy',
        'salla',
        'A boy comes with an empty basket. His mother wants him to bring back the weight of a favour. Play the question seriously. The audience should get there a moment before Othman.',
        'What’s in the boy’s basket?',
        line(
          'لَيْسَ فِي السَّلَّةِ *شَيْءٌ.',
          'Laysa fi s-sallati shayʾ.',
          'There’s nothing in the basket.'
        ),
        ink(
          'يَا بُنَيَّ، مَاذَا أَحْضَرْتَ؟',
          'Yā bunayya, mādhā aḥḍart?',
          'My boy, what have you brought?',
          'Othman bends towards the child.'
        ),
        ink(
          'مَاذَا نَزِنُ لَكَ؟',
          'Mādhā nazinu lak?',
          'What shall we weigh for you?',
          'He examines the basket.'
        ),
        ink(
          'أُمِّي تَسْأَلُ عَنْ وَزْنِ الْمَعْرُوفِ.',
          'Ummī tasʾalu ʿan wazni l-maʿrūf.',
          'Mum wants to know how much a favour weighs.',
          'The boy holds out the empty basket.'
        ),
        ink(
          'أُرِيدُ أَنْ أَزِنَ مُسَاعَدَتَكَ لِأُمِّي.',
          'Urīdu an azina musāʿadataka li-ummī.',
          'I want to weigh the help you gave Mum.',
          'He points from one hand to the other.'
        )
      ),
      page(
        'A second pan',
        'The boy',
        'taawun',
        'Othman asks what to put on the other side. The boy wants something just as useful as the help his mother received. His reply gives Othman an idea.',
        'What is he looking for?',
        line(
          'أَبْحَثُ عَنْ *مَعْرُوفٍ *مِثْلِهِ.',
          'Abḥathu ʿan maʿrūfin mithlih.',
          'I’m looking for a favour like it.'
        ),
        ink(
          'مَاذَا أَضَعُ فِي الْكِفَّةِ الْأُخْرَى؟',
          'Mādhā aḍaʿu fi l-kiffati l-ukhrā?',
          'What do I put in the other pan?',
          'Othman studies his free hand.'
        ),
        ink(
          'وَبِمَ نَزِنُ الْمَعْرُوفَ؟',
          'Wa-bima nazinu l-maʿrūf?',
          'What shall we weigh a favour against?',
          'He sets down the brass weight.'
        ),
        ink(
          'بِمَعْرُوفٍ مِثْلِهِ.',
          'Bi-maʿrūfin mithlih.',
          'With a favour just like it.',
          'The boy stretches out his arms.'
        ),
        ink(
          'أَيَّ عَمَلٍ تَحْتَاجُ إِلَيْهِ.',
          'Ayya ʿamalin taḥtāju ilayh.',
          'Any job you need done.',
          'He gives Othman both hands.'
        )
      ),
      page(
        'The smallest seat',
        'The boy',
        'raha',
        'The market has closed. Othman has stood for the whole performance. Let the boy work out what he needs from his first words.',
        'How long has he been standing?',
        line(
          'وَقَفْتُ مُنْذُ *الصَّبَاحِ.',
          'Waqaftu mundhu ṣ-ṣabāḥ.',
          'I’ve been standing since morning.'
        ),
        ink(
          'نَسِيتُ كَيْفَ أَجْلِسُ.',
          'Nasītu kayfa ajlis.',
          'I’ve forgotten how to sit down.',
          'Othman rotates both wrists.'
        ),
        ink(
          'لَمْ أَجْلِسْ طَوَالَ الْيَوْمِ.',
          'Lam ajlis ṭawāla l-yawm.',
          'I haven’t sat down all day.',
          'He bends his knees very slightly.'
        ),
        ink(
          'هَذَا كُرْسِيِّي الصَّغِيرُ.',
          'Hādhā kursiyyi ṣ-ṣaghīr.',
          'Here’s my little chair.',
          'The boy draws the smallest chair into the middle.'
        ),
        ink(
          'خُذْ مَقْعَدِي يَا عُثْمَانُ.',
          'Khudh maqʿadī yā ʿUthmān.',
          'Take my seat, Othman.',
          'He brushes the seat with his sleeve.'
        )
      ),
      page(
        'Who has the scales?',
        'The boy',
        'mizan',
        'Othman sits. The boy tries the pose from the first scene, both hands out. End with a question from Othman and the child’s first cry for customers. Keep the sleeve joke if you wish.',
        'Whose turn is it now?',
        line('الْآنَ دَوْرُ *الصَّبِيِّ.', 'Al-āna dawru ṣ-ṣabī.', 'It’s the boy’s turn now.'),
        ink(
          'وَمَنْ يَقُومُ مَقَامِي؟',
          'Wa-man yaqūmu maqāmī?',
          'Who’ll stand in for me?',
          'Othman leans back at last.'
        ),
        ink(
          'مَنْ يَزِنُ غَدًا؟',
          'Man yazinu ghadā?',
          'Who’ll do the weighing tomorrow?',
          'He offers the two handles.'
        ),
        ink(
          'أَنَا! مَنْ عِنْدَهُ عَدَسٌ؟',
          'Anā! Man ʿindahu ʿadas?',
          'Me! Who has lentils?',
          'The boy holds his palms level.'
        ),
        ink(
          'أَنَا مِيزَانُ السُّوقِ. اِرْفَعُوا أَكْمَامَكُمْ!',
          'Anā mīzānu s-sūq. Irfaʿū akmāmakum!',
          'I’m the market scales. Roll up your sleeves!',
          'The boy turns towards the grocer’s empty place.'
        ),
        0
      ),
    ],
    { voices: ['Othman', 'The company'], company: true }
  ),
  edition(
    'PLA-4',
    'Farmland',
    'The last rain',
    'Hanan’s family has a garden. Shafi’s family has a field. Between the two houses, a child has left a bowl out for the rain. Play the long afternoon when a cloud comes over the hill and goes on past them.',
    [
      page(
        'A bowl in the path',
        'Hanan',
        'tabaq',
        'Hanan steps around a white bowl in the dust. Have her ask who left it there. Shafi answers from the far side of the ditch. Nobody crosses yet.',
        'Whose bowl is it?',
        line(
          'تَرَكَهُ *طِفْلٌ فِي الطَّرِيقِ.',
          'Tarakahu ṭiflun fi ṭ-ṭarīq.',
          'A child left it in the path.'
        ),
        ink(
          'لِمَنْ هَذَا الطَّبَقُ؟',
          'Li-man hādha ṭ-ṭabaq?',
          'Whose bowl is this?',
          'Hanan pulls her skirt away from the bowl.'
        ),
        ink(
          'مَنْ تَرَكَ الطَّبَقَ هُنَا؟',
          'Man taraka ṭ-ṭabaqa hunā?',
          'Who left the bowl here?',
          'She bends but leaves it where it is.'
        ),
        ink(
          'تَرَكَهُ أَصْغَرُ أَوْلَادِنَا.',
          'Tarakahu aṣgharu awlādinā.',
          'Our youngest left it.',
          'Shafi turns towards his house.'
        ),
        ink(
          'طَبَقُ الصَّغِيرِ. يَنْتَظِرُ الْمَطَرَ.',
          'Ṭabaqu ṣ-ṣaghīr. Yantaẓiru l-maṭar.',
          'The little one’s bowl. He’s waiting for the rain.',
          'He makes a circle with his hands.'
        )
      ),
      page(
        'A stone in the middle',
        'Shafi',
        'sakhra',
        'A stone lies in the bowl. Hanan thinks it belongs in the field. Let Shafi tell her why a child put it there. Keep his voice gentle.',
        'Where did the boy put a stone?',
        line(
          'وَضَعَ حَجَرًا *وَسَطَ *الطَّبَقِ.',
          'Waḍaʿa ḥajaran wasaṭa ṭ-ṭabaq.',
          'He put a stone in the middle of the bowl.'
        ),
        ink(
          'هَلْ أُخْرِجُ الْحَجَرَ؟',
          'Hal ukhriju l-ḥajar?',
          'Shall I take out the stone?',
          'Hanan holds her hand above it.'
        ),
        ink(
          'يَبْقَى مَكَانٌ أَكْبَرُ بِلَا حَجَرٍ.',
          'Yabqā makānun akbaru bi-lā ḥajar.',
          'There’d be more space without a stone.',
          'She traces the rim.'
        ),
        ink(
          'دَعِيهِ. عَلَيْهِ خَطٌّ.',
          'Daʿīh. ʿAlayhi khaṭṭ.',
          'Leave it. There’s a line on it.',
          'Shafi raises one hand.'
        ),
        ink(
          'بِهِ يَقِيسُ الصَّغِيرُ الْمَطَرَ.',
          'Bihi yaqīsu ṣ-ṣaghīru l-maṭar.',
          'It’s how the little one measures the rain.',
          'He shows the height of the mark.'
        )
      ),
      page(
        'The last time',
        'Hanan',
        'tarikh',
        'They search for a date each family remembers differently. Put the last rain in relation to the bread oven and the seed sacks. Hanan remembers a day before. Shafi remembers a day after.',
        'What does Hanan remember?',
        line(
          'هَطَلَ الْمَطَرُ *قَبْلَ *الْخَبْزِ.',
          'Haṭala l-maṭaru qabla l-khabz.',
          'It rained before the baking.'
        ),
        ink(
          'مَطَرُ الْمَرَّةِ الْأَخِيرَةِ سَبَقَ خَبْزَنَا.',
          'Maṭaru l-marrati l-akhīrati sabaqa khabzanā.',
          'The last rain came before we baked.',
          'Hanan brushes flour from a cuff.'
        ),
        ink(
          'مَطَرَتْ قَبْلَ أَنْ نُوقِدَ الْفُرْنَ.',
          'Maṭarat qabla an nūqida l-furn.',
          'It rained before we lit the oven.',
          'She glances at the house.'
        ),
        ink(
          'وَعِنْدَنَا بَعْدَ وُصُولِ الْبُذُورِ.',
          'Wa-ʿindanā baʿda wuṣūli l-budhūr.',
          'At our house it came after the seeds arrived.',
          'Shafi looks at the sacks.'
        ),
        ink(
          'أَذْكُرُ أَنَّنَا كُنَّا قَدْ تَسَلَّمْنَا الْبُذُورَ.',
          'Adhkuru annanā kunnā qad tasallamna l-budhūr.',
          'I remember we’d already taken delivery of the seeds.',
          'He checks a mark on his palm.'
        )
      ),
      page(
        'An empty sack',
        'Shafi',
        'kis',
        'Shafi speaks first. He has brought the last sack with a corner turned inside out. Hanan recognises the thread that closed it. Reveal a small kindness between the houses.',
        'Which thread did she use?',
        line(
          'رَبَطْتُهُ *بِخَيْطٍ *أَزْرَقَ.',
          'Rabaṭtuhu bi-khayṭin azraq.',
          'I tied it with blue thread.'
        ),
        ink(
          'بَقِيَ الْكِيسُ وَذَهَبَ الْقَمْحُ.',
          'Baqiya l-kīsu wa-dhahaba l-qamḥ.',
          'The sack remains. The wheat has gone.',
          'Shafi turns the empty sack over.'
        ),
        ink(
          'هَذَا آخِرُ أَكْيَاسِنَا.',
          'Hādhā ākhiru akyāsinā.',
          'This is the last of our sacks.',
          'He smooths the folded corner.'
        ),
        ink(
          'أَعْرِفُ الْخَيْطَ. أَنَا رَبَطْتُهُ.',
          'Aʿrifu l-khayṭ. Anā rabaṭtuh.',
          'I know that thread. I tied it.',
          'Hanan recognises her knot.'
        ),
        ink(
          'أَرْسَلْنَا لَكُمْ فِيهِ الْقَمْحَ أَيَّامَ الْبَرْدِ.',
          'Arsalnā lakum fīhi l-qamḥa ayyāma l-bard.',
          'We sent you wheat in it during the cold days.',
          'She sets down her empty basket.'
        )
      ),
      page(
        'What remains in the garden',
        'Shafi',
        'hadiqa',
        'Shafi asks what her family still has to eat. Give Hanan a brief answer. Hold some of the silence until after she’s finished.',
        'What remains?',
        line(
          'بَقِيَ *صَفٌّ *وَاحِدٌ مِنَ الْبَصَلِ.',
          'Baqiya ṣaffun wāḥidun mina l-baṣal.',
          'One row of onions remains.'
        ),
        ink(
          'مَاذَا بَقِيَ لَكُمْ؟',
          'Mādhā baqiya lakum?',
          'What have you got left?',
          'Shafi puts the sack down.'
        ),
        ink(
          'وَحَدِيقَتُكُمْ يَا حَنَانُ؟',
          'Wa-ḥadīqatukum yā Ḥanān?',
          'And your garden, Hanan?',
          'He takes a step towards the gate.'
        ),
        ink(
          'صَفٌّ مِنَ الْبَصَلِ.',
          'Ṣaffun mina l-baṣal.',
          'A row of onions.',
          'Hanan holds up a single finger.'
        ),
        ink(
          'صَفٌّ وَاحِدٌ. بَصَلٌ.',
          'Ṣaffun wāḥid. Baṣal.',
          'One row. Onions.',
          'She looks back at the house and waits.'
        )
      ),
      page(
        'Look up',
        'Hanan',
        'sahab',
        'A single cloud comes into view. Hanan notices the shadow first. Give Shafi the cloud and its position, with no promise about rain.',
        'Where is the cloud?',
        line(
          'سَحَابَةٌ *فَوْقَ *التَّلِّ.',
          'Saḥābatun fawqa t-tall.',
          'One cloud above the hill.'
        ),
        ink(
          'صَارَ لِلطَّرِيقِ ظِلٌّ.',
          'Ṣāra li-ṭ-ṭarīqi ẓill.',
          'The path has a shadow now.',
          'Hanan notices the dust getting darker.'
        ),
        ink(
          'اُنْظُرْ إِلَى الْأَرْضِ يَا شَافِي.',
          'Unẓur ila l-arḍi yā Shāfī.',
          'Look at the ground, Shafi.',
          'She points to the shade at her feet.'
        ),
        ink(
          'سَحَابَةٌ وَاحِدَةٌ فَوْقَ التَّلِّ.',
          'Saḥābatun wāḥidatun fawqa t-tall.',
          'One cloud above the hill.',
          'Shafi looks up slowly.'
        ),
        ink(
          'أَرَاهَا عِنْدَ رَأْسِ التَّلِّ.',
          'Arāhā ʿinda raʾsi t-tall.',
          'I can see it at the top of the hill.',
          'His eyes move before his head.'
        )
      ),
      page(
        'In the two yards',
        'The child',
        'jarra',
        'They each count the vessels their families are bringing out. Keep a different rhythm for the garden and the field. The child’s bowl stays in the centre.',
        'What comes out of the garden house?',
        line(
          'حَمَلْنَا *جَرَّتَيْنِ إِلَى الْفِنَاءِ.',
          'Ḥamalnā jarratayni ila l-fināʾ.',
          'We carried two jars into the yard.'
        ),
        ink(
          'أَخْرَجَتْ أُخْتِي جَرَّتَيْنِ.',
          'Akhrajat ukhtī jarratayn.',
          'My sister’s put two jars outside.',
          'Hanan sets down one and then another.'
        ),
        ink(
          'عِنْدَ بَابِنَا جَرَّةٌ وَأُخْرَى.',
          'ʿInda bābinā jarratun wa-ukhrā.',
          'At our door, one jar and another.',
          'She marks the pause with a breath.'
        ),
        ink(
          'وَعِنْدَنَا ثَلَاثَةُ دِلَاءٍ.',
          'Wa-ʿindanā thalāthatu dilāʾ.',
          'At ours, three buckets.',
          'Shafi sets the three down quickly.'
        ),
        ink(
          'وَضَعُوا دَلْوًا تَحْتَ كُلِّ نَافِذَةٍ.',
          'Waḍaʿū dalwan taḥta kulli nāfidhah.',
          'They’ve put a bucket beneath each window.',
          'He looks from one window to the next.'
        )
      ),
      page(
        'If',
        'Shafi',
        'ihtimal',
        'Shafi starts planning his share of the rain before it arrives. Let Hanan change the first word from “when” to “if” and let the pause do the rest.',
        'Which word should replace “when”?',
        line(
          'قُلْ *«إِنْ» قَبْلَ أَنْ تُقَسِّمَ الْمَاءَ.',
          'Qul “in” qabla an tuqassima l-māʾ.',
          'Say “if” before you divide the water.'
        ),
        ink(
          'عِنْدَمَا يَنْزِلُ الْمَطَرُ نَزْرَعُ الْحَقْلَ.',
          'ʿIndamā yanzilu l-maṭaru nazraʿu l-ḥaql.',
          'When the rain comes we’ll plant the field.',
          'Shafi draws the first furrow.'
        ),
        ink(
          'حِينَ تَمْتَلِئُ الدِّلَاءُ نَبْدَأُ.',
          'Ḥīna tamtaliʾu d-dilāʾu nabdaʾ.',
          'When the buckets fill we start.',
          'He touches an empty bucket.'
        ),
        ink(
          'قُلْ إِنْ نَزَلَ الْمَطَرُ.',
          'Qul in nazala l-maṭar.',
          'Say “if it rains”.',
          'Hanan looks back at the cloud.'
        ),
        ink(
          'إِنْ نَزَلَ يَا شَافِي.',
          'In nazala yā Shāfī.',
          'If it comes, Shafi.',
          'She waits until he looks up.'
        )
      ),
      page(
        'A call from the field',
        'Shafi',
        'sual',
        'The youngest child wants to know whether he should move the bowl. Give Shafi the boy’s question and Hanan a reply she could keep to even if the wind changes.',
        'What is the boy asking about?',
        line('هَلْ أَنْقُلُ *الطَّبَقَ؟', 'Hal anqulu ṭ-ṭabaq?', 'Shall I move the bowl?'),
        ink(
          'يَسْأَلُ الصَّغِيرُ أَيْنَ يَضَعُ طَبَقَهُ.',
          'Yasʾalu ṣ-ṣaghīru ayna yaḍaʿu ṭabaqah.',
          'The little one’s asking where to put his bowl.',
          'Shafi turns towards the small doorway.'
        ),
        ink(
          'أَنُقَرِّبُ الطَّبَقَ مِنَ الْبَيْتِ؟',
          'A-nuqarribu ṭ-ṭabaqa mina l-bayt?',
          'Shall we move the bowl nearer the house?',
          'He speaks as the child for one line.'
        ),
        ink(
          'دَعْهُ يَخْتَارُ مَكَانَهُ.',
          'Daʿhu yakhtāru makānah.',
          'Let him choose its place.',
          'Hanan moves aside.'
        ),
        ink(
          'هُنَا مَكَانٌ بَيْنَ الْبَيْتَيْنِ.',
          'Hunā makānun bayna l-baytayn.',
          'There’s a place here between the houses.',
          'She clears a little ring in the dust.'
        ),
        1
      ),
      page(
        'A single drop',
        'Hanan',
        'matar',
        'Hanan feels one drop on the back of her hand. Let Shafi ask about what he can see in the bowl. Keep one observation from becoming a forecast.',
        'How many drops did she feel?',
        line(
          'شَعَرْتُ *بِقَطْرَةٍ *وَاحِدَةٍ.',
          'Shaʿartu bi-qaṭratin wāḥidah.',
          'I felt one drop.'
        ),
        ink(
          'قَطْرَةٌ عَلَى يَدِي.',
          'Qaṭratun ʿalā yadī.',
          'A drop on my hand.',
          'Hanan looks at the place it fell.'
        ),
        ink(
          'وَقَعَتْ قَطْرَةٌ هُنَا.',
          'Waqaʿat qaṭratun hunā.',
          'One drop fell here.',
          'She holds her hand out flat.'
        ),
        ink(
          'وَفِي الطَّبَقِ؟',
          'Wa-fi ṭ-ṭabaq?',
          'And in the bowl?',
          'Shafi searches the bottom of the bowl.'
        ),
        ink(
          'أَتَرَيْنَ شَيْئًا عِنْدَ الْحَجَرِ؟',
          'A-tarayna shayʾan ʿinda l-ḥajar?',
          'Can you see anything by the stone?',
          'He kneels on his own side of the ditch.'
        )
      ),
      page(
        'A patch of sun',
        'Hanan',
        'shams',
        'The bowl is dry. The sun reaches it first, then the houses. Say where the shadow has gone. Keep both people looking at the bowl.',
        'What has reached the bowl?',
        line(
          'وَصَلَ *ضَوْءُ *الشَّمْسِ إِلَى الطَّبَقِ.',
          'Waṣala ḍawʾu sh-shamsi ila ṭ-ṭabaq.',
          'Sunlight has reached the bowl.'
        ),
        ink(
          'الْحَجَرُ جَافٌّ.',
          'Al-ḥajaru jāff.',
          'The stone is dry.',
          'Hanan checks the mark with one finger.'
        ),
        ink(
          'لَا شَيْءَ سِوَى الْحَجَرِ.',
          'Lā shayʾa siwa l-ḥajar.',
          'Nothing but the stone.',
          'She takes her hand away.'
        ),
        ink(
          'تَجَاوَزَنَا الظِّلُّ.',
          'Tajāwazana ẓ-ẓill.',
          'The shadow has passed us.',
          'Shafi points to a field far beyond his own.'
        ),
        ink(
          'وَعَادَ ضَوْءُ الشَّمْسِ.',
          'Wa-ʿāda ḍawʾu sh-shams.',
          'The sunlight’s back.',
          'His eyes follow the edge of the shadow.'
        )
      ),
      page(
        'The other hill',
        'Shafi',
        'tall',
        'The cloud passes over their two houses and darkens another hill. Below it a different family is looking up. Shafi knows their names. Let Hanan ask one question about them.',
        'Where has the cloud gone?',
        line(
          'صَارَتْ فَوْقَ *التَّلِّ *الْآخَرِ.',
          'Ṣārat fawqa t-talli l-ākhar.',
          'It’s above the other hill.'
        ),
        ink(
          'تِلْكَ أَرْضُ بَنِي خَالِي.',
          'Tilka arḍu banī khālī.',
          'That’s my cousins’ land.',
          'Shafi recognises the hill.'
        ),
        ink(
          'عِنْدَ التَّلِّ الْآخَرِ بَيْتُ خَالِي.',
          'ʿInda t-talli l-ākhari baytu khālī.',
          'My uncle’s house is by the other hill.',
          'He points across the fields.'
        ),
        ink(
          'أَعِنْدَهُمْ مَاءٌ؟',
          'A-ʿindahum māʾ?',
          'Have they any water?',
          'Hanan looks beyond her garden.'
        ),
        ink(
          'مَتَى نَزَلَ الْمَطَرُ عِنْدَهُمْ؟',
          'Matā nazala l-maṭaru ʿindahum?',
          'When did it last rain there?',
          'She looks towards the new patch of shade.'
        )
      ),
      page(
        'A reply without a date',
        'Shafi',
        'intizar',
        'Shafi doesn’t know when it last rained on his uncle’s land. Hanan can’t bring the cloud back. Let her wish those waiting under it well without pretending her garden is all right.',
        'What are the neighbours doing?',
        line('هُمْ أَيْضًا *يَنْتَظِرُونَ.', 'Hum ayḍan yantaẓirūn.', 'They’re also waiting.'),
        ink(
          'لَا أَدْرِي. هُمْ يُرَاقِبُونَ السَّمَاءَ مِثْلَنَا.',
          'Lā adrī. Hum yurāqibūna s-samāʾa mithlanā.',
          'I don’t know. They watch the sky as we do.',
          'Shafi lowers his head.'
        ),
        ink(
          'لَا أَعْرِفُ إِلَّا أَنَّهُمْ يَنْتَظِرُونَ.',
          'Lā aʿrifu illā annahum yantaẓirūn.',
          'All I know is that they’re waiting.',
          'He turns the empty sack over.'
        ),
        ink(
          'لَيْتَهَا تُمْطِرُ عِنْدَهُمْ.',
          'Laytahā tumṭiru ʿindahum.',
          'I hope it rains there.',
          'Hanan keeps her eyes on the far hill.'
        ),
        ink(
          'لَعَلَّ دِلَاءَهُمْ تَمْتَلِئُ.',
          'Laʿalla dilāʾahum tamtaliʾ.',
          'Perhaps their buckets will fill.',
          'She turns one jar on its side.'
        )
      ),
      page(
        'A heap of rope',
        'Hanan',
        'habl',
        'The families take their vessels back indoors. Hanan notices that Shafi’s gate rope ends where her own begins. Let them speak about the ropes and leave their history unsaid.',
        'What do the two ends have in common?',
        line(
          'طَرَفَا الْحَبْلَيْنِ *مُتَشَابِهَانِ.',
          'Ṭarafā l-ḥablayni mutashābihān.',
          'The two ends look alike.'
        ),
        ink(
          'طَرَفُ حَبْلِكَ مِثْلُ طَرَفِ حَبْلِي.',
          'Ṭarafu ḥablika mithlu ṭarafi ḥablī.',
          'Your rope ends just like mine.',
          'Hanan holds out the frayed end.'
        ),
        ink(
          'مُنْذُ مَتَى وَحَبْلُكَ قَصِيرٌ؟',
          'Mundhu matā wa-ḥabluka qaṣīr?',
          'How long has your rope been too short?',
          'She measures the distance between them.'
        ),
        ink(
          'مُنْذُ قَطَعْنَا الْحَبْلَ.',
          'Mundhu qaṭaʿna l-ḥabl.',
          'Since we cut the rope.',
          'Shafi lifts his end without looking at her.'
        ),
        ink(
          'كَانَ عِنْدَنَا حَبْلٌ وَاحِدٌ.',
          'Kāna ʿindanā ḥablun wāḥid.',
          'We used to have one rope.',
          'He lets the ends hang beside each other.'
        )
      ),
      page(
        'The first step across',
        'Hanan',
        'khutwa',
        'For the first time one of the actors must cross the ditch. Hanan offers to come over. Shafi can cross instead or ask her to meet him halfway. The rope is still in two pieces.',
        'What separates them?',
        line(
          'بَيْنَنَا *قَنَاةٌ *جَافَّةٌ.',
          'Baynanā qanātun jāffah.',
          'There’s a dry channel between us.'
        ),
        ink(
          'أَعْبُرُ إِلَيْكَ أَنَا.',
          'Aʿburu ilayka anā.',
          'I’ll cross over to you.',
          'Hanan puts down her basket.'
        ),
        ink(
          'أَمُدُّ لَكَ طَرَفِي مِنْ هُنَا؟',
          'Amuddu laka ṭarafī min hunā?',
          'Shall I reach my end over from here?',
          'She holds it out as far as it goes.'
        ),
        ink(
          'اِنْتَظِرِي، أَنَا آتٍ.',
          'Intaẓirī, anā āt.',
          'Wait, I’m coming.',
          'Shafi steps across the channel.'
        ),
        ink(
          'نَلْتَقِي فِي الْوَسَطِ.',
          'Naltaqī fi l-wasaṭ.',
          'We’ll meet in the middle.',
          'They both step down into the dry channel.'
        )
      ),
      page(
        'What the children saw',
        'Shafi',
        'sahih',
        'Shafi asks what he can tell his youngest. Hanan has to give him a true account of the one drop and the cloud that moved on. Don’t fill the child’s bowl in words.',
        'What moved on?',
        line(
          'مَضَتِ *السَّحَابَةُ وَبَقِيَ الطَّبَقُ.',
          'Maḍati s-saḥābatu wa-baqiya ṭ-ṭabaq.',
          'The cloud went on. The bowl remained.'
        ),
        ink(
          'بِمَ أُجِيبُ الصَّغِيرَ؟',
          'Bi-ma ujību ṣ-ṣaghīr?',
          'How shall I answer the little one?',
          'Shafi looks back towards the path.'
        ),
        ink(
          'مَاذَا نَقُولُ لَهُمْ فِي الْبَيْتِ؟',
          'Mādhā naqūlu lahum fi l-bayt?',
          'What do we tell them at home?',
          'He stands with the rope in his hand.'
        ),
        ink(
          'قُلْ لَهُمْ إِنَّ السَّحَابَةَ مَرَّتْ.',
          'Qul lahum inna s-saḥābata marrat.',
          'Tell them the cloud went by.',
          'Hanan looks him in the eye.'
        ),
        ink(
          'رَأَيْنَا قَطْرَةً وَاحِدَةً وَذَهَبَتِ السَّحَابَةُ.',
          'Raʾaynā qaṭratan wāḥidatan wa-dhahabati s-saḥābah.',
          'We saw a single drop and the cloud was gone.',
          'She wipes the back of her hand.'
        ),
        9
      ),
      page(
        'The evening meal',
        'Hanan',
        'ashaa',
        'There is no water in the channel. Give Hanan a practical invitation she can honour tonight. Shafi can bring bread or help at the table. Let him name what he has.',
        'Which meal will they share?',
        line('نَشْتَرِكُ فِي *الْعَشَاءِ.', 'Nashtariku fi l-ʿashāʾ.', 'We’ll share supper.'),
        ink(
          'تَعَالَوْا لِتَأْكُلُوا مَعَنَا اللَّيْلَةَ.',
          'Taʿālaw li-taʾkulū maʿana l-laylah.',
          'Come and eat with us tonight.',
          'Hanan turns towards both households.'
        ),
        ink(
          'عِنْدَنَا عَدَسٌ وَقَلِيلٌ مِنَ الْبَصَلِ.',
          'ʿIndanā ʿadasun wa-qalīlun mina l-baṣal.',
          'We have lentils and a little onion.',
          'She moves a jar to make room.'
        ),
        ink(
          'وَبَقِيَ لَنَا رَغِيفَانِ.',
          'Wa-baqiya lanā raghīfān.',
          'We have two loaves left.',
          'Shafi measures out two places on the ground.'
        ),
        ink(
          'أَحْمِلُ لَكُمْ مَا عِنْدَنَا مِنْ أَطْبَاقٍ.',
          'Aḥmilu lakum mā ʿindanā min aṭbāq.',
          'I’ll bring over the plates we have.',
          'He offers the empty sack for carrying them.'
        )
      ),
      page(
        'One bowl short',
        'Shafi',
        'naqis',
        'Shafi counts an imaginary row of plates in the air. He has forgotten the one out on the path. Let Hanan notice without pointing straight at it.',
        'What is missing?',
        line('يَنْقُصُنَا *طَبَقٌ *وَاحِدٌ.', 'Yanquṣunā ṭabaqun wāḥid.', 'We’re one bowl short.'),
        ink(
          'لِكُلِّ وَاحِدٍ طَبَقٌ إِلَّا الصَّغِيرَ.',
          'Li-kulli wāḥidin ṭabaqun illa ṣ-ṣaghīr.',
          'Everyone has a bowl except the little one.',
          'Shafi leaves a space in the row.'
        ),
        ink(
          'لَمْ أَجِدْ طَبَقَ الصَّغِيرِ.',
          'Lam ajid ṭabaqa ṣ-ṣaghīr.',
          'I couldn’t find the child’s bowl.',
          'He searches in his empty sack.'
        ),
        ink(
          'أَتَذْكُرُ الْحَجَرَ؟',
          'A-tadhkuru l-ḥajar?',
          'Remember the stone?',
          'Hanan looks down towards the channel.'
        ),
        ink(
          'مَا الَّذِي تَرَكْنَاهُ بَيْنَ الْبَيْتَيْنِ؟',
          'Mā lladhī taraknāhu bayna l-baytayn?',
          'What did we leave between the houses?',
          'She makes a small circle with her hands.'
        )
      ),
      page(
        'The stone belongs to him',
        'Shafi',
        'sakhra',
        'Shafi takes the bowl. His son wants to keep the marked stone. Hanan chooses where to leave it for another day. Put tomorrow in her line without promising anything about the sky.',
        'What does he want to keep?',
        line(
          'يُرِيدُ أَنْ يَحْتَفِظَ *بِالْحَجَرِ.',
          'Yurīdu an yaḥtafiẓa bi-l-ḥajar.',
          'He wants to keep the stone.'
        ),
        ink(
          'الصَّغِيرُ يَسْأَلُ عَنِ الْحَجَرِ.',
          'Aṣ-ṣaghīru yasʾalu ʿani l-ḥajar.',
          'The little one’s asking about the stone.',
          'Shafi lifts the bowl in both hands.'
        ),
        ink(
          'هَلْ أُخْرِجُ الْحَجَرَ الْآنَ؟',
          'Hal ukhriju l-ḥajara l-ān?',
          'Shall I take the stone out now?',
          'He waits before moving it.'
        ),
        ink(
          'ضَعْهُ أَمَامَ بَابِهِ إِلَى الْغَدِ.',
          'Ḍaʿhu amāma bābihi ila l-ghad.',
          'Leave it at his door until tomorrow.',
          'Hanan turns the mark towards the house.'
        ),
        ink(
          'غَدًا يُعِيدُهُ إِلَى طَبَقِهِ.',
          'Ghadan yuʿīduhu ilā ṭabaqih.',
          'Tomorrow he can put it back in his bowl.',
          'She sets the stone aside for him.'
        ),
        1
      ),
      page(
        'Both ends',
        'Hanan',
        'ghadan',
        'At the start they stood on opposite sides. End on a decision about where they will stand tomorrow. The land is still dry. Leave the joined hands on the rope for a moment after the last words.',
        'Which final word completes “each other”?',
        line(
          'يَحْتَاجُ بَعْضُنَا إِلَى *بَعْضٍ.',
          'Yaḥtāju baʿḍunā ilā baʿḍ.',
          'We need each other.'
        ),
        ink(
          'أَيْنَ نَلْتَقِي غَدًا؟',
          'Ayna naltaqī ghadā?',
          'Where shall we meet tomorrow?',
          'Hanan offers her end of the rope.'
        ),
        ink(
          'هَلْ نَبْدَأُ مِنْ هُنَا غَدًا؟',
          'Hal nabdaʾu min hunā ghadā?',
          'Shall we start here tomorrow?',
          'She holds both ends together.'
        ),
        ink(
          'هُنَا. عِنْدَ الْقَنَاةِ.',
          'Hunā. ʿInda l-qanāh.',
          'Here. At the channel.',
          'Shafi takes one end again and stands beside her.'
        ),
        ink(
          'نَعُودُ إِلَى هَذَا الْمَكَانِ مَعًا.',
          'Naʿūdu ilā hādha l-makāni maʿā.',
          'We’ll come back to this spot together.',
          'They leave on the same side.'
        )
      ),
    ],
    {
      voices: ['Hanan', 'Shafi'],
      reverse: [4, 5, 8, 9, 12, 13, 16, 18, 19],
      requires: 'canalPassed',
    }
  ),
  edition(
    'PLA-5',
    'Camp',
    'The camel and the two travellers',
    'The story circle wants the old tale about two girls and one camel. Two actors tell it with one folded blanket. Start with the camel’s movements and the narrator’s words, then become the girl who insisted she knew the way.',
    [
      page(
        'An empty place in the sand',
        'The storyteller',
        'hikaya',
        'The storyteller draws three small places in the sand and counts the travellers. You hold a folded blanket for the camel’s part. Speak as the narrator and place the load on your shoulder.',
        'How many girls are on the road?',
        line(
          'تُسَافِرُ *فَتَاتَانِ مَعَ جَمَلٍ.',
          'Tusāfiru fatātāni maʿa jamal.',
          'Two girls are travelling with a camel.'
        ),
        ink(
          'كَانَتْ فِي الطَّرِيقِ فَتَاتَانِ.',
          'Kānat fi ṭ-ṭarīqi fatātān.',
          'There were two girls on the road.',
          'The storyteller holds up two fingers.'
        ),
        ink(
          'خَرَجَتْ فَتَاتَانِ مِنْ قَرْيَةٍ صَغِيرَةٍ.',
          'Kharajat fatātāni min qaryatin ṣaghīrah.',
          'Two girls set out from a little village.',
          'She draws two tracks in the sand.'
        ),
        ink(
          'وَخَلْفَهُمَا جَمَلٌ يَحْمِلُ أَمْتِعَتَهُمَا.',
          'Wa-khalfahumā jamalun yaḥmilu amtiʿatahumā.',
          'Behind them came a camel carrying their belongings.',
          'You raise the blanket for the camel’s load.'
        ),
        ink(
          'وَكَانَ مَعَهُمَا جَمَلٌ وَاحِدٌ.',
          'Wa-kāna maʿahumā jamalun wāḥid.',
          'They had one camel with them.',
          'You take the third place.'
        )
      ),
      page(
        'A long step and a short one',
        'Yusra',
        'khutwa',
        'The storyteller describes the girls’ pace. Your feet set the slower rhythm for the camel. Let the audience count the difference without leaving their seats.',
        'Whose step is longest?',
        line(
          'خُطْوَةُ *الْجَمَلِ أَطْوَلُ.',
          'Khuṭwatu l-jamali aṭwal.',
          'The camel’s step is longer.'
        ),
        ink(
          'تَخْطُو الْفَتَاتَانِ خُطْوَتَيْنِ.',
          'Takhṭu l-fatātāni khuṭwatayn.',
          'The two girls take two steps.',
          'She taps the ground twice.'
        ),
        ink(
          'لِلْفَتَاتَيْنِ خُطْوَتَانِ سَرِيعَتَانِ.',
          'Li-l-fatātayni khuṭwatāni sarīʿatān.',
          'Two quick steps for the girls.',
          'She moves two fingers like feet.'
        ),
        ink(
          'وَلِلْجَمَلِ خُطْوَةٌ وَاحِدَةٌ.',
          'Wa-li-l-jamali khuṭwatun wāḥidah.',
          'And one step for the camel.',
          'You take one long step.'
        ),
        ink(
          'وَيَلْحَقُ بِهِمَا الْجَمَلُ فِي خُطْوَةٍ.',
          'Wa-yalḥaqu bihima l-jamalu fī khuṭwah.',
          'The camel catches up in one step.',
          'The folded blanket bobs once.'
        )
      ),
      page(
        'At the fork',
        'The storyteller',
        'tariq',
        'The road divides. One girl turns away from the other. You give the camel the most sensible action available. Keep your feet together until the next cue.',
        'Which way did the first girl turn?',
        line(
          'اِتَّجَهَتِ الْأُولَى *يَمِينًا.',
          'Ittajahati l-ūlā yamīnā.',
          'The first girl turned right.'
        ),
        ink(
          'مَالَتْ وَاحِدَةٌ إِلَى الْيَمِينِ وَالْأُخْرَى إِلَى الْيَسَارِ.',
          'Mālat wāḥidatun ila l-yamīni wa-l-ukhrā ila l-yasār.',
          'One went right and the other went left.',
          'The storyteller spreads both hands.'
        ),
        ink(
          'اِفْتَرَقَتَا حَيْثُ يَفْتَرِقُ الطَّرِيقُ.',
          'Iftaraqatā ḥaythu yaftariqu ṭ-ṭarīq.',
          'They parted where the road forks.',
          'She turns in both directions.'
        ),
        ink(
          'وَوَقَفَ الْجَمَلُ.',
          'Wa-waqafa l-jamal.',
          'And the camel stopped.',
          'You come to a sudden stop.'
        ),
        ink(
          'وَظَلَّ الْجَمَلُ فِي الْوَسَطِ.',
          'Wa-ẓalla l-jamalu fi l-wasaṭ.',
          'The camel stayed in the middle.',
          'You hold still at the fork.'
        )
      ),
      page(
        'One bundle between them',
        'The storyteller',
        'huzma',
        'What made the travellers turn back at the same instant? The storyteller mentions their lunch. You lift the bundle just high enough for the two girls to remember it.',
        'What did the girls leave behind?',
        line(
          'نَسِيَتَا *الطَّعَامَ عَلَى ظَهْرِ الْجَمَلِ.',
          'Nasiyatā ṭ-ṭaʿāma ʿalā ẓahri l-jamal.',
          'They left the food on the camel’s back.'
        ),
        ink(
          'تَذَكَّرَتَا الْخُبْزَ مَعًا.',
          'Tadhakkaratā l-khubza maʿā.',
          'They remembered the bread together.',
          'She turns both hands back towards you.'
        ),
        ink(
          'وَسَأَلَتْ كُلُّ وَاحِدَةٍ عَنِ الْغَدَاءِ.',
          'Wa-saʾalat kullu wāḥidatin ʿani l-ghadāʾ.',
          'Each girl asked about lunch.',
          'The storyteller holds out an empty hand.'
        ),
        ink(
          'وَالْغَدَاءُ عَلَى ظَهْرِ الْجَمَلِ.',
          'Wa-l-ghadāʾu ʿalā ẓahri l-jamal.',
          'And lunch was on the camel’s back.',
          'You lift the folded blanket.'
        ),
        ink(
          'كَانَ خُبْزُهُمَا فِي حُزْمَةٍ وَاحِدَةٍ.',
          'Kāna khubzuhumā fī ḥuzmatin wāḥidah.',
          'Their bread was all in one bundle.',
          'You point to the single knot.'
        )
      ),
      page(
        'A place in the shade',
        'The storyteller',
        'zill',
        'While the girls are arguing about which way to walk, first one and then the other stands in the shade. Show what is making the shadow. Keep the camel in the middle.',
        'What has become very short?',
        line(
          'قَصُرَ *الظِّلُّ عِنْدَ الظُّهْرِ.',
          'Qaṣura ẓ-ẓillu ʿinda ẓ-ẓuhr.',
          'The shadow grew short at noon.'
        ),
        ink(
          'اِجْتَمَعَتَا فِي بُقْعَةِ ظِلٍّ.',
          'Ijtamaʿatā fī buqʿati ẓill.',
          'They stood together in a patch of shade.',
          'Both of the storyteller’s hands meet.'
        ),
        ink(
          'بَحَثَتْ كُلُّ وَاحِدَةٍ عَنْ ظِلٍّ.',
          'Baḥathat kullu wāḥidatin ʿan ẓill.',
          'Each girl looked for shade.',
          'She holds her palm over her head.'
        ),
        ink(
          'لَمْ يَكُنْ هُنَاكَ إِلَّا ظِلُّ الْجَمَلِ.',
          'Lam yakun hunāka illā ẓillu l-jamal.',
          'The only shade was the camel’s.',
          'You lower the blanket towards her.'
        ),
        ink(
          'وَقَفَتَا عِنْدَ الْجَمَلِ مِنْ جَدِيدٍ.',
          'Waqafatā ʿinda l-jamali min jadīd.',
          'They were beside the camel again.',
          'You stand tall in the centre.'
        )
      ),
      page(
        'The sun is on the left',
        'The storyteller',
        'shams',
        'Both girls say the road lies on the side facing the sun. They are facing each other. The storyteller gives one answer. You turn with the blanket and give the other.',
        'Where does one of them see the sun?',
        line(
          'أَرَى الشَّمْسَ *عَنْ *يَسَارِي.',
          'Arā sh-shamsa ʿan yasārī.',
          'I see the sun on my left.'
        ),
        ink(
          'قَالَتِ الْأُولَى إِنَّ الشَّمْسَ عَنْ يَسَارِهَا.',
          'Qālati l-ūlā inna sh-shamsa ʿan yasārihā.',
          'The first said the sun was on her left.',
          'She turns her shoulder to the light.'
        ),
        ink(
          'أَشَارَتِ الْأُولَى إِلَى يَسَارِهَا.',
          'Ashārati l-ūlā ilā yasārihā.',
          'The first pointed to her left.',
          'The storyteller points across the step.'
        ),
        ink(
          'وَرَأَتْهَا الثَّانِيَةُ عَنْ يَمِينِهَا.',
          'Wa-raʾatha th-thāniyatu ʿan yamīnihā.',
          'The second saw it on her right.',
          'You turn to face the storyteller.'
        ),
        ink(
          'وَأَشَارَتْ صَدِيقَتُهَا إِلَى الْيَمِينِ.',
          'Wa-ashārat ṣadīqatuhā ila l-yamīn.',
          'Her friend pointed right.',
          'You point towards the same spot.'
        )
      ),
      page(
        'Did he kneel?',
        'Yusra',
        'jamal',
        'The story circle cannot agree what happened next. Tonight the storyteller remembers the camel kneeling. Give your movement a different explanation. A blanket can slip without a camel moving.',
        'What has slipped?',
        line(
          'اِنْزَلَقَتِ *الْبَطَّانِيَّةُ.',
          'Inzalaqati l-baṭṭāniyyah.',
          'The blanket slipped.'
        ),
        ink(
          'وَعِنْدَ ذَلِكَ بَرَكَ الْجَمَلُ.',
          'Wa-ʿinda dhālika baraka l-jamal.',
          'And then the camel knelt.',
          'She lowers a hand to the sand.'
        ),
        ink(
          'أَلَمْ يَبْرُكِ الْجَمَلُ هُنَا؟',
          'A-lam yabruki l-jamalu hunā?',
          'Didn’t the camel kneel here?',
          'She leaves the question with the audience.'
        ),
        ink(
          'الَّذِي نَزَلَ هُوَ الْمَتَاعُ.',
          'Alladhī nazala huwa l-matāʿ.',
          'It was the luggage that came down.',
          'You stand straight and lower the blanket.'
        ),
        ink(
          'بَلْ سَقَطَتِ الْحُزْمَةُ مِنْ عَلَى ظَهْرِهِ.',
          'Bal saqaṭati l-ḥuzmatu min ʿalā ẓahrih.',
          'The bundle fell off its back.',
          'You let one corner trail behind you.'
        )
      ),
      page(
        'A road in the folds',
        'The storyteller',
        'tayya',
        'Unfold the blanket. The girls had put a drawing of the route between its layers. Let the audience recognise the chart before either traveller studies it.',
        'What is in the fold?',
        line(
          'فِي الطَّيَّةِ *رَسْمُ *الطَّرِيقِ.',
          'Fi ṭ-ṭayyati rasmu ṭ-ṭarīq.',
          'In the fold is a drawing of the road.'
        ),
        ink(
          'خَرَجَتْ وَرَقَةٌ مِنَ الْحُزْمَةِ.',
          'Kharajat waraqatun mina l-ḥuzmah.',
          'A piece of paper came out of the bundle.',
          'The storyteller reaches for a corner.'
        ),
        ink(
          'مَا هَذَا بَيْنَ الطَّيَّتَيْنِ؟',
          'Mā hādhā bayna ṭ-ṭayyatayn?',
          'What’s this between the two folds?',
          'She leans closer.'
        ),
        ink(
          'خَرِيطَةٌ رَسَمَتْهَا الْفَتَاتَانِ.',
          'Kharīṭatun rasamatha l-fatātān.',
          'A map the two girls drew.',
          'You lay the blanket on the ground.'
        ),
        ink(
          'فِيهَا رَسْمُ الْوَادِي وَالطَّرِيقِ.',
          'Fīhā rasmu l-wādī wa-ṭ-ṭarīq.',
          'There’s a drawing of the valley and the road.',
          'You run your finger along the fold.'
        )
      ),
      page(
        'Take the girl’s part',
        'Yusra',
        'tawzi',
        'The camel’s part is over. Put down the blanket and stand where the girl who turned right was standing. The storyteller gives you her question. Answer as the girl who was absolutely sure.',
        'Which part do you have now?',
        line(
          'الْآنَ لَكِ دَوْرُ *الْفَتَاةِ *الْأُولَى.',
          'Al-āna laki dawru l-fatāti l-ūlā.',
          'Now you have the first girl’s part.'
        ),
        ink(
          'أَيَّ طَرِيقٍ سَلَكْتِ؟',
          'Ayya ṭarīqin salakt?',
          'Which road did you take?',
          'The storyteller gives the floor to the first girl.'
        ),
        ink(
          'أَتَعْرِفِينَ الطَّرِيقَ؟',
          'A-taʿrifīna ṭ-ṭarīq?',
          'Do you know the way?',
          'She hands you the map.'
        ),
        ink(
          'أَعْرِفُهُ جَيِّدًا. هَذَا الطَّرِيقُ الْأَيْمَنُ.',
          'Aʿrifuhu jayyidā. Hādha ṭ-ṭarīqu l-ayman.',
          'I know it well. This road on the right.',
          'You stand where the first track began.'
        ),
        ink(
          'طَرِيقِي عَنِ الْيَمِينِ دَائِمًا.',
          'Ṭarīqī ʿani l-yamīni dāʾimā.',
          'My road is always on the right.',
          'You speak before she finishes the question.'
        ),
        2
      ),
      page(
        'Two beginnings',
        'The other girl',
        'madkhal',
        'The storyteller takes the second girl’s part. On the chart each traveller drew a single road. Both look correct from the end where each began. Let them disagree politely.',
        'Which side did the second girl take?',
        line('اِخْتَرْتُ *الْيَسَارَ.', 'Ikhtartu l-yasār.', 'I chose the left.'),
        ink(
          'أَنَا رَسَمْتُ الطَّرِيقَ مِنَ الْقَرْيَةِ.',
          'Anā rasamtu ṭ-ṭarīqa mina l-qaryah.',
          'I drew the road from the village.',
          'You point to the small houses.'
        ),
        ink(
          'بَدَأْتُ الرَّسْمَ مِنْ هُنَا.',
          'Badaʾtu r-rasma min hunā.',
          'I started drawing from here.',
          'You take one corner of the sheet.'
        ),
        ink(
          'وَأَنَا بَدَأْتُ مِنْ عِنْدِ الْبِئْرِ.',
          'Wa-anā badaʾtu min ʿindi l-biʾr.',
          'And I started at the well.',
          'The other girl takes the opposite corner.'
        ),
        ink(
          'كُنْتُ أَرْسُمُ طَرِيقَ الْعَوْدَةِ.',
          'Kuntu arsumu ṭarīqa l-ʿawdah.',
          'I was drawing the way back.',
          'She turns the drawing the other way up.'
        )
      ),
      page(
        'Trade places',
        'The other girl',
        'yamin',
        'Ask the other girl to stand where you were. She notices the sun first. Give her the word for left if the audience has forgotten where the first girl stood.',
        'What do the girls exchange?',
        line('تَبَادَلَتَا *الْمَكَانَيْنِ.', 'Tabādalata l-makānayn.', 'They changed places.'),
        ink(
          'قِفِي مَكَانِي لَحْظَةً.',
          'Qifī makānī laḥẓah.',
          'Stand in my place for a moment.',
          'You give up the corner of the blanket.'
        ),
        ink(
          'تَعَالَيْ إِلَى هَذِهِ الْجِهَةِ.',
          'Taʿālay ilā hādhihi l-jihah.',
          'Come over to this side.',
          'You move so she can see.'
        ),
        ink(
          'صَارَتِ الشَّمْسُ عَنْ يَسَارِي!',
          'Ṣārati sh-shamsu ʿan yasārī!',
          'The sun’s on my left now!',
          'She looks down at her left hand.'
        ),
        ink(
          'هُنَا أَرَى مَا تَرَيْنَ.',
          'Hunā arā mā tarayn.',
          'Here I see what you see.',
          'She points towards the same hill as you.'
        )
      ),
      page(
        'A fixed place',
        'The other girl',
        'sakhra',
        'The other girl never wants to give directions with a hand again. Ask her for a landmark fixed on the ground. She must name something both of you drew.',
        'Which landmark appears twice?',
        line(
          'رَسَمْنَا *الصَّخْرَةَ *الْكَبِيرَةَ مَرَّتَيْنِ.',
          'Rasamna ṣ-ṣakhrata l-kabīrata marratayn.',
          'We drew the big rock twice.'
        ),
        ink(
          'مَاذَا رَسَمْنَا كِلْتَانَا؟',
          'Mādhā rasamnā kiltānā?',
          'What did we both draw?',
          'You trace a circle on your side of the blanket.'
        ),
        ink(
          'أَرِينِي شَيْئًا لَا يَتَحَرَّكُ.',
          'Arīnī shayʾan lā yataḥarrak.',
          'Show me something that doesn’t move.',
          'You hold out the paper.'
        ),
        ink(
          'هَذِهِ صَخْرَتُنَا الْكَبِيرَةُ.',
          'Hādhihi ṣakhratuna l-kabīrah.',
          'Here’s our big rock.',
          'The second girl touches one side of it.'
        ),
        ink(
          'هُنَا صَخْرَةٌ، وَهِيَ نَفْسُهَا هُنَاكَ.',
          'Hunā ṣakhratun, wa-hiya nafsuhā hunāk.',
          'Here’s a rock, and it’s the same one over there.',
          'She points at the other end of the paper.'
        )
      ),
      page(
        'Two rocks',
        'The other girl',
        'shakl',
        'The two drawings are nothing alike. The second girl describes the flat side. You remember the pointed side. Each must give one detail that the other can check.',
        'What did the second girl draw?',
        line(
          'رَسَمْتُ *الْجَانِبَ *الْمُسَطَّحَ.',
          'Rasamtu l-jāniba l-musaṭṭaḥ.',
          'I drew the flat side.'
        ),
        ink(
          'مِنْ جِهَتِي سَطْحُهَا مُسْتَوٍ.',
          'Min jihatī saṭḥuhā mustaw.',
          'On my side the top is level.',
          'The second girl spreads her palm.'
        ),
        ink(
          'رَسَمْتُهَا كَأَنَّهَا طَاوِلَةٌ.',
          'Rasamtuhā ka-annahā ṭāwilah.',
          'I drew it like a table.',
          'She sets down an imaginary cup.'
        ),
        ink(
          'وَمِنْ جِهَتِي لَهَا رَأْسٌ حَادٌّ.',
          'Wa-min jihatī lahā raʾsun ḥādd.',
          'On my side it has a sharp point.',
          'You bring your fingertips together.'
        ),
        ink(
          'أَمَّا أَنَا فَرَسَمْتُ قِمَّتَهَا.',
          'Ammā anā fa-rasamtu qimmatahā.',
          'I drew its peak.',
          'You turn the sheet to the pointed side.'
        )
      ),
      page(
        'Round to the other side',
        'The storyteller',
        'khalf',
        'Walk once round the blanket to find out whose picture was right. Begin behind the rock. Use a word for the number of real rocks you found.',
        'Where did you stand?',
        line(
          'وَقَفْتُ *خَلْفَ *الصَّخْرَةِ.',
          'Waqaftu khalfa ṣ-ṣakhrah.',
          'I stood behind the rock.'
        ),
        ink(
          'خَلْفَ الصَّخْرَةِ رَأَيْتُ طَاوِلَتَكِ.',
          'Khalfa ṣ-ṣakhrati raʾaytu ṭāwilatak.',
          'Behind the rock I saw your table.',
          'You lean forward onto a flat surface.'
        ),
        ink(
          'عِنْدَمَا دُرْتُ حَوْلَهَا وَجَدْتُ السَّطْحَ الْمُسْتَوِيَ.',
          'ʿIndamā durtu ḥawlahā wajadtu s-saṭḥa l-mustawiy.',
          'When I went round it I found the flat surface.',
          'You stop beside her.'
        ),
        ink(
          'صَخْرَةٌ وَاحِدَةٌ بِوَجْهَيْنِ.',
          'Ṣakhratun wāḥidatun bi-wajhayn.',
          'One rock with two faces.',
          'The other girl turns the drawing over.'
        ),
        ink(
          'لَنَا رَسْمَانِ لِصَخْرَةٍ وَاحِدَةٍ.',
          'Lanā rasmāni li-ṣakhratin wāḥidah.',
          'We have two drawings of one rock.',
          'She puts the two beside each other.'
        )
      ),
      page(
        'Keep both',
        'The other girl',
        'rasm',
        'The second girl suggests a simpler chart with just one picture. Give the first girl one reason to keep both pictures. Think of the traveller who starts at the other end.',
        'Who would need the second drawing?',
        line(
          'تَحْتَاجُ إِلَيْهِ *الْمُسَافِرَةُ *الْعَائِدَةُ.',
          'Taḥtāju ilayhi l-musāfiratu l-ʿāʾidah.',
          'A traveller on her way back would need it.'
        ),
        ink(
          'أَيَّ الرَّسْمَيْنِ نَحْذِفُ؟',
          'Ayya r-rasmayni naḥdhif?',
          'Which drawing do we remove?',
          'The second girl picks up an eraser.'
        ),
        ink(
          'أَلَا يَكْفِي رَسْمٌ وَاحِدٌ؟',
          'A-lā yakfī rasmun wāḥid?',
          'Would a single drawing do?',
          'She folds one behind the other.'
        ),
        ink(
          'نَحْتَاجُ إِلَى الْآخَرِ عِنْدَ الْعَوْدَةِ.',
          'Naḥtāju ila l-ākhari ʿinda l-ʿawdah.',
          'We’ll need the other on the way back.',
          'You put the eraser away.'
        ),
        ink(
          'نُبْقِيهِمَا لِمَنْ يَأْتِي مِنَ الْجِهَتَيْنِ.',
          'Nubqīhimā li-man yaʾtī mina l-jihatayn.',
          'We’ll keep both for people coming from either side.',
          'You unfold the drawing.'
        ),
        9
      ),
      page(
        'The fold',
        'The storyteller',
        'wadi',
        'Join the routes at the rock and look at the crease where the paper was folded. There’s a whole valley hidden inside it. Give the other girl a line that joins her half of the chart to yours.',
        'What was hidden?',
        line(
          'كَانَ *الْوَادِي دَاخِلَ الطَّيَّةِ.',
          'Kāna l-wādī dākhila ṭ-ṭayyah.',
          'The valley was inside the fold.'
        ),
        ink(
          'هُنَا جُزْءٌ مِنَ الرَّسْمِ لَمْ أَرَهُ.',
          'Hunā juzʾun mina r-rasmi lam arah.',
          'Here’s a piece of the drawing I missed.',
          'You pull open the old fold.'
        ),
        ink(
          'وَجَدْتُ الْوَادِي بَيْنَ الرَّسْمَيْنِ.',
          'Wajadtu l-wādiya bayna r-rasmayn.',
          'I’ve found the valley between the two pictures.',
          'You smooth out the middle.'
        ),
        ink(
          'وَهُنَا يَلْتَقِي طَرِيقَانَا.',
          'Wa-hunā yaltaqī ṭarīqānā.',
          'And here our two roads meet.',
          'The other girl follows your finger.'
        ),
        ink(
          'مِنْ هُنَا نَسِيرُ مَعًا.',
          'Min hunā nasīru maʿā.',
          'From here we walk together.',
          'She lines up the two ends.'
        )
      ),
      page(
        'An empty place',
        'The first girl',
        'jamal',
        'The audience has been watching the map for a long time. Ask them to look at the spot where you stood with the blanket. What has happened to the third traveller?',
        'What is missing now?',
        line(
          'بَقِيَتِ الْحُزْمَةُ وَغَابَ *الْجَمَلُ.',
          'Baqiyati l-ḥuzmatu wa-ghāba l-jamal.',
          'The bundle remained and the camel was gone.'
        ),
        ink(
          'أَيْنَ ثَالِثُنَا؟',
          'Ayna thālithunā?',
          'Where is the third of us?',
          'You turn round twice.'
        ),
        ink(
          'أَرَى مَتَاعَنَا فَأَيْنَ الْجَمَلُ؟',
          'Arā matāʿanā fa-ayna l-jamal?',
          'I see the luggage. Where’s the camel?',
          'You look behind the audience.'
        ),
        ink(
          'كَانَ هُنَا مُنْذُ قَلِيلٍ.',
          'Kāna hunā mundhu qalīl.',
          'It was here a moment ago.',
          'The other girl points to the empty place.'
        ),
        ink(
          'كُنْتُ أَظُنُّهُ خَلْفَكِ.',
          'Kuntu aẓunnuhu khalfak.',
          'I thought it was behind you.',
          'She follows your gaze.'
        ),
        0
      ),
      page(
        'One long step',
        'The other girl',
        'qadam',
        'The second girl spots a track. You have to rule out the two girls’ footprints. Recall the rhythm you used at the start of the play.',
        'Whose track is it?',
        line('هَذَا *أَثَرُ *الْجَمَلِ.', 'Hādhā atharu l-jamal.', 'This is the camel’s track.'),
        ink(
          'لِمَنْ هَذِهِ الْآثَارُ؟',
          'Li-man hādhihi l-āthār?',
          'Whose tracks are these?',
          'The second girl traces an empty space in the sand.'
        ),
        ink(
          'هَلْ هَذَا أَثَرُ خُطْوَتِكِ؟',
          'Hal hādhā atharu khuṭwatik?',
          'Is this your footprint?',
          'She measures it against her own foot.'
        ),
        ink(
          'خُطْوَتُهُ بِخُطْوَتَيْنِ مِنْ خُطُوَاتِنَا.',
          'Khuṭwatuhu bi-khuṭwatayni min khuṭuwātinā.',
          'His step is as long as two of ours.',
          'You take two small steps.'
        ),
        ink(
          'هَذَا لِلْجَمَلِ. اُنْظُرِي إِلَى الْمَسَافَةِ.',
          'Hādhā li-l-jamal. Unẓurī ila l-masāfah.',
          'It’s the camel’s. Look at the distance.',
          'You repeat your long step from the beginning.'
        ),
        1
      ),
      page(
        'An audience of one',
        'The first girl',
        'bir',
        'The tracks end at the well. When the travellers arrive the camel is waiting for them. Give the second girl a reason to keep the map anyway.',
        'Where did the tracks end?',
        line(
          'اِنْتَهَتِ الْآثَارُ *عِنْدَ *الْبِئْرِ.',
          'Intahati l-āthāru ʿinda l-biʾr.',
          'The tracks ended at the well.'
        ),
        ink(
          'سَبَقَنَا إِلَى الْبِئْرِ.',
          'Sabaqanā ila l-biʾr.',
          'It got to the well before us.',
          'You set the load down beside the well.'
        ),
        ink(
          'وَجَدْنَاهُ يَشْرَبُ عِنْدَ الْبِئْرِ.',
          'Wajadnāhu yashrabu ʿinda l-biʾr.',
          'We found it drinking at the well.',
          'You set a bucket down at the camel’s feet.'
        ),
        ink(
          'خُذِي الْخَرِيطَةَ لِلْعَوْدَةِ.',
          'Khudhi l-kharīṭata li-l-ʿawdah.',
          'Keep the map for the return journey.',
          'She hands the map back.'
        ),
        ink(
          'سَنَحْتَاجُ إِلَى الرَّسْمِ إِذَا سَافَرْنَا وَحْدَنَا.',
          'Sa-naḥtāju ila r-rasmi idhā sāfarnā waḥdanā.',
          'We’ll need the drawing if we travel alone.',
          'She tucks it into the blanket.'
        )
      ),
      page(
        'The old question',
        'The storyteller',
        'rawi',
        'The storyteller returns to the side of the story circle and asks who knew the road. You may give the camel the credit or share it. The blanket goes to the next storyteller.',
        'How many travellers reached the well?',
        line(
          'وَصَلَ *الثَّلَاثَةُ إِلَى الْبِئْرِ.',
          'Waṣala th-thalāthatu ila l-biʾr.',
          'All three reached the well.'
        ),
        ink(
          'فَمَنْ عَرَفَ الطَّرِيقَ؟',
          'Fa-man ʿarafa ṭ-ṭarīq?',
          'So who knew the way?',
          'The storyteller asks the circle.'
        ),
        ink(
          'مَنْ كَانَ دَلِيلَكُمَا؟',
          'Man kāna dalīlakumā?',
          'Who was your guide?',
          'She looks back at the two drawings.'
        ),
        ink(
          'الْجَمَلُ. وَلَمْ نَسْأَلْهُ.',
          'Al-jamal. Wa-lam nasʾalh.',
          'The camel. And we never asked it.',
          'You return the folded blanket to its first place.'
        ),
        ink(
          'لِكُلٍّ مِنَّا جُزْءٌ مِنَ الطَّرِيقِ.',
          'Li-kullin minnā juzʾun mina ṭ-ṭarīq.',
          'Each of us had a part of the road.',
          'You pass the blanket to the next pair.'
        )
      ),
    ],
    {
      voices: ['The traveller', 'The storyteller'],
      reverse: [1, 2, 3, 4, 5, 6, 7, 8, 9, 13, 15, 18, 20],
      requires: 'campStoriesPassed',
    }
  ),
  edition(
    'PLA-6',
    'Mountain',
    'If',
    'A mountain comedy in which supper depends on one small word. The audience must decide what the white speck on Salwa’s sleeve is. Prepare both endings and give the last word to somebody in the front row.',
    [
      page(
        'An evening question',
        'Ruba',
        'masa',
        'The first call passes between the mountain houses every evening. Ruba asks and Salwa answers from higher up. This time the answer has an extra question. It concerns supper.',
        'What is the first question about?',
        line('هَلْ *عَادَ *الْجَمِيعُ؟', 'Hal ʿāda l-jamīʿ?', 'Is everyone back?'),
        ink(
          'هَلْ أَنْتُمْ جَمِيعًا فِي الْبَيْتِ؟',
          'Hal antum jamīʿan fi l-bayt?',
          'Are you all home?',
          'Ruba leans out of her window.'
        ),
        ink(
          'يَا أَهْلَ الدَّارِ، هَلْ عُدْتُمْ؟',
          'Yā ahla d-dār, hal ʿudtum?',
          'People of the house, are you back?',
          'She gives the first call of the evening.'
        ),
        ink(
          'نَعَمْ، وَأَيْنَ نَتَعَشَّى؟',
          'Naʿam, wa-ayna nataʿashshā?',
          'Yes. Where shall we have supper?',
          'Salwa leans out of the upper window.'
        ),
        ink(
          'كُلُّنَا هُنَا. وَالْعَشَاءُ أَيْنَ؟',
          'Kullunā hunā. Wa-l-ʿashāʾu ayn?',
          'We’re all here. And where’s supper?',
          'She holds up a large spoon.'
        )
      ),
      page(
        'Two households',
        'Salwa',
        'bayt',
        'Each woman has been told that supper will be at the other house. Let Salwa point down. Ruba points up. Neither has seen what the cook wrote.',
        'Who heard a different answer?',
        line(
          'سَمِعَتْ *رُبَى جَوَابًا آخَرَ.',
          'Samiʿat Rubā jawāban ākhar.',
          'Ruba heard a different answer.'
        ),
        ink(
          'سَنَأْكُلُ عِنْدَكُمْ يَا رُبَى.',
          'Sa-naʾkulu ʿindakum yā Rubā.',
          'We’re eating at your house, Ruba.',
          'Salwa points down to the lower house.'
        ),
        ink(
          'أَلَيْسَ الْعَشَاءُ فِي الْبَيْتِ السُّفْلِيِّ؟',
          'A-laysa l-ʿashāʾu fi l-bayti s-suflī?',
          'Isn’t supper in the lower house?',
          'The spoon points down too.'
        ),
        ink(
          'قَالُوا لِي عِنْدَكُمْ يَا سَلْوَى.',
          'Qālū lī ʿindakum yā Salwā.',
          'They told me it was at yours, Salwa.',
          'Ruba points up.'
        ),
        ink(
          'وَأَنَا سَمِعْتُ أَنَّهُ فِي الْبَيْتِ الْعُلْوِيِّ.',
          'Wa-anā samiʿtu annahu fi l-bayti l-ʿulwī.',
          'I heard it was in the upper house.',
          'She points at the spoon.'
        )
      ),
      page(
        'The long loaf',
        'Ruba',
        'khubz',
        'Ruba has a basket barely long enough for supper’s loaf. Salwa helped the baker make it earlier. Give her a reason to be proud of its length.',
        'What did the baker make for both households?',
        line(
          'صَنَعَ *رَغِيفًا *وَاحِدًا لِلْبَيْتَيْنِ.',
          'Ṣanaʿa raghīfan wāḥidan li-l-baytayn.',
          'He made one loaf for both houses.'
        ),
        ink(
          'هَذَا أَطْوَلُ رَغِيفٍ رَأَيْتُهُ.',
          'Hādhā aṭwalu raghīfin raʾaytuh.',
          'It’s the longest loaf I’ve seen.',
          'Ruba takes the loaf from the basket.'
        ),
        ink(
          'مَنْ صَنَعَ هَذَا الْخُبْزَ الطَّوِيلَ؟',
          'Man ṣanaʿa hādha l-khubza ṭ-ṭawīl?',
          'Who made this long bread?',
          'She reaches out to find its far end.'
        ),
        ink(
          'سَاعَدْتُ الْخَبَّازَ بِهَاتَيْنِ الْيَدَيْنِ.',
          'Sāʿadtu l-khabbāza bi-hātayni l-yadayn.',
          'I helped the baker with these two hands.',
          'Salwa holds out two floury hands.'
        ),
        ink(
          'فِي طَرَفِهِ الْآخَرِ أَثَرُ يَدِي.',
          'Fī ṭarafihi l-ākhari atharu yadī.',
          'My handprint’s at the other end.',
          'She wipes a cuff against her apron.'
        )
      ),
      page(
        'A line for Ruba',
        'Salwa',
        'shart',
        'A folded announcement is tied around the loaf. Salwa asks for the first line. Ruba reads the instruction that sends supper to the lower house only if it snows.',
        'Which word makes this conditional?',
        line(
          '*إِنْ نَزَلَ الثَّلْجُ أَكَلْنَا فِي الْبَيْتِ السُّفْلِيِّ.',
          'In nazala th-thalju akalnā fi l-bayti s-suflī.',
          'If snow falls we eat in the lower house.'
        ),
        ink(
          'اِقْرَئِي أَوَّلَ الْوَرَقَةِ.',
          'Iqraʾī awwala l-waraqah.',
          'Read the top of the note.',
          'Salwa leans over the sill.'
        ),
        ink(
          'مَاذَا كَتَبَ الطَّبَّاخُ عَنِ الثَّلْجِ؟',
          'Mādhā kataba ṭ-ṭabbākhu ʿani th-thalj?',
          'What did the cook write about snow?',
          'She points to the paper round the loaf.'
        ),
        ink(
          'إِنْ تَسَاقَطَ الثَّلْجُ فَالْعَشَاءُ عِنْدَنَا.',
          'In tasāqaṭa th-thalju fa-l-ʿashāʾu ʿindanā.',
          'If it snows supper is here at ours.',
          'Ruba taps the first word twice.'
        ),
        ink(
          'إِنْ نَزَلَ الثَّلْجُ نَأْكُلْ فِي الْبَيْتِ السُّفْلِيِّ.',
          'In nazala th-thalju naʾkul fi l-bayti s-suflī.',
          'If the snow comes we eat in the lower house.',
          'She puts one hand on her own windowsill.'
        )
      ),
      page(
        'A line for Salwa',
        'Ruba',
        'baad',
        'Ruba reads the condition for the upper house too. Salwa completes the sentence. The word meaning “didn’t” changes where both families expect to eat.',
        'What word says it didn’t happen?',
        line(
          'إِنْ *لَمْ يَنْزِلِ الثَّلْجُ أَكَلْنَا فِي الْبَيْتِ الْعُلْوِيِّ.',
          'In lam yanzili th-thalju akalnā fi l-bayti l-ʿulwī.',
          'If the snow doesn’t fall we eat in the upper house.'
        ),
        ink(
          'وَإِنْ لَمْ يَنْزِلِ الثَّلْجُ؟',
          'Wa-in lam yanzili th-thalj?',
          'And if it doesn’t snow?',
          'Ruba points to a second line.'
        ),
        ink(
          'هُنَا يَقُولُ «وَإِنْ لَمْ يَنْزِلْ».',
          'Hunā yaqūlu “wa-in lam yanzil”.',
          'Here he says “and if it doesn’t fall”.',
          'She waits for Salwa to finish it.'
        ),
        ink(
          'فَتَأْتُونَ إِلَيْنَا.',
          'Fa-taʾtūna ilaynā.',
          'Then you come to ours.',
          'Salwa waves everyone up.'
        ),
        ink(
          'فَالْعَشَاءُ فِي الْبَيْتِ الْعُلْوِيِّ.',
          'Fa-l-ʿashāʾu fi l-bayti l-ʿulwī.',
          'Then supper’s in the upper house.',
          'She sets out an imaginary table.'
        )
      ),
      page(
        'Tell the people above',
        'Salwa',
        'khabar',
        'The upper neighbours ask for news. Have Salwa start to repeat only half the instruction. Ruba interrupts her before the message can travel without its first word.',
        'What did Salwa leave out?',
        line(
          'نَسِيتُ *أَدَاةَ *الشَّرْطِ.',
          'Nasītu adāta sh-sharṭ.',
          'I forgot the conditional particle.'
        ),
        ink(
          'الْعَشَاءُ تَحْتَكُمْ يَا جِيرَانُ!',
          'Al-ʿashāʾu taḥtakum yā jīrān!',
          'Supper’s below you, neighbours!',
          'Salwa calls towards the higher terrace.'
        ),
        ink(
          'سَنَأْكُلُ جَمِيعًا فِي بَيْتِ رُبَى!',
          'Sa-naʾkulu jamīʿan fī bayti Rubā!',
          'We’ll all be eating at Ruba’s!',
          'She makes a wide welcoming gesture.'
        ),
        ink(
          'اِنْتَظِرِي، أَيْنَ «إِنْ»؟',
          'Intaẓirī, ayna “in”?',
          'Wait, where’s “if”?',
          'Ruba catches the missing word in her hand.'
        ),
        ink(
          'تَرَكْتِ أَهَمَّ كَلِمَةٍ.',
          'Tarakti ahamma kalimah.',
          'You left out the most important word.',
          'She calls up just as quickly.'
        ),
        3
      ),
      page(
        'Three ropes',
        'Salwa',
        'habl',
        'At the weather desk there are three cords, one for yes, one for no and one for perhaps. Salwa asks which is the oldest. Ruba knows which is worn but cannot tell how old it is.',
        'Which answer is most worn?',
        line(
          'حَبْلُ *«رُبَّمَا» أَكْثَرُهَا بِلًى.',
          'Ḥablu “rubbamā” aktharuhā bilā.',
          'The “perhaps” cord is the most worn.'
        ),
        ink(
          'أَيُّ الْحِبَالِ أَقْدَمُ؟',
          'Ayyu l-ḥibāli aqdam?',
          'Which rope is oldest?',
          'Salwa holds up three lengths of thread.'
        ),
        ink(
          'أَتَعْرِفِينَ عُمْرَ هَذَا الْحَبْلِ؟',
          'A-taʿrifīna ʿumra hādha l-ḥabl?',
          'Do you know how old this rope is?',
          'She picks the most worn one.'
        ),
        ink(
          'لَا أَعْرِفُ عُمْرَهُ، لَكِنَّنَا نَجْذِبُهُ كَثِيرًا.',
          'Lā aʿrifu ʿumrah, lākinnanā najdhibuhu kathīrā.',
          'I don’t know its age, but we pull it a lot.',
          'Ruba slides her fingers down a frayed end.'
        ),
        ink(
          'أَعْرِفُ أَنَّ هَذَا حَبْلُ «رُبَّمَا».',
          'Aʿrifu anna hādhā ḥablu “rubbamā”.',
          'I know this is the “perhaps” rope.',
          'She shows the audience the missing fibres.'
        )
      ),
      page(
        'Perhaps for supper',
        'Ruba',
        'ihtimal',
        'Now let Ruba call the weather forecast. Salwa tries to imagine feeding two households a bowl of “perhaps”. She will need the big spoon again.',
        'What kind of answer does the desk have?',
        line(
          'الْجَوَابُ *غَيْرُ *مُؤَكَّدٍ.',
          'Al-jawābu ghayru muʾakkad.',
          'The answer is uncertain.'
        ),
        ink(
          'رُبَّمَا يَتَسَاقَطُ الثَّلْجُ مَسَاءً.',
          'Rubbamā yatasāqaṭu th-thalju masāʾā.',
          'It may snow this evening.',
          'Ruba tugs the worn cord once.'
        ),
        ink(
          'يَحْتَمِلُ أَنْ يَنْزِلَ الثَّلْجُ.',
          'Yaḥtamilu an yanzila th-thalj.',
          'There’s a chance the snow will come.',
          'She gives a cautious nod.'
        ),
        ink(
          'وَكَمْ مِلْعَقَةً مِنْ «رُبَّمَا» تَكْفِي لَنَا؟',
          'Wa-kam milʿaqatan min “rubbamā” takfī lanā?',
          'How many spoonfuls of “perhaps” will be enough for us?',
          'Salwa stirs an empty pot.'
        ),
        ink(
          'هَلْ نَأْكُلُ الِاحْتِمَالَ مَعَ الْخُبْزِ؟',
          'Hal naʾkulu l-iḥtimāla maʿa l-khubz?',
          'Shall we eat that possibility with bread?',
          'She dips the bread into nothing.'
        )
      ),
      page(
        'A fleck of white',
        'Ruba',
        'color_white',
        'Give Ruba the first discovery. A tiny patch of white on Salwa’s sleeve. Salwa must be absolutely certain of the colour and quite unable to say what it is.',
        'Where has the white spot appeared?',
        line(
          'عَلَى *كُمِّ سَلْوَى بُقْعَةٌ بَيْضَاءُ.',
          'ʿAlā kummi Salwā buqʿatun bayḍāʾ.',
          'There’s a white spot on Salwa’s sleeve.'
        ),
        ink(
          'مَا هَذَا الْبَيَاضُ عَلَى كُمِّكِ؟',
          'Mā hādha l-bayāḍu ʿalā kummik?',
          'What’s this white on your sleeve?',
          'Ruba waves the sleeve towards the light.'
        ),
        ink(
          'أَرَى شَيْئًا أَبْيَضَ عَلَى ثَوْبِكِ.',
          'Arā shayʾan abyaḍa ʿalā thawbik.',
          'I can see something white on your clothes.',
          'She narrows the space between two fingers.'
        ),
        ink(
          'أَبْيَضُ، نَعَمْ. وَلَكِنْ مَا هُوَ؟',
          'Abyaḍu, naʿam. Wa-lākin mā huwa?',
          'White, yes. But what is it?',
          'Salwa peers down at her sleeve.'
        ),
        ink(
          'أَعْرِفُ لَوْنَهُ فَقَطْ.',
          'Aʿrifu lawnahu faqaṭ.',
          'All I know is the colour.',
          'She shields the tiny spot with her palm.'
        )
      ),
      page(
        'One good reason',
        'Salwa',
        'tahin',
        'Salwa remembers being at the oven. Ruba remembers seeing her outside earlier. Give each explanation one line of evidence. Neither actor can announce an answer yet.',
        'Where was Salwa before she came here?',
        line(
          'خَرَجْتُ مِنَ *الْمَخْبَزِ.',
          'Kharajtu mina l-makhbaz.',
          'I came out of the bakery.'
        ),
        ink(
          'لَعَلَّهُ دَقِيقٌ مِنَ الْفُرْنِ.',
          'Laʿallahu daqīqun mina l-furn.',
          'It might be flour from the bakery.',
          'Salwa gestures towards her handprint.'
        ),
        ink(
          'خَبَزْتُ وَأَنَا أَلْبَسُ هَذَا الثَّوْبَ.',
          'Khabaztu wa-anā albasu hādha th-thawb.',
          'I was wearing this when I baked.',
          'She remembers how she reached over the table.'
        ),
        ink(
          'ثُمَّ وَقَفْتِ فِي الْخَارِجِ.',
          'Thumma waqafti fi l-khārij.',
          'Then you stood outside.',
          'Ruba opens the window a little wider.'
        ),
        ink(
          'وَرَأَيْتُكِ تَرْفَعِينَ يَدَكِ إِلَى السَّمَاءِ.',
          'Wa-raʾaytuki tarfaʿīna yadaki ila s-samāʾ.',
          'And I saw you raise your hand to the sky.',
          'She copies the gesture.'
        ),
        2
      ),
      page(
        'One more witness',
        'Ruba',
        'shahid',
        "Ruba asks what the upstairs neighbour can see. Only a white mark on the cuff. Give the neighbour's words to Salwa to repeat precisely.",
        'Who sees the same thing?',
        line(
          'تَرَى *جَارَتِي الْبُقْعَةَ نَفْسَهَا.',
          'Tarā jāratī l-buqʿata nafsahā.',
          'My neighbour sees the same spot.'
        ),
        ink(
          'وَمَاذَا تَقُولُ جَارَتُكِ؟',
          'Wa-mādhā taqūlu jāratuk?',
          'What does your neighbour say?',
          'Ruba calls past Salwa’s shoulder.'
        ),
        ink(
          'هَلْ رَأَتْهَا جَارَتُكِ أَيْضًا؟',
          'Hal raʾathā jāratuki ayḍā?',
          'Has your neighbour seen it too?',
          'She draws another window in the air.'
        ),
        ink(
          'قَالَتْ لِي إِنَّهَا بَيْضَاءُ.',
          'Qālat lī innahā bayḍāʾ.',
          'She told me it’s white.',
          'Salwa repeats the neighbour with great care.'
        ),
        ink(
          'تَقُولُ إِنَّ عَلَى كُمِّي بُقْعَةً.',
          'Taqūlu inna ʿalā kummī buqʿah.',
          'She says there’s a spot on my sleeve.',
          'She brings the sleeve back into view.'
        )
      ),
      page(
        'A drop of water',
        'Ruba',
        'dhawaban',
        'Ruba suggests testing the snow by waiting for a drop to fall. Salwa remembers how long they have already waited. She uses her spoon to catch a drop that never quite comes.',
        'What would happen to the snow?',
        line('سَيَذُوبُ *الثَّلْجُ.', 'Sa-yadhūbu th-thalj.', 'The snow will melt.'),
        ink(
          'إِنْ كَانَ ثَلْجًا فَسَيَذُوبُ.',
          'In kāna thaljan fa-sa-yadhūb.',
          'If it’s snow it will melt.',
          'Ruba looks for a drop.'
        ),
        ink(
          'لِنَنْتَظِرْ حَتَّى نَرَى قَطْرَةً.',
          'Li-nantaẓir ḥattā narā qaṭrah.',
          'Let’s wait till we see a drop.',
          'She holds out her hand.'
        ),
        ink(
          'اِنْتَظَرْنَا طَوِيلًا يَا رُبَى.',
          'Intaẓarnā ṭawīlan yā Rubā.',
          'We’ve waited so long, Ruba.',
          'Salwa yawns over her spoon.'
        ),
        ink(
          'سَيَبْرُدُ الْعَشَاءُ أَوَّلًا.',
          'Sa-yabrudu l-ʿashāʾu awwalā.',
          'Supper will get cold first.',
          'She moves her spoon closer.'
        )
      ),
      page(
        'The wrong drop',
        'Salwa',
        'balal',
        'A drop lands squarely in the spoon. Salwa announces the result. Ruba points at the wet windowsill above them where a cloth hangs out to dry.',
        'Where has the water come from?',
        line(
          'تَقَاطَرَ الْمَاءُ مِنَ *الْقِمَاشِ.',
          'Taqāṭara l-māʾu mina l-qimāsh.',
          'Water dripped from the cloth.'
        ),
        ink(
          'هَذِهِ قَطْرَةٌ فِي مِلْعَقَتِي!',
          'Hādhihi qaṭratun fī milʿaqatī!',
          'Here’s a drop in my spoon!',
          'Salwa turns the spoon towards the audience.'
        ),
        ink(
          'ذَابَ الثَّلْجُ أَخِيرًا!',
          'Dhāba th-thalju akhīrā!',
          'The snow has melted at last!',
          'She points down towards supper.'
        ),
        ink(
          'وَفَوْقَكِ مَنْشَفَةٌ مُبْتَلَّةٌ.',
          'Wa-fawqaki minshafatun mubtallah.',
          'And above you there’s a wet towel.',
          'Ruba catches a second drop.'
        ),
        ink(
          'اُنْظُرِي إِلَى الْمَاءِ عَلَى النَّافِذَةِ.',
          'Unẓurī ila l-māʾi ʿala n-nāfidhah.',
          'Look at the water on the window.',
          'She wrings out the cloth.'
        )
      ),
      page(
        'A different question',
        'Ruba',
        'dalil',
        'Give the front row one fact both households accept. Then let Salwa ask the question that still needs an answer.',
        'What do both households agree on?',
        line('نَتَّفِقُ عَلَى *لَوْنِهَا.', 'Nattafiqu ʿalā lawniha.', 'We agree on its colour.'),
        ink(
          'كُلُّنَا رَأَيْنَا بُقْعَةً بَيْضَاءَ.',
          'Kullunā raʾaynā buqʿatan bayḍāʾ.',
          'We all saw a white spot.',
          'Ruba circles the spot with her finger.'
        ),
        ink(
          'لَا خِلَافَ عَلَى الْبَيَاضِ.',
          'Lā khilāfa ʿala l-bayāḍ.',
          'We all agree about the whiteness.',
          'She waits for nods.'
        ),
        ink(
          'أَثَلْجٌ هَذَا أَمْ دَقِيقٌ؟',
          'A-thaljun hādhā am daqīq?',
          'Is this snow or flour?',
          'Salwa turns to the front row.'
        ),
        ink(
          'وَمِنْ أَيْنَ جَاءَ هَذَا الْبَيَاضُ؟',
          'Wa-min ayna jāʾa hādha l-bayāḍ?',
          'And where did that white come from?',
          'She spreads out her sleeve.'
        ),
        8
      ),
      page(
        'Two tables',
        'Salwa',
        'maida',
        'Salwa and Ruba lay a place at each end of the stage. Repeat the two possibilities in the reverse order from the written note. The audience will need both.',
        'Which condition brings the meal upstairs?',
        line(
          '*إِنْ *كَانَ *دَقِيقًا أَكَلْنَا فَوْقَ.',
          'In kāna daqīqan akalnā fawq.',
          'If it’s flour we eat upstairs.'
        ),
        ink(
          'إِنْ كَانَ دَقِيقًا فَمَائِدَتِي جَاهِزَةٌ.',
          'In kāna daqīqan fa-māʾidatī jāhizah.',
          'If it’s flour my table is ready.',
          'Salwa lays a place upstairs.'
        ),
        ink(
          'مَعَ الدَّقِيقِ نَصْعَدُ جَمِيعًا.',
          'Maʿa d-daqīqi naṣʿadu jamīʿā.',
          'With flour we all go up.',
          'She leads a procession of plates up the hill.'
        ),
        ink(
          'وَإِنْ كَانَ ثَلْجًا فَمَائِدَتِي هُنَا.',
          'Wa-in kāna thaljan fa-māʾidatī hunā.',
          'If it’s snow my table’s here.',
          'Ruba lays a place downstairs.'
        ),
        ink(
          'وَمَعَ الثَّلْجِ نَنْزِلُ كُلُّنَا.',
          'Wa-maʿa th-thalji nanzilu kullunā.',
          'With snow we all come down.',
          'She sets out the other plates.'
        ),
        4
      ),
      page(
        'A chance to answer',
        'Ruba',
        'ikhtiyar',
        'Give the audience the next line. Ruba can invite the whole room or one row. Have Salwa spare them a third possibility. Rehearse both endings before you give them the choice.',
        'Who makes the decision?',
        line(
          'يَخْتَارُ *الْجُمْهُورُ نِهَايَةَ الْمَسْرَحِيَّةِ.',
          'Yakhtāru l-jumhūru nihāyata l-masraḥiyyah.',
          'The audience chooses the end of the play.'
        ),
        ink(
          'الْآنَ نَسْأَلُكُمْ جَمِيعًا.',
          'Al-āna nasʾalukum jamīʿā.',
          'Now we’re asking all of you.',
          'Ruba holds her hand out to the hall.'
        ),
        ink(
          'مَا رَأْيُ الصَّفِّ الْأَوَّلِ؟',
          'Mā raʾyu ṣ-ṣaffi l-awwal?',
          'What does the front row think?',
          'She kneels by the first bench.'
        ),
        ink(
          'اِخْتَارُوا وَاحِدًا مِنَ الِاثْنَيْنِ.',
          'Ikhtārū wāḥidan mina l-ithnayn.',
          'Choose one of the two.',
          'Salwa hides the middle cord.'
        ),
        ink(
          'أَرْجُوكُمْ، لَا تَقُولُوا «رُبَّمَا»!',
          'Arjūkum, lā taqūlū “rubbamā”!',
          'Please don’t say “perhaps”!',
          'She puts the spoon over her ear.'
        )
      ),
      page(
        'Snow · The guests arrive',
        'Salwa',
        'thalj',
        'Write the first possible ending. The audience has chosen snow. Salwa comes down the steps. Ruba counts the family into the lower house. The baker brought the bread but nobody has seen the cook.',
        'Where will the families sit?',
        line('نَجْلِسُ فِي *بَيْتِ *رُبَى.', 'Najlisu fī bayti Rubā.', 'We sit in Ruba’s house.'),
        ink(
          'ثَلْجٌ! هَا نَحْنُ نَازِلُونَ.',
          'Thalj! Hā naḥnu nāzilūn.',
          'Snow! Here we come down.',
          'Salwa carries the spoon down the steps.'
        ),
        ink(
          'نَزَلَ الثَّلْجُ وَنَزَلْنَا مَعَهُ.',
          'Nazala th-thalju wa-nazalnā maʿah.',
          'The snow came down and we came down with it.',
          'She follows the path of a flake.'
        ),
        ink(
          'أَهْلًا بِكُمْ! أَيْنَ الطَّبَّاخُ؟',
          'Ahlan bikum! Ayna ṭ-ṭabbākh?',
          'Welcome! Where’s the cook?',
          'Ruba looks behind the last guest.'
        ),
        ink(
          'بَقِيَ مَقْعَدُ الطَّبَّاخِ فَارِغًا.',
          'Baqiya maqʿadu ṭ-ṭabbākhi fārighā.',
          'The cook’s seat is still empty.',
          'She taps the last chair.'
        ),
        3
      ),
      page(
        'Snow · Halfway down',
        'Ruba',
        'satr',
        'The cook is halfway down the hill, waiting for somebody to read him the answer. Ruba points out where he’s standing. Salwa gives him an instruction with no conditions attached.',
        'What does the cook still need?',
        line('يَنْتَظِرُ *الْجَوَابَ.', 'Yantaẓiru l-jawāb.', 'He’s waiting for the answer.'),
        ink(
          'وَقَفَ فِي مُنْتَصَفِ الطَّرِيقِ.',
          'Waqafa fī muntaṣafi ṭ-ṭarīq.',
          'He’s stopped halfway along the road.',
          'Ruba points up the hill.'
        ),
        ink(
          'هُوَ هُنَاكَ بَيْنَ الْبَيْتَيْنِ.',
          'Huwa hunāka bayna l-baytayn.',
          'There he is between the two houses.',
          'She waves a piece of bread at him.'
        ),
        ink(
          'اِنْزِلْ يَا طَبَّاخُ، بِلَا شَرْطٍ!',
          'Inzil yā ṭabbākh, bi-lā sharṭ!',
          'Come down, cook, unconditionally!',
          'Salwa pulls the yes cord with both hands.'
        ),
        ink(
          'تَعَالَ إِلَيْنَا وَاتْرُكْ «إِنْ» هُنَاكَ!',
          'Taʿāl ilaynā wa-truk “in” hunāk!',
          'Come here and leave “if” up there!',
          'She puts the cook’s note under his plate.'
        )
      ),
      page(
        'Flour · A climb',
        'Ruba',
        'suud',
        'Rewind to the audience and take the flour ending instead. Ruba brings the bread upstairs and discovers why the basket would never quite close. She is still outside when the loaf reaches Salwa.',
        'What reached the table first?',
        line(
          'سَبَقَنِي *الرَّغِيفُ إِلَى الْمَائِدَةِ.',
          'Sabaqanī r-raghīfu ila l-māʾidah.',
          'The loaf beat me to the table.'
        ),
        ink(
          'دَقِيقٌ! اِفْتَحِي الْبَابَ يَا سَلْوَى.',
          'Daqīq! Iftaḥī l-bāba yā Salwā.',
          'Flour! Open the door, Salwa.',
          'Ruba starts up the steps with the long loaf.'
        ),
        ink(
          'صَعِدْنَا وَمَعَنَا خُبْزُكِ الطَّوِيلُ.',
          'Ṣaʿidnā wa-maʿanā khubzuki ṭ-ṭawīl.',
          'We’ve come up with your long bread.',
          'She lifts the basket with both hands.'
        ),
        ink(
          'دَخَلَ أَوَّلُهُ قَبْلَكِ.',
          'Dakhala awwaluhu qablik.',
          'The front end got in before you.',
          'Salwa sits the loaf in a chair.'
        ),
        ink(
          'هَا هُوَ رَأْسُ الرَّغِيفِ عِنْدِي.',
          'Hā huwa raʾsu r-raghīfi ʿindī.',
          'This end of the loaf is here with me.',
          'She lays one end on the table.'
        ),
        2
      ),
      page(
        'Flour · At both tables',
        'Salwa',
        'taqsim',
        'Salwa finds the baker’s handprint. Her own is at the other end, all the way down the hill. Ruba has a very practical solution to tomorrow’s supper. Leave the loaf stretched between the houses.',
        'What will the families share?',
        line('نَقْتَسِمُ *رَغِيفًا *وَاحِدًا.', 'Naqtasimu raghīfan wāḥidā.', 'We share one loaf.'),
        ink(
          'وَأَيْنَ طَرَفُهُ الْآخَرُ؟',
          'Wa-ayna ṭarafuhu l-ākhar?',
          'And where’s the other end?',
          'Salwa looks for the print of her hand.'
        ),
        ink(
          'أَرَى يَدَ الْخَبَّازِ فَقَطْ.',
          'Arā yada l-khabbāzi faqaṭ.',
          'I can only see the baker’s hand.',
          'She compares her palm to the print.'
        ),
        ink(
          'طَرَفُهُ عِنْدَنَا. غَدًا نَأْكُلُ فِي الْبَيْتَيْنِ!',
          'Ṭarafuhu ʿindanā. Ghadan naʾkulu fi l-baytayn!',
          'The end’s at ours. Tomorrow we eat at both houses!',
          'Ruba runs down the steps to her end.'
        ),
        ink(
          'فِي بَيْتِنَا نِصْفُ الرَّغِيفِ وَعَشَاءُ الْغَدِ!',
          'Fī baytinā niṣfu r-raghīfi wa-ʿashāʾu l-ghad!',
          'At ours there’s half the loaf and tomorrow’s supper!',
          'She sits down to her half.'
        )
      ),
    ],
    {
      voices: ['Ruba', 'Salwa'],
      reverse: [2, 4, 6, 7, 10, 13, 15, 17, 20],
      requires: 'mountainPassPassed',
      fork: true,
    }
  ),
  edition(
    'PLA-7',
    'Coast',
    'The ship that came in last night',
    'Eight witnesses are absolutely certain about last night’s arrival. The two actors change jobs every five scenes. A green lamp travels from an oven to a boat, a child’s shelf and the columns of a newspaper. At least, that is what the witnesses say.',
    [
      page(
        'The night shift',
        'The baker',
        'safina',
        'The night baker starts with a fact about a ship. The watchman starts with a different fact. Each man confidently points to the same empty patch of sea.',
        'When did the baker see the ship?',
        line(
          'رَأَيْتُ السَّفِينَةَ *لَيْلَةَ *أَمْسِ.',
          'Raʾaytu s-safīnata laylata ams.',
          'I saw the ship last night.'
        ),
        ink(
          'دَخَلَتِ السَّفِينَةُ وَأَنَا أَخْبِزُ.',
          'Dakhalati s-safīnatu wa-anā akhbiz.',
          'The ship came in while I was baking.',
          'The baker wipes both hands on his apron.'
        ),
        ink(
          'وَصَلَتْ لَيْلًا. رَأَيْتُهَا بِنَفْسِي.',
          'Waṣalat laylā. Raʾaytuhā bi-nafsī.',
          'She arrived at night. I saw her myself.',
          'He looks out through a high window.'
        ),
        ink(
          'وَأَنَا كُنْتُ هُنَاكَ مُنْذُ الْعَصْرِ.',
          'Wa-anā kuntu hunāka mundhu l-ʿaṣr.',
          'I’d been there since afternoon.',
          'The watchman steps into the circle of light.'
        ),
        ink(
          'شَاهَدْتُ الْمَدْخَلَ طُولَ اللَّيْلِ.',
          'Shāhadtu l-madkhala ṭūla l-layl.',
          'I watched the entrance all night.',
          'He marks the harbour mouth with both boots.'
        )
      ),
      page(
        'A lamp',
        'The watchman',
        'misbah',
        'The watchman makes a sweeping claim. The baker remembers exactly what was shining, right down to its colour. They are delighted to have found each other.',
        'Who reports a light?',
        line(
          'يَذْكُرُ *الْخَبَّازُ ضَوْءًا أَخْضَرَ.',
          'Yadhkuru l-khabbāzu ḍawʾan akhḍar.',
          'The baker remembers a green light.'
        ),
        ink(
          'لَمْ يَكُنْ عَلَيْهَا مِصْبَاحٌ.',
          'Lam yakun ʿalayhā miṣbāḥ.',
          'There wasn’t a lamp on her.',
          'The watchman puts out an imaginary flame.'
        ),
        ink(
          'دَخَلَتْ فِي ظَلَامٍ تَامٍّ.',
          'Dakhalat fī ẓalāmin tāmm.',
          'She arrived in total darkness.',
          'He shades the whole quay with his arm.'
        ),
        ink(
          'بَلْ كَانَ عَلَيْهَا مِصْبَاحٌ أَخْضَرُ!',
          'Bal kāna ʿalayhā miṣbāḥun akhḍar!',
          'But she had a green lamp!',
          'The baker holds up one finger.'
        ),
        ink(
          'أَمَّا أَنَا فَرَأَيْتُ ضَوْءَهَا الْأَخْضَرَ.',
          'Ammā anā fa-raʾaytu ḍawʾahā l-akhḍar.',
          'Well, I saw her green light.',
          'He draws it in the air.'
        )
      ),
      page(
        'Their positions',
        'The watchman',
        'rasif',
        'Fix the watchman’s position at the far end of the quay. The baker’s position is in the high window. Which of them can see the other’s feet?',
        'Where is the watchman standing?',
        line(
          'أَقِفُ عِنْدَ *طَرَفِ *الرَّصِيفِ.',
          'Aqifu ʿinda ṭarafi r-raṣīf.',
          'I stand at the end of the quay.'
        ),
        ink(
          'وَقَفْتُ حَيْثُ يَنْتَهِي الرَّصِيفُ.',
          'Waqaftu ḥaythu yantahī r-raṣīf.',
          'I stood where the quay ends.',
          'The watchman stops at the edge of the stage.'
        ),
        ink(
          'رَأَيْتُهَا مِنَ الْعَمُودِ الْأَخِيرِ.',
          'Raʾaytuhā mina l-ʿamūdi l-akhīr.',
          'I saw her from the last post.',
          'He leans on a broom.'
        ),
        ink(
          'وَأَنَا كُنْتُ فَوْقَكَ بِطَابِقَيْنِ.',
          'Wa-anā kuntu fawqaka bi-ṭābiqayn.',
          'I was two floors above you.',
          'The baker holds the window over the other man.'
        ),
        ink(
          'رَأَيْتُ حِذَاءَكَ مِنْ نَافِذَتِي.',
          'Raʾaytu ḥidhāʾaka min nāfidhatī.',
          'I saw your shoes from my window.',
          'He points at two dusty boots.'
        )
      ),
      page(
        'A pane of glass',
        'The baker',
        'inikas',
        'The baker describes the green glass in his window. The watchman asks him to open it again. Leave what they might have seen through clear air unstated.',
        'What is green this time?',
        line(
          '*زُجَاجُ *النَّافِذَةِ أَخْضَرُ.',
          'Zujāju n-nāfidhati akhḍar.',
          'The window glass is green.'
        ),
        ink(
          'وَلِنَافِذَتِي زُجَاجٌ أَخْضَرُ جَمِيلٌ.',
          'Wa-li-nāfidhatī zujājun akhḍaru jamīl.',
          'My window has lovely green glass.',
          'The baker polishes the pane.'
        ),
        ink(
          'كَانَ اللَّوْنُ مِثْلَ لَوْنِ زُجَاجِي.',
          'Kāna l-lawnu mithla lawni zujājī.',
          'It was the same colour as my glass.',
          'He admires the view through it.'
        ),
        ink(
          'اِفْتَحِ النَّافِذَةَ وَصِفْ لِي الْمِينَاءَ.',
          'Iftaḥi n-nāfidhata wa-ṣif lī l-mīnāʾ.',
          'Open the window and describe the harbour to me.',
          'The watchman waits below.'
        ),
        ink(
          'وَإِذَا فَتَحْتَهَا، مَاذَا تَرَى؟',
          'Wa-idhā fataḥtahā, mādhā tarā?',
          'And if you open it, what do you see?',
          'He puts two fingers on the catch.'
        ),
        1
      ),
      page(
        'A very good name',
        'The baker',
        'ism',
        'The ship is gone by daylight. Let both men send us to a witness called Adil. One points to the water. One points to the post office.',
        'Who can say more?',
        line(
          'عِنْدَ *عَادِلٍ خَبَرٌ آخَرُ.',
          'ʿInda ʿĀdilin khabarun ākhar.',
          'Adil has more news.'
        ),
        ink(
          'اِسْأَلْ عَادِلًا، فَهُوَ بَحَّارٌ.',
          'Isʾal ʿĀdilan, fa-huwa baḥḥār.',
          'Ask Adil. He’s a sailor.',
          'The baker waves towards the sea.'
        ),
        ink(
          'كَانَ عَادِلٌ عَلَى ظَهْرِ قَارِبِهِ.',
          'Kāna ʿĀdilun ʿalā ẓahri qāribih.',
          'Adil was on his little boat.',
          'He turns his apron into a sail.'
        ),
        ink(
          'عَادِلٌ؟ كَانَ يَحْمِلُ الرَّسَائِلَ!',
          'ʿĀdil? Kāna yaḥmilu r-rasāʾil!',
          'Adil? He was carrying letters!',
          'The watchman points inland.'
        ),
        ink(
          'أَعْرِفُ عَادِلًا مُوَزِّعَ الْبَرِيدِ.',
          'Aʿrifu ʿĀdilan muwazziʿa l-barīd.',
          'I know Adil the postman.',
          'He takes up a satchel.'
        )
      ),
      page(
        'The first Adil',
        'Adil at sea',
        'bahhar',
        'The apron is a sail and the satchel is full of post. The men hear their name called from the back row. Each steps forward even as the other takes a bow.',
        'How many men answer?',
        line('يُجِيبُ *رَجُلَانِ مَعًا.', 'Yujību rajulāni maʿā.', 'Two men answer together.'),
        ink(
          'أَنَا عَادِلٌ، صَاحِبُ الْقَارِبِ.',
          'Anā ʿĀdil, ṣāḥibu l-qārib.',
          'I’m Adil, the man with the boat.',
          'The sailor takes his bow.'
        ),
        ink(
          'طَلَبْتُمْ عَادِلًا فَجِئْتُ مِنَ الْبَحْرِ.',
          'Ṭalabtum ʿĀdilan fa-jiʾtu mina l-baḥr.',
          'You asked for Adil, so I came from the sea.',
          'He plants his sail in the stage floor.'
        ),
        ink(
          'وَأَنَا عَادِلٌ، صَاحِبُ الرَّسَائِلِ.',
          'Wa-anā ʿĀdil, ṣāḥibu r-rasāʾil.',
          'I’m Adil too, the one with the letters.',
          'The postman produces an envelope.'
        ),
        ink(
          'وَجِئْتُ أَنَا أَيْضًا. هَذَا اسْمِي.',
          'Wa-jiʾtu anā ayḍā. Hādhā smī.',
          'And I came too. That’s my name.',
          'He points to his badge.'
        )
      ),
      page(
        'A delivery',
        'Adil with the letters',
        'risala',
        'One envelope is for Adil. Which one? The postman knows the exact words of the address. The sailor feels sure his name ought to settle the matter.',
        'Whose name was on the envelope?',
        line(
          'كَتَبُوا *عَادِلًا عَلَى الظَّرْفِ.',
          'Katabū ʿĀdilan ʿala ẓ-ẓarf.',
          'They wrote Adil on the envelope.'
        ),
        ink(
          'مَعِي رِسَالَةٌ إِلَى عَادِلٍ.',
          'Maʿī risālatun ilā ʿĀdil.',
          'I have a letter for Adil.',
          'The postman takes out an envelope.'
        ),
        ink(
          'عَلَى الظَّرْفِ اِسْمٌ وَاحِدٌ، عَادِلٌ.',
          'ʿAla ẓ-ẓarfi smun wāḥid, ʿĀdil.',
          'One name on the envelope, Adil.',
          'He shows the blank space beneath it.'
        ),
        ink(
          'مُمْتَازٌ، أَعْطِنِيهَا.',
          'Mumtāz, aʿṭinīhā.',
          'Excellent. Give it to me.',
          'The sailor puts out his hand.'
        ),
        ink(
          'حَسَنًا، لَقَدْ وَجَدْتَنِي.',
          'Ḥasanā, laqad wajadtanī.',
          'Good. You’ve found me.',
          'He takes another bow.'
        ),
        4
      ),
      page(
        'The address',
        'Adil at sea',
        'mawdi',
        'The sailor notices a little boat drawn in the corner. Give the postman a reason to doubt this apparently conclusive evidence. He watches the ship from shore every night.',
        'Who drew the boat?',
        line(
          'رَسَمَ *مُوَزِّعُ *الْبَرِيدِ قَارِبًا.',
          'Rasama muwazziʿu l-barīdi qāribā.',
          'The postman drew a boat.'
        ),
        ink(
          'وَهَذَا رَسْمُ قَارِبٍ صَغِيرٍ!',
          'Wa-hādhā rasmu qāribin ṣaghīr!',
          'And there’s a picture of a little boat!',
          'The sailor points to the corner.'
        ),
        ink(
          'أَلَيْسَ هَذَا الْقَارِبُ دَلِيلًا؟',
          'A-laysa hādha l-qāribu dalīlā?',
          'Isn’t this boat evidence?',
          'He makes the sail match the picture.'
        ),
        ink(
          'رَسَمْتُهُ أَنَا وَأَنَا أَنْتَظِرُ.',
          'Rasamtuhu anā wa-anā antaẓir.',
          'I drew it myself while I waited.',
          'The postman pulls a pencil from his pocket.'
        ),
        ink(
          'هَذَا مِنْ رَسْمِي، وَأَنَا عَلَى الْبَرِّ.',
          'Hādhā min rasmī, wa-anā ʿala l-barr.',
          'That’s my drawing. I was on shore.',
          'He adds a second wave beneath the boat.'
        )
      ),
      page(
        'What was moving',
        'Adil with the letters',
        'mawj',
        'The postman points at the dipping green light of the ship. The sailor describes the rising and falling of a small boat. They make opposing gestures at exactly the same speed.',
        'What went up and down according to the postman?',
        line(
          'اِرْتَفَعَ *الضَّوْءُ وَانْخَفَضَ.',
          'Irtafaʿa ḍ-ḍawʾu wa-nkhafaḍ.',
          'The light went up and down.'
        ),
        ink(
          'رَأَيْتُ الْمِصْبَاحَ يَهْبِطُ ثُمَّ يَعْلُو.',
          'Raʾaytu l-miṣbāḥa yahbiṭu thumma yaʿlū.',
          'I saw the lamp dip and rise.',
          'The postman uses his pencil as a lamp.'
        ),
        ink(
          'كَانَ الضَّوْءُ يَرْتَفِعُ مَعَ الْمَوْجِ.',
          'Kāna ḍ-ḍawʾu yartafiʿu maʿa l-mawj.',
          'The light rose with the waves.',
          'He makes his pencil ride a swell.'
        ),
        ink(
          'وَكَانَ قَارِبِي يَعْلُو ثُمَّ يَهْبِطُ.',
          'Wa-kāna qāribī yaʿlū thumma yahbiṭ.',
          'And my boat was rising and dipping.',
          'The sailor rocks the apron the other way.'
        ),
        ink(
          'أَمَّا أَنَا فَكُنْتُ أَرْتَفِعُ وَأَنْخَفِضُ.',
          'Ammā anā fa-kuntu artafiʿu wa-ankhafiḍ.',
          'As for me, I was going up and down.',
          'He rocks on his heels.'
        )
      ),
      page(
        'Another address',
        'Adil at sea',
        'tin',
        'The sailor knows who made the small green lamp in his boat. The postman knows who has been waiting all week for an answer about a lamp. Leave the envelope shut until its owner can be found.',
        'Who made the lamp?',
        line(
          'صَنَعَ *صَانِعُ *الْفَخَّارِ مِصْبَاحِي.',
          'Ṣanaʿa ṣāniʿu l-fakhkhāri miṣbāḥī.',
          'The potter made my lamp.'
        ),
        ink(
          'اِشْتَرَيْتُ مِصْبَاحِي مِنْ صَانِعِ الْفَخَّارِ.',
          'Ishtaraytu miṣbāḥī min ṣāniʿi l-fakhkhār.',
          'I bought my lamp from the potter.',
          'The sailor sets his lamp on the floor.'
        ),
        ink(
          'صَانِعُ الْفَخَّارِ صَنَعَ لِي مِصْبَاحًا أَخْضَرَ.',
          'Ṣāniʿu l-fakhkhāri ṣanaʿa lī miṣbāḥan akhḍar.',
          'The potter made me a green lamp.',
          'He passes his hands round an invisible bowl.'
        ),
        ink(
          'هُوَ أَيْضًا يَنْتَظِرُ رِسَالَةً!',
          'Huwa ayḍan yantaẓiru risālah!',
          'He’s expecting a letter too!',
          'The postman puts the envelope away.'
        ),
        ink(
          'وَاسْمُهُ عَادِلٌ كَذَلِكَ!',
          'Wa-smuhu ʿĀdilun kadhālik!',
          'And his name is Adil too!',
          'He turns his satchel into a potter’s apron.'
        )
      ),
      page(
        'The third Adil',
        'The potter',
        'qiyas',
        'The potter has three oil lamps on his table. He has given all three exactly the same green glaze. His granddaughter knows something more interesting about the biggest of them.',
        'What do the lamps have in common?',
        line(
          'لِلْمَصَابِيحِ الثَّلَاثَةِ *لَوْنٌ *وَاحِدٌ.',
          'Li-l-maṣābīḥi th-thalāthati lawnun wāḥid.',
          'The three lamps are the same colour.'
        ),
        ink(
          'صَنَعْتُ ثَلَاثَةَ مَصَابِيحَ خُضْرٍ.',
          'Ṣanaʿtu thalāthata maṣābīḥa khuḍr.',
          'I made three green lamps.',
          'The potter sets them out in a line.'
        ),
        ink(
          'غَمَسْتُهَا كُلَّهَا فِي الطِّلَاءِ الْأَخْضَرِ.',
          'Ghamastuhā kullahā fi ṭ-ṭilāʾi l-akhḍar.',
          'I dipped them all in green glaze.',
          'He stirs a bowl with one finger.'
        ),
        ink(
          'وَأَكْبَرُهَا عِنْدِي يَا جَدِّي.',
          'Wa-akbaruhā ʿindī yā jaddī.',
          'And I’ve got the biggest, Grandad.',
          'His granddaughter stretches up to a high shelf.'
        ),
        ink(
          'أَعْطَيْتَنِي أَكْبَرَ وَاحِدٍ مِنْهَا.',
          'Aʿṭaytanī akbara wāḥidin minhā.',
          'You gave me the biggest one.',
          'She cradles the lamp with both arms.'
        )
      ),
      page(
        'A ship at home',
        'His granddaughter',
        'raf',
        'The child has a ship of her own on her bedroom shelf. It came in last night. Let her grandfather confirm only as much as he knows.',
        'What was on the shelf?',
        line(
          'عَلَى الرَّفِّ *سَفِينَةٌ *خَشَبِيَّةٌ.',
          'ʿAla r-raffi safīnatun khashabiyyah.',
          'On the shelf is a wooden ship.'
        ),
        ink(
          'وَصَلَتْ سَفِينَتِي لَيْلَةَ أَمْسِ.',
          'Waṣalat safīnatī laylata ams.',
          'My ship came in last night.',
          'The child brings a little ship into the light.'
        ),
        ink(
          'أَدْخَلْتُ سَفِينَتِي الْمِينَاءَ عِنْدَ الْمَسَاءِ.',
          'Adkhaltu safīnatī l-mīnāʾa ʿinda l-masāʾ.',
          'I brought my ship into harbour at dusk.',
          'She sails it along a shelf.'
        ),
        ink(
          'أَعْرِفُ هَذَا الرَّفَّ جَيِّدًا.',
          'Aʿrifu hādha r-raffa jayyidā.',
          'I know this shelf well.',
          'The potter looks at the height of the shelf.'
        ),
        ink(
          'أَنَا صَنَعْتُ لَكِ الْمِينَاءَ مِنْ خَشَبٍ.',
          'Anā ṣanaʿtu laki l-mīnāʾa min khashab.',
          'I made you the wooden harbour.',
          'He knocks on one little jetty.'
        )
      ),
      page(
        'A large, green moon',
        'The potter',
        'qamar',
        'The potter cannot see any light on the vessel. His granddaughter places her lamp safely on a separate table. Make its circle a moon that belongs in her model sky.',
        'Which object stands for the moon?',
        line(
          'هَذَا *الْمِصْبَاحُ هُوَ الْقَمَرُ.',
          'Hādha l-miṣbāḥu huwa l-qamar.',
          'This lamp is the moon.'
        ),
        ink(
          'سَفِينَتُكِ هَذِهِ بِلَا مِصْبَاحٍ.',
          'Safīnatuki hādhihi bi-lā miṣbāḥ.',
          'This ship of yours has no lamp.',
          'The potter peers under the sail.'
        ),
        ink(
          'لَا أَرَى ضَوْءًا عَلَى ظَهْرِهَا.',
          'Lā arā ḍawʾan ʿalā ẓahrihā.',
          'I see no light on her deck.',
          'He crouches to look along the deck.'
        ),
        ink(
          'مِصْبَاحِي فَوْقَهَا، مَكَانَ الْقَمَرِ.',
          'Miṣbāḥī fawqahā, makāna l-qamar.',
          'My lamp is above it, in the moon’s place.',
          'The child traces the curve of an enormous moon.'
        ),
        ink(
          'أَمَا تَرَى قَمَرِي الْأَخْضَرَ؟',
          'A-mā tarā qamarī l-akhḍar?',
          'Don’t you see my green moon?',
          'She places the round lamp on a higher table.'
        )
      ),
      page(
        'A plank of the right length',
        'The potter',
        'tul',
        'How much bigger is the real ship? The potter asks for a measurement. His granddaughter has held up her model to the horizon. From where she stands the two decks line up exactly.',
        'Where did she stand to compare them?',
        line(
          'قَارَنْتُ بَيْنَهُمَا مِنَ *النَّافِذَةِ.',
          'Qārantu baynahumā mina n-nāfidhah.',
          'I compared them from the window.'
        ),
        ink(
          'أَيَّتُهُمَا أَطْوَلُ يَا صَغِيرَتِي؟',
          'Ayyatuhumā aṭwalu yā ṣaghīratī?',
          'Which is longer, little one?',
          'The potter stretches a measuring cord.'
        ),
        ink(
          'كَمْ يَبْلُغُ طُولُ السَّفِينَةِ الْبَعِيدَةِ؟',
          'Kam yablughu ṭūlu s-safīnati l-baʿīdah?',
          'How long is the faraway ship?',
          'He squints out at the horizon.'
        ),
        ink(
          'مِنْ هُنَا طُولُهُمَا وَاحِدٌ.',
          'Min hunā ṭūluhumā wāḥid.',
          'From here they’re the same length.',
          'The girl holds her ship level with the sea.'
        ),
        ink(
          'لَا تَزِيدُ عَلَى سَفِينَتِي إِصْبَعًا.',
          'Lā tazīdu ʿalā safīnatī iṣbaʿā.',
          'It’s not a finger longer than mine.',
          'She shifts the model until the decks coincide.'
        ),
        3
      ),
      page(
        'A visitor with a pencil',
        'His granddaughter',
        'qalam',
        'A reporter visited the window. Let the girl recall his exciting question. Let the potter remember the small, essential word that the visitor neglected to write down.',
        'Which word was missing?',
        line(
          'لَمْ يَكْتُبْ كَلِمَةَ *«هُنَا».',
          'Lam yaktub kalimata “hunā”.',
          'He didn’t write the word “here”.'
        ),
        ink(
          'سَأَلَنِي الصَّحَفِيُّ عَنِ السَّفِينَتَيْنِ.',
          'Saʾalanī ṣ-ṣaḥafiyyu ʿani s-safīnatayn.',
          'The reporter asked me about both ships.',
          'The girl imitates a pencil racing.'
        ),
        ink(
          'قَالَ لِي «أَهُمَا بِالطُّولِ نَفْسِهِ؟»',
          'Qāla lī “a-humā bi-ṭ-ṭūli nafsih”?',
          'He asked me “Are they the same length?”',
          'She joins her hands, thumb against thumb.'
        ),
        ink(
          'وَلَمْ يَكْتُبْ «مِنْ هُنَا».',
          'Wa-lam yaktub “min hunā”.',
          'And he didn’t write “from here”.',
          'The potter points out the gap in a notebook.'
        ),
        ink(
          'نَسِيَ أَنْ يَذْكُرَ مَكَانَكِ.',
          'Nasiya an yadhkura makānak.',
          'He forgot to say where you were.',
          'He puts the pencil back on the windowsill.'
        )
      ),
      page(
        'A very short report',
        'The reporter',
        'khabar',
        'The reporter has space for just one line. Give him a spectacular headline based on the girl’s answer. His grandmother looks up from her sewing and asks him to account for the missing window.',
        'Which detail restores the scale of the comparison?',
        line(
          'هَذَا طُولُهَا *مِنْ *هُنَا.',
          'Hādhā ṭūluhā min hunā.',
          'That’s how long she looks from here.'
        ),
        ink(
          'سَفِينَةٌ بِطُولِ لُعْبَةٍ تَدْخُلُ الْمِينَاءَ!',
          'Safīnatun bi-ṭūli luʿbatin tadkhulu l-mīnāʾ!',
          'Ship the length of a toy enters harbour!',
          'The reporter spreads out his one-line paper.'
        ),
        ink(
          'سَفِينَتَانِ مُتَسَاوِيَتَانِ، وَاحِدَةٌ عَلَى رَفٍّ!',
          'Safīnatāni mutasāwiyatān, wāḥidatun ʿalā raff!',
          'Two equal ships, one on a shelf!',
          'He sets a headline in the air.'
        ),
        ink(
          'وَأَيْنَ كُنْتَ حِينَ قِسْتَهُمَا؟',
          'Wa-ayna kunta ḥīna qistahumā?',
          'And where were you when you measured them?',
          'His grandmother puts down her sewing.'
        ),
        ink(
          'أَمَا كُنْتَ تَنْظُرُ مِنَ النَّافِذَةِ؟',
          'A-mā kunta tanẓuru mina n-nāfidhah?',
          'Weren’t you looking through the window?',
          'She takes his pencil.'
        ),
        14
      ),
      page(
        'An earlier edition',
        'His grandmother',
        'tarikh',
        'Grandmother remembers reading about a ship like that once before. The reporter asks to see the earlier edition. His own pencil mark is on it.',
        'What has she kept?',
        line(
          'اِحْتَفَظْتُ *بِعَدَدٍ *قَدِيمٍ.',
          'Iḥtafaẓtu bi-ʿadadin qadīm.',
          'I kept an old issue.'
        ),
        ink(
          'قَرَأْتُ هَذَا الْخَبَرَ مِنْ قَبْلُ.',
          'Qaraʾtu hādha l-khabara min qabl.',
          'I’ve read that report before.',
          'Grandmother unrolls a small bundle.'
        ),
        ink(
          'عِنْدِي خَبَرٌ يُشْبِهُ خَبَرَكَ.',
          'ʿIndī khabarun yushbihu khabarak.',
          'I have a story like yours.',
          'She finds a paper folded round her thread.'
        ),
        ink(
          'أَرِينِي ذَلِكَ الْعَدَدَ يَا جَدَّتِي.',
          'Arīnī dhālika l-ʿadada yā jaddatī.',
          'Show me that issue, Grandma.',
          'The reporter reaches for the sheet.'
        ),
        ink(
          'هَلْ أَسْتَطِيعُ أَنْ أَقْرَأَهُ؟',
          'Hal astaṭīʿu an aqraʾah?',
          'Can I read it?',
          'He puts a finger on a familiar pencil stroke.'
        )
      ),
      page(
        'Last night',
        'The reporter',
        'ams',
        'He reads the old headline aloud. Grandmother reads the date below it. The two lines make perfect sense together only if the audience knows when the words were written.',
        'How old is the report?',
        line(
          'نُشِرَ الْخَبَرُ مُنْذُ *سَنَةٍ.',
          'Nushira l-khabaru mundhu sanah.',
          'The story was published a year ago.'
        ),
        ink(
          '«وَصَلَتِ السَّفِينَةُ لَيْلَةَ أَمْسِ».',
          '“Waṣalati s-safīnatu laylata ams”.',
          '“The ship arrived last night.”',
          'The reporter reads his own old headline.'
        ),
        ink(
          '«لَيْلَةَ أَمْسِ رَأَيْنَا ضَوْءًا أَخْضَرَ».',
          '“Laylata amsi raʾaynā ḍawʾan akhḍar”.',
          '“Last night we saw a green light.”',
          'He puts his two papers together.'
        ),
        ink(
          'صَدَرَ هَذَا الْعَدَدُ قَبْلَ سَنَةٍ.',
          'Ṣadara hādha l-ʿadadu qabla sanah.',
          'That issue came out a year ago.',
          'Grandmother reads the date below his thumb.'
        ),
        ink(
          'هَذَا تَارِيخُ الْعَامِ الْمَاضِي.',
          'Hādhā tārīkhu l-ʿāmi l-māḍī.',
          'That date is from last year.',
          'She folds down the corner.'
        )
      ),
      page(
        'A witness with a needle',
        'His grandmother',
        'ibra',
        'Grandmother says what she herself saw last night. The grandson finally has a report with a place and an eyewitness. To his surprise, he is in it.',
        'Whose movements did she see?',
        line(
          'رَأَيْتُ *حَفِيدِي يَكْتُبُ.',
          'Raʾaytu ḥafīdī yaktub.',
          'I saw my grandson writing.'
        ),
        ink(
          'رَأَيْتُكَ تَكْتُبُ تَحْتَ الْمِصْبَاحِ.',
          'Raʾaytuka taktubu taḥta l-miṣbāḥ.',
          'I saw you writing under the lamp.',
          'Grandmother holds her sewing up to the light.'
        ),
        ink(
          'كُنْتَ هُنَا، وَأَنَا أَخِيطُ إِلَى جَانِبِكَ.',
          'Kunta hunā, wa-anā akhīṭu ilā jānibik.',
          'You were here and I was sewing beside you.',
          'She moves his chair back beside hers.'
        ),
        ink(
          'إِذَنْ أَنْتِ شَاهِدَتِي الْأَخِيرَةُ.',
          'Idhan anti shāhidatī l-akhīrah.',
          'Then you’re my last witness.',
          'The reporter turns his paper over.'
        ),
        ink(
          'هَذَا خَبَرٌ عَنِّي أَنَا!',
          'Hādhā khabarun ʿannī anā!',
          'That’s a story about me!',
          'He sets down a fresh sheet.'
        )
      ),
      page(
        'An exact report',
        'The reporter',
        'haqiqa',
        'Give this evening’s paper a defensible final line. Grandmother supplies one more tiny fact on the way out. Leave the green lamp or the empty patch of sea to the audience.',
        'Which action is certain?',
        line(
          '*كَتَبَ الصَّحَفِيُّ عَنِ السَّفِينَةِ.',
          'Kataba ṣ-ṣaḥafiyyu ʿani s-safīnah.',
          'The reporter wrote about the ship.'
        ),
        ink(
          'كَتَبْتُ لَيْلَةَ أَمْسِ عَنْ سَفِينَةٍ.',
          'Katabtu laylata amsi ʿan safīnah.',
          'Last night I wrote about a ship.',
          'The reporter shows his final line.'
        ),
        ink(
          'هُنَا جَلَسْتُ لَيْلًا أَكْتُبُ خَبَرَ الْوُصُولِ.',
          'Hunā jalastu laylan aktubu khabara l-wuṣūl.',
          'I sat here at night writing about the arrival.',
          'He signs the report at his table.'
        ),
        ink(
          'وَكَانَ مِصْبَاحُكَ أَخْضَرَ.',
          'Wa-kāna miṣbāḥuka akhḍar.',
          'And your lamp was green.',
          'Grandmother closes the shutters.'
        ),
        ink(
          'أَمَّا أَنَا فَرَأَيْتُ الْبَحْرَ فَقَطْ.',
          'Ammā anā fa-raʾaytu l-baḥra faqaṭ.',
          'As for me, I saw only the sea.',
          'She looks once more at the empty harbour.'
        )
      ),
    ],
    {
      voices: ['The first witnesses', 'The other witnesses'],
      cast: [
        ['The baker', 'The watchman'],
        ['Adil at sea', 'Adil with the letters'],
        ['The potter', 'His granddaughter'],
        ['The reporter', 'His grandmother'],
      ],
      reverse: [2, 3, 7, 9, 12, 15, 17, 19],
      requires: 'coastalDeliveriesPassed',
    }
  ),
  edition(
    'PLA-8',
    'Palace',
    'The petition',
    'Afaf directs the Palace clerks. Play the porter who cannot read the form. He knows the shape of every stair in the building and the sound of every door. He wants public notices read again at a time he can hear them.',
    [
      page(
        'The first step',
        'Nuri',
        'palaceArrivalReception',
        'Afaf puts a desk at the top of three steps and asks Nuri to welcome the visitor. He knows these steps well. The highest one has an uneven lip. Give him a way to introduce himself through his work.',
        'What does he do here?',
        line(
          'أَنَا *حَمَّالٌ فِي الْقَصْرِ.',
          'Anā ḥammālun fi l-qaṣr.',
          'I’m a porter at the Palace.'
        ),
        ink(
          'أَهْلًا بِكَ فِي دِيوَانِ الْعَرَائِضِ.',
          'Ahlan bika fī dīwāni l-ʿarāʾiḍ.',
          'Welcome to the petitions office.',
          'Nuri stands to greet a stranger.'
        ),
        ink(
          'هَلْ زُرْتَ هَذَا الْمَكَانَ مِنْ قَبْلُ؟',
          'Hal zurta hādha l-makāna min qabl?',
          'Have you been here before?',
          'He waves towards the three steps.'
        ),
        ink(
          'حَمَلْتُ هَذَا الْمَكْتَبَ إِلَى هُنَا.',
          'Ḥamaltu hādha l-maktaba ilā hunā.',
          'I carried this desk here.',
          'The porter finds an old scratch on the desk.'
        ),
        ink(
          'أَنَا الْحَمَّالُ الَّذِي نَقَلَ مَقْعَدَكَ.',
          'Anā l-ḥammālu lladhī naqala maqʿadak.',
          'I’m the porter who moved your chair.',
          'He shows Nuri where his hands fit.'
        )
      ),
      page(
        'A different errand',
        'Nuri',
        'palaceArrivalPetition',
        'The chair and desk can stay where they are. Today the porter has come with a petition of his own. Nuri puts a form on the desk and turns it towards him.',
        'Who owns the petition?',
        line(
          'الْعَرِيضَةُ *لِي هَذِهِ الْمَرَّةَ.',
          'Al-ʿarīḍatu lī hādhihi l-marrah.',
          'The petition is mine this time.'
        ),
        ink(
          'جِئْتُ الْيَوْمَ لِأُقَدِّمَ عَرِيضَةً.',
          'Jiʾtu l-yawma li-uqaddima ʿarīḍah.',
          'Today I’ve come to submit a petition.',
          'The porter takes off his carrying strap.'
        ),
        ink(
          'هَذِهِ الْمَرَّةَ لِي طَلَبٌ.',
          'Hādhihi l-marrata lī ṭalab.',
          'This time I have a request.',
          'He sits in the visitors’ chair.'
        ),
        ink(
          'إِذَنْ تَفَضَّلْ بِهَذِهِ الِاسْتِمَارَةِ.',
          'Idhan tafaḍḍal bi-hādhihi l-istimārah.',
          'Then please take this form.',
          'Nuri slides it across.'
        ),
        ink(
          'هَذِهِ وَرَقَةُ الطَّلَبِ وَهَذَا قَلَمٌ.',
          'Hādhihi waraqatu ṭ-ṭalabi wa-hādhā qalam.',
          'Here’s the request form and a pen.',
          'He places the pen beside it.'
        )
      ),
      page(
        'The small boxes',
        'Nuri',
        'palaceArrivalTitle',
        'Nuri points to three boxes. The porter says plainly what he needs. Afaf has asked for silence after the line. The audience should have time to hear it.',
        'What does the porter ask Nuri to do?',
        line(
          '*اِقْرَأْ لِي مَا فِي الْوَرَقَةِ.',
          'Iqraʾ lī mā fi l-waraqah.',
          'Read me what’s on the paper.'
        ),
        ink(
          'اُكْتُبْ فِي الْخَانَةِ الْأُولَى اسْمَكَ.',
          'Uktub fi l-khānati l-ūlā smak.',
          'Write your name in the first box.',
          'Nuri taps the first rectangle.'
        ),
        ink(
          'هُنَا اِسْمُكَ وَهُنَا عُنْوَانُكَ.',
          'Hunā smuka wa-hunā ʿunwānuk.',
          'Your name here and your address here.',
          'He points with the other end of his pen.'
        ),
        ink(
          'لَا أَسْتَطِيعُ قِرَاءَةَ الِاسْتِمَارَةِ.',
          'Lā astaṭīʿu qirāʾata l-istimārah.',
          'I can’t read the form.',
          'The porter leaves the pen between them.'
        ),
        ink(
          'لَا أَقْرَأُ. اِقْرَأْهَا لِي مِنْ فَضْلِكَ.',
          'Lā aqraʾ. Iqraʾhā lī min faḍlik.',
          'I can’t read. Please read it to me.',
          'He turns the paper towards Nuri.'
        )
      ),
      page(
        'The whole form',
        'Nuri',
        'palaceChanceryBody',
        'Nuri starts halfway through the form. The porter points to the line above the first box. There is a promise printed there that applies to both of them.',
        'Where must the reading begin?',
        line(
          'نَبْدَأُ مِنَ *السَّطْرِ *الْأَوَّلِ.',
          'Nabdaʾu mina s-saṭri l-awwal.',
          'We start with the first line.'
        ),
        ink(
          'مَاذَا كُتِبَ فَوْقَ الْخَانَاتِ؟',
          'Mādhā kutiba fawqa l-khānāt?',
          'What’s written above the boxes?',
          'The porter follows the top line with his hand.'
        ),
        ink(
          'اِقْرَأْ مِنَ الْبِدَايَةِ، لَوْ سَمَحْتَ.',
          'Iqraʾ mina l-bidāyah, law samaḥt.',
          'Read from the beginning, please.',
          'He holds the form still.'
        ),
        ink(
          '«نَكْتُبُ مَا يَقُولُهُ صَاحِبُ الطَّلَبِ».',
          '“Naktubu mā yaqūluhu ṣāḥibu ṭ-ṭalab”.',
          '“We write what the applicant says.”',
          'Nuri reads the promise aloud.'
        ),
        ink(
          '«يُكْتَبُ الطَّلَبُ بِكَلِمَاتِ صَاحِبِهِ».',
          '“Yuktabu ṭ-ṭalabu bi-kalimāti ṣāḥibih”.',
          '“The request is written in the applicant’s words.”',
          'He pauses at the word for owner.'
        )
      ),
      page(
        'A way to begin',
        'Nuri',
        'palaceArrivalClerk',
        'The porter wants Nuri to write at his dictation and then read the result to him. The two move round the desk until both can touch the page. Keep the pen with the clerk.',
        'How will they check the text?',
        line('*يَقْرَؤُهُ *لِي الْكَاتِبُ.', 'Yaqraʾuhu lī l-kātib.', 'The clerk reads it to me.'),
        ink(
          'أُرِيدُ أَنْ تَكْتُبَ مَا أَقُولُهُ.',
          'Urīdu an taktuba mā aqūluh.',
          'I’d like you to write what I say.',
          'The porter draws the visitor’s chair up closer.'
        ),
        ink(
          'أُمْلِي عَلَيْكَ، ثُمَّ تَقْرَأُ لِي.',
          'Umlī ʿalayk, thumma taqraʾu lī.',
          'I dictate to you, then you read to me.',
          'He offers Nuri the pen.'
        ),
        ink(
          'سَأَقْرَأُ لَكَ كُلَّ جُمْلَةٍ.',
          'Sa-aqraʾu laka kulla jumlah.',
          'I’ll read you each sentence.',
          'Nuri moves his chair beside the porter’s.'
        ),
        ink(
          'نَعَمْ، وَنُرَاجِعُهُ مَعًا.',
          'Naʿam, wa-nurājiʿuhu maʿā.',
          'Yes, and we’ll go over it together.',
          'He leaves the paper between them.'
        )
      ),
      page(
        'Directions instead of a number',
        'Nuri',
        'palaceArrivalRegister',
        'Nuri asks for an address. The porter’s home has no number. Have him describe its position so precisely that even a new messenger could find it.',
        'What is beside his door?',
        line(
          'بَابِي بِجَانِبِ *الْفُرْنِ.',
          'Bābī bi-jānibi l-furn.',
          'My door is beside the oven.'
        ),
        ink(
          'وَأَيْنَ نُرْسِلُ الْجَوَابَ؟',
          'Wa-ayna nursilu l-jawāb?',
          'And where do we send the answer?',
          'Nuri opens a space for the address.'
        ),
        ink(
          'مَا رَقْمُ بَيْتِكَ؟',
          'Mā raqmu baytik?',
          'What’s your house number?',
          'He looks for a number on a blank line.'
        ),
        ink(
          'لَا رَقْمَ لَهُ. هُوَ أَوَّلُ بَيْتٍ بَعْدَ الْفُرْنِ.',
          'Lā raqma lah. Huwa awwalu baytin baʿda l-furn.',
          'It has no number. It’s the first house after the oven.',
          'The porter measures out one door width.'
        ),
        ink(
          'بَابِي الْأَزْرَقُ إِلَى يَمِينِ الْفُرْنِ.',
          'Bābī l-azraqu ilā yamīni l-furn.',
          'My blue door is to the right of the oven.',
          'He draws the street with one finger.'
        )
      ),
      page(
        'One change',
        'Nuri',
        'talab',
        'The Palace announces changes to opening hours by reading them out at noon. The porter cannot be there. Give him a request for a second reading after his work. Keep the first reading for others.',
        'How many readings does he want?',
        line(
          'أَطْلُبُ *قِرَاءَتَيْنِ لِلْإِعْلَانِ.',
          'Aṭlubu qirāʾatayni li-l-iʿlān.',
          'I’m asking for two readings of the notice.'
        ),
        ink(
          'مَا طَلَبُكَ بِالتَّحْدِيدِ؟',
          'Mā ṭalabuka bi-t-taḥdīd?',
          'What exactly are you asking for?',
          'Nuri places the pen on the third line.'
        ),
        ink(
          'مَاذَا تُرِيدُ أَنْ نُغَيِّرَ؟',
          'Mādhā turīdu an nughayyir?',
          'What would you like us to change?',
          'He looks up to listen.'
        ),
        ink(
          'اِقْرَؤُوا الْإِعْلَانَ مَرَّةً أُخْرَى مَسَاءً.',
          'Iqraʾū l-iʿlāna marratan ukhrā masāʾā.',
          'Read the notice a second time in the evening.',
          'The porter holds up a second finger.'
        ),
        ink(
          'أُرِيدُ قِرَاءَةً ثَانِيَةً بَعْدَ الْعَمَلِ.',
          'Urīdu qirāʾatan thāniyatan baʿda l-ʿamal.',
          'I’d like a second reading after work.',
          'He lifts the strap and then sets it down.'
        )
      ),
      page(
        'At noon',
        'Nuri',
        'hammal',
        'Explain where the porter is at noon. Nuri will repeat what he has heard. Afaf stops the rehearsal if he adds a reason of his own.',
        'What is he carrying when the notice is read?',
        line(
          'أَحْمِلُ *الطُّرُودَ عِنْدَ الظُّهْرِ.',
          'Aḥmilu ṭ-ṭurūda ʿinda ẓ-ẓuhr.',
          'I carry parcels at noon.'
        ),
        ink(
          'أَكُونُ عِنْدَ الْبَابِ الْبَعِيدِ وَمَعِي الطُّرُودُ.',
          'Akūnu ʿinda l-bābi l-baʿīdi wa-maʿiya ṭ-ṭurūd.',
          'I’m at the far gate with the parcels.',
          'The porter points beyond the audience.'
        ),
        ink(
          'حِينَ تَقْرَؤُونَ أَحْمِلُ الطُّرُودَ إِلَى الْمَخْزَنِ.',
          'Ḥīna taqraʾūna aḥmilu ṭ-ṭurūda ila l-makhzan.',
          'When you read I’m taking parcels to the store.',
          'He slips on the strap again.'
        ),
        ink(
          'تَكُونُ فِي عَمَلِكَ وَقْتَ الْقِرَاءَةِ.',
          'Takūnu fī ʿamalika waqta l-qirāʾah.',
          'You’re at work at reading time.',
          'Nuri repeats it before he writes.'
        ),
        ink(
          'تَحْمِلُ الطُّرُودَ فَلَا تَسْمَعُ الْإِعْلَانَ.',
          'Taḥmilu ṭ-ṭurūda fa-lā tasmaʿu l-iʿlān.',
          'You’re carrying parcels so you miss the notice.',
          'He waits for the porter’s nod.'
        )
      ),
      page(
        'An hour at a door',
        'Nuri',
        'intizar',
        'The porter gives one example. Yesterday a gate opened an hour later than usual. Let Nuri’s summary omit one crucial detail. He starts to write that the gate never opened.',
        'What happened to the opening time?',
        line(
          '*تَأَخَّرَ فَتْحُ الْبَابِ سَاعَةً.',
          'Taʾakhkhara fatḥu l-bābi sāʿah.',
          'The gate opened an hour late.'
        ),
        ink(
          'اِنْتَظَرْتُ أَمْسِ سَاعَةً أَمَامَ الْبَابِ.',
          'Intaẓartu amsi sāʿatan amāma l-bāb.',
          'Yesterday I waited an hour at the gate.',
          'The porter counts off a slow hour.'
        ),
        ink(
          'فَتَحُوا الْبَابَ بَعْدَ مَوْعِدِهِ بِسَاعَةٍ.',
          'Fataḥū l-bāba baʿda mawʿidihi bi-sāʿah.',
          'They opened the gate an hour later than usual.',
          'He opens an imaginary door.'
        ),
        ink(
          'أَكْتُبُ «لَمْ يُفْتَحِ الْبَابُ».',
          'Aktubu “lam yuftaḥi l-bāb”.',
          'I’ll write “The gate wasn’t opened.”',
          'Nuri starts to shorten the account.'
        ),
        ink(
          'إِذَنْ بَقِيَ الْبَابُ مُغْلَقًا.',
          'Idhan baqiya l-bābu mughlaqā.',
          'So the gate stayed shut.',
          'His pen runs ahead.'
        )
      ),
      page(
        'A fair correction',
        'Nuri',
        'palaceArrivalAmendment',
        'Afaf lets the porter stop the clerk. Nuri asks which part is wrong. The porter changes one verb and sees the shortened sentence become true.',
        'What does the porter put back?',
        line(
          'أُعِيدُ كَلِمَةَ *«تَأَخَّرَ».',
          'Uʿīdu kalimata “taʾakhkhar”.',
          'I put back the word “was late”.'
        ),
        ink(
          'أَيْنَ أَخْطَأْتُ فِي الْجُمْلَةِ؟',
          'Ayna akhṭaʾtu fi l-jumlah?',
          'Where did I go wrong in the sentence?',
          'Nuri stops writing.'
        ),
        ink(
          'مَا الَّذِي أُصَحِّحُهُ؟',
          'Mā lladhī uṣaḥḥiḥuh?',
          'What should I correct?',
          'He turns the pen round.'
        ),
        ink(
          'فُتِحَ الْبَابُ، وَلَكِنْ بَعْدَ سَاعَةٍ.',
          'Futiḥa l-bāb, wa-lākin baʿda sāʿah.',
          'The gate did open, but an hour later.',
          'The porter repeats his slow count.'
        ),
        ink(
          'اُكْتُبْ «تَأَخَّرَ فَتْحُهُ».',
          'Uktub “taʾakhkhara fatḥuh”.',
          'Write “The opening was delayed.”',
          'He gives Nuri just the two words.'
        ),
        8
      ),
      page(
        'Who else was waiting',
        'Nuri',
        'palaceCouncilClaim',
        'A line of other porters stood at the gate too. Nuri is tempted to turn one petition into an appeal from the whole line. Make it sound like an attractive idea.',
        'Who stood at the gate?',
        line(
          'وَقَفَ *حَمَّالُونَ عِنْدَ الْبَابِ.',
          'Waqafa ḥammālūna ʿinda l-bāb.',
          'Several porters stood by the gate.'
        ),
        ink(
          'وَكَانَ مَعِي حَمَّالُونَ آخَرُونَ.',
          'Wa-kāna maʿī ḥammālūna ākharūn.',
          'Other porters were there with me.',
          'The porter makes room beside himself.'
        ),
        ink(
          'وَقَفْنَا فِي صَفٍّ طَوِيلٍ.',
          'Waqafnā fī ṣaffin ṭawīl.',
          'We stood in a long line.',
          'He points to the very end of the hall.'
        ),
        ink(
          'هَلْ أَكْتُبُ «نَطْلُبُ» لِتَقْوَى الْحُجَّةُ؟',
          'Hal aktubu “naṭlubu” li-taqwā l-ḥujjah?',
          'Shall I write “we ask” to make a stronger case?',
          'Nuri leaves room for more names.'
        ),
        ink(
          'أَلَيْسَ صَوْتُ الْجَمَاعَةِ أَقْوَى؟',
          'A-laysa ṣawtu l-jamāʿati aqwā?',
          'Wouldn’t a whole group have a stronger voice?',
          'He offers a line the length of the queue.'
        )
      ),
      page(
        'One signature',
        'Nuri',
        'palaceChanceryPronoun',
        'The porter knows exactly who asked him to come today. Let him keep this petition in the singular without speaking for the others. Nuri reads the opening back to him.',
        'Which form belongs to this petition?',
        line(
          'أَكْتُبُ *«أَطْلُبُ» وَحْدَهَا.',
          'Aktubu “aṭlubu” waḥdahā.',
          'I write just “I ask”.'
        ),
        ink(
          'لَمْ يَطْلُبُوا مِنِّي أَنْ أَتَكَلَّمَ بِاسْمِهِمْ.',
          'Lam yaṭlubū minnī an atakallama bi-smihim.',
          'They didn’t ask me to speak for them.',
          'The porter shakes his head.'
        ),
        ink(
          'هَذِهِ عَرِيضَتِي أَنَا فَقَطْ.',
          'Hādhihi ʿarīḍatī anā faqaṭ.',
          'This is my petition alone.',
          'He covers all but the first line.'
        ),
        ink(
          'حَسَنًا، «أَطْلُبُ قِرَاءَةً ثَانِيَةً».',
          'Ḥasanā, “aṭlubu qirāʾatan thāniyah”.',
          'All right, “I ask for a second reading.”',
          'Nuri crosses out one letter.'
        ),
        ink(
          'إِذَنْ نَبْدَأُ بِكَلِمَةِ «أَطْلُبُ».',
          'Idhan nabdaʾu bi-kalimati “aṭlub”.',
          'Then we’ll start with the word “I ask”.',
          'He gives back the singular.'
        ),
        1
      ),
      page(
        'A shorter request',
        'Nuri',
        'palaceChanceryConciseness',
        'The third box has room for a very short request. Nuri reads aloud only its first half. The porter adds the missing time. Have them try the sentence together.',
        'When is the second reading needed?',
        line(
          'أَحْتَاجُ إِلَى الْقِرَاءَةِ الثَّانِيَةِ *مَسَاءً.',
          'Aḥtāju ila l-qirāʾati th-thāniyati masāʾā.',
          'I need the second reading in the evening.'
        ),
        ink(
          'أَطْلُبُ أَنْ يُقْرَأَ الْإِعْلَانُ مَرَّتَيْنِ.',
          'Aṭlubu an yuqraʾa l-iʿlānu marratayn.',
          'I ask for the notice to be read twice.',
          'Nuri reads to the edge of the box.'
        ),
        ink(
          'أَطْلُبُ قِرَاءَةً أُخْرَى لِلْإِعْلَانِ.',
          'Aṭlubu qirāʾatan ukhrā li-l-iʿlān.',
          'I ask for another reading of the notice.',
          'He stops short.'
        ),
        ink(
          'وَالثَّانِيَةُ مَسَاءً، مِنْ فَضْلِكُمْ.',
          'Wa-th-thāniyatu masāʾan, min faḍlikum.',
          'And the second in the evening, please.',
          'The porter taps the margin.'
        ),
        ink(
          'لِتَكُنِ الثَّانِيَةُ بَعْدَ الْعَمَلِ.',
          'Li-takuni th-thāniyatu baʿda l-ʿamal.',
          'Let the second one be after work.',
          'He makes room for the last two words.'
        ),
        6
      ),
      page(
        'His copy',
        'Nuri',
        'nuskha',
        'The visitor asks for a copy to take home. He can tell whether it is his own by the shape of the fold. Have Nuri ask him to choose before folding.',
        'What does he want to take away?',
        line(
          'أُرِيدُ *نُسْخَةً مِنْ عَرِيضَتِي.',
          'Urīdu nuskhatan min ʿarīḍatī.',
          'I want a copy of my petition.'
        ),
        ink(
          'هَلْ لِي أَنْ آخُذَ نُسْخَةً؟',
          'Hal lī an ākhudha nuskhah?',
          'May I take a copy?',
          'The porter puts down his empty bag.'
        ),
        ink(
          'أَحْتَاجُ إِلَى وَرَقَةٍ مِثْلِ هَذِهِ لِبَيْتِي.',
          'Aḥtāju ilā waraqatin mithli hādhihi li-baytī.',
          'I need a sheet like this for home.',
          'He shows where a second sheet could go.'
        ),
        ink(
          'نَعَمْ، كَيْفَ أَطْوِيهَا لَكَ؟',
          'Naʿam, kayfa aṭwīhā lak?',
          'Yes. How shall I fold it for you?',
          'Nuri presses a finger to the corner.'
        ),
        ink(
          'هَلْ تُرِيدُ أَنْ تَطْوِيَهَا بِنَفْسِكَ؟',
          'Hal turīdu an taṭwiyahā bi-nafsik?',
          'Would you like to fold it yourself?',
          'He offers the sheet across the desk.'
        )
      ),
      page(
        'One small triangle',
        'Nuri',
        'tayya',
        'Afaf asks Nuri to notice a tiny gesture the audience might otherwise miss. The porter folds one corner over. Nuri asks him about it. He explains what the shape will do at home.',
        'Which part is folded?',
        line(
          'طَوَيْتُ *زَاوِيَةَ الْوَرَقَةِ.',
          'Ṭawaytu zāwiyata l-waraqah.',
          'I folded the corner of the sheet.'
        ),
        ink(
          'لِمَاذَا طَوَيْتَ هَذِهِ الزَّاوِيَةَ؟',
          'Li-mādhā ṭawayta hādhihi z-zāwiyah?',
          'Why did you fold this corner?',
          'Nuri lifts the sheet by its edge.'
        ),
        ink(
          'مَا فَائِدَةُ هَذَا الْمُثَلَّثِ الصَّغِيرِ؟',
          'Mā fāʾidatu hādha l-muthallathi ṣ-ṣaghīr?',
          'What’s this little triangle for?',
          'He makes the same shape with his fingers.'
        ),
        ink(
          'أَعْرِفُ بِهِ نُسْخَتِي بَيْنَ أَوْرَاقِي.',
          'Aʿrifu bihi nuskhatī bayna awrāqī.',
          'That’s how I know my copy among my papers.',
          'The porter puts it between two other sheets.'
        ),
        ink(
          'أَجِدُهَا بِأَصَابِعِي فِي حَقِيبَتِي.',
          'Ajiduhā bi-aṣābiʿī fī ḥaqībatī.',
          'I can find it by touch in my bag.',
          'He picks out the folded corner without looking.'
        )
      ),
      page(
        'Another desk',
        'Ruwayda',
        'palaceChanceryStamp',
        'Afaf gives the clerk a stamp and a new part. Ruwayda sits at the receiving desk. She must explain what her stamp says. The porter asks a question about its meaning.',
        'What has the office done?',
        line(
          '*تَسَلَّمَ الدِّيوَانُ الْعَرِيضَةَ.',
          'Tasallama d-dīwānu l-ʿarīḍah.',
          'The office received the petition.'
        ),
        ink(
          'هَذَا خَتْمُ الِاسْتِلَامِ.',
          'Hādhā khatmu l-istilām.',
          'This is the receipt stamp.',
          'Ruwayda presses the stamp to the sheet.'
        ),
        ink(
          'الْآنَ سَجَّلْنَا وُصُولَ عَرِيضَتِكَ.',
          'Al-āna sajjalnā wuṣūla ʿarīḍatik.',
          'We’ve recorded the arrival of your petition.',
          'She writes a date beside the mark.'
        ),
        ink(
          'هَلْ يَعْنِي ذَلِكَ أَنَّهُمْ وَافَقُوا؟',
          'Hal yaʿnī dhālika annahum wāfaqū?',
          'Does that mean they’ve agreed?',
          'The porter turns towards the door.'
        ),
        ink(
          'أَهَذَا جَوَابٌ عَنْ طَلَبِي؟',
          'A-hādhā jawābun ʿan ṭalabī?',
          'Is that an answer to my request?',
          'He waits with the paper in his hand.'
        )
      ),
      page(
        'His own words',
        'Ruwayda',
        'istilam',
        'The porter tries out a summary of the stamp for the people at home. Have Ruwayda confirm what has happened and leave the decision with the office that must make it.',
        'What still lies ahead?',
        line('نَنْتَظِرُ *الْقَرَارَ.', 'Nantaẓiru l-qarār.', 'We await the decision.'),
        ink(
          'وَصَلَ طَلَبِي وَلَمْ يَصِلْ جَوَابِي بَعْدُ.',
          'Waṣala ṭalabī wa-lam yaṣil jawābī baʿd.',
          'My request has arrived and my answer hasn’t yet.',
          'The porter separates the two halves of the sentence.'
        ),
        ink(
          'إِذَنْ تَسَلَّمْتُمْ عَرِيضَتِي فَقَطْ؟',
          'Idhan tasallamtum ʿarīḍatī faqaṭ?',
          'Then you’ve just received my petition?',
          'He puts his thumb over the stamp.'
        ),
        ink(
          'صَحِيحٌ. سَيَنْظُرُ الْمَجْلِسُ فِيهَا.',
          'Ṣaḥīḥ. Sa-yanẓuru l-majlisu fīhā.',
          'Correct. The council will consider it.',
          'Ruwayda shows him the council tray.'
        ),
        ink(
          'نَعَمْ، وَالْقَرَارُ لِلْمَجْلِسِ.',
          'Naʿam, wa-l-qarāru li-l-majlis.',
          'Yes, and the council makes the decision.',
          'She slips the original into the tray.'
        )
      ),
      page(
        'One last problem',
        'Ruwayda',
        'palaceChanceryMail',
        'The address is clear. A written reply can be delivered. But who will read it to the porter? Let the question come from him. Ruwayda can ask what he would prefer.',
        'Who must be able to hear the answer?',
        line(
          'يُرِيدُ *صَاحِبُ *الطَّلَبِ أَنْ يَسْمَعَ الْجَوَابَ.',
          'Yurīdu ṣāḥibu ṭ-ṭalabi an yasmaʿa l-jawāb.',
          'The applicant wants to hear the answer.'
        ),
        ink(
          'وَمَنْ يَقْرَأُ لِي الْجَوَابَ؟',
          'Wa-man yaqraʾu lī l-jawāb?',
          'And who’ll read the answer to me?',
          'The porter pauses on the upper step.'
        ),
        ink(
          'كَيْفَ أَعْرِفُ مَا كَتَبُوهُ لِي؟',
          'Kayfa aʿrifu mā katabūhu lī?',
          'How will I know what they’ve written to me?',
          'He turns back holding his folded copy.'
        ),
        ink(
          'أَيْنَ تُحِبُّ أَنْ تَسْمَعَهُ؟',
          'Ayna tuḥibbu an tasmaʿah?',
          'Where would you like to hear it?',
          'Ruwayda opens a smaller notebook.'
        ),
        ink(
          'هَلْ تَخْتَارُ مَكَانًا لِلْقِرَاءَةِ؟',
          'Hal takhtāru makānan li-l-qirāʾah?',
          'Would you choose somewhere for the reading?',
          'She meets him at the top of the steps.'
        ),
        5
      ),
      page(
        'His place',
        'Ruwayda',
        'palaceArrivalMargin',
        'A public notice can be read to a whole queue, but the answer belongs to one person. Let the porter choose a quiet place to hear it after work. Ruwayda can write the arrangement on his copy.',
        'Who should hear his answer?',
        line('يَقْرَؤُونَهُ *لِي *وَحْدِي.', 'Yaqraʾūnahu lī waḥdī.', 'They read it to me alone.'),
        ink(
          'أَكْتُبُ الْمَوْعِدَ وَالْمَكَانَ هُنَا.',
          'Aktubu l-mawʿida wa-l-makāna hunā.',
          'I’ll put the time and place here.',
          'Ruwayda indicates the margin.'
        ),
        ink(
          'أَسْتَطِيعُ أَنْ أَقْرَأَهُ لَكَ بِنَفْسِي.',
          'Astaṭīʿu an aqraʾahu laka bi-nafsī.',
          'I can read it to you myself.',
          'She offers him the nearer chair.'
        ),
        ink(
          'بَعْدَ الْعَمَلِ هُنَا عَلَى اِنْفِرَادٍ.',
          'Baʿda l-ʿamali hunā ʿalā nfirād.',
          'Here after work, in private.',
          'The porter turns one chair towards the other.'
        ),
        ink(
          'هُنَا مَسَاءً حِينَ يَخْلُو الْمَكَانُ.',
          'Hunā masāʾan ḥīna yakhlū l-makān.',
          'Here in the evening when it’s quiet.',
          'He indicates a bench away from the door.'
        )
      ),
      page(
        'The pen goes back',
        'Ruwayda',
        'palaceArrivalConclusion',
        'The office has received his request. Its decision is still to come. Have the porter repeat the first line of the form from memory. Afaf ends the play by turning the desk to face the audience.',
        'Whose words did they use?',
        line('كَتَبُوا *كَلِمَاتِي *أَنَا.', 'Katabū kalimātī anā.', 'They wrote my own words.'),
        ink(
          'قُلْتُمْ إِنَّكُمْ تَكْتُبُونَ كَلَامِي.',
          'Qultum innakum taktubūna kalāmī.',
          'You said you would write what I say.',
          'The porter gives back the pen.'
        ),
        ink(
          'فِي أَوَّلِ الْوَرَقَةِ وَعْدٌ لِي.',
          'Fī awwali l-waraqati waʿdun lī.',
          'At the top of the paper is a promise to me.',
          'He puts a finger on the first line.'
        ),
        ink(
          'وَهَذِهِ كَلِمَاتُكَ كَمَا قُلْتَهَا.',
          'Wa-hādhihi kalimātuka kamā qultahā.',
          'And here are your words just as you said them.',
          'Ruwayda returns his folded copy.'
        ),
        ink(
          'أَنْتَ صَاحِبُ الْكَلَامِ وَنَحْنُ كَتَبْنَاهُ.',
          'Anta ṣāḥibu l-kalāmi wa-naḥnu katabnāh.',
          'The words are yours and we wrote them down.',
          'She leaves the pen where anyone can reach it.'
        ),
        3
      ),
    ],
    {
      voices: ['The porter', 'The clerks'],
      company: true,
      requires: 'palaceChanceryPassed',
      reverse: [1, 3, 6, 7, 10, 13, 15, 16, 19],
    }
  ),
];
