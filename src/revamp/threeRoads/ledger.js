import { loadJournal } from '../thread/journal.js';
import { done } from './archive.js';
const memories = {
  'MKT-1': [
    'Mazhar carried the jar and counted out the flour for every morning.',
    'You let Rida offer the leaven to hungry neighbours. You even found him a smaller spoon.',
    'You asked Munawar to repeat all the instructions. He found a shaded place for the jar.',
  ],
  'MKT-2': [
    'You asked Naim for the missing measure. Rim filled the gap.',
    'You wrote four sacks of salt. One cart had room to spare.',
  ],
  'MKT-3': [
    'You slipped four coins under Kamal’s bill. He bought you coffee.',
    'You asked for a recount at the counter. Kamal gave the four coins away in full view of the yard.',
  ],
  'OAS-4': [
    'You read Yahya’s first line with him by the water.',
    'You drew a label for each feed sack and drew the barley twice.',
  ],
  'OAS-5': [
    'You asked Layla for the beginning. She closed the book and told you the story.',
    'You turned your own book upside down. Leen followed you.',
  ],
  'OAS-7': [
    'You set down four accounts of the fountain, leaving a space for anything you had seen yourself.',
    'You described Adil’s wet shoes. You never claimed to have seen a flood.',
  ],
};
const carried = {
  'ROA-TRD-1': ['MKT-3'],
  'ROA-TRD-3': ['MKT-1'],
  'ROA-TRD-4': ['MKT-2'],
  'ROA-TRD-5': ['MKT-3'],
  'ROA-TRD-6': ['MKT-3'],
  'ROA-TEA-1': ['OAS-4', 'OAS-5'],
  'ROA-TEA-3': ['OAS-5'],
  'ROA-TEA-6': ['OAS-4'],
  'ROA-TRV-1': ['OAS-7'],
  'ROA-TRV-3': ['OAS-7'],
  'ROA-TRV-5': ['OAS-7'],
};
export function echoes(id, storage) {
  const { records } = loadJournal(storage);
  return (carried[id] || []).flatMap((k) => {
    const index = records[k]?.pick;
    return index != null && memories[k][index] ? [{ id: k, index, text: memories[k][index] }] : [];
  });
}
export function afterword(s, id) {
  if (!done(s, id)) return null;
  const picks = s.records[id].picks;
  if (id === 'ROA-TRD-1') {
    return [
      picks[3] === '1'
        ? 'Salim puts down five strokes with the long pencil.'
        : 'The miller borrows the short pencil to mark his sack.',
      picks[11] === '1'
        ? 'By the well two buckets knock out the rhythm of the price.'
        : 'Salim sees his tiny drawing again by the well.',
      picks[15] === '1'
        ? 'Khadija’s paper fold holds all the way home.'
        : 'Khadija folds her cotton wrapper for tomorrow.',
      picks[17] === '1'
        ? 'The back of the old slip has today’s price.'
        : 'Both sides of the slip tell the story of your first loaf.',
      picks[23] === '1'
        ? 'Hassan sits for a moment in the quiet.'
        : 'Hassan keeps the paper just as you folded it.',
    ];
  }
  if (id === 'ROA-TRD-2')
    return [
      picks[2] === '1'
        ? 'Nawal leaves the slim bookmark at the page with the ladle.'
        : 'The man at the door saw only a blank scrap.',
      picks[7] === '1'
        ? 'The little girl carries her cup from one end of the table to the other.'
        : 'The red thread migrates from the little girl’s chair to her wrist.',
      picks[15] === '1'
        ? 'The boy draws the three tables on his new lid.'
        : 'A handle on the left will suit the boy better, his aunt decides.',
      picks[22] === '1'
        ? 'Kamal opens his hand for a seventh time. This time he is offering you a date.'
        : 'Kamal wipes the table until the last coin marks disappear.',
    ];
  return [];
}
