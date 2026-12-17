// Each stop releases four requests. Once all books arrive, sort deliveries
// on the way home, this time by the recipients from the readings.
import { mix } from '../../../study/text.js';
import { CARTS, cartLimit } from '../../serialLog.js';
import { carts } from './index.js';
import { stops } from './stops.js';
import { orderedRows } from '../shortSerial.js';
const addresses = orderedRows(stops).map(([page, ar, en]) => ({ page: +page - 1, ar, en }));
function route(from, back) {
  const stack = carts.slice(from, from + 4);
  const seed = CARTS + (back ? ':road:' : ':shelf:') + from;
  return mix(stack, seed).map((b) => {
    const address = addresses[b.number - 1];
    return {
      book: b,
      back,
      query: back ? b.volume : b.volume.letter,
      page: back ? address.page : 0,
      choices: mix(stack, seed + ':' + b.number).map((row) => ({
        key: row.id,
        line: back ? addresses[row.number - 1] : row.volume,
      })),
    };
  });
}
export const parcels = [
  ...[0, 4, 8, 12, 16, 20].flatMap((from) => route(from, false)),
  ...[20, 16, 12, 8, 4, 0].flatMap((from) => route(from, true)),
];
export function pickup(file) {
  const next = file.sent ?? 0;
  return next < cartLimit(file) ? parcels[next] : null;
}
export function sendBook(log, n, key) {
  const file = log.series?.[CARTS],
    p = file && pickup(file);
  // Include the position, so a rapid second tap cannot fulfil a second
  // request for the same volume at the turn of the journey.
  if (!p || n !== (file.sent ?? 0) || p.book.id !== key) return log;
  return { ...log, rev: log.rev + 1, series: { ...log.series, [CARTS]: { ...file, sent: n + 1 } } };
}
