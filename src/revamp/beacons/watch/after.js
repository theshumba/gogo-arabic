// Revisit a place after its three crews are safe. The note asks for a tool
// by use. The answers name the tools. An English gloss stays optional.
const job = (need, en, options, thanks, done) => ({
  need: { ar: need, en },
  items: options.split('|').map((v) => {
    const [ar, en] = v.split('/');
    return { ar, en };
  }),
  thanks: { ar: thanks, en: done },
});
const posted = [
  job(
    'نُرِيدُ أَنْ نَحْمِلَ التِّينَ وَأَنْ يَمُرَّ الْهَوَاءُ بَيْنَ الثِّمَارِ.',
    'We need to carry figs and let air pass between the fruit.',
    'سَلَّةٌ مِنَ الْقَصَبِ/a reed basket|قَارُورَةٌ مَخْتُومَةٌ/a sealed bottle|صُنْدُوقٌ مُحْكَمٌ/a tight box',
    'فِي السَّلَّةِ مَكَانٌ لِمِصْبَاحٍ أَيْضًا.',
    'There is room in the basket for a lamp too.'
  ),
  job(
    'عِنْدَ الْبَابِ لَوْحٌ مِنْ نُحَاسٍ. نُرِيدُ أَنْ نُعِيدَ إِلَيْهِ لَمَعَانَهُ.',
    'The sheet of copper by the door needs its shine back.',
    'خِرْقَةٌ لِلصَّقْلِ/a polishing cloth|حَبْلٌ لِلرَّبْطِ/a rope for tying|مِفْتَاحٌ لِلْبَابِ/a door key',
    'رَأَيْنَا الشَّمْسَ فِي اللَّوْحِ مَرَّتَيْنِ.',
    'We saw the sun twice in the sheet.'
  ),
  job(
    'تَرَكْنَا عَلَى الْجِدَارِ مَكَانًا لِقِيَاسِ الْغَدِ. بِمَاذَا يَكْتُبُ التَّلَامِيذُ؟',
    'We left room on the wall for tomorrow’s reading. What will the pupils write with?',
    'طَبْشُورَةٌ/a piece of chalk|مِمْحَاةٌ/an eraser|مِسْطَرَةٌ/a ruler',
    'أَضَافَتْ هِنْدٌ خَطًّا تَحْتَ خَطِّ أَمْسِ.',
    'Hind added a line below yesterday’s.'
  ),
  job(
    'يَدُورُ حَجَرُ الْمَطْحَنَةِ مِنْ جَدِيدٍ. اِفْصِلِ الدَّقِيقَ النَّاعِمَ عَنِ الْخَشِنِ.',
    'The millstone is turning again. Separate the fine flour from the coarse.',
    'مُنْخُلٌ/a sieve|مِغْرَفَةٌ/a ladle|مِفْتَاحٌ/a key',
    'حَمَلْنَا الدَّقِيقَ إِلَى الْخَبَّازَةِ.',
    'We took the flour to the baker.'
  ),
  job(
    'نَشَرْنَا الْقُمَاشَ الَّذِي حَمَلَ الْخُبْزَ. ثَبِّتْهُ عَلَى الْحَبْلِ لِئَلَّا يَطِيرَ.',
    'We hung out the cloth that carried the bread. Fasten it to the line so it will not blow away.',
    'مِشْبَكٌ/a peg|مِقَصٌّ/scissors|إِبْرِيقٌ/a jug',
    'جَفَّ الْقُمَاشُ وَبَقِيَتِ الْعُقَدُ.',
    'The cloth dried and the knots remained.'
  ),
  job(
    'أَرَادَ الْمُسَافِرَانِ شُرْبَ مَاءٍ مِنَ الْبِئْرِ. بِمَ نَرْفَعُهُ مِنَ الْقَاعِ؟',
    'The two travellers wanted a drink from the well. What will bring it up from the bottom?',
    'دَلْوٌ/a bucket|سَلَّةٌ مَفْتُوحَةٌ/an open basket|شَبَكَةٌ/a net',
    'شَرِبَا وَمَلَآ قَارُورَةً لِلطَّرِيقِ.',
    'They drank and filled a bottle for the road.'
  ),
  job(
    'اِشْتَعَلَ الْمِصْبَاحُ وَلَكِنَّ الرِّيحَ تَصِلُ إِلَى اللَّهَبِ. ضَعْ حَاجِزًا شَفَّافًا حَوْلَهُ.',
    'The lamp is lit but the wind reaches the flame. Put a clear shield around it.',
    'زُجَاجَةُ الْمِصْبَاحِ/lamp glass|غِطَاءٌ مِنْ صُوفٍ/a wool cover|لَوْحٌ مِنْ خَشَبٍ/a wooden board',
    'صَارَ الْقَادِمُ يَرَى النُّورَ مِنْ بَعِيدٍ.',
    'New arrivals can see the light from far away.'
  ),
  job(
    'عَادَ النَّجَّارُ إِلَى الرَّصِيفِ. يَحْتَاجُ إِلَى مَا يَدُقُّ بِهِ الْمَسَامِيرَ.',
    'The boatwright is back on the slip. He needs something to drive the nails.',
    'مِطْرَقَةٌ/a hammer|مِنْشَارٌ/a saw|مِبْرَدٌ/a file',
    'عَادَ الْقَارِبُ إِلَى الْمَاءِ قَبْلَ الظُّهْرِ.',
    'The boat was back in the water before noon.'
  ),
  job(
    'يُسَجِّلُ الْعُمَّالُ اِرْتِفَاعَ الْمَاءِ. نُرِيدُ عَمُودًا عَلَيْهِ خُطُوطٌ مُتَسَاوِيَةٌ.',
    'The workers record the water level. We need a post with evenly spaced lines.',
    'مِقْيَاسُ الْمَاءِ/a water gauge|مِيزَانُ الْمِلْحِ/salt scales|مِصْبَاحُ الرَّصِيفِ/a pier lamp',
    'وَافَقَ الْقِيَاسُ رَسْمَ الْمَدْرَسَةِ.',
    'The reading agreed with the school’s chart.'
  ),
  job(
    'لِكُلِّ نِصْفٍ مِنَ الرِّسَالَةِ حَافَّةٌ مُمَزَّقَةٌ. نُرِيدُ أَنْ نَجْمَعَ النِّصْفَيْنِ.',
    'Each half of the letter has a torn edge. We want to join them.',
    'صَمْغٌ/glue|مِبْرَاةٌ/a sharpener|خَتْمٌ/a seal',
    'صَارَ السَّطْرُ وَاحِدًا وَفَهِمْنَا الْأَمْرَ.',
    'The line was whole and we understood the order.'
  ),
  job(
    'وَصَلَ الْحَسَاءُ إِلَى السُّوقِ. بِمَ نَغْرِفُهُ لِسِتَّةٍ مِنَ الْعُمَّالِ؟',
    'The soup reached the market. What can we use to serve six workers?',
    'مِغْرَفَةٌ/a ladle|شَوْكَةٌ/a fork|مُنْخُلٌ/a sieve',
    'بَقِيَ فِي الْقِدْرِ نَصِيبٌ لِلسَّائِقِ.',
    'A share for the driver was left in the pot.'
  ),
  job(
    'أَرْسَلَ الْمُسَافِرَانِ خَرِيطَةً. اِحْمِهَا مِنَ الْمَطَرِ مِنْ غَيْرِ أَنْ تَطْوِيَهَا.',
    'The travellers sent a map. Keep the rain off it without folding it.',
    'أُنْبُوبٌ مُغْلَقٌ/a sealed tube|ظَرْفٌ صَغِيرٌ/a small envelope|مِشْبَكٌ/a peg',
    'بَلَغَتِ الْخَرِيطَةُ الْقَرْيَةَ جَافَّةً.',
    'The map reached the village dry.'
  ),
  job(
    'تَرْسُمُ سَلْمَى تَعَرُّجَ السَّاحِلِ. تَحْتَاجُ إِلَى خَطٍّ يَسْهُلُ مَحْوُهُ.',
    'Salma is drawing the bends in the coastline. She needs a line that is easy to erase.',
    'قَلَمُ رَصَاصٍ/a pencil|حِبْرٌ ثَابِتٌ/permanent ink|إِزْمِيلٌ/a chisel',
    'رَسَمَتْ مَكَانَ الْمِصْبَاحِ الثَّانِي.',
    'She marked the position of the second lamp.'
  ),
  job(
    'رَأَيْنَا اللَّمْعَةَ الْقَصِيرَةَ. نُرِيدُ أَنْ نَقِيسَ الزَّمَنَ بَيْنَهَا وَبَيْنَ الطَّوِيلَةِ.',
    'We saw the short flash. We want to measure the time between it and the long one.',
    'سَاعَةٌ/a clock|مِسْطَرَةٌ/a ruler|عَدَسَةٌ/a lens',
    'بَيْنَ اللَّمْعَتَيْنِ ثَلَاثُ ثَوَانٍ.',
    'There are three seconds between the flashes.'
  ),
  job(
    'نَرَى اللَّوْحَ عِنْدَ الْمِينَاءِ وَلَا نَرَى خَطَّ الْيَوْمِ. قَرِّبْ صُورَتَهُ إِلَيْنَا.',
    'We see the board at the harbour but not today’s mark. Bring its image closer to us.',
    'مِنْظَارٌ/a telescope|مِصْبَاحٌ/a lamp|مِرْآةٌ صَغِيرَةٌ/a small mirror',
    'اِنْخَفَضَ الْمَاءُ قَلِيلًا.',
    'The water fell a little.'
  ),
  job(
    'بَلَّلَ الْمَطَرُ وَرَقَةَ الطَّحَّانِ. مَاذَا نَضَعُ عَلَيْهَا لِيَمْتَصَّ الْمَاءَ؟',
    'Rain soaked the miller’s page. What can we lay on it to soak up the water?',
    'وَرَقٌ نَشَّافٌ/blotting paper|لَوْحُ زُجَاجٍ/a pane of glass|صَفِيحَةُ نُحَاسٍ/a copper sheet',
    'جَفَّتِ الْوَرَقَةُ وَبَقِيَتِ الْكَلِمَاتُ.',
    'The paper dried and the words remained.'
  ),
  job(
    'أَعَادَ الْعُمَّالُ الْقُمَاشَ وَفِيهِ ثَقْبٌ. عِنْدِي خَيْطٌ، فَمَاذَا يَنْقُصُنِي لِلْخِيَاطَةِ؟',
    'The workers returned the cloth with a hole. I have thread. What else do I need to sew?',
    'إِبْرَةٌ/a needle|كُوبٌ/a cup|مِشْطٌ/a comb',
    'بَقِيَ أَثَرُ الْخَيْطِ بَيْنَ عُقْدَتَيْنِ.',
    'The stitch shows between two knots.'
  ),
  job(
    'لِكُلِّ مُسَافِرٍ بَطَّانِيَّةٌ وَسْرِيرٌ. ضَعْ شَيْئًا لَيِّنًا تَحْتَ رَأْسِ كُلِّ وَاحِدٍ.',
    'Each traveller has a blanket and a bed. Put something soft under each head.',
    'وِسَادَةٌ/a pillow|حَقِيبَةُ أَدَوَاتٍ/a toolbox|لَوْحٌ/a plank',
    'تَرَكَا خَرِيطَةً فَوْقَ الْوِسَادَةِ.',
    'They left a map on the pillow.'
  ),
];
export const notes = posted;
export const orderFor = (id) =>
  [
    [2, 0, 1],
    [0, 2, 1],
    [2, 1, 0],
    [1, 2, 0],
    [1, 0, 2],
    [0, 1, 2],
  ][[4, 1, 2, 5, 3, 0, 3, 0, 1, 2, 4, 5, 1, 2, 4, 0, 5, 3][id]];
export function deliver(s, id, item) {
  const w = s.watch;
  if (
    !Number.isInteger(id) ||
    !notes[id] ||
    !w?.records[id % 6] ||
    s.active ||
    w.active ||
    ![0, 1, 2, 3].includes(item)
  )
    return s;
  const after = w.after ? [...w.after] : Array(18).fill(-1);
  const answer = after[id];
  if (answer >= 3) return s;
  if (item === 0) {
    after[id] = answer < 0 ? 3 : 4 + answer;
    const areas = s.areas.map((a, i) => (i === id ? { ...a, peace: Math.max(1, a.peace) } : a));
    return { ...s, watch: { ...w, after }, areas, boards: s.boards + 1 };
  }
  if (answer === -1) after[id] = item === 3 ? 2 : 0;
  return { ...s, watch: { ...w, after } };
}
