// A reader can change the invitation. Only the index of a printed line travels
// with their journey. Unchosen and deliberately left blank are different.
export const cardKey = 'gogo-revamp:camp-seat-v1';
export const widadId = 'SHE-7-18';
export const voices = [
  {
    word: 'زَيْدٌ',
    name: 'Zayd',
    ar: 'بَعَثَ إِلَيَّ زَيْدٌ بِسَبْعِ حَصَيَاتٍ وَسَأَلَنِي أَنْ أَضَعَ وَاحِدَةً عَلَى كُلِّ وَرَقَةٍ.',
    en: 'Zayd sent me seven pebbles. He wants me to put one on each page.',
  },
  {
    word: 'مَهَا',
    name: 'Maha',
    feminine: true,
    ar: 'وَضَعْتُ لِمَهَا مَقْعَدًا عِنْدَ الْبَابِ. تَقْرَأُ الْآنَ جَالِسَةً ثُمَّ تَقُومُ لِتَسْمَعَ الْفَرْقَ.',
    en: 'I left a chair by the door for Maha. She reads sitting down, then stands to hear the difference.',
  },
  {
    word: 'حَنَانُ',
    name: 'Hanan',
    feminine: true,
    ar: 'جَاءَتْ حَنَانُ بِسِتَارَتِهَا. قَالَتْ لِي إِنَّ لِلْحِكَايَةِ وَقْتًا وَلِلْكِتَابَةِ وَقْتًا.',
    en: 'Hanan brought her curtain. She tells me there’s a time to tell a story and a time to write one.',
  },
  {
    word: '…',
    name: 'Leave a space',
    ar: 'تَرَكْتُ الْبِطَاقَةَ خَالِيَةً. هَذَا الْمَسَاءَ جَلَسْنَا فِي الْحَلْقَةِ حَتَّى طَلَبَ أَصْغَرُنَا الْكَلَامَ.',
    en: 'I kept the card blank. This evening we sat in the circle until the youngest asked for a turn.',
  },
];
export function invitationLine(choice) {
  const teller = voices[choice - 1];
  if (!teller || teller.word === '…') {
    return {
      ar: 'وَفِي الْغَدِ سَيَرْوِي الْحِكَايَةَ…',
      en: 'And tomorrow the storyteller will be …',
    };
  }
  const verb = teller.feminine ? 'سَتَرْوِي' : 'سَيَرْوِي';
  return {
    ar: `وَفِي الْغَدِ ${verb} الْحِكَايَةَ ${teller.word}.`,
    en: teller.name + ' will tell the story tomorrow.',
  };
}
export const isCard = (n) => Number.isInteger(n) && n >= 1 && n <= voices.length;
function current(db) {
  const s = db.getItem(cardKey);
  if (s === null) return 0;
  const n = Number(s);
  return isCard(n) && String(n) === s ? n : null;
}
export function seat(storage) {
  try {
    return current(storage ?? globalThis.localStorage) ?? 0;
  } catch {
    return 0;
  }
}
export function invite(base, n, storage) {
  if (!isCard(n) || !(base === 0 || isCard(base))) return false;
  try {
    const db = storage ?? globalThis.localStorage;
    if (current(db) !== base) return false;
    db.setItem(cardKey, String(n));
    return true;
  } catch {
    return false;
  }
}
export function burhanReply(storage) {
  const row = voices[seat(storage) - 1];
  return row ? { kind: 'line', who: 'Burhan', whoAr: 'بُرْهَانُ', ar: row.ar, en: row.en } : null;
}
