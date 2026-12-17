import { mix } from '../../../study/text.js';
import { LETTERS } from '../../serialLog.js';
import { orderedRows, tellNights } from '../shortSerial.js';
import { tracks } from './tracks.js';
import { water } from './water.js';
import { cords } from './cords.js';
import { wind } from './wind.js';
import { chart } from './chart.js';
import { quiet } from './quiet.js';
import { summaries } from './summaries.js';
import { post } from './post.js';

export const intentions = Object.fromEntries(
  [
    ['request', 'طَلَبٌ', 'Request'],
    ['apology', 'اعْتِذَارٌ', 'Apology'],
    ['thanks', 'شُكْرٌ', 'Thanks'],
    ['question', 'سُؤَالٌ', 'Enquiry'],
    ['wish', 'أُمْنِيَةٌ', 'Wish'],
    ['correction', 'تَصْحِيحٌ', 'Correction'],
    ['offer', 'عَرْضٌ', 'Offer'],
    ['suggestion', 'اقْتِرَاحٌ', 'Suggestion'],
    ['invitation', 'دَعْوَةٌ', 'Invitation'],
  ].map(([key, ar, en]) => [key, { ar, en }])
);
const cuts = [
  [2, 4],
  [1, 2],
  [2, 3],
  [2, 4],
  [2, 6],
  [2, 5],
  [2, 5],
  [2, 4],
  [1, 2],
  [1, 3],
  [2, 5],
  [1, 2],
  [2, 3],
  [2, 4],
  [2, 5],
  [2, 4],
  [2, 4],
  [2, 3],
  [4, 6],
  [2, 3],
  [2, 3],
  [1, 2],
  [3, 5],
  [2, 5],
];
const readings = orderedRows(post);
export const letters = tellNights({
  id: LETTERS,
  teller: 'Hani',
  world: 'LETTERS',
  parts: [tracks, water, cords, wind, chart, quiet],
  summaries,
  prepare({ i, night, reply }) {
    const [kind, ar, en, key, gloss, same, one, other, two, answer, three, wrong, four, hint] =
      readings[i];
    const heading = intentions[kind];
    const foil = mix(
      ['request', 'thanks', 'apology', 'correction', 'invitation', 'wish'].filter(
        (v) => v !== kind && !(v === 'request' && kind === 'suggestion')
      ),
      night + ':intent'
    ).slice(0, 2);
    const headings = mix([heading, ...foil.map((k) => intentions[k])], night + ':meanings');
    const note = { ar, en },
      phrase = { ar: key, en: gloss };
    const task = {
      ar: key,
      en: gloss,
      task: 'In this note, what is the writer doing?',
      page: 0,
      hint,
      answer: heading.ar,
      choices: headings,
    };
    const [x, y] = cuts[i],
      words = ar.split(' ');
    const strips = [words.slice(0, x), words.slice(x, y), words.slice(y)].map((piece) =>
      piece.join(' ')
    );
    const offer = (mixed) =>
      mixed.every((v, i) => strips[i] === v) ? [mixed[1], mixed[2], mixed[0]] : mixed;
    return {
      heading,
      note,
      phrase,
      headings,
      strips,
      offer: offer(mix(strips, night + ':strips')),
      tasks: [
        task,
        reply([ar, en, same, one, other, two, hint], 5, 'Say the same thing another way'),
        reply([ar, en, answer, three, wrong, four, hint], 8, 'Answer the writer'),
      ],
    };
  },
});
