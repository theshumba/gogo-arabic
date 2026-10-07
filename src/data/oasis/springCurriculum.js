// Authored fully vowelled teaching forms; qualified language and recording review pending.
const review = 'pending-native-review';
const word = (ar, tr, en, icon, source) => ({ ar, tr, en, icon, source, review });
const path = (index) => `docs/learning-journey/letter-path.json:steps[${index}]`;
export const SPRING_COLOURS = ['color_red', 'color_blue', 'color_green', 'color_yellow', 'color_white', 'color_black'];
export const SPRING_WORDS = {
  taht: word('تَحْتَ', 'taḥta', 'below', 'position-below', path(13)),
  qamar: word('قَمَرٌ', 'qamar', 'moon', 'spring-moon', path(14)),
  lawn: word('لَوْنٌ', 'lawn', 'colour', 'spring-colours', path(15)),
  fawq: word('فَوْقَ', 'fawqa', 'above', 'position-above', path(16)),
  khalf: word('خَلْفَ', 'khalfa', 'behind', 'position-behind', 'authored place-adverb form; docs/complete-game/spring-learning-addition.md'),
  samaka: word('سَمَكَةٌ', 'samaka', 'a fish', 'spring-fish-study', 'src/data/vocabulary.json#fish_animal_1'),
  ...Object.fromEntries([
    ['red', 'أَحْمَرُ', 'aḥmar'], ['blue', 'أَزْرَقُ', 'azraq'], ['green', 'أَخْضَرُ', 'akhḍar'],
    ['yellow', 'أَصْفَرُ', 'aṣfar'], ['white', 'أَبْيَضُ', 'abyaḍ'], ['black', 'أَسْوَدُ', 'aswad'],
  ].map(([id, ar, tr]) => [`color_${id}`, word(ar, tr, id, `cloth-${id}`, `src/data/vocabulary.json#color_${id}; authored masculine nominative teaching form, not a noun-agreement rule`)])),
};
export const SPRING_LETTERS = [
  { letter: 'ء', name: 'hamza', sound: 'l_hamza', word: 'maa', twin: 'ع', tip: 'Find the small hamza at the end of the whole water word.' },
  { letter: 'ج', name: 'jīm', sound: 'l_jim', word: 'jamal', twin: 'ح', tip: 'The bowl-shaped letter has one dot below. ح has no dot.' },
  { letter: 'ح', name: 'ḥāʾ', sound: 'l_ha', word: 'taht', twin: 'ج', tip: 'Find the bowl-shaped letter without a dot in the word for below.' },
  { letter: 'ق', name: 'qāf', sound: 'l_qaf', word: 'qamar', twin: 'ف', tip: 'Look for the two dots above. ف has one dot above.' },
  { letter: 'و', name: 'wāw', sound: 'l_waw', word: 'lawn', twin: 'ر', tip: 'Look for the small rounded head and curved tail in the colour word.' },
  { letter: 'ف', name: 'fāʾ', sound: 'l_fa', word: 'fawq', twin: 'ق', tip: 'Find the letter with one dot above. ق has two dots above.' },
  { letter: 'ك', name: 'kāf', sound: 'l_kaf', word: 'birka', twin: 'ل', tip: 'Look at kaf in the middle of the whole pond word.' },
].map((step, index) => ({ ...step, source: path(index + 11), review }));
export const SPRING_STUDY = {
  springpool: { title: 'Words beside the Spring', words: ['maa','jamal','samaka','taht','jarra','tawila','sakhra','nakhla'] },
  reedbanks: { title: 'The colour bench', words: ['lawn', ...SPRING_COLOURS, 'nabta'] },
  waterfallledge: { title: 'Moon notes above the falls', words: ['qamar','fawq'] },
  caveentry: { title: 'Words behind the falls', words: ['khalf','birka'] },
};
export const SPRING_DISTRICT = { words: Object.values(SPRING_STUDY).flatMap((group) => group.words), strong: 0.97 };
export const SPRING_AUDIO = {
  ...SPRING_WORDS,
  ...Object.fromEntries([
    ['l_hamza', 'هَمْزَة'], ['l_jim', 'جِيم'], ['l_ha', 'حَاء'], ['l_qaf', 'قَاف'],
    ['l_waw', 'وَاو'], ['l_fa', 'فَاء'], ['l_kaf', 'كَاف'],
  ].map(([id, ar]) => [id, { ar, source: 'authored letter name from the approved Spring path', review }])),
};
