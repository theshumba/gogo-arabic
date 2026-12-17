// Small enough for the keepsake check without pulling the classroom into first paint.
export const key = 'gogo-revamp:hands-v1';
export const ids = [
  'HAN-01',
  'HAN-02',
  'HAN-03',
  'HAN-04',
  'HAN-05',
  'HAN-06',
  'HAN-07',
  'HAN-08',
  'HAN-09',
  'HAN-10',
  'HAN-11',
  'HAN-12',
  'HAN-13',
  'HAN-14',
  'HAN-15',
  'HAN-16',
  'HAN-17',
  'HAN-18',
  'HAN-19',
  'HAN-20',
  'HAN-21',
  'HAN-22',
  'HAN-23',
  'HAN-24',
  'HAN-25',
  'HAN-26',
  'HAN-27',
  'HAN-28',
  'HAN-29',
  'HAN-30',
  'HAN-31',
  'HAN-32',
  'HAN-33',
  'HAN-34',
  'HAN-35',
  'HAN-36',
];
const object = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const integer = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
// Two racks, two copies, dictation and an errand. The top bit records
// whether this dictation used a heard model. Neither route earns study time.
export const seals = [3, 12, 16, 32];
export function filled(n = 0) {
  return seals.map((s) => (s & n) === s);
}
export function complete(n = 0) {
  return (n & 63) === 63;
}
export function isHands(book) {
  return (
    object(book) &&
    book.v === 1 &&
    Object.keys(book).length === 4 &&
    ids.includes(book.id) &&
    integer(book.desk, 3) &&
    object(book.work) &&
    Object.entries(book.work).every(
      ([id, n]) => ids.includes(id) && integer(n, 127) && (!(n & 64) || (n & 16) !== 0)
    )
  );
}
export function handsCount(book) {
  return isHands(book) ? Object.values(book.work).filter(complete).length : 0;
}
export function openBook() {
  return { v: 1, id: ids[0], desk: 0, work: {} };
}
export function stamp(book, seal, heard = false) {
  const { id } = book,
    old = book.work[id] || 0;
  return { ...book, work: { ...book.work, [id]: old | seal | (heard && seal === 16 ? 64 : 0) } };
}
