// Which of the forty numbered carts supplies the shelf each night?
// Both the painted plate and the text register use these numbers.
export const cartsInOrder = [
  2, 5, 3, 1, 8, 6, 9, 10, 12, 16, 14, 13, 20, 22, 19, 24, 29, 25, 27, 31, 37, 40, 33, 35,
];
export const landings = [
  'At the old door',
  'The covered bridge',
  'The mill on the hill',
  'The paper yard',
  'The inn steps',
  'The new reading room',
];

// Feminine ordinals agreeing with the cart. Show the nominative when the
// player reads a plate, including full, separately written compounds.
const units = [
  'الْأُولَى',
  'الثَّانِيَةُ',
  'الثَّالِثَةُ',
  'الرَّابِعَةُ',
  'الْخَامِسَةُ',
  'السَّادِسَةُ',
  'السَّابِعَةُ',
  'الثَّامِنَةُ',
  'التَّاسِعَةُ',
  'الْعَاشِرَةُ',
];
const teens = [
  'الْحَادِيَةَ',
  'الثَّانِيَةَ',
  'الثَّالِثَةَ',
  'الرَّابِعَةَ',
  'الْخَامِسَةَ',
  'السَّادِسَةَ',
  'السَّابِعَةَ',
  'الثَّامِنَةَ',
  'التَّاسِعَةَ',
];
const decades = ['الْعِشْرُونَ', 'الثَّلَاثُونَ', 'الْأَرْبَعُونَ'];
const ordinal = (n) =>
  n <= 10
    ? units[n - 1]
    : n < 20
      ? teens[n - 11] + ' عَشْرَةَ'
      : n % 10 === 0
        ? decades[n / 10 - 2]
        : (n % 10 === 1 ? 'الْحَادِيَةُ' : units[(n % 10) - 1]) +
          ' وَ' +
          decades[Math.floor(n / 10) - 2];
export const plates = Array.from({ length: 40 }, (_, i) => ({
  number: i + 1,
  ar: 'الْعَرَبَةُ ' + ordinal(i + 1),
  en: 'Cart ' + (i + 1),
}));
const groups = [
  'The first ten',
  'Eleven through twenty',
  'Twenty-one through thirty',
  'The last ten',
];
export const plateGroup = (n) => groups[Math.floor((n - 1) / 10)];
