import { loadJournal } from '../thread/journal.js';
import { done } from './archive.js';
const memories = {
  'LIB-5': [
    'You restored the missing dots for bread on Hamid’s order for the watch.',
    'You took bread and ink together to the watch above the Library.',
  ],
  'CST-2': [
    'You asked Safiya to give Zaki time without saying why.',
    'You counted ropes with Zaki until he let go to point at the last one.',
  ],
  'CMP-3': [
    'You drew a little arrow on Siham’s chart to show which way you were looking.',
    'You sketched a bend from memory. Siham laid the drawings together. One hill seemed to be two.',
  ],
  'PAL-1': [
    'You offered beginners the next session. Abeer put your name on the notice.',
    'You paired a reader with a listener. Afaf went first.',
  ],
  'LIB-2': [
    'You spoke to Nadim quietly about the two vowels.',
    'You let Basil show Nadim the cover.',
  ],
  'LIB-1': [
    'Mum sent back the camel book with both lending slips.',
    'You explained why you kept reading the camel book. Huda changed the entry.',
  ],
  'MTN-3': [
    'You drew a book open at the last page on a mountain letter for Layla.',
    'You left just the name on the mountain letter. Ruba wrote it carefully.',
  ],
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
  'OAS-1': [
    'You stitched the bend in blue on Sami’s cloth.',
    'You left Sami two stones. He slipped the little one into his pocket.',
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
  'ROA-TEA-1': ['OAS-4', 'OAS-5', 'LIB-1', 'PAL-1'],
  'ROA-TEA-2': ['OAS-1'],
  'ROA-TEA-3': ['OAS-5', 'MTN-3'],
  'ROA-TEA-4': ['LIB-2'],
  'ROA-TEA-6': ['OAS-4'],
  'ROA-TRV-1': ['OAS-7'],
  'ROA-TRV-2': ['CMP-3'],
  'ROA-TRV-3': ['OAS-7'],
  'ROA-TRV-4': ['CST-2'],
  'ROA-TRV-5': ['OAS-7'],
  'ROA-TRV-6': ['LIB-5'],
};
// Each earlier yes/no encounter may also be absent. The first two
// in these classrooms are kept independently as two base-three digits.
const paired = (id) => id === 'ROA-TEA-1' || id === 'ROA-TEA-3';
export function evidenceIndex(id, history) {
  const pick = (key) => history.find((e) => e.id === key)?.index ?? -1;
  return paired(id)
    ? (pick(carried[id][0]) + 1) * 3 + pick(carried[id][1])
    : (history[0]?.index ?? -1);
}
export function echoes(id, storage, record) {
  const { records } = loadJournal(storage);
  return (carried[id] || []).flatMap((k) => {
    const v = record?.witness;
    let index = records[k]?.pick;
    if (v != null) {
      if (!paired(id)) index = v;
      else if (k === carried[id][0]) index = Math.floor((v + 1) / 3) - 1;
      else if (k === carried[id][1]) index = ((v + 1) % 3) - 1;
    }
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
  if (id === 'ROA-TRD-6')
    return [
      picks[3] === '1'
        ? 'The slate stayed propped against the cup until the hearing was over.'
        : 'Kamal left the cushion at the window for the next person waiting to be heard.',
      picks[15] === '1'
        ? 'The slip sits at the back, with a matching number by your account.'
        : 'One stitch beside your words holds the receipt from Salim.',
      picks[18] === '1'
        ? 'Nobody who reads the margin can mistake before for after.'
        : 'The little numbers survive long after most of the slate is rubbed clean.',
      picks[22] === '1'
        ? 'At the next market a yellow pennant waits on the wall at the bend.'
        : 'The merchant’s son waits at the turn to carry news in either direction.',
      s.records['ROA-TRD-5'].picks[23] === '1'
        ? 'Kamal turns his slate over. There, in his own writing, are the terms he heard from you.'
        : 'Safiya’s little parcel comes back. Kamal has folded the copy the same way and put it in dry sailcloth.',
    ];
  if (id === 'ROA-TEA-1')
    return [
      picks[3] === '1'
        ? 'A passer-by who hates lists decides to come in.'
        : 'The baker’s apprentice runs all the way to the second beginning.',
      picks[7] === '1'
        ? 'A small hand draws the green handle from your description.'
        : 'The children make a row of six tiny books.',
      picks[11] === '1'
        ? 'A chipped bowl takes its place at the doorstep in the story.'
        : 'His sister keeps the charcoal drawing of the bowl.',
      picks[19] === '1'
        ? 'Huda recognises the boy’s first hamza, with a dot of red ink at the end.'
        : 'A little wrinkle shows where the boy held on tight to the precious scrap.',
      picks[23] === '1'
        ? 'A letter in a shaky new hand has appeared on the sheet.'
        : 'In the morning you will need to straighten the fringe again.',
    ];
  if (id === 'ROA-TEA-2')
    return [
      picks[3] === '1'
        ? 'The spoon catches the light by the window again.'
        : 'Dima remembers finding the spoon by the tree path.',
      picks[7] === '1'
        ? 'Rima tries viewing the world at cup height.'
        : 'A listening game grows out of the milk cups.',
      picks[11] === '1'
        ? 'The seam around the blue ball stays closed until the end of the day.'
        : 'Two red lines cross every time the ball turns.',
      picks[15] === '1'
        ? 'One stone beside one cup. The children ask how to say beside.'
        : 'The boy holds up the paper for somebody else to see the crescent.',
      picks[19] === '1'
        ? 'Rima tries lifting one hill at a time, starting with the inkwell lid.'
        : 'Dima takes a careful look at the blue spot on the empty cup.',
      picks[23] === '1'
        ? 'A small ball rolls out from behind the box.'
        : 'Dima gives her brother the date on its little square of paper.',
    ];
  if (id === 'ROA-TEA-3')
    return [
      picks[3] === '1'
        ? 'The shortest finger starts at the market.'
        : 'One finger travels halfway from the house before meeting its friend.',
      picks[7] === '1'
        ? 'The paper strip leaves a fold at the page with Bilal’s name.'
        : 'After the crossing a thread from your cloak still holds the page.',
      picks[11] === '1'
        ? 'When fire is mentioned, half a dozen little hands reach for the plate.'
        : 'The children turn over the pieces and wonder what’s missing.',
      picks[15] === '1'
        ? 'An upside-down lid calls the windblown words back.'
        : 'A white shell passes back and forth in the wind.',
      picks[19] === '1'
        ? 'On the road Layla traces a letter under her cup before she takes the first sip.'
        : 'Every time she ties her bag, Layla finds her first letter.',
      picks[23] === '1'
        ? 'At home mother and son have a new game.'
        : 'One blue line joins two halves when Bilal opens the cloth.',
      s.records['ROA-TEA-1'].picks[11] === '1'
        ? 'The chip in the boy’s bowl from your first class would fit here, Layla thinks.'
        : 'A drawing in charcoal comes to the quay from the boy at the Palace door. Another dish to add to the story.',
    ];
  if (id === 'ROA-TEA-4')
    return [
      picks[3] === '1'
        ? 'Farah wrote your first reading in the margin.'
        : 'Farah started, you listened. The two cards are still in that order.',
      picks[7] === '1'
        ? 'Two tailors, linked with one stroke.'
        : 'The red curl stands out even by lamplight.',
      picks[15] === '1'
        ? 'Huda has drawn a little circle on each sample request.'
        : 'A pencil line holds each day of writing still.',
      picks[19] === '1'
        ? 'A reader coming in late thanks Hisham for the warm tea.'
        : 'The second cup is full now. Farah decides you earned it.',
      picks[23] === '1'
        ? 'Two yellow copies travel to the market in your sleeve.'
        : 'The square of paper in your sleeve still holds Farah’s first question.',
    ];
  if (id === 'ROA-TEA-5')
    return [
      picks[3] === '1'
        ? 'Nawal still rules straight lines with a pen case.'
        : 'The right margin of Nawal’s copy is full now.',
      picks[7] === '1'
        ? 'The pen seller recognises his fine point on the original.'
        : 'The broad example is clear from the last chair.',
      picks[11] === '1'
        ? 'Firas’s friend finds his name in a sentence of his own.'
        : 'The line on Firas’s page runs from one letter to a whole name.',
      picks[15] === '1'
        ? 'A slate from the paper stall leans against the oven.'
        : 'Tomorrow’s regulars will meet Samra in the last letter of a verb.',
      picks[19] === '1'
        ? 'A small finger found the doctor at the far end of the line.'
        : 'A boy whispered his answer. It crossed the whole market.',
      picks[23] === '1'
        ? 'The boy tried the new example before anybody made a copy.'
        : 'The boy wrote the next exercise with two of his teachers.',
    ];
  if (id === 'ROA-TEA-6')
    return [
      picks[3] === '1'
        ? 'Two baskets fit neatly in Zubayr’s box.'
        : 'Each time you pass, another bag hangs on Zubayr’s stand.',
      picks[7] === '1'
        ? 'Sunday’s room still smells of the wood shed.'
        : 'Sadiq keeps a broom by the orchard wall for the petals.',
      picks[11] === '1'
        ? 'A farmer takes three pebbles from Hanan’s dish.'
        : 'Hanan’s pocket holds just enough stones for the sum.',
      picks[15] === '1'
        ? 'Zubayr remembers you stopping him twice at the gate.'
        : 'The hardest question was the one Zubayr asked himself.',
      picks[19] === '1'
        ? 'Sumayya leaves a key under the wooden bench.'
        : 'Breakfast in the orchard before the first visitor.',
      picks[23] === '1'
        ? 'You can hear them deciding which aunt it ought to be.'
        : 'By sunset the practice sheet has quite a new fold in it.',
    ];
  if (id === 'ROA-TRV-1')
    return [
      picks[3] === '1'
        ? 'The red thread waits on its spool for the next difficult address.'
        : 'Adil slips the needle seller’s label inside the second pocket.',
      picks[7] === '1'
        ? 'Maryam’s map turns smoothly on its stick.'
        : 'There’s a fresh crease in the cart road.',
      picks[11] === '1'
        ? 'The needle box smells faintly of soap.'
        : 'A square of cloth sits by Maryam’s name.',
      picks[15] === '1'
        ? 'The mountain letter carries a sketch of the crossing.'
        : 'Adil spots the line of green under the blue.',
      picks[19] === '1'
        ? 'Khawla’s friend gets a sample of white cloth.'
        : 'Maryam finds her name on the outside too.',
      picks[23] === '1'
        ? 'A blue line and a green door begin your record of the week.'
        : 'The boy at the crossing takes the first square on your page.',
    ];
  if (id === 'ROA-TRV-2')
    return [
      picks[3] === '1'
        ? 'The weight keeps five cards together in the wind.'
        : 'The leather strip curls up in a neat roll.',
      picks[7] === '1'
        ? 'Eye of the Needle sits in a separate book of children’s names.'
        : 'A tiny needle remains at the edge of the sheet.',
      picks[11] === '1'
        ? 'Two turns hold their shape in the little rope.'
        : 'A notch on Siham’s rock shows the west.',
      picks[15] === '1'
        ? 'Burhan fills the waiting line when the boy arrives.'
        : 'The pebble moves back to the water.',
      picks[19] === '1'
        ? 'A faint iron ring runs round the tree on the carter’s sketch.'
        : 'The carter’s thumbprint stays in the fold.',
      picks[23] === '1'
        ? 'Dots of sand on the old road, to be checked after the wind.'
        : 'Monday’s date is clipped to the new line.',
    ];
  if (id === 'ROA-TRV-3')
    return [
      picks[3] === '1'
        ? 'The road in the last letter of your name survives on the other side of the slate.'
        : 'A bend in your name travels in the book.',
      picks[7] === '1'
        ? 'The cloth on Labib’s sleeve shows up well against the hill.'
        : 'Labib takes the cloth back with a little bow.',
      picks[11] === '1'
        ? 'The slate knocks against the brass buckle.'
        : 'The loop across your palm is still white with chalk.',
      picks[15] === '1'
        ? 'He can untie the knot now. Putting it back is another matter.'
        : 'He rinses the cup and returns it at the next stop.',
      picks[19] === '1'
        ? 'A strip of paper folds out towards your answer.'
        : 'One number on an old page leads to a new one.',
      picks[23] === '1'
        ? 'Labib’s cup on the chart has a tiny handle.'
        : 'The buckle on the map is still absurdly large.',
    ];
  if (id === 'ROA-TRV-4')
    return [
      picks[3] === '1'
        ? 'There’s chalk on the buckle.'
        : 'A white line on the cloth survives the night.',
      picks[7] === '1'
        ? 'A piece of sailcloth keeps your place.'
        : 'The copy catches the first light through the open lid.',
      picks[11] === '1' ? 'A whole line to say no.' : 'Zaki can see your underline from the steps.',
      picks[15] === '1'
        ? 'By the fold a number points to the last line.'
        : 'Evening just fits across the fold.',
      picks[19] === '1'
        ? 'A knot for Bassam’s daughter to recognise.'
        : 'Bassam’s pockets turn four colours.',
      picks[23] === '1'
        ? 'The lamp has shifted. Zaki’s name runs up the edge of the page.'
        : 'A name where the pen was left.',
    ];
  if (id === 'ROA-TRV-5')
    return [
      picks[3] === '1'
        ? 'The bolt stays off the gate well after the meeting.'
        : 'Tea from Naim’s flask goes round at the well.',
      picks[7] === '1'
        ? 'The boy’s mother is already looking for lentils.'
        : 'The cloth dries on the side of the cart.',
      picks[11] === '1'
        ? 'Three pairs of stones beside the big bucket.'
        : 'Six single stones beside the little bucket.',
      picks[15] === '1'
        ? 'Hajar tears the loaf in two and passes the halves in opposite directions.'
        : 'A piece of bread makes its way back to the mill that ground the flour.',
      picks[19] === '1'
        ? 'The boy has put the brass ring back in his drawing.'
        : 'Three rings left by a little cup.',
      picks[23] === '1'
        ? 'Adil puts the old bag back in your hands at the gate.'
        : 'Under the chair you find a familiar worn strap.',
    ];
  if (id === 'ROA-TRV-6')
    return [
      picks[3] === '1'
        ? 'A page in Raif’s book stayed open for Sakina.'
        : 'The two dates are still together on the slip.',
      picks[7] === '1'
        ? 'A little strap runs from the bottom of the old bag to the top.'
        : 'Three pockets on a square of leather.',
      picks[11] === '1'
        ? 'Salma remembers a blue thread round the first word.'
        : 'Salma kept the loop from beside the seal.',
      picks[15] === '1'
        ? 'You made the higher ring with room to spare.'
        : 'A small ring still low enough for the children.',
      picks[19] === '1'
        ? 'They keep the stool with the blue seat for couriers.'
        : 'There’s room on the stone for two.',
      picks[23] === '1'
        ? 'She reads about the baby before she meets the dyer on the next page.'
        : 'She meets the dyer, then finds him asleep as a baby on his mother’s lap.',
    ];
  return [];
}
