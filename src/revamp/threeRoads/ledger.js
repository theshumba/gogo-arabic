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
export function echoes(id, storage, record) {
  const { records } = loadJournal(storage);
  return (carried[id] || []).flatMap((k) => {
    const index = record?.witness ?? records[k]?.pick;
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
  if (id === 'ROA-TRD-3')
    return [
      picks[0] === '1'
        ? 'Mahir never leaves you behind on the bends.'
        : 'Mahir borrowed that blanket from Kamal. It’s still wrapped around the handle.',
      picks[7] === '1'
        ? 'Latifa reads her father’s words to both sisters.'
        : 'Charcoal from the little map has left a second mountain on your cuff.',
      picks[11] === '1'
        ? 'Kamal saved a crumb from each of the three folds.'
        : 'The sun comes through all four sheets. Each stroke has a twin.',
      picks[15] === '1'
        ? 'Kamal guarded the corner with his largest stone.'
        : 'The corner is back with the bread seller, still tucked inside the fold.',
      picks[19] === '1'
        ? 'A baker stamps an almond onto the new dough.'
        : 'The next batch wears the village name on its paper.',
      picks[23] === '1'
        ? 'Kamal calls the words out twice, once for the people and once for the echo.'
        : 'Mahir paints the words in letters big enough for the far corner.',
    ];
  if (id === 'ROA-TRD-4')
    return [
      picks[3] === '1'
        ? 'A loop of thread at the top of the board leaves every word visible.'
        : 'The inkwell stands over a blank corner where a thumb might once have been.',
      picks[7] === '1'
        ? 'Three children read the back of the cart before the driver has finished counting.'
        : 'The driver turns out his new pocket to show you the receipt.',
      picks[11] === '1'
        ? 'The thin yellow tracing comes back with a tick beside the word for together.'
        : 'The miller uses the blue thread to mend a tiny break in his sieve.',
      picks[19] === '1'
        ? 'The cart is out. Somebody has added the return time beside the mill door.'
        : 'The little wheel will be on its nail again the next time the cart goes out.',
      picks[23] === '1'
        ? 'Two drivers check the day on their copies.'
        : 'The driver measures four level fills without help.',
    ];
  if (id === 'ROA-TRD-5')
    return [
      picks[0] === '1'
        ? 'Safiya repeats your thanks to the merchants. They’ll lay a place for you again.'
        : 'The next time you meet, all three merchants answer your greeting together.',
      picks[7] === '1'
        ? 'The driver traces the big lettering at the bakery.'
        : 'Three little ribbons ruffle as the cart reaches the turning.',
      picks[15] === '1'
        ? 'A drawing of an oven goes home with the second merchant.'
        : 'The second merchant’s mother gets a letter wrapped round her loaf.',
      picks[23] === '1'
        ? 'Kamal writes your words on his slate before the white flag goes up.'
        : 'The copy of the terms reaches Kamal dry inside Safiya’s folded sailcloth.',
    ];
  return [];
}
