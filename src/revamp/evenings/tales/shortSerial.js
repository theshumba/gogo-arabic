// Each manuscript carries three pages, two questions per page and a pair of
// endings. A series supplies three additional activities and its own intervals.
import { mix } from '../../study/text.js';
export const line = ([ar, en]) => ({ ar, en });
export function orderedRows(source) {
  return source
    .trim()
    .split('\n')
    .map((row, i) => {
      const [n, ...data] = row.split('|');
      if (+n !== i + 1) throw Error('Missing row ' + (i + 1));
      return data;
    });
}
export function tellNights({ id, teller, world, parts, summaries, prepare }) {
  const nights = parts
    .flatMap((part) => part.trim().split('\n\n'))
    .map((block, i) => {
      const [header, ...rows] = block.split('\n').map((s) => s.split('|'));
      const number = i + 1,
        night = id + ':' + number;
      if (+header[0] !== number || rows.length !== 11) throw Error('Incomplete reading ' + night);
      const pages = rows.slice(0, 3).map(line);
      const keepsakes = rows
        .slice(9)
        .map(([ar, en, after, meaning]) => ({ ar, en, after, meaning }));
      const positions = mix([1, 1, 1, 1, 0, 0, 0, 0, number % 2], night);
      function reply([ar, en, answer, right, no, wrong, hint], j, task = 'What happened?') {
        const choices = [
          { ar: answer, en: right },
          { ar: no, en: wrong },
        ];
        if (positions[j]) choices.reverse();
        return { ar, en, answer, choices, hint, page: Math.floor(j / 3), task };
      }
      const { tasks, ...details } = prepare({ i, pages, number, night, reply });
      if (tasks.length !== 3) throw Error('Missing activities ' + night);
      const questions = tasks.flatMap((extra, j) => [
        reply(rows[3 + 2 * j], 3 * j),
        reply(rows[4 + 2 * j], 3 * j + 1),
        extra,
      ]);
      return {
        id: night,
        world,
        teller,
        listener: teller,
        number,
        title: header[1],
        pages,
        questions,
        keepsakes,
        ...details,
      };
    });
  for (const block of summaries.trim().split('\n\n')) {
    const [n, ...rows] = block.split('\n');
    nights[+n - 1].recap = rows.map((row) => {
      const [refs, ar, en] = row.split('|');
      const evidence = refs.split(' ').map((ref) => {
        const [number, page] = ref.split('.').map(Number);
        if (number > +n || number < +n - 5 || !nights[number - 1]?.pages[page - 1])
          throw Error('Invalid summary reference ' + ref);
        return {
          citation: 'Night ' + number + ' · ' + nights[number - 1].title + ' · Page ' + page,
          line: nights[number - 1].pages[page - 1],
        };
      });
      return { ar, en, evidence };
    });
  }
  return nights;
}
