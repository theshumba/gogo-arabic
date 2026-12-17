import { mix } from '../../../study/text.js';
import { DOORS, roomLimit } from '../../serialLog.js';
import { doors, household } from './index.js';

// On returning to the house the player reconstructs how the curtain travelled.
// The answers are people, not room numbers. The brass studs on the doors help
// orient readers who have only just started using kinship words.
export const path = [
  [
    'قَصَّتْ طَرَفَ الشَّرِيطِ وَحَمَلَتِ الْمِفْتَاحَ إِلَى غُرْفَةِ النَّسْجِ.',
    'She cut the end of the ribbon and carried the key to the weaving room.',
    3,
  ],
  [
    'تَرَكَتِ الْمِفْتَاحَ فِي طَيَّةِ السِّتَارَةِ وَكَتَبَتْ لِأُخْتِهَا.',
    'She left the key in a fold of the curtain and wrote to her sister.',
    22,
  ],
  [
    'سَجَّلَ فِي دَفْتَرِهِ رَسْمَ أَلْوَاحٍ لِيَعْرِفَ مَنْ أَخَذَ السَّلَّةَ.',
    'He drew planks in his book to remember who took the basket.',
    9,
  ],
  [
    'حَمَلَ السَّلَّةَ مَعَ الْخَشَبِ وَأَعْطَى هِبَةَ مَا فِيهَا.',
    'He carried the basket with the timber and gave Hiba the contents.',
    11,
  ],
  [
    'أَعْطَتْ زَيْدًا دَلْوَهَا وَحَبْلَهَا الطَّوِيلَ.',
    'She gave Zayd her bucket and her long rope.',
    15,
  ],
  [
    'حَمَلَ الْحُزْمَةَ فِي دَلْوٍ فَارِغٍ وَوَجَدَ جَيْبًا فَارِغًا.',
    'He carried the bundle in an empty bucket and found an empty pocket.',
    18,
  ],
  [
    'وَضَعَتِ الْوَرَقَةَ تَحْتَ الْمِصْبَاحِ ثُمَّ أَخْرَجَتِ الْمِفْتَاحَ مِنَ الطَّيَّةِ.',
    'She slipped the note under the lamp, then drew the key out of the fold.',
    23,
  ],
].map(([ar, en, number]) => ({ ar, en, number }));
export function yourLead(file, book) {
  return book.traces[Number(file.traces?.[book.number - 1])];
}
export function entry(file) {
  const i = file.mapped ?? 0;
  if (i >= roomLimit(file)) return null;
  const end = i >= 21,
    room = end ? i - 21 : Math.floor(i / 3),
    slot = end ? 3 : i % 3;
  const who = household[room],
    book = doors[end ? path[room].number - 1 : i],
    clue = yourLead(file, book);
  const [task, prompt, answer, options, hint] = [
    ['Whose room is it?', who.relation, who.name, household.map((p) => p.name), who.kin],
    [
      'Which door does the work belong to?',
      who.work,
      who.stud,
      household.map((p) => p.stud),
      who.door,
    ],
    [
      'What did you do on this night?',
      { ar: clue.after, en: clue.meaning },
      clue,
      book.traces,
      clue,
    ],
    ['Who did this?', path[room], who.kin, household.map((p) => p.kin), who.name],
  ][slot];
  const salt = DOORS + ':' + i;
  const choices = mix(
    [
      answer,
      ...mix(
        options.filter((o) => o.ar !== answer.ar),
        salt
      ).slice(0, 2),
    ],
    salt + ':cards'
  );
  return { task, prompt, answer: answer.ar, choices, slot, room, book, hint };
}
export function record(log, value) {
  const file = log.series?.[DOORS];
  if (!file || typeof value !== 'string' || entry(file)?.answer !== value) return log;
  return {
    ...log,
    rev: log.rev + 1,
    series: { ...log.series, [DOORS]: { ...file, mapped: (file.mapped ?? 0) + 1 } },
  };
}
