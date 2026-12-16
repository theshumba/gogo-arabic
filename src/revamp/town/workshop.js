import { neighbours } from './town.js';
import { districtOf, inPerson } from './lane.js';
import { record, invitation } from './society.js';

// Three conversations per craft. Each card must be used once. The visitor
// works with objects in the mentor's shop, so the family bag stays intact.
const notes = {
  Baker: [
    [
      'The mill path',
      'qamh tahin ajin',
      'Start with wheat. Bring back flour. Leave the dough to rest.',
      'I still make the trip with my father on Mondays.',
    ],
    [
      'The early tray',
      'siniyya khubz tamr',
      'Set down a tray. Add the bread, then a few dates.',
      'The school staff are always the first through the door.',
    ],
    [
      'A picnic parcel',
      'mandil khubz salla',
      'Spread out the tablecloth. Wrap the bread. Lower it into the basket.',
      'Tie opposite corners together and the loaf stays put.',
    ],
  ],
  Weaver: [
    [
      'From fleece to thread',
      'suf khayt nawl',
      'Sort the wool. Spin a thread. Take it to the loom.',
      'My aunt could pick out a crooked thread from across the yard.',
    ],
    [
      'The last row',
      'nawl makkuk qumash',
      'Make room at the loom. Pass the shuttle. Lift away the finished cloth.',
      'Everyone gets to put one row into the town banner.',
    ],
    [
      'A borrowed cushion',
      'wisada ruqaa ibra',
      'Take the cushion. Pick out a patch. Pass me the needle.',
      'Can you see the little squares from every room this cushion has visited?',
    ],
  ],
  Courier: [
    [
      'An overdue letter',
      'risala palaceChanceryEnvelope tard',
      'Fold the letter. Seal the envelope. Tie it to the parcel.',
      'The boy who posts these is taller than the postbox now.',
    ],
    [
      'A new delivery',
      'sijill kharita haqiba',
      'Check the register. Mark the map. Pack the bag.',
      'The old gate has two names. I have written both beside it.',
    ],
    [
      'Last collection',
      'jadwal makhzan araba',
      'Read the schedule. Come to the storehouse. Load the cart.',
      'We keep a place on the last cart for the market letters.',
    ],
  ],
  Gardener: [
    [
      'In the nursery',
      'turab badhra maa',
      'Loosen the soil. Make a hole for the seed. Finish with water.',
      'Put the label on the shady side so the ink lasts longer.',
    ],
    [
      'A public garden',
      'hadiqa shajara zahra',
      'Find the garden. Stop under the tree. Sketch a flower.',
      'Next month we will compare your picture with the new growth.',
    ],
    [
      'Pick up day',
      'salla nabta araba',
      'Bring a basket. Set the plant inside. Find the cart.',
      'The youngest gardeners get to choose a spot near their gate.',
    ],
  ],
  Bookbinder: [
    [
      'The missing leaf',
      'kitab waraqa hibr',
      'Open the book. Find a clean sheet of paper. Bring the ink.',
      'The missing page had the family names on it. We copied them back in.',
    ],
    [
      'A torn cover',
      'qumash mikbas ribat',
      'Cover the boards with cloth. Put them in the press. Add a ribbon.',
      'Leave the end long enough for a small hand to catch.',
    ],
    [
      'A shelf label',
      'daftar qalam raff',
      'Read the notebook. Copy its number with a pen. Label the shelf.',
      'Now even the visitors can put the books back.',
    ],
  ],
  Potter: [
    [
      'The first sample',
      'tin maa jarra',
      'Bring the clay. Add water. Shape a jar.',
      'We keep the first tiny one on the high window ledge.',
    ],
    [
      'Blue rim',
      'tabaq fursha lawn',
      'Select the plate. Pick up the brush. Choose a colour.',
      'The uneven line on my plate is where I stopped for tea.',
    ],
    [
      'The cool corner',
      'hawd jarra minshafa',
      'Clean the basin. Refill the jar. Hang up a towel.',
      'Every hot afternoon somebody asks for a cool drink here.',
    ],
  ],
  Beekeeper: [
    [
      'A quiet patch',
      'hadiqa zahra rasm',
      'Walk to the garden. Watch the flower. Make a drawing from a distance.',
      'I pin the drawings in order of the seasons.',
    ],
    [
      'Honey labels',
      'asal jarra tarikh',
      'Check the honey. Fill the jar. Write the date on the label.',
      'My labels used to come loose. Now I write on the lid too.',
    ],
    [
      'The tasting table',
      'tabaq milaqa asal',
      'Set out a plate. Give each person a spoon. Bring the honey.',
      'One corner of the table is for the visitors who bring bread.',
    ],
  ],
  Carpenter: [
    [
      'A low shelf',
      'lawh watad raff',
      'Sort the plank. Mark the wooden peg. Draw the shelf.',
      'The lower shelf leaves space for a child to sort the books.',
    ],
    [
      'The box lid',
      'sunduq miqbad qufl',
      'Choose the box. Fit the handle. Check the lock.',
      'It opens quietly enough for the reading room.',
    ],
    [
      'A shaded seat',
      'maqad dihan wisada',
      'Find the seat. Pick a paint. When it dries, add the cushion.',
      'I kept the old plank with the carved initials.',
    ],
  ],
  'Tea seller': [
    [
      'The afternoon round',
      'siniyya shay sukkar',
      'Bring the tray. Pour the tea. Offer the sugar separately.',
      'Every regular here has a different idea of a little sugar.',
    ],
    [
      'Seats in the shade',
      'hasir maqad mandil',
      'Roll out the mat. Choose a seat. Spread the tablecloth.',
      'The old mats come out on clear evenings.',
    ],
    [
      'A fresh pot',
      'maa shay tamr',
      'Fetch water. Prepare tea. Serve it with dates.',
      'On a busy day my nephews arrange the dates in circles.',
    ],
  ],
  Dyer: [
    [
      'A test strip',
      'qutn sibgh lawn',
      'Find the cotton. Apply a sample of dye. Label the colour.',
      'I hang the samples where everyone can compare them in daylight.',
    ],
    [
      'Fresh thread',
      'khayt hawd maa',
      'Sort the thread. Take it to the basin. Rinse with clean water.',
      'That last bundle will be the border on our banner.',
    ],
    [
      'The window display',
      'qumash ribat sitar',
      'Choose a cloth. Match a ribbon. Hang the curtain.',
      'The shop across the street can see the new colour too.',
    ],
  ],
};
export const professions = Object.keys(notes);
export const lessons = Object.entries(notes).flatMap(([job, items]) =>
  items.map(([title, keys, prompt, reply], index) => ({
    job,
    index,
    title,
    words: keys.split(' '),
    prompt,
    reply,
  }))
);
export const tutor = (s, id) => {
  const saved = s.civic?.lessons?.[id];
  const valid =
    Number.isInteger(saved?.teacher) &&
    neighbours[saved.teacher]?.job === lessons[id]?.job &&
    Number.isInteger(saved.day) &&
    saved.day >= 0;
  return valid ? saved : null;
};
export const nextLesson = (s, job) =>
  lessons.findIndex((row, i) => row.job === job && !tutor(s, i));
export const progress = (s, job) =>
  lessons.filter((row, i) => (!job || job === row.job) && tutor(s, i)).length;
export const teachers = (s, job) => neighbours.filter((n) => n.job === job && invitation(s, n.id));
export function nextShift(s, id) {
  for (let d = 0; d <= 3; d++)
    for (let h = 0; h < 3; h++) {
      if (!d && h < s.period) continue;
      if (districtOf({ ...s, day: s.day + d, period: h }, id) === 2)
        return { day: s.day + d, period: h };
    }
}
export function arrangement(lesson, id) {
  const indexes = [
    [2, 0, 1],
    [1, 2, 0],
    [2, 1, 0],
    [1, 0, 2],
    [0, 2, 1],
  ][(lesson + id) % 5];
  return indexes.map((i) => lessons[lesson].words[i]);
}
export function teach(s, id, pos, lesson, words) {
  const row = lessons[lesson];
  if (
    !row ||
    neighbours[id]?.job !== row.job ||
    !invitation(s, id) ||
    !inPerson(s, id, pos) ||
    districtOf(s, id) !== 2
  )
    return s;
  const friend = record(s, id);
  if (
    friend.teaching === s.day ||
    nextLesson(s, row.job) !== lesson ||
    words?.length !== 3 ||
    row.words.some((word, i) => word !== words[i])
  )
    return s;
  const notes = { ...s.civic?.lessons, [lesson]: { teacher: id, day: s.day } };
  const updated = { ...friend, teaching: s.day, points: Math.min(20, friend.points + 2) };
  return { ...s, civic: { ...s.civic, lessons: notes }, friends: { ...s.friends, [id]: updated } };
}
