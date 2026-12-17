// A crossing links the two ends of the water using one landing in each column.
// The rangers use the same six landmarks in a different order on each shore.
export const frame = [240, 154];
export const landmarks = ['Palm', 'Boat', 'Arch', 'Spring', 'Lamp', 'Fig tree'];
export const layouts = [
  [0, 1, 2, 3, 4, 5],
  [3, 5, 1, 0, 2, 4],
  [4, 0, 5, 1, 3, 2],
  [1, 2, 3, 5, 0, 4],
  [2, 3, 4, 0, 5, 1],
  [5, 4, 0, 2, 1, 3],
];
export const home = (site, slot) => layouts[site][slot];
const tilt = [
  [-1, 3, -4, 2, -1, 3],
  [4, -2, 3, -3, 3, -2],
  [-1, 4, -3, 3, 1, -2],
  [-4, 1, 4, -1, 4, -2],
  [3, -3, 2, 1, -2, 3],
  [-1, 3, -1, -2, 1, -3],
];
export function pier(site, slot) {
  const x = 45 + (slot % 3) * 75;
  const angle = tilt[site][slot];
  return [x + angle, (slot < 3 ? 67 : 123) + angle];
}
export const at = (site, slot) => landmarks[home(site, slot)];
export const covers = (bits, i) =>
  Number.isInteger(i) && i >= 0 && i < 6 && ((bits >> (i % 3)) & 1) === Number(i >= 3);
export function stops(bits) {
  return [0, 1, 2].map((k) => k + 3 * ((bits >> k) & 1));
}
export function crossing(site, bits) {
  return [[1, 96], ...stops(bits).map((i) => pier(site, i)), [238, 96]];
}
