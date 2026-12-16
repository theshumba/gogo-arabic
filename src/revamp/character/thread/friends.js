import { threadChoice } from './book.js';
import { makers } from './makers.js';
import { merchantWord, waypoints, region } from '../quays.js';

// Each maker has a third scene, reached in person in the existing harbour.
export const visits = [
  'The early porter is teaching the evening crew your way round the steps. He’s just taken a whole basket of oranges up for them.',
  'The driver has started a little delivery of her own. There’s one sharp apple at every stop.',
  'You can see the old winter line from here. The class from the courtyard brought their notebooks down to draw it.',
  'My brother says the climb has got shorter. His pencil is worn down to the loop.',
  'See that little blue square? A new apprentice asked for it in her first apron.',
  'On Fridays I take the younger readers to count the rings. They insist I count with them.',
  'Mother sent the miller a map of our five fields. He pinned it on the inside of the flour bin.',
  'We found a fourth sail behind the other three. A child had made it for a toy boat.',
  'I left the ridge in the shawl. The owner came back to teach us how her mother made the first one.',
  'The late coach has a new passenger. The baker’s apprentice rides out and takes orders at every stop.',
  'My daughter is almost tall enough to carry the old jar on her head. She still prefers to draw it.',
  'The last seller left an invitation inside the blue tin. Lunch by the mill on the next free morning.',
  'A visitor has written the village name in the margin. She lives in the little square by the ferry.',
  'The two streets are on separate pages now. I put your name beside the first correct address.',
  'We left the empty tray out by mistake. In the morning someone had laid the stones in a spiral too.',
  'The basket by the door has become a meeting place. The early boat always leaves a note for the late one.',
  'One of the new tiles leaned over as it dried. The keeper at the well asked for it for his own door.',
  'A child has asked what happens when there are no more questions. We have filled two pages with answers.',
  'Our narrow tray is out on loan. I can tell which courtyard has it by the trail of petals.',
  'The new mark is on the winter map now. A walker sent us a tracing of the bend at sunset.',
  'That little parcel turned out to hold a coat button. A very relieved tailor came to claim it.',
  'The readers have swapped seats twice since your visit. They can both see the words from either chair.',
  'The school sent us a drawing of the courtyard. The children gave the new leaf a page to itself.',
  'The next leaf came tucked in a letter from the old librarian. She remembers the tree.',
];
export function visit(p, id) {
  const work = threadChoice(p);
  if (work?.id !== id) return null;
  const object = makers[id].jobs[work.branch].object,
    word = merchantWord(object);
  const list = waypoints[region(object)].goods;
  const n = (id + work.branch + 1) % 4;
  return {
    word,
    list: [...list.slice(n), ...list.slice(0, n)],
    maker: makers[id].name,
    story: visits[id],
  };
}
export function sign(p, w, id, word) {
  const tag = visit(p, id),
    bit = 1 << id,
    t = w.active;
  if (!tag || word !== tag.word || !(t?.greetings & bit) || t.seals & bit) return w;
  return {
    ...w,
    seals: w.seals | bit,
    active: {
      ...t,
      seals: t.seals | bit,
      drive: Math.min(99, t.drive + 2),
      scrap: Math.min(4, t.scrap + 1),
    },
  };
}
