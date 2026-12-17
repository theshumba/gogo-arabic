// Reader inventions stay on loose pages. Keep these separate from Hind's book.
// Optional play after the investigation. No study credit or personal text saved.
export const starts = [
  {
    name: 'A gift',
    ar: 'أَخْفَى الْغُلَامُ الطَّبَقَ خَلْفَ ظَهْرِهِ، ثُمَّ تَذَكَّرَ أَنَّهُ وَحْدَهُ عَلَى السَّطْحِ.',
    en: 'The boy hid the dish behind his back. Then he remembered he was alone on the roof.',
  },
  {
    name: 'A promise',
    ar: 'وَعَدَ الْغُلَامُ أُمَّهُ أَلَّا يَنْزِلَ عَنِ السَّطْحِ حَتَّى تَعُودَ. وَبَيْنَ يَدَيْهِ طَبَقٌ مِنْ طِينٍ.',
    en: 'The boy had promised his mother he would stay on the roof until she came back. In his hands was a clay dish.',
  },
  {
    name: 'A shadow',
    ar: 'طَالَ ظِلُّ الْغُلَامِ حَتَّى بَلَغَ آخِرَ السَّطْحِ. فَقَالَ «سَبَقَنِي ظِلِّي إِلَى الدَّرَجِ!»',
    en: 'The boy’s shadow grew until it reached the far end of the roof. “My shadow has beaten me to the stairs!”',
  },
];

export const signs = [
  {
    name: 'Orange blossom',
    part: 1,
    position: 0,
    ar: 'وَهَبَّتْ مِنْ نَاحِيَةِ السُّوقِ رِيحٌ خَفِيفَةٌ، فَشَمَّ رَائِحَةَ زَهْرِ النَّارَنْجِ الَّتِي كَانَ يَجِدُهَا كُلَّمَا فَتَحَ صُنْدُوقَ الثِّيَابِ.',
    en: 'A breeze came from the market. He smelt the scent of bitter orange blossom that rose to meet him whenever he opened the clothes chest.',
    word: 'الرَّائِحَةُ',
    clue: 'the scent',
    ask: 'وَلَوْ كَانَ تَحْتَ السَّطْحِ بَائِعُ زَهْرٍ، أَكَانَ الْغُلَامُ يَثِقُ بِأَنْفِهِ؟',
    question: 'If a flower seller stood below the roof, would the boy still trust his nose?',
  },
  {
    name: 'Three knocks',
    part: 2,
    position: 2,
    ar: 'وَسَمِعَ دَقَّةً عَلَى الْبَابِ، ثُمَّ دَقَّتَيْنِ سَرِيعَتَيْنِ. مَا تَعَلَّمَ أَحَدٌ مِنْ إِخْوَتِهِ تِلْكَ الدَّقَّةَ.',
    en: 'He heard one knock on the door, then two in quick succession. None of his brothers had learnt that knock.',
    word: 'الدَّقَّةُ',
    clue: 'the knock',
    ask: 'هَلْ كَانَ يَعْرِفُهَا لَوْ سَمِعَ الدَّقَّتَيْنِ الْأَخِيرَتَيْنِ وَحْدَهُمَا؟',
    question: 'Would he have known her if he had heard just the last two knocks?',
  },
  {
    name: 'A patch of sky',
    part: 4,
    position: 1,
    ar: 'وَمَرَّتْ تَحْتَهُ مِظَلَّةٌ حَمْرَاءُ. وَعَلَى الْقُمَاشِ رَأَى رُقْعَةً زَرْقَاءَ تُشْبِهُ طَائِرَتَهُ الْوَرَقِيَّةَ.',
    en: 'A red parasol passed below. On the cloth he saw a blue patch that looked like his paper kite.',
    word: 'الرُّقْعَةُ',
    clue: 'the patch',
    ask: 'لَوْ طَوَتْ أُمُّهُ الْمِظَلَّةَ، أَيْنَ كَانَ يَبْحَثُ عَنِ السَّمَاءِ الزَّرْقَاءِ؟',
    question: 'If his mother folded the parasol, where would he look for the blue sky?',
  },
];

export const hinge = {
  ar: 'وَبِهَا عَرَفَ أُمَّهُ.',
  en: 'And by it he recognised his mother.',
};

export function onPaper({ start, sign, writing }) {
  return (
    [
      'بِدَايَةٌ مِنْ عِنْدِي',
      starts[start].ar,
      writing.trim(),
      signs[sign].ar,
      '٣',
      hinge.ar,
      'مِنْ بَاسِمٍ',
      signs[sign].ask,
    ]
      .filter(Boolean)
      .join('\n\n') + '\n'
  );
}
