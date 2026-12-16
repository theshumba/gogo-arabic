// Manuscripts use fixed rows so the author's punctuation remains part of the line.
// A wrong strip is deliberately plausible. Its index tells us which idea to revisit.
import { roof } from './tales/roof.js';
import { cloth } from './tales/cloth.js';
import { bread } from './tales/bread.js';
import { wall } from './tales/wall.js';
import { windows } from './tales/windows.js';
import { leaving } from './tales/leaving.js';
import { pauses } from './tales/pauses.js';
import { later } from './tales/pausesTwo.js';
import { questions } from './tales/questions.js';
import { storyId } from './log.js';
import { mix } from '../study/text.js';

import { readVolume } from './manuscript.js';
import { notes } from './tales/library/notes.js';
import { desk } from './tales/library/desk.js';
import { ink } from './tales/library/ink.js';
import { paper } from './tales/library/paper.js';
import { witnesses } from './tales/library/witnesses.js';
import { behind } from './tales/library/behind.js';
import { late } from './tales/library/late.js';

import { witness } from './tales/market/witness.js';
import { marks } from './tales/market/marks.js';
import { debts } from './tales/market/debts.js';
import { weights } from './tales/market/weights.js';
import { whispers } from './tales/market/whispers.js';
import { closing } from './tales/market/closing.js';
import { testimony } from './tales/market/reports.js';
import { field } from './tales/farm/field.js';
import { canal } from './tales/farm/canal.js';
import { orchard } from './tales/farm/orchard.js';
import { harvest } from './tales/farm/harvest.js';
import { kin } from './tales/farm/kin.js';
import { cart } from './tales/farm/cart.js';
import { cards } from './tales/farm/cards.js';
import { gate } from './tales/camp/gate.js';
import { guest } from './tales/camp/guest.js';
import { shade } from './tales/camp/shade.js';
import { ridge } from './tales/camp/ridge.js';
import { beyond } from './tales/camp/beyond.js';
import { road } from './tales/camp/road.js';
import { fire } from './tales/camp/fire.js';
import { terraces } from './tales/mountain/terraces.js';
import { signals } from './tales/mountain/signals.js';
import { threshold } from './tales/mountain/threshold.js';
import { thaw } from './tales/mountain/thaw.js';
import { shelter } from './tales/mountain/shelter.js';
import { summit } from './tales/mountain/summit.js';
import { relays } from './tales/mountain/relay.js';
import { arrivals } from './tales/coast/arrivals.js';
import { pilots } from './tales/coast/pilots.js';
import { letters } from './tales/coast/letters.js';
import { weather } from './tales/coast/weather.js';
import { knot } from './tales/coast/knot.js';
import { tide } from './tales/coast/tide.js';
import { registers } from './tales/coast/register.js';
import { petitions } from './tales/palace/petitions.js';
import { doorways } from './tales/palace/doorways.js';
import { minutes } from './tales/palace/minutes.js';
import { folds } from './tales/palace/folds.js';
import { margins } from './tales/palace/margins.js';
import { lastLight } from './tales/palace/lastLight.js';
import { amendments } from './tales/palace/copy.js';
import { upstairs } from './tales/home/upstairs.js';
import { guests } from './tales/home/guests.js';
import { pantry } from './tales/home/pantry.js';
import { chair } from './tales/home/chair.js';
import { basket } from './tales/home/basket.js';
import { stillness } from './tales/home/stillness.js';
import { implications } from './tales/home/implications.js';
const asides = Object.fromEntries(
  [pauses, later].flatMap((part) =>
    part.split('\n\n').map((group) => {
      const [number, ...lines] = group.split('\n');
      return [
        number,
        Object.fromEntries(
          lines.map((text) => {
            const [page, ar, en] = text.split('|');
            return [page, { ar, en }];
          })
        ),
      ];
    })
  )
);
const prompts = Object.fromEntries(
  questions.split('\n\n').map((group) => {
    const [number, ...lines] = group.split('\n');
    return [
      number,
      lines.map((text) => {
        const [ar, en] = text.split('|');
        return { ar, en };
      }),
    ];
  })
);
function manuscript(source) {
  const [heading, glossary, ...lines] = source.split('\n');
  const [number, title, teller, listener, aim] = heading.split('|');
  const id = storyId(Number(number));
  const terms = glossary.split('|');
  const words = [0, 3, 6].map((i) => {
    const [ar, read, en] = terms.slice(i, i + 3);
    return { ar, read, en };
  });
  const pages = lines.slice(0, 8).map((line, i) => {
    const [ar, en] = line.split('|'),
      extra = asides[number][i + 1];
    return extra ? { ar: ar + ' ' + extra.ar, en: en + ' ' + extra.en } : { ar, en };
  });
  const turns = lines.slice(8, 14).map((line, i) => {
    const [task, a, b, c, en, swap, slip, repair] = line.split('|');
    const answer = [a, b, c];
    const choices = [...answer, slip];
    const order = mix(['0', '1', '2', '3'], id + ':' + i);
    return {
      task,
      question: prompts[number][i],
      ar: answer.join(' '),
      en,
      choices,
      order,
      swap: Number(swap),
      repair,
    };
  });
  const endings = lines.slice(14).map((line) => {
    const [ar, en, reply, meaning, consequence] = line.split('|');
    return { ar, en, reply, meaning, consequence };
  });
  return {
    world: 'OAS',
    id,
    number: Number(number),
    title,
    teller,
    listener,
    aim,
    words,
    pages,
    turns,
    endings,
  };
}

const oasis = [roof, cloth, bread, wall, windows, leaving].flatMap((group) =>
  group.trim().split('\n\n').map(manuscript)
);
export const books = [
  ...oasis,
  ...readVolume('LIB', [desk, ink, paper, witnesses, behind, late], notes),
  ...readVolume('MKT', [witness, marks, debts, weights, whispers, closing], testimony),
  ...readVolume('FRM', [field, canal, orchard, harvest, kin, cart], cards),
  ...readVolume('CMP', [gate, guest, shade, ridge, beyond, road], fire),
  ...readVolume('MTN', [terraces, signals, threshold, thaw, shelter, summit], relays),
  ...readVolume('CST', [arrivals, pilots, letters, weather, knot, tide], registers),
  ...readVolume('PAL', [petitions, doorways, minutes, folds, margins, lastLight], amendments),
  ...readVolume('HOM', [upstairs, guests, pantry, chair, basket, stillness], implications),
];
export const library = Object.fromEntries(books.map((book) => [book.id, book]));
