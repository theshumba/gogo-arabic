import { requestsById } from './list.js';
import { DONE } from './desk.js';

// Links concern shared circumstances. A repeat first name alone doesn't
// make two customers the same person. No customer in a sealed note is named.
export const pairs = [
  [
    'WRK-WEA-1',
    'JOU-FRM-1',
    'A different side of the water can change what belongs in a picture of the road.',
  ],
  [
    'WRK-WEA-5',
    'JOU-FRM-2',
    'A small object can carry memories. Which detail mattered most to its owner?',
  ],
  [
    'WRK-POT-4',
    'JOU-FRM-3',
    'Think of the way someone described a familiar object that was difficult to replace.',
  ],
  [
    'WRK-FIS-7',
    'JOU-FRM-4',
    'Sharing out a catch also meant checking that everyone had been counted.',
  ],
  ['WRK-BAK-5', 'JOU-FRM-5', 'Half a sentence can leave you guessing what the speaker meant.'],
  ['WRK-FIS-6', 'JOU-FRM-6', 'Where does a story leave room for what we can actually see?'],
  [
    'WRK-JOI-8',
    'JOU-CMP-1',
    'A simple way to help a borrowed object find its way home might also work here.',
  ],
  [
    'WRK-POT-1',
    'JOU-CMP-2',
    'Who was carrying the water, and what happened when they poured it out?',
  ],
  [
    'WRK-GUI-6',
    'JOU-CMP-3',
    'Think about the little clues on the path that made someone ask a question.',
  ],
  [
    'WRK-GRO-6',
    'JOU-CMP-4',
    'How can you describe a product in terms that you and a customer can agree on?',
  ],
  ['WRK-BAK-8', 'JOU-CMP-5', 'A present sometimes needs words to explain why you left it.'],
  ['WRK-GUI-2', 'JOU-CMP-6', 'You can remember a road and still have trouble recognising it.'],
  [
    'WRK-FIS-8',
    'JOU-MTN-1',
    'There was also a household waiting to hear what would be on the table.',
  ],
  [
    'WRK-BIN-8',
    'JOU-MTN-2',
    'Can you offer help without asking someone to tell you a private matter?',
  ],
  [
    'WRK-GRO-5',
    'JOU-MTN-3',
    'Think of the way someone planned a visit around things that happen in their own time.',
  ],
  [
    'WRK-FIS-2',
    'JOU-MTN-4',
    'Keep the things you have observed separate from the things you can only guess.',
  ],
  [
    'JOU-LIB-6',
    'JOU-MTN-5',
    'You walked quietly with someone who needed time to find the right words.',
  ],
  [
    'WRK-JOI-2',
    'JOU-MTN-6',
    'Someone else had to describe a doorway from memory. What was on the outside?',
  ],
  [
    'WRK-GUI-3',
    'JOU-CST-1',
    'A change on the road can force a new return time. How did you explain it?',
  ],
  [
    'WRK-BAK-6',
    'JOU-CST-2',
    'Think of the care it took to deliver two identical orders to separate families.',
  ],
  [
    'WRK-GRO-7',
    'JOU-CST-3',
    'More than one person can have a reason to want a tree in a particular spot.',
  ],
  [
    'WRK-WEA-6',
    'JOU-CST-4',
    'Which words let you picture an object that someone else was holding?',
  ],
  [
    'WRK-GUI-5',
    'JOU-CST-5',
    'A guide and a walker once agreed which parts of a walk were worth describing.',
  ],
  [
    'WRK-BAK-5',
    'JOU-CST-6',
    'You can put the part of a message you know into words, and leave a space for the rest.',
  ],
  [
    'WRK-BAK-8',
    'JOU-PAL-1',
    'The right words can matter as much as the thing you deliver with them.',
  ],
  [
    'WRK-POT-7',
    'JOU-PAL-2',
    'A single mark can change the reading. How did you check it with the writer?',
  ],
  [
    'WRK-GRO-8',
    'JOU-PAL-3',
    'Seeds are easier to identify with the help of someone who knows the garden.',
  ],
  ['JOU-FRM-1', 'JOU-PAL-4', 'It can take a walk to notice things that a drawing leaves out.'],
  [
    'WRK-GUI-1',
    'JOU-PAL-5',
    'Think of what made the same distance feel different to several people.',
  ],
  [
    'WRK-BIN-3',
    'JOU-PAL-6',
    'A key without its lock, a lock without its key. What can we ask without asking too much?',
  ],
  [
    'WRK-FIS-5',
    'JOU-LIB-1',
    'A sheet of paper by the water. Think about the lesson with a notebook by the pier.',
  ],
  [
    'WRK-BIN-4',
    'JOU-LIB-1',
    'Rain on the road, spray on a boat. Which part of the page needed protecting?',
  ],
  [
    'WRK-BAK-3',
    'JOU-LIB-2',
    'One number counted what you had. The other counted what people needed.',
  ],
  [
    'WRK-WEA-8',
    'JOU-LIB-3',
    'Several people contributed to one piece of work. How did you leave room for everyone?',
  ],
  [
    'WRK-JOI-7',
    'JOU-LIB-4',
    'A drawing can mean a great deal to its owner even when the paint has run.',
  ],
  ['WRK-GUI-8', 'JOU-LIB-5', 'A route can read differently on the way back.'],
  [
    'WRK-GUI-7',
    'JOU-LIB-6',
    'Another walker wanted silence. Think about how you asked what they preferred.',
  ],
  ['WRK-BAK-6', 'JOU-MKT-1', 'A delivery time can explain why a door is open.'],
  ['WRK-GRO-6', 'JOU-MKT-2', '“Sour” and “heavy” both need a comparison.'],
  [
    'WRK-WEA-3',
    'JOU-MKT-3',
    'Words for colour are easier to find with something beside the sample.',
  ],
  ['WRK-FIS-4', 'JOU-MKT-4', 'A written agreement helped two people remember who owed what.'],
  ['WRK-WEA-6', 'JOU-MKT-5', 'Both visitors noticed a detail in something they saw only briefly.'],
  [
    'WRK-FIS-7',
    'JOU-MKT-6',
    'You had to share things between households and keep track of the count.',
  ],
  [
    'WRK-BAK-2',
    'JOU-OAS-1',
    'Think of a previous traveller faced with carrying more than he wanted.',
  ],
  [
    'WRK-GRO-7',
    'JOU-OAS-2',
    'The place you start changes what you count. Think of the tree between two paths.',
  ],
  ['WRK-WEA-1', 'JOU-OAS-3', 'Three landmarks can become three simple marks.'],
  [
    'WRK-JOI-3',
    'JOU-OAS-4',
    'Keeping the surprise can be as important as getting the parcel there.',
  ],
  [
    'WRK-GRO-8',
    'JOU-OAS-5',
    'The people living by the water know things that a map cannot tell us.',
  ],
  ['WRK-WEA-5', 'JOU-OAS-6', 'A place or a pattern can remind someone of a sister.'],
];
export function earlierRequest(id, entries) {
  for (const [a, b, reason] of pairs) {
    const other = a === id ? b : b === id ? a : '';
    if (!other || !(entries?.[other]?.step >= DONE)) continue;
    const request = requestsById.get(other);
    const entry = entries[other];
    if (request && request.paths[entry.choice]) return { request, entry, reason };
  }
  return null;
}
