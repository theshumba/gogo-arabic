// Four events in order per setting. Leave one inaccurate line out each time.
// The correct prefix is an integer, so partial pages remain safe to transfer.
import { mix } from '../../../study/text.js';
import { DAY, dayLimit } from '../../serialLog.js';
import { line } from '../shortSerial.js';
import { missingDay } from './index.js';
import { lines } from './lines.js';
export const excerpts = lines
  .trim()
  .split('\n\n')
  .map((block, i) => {
    const [header, ...rows] = block.split('\n').map((r) => r.split('|'));
    const [n, title] = header;
    if (+n !== i + 1 || rows.length !== 6) throw Error('Invalid record ' + n);
    const answer = line(rows[5]);
    const events = rows.slice(0, 5).map(([ref, ar, en], j) => {
      const [night, page] = ref.split('.').map(Number);
      const book = missingDay[night - 1];
      if (!book?.pages[page - 1] || Math.floor((night - 1) / 4) !== i)
        throw Error('Invalid evidence ' + ref);
      return { id: i * 5 + j, ar, en, night, page, source: book.pages[page - 1] };
    });
    return { title, events, answer };
  });
export function nextLine(file) {
  const cursor = file.lined ?? 0;
  if (cursor >= dayLimit(file)) return null;
  const set = Math.floor(cursor / 4);
  const entry = excerpts[set],
    position = cursor % 4;
  const rows = entry.events.slice(position);
  return { ...entry, cursor, set, position, next: rows[0], choices: mix(rows, DAY + ':' + set) };
}
export function addLine(log, cursor, id) {
  const file = log.series?.[DAY];
  const work = file && nextLine(file);
  if (!work || cursor !== work.cursor || id !== work.next.id) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [DAY]: { ...file, lined: cursor + 1 } },
  };
}
