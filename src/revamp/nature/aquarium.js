export const tankNames = ['Lagoon', 'Grotto', 'Estuary'];
export const exhibits = [
  {
    name: 'The full coastline',
    hint: 'One fish from each of the six stations.',
    test: (rows) => new Set(rows.map((r) => r.site)).size === 6,
  },
  {
    name: 'Three pairs',
    hint: 'Two fish for each rod.',
    test: (rows) => [0, 1, 2].every((i) => rows.filter((r) => r.pole === i).length === 2),
  },
  {
    name: 'A shared table',
    hint: 'Six fish attracted to the same bait.',
    test: (rows) => rows.length === 6 && new Set(rows.map((r) => r.bait)).size === 1,
  },
  {
    name: 'Silver scales',
    hint: 'Six trophy entries.',
    test: (rows) => rows.filter((r) => r.trophy).length === 6,
  },
  {
    name: 'Return visitors',
    hint: 'Three fish you recorded at least twice.',
    test: (rows) => rows.filter((r) => r.count >= 2).length >= 3,
  },
  {
    name: 'Small to large',
    hint: 'Six entries in strictly increasing size order.',
    test: (rows) => rows.length === 6 && rows.every((r, i) => i === 0 || r.best > rows[i - 1].best),
  },
];
export function tanks(s) {
  return [s.tank, ...s.reserve.tanks];
}
export function selectedTank(s) {
  return tanks(s)[s.reserve.tankIndex];
}
export function setTank(s, ids) {
  const index = s.reserve.tankIndex;
  if (!index) return { ...s, tank: ids };
  return {
    ...s,
    reserve: { ...s.reserve, tanks: s.reserve.tanks.map((t, i) => (i === index - 1 ? ids : t)) },
  };
}
export function moveDisplay(s, i, delta) {
  const list = [...selectedTank(s)],
    other = i + delta;
  if (list[i] == null || list[other] == null) return s;
  [list[i], list[other]] = [list[other], list[i]];
  return setTank(s, list);
}
export function inspectExhibits(s, gear) {
  const rows = selectedTank(s).map((id) => ({ ...gear(id), ...s.guide[id] }));
  return exhibits.map((item, i) => ({
    ...item,
    open: s.reserve.exhibits.includes(i),
    ready: item.test(rows),
  }));
}
export function certify(s, i, gear) {
  const item = inspectExhibits(s, gear)[i];
  if (!item?.ready || item.open) return s;
  return { ...s, reserve: { ...s.reserve, exhibits: [...s.reserve.exhibits, i] } };
}
