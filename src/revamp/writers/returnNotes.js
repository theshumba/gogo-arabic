// A reader's second visit draws on the actual final copy, including later edits.
export const requests = {
  'PRO-01': {
    person: 'The traveller',
    from: [16, 1],
    options: [
      [11, 0],
      [4, 0],
      [9, 0],
    ],
    rows: [
      {
        answer: 0,
        question: {
          ar: 'تَرَكْتِ لِي مَكَانًا. أَيْنَ أَقِفُ وَأَنَا أَنْتَظِرُ؟',
          tr: 'Tarakti lī makānā. Ayna aqifu wa-anā antaẓir?',
          en: 'You saved a place for me. Where do I stand while I wait?',
        },
        clue: 'The traveller is asking about the queue.',
        reaction: 'He leaves a little room for the next traveller.',
      },
      {
        answer: 1,
        question: {
          ar: 'سَأَلْتُ عَنِ الطَّرِيقِ. بَيْنَ أَيِّ شَيْئَيْنِ قَدْ أَخْلِطُ؟',
          tr: 'Saʾaltu ʿani ṭ-ṭarīq. Bayna ayyi shayʾayni qad akhliṭ?',
          en: 'I asked the way. What might I mix up?',
        },
        clue: 'There are two pieces of shade.',
        reaction: 'The sound of the loom directs him to the other awning.',
      },
    ],
  },
  'PRO-02': {
    person: 'A cook across the road',
    from: [16, 0],
    options: [
      [8, 0],
      [15, 1],
      [7, 1],
    ],
    rows: [
      {
        answer: 0,
        question: {
          ar: 'سَأُقَلِّلُ اللَّيْمُونَ فِي الْمَرَّةِ الْقَادِمَةِ. كَمِ اسْتَعْمَلْنَا الْيَوْمَ؟',
          tr: 'Sa-uqallilu l-laymūna fi l-marrati l-qādimah. Kami staʿmalna l-yawm?',
          en: 'Next time I’ll use less lemon. How much did we have today?',
        },
        clue: 'The small spoon goes into the dressing.',
        reaction: 'She marks a half spoon in her own kitchen copy.',
      },
      {
        answer: 1,
        question: {
          ar: 'حَمَلْتُ التَّمْرَ. كَمْ تَمْرَةً لِكُلِّ وَاحِدٍ مِنَّا؟',
          tr: 'Ḥamaltu t-tamr. Kam tamratan li-kulli wāḥidin minnā?',
          en: 'I took the dates. How many for each of us?',
        },
        clue: 'Find the serving line in the last recipe.',
        reaction: 'The cook sets aside two equal portions for the journey.',
      },
    ],
  },
  'PRO-03': {
    person: 'The next owner',
    from: [16, 0],
    options: [
      [13, 1],
      [14, 1],
      [8, 1],
    ],
    rows: [
      {
        answer: 1,
        question: {
          ar: 'كَيْفَ دَفَعْتِ ثَمَنَ نُسْخَتِكِ؟',
          tr: 'Kayfa dafaʿti thamana nuskhatik?',
          en: 'How did you pay for your copy?',
        },
        clue: 'Think of the bookshop and a sheet with a blank side.',
        reaction: 'She offers the bookseller a page in her own hand.',
      },
      {
        answer: 0,
        question: {
          ar: 'سَأَكْتُبُ «عُنْوَانٌ» عَلَى الظَّهْرِ. كَمْ مَشَيْتِ بِسَبَبِ هَذِهِ الْكَلِمَةِ؟',
          tr: 'Sa-aktubu “ʿunwān” ʿala ẓ-ẓahr. Kam mashayti bi-sababi hādhihi l-kalimah?',
          en: 'I’ll write “address” on the back. How far did you walk because of that word?',
        },
        clue: 'Remember the paper round the loaf.',
        reaction: 'She adds that she walked fifty paces further than you.',
      },
    ],
  },
  'PRO-04': {
    person: 'A fourth voice',
    from: [16, 1],
    options: [
      [8, 1],
      [9, 1],
      [10, 1],
    ],
    rows: [
      {
        answer: 2,
        question: {
          ar: 'قَبْلَ الدَّوْرَةِ التَّالِيَةِ أُرِيدُ أَنْ أَسْمَعَ النِّدَاءَ لِلُبْنَى.',
          tr: 'Qabla d-dawrati t-tāliyati urīdu an asmaʿa n-nidāʾa li-Lubnā.',
          en: 'Before the next round I want to hear the exact call to Lubna.',
        },
        clue: 'The witness tells Lubna what to do with the channel.',
        reaction: 'You open a place in the schedule for another witness.',
      },
      {
        answer: 0,
        question: {
          ar: 'أَيْنَ أَجِدُ مِقْدَارَ الْمَاءِ الَّذِي أَخَذَتْهُ الْأَشْجَارُ؟',
          tr: 'Ayna ajidu miqdāra l-māʾi lladhī akhadhathu l-ashjār?',
          en: 'Where can I find the amount given to the trees?',
        },
        clue: 'Think of the shared written record.',
        reaction: 'Husam brings the card to the next meeting himself.',
      },
    ],
  },
  'PRO-05': {
    person: 'Ruba',
    from: [16, 1],
    options: [
      [13, 0],
      [11, 1],
      [14, 0],
    ],
    rows: [
      {
        answer: 1,
        question: {
          ar: 'مَا زَالَ مُسَافِرٌ يَنْتَظِرُ. كَيْفَ أَسْأَلُ عَنِ الْمَكَانِ؟',
          tr: 'Mā zāla musāfirun yantaẓir. Kayfa asʾalu ʿani l-makān?',
          en: 'A traveller is still waiting. What can I ask to find the place?',
        },
        clue: 'You need a question that names the station.',
        reaction: 'Ruba adds the station beside each waiting name.',
      },
      {
        answer: 2,
        question: {
          ar: 'وَصَلَهُمُ الْخَبَرُ الْجَدِيدُ. أَيْنَ أَضَعُ الْقَدِيمَ؟',
          tr: 'Waṣalahumu l-khabaru l-jadīd. Ayna aḍaʿu l-qadīm?',
          en: 'They have the new report. Where should I put the old one?',
        },
        clue: 'Your handbook keeps earlier reports beside new ones.',
        reaction: 'Ruba copies the new line underneath the old one.',
      },
    ],
  },
  'PRO-06': {
    person: 'The tailor',
    from: [16, 1],
    options: [
      [15, 0],
      [13, 0],
      [11, 1],
    ],
    rows: [
      {
        answer: 2,
        question: {
          ar: 'لَا أَعْرِفُ صَاحِبَهَا الْأَوَّلَ. مَاذَا تَعْرِفِينَ عَنِ اللَّوْنِ؟',
          tr: 'Lā aʿrifu ṣāḥibaha l-awwal. Mādhā taʿrifīna ʿani l-lawn?',
          en: 'I cannot name the first owner. What can you say about the colour?',
        },
        clue: 'The newer thread has its own history.',
        reaction: 'She sends a little length of that blue thread for the case.',
      },
      {
        answer: 1,
        question: {
          ar: 'أَيْنَ قُلْتُ لَكِ إِنَّكِ قَدْ تَجِدِينَ أَثَرًا أَقْدَمَ؟',
          tr: 'Ayna qultu laki innaki qad tajidīna atharan aqdam?',
          en: 'Where did I suggest you might find an earlier trace?',
        },
        clue: 'The tailor had a reason to ask a carpenter.',
        reaction: 'The tailor leaves another question with the timber merchants.',
      },
    ],
  },
  'PRO-07': {
    person: 'A new listener',
    from: [16, 1],
    options: [
      [11, 0],
      [10, 1],
      [13, 1],
    ],
    rows: [
      {
        answer: 0,
        question: {
          ar: 'أُرِيدُ أَنْ أَتْرُكَ صَفْحَتِي بَيْضَاءَ. مَنْ يُقَرِّرُ ذَلِكَ؟',
          tr: 'Urīdu an atruka ṣafḥatī bayḍāʾ. Man yuqarriru dhālik?',
          en: 'I want to leave my page blank. Who gets to decide?',
        },
        clue: 'Look for the introduction about permission.',
        reaction: 'The next meeting begins with an invitation to listen.',
      },
      {
        answer: 1,
        question: {
          ar: 'سَأَكْتُبُ فِي الْعَامِ الْقَادِمِ. كَمْ قَرَأَتْ كَاتِبَةُ الصَّيْفِ؟',
          tr: 'Sa-aktubu fi l-ʿāmi l-qādim. Kam qaraʾat kātibatu ṣ-ṣayf?',
          en: 'I’ll write next year. How much did the summer writer read aloud?',
        },
        clue: 'Find the amount in the writer’s own words.',
        reaction: 'A single line arrives for next summer’s collection.',
      },
    ],
  },
  'PRO-08': {
    person: 'The first learner',
    from: [16, 0],
    options: [
      [11, 0],
      [10, 0],
      [17, 0],
    ],
    rows: [
      {
        answer: 2,
        question: {
          ar: 'أَعَارَ الزَّائِرُ كِتَابَهُ. عَمَّ سَأَلَ فِي الْبِدَايَةِ؟',
          tr: 'Aʿāra z-zāʾiru kitābah. ʿAmma saʾala fi l-bidāyah?',
          en: 'The visitor finally lends his own book. What did he ask at the start?',
        },
        clue: 'Find the question in the first line.',
        reaction: 'The learner performs the question without any pointing.',
      },
      {
        answer: 0,
        question: {
          ar: 'أَيْنَ وَجَدَ الْكِتَابَ الَّذِي قَدَّمَهُ لِلْمُضِيفِ؟',
          tr: 'Ayna wajada l-kitāba lladhī qaddamahu li-l-muḍīf?',
          en: 'Where did he find the book he offers to the host?',
        },
        clue: 'Find the line with the hiding place.',
        reaction: 'She finds the red book and asks to swap roles.',
      },
    ],
  },
  'PRO-09': {
    person: 'The grandson',
    from: [16, 1],
    options: [
      [11, 1],
      [15, 1],
      [13, 1],
    ],
    rows: [
      {
        answer: 1,
        question: {
          ar: 'ضَحِكْتُ عِنْدَمَا رَأَيْتُ الثُّقْبَ. مَاذَا أَعْطَوْهَا أَوَّلَ مَرَّةٍ؟',
          tr: 'Ḍaḥiktu ʿindamā raʾaytu th-thuqb. Mādhā aʿṭawhā awwala marrah?',
          en: 'I laughed when I saw the hole. What did they pay her the very first time?',
        },
        clue: 'Look for the single loaf.',
        reaction: 'He breaks his own loaf in two and takes half to his grandmother.',
      },
      {
        answer: 2,
        question: {
          ar: 'عِنْدِي سُؤَالٌ آخَرُ أَيْضًا. مَنْ جَاءَهَا بِالْكِيسِ الْأَوَّلِ؟',
          tr: 'ʿIndī suʾālun ākharu ayḍā. Man jāʾahā bi-l-kīsi l-awwal?',
          en: 'I have another question too. Who brought her that first bag?',
        },
        clue: 'Find a trade in the third visit.',
        reaction: 'He brings a new question to the bakery in the morning.',
      },
    ],
  },
  'PRO-10': {
    person: 'Ghaydaa',
    from: [16, 0],
    options: [
      [7, 1],
      [14, 1],
      [8, 1],
    ],
    rows: [
      {
        answer: 2,
        question: {
          ar: 'أَبْقَيْتِ الِاسْمَ. فَبِمَ يَعْتَرِضُ النَّجَّارُ؟',
          tr: 'Abqayti l-ism. Fa-bima yaʿtariḍu n-najjār?',
          en: 'You kept its name. What objection would the carpenter raise?',
        },
        clue: 'Give his argument its strongest form. What use is it in a workshop?',
        reaction: 'Ghaydaa adds the carpenter’s question to the next meeting.',
      },
      {
        answer: 0,
        question: {
          ar: 'مُجَرَّدُ نَمُوذَجٍ؟ ذَكِّرِينِي كَيْفَ عَرَفَهُ الصَّبِيُّ.',
          tr: 'Mujarradu namūdhaj? Dhakkirīnī kayfa ʿarafahu ṣ-ṣabī.',
          en: 'Only a model? Remind me how the boy knew what it was.',
        },
        clue: 'Use the argument for naming things by what you see.',
        reaction: 'A boy draws a nail in the margin of your answer.',
      },
    ],
  },
  'PRO-11': {
    person: 'Safwan',
    from: [16, 1],
    options: [
      [13, 1],
      [7, 1],
      [15, 0],
    ],
    rows: [
      {
        answer: 1,
        question: {
          ar: 'عَلَى الْمُنَادِي أَنْ يُظْهِرَ تَذْكِرَتَهُ. كَيْفَ قَدَّمَ الْحَمَّالُ رَفِيقَهُ؟',
          tr: 'ʿAla l-munādī an yuẓhira tadhkiratah. Kayfa qaddama l-ḥammālu rafīqah?',
          en: 'The caller has to show a ticket. How did the porter introduce his companion?',
        },
        clue: 'Look at the first time the porter speaks of the chair as a person.',
        reaction: 'The actors swap hats at the beginning of their encore.',
      },
      {
        answer: 2,
        question: {
          ar: 'عَلَيْهِمَا أَنْ يَنْتَظِرَا. مَتَى تَصِلُ الْعَرَبَةُ الثَّانِيَةُ؟',
          tr: 'ʿAlayhimā an yantaẓirā. Matā taṣilu l-ʿarabatu th-thāniyah?',
          en: 'They’ll have to wait. When will the second cart arrive?',
        },
        clue: 'Find the line containing a day of the week.',
        reaction: 'The actor puts the date of the next show on the side of his chair.',
      },
    ],
  },
  'PRO-12': {
    person: 'Mum',
    from: [16, 0],
    options: [
      [13, 1],
      [15, 1],
      [14, 1],
    ],
    rows: [
      {
        answer: 0,
        question: {
          ar: 'هَذَا خَطِّي. مَنْ عَلَّمَنِي الْقِرَاءَةَ؟',
          tr: 'Hādhā khaṭṭī. Man ʿallamani l-qirāʾah?',
          en: 'My own handwriting. Who taught me to read?',
        },
        clue: 'The answer is on the mountain.',
        reaction: 'Mum asks you to send that line to Sakina in her own hand.',
      },
      {
        answer: 2,
        question: {
          ar: 'كَتَبْتِ حِكَايَتِي. كَمْ مِنَ الْوَقْتِ قَضَيْنَا مَعًا عِنْدَ عَوْدَتِي؟',
          tr: 'Katabti ḥikāyatī. Kam mina l-waqti qaḍaynā maʿan ʿinda ʿawdatī?',
          en: 'You wrote down my story. How much time did we have together when I got home?',
        },
        clue: 'Read back the length of that evening.',
        reaction: 'She takes the pen and adds her name to the page.',
      },
    ],
  },
};
export function readerQuestion(w, bound) {
  const request = requests[w.id];
  if (!request || bound.length !== w.pages.length) return null;
  const { from, options, person } = request;
  const selected = ([page, line]) => bound[page][line];
  const quote = (pair) => w.pages[pair[0]].parts[pair[1]][selected(pair)];
  return {
    ...request.rows[selected(from)],
    person,
    echo: quote(from),
    choices: options.map(quote),
  };
}
