// The palace desks share pagination, persistence and the four-night rhythm.
// Interpretations and the final reading problem come from each book.
import { mix } from '../../study/text.js';
import { line, orderedRows, tellNights } from './shortSerial.js';

export function royalReading({
  id,
  teller,
  parts,
  summaries,
  watch,
  answers,
  field,
  limit,
  categories,
}) {
  const prompts = orderedRows(watch),
    inferences = orderedRows(answers);
  const nights = tellNights({
    id,
    teller,
    world: id,
    parts,
    summaries,
    prepare({ i, number, night, pages, reply }) {
      const row = prompts[i];
      const evidence = pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line }));
      const chart = categories(number),
        answer = chart[+row[0] - 1],
        concern = line(row.slice(1)),
        response = line(row.slice(3));
      const connect = { answer, choices: mix(chart, night + ':request'), hint: row[11] };
      const first = {
        ...reply(
          [
            'أَيُّ عِبَارَةٍ قَرَأْتَ فِي الصَّفْحَةِ الْأُولَى؟',
            'Which phrase did you read on the first page?',
            ...row.slice(7, 11),
            'Check the wording at the start of the night.',
          ],
          2,
          'Find the words'
        ),
        evidence: [evidence[0]],
      };
      const second = {
        ...reply(
          [
            'مَا الَّذِي وَرَدَ فِي الصَّفْحَةِ الثَّانِيَةِ؟',
            'What appears on the second page?',
            ...row.slice(3, 7),
            row[11],
          ],
          5,
          'Read the record'
        ),
        traceLabel: 'Read the record again',
        evidence: [evidence[1]],
      };
      const conclusion = {
        ...reply(inferences[i], 8, 'Think it through'),
        traceLabel: 'Read all three pages again',
        evidence,
      };
      return { concern, response, connect, tasks: [first, second, conclusion] };
    },
  });
  function next(file) {
    const cursor = file[field] ?? 0;
    if (cursor >= limit(file)) return null;
    const start = cursor - (cursor % 4),
      group = nights.slice(start, start + 4);
    const book = mix(group, id + ':group:' + start)[cursor % 4];
    const choices = mix(
      group.map((b) => b.concern),
      book.id + ':record'
    );
    return {
      cursor,
      book,
      answer: book.concern,
      words: book.response,
      choices,
      hint: book.connect.hint,
    };
  }
  function record(log, cursor, value) {
    const file = log.series?.[id],
      job = file && next(file);
    if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
    return {
      ...log,
      rev: log.rev + 1,
      series: { ...log.series, [id]: { ...file, [field]: cursor + 1 } },
    };
  }
  return { nights, next, record, field, limit, id, teller };
}
