// Original, optional English story cards. Arabic clues point to the game’s
// existing word bank. Stories do not change the eight main pages.
const branch = (label, pin, clue, pick, receipt, handOver, ending, keepsake) => ({
  label,
  pin,
  clue,
  pick: pick.split(' '),
  receipt,
  handOver: handOver.split(' '),
  ending,
  keepsake,
});
const chapter = (title, keeper, opening, first, second) => ({
  title,
  keeper,
  opening,
  branches: [first, second],
});
export const stories = [
  chapter(
    'The path with two names',
    'Salma, orchard keeper',
    'An apple cart has gone round our school twice. The old sign says Orchard Road. The new one says School Lane. They are the same road. I painted both signs.',
    branch(
      'Make the two names fit',
      1,
      'A carpenter scratched a sketch into the arch. He meant to hang both signs from one post. Take the tag for a pole.',
      'amud jidar saqf',
      'The new sign fits. A small girl asks where she should turn to find her classroom. Add a label for the school.',
      'madrasa maktaba hadiqa',
      'The cart arrived before the school bell. The children have put both names on their exercise books, just in case.',
      'A blue shaving from the post'
    ),
    branch(
      'Keep the shade path open',
      3,
      'Little footprints leave the road and pass the spring. The children use this path when the sun is high. Mark the reason they come this way.',
      'zill matar thalj',
      'A neighbour offers a sapling for the bare stretch. Which label will help the gardener plant another tree?',
      'shajara shams sakhra',
      'A blue bench waits in the shade. Whoever sits there keeps a tally of passing apple carts on the underside.',
      'A pressed apple leaf'
    )
  ),
  chapter(
    'The basket upstream',
    'Nadir, ferry clerk',
    'Every morning an empty basket comes downriver. Someone has tied a spoon to the handle with a piece of red thread. Today a second spoon arrived.',
    branch(
      'Trace the handles',
      2,
      'From this height you see two bright threads stretching from a floating kitchen to the bank. Ask for the matching thread.',
      'khayt qumash miqbad',
      'A kitchen worker laughs. Each spoon stands for one family waiting on the other bank. Mark the dispatch for a meal.',
      'wajba jarra suq',
      'Now the ferryman counts meals by the knots in a thread. Nobody has to wash a spoon that spent a morning in the river.',
      'A length of red thread'
    ),
    branch(
      'Give the basket a return trip',
      1,
      'A bracket on the quay once carried a pulley. Which part would pull the basket up the last few feet?',
      'bakara miqbad misbah',
      'The kitchen sends back plates along the dry line. Label the basket of clean plates with the word for clean.',
      'nazif wasikh mubtall',
      'The basket travels both ways now. At the end of each day a small folded napkin comes back inside it.',
      'A neatly folded napkin'
    )
  ),
  chapter(
    'A letter cut in half',
    'Safa, night courier',
    'I tore my route sheet along the fold. The left half gives the names. The right half gives the stops. I delivered two letters to the same empty salt shed.',
    branch(
      'Find the matching edges',
      1,
      'A strip of paper is caught in the old arch. Its torn corner meets yours exactly. Ask for glue to join them.',
      'samgh hibr qalam',
      'Both letters start with the same greeting. Use the recipient’s name to sort them.',
      'ism tariq tarikh',
      'The salt shed has a shelf for undelivered letters. So far it holds only a note from Safa promising to fold her pages the other way.',
      'The little brass paper clip'
    ),
    branch(
      'Draw a new night route',
      2,
      'The last two yards look alike by day. At night one yard hangs a lamp over the gate. Add the lamp to the sketch.',
      'misbah bab miftah',
      'The next courier recognises the yard from your sketch. File the route under night.',
      'layl yawm fajr',
      'Two courtyards light their gates at different heights now. Safa recognises both from well beyond the salt pans.',
      'A scrap of lamp wick'
    )
  ),
  chapter(
    'The long scarf',
    'Nura, station weaver',
    'Three winter scarves went in one end of our revolving door. One very long scarf came out the other. The owners are waiting, each quite sure which end is theirs.',
    branch(
      'Unpick the joins',
      1,
      'The loose stitches stand out against the stone. Pick the needle case to work them free.',
      'ibra maqass nawl',
      'One owner remembers the rough hem. Label the coarse cloth so he can find it.',
      'khashin naaim raqeeq',
      'The three owners returned together. They claim the revolving door is easier if you walk through it backwards. Nura installed a hook.',
      'A copper button'
    ),
    branch(
      'Turn it into a draught strip',
      3,
      'The warm room loses heat through a gap under the door. Find the label for the doorway’s threshold.',
      'ataba nafidha saqf',
      'Three owners have agreed to share the long strip. Select wool for their replacement scarves.',
      'suf jild khashab',
      'On cold mornings three scarves hang from three hooks. The room stays warm until the last train.',
      'A braid of three colours'
    )
  ),
  chapter(
    'The bell without a boat',
    'Rafi, quay recorder',
    'We rang the bell for the last ferry. The bell on the other side answered. No boat came. Now two lists say twelve people have travelled, and all twelve are sitting here.',
    branch(
      'Reconcile the tickets',
      1,
      'Two bundles of paper carry the same stamp. Choose a single ticket to compare at the other desk.',
      'tadhkira rukhsa bitaqa',
      'Both desks copied the same list. Mark the second sheet as a copy.',
      'nuskha asl ghilaf',
      'The clerks count the tickets into one tin. The bell is allowed to ring as often as it likes.',
      'A pair of matching stubs'
    ),
    branch(
      'Follow the sound',
      2,
      'Through the mist you spot a small ferry tied up for the night. Name the ferry on your report.',
      'abbara safina anjar',
      'A curved wall throws the sound back. The crew ask you to mark the wall on their plan.',
      'jidar amud shiraa',
      'The crews use a striped flag to announce a crossing now. The echo still gets a turn at noon.',
      'A strip of signal cloth'
    )
  ),
  chapter(
    'A cup that won’t sit still',
    'Basim, kiln porter',
    'Every cup in our new batch rocks from side to side. The potter says it is the table. The carpenter says it is the cups. I have put my tea on the floor for now.',
    branch(
      'Check the worktop',
      1,
      'The old stone counter is perfectly flat. On it, every cup stands still. Mark the table for attention.',
      'tawila kursi jarra',
      'A short leg leaves a narrow gap. Find the little wedge for the carpenter.',
      'isfin mismar miftah',
      'The table is steady. The potter and carpenter have started keeping score of how long a teaspoon can balance on the edge.',
      'A polished wooden wedge'
    ),
    branch(
      'Make a carrying tray',
      3,
      'The light clay rings beside the spring are shaped like the feet of cups. Choose clay for a set of supports.',
      'tin hadid qumash',
      'The rings sit neatly on a tray. Put it on the return list.',
      'siniyya tabaq qidr',
      'The tray has a space for each cup. Basim can carry six now, though he insists on walking very slowly while people watch.',
      'A glazed cup ring'
    )
  ),
  chapter(
    'The borrowed row',
    'Layla, seed librarian',
    'We lend seeds and ask for a handful back. A farmer returned a drawing of a single long row. No envelope. Nothing in the bottom of the bag.',
    branch(
      'Read the drawing',
      2,
      'Seen from above, the row reaches the door of the school. Send the drawing to the teacher.',
      'rasm ghilaf fatura',
      'Each child has a small packet to return. Choose a seed label for the first packet.',
      'badhra zahra turab',
      'The library has a shelf at a child’s height. By the end of the week it needs another.',
      'A paper seed envelope'
    ),
    branch(
      'Follow the furrow',
      3,
      'A shallow canal runs the length of the row. Find the label for the canal.',
      'qanaa bir jarra',
      'The row is full of grain left for the library. The first ripe ears are wheat. Which word goes on the sack?',
      'qamh inab tuffah',
      'The librarian lends little plots beside the canal now. A robin has taken to sitting on the sign.',
      'A plaited wheat stem'
    )
  ),
  chapter(
    'Counting in the dark',
    'Hiba, lamp fitter',
    'I hung seven lamps along the gallery. The night crew counted eight. We counted together today and made it six. Can you take a fresh look?',
    branch(
      'Check the polished panels',
      2,
      'There is one more light in the glass than there is on the ledge. Name the reflection.',
      'inikas daw zalam',
      'The first pane catches two lamps at once. Mark the nearest window on the report.',
      'nafidha jidar bab',
      'The crew painted a number under each real lamp. The last one gets a second number in the glass, backwards.',
      'A stencil for the number seven'
    ),
    branch(
      'Count the hooks',
      1,
      'An empty hook points towards an old stair. Label the steps so the crew can check the landing.',
      'daraj sath mamarr',
      'A lantern below the landing is visible only from the low passage. Which word marks below?',
      'taht fawq khalf',
      'Hiba drew the gallery from both ends. Seven brass hooks line up with seven pools of light.',
      'A folded elevation drawing'
    )
  ),
  chapter(
    'Which way is home?',
    'Ibrahim, chart printer',
    'Someone held our new chart up to a window to trace it, and traced the wrong side. West is east. The printer has already sent out the first bundles.',
    branch(
      'Collect the reversed charts',
      1,
      'A packet of reversed charts is waiting at the arch. The wrapper needs replacing. Choose a wrapper.',
      'lifafa qalam tabur',
      'The new copies show the sun setting on the correct side. Label the western edge.',
      'gharb sharq shamal',
      'A little notch now marks the top of every paper chart. Ibrahim put one into his lunch bag by mistake.',
      'The corner of a reversed chart'
    ),
    branch(
      'Make a window lesson',
      2,
      'Pin the chart to the lookout window. Choose a compass so visitors can check it against the real horizon.',
      'busula qalam amud',
      'A pupil stands facing north and marks the side where the sun rises. Which word goes on the east edge?',
      'sharq gharb janub',
      'The chart stays in the window. Children put their own drawings against the glass and trace each other’s work.',
      'A tracing of the horizon'
    )
  ),
  chapter(
    'The extra chair',
    'Maha, market steward',
    'The night market has forty sellers and forty-one chairs. Every stallholder swears the spare belongs to someone else. At closing time it is always warm.',
    branch(
      'Follow the seat number',
      1,
      'A worn number matches a stall on an old plan. Copy the number into the register.',
      'raqam ism idhn',
      'The former owner carried parcels between the stalls. Reserve this seat for the next person carrying a parcel.',
      'tard siniyya tadhkira',
      'The chair moves one stall every night so the porters always have a place to put a load down.',
      'A numbered wooden disc'
    ),
    branch(
      'Let the chair stay free',
      3,
      'The seat stands beside a small fountain where visitors wait. Choose the word for waiting.',
      'intizar tawaqquf wasf',
      'The council wants a polite sign offering a rest. Which word belongs on it?',
      'raha rahil tawqi',
      'Nobody owns the chair. A basket of folded newspapers has appeared underneath it.',
      'A tiny woven seat sample'
    )
  ),
  chapter(
    'A timetable for an empty platform',
    'Amir, yard clerk',
    'We stopped running wagons to the old quay last month. Every morning someone still turns the timetable over at six. This morning there was a cup of tea beside it.',
    branch(
      'Trace the early shift',
      2,
      'A line of workers crosses the old tracks before the first departure. Circle the crossing in your notes.',
      'maabar mahatta misbah',
      'The workers need to know when the first service departs. Pick the heading for departure.',
      'mughadara wusul muhla',
      'Amir pinned the working line’s departures at the old quay. The tea is for the person who turns the board.',
      'A punched timetable'
    ),
    branch(
      'Make a bench for the quay',
      1,
      'Planks from the old platform still carry the blue yard stripe. Mark one wooden plank for reuse.',
      'lawh qitran anjar',
      'The next yard has a carpenter who can make a bench. Which job title belongs on the request?',
      'najjar tahhan haddad',
      'The board shelters a new bench. The striped seat is just long enough for three people and a tray.',
      'A blue offcut'
    )
  ),
  chapter(
    'The evening that came twice',
    'Mariam, station archivist',
    'The rotating watch deck passed through shadow twice during one shift. We now have two different entries for the last sunset. Both observers insist they were awake.',
    branch(
      'Compare the written logs',
      1,
      'The ink is different but the dates match. Circle the date for the archivist.',
      'tarikh tawqi sual',
      'Two observer reports form a comparison. Choose the label for the paired file.',
      'muqarana istintaj fardiya',
      'The archive keeps both reports. Each observer has added a small drawing of the other observer’s window.',
      'A double-leaf notebook'
    ),
    branch(
      'Keep watch from both sides',
      2,
      'From the lookout the shadow follows the turn of the deck. Label the rotation.',
      'dawaran inikas taghyir',
      'The second observer is reporting the last sunset before the deck turns home. Mark sunset on the card.',
      'ghurub fajr masa',
      'A dial beside the window shows which side of the ring faces the light. Mariam still saves two lines for the evening.',
      'A brass dial rubbing'
    )
  ),
];
