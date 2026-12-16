// Alternatives belong to the same place in the sentence. Even the final
// tap asks the reader to distinguish the meaning or an inflection.
const words = `1|بِكَمْ|How much|أَيْنَ|Where|هَذِهِ|this one, feminine|تِلْكَ|that one, feminine|الْقَلَمُ؟|the pen|الصُّنْدُوقُ؟|the chest
2|كَمْ|How many|أَيْنَ|Where|النَّافِذَتَيْنِ|of the windows|السُّلَّمَيْنِ|of the ladders|أَضْيَقُ؟|is narrower|أَوْسَعُ؟|is wider
3|هَلْ يَغْلِي|Does it boil|هَلْ يَتَجَمَّدُ|Does it freeze|الزَّيْتُ|the oil|اللَّبَنُ|the milk|إِذَا جَفَّفْنَاهَا؟|if we dry it|إِذَا أَفْرَغْنَاهَا؟|if we empty it
4|مَتَى|When|بِكَمْ|How much|أَحْمِلُ|do I carry|أَتْرُكُ|do I leave|الْخَيَّاطَ؟|the tailor|النَّسَّاجَ؟|the weaver
5|أَيْنَ|Where|هَلْ|Is it|الْحَقِيبَتَيْنِ|of the bags|الْكُرَّاسَتَيْنِ|of the notebooks|أَثْقَلُ؟|is heavier|أَطْوَلُ؟|is longer
6|هَلْ تَسْمَعُنِي|Can you hear me|هَلْ تَعْرِفُنِي|Do you know me|إِذَا تَكَلَّمْتُ|if I speak|إِذَا نَادَيْتُ|if I call|أَمَامَهَا؟|in front of it|بِجَانِبِهَا؟|beside it
7|مَتَى|When|أَيْنَ|Where|يَصْبَغُ|dyes|يَخِيطُ|sews|الْأَلْوَاحَ؟|the boards|الْأَسْمَاءَ؟|the names
8|هَلْ|Is it|مَاذَا|What|الدُّكَّانَيْنِ|of the shops|الطَّرِيقَيْنِ|of the routes|أَبْعَدُ؟|is further|أَجَدُّ؟|is newer
9|مَتَى|When|لِمَاذَا|Why|مَزَّقَ|tore|بَاعَ|sold|خَيْطِي؟|my thread|طَائِرَتِي؟|my kite
10|هَلْ يَطِيرُ|Will it fly|هَلْ يَجِفُّ|Will it dry|الذَّيْلُ|the tail|الْوَرَقُ|the paper|إِذَا طَوَيْنَاهُ؟|if we fold it|إِذَا لَوَّنَّاهُ؟|if we colour it
11|أَيْنَ|Where|مَتَى|When|الْجِسْرَيْنِ|of the bridges|الْفُرْنَيْنِ|of the ovens|أَطْوَلُ؟|is longer|أَهْدَأُ؟|is quieter
12|مَاذَا يَخْتَفِي|What disappears|مَاذَا نَسْمَعُ|What do we hear|إِذَا غَطَّيْنَا|if we cover|إِذَا قَلَبْنَا|if we turn over|الْمِسْمَارَ؟|the nail|الْجِدَارَ؟|the wall
13|مِنْ أَيْنَ|From where|بِكَمْ|How much|الصِّينِيَّتَيْنِ|of the trays|الْخَطَّيْنِ|of the lines|أَرْخَصُ؟|is cheaper|أَقْدَمُ؟|is older
14|لِمَاذَا|Why|مَتَى|When|بَاعَ|sold|أَكَلَ|ate|الْخُبْزَ؟|the bread|الرَّغِيفَ؟|the loaf
15|مَتَى|When|كَمْ|How many|الْمِيزَانَيْنِ|of the scales|الصُّنْدُوقَيْنِ|of the chests|أَثْقَلُ؟|is heavier|أَغْلَى؟|costs more
16|هَلْ يَطُولُ|Will it grow longer|هَلْ يَثْقُلُ|Will it get heavier|الْقَلَمُ|the pen|الطَّحِينُ|the flour|إِذَا قِسْنَاهُ؟|if we measure it|إِذَا قَرَأْنَاهُ؟|if we read it
17|هَلْ يَرْتَفِعُ|Will it rise|هَلْ يَطِيرُ|Will it fly|لَكُمْ|for you all|لِوَاحِدٍ|for one|إِذَا قُمْنَا مَعًا؟|if we stand up together|إِذَا جَلَسْتُ وَحْدِي؟|if I sit alone
18|مَنْ مَحَا|Who erased|مَنْ قَرَأَ|Who read|هَذِهِ|this one, feminine|تِلْكَ|that one, feminine|الْعُنْوَانَ؟|the title|الْخَبَرَ؟|the notice
19|مِنْ أَيْنَ|From where|كَيْفَ|How|الْكِتَابَيْنِ|of the books|الْخَتْمَيْنِ|of the seals|أَطْوَلُ؟|is longer|أَغْمَضُ؟|is less clear
20|هَلْ تَكْبُرُ|Will it grow|هَلْ تَطْفُو|Will it float|التَّمْرَةُ|the date|الْبَذْرَةُ|the seed|إِذَا خِطْنَا الْكِيسَ؟|if we sew the bag|إِذَا غَسَلْنَا الْكِيسَ؟|if we wash the bag
21|مِنْ مَتَى|Since when|مَعَ مَنْ|With whom|يَنَامُ|does he sleep|يَأْكُلُ|does he eat|الْخَبَّازُ؟|the baker|الْكَاتِبُ؟|the clerk
22|هَلْ أَسْمَعُهَا|Will I hear it|هَلْ أَحْفَظُهَا|Will I memorise it|إِذَا كَتَبْتُ|if I write|إِذَا نِمْتُ|if I sleep|فِي الْخَلْفِ؟|at the back|خَارِجَ الصَّفِّ؟|outside the class
23|لِمَاذَا|Why|أَيْنَ|Where|الْمَكَانَيْنِ|of the places|الْمُعَلِّمَيْنِ|of the teachers|أَصْعَبُ؟|is harder|أَطْوَلُ؟|is longer
24|هَلْ لَكَ|May you|هَلْ لَهَا|May she|أَنْ أَمْحُوَ|erase|أَنْ أَنْسَى|forget|اسْمَكَ هُنَا؟|your name here|اسْمِي هُنَاكَ؟|my name there`;
export const pieces = words.split('\n').map((row, i) => {
  const [n, ...parts] = row.split('|');
  if (Number(n) !== i + 1 || parts.length !== 12) throw Error('Missing writing desk line');
  return [0, 4, 8].map((k) => [k, k + 2].map((j) => ({ ar: parts[j], en: parts[j + 1] })));
});
