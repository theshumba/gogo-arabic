import { canonical } from '../study/text.js';

export const letter = 'MUM-CST-4';
export const invitation = {
  parts: [
    [
      ['يَا أُمِّي،', 'Mum,'],
      ['يَا أُمِّي الْحَبِيبَةُ،', 'Dear Mum,'],
      ['يَا أُمِّي، أَنَا مَعَكِ.', 'Mum, I’m here with you.'],
    ],
    [
      ['إِنْ شِئْتِ،', 'if you like,'],
      ['إِنْ كَانَ الْوَقْتُ يُنَاسِبُكِ،', 'if this is a good time for you,'],
      ['إِنْ لَمْ يُحْزِنْكِ ذَلِكَ،', 'if it won’t upset you,'],
    ],
    [
      ['هَلْ لِي أَنْ أَسْأَلَكِ', 'may I ask you'],
      ['أَتُحِبِّينَ أَنْ تُحَدِّثِينِي', 'would you like to tell me'],
      ['أَتَذْكُرِينَ شَيْئًا', 'do you remember something'],
    ],
    [
      ['عَنِ الْبَحْرِ؟', 'about the sea?'],
      ['عَنْ يَوْمٍ عَلَى السَّاحِلِ؟', 'about a day at the coast?'],
      ['عَنْ بَيْتِ لُبَابَةَ عِنْدَ الْبَحْرِ؟', 'about Lubaba’s house by the sea?'],
      [
        'عَنِ الرِّسَالَةِ الَّتِي جَاءَتْكِ فِي الْمِينَاءِ؟',
        'about the letter that came to you in the harbour?',
      ],
    ],
  ],
  wait: [
    'وَإِنْ أَحْبَبْتِ تَرَكْنَا هَذَا الْحَدِيثَ لِلَيْلَةٍ أُخْرَى.',
    'Or we could save that conversation for another night.',
  ],
};

// Check the topic only. There is no classifier for another person’s intent.
// The invitation to defer belongs to the speaker and appears in every route.
export function aboutTheSea(raw) {
  const words = canonical(raw, false).toLowerCase().split(' ').filter(Boolean);
  return (
    words.length >= 2 &&
    words.some(
      (word) =>
        /^(sea|seaside|seashore|water|ocean|waves?|harbou?r|port|shore|quay|coast|beach|lubaba)$/u.test(
          word
        ) ||
        /^(?:و|ف)?(?:ب|ك|ل)?(?:ال|ل)?(?:بحر|شاط[ئء]|ميناء|مرف[أا]|موج|ساحل|رصيف|ماء|لبابة|لبابه)(?:ك|كم|ها|ه|نا|ي|ات|ة)?$/u.test(
          word
        )
    )
  );
}
export function inviteLine(choices, lang) {
  return invitation.parts.map((group, i) => group[choices[i]]?.[lang] ?? '…').join(' ');
}
