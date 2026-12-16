// Existing counting stems with nominative endings and approved letter-path words, human review pending.
const review = 'pending-native-review';
const numbers = [
  ['وَاحِدٌ', 'wāḥid', 'one'], ['اِثْنَانِ', 'ithnān', 'two'], ['ثَلَاثَةٌ', 'thalātha', 'three'],
  ['أَرْبَعَةٌ', "arbaʿa", 'four'], ['خَمْسَةٌ', 'khamsa', 'five'], ['سِتَّةٌ', 'sitta', 'six'],
  ['سَبْعَةٌ', 'sabʿa', 'seven'], ['ثَمَانِيَةٌ', 'thamāniya', 'eight'], ['تِسْعَةٌ', 'tisʿa', 'nine'], ['عَشَرَةٌ', 'ʿashara', 'ten'],
];
export const GROVE_NUMBERS = numbers.map((_, index) => `num_${index + 1}`);
export const GROVE_WORDS = {
  nabta: { ar: 'نَبْتَةٌ', tr: 'nabta', en: 'plant', icon: 'seedling', source: 'docs/learning-journey/letter-path.json:steps[7]', review },
  khatam: { ar: 'خَاتَمٌ', tr: 'khātam', en: 'ring', icon: 'ring', source: 'docs/learning-journey/letter-path.json:steps[9]', review },
  raml: { ar: 'رَمْلٌ', tr: 'raml', en: 'sand', icon: 'sand', source: 'src/data/vocabulary.json#sand_w17', review },
  ...Object.fromEntries(numbers.map(([ar, tr, en], index) => [`num_${index + 1}`, { ar, tr, en, quantity: index + 1, icon: `quantity-${index + 1}`, source: `src/data/vocabulary.json#num_${index + 1}`, review }])),
};
export const GROVE_LETTERS = [
  { letter: 'ة', name: "tāʾ marbūṭa", sound: 'l_ta_marbuta', word: 'nabta', twin: 'ه', tip: 'Two dots above the rounded ending. Listen to the complete plant word.' },
  { letter: 'ل', name: 'lām', sound: 'l_lam', word: 'nakhla', twin: 'ا', tip: 'Look at the tall stem and its curved foot in the palm word.' },
  { letter: 'م', name: 'mīm', sound: 'l_mim', word: 'khatam', twin: 'ن', tip: 'Look at the small loop in the ring word.' },
  { letter: 'ر', name: 'rāʾ', sound: 'l_ra', word: 'tamr', twin: 'ز', tip: 'The curved letter has no dot. ز has a dot above.' },
].map((step, index) => ({ ...step, source: `docs/learning-journey/letter-path.json:steps[${index + 7}]`, review }));
export const GROVE_DISTRICT = { words: ['tibn', 'nabta', 'nakhla', 'khatam', 'tamr', 'raml', 'maa', 'bayt', 'tawila', 'jarra', ...GROVE_NUMBERS], strong: 0.97 };
