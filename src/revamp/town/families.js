import { neighbours, lanes } from './town.js';
import { townMap } from './lane.js';
import { detail } from './discoveries.js';
import { met, record } from './society.js';

// A shared keepsake gives people on different streets a common history.
// It must be seen on a walk. No purchases and no extra copies in the save.
const accounts = {
  Hassan: [
    'maqad',
    'The end of the bench',
    'Our longest serving baker went out to meet the flour cart every morning.',
    'When his knees grew stiff, the family put a little seat at the gate. The driver started to sit with him.',
    'The schoolchildren wanted to wait for a lift too. Week by week the seat became a bench.',
    'See the extra piece at the end? That was for the driver when he retired.',
  ],
  Hamdi: [
    'fanus',
    'A light on each bank',
    'The last boat used to cross the canal after the street stalls shut.',
    'An uncle took a lantern down to meet it. Some nights he was late.',
    'The boatwoman left her spare lantern tied to the opposite post. Whoever passed first brought it down.',
    'That is why the family tends both lights, even on days the ferry stays tied up.',
  ],
  Abbas: [
    'salla',
    'A basket from the hills',
    'Our family came down the hill with one plaited basket between us.',
    'Its base was patched with strips of green reed. Every household in the valley recognised it.',
    'When we finally set it aside, the maker taught all the children to weave the same green edge.',
    'We send one back up the hill every spring. It always comes home full of apricots.',
  ],
  Khalil: [
    'rasm',
    'The missing corner',
    'The oldest drawing of the square has no north corner.',
    'We thought someone had trimmed the paper. Then a cousin found a small sketch tucked in a coat.',
    'The artist had cut out her own front door to send to a sister who moved away.',
    'We traced it onto thin paper. Now the two drawings hang close enough to touch.',
  ],
  Fares: [
    'furn',
    'The night shift',
    'We counted our working days by how many times the oven door opened.',
    'One winter the children came down in their slippers before the first batch was out.',
    'They wanted to bake little bread houses for the workers who stayed through the night.',
    'The bakers still keep a low tray for miniature loaves. The smallest ones have thumbprints for windows.',
  ],
  Nasser: [
    'araba',
    'A cart with a ribbon',
    'Our first market cart leaned a little to the left.',
    'My grandmother tied a ribbon to the high side so the loaders knew where to put the heavy bags.',
    'After the wheel was fixed, regulars kept looking for that ribbon.',
    'We cut it into small lengths. Every family cart has one now.',
  ],
  Salim: [
    'kitab',
    'Inside the front cover',
    'The family kept a list of library loans in a single old book.',
    'One aunt added the names of the people who read aloud at each house.',
    'A small dot appeared beside a name every time a listener started to read on their own.',
    'There is a page full of dots beside the name of the quietest neighbour on our street.',
  ],
  Darwish: [
    'hawd',
    'A low basin',
    'The handles on our first basin were almost too wide for the doorway.',
    'Two potters carried it into the courtyard instead. Gardeners began washing their hands there.',
    'In summer the family added a low step for the children, with a blue tile for dry feet.',
    'When the basin cracked, the step became a small platform for the new one.',
  ],
  Jabir: [
    'sunduq',
    'Small change',
    'Everyone in the repair shop used the same wooden box for tiny spare parts.',
    'A visiting tailor made little cloth pockets so the buttons could travel safely.',
    'We began drawing each part on its pocket to help a new apprentice find the right one.',
    'The apprentice took over the shop and put those pictures above the drawers.',
  ],
  Rashid: [
    'tamr',
    'The short ladder',
    'We had a date grove and a ladder that reached the lowest branches.',
    'In the first year the grown trees had to wait until neighbours could help.',
    'The pickers came at different times, so a child wrote a lunch list on a palm strip.',
    'The last name on the strip is the child’s. There was always a handful of dates left for the list keeper.',
  ],
  Zaki: [
    'nakhla',
    'Counting palms',
    'The children used to count palm trees on the long walk to school.',
    'Each child knew where to turn by the number of trees left to pass.',
    'A storm took one tree down. The carpenter made a little seat out of its trunk.',
    'The family still counts the seat. Take a rest there and you are halfway to school.',
  ],
  Rafiq: [
    'mikbas',
    'A second pressing',
    'Our old press left a line of fruit juice across the table.',
    'A visitor slipped a cup under the edge. Each person tasted the juice of a different orchard.',
    'The growers started bringing tiny samples first, with a slip naming the grove.',
    'Now everyone takes a turn reading out the slips before the first basket goes in.',
  ],
  Taha: [
    'nabta',
    'A travelling plant',
    'There was a plant in a blue pot on the old kitchen ledge.',
    'When one family moved away the children took a cutting in a paper cup.',
    'Each new household asked for a cutting of its own and sent back a little drawing.',
    'A whole row of windows on three different lanes appears in the family album. Every plant came from that first pot.',
  ],
  Naji: [
    'nawl',
    'A stripe of rain',
    'Our oldest loom was tucked under a roof with a leak.',
    'On wet days the weaver kept the cloth covered and taught the children to wind thread.',
    'For each wet afternoon they wound a different blue. When summer came they wove the blues in order.',
    'The longest stripe is from the week the family finally repaired the roof.',
  ],
  Salem: [
    'zahra',
    'The flower gate',
    'A flower kept growing through a crack by the gate.',
    'The children left the crack alone when they painted the wall. Soon the stem was taller than the latch.',
    'Neighbours asked for seeds. Each spring they brought the family a picture of the new flowers.',
    'The gate has a narrow painted border in every colour that came back.',
  ],
  Aziz: [
    'jarra',
    'A jar of slips',
    'An empty jar sat at the end of our counter for years.',
    'People put in slips naming things they hoped to borrow, from folding chairs to a market scale.',
    'At closing time the family read the slips aloud and sorted them by street.',
    'When someone finds the last item for the day, the jar goes back on the shelf upside down.',
  ],
  Jamil: [
    'shay',
    'Tea at the bend',
    'The family made tea for the first bus driver to stop at the bend.',
    'She brought a cup with a lid because it was always too hot when she had to leave.',
    'A cousin started pouring the first cup as soon as the bus turned onto the hill.',
    'The family knows the new timetable by heart. The first cup is still ready at the bend.',
  ],
  Najjar: [
    'lawh',
    'A long board',
    'There was a plank across two boxes in the old kitchen.',
    'At first we used it for kneading. Then it became a desk for three children.',
    'Our first carpenter turned it into a shelf and left the marks from the writing lessons underneath.',
    'You can still trace a row of letters with your finger when you reach up for a book.',
  ],
  Khalaf: [
    'siniyya',
    'The orange tray',
    'The pickers used to fill a tray with the smallest oranges of the day.',
    'At the market the family made little piles for customers who walked a long way.',
    'A teacher asked for a tray to practise counting with the youngest class.',
    'The tray comes back from school with a note saying how many children took fruit home.',
  ],
  Adil: [
    'zill',
    'The moving shade',
    'Our family ate lunch on a mat under a palm.',
    'The patch of shade moved faster than the youngest children could finish eating.',
    'They scratched a mark in the sand where the mat should go for each part of the afternoon.',
    'After the courtyard was paved, the family set down three dark tiles in the same places.',
  ],
  Farhat: [
    'palaceChanceryMail',
    'Mail from the station',
    'An uncle sorted the station mail into four bundles each day.',
    'The last bundle was for people whose new address had yet to arrive.',
    'His nieces collected changes of address at the fair and drew a small map for each one.',
    'The family kept the first empty wrapper from that fourth bundle.',
  ],
  Hilal: [
    'bir',
    'The worn stone',
    'A flat stone by the well had a small hollow in the middle.',
    'For years the family set the water jar in the hollow whenever someone needed a rest.',
    'A new path covered the stone. We missed the spot where the jar could stand without rocking.',
    'The workers found it again and set it into the new path with its smooth side up.',
  ],
  Qasim: [
    'asal',
    'A jar for the reader',
    'The family left a small jar of honey beside the reading table.',
    'Each visitor heard a story while the host cut bread and passed the jar.',
    'The youngest reader asked everybody to draw a flower from the garden after the last page.',
    'The drawings became the labels for the next summer’s jars.',
  ],
  Majid: [
    'milh',
    'Dry on the way home',
    'Our first salt stall opened in the rainy season.',
    'Customers carried the little bags under their coats, but the walk home was long.',
    'A cousin made a covered wooden box for the last cart of the day.',
    'We keep a list of drop off points inside the lid. The first stop is still the baker’s door.',
  ],
  Fahmi: [
    'qumash',
    'The last offcut',
    'We saved every strip of cloth left when a curtain was finished.',
    'The offcuts became practice pieces for anyone learning their first stitch.',
    'Two children joined their pieces into a strip long enough to reach across the room.',
    'Each year somebody adds one more square. The strip has already turned three corners.',
  ],
};
export const surname = (n) => n.name.split(' ')[1];
export const roots = Object.entries(accounts).map(([name, [word, title, ...parts]]) => ({
  name,
  word,
  title,
  parts,
  people: neighbours.filter((n) => surname(n) === name),
}));
export function tale(s, family) {
  const heard = family.people.filter((n) => met(s, n.id));
  const best = Math.max(0, ...heard.map((n) => record(s, n.id).points));
  const tasks = [
    [heard.length > 0, 'Say hello to one family member.'],
    [heard.length >= 3, 'Hear three different members of the family.'],
    [!!s.civic?.words?.[family.word], 'Find the family object on a walk.'],
    [best >= 12, 'Reach twelve friendship points with a family member.'],
  ];
  const next = tasks.findIndex(([done]) => !done);
  return {
    count: heard.length,
    open: next < 0 ? 4 : next,
    hint: next < 0 ? 'Story complete' : tasks[next][1],
    trusted: best >= 20,
  };
}

export function findObject(s, word) {
  const here = neighbours[s.id].lane;
  for (let offset = 0; offset < lanes.length; offset++) {
    const lane = (here + offset) % lanes.length;
    const item = townMap(s, lane).objects.find((o) => detail(o)?.word === word);
    if (item)
      return { ...s, id: offset ? lane * 20 : s.id, civic: { ...s.civic, target: item.key } };
  }
  return s;
}
