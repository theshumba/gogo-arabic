// The 28 letters by their usual English names, for "it starts with the letter ..." lines.
const NAMES = {
  'ا': 'alif', 'أ': 'alif', 'إ': 'alif', 'آ': 'alif', 'ب': 'bā', 'ت': 'tā', 'ث': 'thā', 'ج': 'jīm', 'ح': 'ḥā',
  'خ': 'khā', 'د': 'dāl', 'ذ': 'dhāl', 'ر': 'rā', 'ز': 'zāy', 'س': 'sīn', 'ش': 'shīn', 'ص': 'ṣād',
  'ض': 'ḍād', 'ط': 'ṭā', 'ظ': 'ẓā', 'ع': 'ʿayn', 'غ': 'ghayn', 'ف': 'fā', 'ق': 'qāf', 'ك': 'kāf',
  'ل': 'lām', 'م': 'mīm', 'ن': 'nūn', 'ه': 'hā', 'و': 'wāw', 'ي': 'yā',
};

// Harakat and other marks that sit on a letter (U+064B to U+065F, U+0670).
const MARK = /[ً-ٰٟ]/;

// Split the first letter (with its marks) from the rest, so it can be lit up on its own.
export function splitFirstLetter(word) {
  const chars = [...word];
  let end = 1;
  while (end < chars.length && MARK.test(chars[end])) end += 1;
  const base = chars[0];
  return { first: chars.slice(0, end).join(''), rest: chars.slice(end).join(''), name: NAMES[base] || null };
}
