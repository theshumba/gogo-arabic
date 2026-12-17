import { GUIDE, guideLimit } from '../../serialLog.js';
import { mix } from '../../../study/text.js';
import { line, orderedRows, tellNights } from '../shortSerial.js';
import { arms } from './arms.js';
import { model } from './model.js';
import { arrows } from './arrows.js';
import { wind } from './wind.js';
import { shelter } from './shelter.js';
import { last } from './last.js';
import { summaries } from './summaries.js';
import { answers } from './answers.js';
import { trail } from './trail.js';
const trailRows = orderedRows(trail),
  inference = orderedRows(answers);
export const openings = [
  line(['مَنْ', 'Who']),
  line(['أَيْنَ', 'Where']),
  line(['مَتَى', 'When']),
  line(['كَمْ', 'How many']),
  line(['لِمَ', 'Why']),
  line(['كَيْفَ', 'How']),
];
export const guide = tellNights({
  id: GUIDE,
  teller: 'Mariam',
  world: 'GUIDE',
  parts: [arms, model, arrows, wind, shelter, last],
  summaries,
  prepare({ i, night, pages, reply }) {
    const row = trailRows[i];
    const evidence = pages.map((line, j) => ({ citation: 'Page ' + (j + 1), line }));
    const quote = pages[1].ar.match(/«([^»؟]+؟)»/u)[1];
    const question = { ar: quote, en: row[8] },
      response = line(row.slice(4));
    const answer = openings.find((word) => quote.startsWith(word.ar + ' '));
    const blank = { ar: quote.replace(answer.ar, '…'), en: question.en.replace(answer.en, '…') };
    const connect = {
      answer,
      choices: mix(openings, night + ':ask'),
      hint: 'Listen to the answer. Who asks for a person, where for a place and when for a time. How many asks for a number, why for a reason and how for a way.',
    };
    const first = {
      ...reply(
        [
          'أَيُّ عِبَارَةٍ قَرَأْتَ فِي الصَّفْحَةِ الْأُولَى؟',
          'Which phrase did you read on the first page?',
          ...row.slice(0, 4),
          'Find the exact words in the first lines.',
        ],
        2,
        'The opening words'
      ),
      evidence: [evidence[0]],
    };
    const second = {
      ...reply(
        [question.ar, question.en, ...row.slice(4, 8), 'Reply as the person asked on page two.'],
        5,
        'Give the reply'
      ),
      evidence: [evidence[1]],
    };
    const conclusion = {
      ...reply(inference[i], 8, 'Think it through'),
      traceLabel: 'Follow the story again',
      evidence,
    };
    return { question, response, blank, connect, tasks: [first, second, conclusion] };
  },
});
export function nextGuide(file) {
  const cursor = file.guidance ?? 0;
  if (cursor >= guideLimit(file)) return null;
  const start = cursor - (cursor % 4),
    group = guide.slice(start, start + 4);
  const book = mix(group, GUIDE + ':bag:' + start)[cursor % 4];
  const choices = mix(
    group.map((b) => b.question),
    book.id + ':pocket'
  );
  return {
    cursor,
    book,
    answer: book.question,
    words: book.response,
    choices,
    hint: 'Read each opening word. Only one question asks for this kind of answer.',
  };
}
export function guideSomeone(log, cursor, value) {
  const file = log.series?.[GUIDE],
    job = file && nextGuide(file);
  if (!job || job.cursor !== cursor || job.answer.ar !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [GUIDE]: { ...file, guidance: cursor + 1 } },
  };
}
