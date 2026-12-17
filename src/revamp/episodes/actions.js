// Actions affect the same room as the speaker. Static button order here is
// spatial. The spoken replies use the natural order when they point to a spot.
import { MARKET_ROUNDS } from '../../data/oasis/soukMarket.js';

const bread = 'STO-OAS-1',
  dates = 'STO-OAS-2',
  falls = 'STO-OAS-3',
  prices = 'STO-OAS-4',
  stand = 'STO-OAS-5',
  path = 'STO-OAS-6',
  guest = 'MAS-OAS';
export const num = (bits) => bits.toString(2).split('1').length - 1;
const priceNames = ['Honey', 'Cloth', 'Soap'];
export const quotation = (r) => MARKET_ROUNDS[r[5] === '1' ? 1 : 0];
const nums = [4, 5, 8];
const pay = ['أَرْبَعَةُ دَرَاهِمَ', 'خَمْسَةُ دَرَاهِمَ', 'ثَمَانِيَةُ دَرَاهِمَ'];
const chosenPrice = (r) => [2, 0, 1].map((i) => quotation(r)[i]);
const quoted = [
  ['ثَمَنُ الصَّابُونِ خَمْسَةُ دَرَاهِمَ.', 'Soap is five dirhams.'],
  ['ثَمَنُ الْعَسَلِ أَرْبَعَةُ دَرَاهِمَ.', 'Honey is four dirhams.'],
  ['ثَمَنُ الْقُمَاشِ ثَمَانِيَةُ دَرَاهِمَ.', 'Cloth is eight dirhams.'],
  ['ثَمَنُ الصَّابُونِ ثَمَانِيَةُ دَرَاهِمَ.', 'Soap is eight dirhams.'],
  ['ثَمَنُ الْعَسَلِ خَمْسَةُ دَرَاهِمَ.', 'Honey is five dirhams.'],
  ['ثَمَنُ الْقُمَاشِ أَرْبَعَةُ دَرَاهِمَ.', 'Cloth is four dirhams.'],
];
import * as library from './library.js';
import * as market from './market.js';
import * as farm from './farm.js';
import * as camp from './camp.js';
import * as mountain from './mountain.js';
import * as coast from './coast.js';
import * as palace from './palace.js';
export function taskFor(id, n, route, stage) {
  if (id.includes('-PAL')) return palace.taskFor(id, n, route, stage);
  if (id.includes('-CST')) return coast.taskFor(id, n, route, stage);
  if (id.includes('-MTN')) return mountain.taskFor(id, n, route, stage);
  if (id.includes('-CMP')) return camp.taskFor(id, n, route, stage);
  if (id.includes('-FRM')) return farm.taskFor(id, n, route, stage);
  if (id.includes('-MKT')) return market.taskFor(id, n, route, stage);
  if (id.includes('-LIB')) return library.taskFor(id, n, route, stage);
  if (id === dates && n === 3) {
    const total = num(stage);
    return {
      title: 'Put one pebble at each basket. Tap it again to take it back.',
      prompt: [
        ['عَشَرَةٌ', 'Ten'],
        ['تِسْعَةٌ', 'Nine'],
        ['ثَمَانِيَةٌ', 'Eight'],
        ['سَبْعَةٌ', 'Seven'],
        ['سِتَّةٌ', 'Six'],
        ['خَمْسَةٌ', 'Five'],
        ['أَرْبَعَةٌ', 'Four'],
        ['ثَلَاثَةٌ', 'Three'],
        ['اِثْنَانِ', 'Two'],
      ][total],
      note: 10 - total + ' left in your hand · ' + total + ' placed',
      items: Array.from({ length: 8 }, (_, i) => [
        '',
        (i < 4 ? 'Left ' : 'Right ') + ((i % 4) + 1),
      ]),

      ready: total === 8,
      mask: true,
    };
  }
  if (id === falls && (n === 5 || n === 6))
    return {
      title:
        n === 5
          ? 'Uncover the wall. Leave the last stone in place until you’ve looked.'
          : 'Let the water run.',
      items: [['أَرْفَعُ حَجَرًا.', 'Lift a stone']],
      next: 0,
      note: stage + (n === 5 ? 0 : 2) + ' of 3 lifted',
      ready: stage === (n === 5 ? 2 : 1),
    };
  if (id === prices && n === 10) {
    const target = chosenPrice(route);
    return {
      title:
        route[5] === '1'
          ? 'Yesterday’s rumour changed every price. Ask each seller again.'
          : 'Check all three sellers before the caller goes round.',
      prompt: stage < 3 ? quoted[(route[5] === '1' ? 3 : 0) + stage] : undefined,
      note:
        target
          .slice(0, stage)
          .map((value, i) => priceNames[[2, 0, 1][i]] + ' ' + value)
          .join(' · ') || 'Start at the soap stall',
      cover: true,
      items: nums.map((v, i) => [pay[i], v + ' dirhams']),
      next: nums.indexOf(target[stage]),
      ready: stage === 3,
      miss: 'Ask the seller to show the coins again. Count each row once.',
    };
  }
  if (id === stand && n === 6) {
    return {
      title: 'Choose each word by its beginning. Notice the dots.',
      prompt: [
        ['بَاءٌ ثُمَّ أَلِفٌ', 'Bāʾ then alif'],
        ['خَاءٌ', 'Khāʾ'],
        ['بَاءٌ ثُمَّ يَاءٌ', 'Bāʾ then yāʾ'],
      ][stage],
      items: [
        ['خُبْزٌ', 'Bread'],
        ['بَيْتٌ', 'House'],
        ['بَابٌ', 'Door'],
      ],
      next: [2, 0, 1][stage],
      ready: stage === 3,
      note: stage + ' of 3 words matched',
      miss: 'Look at the dot on the first letter. The two bāʾ words have different second letters.',
    };
  }
  if (id === path && n === 5)
    return {
      title: 'Point from the compass stone first. Then tell Hafsa in words.',
      items: [
        ['يَسَارًا', 'Point left'],
        ['يَمِينًا', 'Point right'],
      ],
      choose: true,
      next: 0,
      ready: !!stage,
      note: stage
        ? 'Your hand points ' + (stage === 1 ? 'left' : 'right') + '. Hafsa will trust your words.'
        : '',
    };
  if (id === guest && n === 6)
    return {
      title: 'Help the stranger read his labels.',
      items: [['أُدِيرُ الْوَرَقَةَ.', 'Turn the paper']],
      next: 0,
      ready: !!stage,
    };
}
export function placeItem(task, stage, i) {
  if (!Number.isInteger(i) || !task?.items[i]) return stage;
  if (task.mask) return stage ^ (1 << i);
  if (task.ready) return stage;
  if (task.choose) return i + 1;
  return task.next === i ? stage + 1 : stage;
}
export function sceneState(story, route, at, stage, swapped = false) {
  const { id, i } = story;
  const s = { id, i, at };
  if (id.includes('-PAL')) return palace.scene(s, route, stage);
  if (id.includes('-CST')) return coast.scene(s, route, stage);
  if (id.includes('-MTN')) return mountain.scene(s, route, stage);
  if (id.includes('-CMP')) return camp.scene(s, route, stage);
  if (id.includes('-FRM')) return farm.scene(s, route, stage);
  if (id.includes('-MKT')) return market.scene(s, route, stage);
  if (id.includes('-LIB')) return library.scene(s, route, stage);
  if (id === bread) {
    s.flip = at >= 2 !== swapped;
    if (at >= 8) s.x = [160, 83, 232][route[7]];
  }
  if (id === dates) {
    s.n = at <= 3 ? num(stage) : 8;
    s.placed = at <= 3 ? stage : 255;
    if (at === 3) s.x = route[0] === '0' ? 173 : 146;
  }
  if (id === falls) s.n = at < 5 ? 0 : at === 5 ? stage : at === 6 ? 2 + stage : 3;
  if (id === stand) {
    s.flip = at < 6;
    s.x = at > 4 ? 173 : 149;
  }
  if (id === path && at >= 5)
    s.flip = at === 5 ? (stage === 1 ? true : stage === 2 ? false : undefined) : route[5] === '0';
  if (id === prices) {
    const [soap, honey, cloth] = at >= 10 ? chosenPrice(route) : [5, 4, 8];
    s.coins = [soap, cloth, honey];
    s.x = at === 3 || at === 4 || at === 5 ? 236 : at === 6 || at === 7 ? 85 : 160;
  }
  if (id === guest) {
    s.flip = at >= 4 !== swapped;
    s.turn = at === 6 && !stage;
  }
  return s;
}
const rect = (x, y, w = 52, h = 48) => [x - w / 2, y - h / 2, w, h];
const trays = (x, dx, y) => [rect(x, y, 70, 49), rect(x + dx, y, 70, 49)];
export function targets(id, at, s, task) {
  if (id.includes('-PAL')) return palace.targets(s, task, rect);
  if (id.includes('-CST')) return coast.targets(s, task, rect);
  if (id.includes('-MTN')) return mountain.targets(s, task, rect);
  if (id.includes('-CMP')) return camp.targets(s, task, rect);
  if (id.includes('-FRM')) return farm.targets(s, task, rect);
  if (id.includes('-MKT')) return market.targets(s, task, rect);
  if (id.includes('-LIB')) return library.targets(s, task, rect);
  if (task && !task.ready) {
    if (task.mask)
      return Array.from({ length: 8 }, (_, i) => [17 + (i >> 2) * 167 + (i % 4) * 29, 91, 29, 54]);
    if (id === falls) return [rect(159, 66)];
    if (id === guest) return [rect(160, 121)];
    if (id === path) return [rect(66, 111, 84, 63), rect(214, 107, 79, 70)];
    return [];
  }
  if ((id === bread && (at === 1 || at === 2)) || (id === guest && at === 4)) {
    const p = id === bread ? trays(102, 116, 97) : trays(121, 78, 119);
    return s.flip ? p.reverse() : p;
  }
  if (id === falls && at === 4)
    return [rect(158, 51, 76, 69), rect(43, 37, 68, 62), rect(277, 72, 69, 58)];
  if (id === falls && at === 5) return [rect(158, 55, 64, 64)];
  if (id === path && at === 4) return [rect(69, 100, 98, 70), rect(212, 98, 85, 64)];
  if (id === bread && at === 7)
    return [rect(160, 164, 60, 47), rect(54, 154, 66, 56), rect(258, 154, 66, 56)];
  return [];
}
export function interpret(id, n, route, stage, index, answer) {
  if (id.includes('-PAL')) return palace.interpret(id, n, route, index, answer);
  if (id.includes('-CST')) return coast.interpret(id, n, route, index, answer);
  if (id.includes('-MTN')) return mountain.interpret(id, n, route, index, answer);
  if (id.includes('-CMP')) return camp.interpret(id, n, route, index, answer);
  if (id.includes('-FRM')) return farm.interpret(id, n, route, index, answer);
  if (id.includes('-MKT')) return market.interpret(id, n, route, index, answer);
  if (id.includes('-LIB')) return library.interpret(id, n, route, index, answer);
  if (id === bread && n === 9 && index === 0)
    return {
      ...answer,
      effect:
        [
          'Mum takes the whole loaf between her hands and keeps her eyes on you. She heard Hassan’s stomach from the roof.',
          'Mum sets down the half loaf and cuts two pieces from it. She asks whether Hassan got the crust.',
          'The loaf has gone cold. Mum wants to know what Layla saw between the standing stones.',
        ][route[7]] +
        (route[4] === '0'
          ? ' She drinks the water before you can sit down.'
          : ' She pours two cups.'),
    };
  if (id === dates && n === 9 && index === 0 && route[6] === '2')
    return {
      ...answer,
      effect: 'Husna underlines “here” on the sheet. She asks no more about the road.',
    };
  if (id === falls && n === 4 && index === 0 && route[0] === '1')
    return {
      ...answer,
      effect: 'Sami holds up his wet sandal. While Khadija was carrying jars he found a way in.',
    };
  if (id === falls && n === 10 && index === 0 && route[9] === '1')
    return {
      ...answer,
      effect:
        'Sami turns, cups both hands round his mouth and passes the word on to the little gardener.',
    };
  if (id === prices && n === 11 && index === 0 && route[5] === '1')
    return {
      ...answer,
      effect:
        '“Five. It was four until somebody told Maryam.” He puts his finger on the date of yesterday’s card.',
    };
  if (id === stand && n === 5 && index === 0 && route[4] === '2')
    return {
      ...answer,
      effect:
        'You call her from the doorway. There’s a long pause, then the scuff of her sandal. She slides back onto the cushion.',
    };
  if (id === path && n === 11 && index === 0 && route[10] === '1')
    return {
      ...answer,
      effect: 'You turn the cup upside down together before setting out at dawn with Suhayb.',
    };
  if (id === dates && n === 8 && route[6] === '1' && index === 0)
    return {
      ...answer,
      text: ['أَنَا أَخْطَأْتُ فِي الْعَدِّ.', 'I counted wrong.'],
      effect: 'Salim stops emptying his pockets. Husna crosses out nine and lets him hold the pen.',
    };
  if (id === path && n === 5 && stage && index + 1 !== stage)
    return {
      ...answer,
      effect:
        'Hafsa follows the word instead of your hand and returns with sand in her shoes. She repeats the word and points ' +
        (index ? 'right.' : 'left.'),
    };
  if (id === path && n === 6 && index !== 2 && Number(route[5]) !== index)
    return {
      ...answer,
      ok: false,
      effect:
        'That describes the other road. You sent her ' +
        (route[5] === '0' ? 'left to the palms.' : 'right by the tent.'),
    };
  return answer;
}
