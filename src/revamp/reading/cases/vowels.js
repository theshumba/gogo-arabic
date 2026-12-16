// Keep a single discriminating mark when stripping every vowel would make
// three materially different instructions identical. 'at' counts letters
// from the beginning of the word, starting at zero. Only that mark is needed.
function grain(word) {
  return {
    word,
    at: 2,
    prompt: 'Mark the vowel on the letter ba.',
    clue: 'The mark on ba changes the meaning. Look at the three readings in the word tray.',
  };
}
export const vowels = {
  'CAS-LIB-11': { 0: grain('الْبُرِّ'), 4: grain('الْبَرِّ') },
};
