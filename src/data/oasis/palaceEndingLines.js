import{PALACE_AUDIENCE_LINES as prior}from'./palaceAudienceLines.js';
export const PALACE_ENDING_LINES={
  "pePageQuestion": {
    "ar": "كَمْ صَفْحَةً جَمَعْتَ بِالْفِعْلِ؟",
    "en": "How many pages have you actually collected?",
    "source": "Original fictional fully-vowelled fusha, no historical/scripture quotation; qualified/native review pending."
  },
  "peEight": {
    "ar": "جَمَعْتُ الصَّفَحَاتِ الثَّمَانِي، وَأَحْتَفِظُ بِسِجِلِّ كُلِّ صَفْحَةٍ.",
    "en": "I collected the eight pages and retain the record of each page.",
    "source": "Original fictional fully-vowelled fusha, no historical/scripture quotation; qualified/native review pending."
  },
  "peSeven": {
    "ar": "جَمَعْتُ سَبْعَ صَفْحَاتٍ فَقَطْ.",
    "en": "I collected only seven pages.",
    "source": "Original fictional fully-vowelled fusha, no historical/scripture quotation; qualified/native review pending."
  },
  "peNextQuestion": {
    "ar": "مَاذَا تَفْعَلُ بَعْدَ تَجْمِيعِ الْمَخْطُوطِ؟",
    "en": "What will you do after assembling the manuscript?",
    "source": "Original fictional fully-vowelled fusha, no historical/scripture quotation; qualified/native review pending."
  },
  "peContinue": {
    "ar": "أَعُودُ إِلَى النَّاسِ، وَأُوَاصِلُ الْمُمَارَسَةَ وَالْعَمَلَ.",
    "en": "I return to the people and continue practice and work.",
    "source": "Original fictional fully-vowelled fusha, no historical/scripture quotation; qualified/native review pending."
  },
  "peCertificate": {
    "ar": "هٰذَا الْمَخْطُوطُ شَهَادَةٌ عَلَى إِتْقَانِ كُلِّ مَهَارَةٍ.",
    "en": "This manuscript certifies mastery of every skill.",
    "source": "Original fictional fully-vowelled fusha, no historical/scripture quotation; qualified/native review pending."
  },
  "peAssembly": {
    "ar": "أُرَتِّبُ مَرَاجِعَ الصَّفَحَاتِ الثَّمَانِي، وَأُبْقِي الْأَصْلَ وَالتَّصْحِيحَ.",
    "en": "I order the eight page references and keep the original and correction.",
    "source": "Original fictional fully-vowelled fusha, no historical/scripture quotation; qualified/native review pending."
  },
  "peErase": {
    "ar": "أُرَتِّبُ بَعْضَ الصَّفَحَاتِ، وَأَحْذِفُ الْأَصْلَ.",
    "en": "I order some pages and remove the original.",
    "source": "Original fictional fully-vowelled fusha, no historical/scripture quotation; qualified/native review pending."
  },
  "peAcknowledgeQuestion": {
    "ar": "هَلْ وَضَعْتَ الْمَخْطُوطَ عَلَى هٰذَا الْمَكْتَبِ؟",
    "en": "Did you place the manuscript on this desk?",
    "source": "Original fictional fully-vowelled fusha, no historical/scripture quotation; qualified/native review pending."
  },
  "pePlaced": {
    "ar": "نَعَمْ، وَضَعْتُهُ هُنَا، وَبَقِيَتْ سِجِلَّاتُ الصَّفَحَاتِ.",
    "en": "Yes, I placed it here and the page records remain.",
    "source": "Original fictional fully-vowelled fusha, no historical/scripture quotation; qualified/native review pending."
  },
  "peClaimed": {
    "ar": "لَا، قُلْتُ إِنَّنِي وَضَعْتُهُ فَقَطْ.",
    "en": "No, I only said that I placed it.",
    "source": "Original fictional fully-vowelled fusha, no historical/scripture quotation; qualified/native review pending."
  }
,'peSequenceQuestion':{...prior['paSequenceQuestion'],source:'Exact frozen Audience model paSequenceQuestion; native review pending.'},'peGardenBeforeCouncil':{...prior['paGardenBeforeCouncil'],source:'Exact frozen Audience model paGardenBeforeCouncil; native review pending.'},'peCouncilBeforeGarden':{...prior['paCouncilBeforeGarden'],source:'Exact frozen Audience model paCouncilBeforeGarden; native review pending.'},'peKeepQuestion':{...prior['paKeepQuestion'],source:'Exact frozen Audience model paKeepQuestion; native review pending.'},'peKeep':{...prior['pauKeep'],source:'Exact frozen Audience model paKeep; native review pending.'},'peRemoveOriginal':{...prior['pauErase'],source:'Exact frozen Audience model paErase; native review pending.'},'peClarifyQuestion':{...prior['paClarifyQuestion'],source:'Exact frozen Audience model paClarifyQuestion; native review pending.'},'peRepeat':{...prior['paRepeat'],source:'Exact frozen Audience model paRepeat; native review pending.'},'peNoRepeat':{...prior['paNoRepeat'],source:'Exact frozen Audience model paNoRepeat; native review pending.'}};
export const palaceEndingLine=id=>PALACE_ENDING_LINES[id];
