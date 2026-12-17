// The four scores on each chart are independent. Bits 0 to 5 store
// the fewest pulls, bit 6 a returned letter and bit 7 an express receipt.
export const best = (s) =>
  Number.isInteger(s) && s >= 1 && s <= 255 && (s & 63) > 0 && (s & 63) <= 36 ? s & 63 : 0;
export const scoreFor = (st, id, season) => {
  const n = st.wires?.scores?.[id]?.[season];
  return best(n) ? n : 0;
};
export const reached = (st, world) =>
  world.sites.some((s) => [0, 1, 2, 3].some((season) => scoreFor(st, s.id, season)));
export function hubCounts(st, world) {
  let done = 0,
    letters = 0,
    fast = 0;
  for (const site of world.sites)
    for (let i = 0; i < 4; i++) {
      const n = scoreFor(st, site.id, i);
      if (n) {
        done++;
        letters += Number(!!(n & 64));
        fast += Number(!!(n & 128));
      }
    }
  return { done, letters, fast, total: world.sites.length * 4 };
}
export function letters(st, cluster) {
  const value = st.wires?.notes?.[cluster];
  return Number.isInteger(value) && value >= 0 && value < 8 ? value : 0;
}
export const stocked = (st, cluster) => letters(st, cluster) === 7;
