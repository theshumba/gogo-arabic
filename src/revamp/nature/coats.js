import { paddockIds } from './companion.js';
// Share each adult's coat between the paddock, portrait, pier and saved trail photos.
const colours = [
  ['grayscale(1) sepia(1)', 'grayscale(1) brightness(1.6)', 'grayscale(1) brightness(3)'],
  ['none', 'grayscale(1) brightness(.45)', 'grayscale(1) brightness(1.2)'],
  ['none', 'brightness(.52)', 'sepia(1) brightness(.63)'],
  ['none', 'grayscale(1) brightness(.53)', 'grayscale(1) brightness(.76)'],
  ['none', 'brightness(.65)', 'sepia(.65) brightness(1.4)'],
  ['sepia(.7) brightness(.7)', 'grayscale(1) brightness(.24)', 'grayscale(1) brightness(1.3)'],
  ['none', 'sepia(1) brightness(.64)', 'grayscale(1) brightness(.28)'],
];
export const coatFilter = (id, coat) => colours[paddockIds.indexOf(id)]?.[coat] ?? 'none';
