// Palace work survives a break between the two parts of a report.
// Never use a rehearsal to change what happened in the opening game.
import { account } from './reports.js';
const rooms = [
  'STO-PAL-1',
  'STO-PAL-2',
  'STO-PAL-3',
  'STO-PAL-4',
  'STO-PAL-5',
  'STO-PAL-6',
  'MAS-PAL',
];
function chain(stage, title, items, order, prompts, note, miss) {
  return {
    title,
    items,
    next: order[stage],
    ready: order.length === stage,
    prompt: prompts[stage],
    note,
    miss,
  };
}
const keeps = [
  ['رَغِيفٌ', 'Loaf'],
  ['كِتَابٌ', 'Book'],
  ['جَرَّةٌ', 'Jar'],
  ['سُنْبُلَةٌ', 'Wheat'],
  ['قُمَاشٌ', 'Cloth'],
  ['ظَرْفٌ', 'Envelope'],
  ['شِرَاعٌ', 'Sail'],
  ['خَتْمٌ', 'Stamp'],
];
const places = [
  ['أَوَّلُ مَا حَمَلْتِهِ لِأُمِّكِ.', 'The first thing you brought Mum.'],
  ['مِنْ رُفُوفِ الْمَكْتَبَةِ.', 'From the library shelves.'],
  ['وِعَاءٌ مِنَ السُّوقِ.', 'A container from the market.'],
  ['ثَمَرَةُ مَا زَرَعْنَا.', 'The fruit of our sowing.'],
  ['مَا يَرُدُّ الْمَطَرَ عَنِ الْخَيْمَةِ.', 'What keeps rain out of the tent.'],
  ['مَا حُمِلَ عَبْرَ الْجَبَلِ.', 'Carried across the mountain.'],
  ['مَا يَحْمِلُهُ الْقَارِبُ.', 'What the boat carries.'],
  ['فِي آخِرِ الْعَرِيضَةِ.', 'At the foot of the petition.'],
];
const row = [
  [1, 0, [1, 2, 0], [2, 0]],
  [5, 2, [2, 4, 3], [0, 2]],
  [8, 4, [5, 4], [1]],
  [10, 5, [6, 7, 5], [2, 0]],
  [11, 7, [7, 6], [0]],
];
const cushions = [
  ['عَفَافُ', 'Afaf'],
  ['صَادِقَةُ', 'Sadiqa'],
];
const callers = [
  ['الْحِجَارَةُ', 'Stones'],
  ['الْإِصْلَاحُ', 'Repairs'],
  ['الثَّلْجُ', 'Snow'],
];
const wall = [
  ['النُّسْخَةُ الْيُمْنَى', 'Right copy'],
  ['النُّسْخَةُ الْيُسْرَى', 'Left copy'],
];
export function taskFor(id, n, route, stage) {
  const i = rooms.indexOf(id);
  if (i === 0 && n === 3)
    return chain(
      stage,
      'Fit Husam’s four words into Nuri’s frame.',
      [
        ['مَاءً', 'Water'],
        ['لِلْأَشْجَارِ', 'For the trees'],
        ['يَطْلُبُ حُسَامٌ', 'Husam asks'],
      ],
      [2, 0, 1],
      [
        ['مَنْ صَاحِبُ الْعَرِيضَةِ؟', 'Who’s asking?'],
        ['مَاذَا يَطْلُبُ؟', 'What does he request?'],
        ['لِمَنْ؟', 'For whom?'],
      ],
      ['An empty line.', 'He asks…', 'He asks for water…', 'Four words.'][stage],
      'Start with the petitioner and finish with the orchard.'
    );
  if (i === 0 && n === 8)
    return chain(
      stage,
      'Show the receipt. Ask what it means.',
      [
        ['الْخَتْمُ', 'Stamp'],
        ['حُسَامٌ', 'Husam'],
        ['النُّسْخَةُ الْقَدِيمَةُ', 'Old copy'],
      ],
      [0, 1],
      [
        ['أَيْنَ الْحَبَّةُ الْحَمْرَاءُ؟', 'Where is the little red mark?'],
        ['مَنْ يَعُودُ إِلَى الْبُسْتَانِ؟', 'Who goes back to the orchard?'],
      ],
      ['Look at the corner.', 'Who needs to read it?', 'The slip is in his hand.'][stage],
      'On the new sheet first. Then its owner.'
    );
  if (i === 1 && n === 3)
    return chain(
      stage,
      'Read the three signs to the rider.',
      callers,
      [2, 0, 1],
      [
        ['يَصِفُ لَكَ طَرِيقَ الْجَبَلِ.', 'He describes the mountain path.'],
        ['يَكْتُبُ أَسْمَاءَ الْمَارَّةِ.', 'He records passers-by.'],
        ['يَعِدُ بِثَلَاثَةِ أَعْمَالٍ.', 'He promises three jobs.'],
      ],
      'Signs read · ' + stage + '/3',
      'Where can you see the crossing, the desk by the rocks, the mark of the mender?'
    );
  if (i === 1 && n === 9)
    return chain(
      stage,
      'Address the letter from the fold outwards.',
      [
        ['أَصْلَحَ سِتَارَةَ الْمَأْوَى', 'Mended the shelter curtain'],
        ['الَّذِي', 'Who'],
        ['الَّتِي', 'Who · feminine'],
      ],
      [1, 0],
      [
        ['إِلَى نَبِيلٍ…', 'To Nabil…'],
        ['مَاذَا صَنَعَ؟', 'What did he do?'],
      ],
      ['Write for the rider.', 'To Nabil who…', 'His words will arrive unopened.'][stage],
      'The first blank refers to Nabil. The second needs an action.'
    );
  if (i === 2 && n === 5)
    return chain(
      stage,
      'Look for the short u. Point to its sheet.',
      wall,
      [0, 1],
      [
        ['رَشِيدَةُ.', 'Rashida with the curl.'],
        ['الْخَبَّازَةُ.', 'The baker with the curl.'],
      ],
      ['Who does the pushing?', 'Now read the other sheet.', 'Same words, opposite story.'][stage],
      'The two red curls show the doer. Read right to left within each sheet.'
    );
  if (i === 2 && n === 9)
    return chain(
      stage,
      'Give the towel to the one who was pushed.',
      [
        ['الْخَبَّازَةُ', 'The baker'],
        ['رَشِيدَةُ', 'Rashida'],
      ],
      route[7] === '1' ? [1, 0] : [0, 1],
      (route[7] === '1' ? [1, 0] : [0, 1]).map((k) => wall[k]),
      'Towels · ' + stage + '/2',
      'Look for the short a, the dash instead of the curl.'
    );
  if (i === 3 && n === 2)
    return {
      mask: true,
      title: 'Count the water on the stone. Touch the rims in any order.',
      items: [
        ['وَاحِدَةٌ', 'One'],
        ['اِثْنَتَانِ', 'Two'],
        ['ثَلَاثٌ', 'Three'],
      ],
      markOff: 'Count',
      markOn: 'Undo',
      ready: stage === 7,
      note: 'Buckets · ' + stage.toString(2).split('1').slice(1).length + '/3',
    };
  if (i === 3 && n === 8)
    return chain(
      stage,
      'Find the mark in the little court.',
      [
        ['لَيْمُونَةٌ', 'Lemon'],
        ['كُوبٌ', 'Cup'],
        ['سُنْبُلَةٌ', 'Ear of wheat'],
      ],
      [0, 1, 2],
      [
        ['مَا الَّذِي يَسْقُطُ مِنَ الشَّجَرَةِ؟', 'What drops from the tree?'],
        ['وُجِدَتِ الْوَرَقَةُ تَحْتَهُ.', 'The note was under this.'],
        ['فَوْقَ فَمِ التَّنُّورِ.', 'Above the oven mouth.'],
      ],
      [
        'On the far side of the hedge.',
        'Now a small vessel on the paving.',
        'On the pale stone above the dark opening.',
        'Your hand follows the stalk.',
      ][stage],
      'Look on the far side of the gate. You can also use the labels below.'
    );
  if (i === 4 && n === 5) {
    const first = Number(route[4] ?? 0),
      a = [1 - first, first];
    return chain(
      stage,
      'Return each idea to its speaker.',
      cushions,
      a,
      a.map((k) =>
        k
          ? ['وَقْتٌ لِلْمُبْتَدِئَةِ.', 'Time for the beginner.']
          : ['نَسْتَمِعُ إِلَى قَارِئَةٍ.', 'We listen to a reader.']
      ),
      'Nods · ' + stage + '/2',
      'Afaf remembers the table. Sadiqa remembers having to wait.'
    );
  }
  if (i === 4 && n === 9)
    return chain(
      stage,
      'Lay out the reading dates without losing the objection.',
      [
        ['فِي الشَّهْرِ الْقَادِمِ', 'Next month'],
        ['لَمْ يَتَّفِقِ الْجَمِيعُ', 'Not everybody agreed'],
        ['الْيَوْمَ', 'Today'],
      ],
      [2, 0, 1],
      [
        ['مَتَى نَجْلِسُ مَعًا؟', 'When do we sit together?'],
        ['مَتَى نُخَصِّصُ وَقْتًا لِلْمُبْتَدِئَاتِ؟', 'When is the beginners’ session?'],
        ['مَاذَا عَنِ الِاتِّفَاقِ؟', 'What about agreement?'],
      ],
      'On the notice · ' + stage + '/3',
      'One session now. Another next month. People can disagree.'
    );
  if (i === 5) {
    const set = row.find((e) => e[0] === n);
    if (!set) return;
    const [, offset, list, order] = set;
    return chain(
      stage,
      'Right to left, place the road in order.',
      list.map((k) => keeps[k]),
      order,
      places.slice(offset, offset + order.length),
      'Objects · ' + (offset + stage) + '/8',
      'Oasis, Library, Market, Farmland, Camp, Mountain, Coast, Palace.'
    );
  }
  if (i === 6 && n === 6)
    return chain(
      stage,
      'Take up the thread after the cart.',
      [
        ['السَّلَّةُ', 'Basket'],
        ['الصَّوْتَانِ', 'Two voices'],
        ['الْعَرَبَةُ', 'Cart'],
      ],
      [2, Number(route[5] ?? 0)],
      [
        ['مَا الَّذِي قَطَعَ حَدِيثَكُمَا؟', 'What interrupted you both?'],
        ['بِمَ بَدَأْتِ الْحِكَايَةَ؟', 'How did you start the story?'],
      ],
      stage === 1 ? 'Just the opening you picked.' : 'At the gate.',
      'The cart interrupts. Then return to the words you chose.'
    );
  if (i === 6 && n === 11)
    return chain(
      stage,
      'Give Faris the three parts of the morning.',
      [
        ['الْفُرْنُ', 'Oven'],
        ['الطَّرِيقُ', 'Road'],
        ['الْمَطْبَخُ', 'Kitchen'],
      ],
      [2, 0, 1],
      [
        ['أَيْنَ وَجَدْتِ السَّلَّةَ؟', 'Where did you find the basket?'],
        ['مِنْ أَيْنَ أَخَذْتِ الرَّغِيفَ؟', 'Where did you get the loaf?'],
        ['أَيْنَ حَمَلْتِهِ بَعْدَ ذَلِكَ؟', 'Where did you carry it after that?'],
      ],
      'Lines · ' + stage + '/3',
      'The letter begins inside, moves to the oven, then goes outside.'
    );
  if (i === 6 && n === 16)
    return chain(
      stage,
      'Whose voice did you hear?',
      [
        ['فَارِسٌ', 'Faris'],
        ['أُمِّي', 'Mum'],
        ['أَنَا', 'Me'],
      ],
      [1, route[10] === '1' ? 2 : 0],
      [
        ['فِي الصَّبَاحِ تَحْتَ غُرْفَتِي.', 'In the morning below my room.'],
        ['مَنْ أَتَمَّ الْحِكَايَةَ عِنْدَ النَّافِذَةِ؟', 'Who finished the story by the window?'],
      ],
      'Voices · ' + stage + '/2',
      'First the voice you recognised. Then the one chosen to finish the story.'
    );
}
export function scene(s, route, stage) {
  const { i, at: n } = s;
  if (i === 0) {
    s.nods = n < 4 ? 0 : n < 6 ? 1 : n < 7 ? 2 : 3;
    s.stamp = n >= 7;
    s.x = n === 1 ? 71 : n === 4 ? 199 : n >= 10 ? 99 : 157;
  }
  if (i === 1) {
    s.sent =
      n < 3 ? 0 : n === 3 ? [0, 4, 5, 7][stage] : n <= 5 ? 0 : n <= 8 ? [0, 7, 2][route[5]] : 2;
    s.replies = n > 5 && n <= 8 && route[5] === '1';
    s.x = n >= 9 ? 153 : n === 5 ? 106 : n === 6 ? 226 : 170;
  }
  if (i === 2) {
    s.towels = n >= 10 ? 12 : 11;
    s.above = n >= 9 ? (route[7] === '1' ? 1 : 0) : undefined;
    s.notice = n >= 11;
    s.x = n === 2 || n === 3 || (n === 5 && !stage) ? 251 : n === 4 || n === 5 ? 48 : 159;
  }
  if (i === 3) {
    s.watered = n < 2 ? 0 : n === 2 ? stage : 7;
    s.trail = n >= 4 && n <= 8;
    s.shade = n === 5 && route[4] === '3';
    s.found = n >= 6;
    s.x = n === 5 ? 209 : n >= 6 ? 246 : n > 1 ? 122 : 163;
  }
  if (i === 4) {
    s.split = n < 7 ? true : route[6] === '1';
    s.moved = n < 5 ? 12 : n === 5 ? 6 * stage : n === 9 ? (3 - stage) * 4 : n > 9 ? 0 : 12;
    s.joined = n >= 8;
    s.x = n === 2 ? 258 : n === 1 ? 59 : n > 7 ? 188 : 151;
  }
  if (i === 5) {
    s.items = 0;
    for (const [at, offset, , order] of row) {
      if (n < at) break;
      s.items = offset + (at === n ? stage : order.length);
    }
    s.copy = n >= 13 && route[12] === '0';
    s.x = n === 3 ? 70 : n === 7 ? 234 : n === 8 ? 201 : 160;
  }
  if (i === 6) {
    s.window = n < 2 || (n >= 11 && n < 18);
    s.hall = n >= 18;
    s.eighth = n >= 18;
    s.cart = n === 6;
    s.paper = route[3] === '1';
    s.loaf = n >= 9;
    s.x = s.window ? 202 : n === 2 ? 152 : n === 6 ? 128 : 167;
  }
  return s;
}
export function targets(s, task, rect) {
  const { i, at: n } = s;
  if (task && !task.ready) {
    if (i === 0 && n === 8)
      return [rect(180, 108, 75, 50), rect(77, 141, 60, 62), rect(117, 86, 44, 42)];
    if (i === 1 && n === 3) return [76, 160, 244].map((x) => rect(x, 47, 79, 63));
    if (i === 2 && n === 5) return [rect(254, 101, 73, 88), rect(66, 101, 73, 88)];
    if (i === 3 && n === 2) return [32, 76, 120].map((x) => rect(x, 132, 44, 58));
    if (i === 3 && n === 8)
      return [rect(201, 46, 63, 65), rect(284, 142, 64, 58), rect(269, 48, 64, 71)];
    if (i === 4 && n === 5) return [rect(31, 107, 60, 62), rect(289, 107, 60, 62)];
    return [];
  }
  if (i === 0 && n === 1) return [rect(84, 132, 57, 61)];

  if (i === 2 && n === 7)
    return [rect(252, 99, 72, 91), rect(66, 99, 72, 91), rect(160, 95, 85, 84)];
  if (i === 3 && n === 6) return [rect(268, 62, 71, 80)];
  if (i === 4 && n === 4) return [rect(31, 107, 60, 62), rect(289, 107, 60, 62)];

  return [];
}
export function interpret(id, n, route, index, answer) {
  if (!answer.ok) return answer;
  const i = rooms.indexOf(id);
  if (i === 0 && n === 11 && route[4] === '0')
    return { ...answer, effect: answer.effect + ' He lays the canal drawing beside the leaf.' };
  if (i === 1 && n === 11 && route[5] === '1')
    return {
      ...answer,
      effect:
        '“The shelter curtain.” He has come to pick up the original with the seal. His two namesakes are waiting outside.',
    };
  if (i === 2 && n === 9 && route[7] === '2')
    return {
      ...answer,
      effect: 'She puts the water stain beside the words you used without naming anybody.',
    };
  if (i === 3 && n === 11 && route[4] === '3')
    return {
      ...answer,
      effect: 'Zuhair offers to hold the gate for Hazim while he dries his name.',
    };
  if (i === 4 && n === 11 && route[10] === '1')
    return {
      ...answer,
      effect: answer.effect + ' Your initial is stitched into the cloth by a hand you know.',
    };
  if (i === 5 && n === 12 && route[7] === '2')
    return {
      ...answer,
      effect:
        answer.effect +
        ' The speaker at the door joins you. There is still no name beside the voice.',
    };
  if (i === 6 && n === 16 && route[3] === String(index))
    return { ...answer, effect: answer.effect + ' You keep to the way you chose at the gate.' };
  return answer;
}
function bread(f, stories) {
  const own = f.loafShared ? 1 : f.loafLayla ? 2 : f.loafHome ? 0 : null;
  const saved = stories['STO-OAS-1']?.route;
  const request = f.cup
    ? 1
    : f.delivered || f.bread || own !== null
      ? 0
      : saved?.[1] != null
        ? Number(saved[1])
        : null;
  const destination = own ?? (saved?.[7] != null ? Number(saved[7]) : null);
  return [request, destination];
}
export function palaceView(s, p, f = {}, rehearsal = false) {
  const { id, at, answers, route } = p;
  if (id === rooms[5] && p.action && !p.action.ready) {
    const place = row.find(([n]) => at === n)[1] + p.stage;
    const instead = account(s.records, place, bread(f, s.records)[1]);
    return {
      ...p,
      action: {
        ...p.action,
        title: 'Your account to Rafid. Match the object to this part of your journey.',
        instead,
      },
    };
  }
  if (id === rooms[5] && at === 3) {
    const hour = s.records['STO-LIB-5']?.route[8];
    const clue =
      hour === '1'
        ? 'Your name went down for the whole night. Tell Ghassan about the empty hour now.'
        : hour != null
          ? 'Your Library entry left room for an hour no one saw.'
          : 'You haven’t made an entry in the roof register. The heading is the printer’s.';
    const note =
      hour === '1'
        ? '“I signed for the whole night, but I slept.” Ghassan writes the hour above your old signature.'
        : hour != null
          ? 'Ghassan leaves your own words in place. Lamis points out the gap in the pictures.'
          : 'The printed cover stays off the record. You say you weren’t there.';
    return {
      ...p,
      hint: clue,
      answers: answers.map((a, k) => (k === 1 ? { ...a, effect: note } : a)),
    };
  }
  if (id !== rooms[6] || (at !== 8 && at !== 9)) return p;
  const expected =
    route[at] != null ? Number(route[at]) : rehearsal ? null : bread(f, s.records)[at - 8];
  if (expected === null)
    return {
      ...p,
      hint: rehearsal
        ? 'You’re trying another telling. The first morning stays in your book.'
        : 'This page has no earlier answer. Choose how to tell it.',
    };
  const clue =
    at === 8
      ? [
          'There was flour on the counter and one request for a loaf.',
          'A cup came before the loaf.',
        ][expected]
      : [
          'The bread was still warm when you came in.',
          'Remember the two halves and Hassan.',
          'Whose story reached the end before the bread?',
        ][expected];
  return {
    ...p,
    hint: clue,
    answers: answers.map((a, k) =>
      k === expected ? a : { ...a, ok: false, effect: '“Wait. Take me back to the oven.” ' + clue }
    ),
  };
}
