// All references point back to existing pages. The pins are intentionally local
// to the reader and have no bearing on marks, the ribbon or manuscript progress.
import { opening as sixth } from './sixth/index.js';
import { opening as seventh } from './seventh/index.js';
const opening = {
  'CIR-24': 'What else could the guest have done with the same Arabic verb?',
  'SHE-5-20': 'Can the same envelope have two recipients on two different Thursdays?',
  'CIR-23': 'Whose reason for stopping is missing from the notice on the wall?',
  'SHE-5-19':
    'Keep both versions of tomorrow and both views across the water. Which marks are evidence of somebody else’s work?',
  'CIR-22':
    'Mark the shortest silence and both uses of leaves. Can you fit two speakers to what Badr heard?',
  'SHE-5-18':
    'Watch Dalal’s pencil. Which two things she writes down separately belong together? Keep track of who promised whom the sunlight.',
  'CIR-21':
    'What did the boy with outstretched arms actually do? Keep what someone saw separate from what they guessed.',
  'SHE-5-17':
    'Keep the exact words that bind Sabiq. What can Samiha show a reader that a printer would miss?',
  'CIR-20':
    'Keep a count of the keys brought in before opening day. Why does the last visitor want to go straight up to the roof?',
  'SHE-5-16':
    'Mark the two lines that bound the old account. Which day belongs to whom? Keep an eye on the first stone.',
  'CIR-19':
    'Keep a note of the last two letters of the announcement. Do the letters on the little boards belong to that word?',
  'SHE-5-15':
    'Pin the first thing the blue thread can tell you. When can you put a dot beside a field on Amal’s map?',
  'CIR-18':
    'Collect one detail from above the tray, one from underneath and one that helps you see how a man’s name might be used twice.',
  'SHE-5-14':
    'Pin a measurement, a welcome and a reason to keep a page blank. What does Wajdi learn from the other side of the gate?',
  'CIR-17':
    'Which words were meant for the person who heard them? Trace the fingers, pens and pins as well as both colours of line.',
  'SHE-5-13':
    'Who gets a turn to ask the question, and where does the person who has to answer sit? Keep a place for the person who never climbs the steps.',
  'CIR-16':
    'Look for the questions Lubna leaves off the form. Which answer would have changed the way she read the first six lines?',
  'SHE-5-12':
    'Keep a finger on Hisham’s pocket. What does his father suppose is in there, and when does he wait long enough to find out?',
  'CIR-15':
    'Who lost a turn, and who never had one to lose? Keep a slip for each of Bashir’s reasons for sitting by the jar.',
  'SHE-5-11':
    'Which pictures show the port as a visitor sees it? Save a clue for the missing loaf and a different one for the pilot’s long stay at home.',
  'CIR-14': 'Find three places Hanan could have stopped. Who is best placed to choose one?',
  'SHE-5-10':
    'Keep a slip for each question Dawud sends his sister. Can you find what she told him in the letter he writes next?',
  'CIR-13':
    'Pin Monday’s six words and Tuesday’s six. Which words could you keep if the whole street has to learn who drew the map?',
  'SHE-5-09':
    'Pin where one witness sits, what the captain forgets and what a girl cuts out of her dress. Who can see the whole pull?',
  'CIR-12':
    'Which way would you have gone? Trace the rider, a runner who knows the way and a visitor looking for water.',
  'SHE-5-08':
    'Look for a word, a sound or an object that changes the way the story comes out on another night.',
  'CIR-11':
    'Keep a count of the cakes as the blue cloth travels. Where does the eighth ear of wheat belong?',
  'SHE-5-07':
    'Watch where each bearer stands. Which instructions depend on what a person can see? Pin one new use for each end of the bed.',
  'CIR-10':
    'Who laughed at the onion? Keep separate slips for what happened before the name, during the reading and after it. Find a laugh only one person could hear.',
  'SHE-5-06':
    'Save the sound of a door at three distances. Who waits for whom before it closes? Keep an eye on the borrowed shoes.',
  'CIR-09':
    'Collect Nadir’s parting words as the cards come to light. Which missing words change whose place at the desk is at stake?',
  'SHE-5-05':
    'Choose four Saturdays for another hearing, one for each melon seed. Pin the first piece of evidence that makes you change your mind.',
  'CIR-08':
    'Keep the two doctors apart. Who has read the book, who can put it on display and what is it that each man knows about the sea?',
  'SHE-5-04':
    'Pin one thing each witness saw firsthand and one thing they could only guess at. When did you first meet the colour yellow?',
  'CIR-07':
    'Hold the missing plum, a sentence on the back of a letter and the lamplighter’s invitation up against one another. Who heard a promise and who expected one?',
  'SHE-5-03':
    'Keep the words on the yellow slip, the number on a jar and the mark on a cup. What can Badriya promise the potter when a cup has so many meanings?',
  'CIR-06':
    'Keep a hand on the curtain, a book up a sleeve and an empty chair by the door. How much of someone else would you find in a portrait of yourself?',
  'SHE-5-02':
    'Compare what the child wrote above the line with what the grown man recalls below it. Keep the same square in view on a sheet, on a carpet and in the market book.',
  'CIR-04':
    'Keep the sound at the window, the last turn of the jar and the line Mother wants to change. Which detail belongs to which woman?',
  'CIR-05':
    'Keep both versions of the notice, the minute that counts and the extra line on the proof. Whose time went unseen?',
  'CIR-03':
    'Save the line under the paper wall, the promise and the question in the cart. Who needed an answer?',
  'SHE-4-20':
    'Which changes actually matter to the people eating here? Compare the two names, the two serving times and the number of dishes left to wash.',
  'SHE-4-19':
    'How much of the story did each witness actually see? Keep the two baskets apart, watch the butterfly and count the loaves.',
  'SHE-4-18':
    'When does an excuse belong to its reader? Compare the girl’s first word, the seventh stone and the new rule carved into the wood.',
  'SHE-4-17':
    'Hanan notices three things missing. Where did they go? Keep the lines about the crossing, the table and the window by the door.',
  'SHE-4-16':
    'What makes a reply useful? Keep a slip from the orchard, the market or the duck pond. Compare it with the clerk’s own instructions.',
  'SHE-4-15':
    'What did Layla give away? Keep the sentence Sawsan remembers beside the teacher’s account. Check what the receipt and the box can tell you.',
  'SHE-4-14':
    'Which name belongs on the workshop door? Keep the old photograph, Munir’s drawing and the inscription together.',
  'SHE-4-13':
    'Take the same measurements twice. What changes when he goes outside, and what only looks like a change in the weather?',
  'SHE-5-01':
    'Which details travel from the lodging to the village? Keep a page about the horse, the teacher’s puzzle or the little boat and watch what happens in the hands of the next writer.',
  'CIR-01':
    'Who put the title on the story? Compare the child’s story with the picture and the letter.',
  'CIR-02':
    'Keep the letter’s closing lines. Which words sound different as you hear from the people who were at the market?',
  'SHE-4-12':
    'Which part of a familiar sound tells you who is there? Keep the descriptions from above and below the stairs.',
  'SHE-4-11':
    'What did the girl learn without being told? Keep the branch, the rose and the shell together.',
  'SHE-4-09':
    'Did a dot mean the traveller was thirsty, polite or pleased? Compare what each child was asked to record.',
  'SHE-4-10':
    'Keep the director’s instructions beside Harith’s drawings. How many places could seat a reader at once?',
  'SHE-4-08':
    'Where do the four feet stop each day? Compare the sounds with what Amal and Fadil see at the gates.',
  'SHE-4-07':
    'Which details came from a picture and which from being there? Keep an eye on the time of day.',
  'SHE-4-06': 'Follow the blue thread across the months. When does it part company with the canal?',
  'SHE-4-01': 'Which copy did the writer intend? Keep the competing accounts together.',
  'SHE-4-02': 'What did the guide say? Compare it with what happened on the journey.',
  'SHE-4-03': 'Compare the two shops as the partners describe them. Is there one room or two?',
  'SHE-4-04':
    'Which customer is Salih’s sister? Keep three clues and look for the one person who fits all of them.',
  'SHE-4-05': 'Keep the observations that tell you exactly what went on each side of the scales.',
};

export const promptFor = (t) =>
  opening[t.id] ||
  sixth[t.id] ||
  seventh[t.id] ||
  'Pick a detail from an earlier page to compare with what you’re reading.';
export function flipPin(t, pins, at, furthest) {
  if (pins.includes(at)) return pins.filter((i) => i !== at);
  if (pins.length >= 3 || !Number.isInteger(at) || at > furthest || !t.pages[at]?.pair) return pins;
  return [...pins, at];
}
export function chaptersSoFar(t, furthest) {
  return t.chapters
    .filter((h) => h.start <= furthest)
    .map((h) => ({
      name: h.name,
      index: h.index,
      start: h.start,
      count: Math.min(h.lines.length, furthest - h.start + 1),
    }));
}
