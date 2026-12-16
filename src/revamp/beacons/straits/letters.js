import { WORDS } from '../../../data/opening/learning.js';
import { districts } from './coast.js';

// The district steward and the names in the crew list use the same cast.
// Each dispatch has two real destinations. The steward remembers which one
// received the packet, including after a season changes or a flag is replaced.
export const charters = [
  [
    'The first ferry',
    'The press, lighthouse and watch now share the dawn crossing.',
    'Start every sea run with your sail trimmed for three beats.',
  ],
  [
    'The copper circle',
    'Copper tins protect the morning deliveries from spray.',
    'Start every run with cover for one slow patch.',
  ],
  [
    'A shelf of their own',
    'The school keeps a copy of every coastal survey.',
    'Each verified signal gives one more fast beat.',
  ],
  [
    'From mill to lock',
    'The lock keepers and mill crews now work to a shared timetable.',
    'Begin each field run with two fast beats.',
  ],
  [
    'A line of colour',
    'The cloth makers send the weather crew a fresh set of streamers.',
    'Begin every air run with three beats of height.',
  ],
  [
    'The last post',
    'The post now returns empty crates to the growers.',
    'Receive one extra board for each successful rescue.',
  ],
];
// Accepted word-book ids only. Carry the labels intact, without constructing
// new case endings for the article or for a verb governing a noun.
const packet = (word, adj, post, order, after) => ({
  ids: [word, adj],
  post: post - 1,
  order,
  after,
});
const letter = (host, title, intro, left, right) => ({
  host,
  title,
  intro,
  choices: [left, right],
});
export const letters = [
  letter(
    1,
    'Before the first pressing',
    'When the early figs come in, our new pickers mix up the two grades. I can teach them at the sorting bench or put out samples on the steps.',
    packet(
      'kis',
      'saghir',
      1,
      'Send a small bag to the bench.',
      'The pickers now sort by touch before the sun reaches the bench.'
    ),
    packet(
      'kis',
      'kabir',
      3,
      'Send a big bag to the steps.',
      'The sample basket stays on the shaded step for every new picker.'
    )
  ),
  letter(
    15,
    'The copper lids',
    'Every tin for the slipway needs a lid. The workshop can repair the old mould or make its next batch from the new one.',
    packet(
      'sunduq',
      'qadim',
      2,
      'Take the old box to the repairer.',
      'A row of little hammer marks around each lid identifies the repaired mould.'
    ),
    packet(
      'sunduq',
      'jadid',
      1,
      'Take the new box to the potters.',
      'The potters have made a mould with a thumb rest for wet hands.'
    )
  ),
  letter(
    8,
    'Where the reed bends',
    'Three shelves filled up before the surveyors arrived. The children can copy out the best pages, or the binders can make one volume for everyone.',
    packet(
      'daftar',
      'saghir',
      1,
      'Give the class the small notebook.',
      'Copies of the tide marks travel home in the children’s pockets.'
    ),
    packet(
      'daftar',
      'kabir',
      3,
      'Give the binders the big notebook.',
      'A bound tide book rests on the lowest shelf where everyone can reach it.'
    )
  ),
  letter(
    10,
    'The flour test',
    'The baker needs a sieve for carob flour. The mill has a second use for the thicker cloth.',
    packet(
      'qumash',
      'raqeeq',
      3,
      'Take the thin cloth to the bakery.',
      'A fine sieve has made the morning loaves much lighter.'
    ),
    packet(
      'qumash',
      'sameek',
      2,
      'Take the thick cloth to the mill.',
      'A new cover keeps dust out of the mill bearings.'
    )
  ),
  letter(
    3,
    'Dry by noon',
    'One sample should dry in shade. The other must stay wet until it reaches the second dye bath.',
    packet(
      'qumash',
      'jaaf',
      1,
      'Take the dry cloth to the awning maker.',
      'A violet stripe across the arcade marks the shade sample.'
    ),
    packet(
      'qumash',
      'mubtall',
      2,
      'Take the wet cloth to the second bath.',
      'The new awnings carry a deep double coat of madder.'
    )
  ),
  letter(
    22,
    'Orange peel',
    'The growers used the last of the baskets. Can a bag of peel go to the school for pressing, or to the well garden for compost?',
    packet(
      'kis',
      'nazif',
      2,
      'Send the clean bag to the class.',
      'The class presses citrus peel between sheets of paper.'
    ),
    packet(
      'kis',
      'kabir',
      3,
      'Send the big bag to the well garden.',
      'The next row of citrus trees grows in compost from the old harvest.'
    )
  ),
  letter(
    4,
    'A light for the landing',
    'From the water, the service pier looks like the public landing. The new signs are ready, and each will help a different crew.',
    packet(
      'alam',
      'color_green',
      1,
      'Mark the public landing with green.',
      'Late arrivals can see the green cloth from the back of the ferry.'
    ),
    packet(
      'alam',
      'color_red',
      3,
      'Mark the service entrance with red.',
      'The repair crews use the red sign when bringing in large loads.'
    )
  ),
  letter(
    19,
    'A lid that fits',
    'The copper lids have arrived. A tool chest is missing its key, but there is also a padlock on the dry store.',
    packet(
      'miftah',
      'saghir',
      2,
      'Run the small key to the tool chest.',
      'The carpenters keep a lid gauge beside the sawdust brush.'
    ),
    packet(
      'miftah',
      'kabir',
      1,
      'Run the big key to the dry store.',
      'All the spare lids are now wrapped in the dry store.'
    )
  ),
  letter(
    12,
    'The bee trail',
    'On the edge of the salt pans, bees cross a narrow strip of flowers. The pupil surveyors want a flag at one end.',
    packet(
      'alam',
      'color_blue',
      2,
      'Mark the water end in blue.',
      'The pupils now take their readings from behind the blue line.'
    ),
    packet(
      'alam',
      'color_yellow',
      3,
      'Mark the flower end in yellow.',
      'A yellow square of cloth marks the last flowering plant before the pans.'
    )
  ),
  letter(
    25,
    'The missing page',
    'The mill and locks still use separate timetables. The clerk needs yesterday’s times or a blank book for the new run.',
    packet(
      'daftar',
      'qadim',
      1,
      'Carry the old notebook to the clerk.',
      'The clerk has found a ten-minute gap between the two shifts.'
    ),
    packet(
      'daftar',
      'jadid',
      3,
      'Carry the new notebook to the lock keeper.',
      'The first entry in the book is the sound of the mill starting up.'
    )
  ),
  letter(
    27,
    'A warm cup',
    'The tea stall is staying open for the evening shift. A new shade will keep the tables dry. There is only time to finish one side today.',
    packet(
      'qumash',
      'tawil',
      2,
      'Send a long cloth to the outer row.',
      'The outer row stays dry until the very last boat.'
    ),
    packet(
      'qumash',
      'qasir',
      1,
      'Send a short cloth to the counter.',
      'The new cover folds away neatly behind the counter.'
    )
  ),
  letter(
    35,
    'A return address',
    'Some growers return their crates loose. Others tie them in pairs. One parcel contains labels for the quay, the other for the vessel.',
    packet(
      'tard',
      'saghir',
      1,
      'Give the small parcel to the receiving clerk.',
      'Each empty crate now goes straight to its grower’s stack.'
    ),
    packet(
      'tard',
      'kabir',
      3,
      'Give the big parcel to the boat crew.',
      'A crate label is checked at every stop on the return journey.'
    )
  ),
  letter(
    9,
    'Two gates at dawn',
    'The lookout has two gates. One leads to the fig steps. The other opens towards the first ferry.',
    packet(
      'miftah',
      'qadim',
      3,
      'Leave the old key with the path keeper.',
      'The path gate opens early for the fig pickers.'
    ),
    packet(
      'miftah',
      'jadid',
      1,
      'Leave the new key with the lookout.',
      'The lookout opens the seaward gate as the dawn boat arrives.'
    )
  ),
  letter(
    36,
    'The lens case',
    'The glass workers have kept the old lining as a pattern. The survey team needs it, but so does the person sewing the replacement.',
    packet(
      'qumash',
      'sameek',
      2,
      'Take thick cloth to the survey team.',
      'The lens case no longer rattles in its copper tin.'
    ),
    packet(
      'qumash',
      'raqeeq',
      3,
      'Take thin cloth to the sewing room.',
      'The new lining fits under the rim of the smallest lens.'
    )
  ),
  letter(
    18,
    'A clear night',
    'A page of careful measurements has come loose. The school is waiting for the original. The night team needs a copy.',
    packet(
      'daftar',
      'jadid',
      1,
      'Send the new notebook to the school.',
      'The night team placed a foldout star chart in the school book.'
    ),
    packet(
      'daftar',
      'qadim',
      2,
      'Send the old notebook to the night team.',
      'The oldest page now sits under a clear cover in the viewing room.'
    )
  ),
  letter(
    7,
    'The first turn',
    'A change in the mill timetable means the high crew starts before first light. They want a marker on the path or at the lift.',
    packet(
      'alam',
      'color_yellow',
      3,
      'Take yellow to the path.',
      'A strip of yellow catches the first light along the path.'
    ),
    packet(
      'alam',
      'color_blue',
      1,
      'Take blue to the lift.',
      'A blue flag now hangs above the first uphill car.'
    )
  ),
  letter(
    38,
    'Wind readings',
    'At the lift, short streamers show the breeze under the roof. The long ones show the crosswind above it.',
    packet(
      'alam',
      'qasir',
      2,
      'Bring a short flag to the platform.',
      'The operator reads the short flag from the shelter of the platform.'
    ),
    packet(
      'alam',
      'tawil',
      3,
      'Bring a long flag to the ridge.',
      'The high flag is visible from the lower station on clear days.'
    )
  ),
  letter(
    52,
    'Bread for the return',
    'The last delivery carries loaves for walkers. A light pack can reach the steps. The bigger one stays in the refuge.',
    packet(
      'kis',
      'saghir',
      3,
      'Carry a small bag to the walkers.',
      'The walkers share a loaf before the long descent.'
    ),
    packet(
      'kis',
      'kabir',
      1,
      'Carry a big bag to the refuge.',
      'An extra row of loaves waits on the shelf for the morning shift.'
    )
  ),
];
export function label(choice) {
  const [noun, adj] = choice.ids.map((id) => WORDS[id]);
  return { ar: noun.ar + ' ' + adj.ar, en: adj.en + ' ' + noun.en, tr: noun.tr + ' ' + adj.tr };
}
export function signed(local, column) {
  return [column, column + 6, column + 12].every((i) => local[i] >= 0);
}
export function signLetter(s, g, log) {
  const { district, delivered } = g;
  if (delivered == null || g.bracket || g.shortcuts || s.local[district] >= 0) return;
  const { column } = districts[district];
  s.local = [...s.local];
  s.local[district] = delivered;
  if (!delivered) {
    s.favour++;
    const area = s.areas[district];
    area.peace = Math.max(2, area.peace);
    log.push('The neighbourhood received your parcel. One favour and two weeks of truce here.');
  } else {
    s.boards++;
    s.travel++;
    log.push('The transport crew sent a board and a travel pass in return.');
  }
  log.push(letters[district].choices[delivered].after);
  if (signed(s.local, column)) log.push(charters[column][0] + ' charter · ' + charters[column][2]);
}
