import { catalogue, works } from './cases.js';
import { linesOn } from './forms.js';

// Pairs are intentionally usable in either order. A finished conversation
// can surface only after its companion has also happened in this save.
// The pair stores which reply to recall. It never records a score.
export const connections = [
  [
    'OAS-01',
    'MTN-03',
    1,
    'A mark on a door was enough to identify a stranger’s house. What did you ask when you saw a copper ring?',
    'Two houses had square windows. What helped the joiner reach the right doorstep?',
  ],
  [
    'OAS-02',
    'FRM-04',
    0,
    'Before handing over the flour you had two people with the same name. What did you ask first?',
    'Nine blue caps and just one pie. Which question did you put to the aunt?',
  ],
  [
    'OAS-03',
    'CST-10',
    1,
    'An address outlived the shop. How did you send the visitor towards the well?',
    'How did you help a returning traveller find the old post office?',
  ],
  [
    'OAS-04',
    'MTN-08',
    1,
    'Two sisters spoke over each other. What came after you heard just one of them?',
    'Two people described the same road. How did you put their accounts together?',
  ],
  [
    'OAS-05',
    'CST-01',
    0,
    'A hurried speaker arrived in the wrong village. How did you interrupt politely?',
    'A month alone at sea left a sailor’s words out of order. Which question let him slow down?',
  ],
  [
    'OAS-06',
    'MTN-12',
    0,
    'A former pupil knew the school as it was long ago. How did you introduce her gift?',
    'A visitor remembered a bench from twenty years ago. What did you ask about it?',
  ],
  [
    'OAS-07',
    'MKT-05',
    1,
    'Who should receive the ring? How did your last line help prevent a mistake?',
    'The mat seller gave you too much change. How did you put it right?',
  ],
  [
    'OAS-08',
    'PAL-11',
    1,
    'A stranger wanted a decision about a horse you didn’t own. Whose choice did you protect?',
    'When a neighbour wanted to see Sakina, how did you leave the choice to her?',
  ],
  [
    'OAS-09',
    'PAL-03',
    0,
    'A family came with three requests. How did you explain the first two to the innkeeper?',
    'A cook brought six dishes. What question did you ask before finding the kitchen host?',
  ],
  [
    'OAS-10',
    'FRM-11',
    1,
    'Two colours had been ruled out. How did you suggest checking the last shade of green?',
    'After ruling out four seed labels, what did you offer the collector?',
  ],
  [
    'OAS-11',
    'LIB-12',
    1,
    'A matching colour did not identify the right house. Which detail settled it?',
    'A familiar manner of speaking was only a clue. How did you check permission?',
  ],
  [
    'OAS-12',
    'LIB-08',
    1,
    'A family word surfaced beside the loom. How did you suggest finding its meaning?',
    'One word had three possible meanings. Which meaning did you settle on for the translator?',
  ],
  [
    'LIB-01',
    'MTN-04',
    0,
    'A reader could recall only the rain. Which question helped her remember the tree?',
    'A student remembered one cloud. What detail did you ask him to describe?',
  ],
  [
    'LIB-02',
    'MKT-09',
    1,
    'Two books competed for the title of shortest. How did you state your rule?',
    'The school needed forty matching plates. How did you propose checking a sample?',
  ],
  [
    'LIB-03',
    'LIB-11',
    0,
    'One man wanted to identify his own signature. What did you need from him first?',
    'A daughter knew a nickname and an old habit. Which clue did you show her?',
  ],
  [
    'LIB-04',
    'PAL-07',
    0,
    'A friend was returning a long overdue book. What did you say before mentioning the old date?',
    'A visitor brought a settled case back to the desk. How did you find the old entry?',
  ],
  [
    'LIB-05',
    'FRM-06',
    1,
    'A teacher and thirty children were waiting. What action did you offer them?',
    'A boy could do everything. What did you invite him to do at the seed table?',
  ],
  [
    'LIB-06',
    'FRM-09',
    1,
    'A dry ceiling had leaked the day before. How did you date your observations?',
    'A mason asked about the low ground. Which words separated winter from the rest of the year?',
  ],
  [
    'LIB-07',
    'CST-09',
    0,
    'You had one chance to ask the teacher to slow down. Which words did you use?',
    'You had heard the same unfamiliar word twice. How did you ask for another kind of help?',
  ],
  [
    'LIB-09',
    'PAL-06',
    0,
    'The blue ink was easy to misread. How did you explain the colour?',
    'Before cutting the stone, the worker wanted to know what he was writing. How did you explain it?',
  ],
  [
    'LIB-10',
    'CMP-01',
    1,
    'The runner could barely speak. How did you confirm his deadline?',
    'The traveller was in a hurry. How did you help his letter catch up with the caravan?',
  ],
  [
    'MKT-01',
    'PAL-01',
    1,
    'A buyer took you for the seller. How did you put her in touch with the right person?',
    'A visitor had spent hours at the wrong desk. How did you help him keep his place?',
  ],
  [
    'MKT-02',
    'CMP-06',
    0,
    'A closed bag moved. What did you want to know before you made an offer?',
    'A trader was hiding a cracked handle. How did you get him to show you?',
  ],
  [
    'MKT-03',
    'CST-06',
    1,
    'Two pots and five dots. What quantity did you ask for?',
    'Four birds on the roof and three in the air. Which count went on the form?',
  ],
  [
    'MKT-04',
    'FRM-10',
    1,
    'A driver carried two addresses for one parcel. Where did you send him?',
    'Two porters needed one Hamid. How did you call the right man?',
  ],
  [
    'MKT-06',
    'PAL-02',
    0,
    'A disappointed customer was very polite. How did you return the courtesy?',
    'A copyist spent a week on the wrong page. How did you recognise the work?',
  ],
  [
    'MKT-07',
    'MTN-01',
    0,
    'One ball turned up among onions. How did you explain its arrival?',
    'One visitor was absent at supper. What did you ask the group?',
  ],
  [
    'MKT-08',
    'FRM-01',
    0,
    'A stranger was listing prices. Why did you ask about his readers?',
    'What did you ask the man with the measuring chain?',
  ],
  [
    'MKT-10',
    'CMP-05',
    1,
    'Two missing parents. How did you make it possible for them to find their son?',
    'A boy left his tent. How did you invite his aunt to help?',
  ],
  [
    'MKT-11',
    'CMP-07',
    1,
    'You were asked to tell a story you could vouch for. What detail did you remember?',
    'A listener asked for a true story and became its first character. How did you begin?',
  ],
  [
    'MKT-12',
    'FRM-05',
    1,
    'The basket cost a dirham too much. How did you leave the offer open?',
    'The grapes needed another week. What arrangement did you offer the buyer?',
  ],
  [
    'FRM-02',
    'CMP-10',
    1,
    'A traveller needed to tell Maryam about a lamb. What short message went with him?',
    'The host sent a note to the guide. What was the last landmark?',
  ],
  [
    'FRM-03',
    'MTN-06',
    1,
    'A visitor wanted a place with the olive pickers. How did you welcome her?',
    'A wet courier only asked about the postmaster. What else did you offer him?',
  ],
  [
    'FRM-07',
    'CST-11',
    1,
    'A buyer was unsure. How did you help him take more time?',
    'A passenger hesitated. How did you help him decide for himself?',
  ],
  [
    'FRM-08',
    'PAL-10',
    1,
    'An old field brought a visitor back. How did you ask for permission to walk there?',
    'A man simply wanted to visit the garden. Which question gave him a chance?',
  ],
  [
    'FRM-12',
    'PAL-09',
    0,
    'A single word put the cart in the water. How did you check what the driver meant?',
    'An interpreter needed a word before the pause ended. Which words did you offer?',
  ],
  [
    'CMP-02',
    'MTN-05',
    1,
    'The departure changed. Which detail did you give the rider?',
    'The pass closed. How did you help the woman keep her appointment?',
  ],
  [
    'CMP-03',
    'MTN-09',
    1,
    'The well was right and the tents had moved. How did you help the pupil keep the old map?',
    'Another mountain had the same bridge. How did you suggest finding a better map?',
  ],
  [
    'CMP-04',
    'MTN-02',
    1,
    'A star led to the wrong well. Who helped with the drawing?',
    'A visitor walked against the crowd. How did you involve the guide?',
  ],
  [
    'CMP-08',
    'CST-12',
    0,
    'A traveller preferred speaking to his camel. How did you help without pressing him?',
    'A proud captain couldn’t ask directions. How did you mention them casually?',
  ],
  [
    'CMP-09',
    'MTN-07',
    1,
    'The Camp table went quiet. How did you explain the reason to your neighbour?',
    'A visitor came for silence. How did you offer a quiet moment?',
  ],
  [
    'CMP-11',
    'CST-05',
    0,
    'You knew only four wells. How did you make that limit clear?',
    'The register measured the bay. How did you explain the missing measurement to the diver’s mother?',
  ],
  [
    'CMP-12',
    'CST-08',
    1,
    'A gift arrived without a name. How did you check its intended recipient?',
    'A name was missing from the passenger list. Which office did you suggest?',
  ],
  [
    'MTN-10',
    'PAL-05',
    0,
    'A child was counting steps. How did you let her answer without losing count?',
    'A young visitor brought her own appointment. What did you ask her directly?',
  ],
  [
    'MTN-11',
    'CST-04',
    1,
    'A visiting doctor offered an hour. How did you introduce him to the coordinator?',
    'A sailor wanted the clinic to know how he felt. What message did you take?',
  ],
  [
    'CST-02',
    'PAL-08',
    1,
    'A whole family was waiting by the wrong ship. How did you suggest checking the arrival?',
    'A visitor mislaid both a tour party and a hat. Which did you look for first?',
  ],
  [
    'CST-03',
    'PAL-04',
    0,
    'A living tree needed a place on the boat. How did you describe the crossing time?',
    'A visitor had eleven guesses about a meeting. Which fact did you ask him to check?',
  ],
  [
    'CST-07',
    'PAL-12',
    1,
    'One of the boats was named after a greeting. Which story did you choose to share?',
    'The Palace guard returned your greeting. How did you ask permission to deliver a letter?',
  ],
];

export function recallVisit(s, w, allowed = () => true) {
  const id = w.id.slice(4);
  if (w.form !== 'visitor' || !s.files[w.id]?.bound?.length) return null;
  const link = connections.find(([a, b]) => a === id || b === id);
  if (!link) return null;
  const other = link[0] === id ? 1 : 0,
    previous = catalogue.get('STR-' + link[other]);
  const chosen = s.files[previous.id]?.bound[0];
  if (!chosen || !allowed(previous)) return null;
  const p = previous.pages[0],
    i = link[2];
  return {
    previous,
    question: link[3 + other],
    which: i,
    slots: p.parts[i],
    choice: chosen[i],
    prompt: i === 0 ? p.witness : p.answers[chosen[0]],
  };
}
export function keptVisits(s, allowed = () => true) {
  return works.filter((w) => w.form === 'visitor' && s.files[w.id]?.bound.length && allowed(w));
}
export function transcript(w, pair) {
  const p = w.pages[0],
    response = p.answers[pair[0]],
    [first, last] = linesOn(p, pair);
  return [
    [p.person, p.witness],
    ['My opening', first],
    [response.person, response],
    ['My last line', last],
  ];
}
export function visitorsBook(s, notes = {}, allowed = () => true) {
  return keptVisits(s, allowed)
    .map((w) =>
      [
        w.world + ' · ' + w.title,
        ...transcript(w, s.files[w.id].bound[0]).map(([who, l]) => who + '\n' + l.ar),
        notes[w.id + '/0']?.trim(),
      ]
        .filter(Boolean)
        .join('\n\n')
    )
    .join('\n\n\n');
}
