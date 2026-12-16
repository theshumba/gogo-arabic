// New English keeper narratives are game drafts. Each cue references one
// existing fully vowelled curriculum card. None of these is a recorded line.
const shift = (name, reason, order, ending) => ({
  name,
  reason,
  ending,
  stops: order.split(' ').map((pair) => {
    const [station, word] = pair.split('/');
    return { station, word };
  }),
});
// The first three shifts happen on different household days. Once the animal
// is settled, repeat work changes with the season. Roles are game activities.
export const roles = {
  duck: {
    title: 'Pond scout',
    badge: 'Reed guide',
    rival: 3,
    goods: 4,
    shifts: [
      shift(
        'The open reed house',
        'The duck is back. Bring the keeper’s feed basket, fill the water jar and open a quiet shelter.',
        'food/salla wash/maa home/malja',
        'The duck settles at the threshold. Tomorrow we can watch the shallows together.'
      ),
      shift(
        'A trail of ripples',
        'A damp mark leads from the garden to the gate. Mark the pond on a map for the next scout.',
        'garden/nabta gate/masar wash/birka desk/kharita',
        'The gardener finds your route and moves the morning walk away from the reeds.'
      ),
      shift(
        'First watch',
        'Check the shade on the bank, record the water level, fetch the box of markers and leave a sign at the gate.',
        'shade/zill wash/maa store/sunduq gate/ishara',
        'A line of ripples follows the quiet bank. The keeper pins a reed badge above your desk.'
      ),
    ],
  },
  horse: {
    title: 'Riding partner',
    badge: 'Stable courier',
    rival: 4,
    goods: 6,
    shifts: [
      shift(
        'Meet at the stable',
        'A basket is waiting, a clean brush hangs beside the basin and the stable needs fresh straw.',
        'food/salla wash/fursha home/tibn',
        'The mare waits by the door when the stable keeper brings the brush back.'
      ),
      shift(
        'A short walk',
        'Read the map, find the shaded rest stop, check the water and come home to the stable.',
        'desk/kharita shade/raha wash/maa home/hisan',
        'The rider reports a clear path all the way to the stop.'
      ),
      shift(
        'The late post',
        'Get a delivery permit. Pick up the mail, pass the crossing and take a seal to the board.',
        'desk/rukhsa store/palaceChanceryMail gate/maabar desk/khatm',
        'The clerk puts the seal on the first page of the stable log. The route is yours.'
      ),
    ],
  },
  sheep: {
    title: 'Pasture guide',
    badge: 'Meadow guide',
    rival: 7,
    goods: 5,
    shifts: [
      shift(
        'A quiet fold',
        'Find a bundle from the pasture, collect the clean brush and prepare straw inside the fold.',
        'food/maraa wash/fursha home/tibn',
        'The flock comes into the fold as soon as the shepherd calls.'
      ),
      shift(
        'The spare strip',
        'Choose a patch of garden for new seed. Open a path for the herder and mark the flock on the board.',
        'garden/badhra gate/masar shade/raai desk/qati',
        'A strip of grass is growing where the herd used to pass.'
      ),
      shift(
        'The cloth hall',
        'The weavers sent an order. Label the wool, choose thread, deliver the cloth at the gate and record the work.',
        'home/suf store/khayt gate/qumash desk/amalWork',
        'The cloth hall sends back a green band for the fold gate.'
      ),
    ],
  },
  goose: {
    title: 'Gate lookout',
    badge: 'Gate listener',
    rival: 12,
    goods: 7,
    shifts: [
      shift(
        'Wet footprints',
        'The gatekeeper found little wet marks. Carry the feed basket, refill the basin and tidy the shelter.',
        'food/salla wash/hawd home/malja',
        'The geese are quiet again and the gatekeeper can hear visitors at the bend.'
      ),
      shift(
        'The side entrance',
        'Read the arrival sheet, put a flag at the gate and check the path under the awning.',
        'desk/wusul gate/alam shade/masar',
        'A visitor notices the flag and takes the side entrance.'
      ),
      shift(
        'Two crossings',
        'Find the ferry schedule. Lift a lantern from the cart, check the water, hang the sign at the gate and hand in the report.',
        'desk/jadwal store/fanus wash/maa gate/ishara desk/khabar',
        'The last ferry comes in beside a lit sign. The geese stay in the quiet pool.'
      ),
    ],
  },
  camel: {
    title: 'Caravan partner',
    badge: 'Caravan marshal',
    rival: 15,
    goods: 0,
    shifts: [
      shift(
        'The returning caravan',
        'The caravan needs a full water jar, a feed basket and a shaded place to rest.',
        'wash/jarra food/salla home/zill',
        'Your guide is happy to make tomorrow’s practice trip together.'
      ),
      shift(
        'An empty pack',
        'Read the route, find the mat, check the empty box and take the path back to the gate.',
        'desk/masar shade/hasir store/sunduq gate/tariq',
        'The porters agree on a quiet stopping place halfway up the lane.'
      ),
      shift(
        'The school delivery',
        'Take a book parcel from stores, check its weight on the scales and stop for water before the crossing. Ask for a signature.',
        'store/kitab shade/mizan wash/maa gate/maabar desk/tawqi',
        'The school opens its new reading shelf in time for afternoon lessons.'
      ),
    ],
  },
  cow: {
    title: 'Meadow steward',
    badge: 'Field steward',
    rival: 16,
    goods: 1,
    shifts: [
      shift(
        'The lower meadow',
        'Bring a basket from the meadow. Refill the basin and carry fresh straw to the shed.',
        'food/salla wash/hawd home/tibn',
        'The cow comes in from the lower meadow. A clean bed is ready.'
      ),
      shift(
        'Give the field a rest',
        'Mark a fresh pasture, check the young plants, then take a flag to the gate.',
        'desk/maraa garden/nabta gate/alam',
        'The farmer moves the herd away from the little plants.'
      ),
      shift(
        'A changing path',
        'Choose a shaded rest stop. Load the planks, check the crossing, follow the new road and record the date.',
        'shade/raha store/lawh wash/ubur gate/tariq desk/tarikh',
        'The farmer adds a strip of green to the map where the old path once ran.'
      ),
    ],
  },
  chicken: {
    title: 'Garden forager',
    badge: 'Garden keeper',
    rival: 19,
    goods: 2,
    shifts: [
      shift(
        'The hen house',
        'Pick up the feed basket, find the sand tray and line the shelter with straw.',
        'food/salla wash/raml home/tibn',
        'A hen scratches beside the shelter and settles into the fresh straw.'
      ),
      shift(
        'The seed tin',
        'The seed tin was left outside. Find it by the plants, bring a box and take it to the shelf.',
        'garden/badhra store/sunduq home/raff',
        'All the seed tins are back in place. Tomorrow the gardeners can start.'
      ),
      shift(
        'A garden of two halves',
        'Collect the garden plan. Mark the path, fetch the tool, bring the tray and protect the seedling bed.',
        'desk/khutta gate/masar store/adah food/siniyya garden/palaceGardensSeedling',
        'The hens have a corner of their own. Every seedling has a clear label.'
      ),
    ],
  },
};

export const reserves = {
  frog: {
    title: 'Reed patrol',
    badge: 'Willow return',
    shifts: [
      shift(
        'A small splash',
        'The rescue team has closed the reed path. Use the report board and the gate sign to guide visitors away.',
        'desk/khabar gate/ishara shade/masar',
        'Everyone uses the dry path. The rescue team asks for a sheltered watch tomorrow.'
      ),
      shift(
        'The wet edge',
        'Review the water record, find a seedling for the bank and open the observation shelter.',
        'wash/maa garden/palaceGardensSeedling home/malja',
        'A tiny ripple appears between the new leaves. Keep the far path quiet.'
      ),
      shift(
        'A second ripple',
        'Find the pond on the survey sheet. Choose a quiet watch and add the date to the visitor notebook.',
        'wash/birka home/sukun desk/tarikh',
        'The keeper records frogs at the restored pond for a second morning.'
      ),
    ],
  },
  swan: {
    title: 'Ferry watch',
    badge: 'Quiet landing',
    shifts: [
      shift(
        'The busy pier',
        'The rescue crew wants a clear landing. Check the ferry timetable, post a signal and tell visitors where to sit.',
        'desk/jadwal gate/ishara shade/maqad',
        'Everyone waits behind the marked line.'
      ),
      shift(
        'Screens at the rail',
        'The walkers need another route. Collect the cloth, mark the path and open the hide.',
        'store/qumash gate/masar home/malja',
        'The swan passes the screened landing without a crowd gathering.'
      ),
      shift(
        'The quiet deck',
        'Confirm the boat report, note the shore from the hide and sign the visitor record.',
        'desk/qarib home/diffa desk/tawqi',
        'The ferry crew adds your quiet landing to its regular announcements.'
      ),
    ],
  },
  vulture: {
    title: 'Ridge watch',
    badge: 'Open sky',
    shifts: [
      shift(
        'A closed lookout',
        'The patrol has dealt with an illegal collection report. Copy its notice, meet walkers at the gate and open a shaded rest stop.',
        'desk/khabar gate/bawwaba shade/zill',
        'The ridge stays clear. The patrol takes responsibility for the return.'
      ),
      shift(
        'A distant seat',
        'The ridge is quiet. Fetch a plank, mark a seat beneath the awning and set out the keeper’s notebook in the hide.',
        'store/lawh shade/maqad home/daftar',
        'A broad shape circles the ridge. The watchers keep their distance.'
      ),
      shift(
        'Before the wind',
        'Check the wind flag and the cloud cover. Watch from the shelter and send the arrival record to the board.',
        'gate/rih shade/sahab home/malja desk/wusul',
        'A second group of visitors uses the new viewing place. The ridge remains clear.'
      ),
    ],
  },
  capybara: {
    title: 'Pool watch',
    badge: 'Clear spring',
    shifts: [
      shift(
        'A message from the patrol',
        'The rescue team intercepted an illegal shipment. Read their report, post a closure sign and check the pool log.',
        'desk/khabar gate/ishara wash/birka',
        'The patrol takes over the return. Tomorrow we can arrange a quiet observation.'
      ),
      shift(
        'The sheltered bank',
        'Confirm the water is clear, note the plants along the bank and prepare the quiet hide.',
        'wash/maa garden/nabta home/sukun',
        'A capybara surfaces beyond the reeds. Nothing disturbs the bank.'
      ),
      shift(
        'A new lookout',
        'Collect the map, note the new crossing and mark the protected space on the board.',
        'home/kharita gate/maabar desk/himaya',
        'The public map now points visitors away from the plunge pool.'
      ),
    ],
  },
  mouse: {
    title: 'Hedge watch',
    badge: 'Green gap',
    shifts: [
      shift(
        'At ground level',
        'A small mouse crossed the keeper’s path. Report the gap, move the empty boxes and keep visitors on the marked path.',
        'desk/khabar store/sunduq gate/masar',
        'The maintenance team has left a sheltered space in the hedge.'
      ),
      shift(
        'The open strip',
        'Visit the new plant, check the shade and make a drawing from the hide.',
        'garden/nabta shade/zill home/rasm',
        'A small trail passes all the way under the new hedge.'
      ),
      shift(
        'A quiet corridor',
        'Find the passage on the map, choose the signal for the gate and sign the keeper’s record.',
        'desk/kharita gate/ishara desk/tawqi',
        'The gardeners set aside the quiet strip next to the public path.'
      ),
    ],
  },
};
export const seasons = [
  shift(
    'Planting day',
    'Fetch a seedling, carry the water jar and hand the gardeners a new label.',
    'garden/palaceGardensSeedling wash/jarra desk/ishara',
    'A planted strip runs down the side of the yard.'
  ),
  shift(
    'Shade at noon',
    'Collect the cloth. Mark a place to rest, fill the basin and post a new schedule.',
    'store/qumash shade/raha wash/hawd desk/jadwal',
    'The visitors take a rest at noon and leave the paths quiet.'
  ),
  shift(
    'Harvest queue',
    'Bring the basket, check the scales, load the produce cart and mark the road.',
    'food/salla shade/mizan store/araba gate/tariq',
    'The first cart makes it out ahead of the school rush.'
  ),
  shift(
    'Before dusk',
    'Look for a lamp, check the shelter, mark the gate and send a report before dark.',
    'store/misbah home/malja gate/ishara desk/khabar',
    'The keeper lights a row of lamps along the winter path.'
  ),
];
export const placeWords = {
  home: [
    'tibn',
    'malja',
    'hisan',
    'suf',
    'qumash',
    'zill',
    'daftar',
    'sukun',
    'rasm',
    'diffa',
    'raff',
    'kharita',
  ],
  food: ['salla', 'siniyya', 'maraa', 'qamh', 'tuffah', 'tamr'],
  store: [
    'qumash',
    'araba',
    'sunduq',
    'lawh',
    'khayt',
    'adah',
    'fanus',
    'misbah',
    'kitab',
    'palaceChanceryMail',
  ],
  gate: ['qumash', 'tariq', 'bawwaba', 'masar', 'alam', 'ishara', 'maabar', 'rih'],
  wash: ['hawd', 'birka', 'maa', 'raml', 'fursha', 'jarra', 'ubur'],
  garden: ['badhra', 'nabta', 'zahra', 'palaceGardensSeedling'],
  shade: ['zill', 'raha', 'raai', 'masar', 'sahab', 'maqad', 'mizan', 'hasir'],
  desk: [
    'masar',
    'khabar',
    'tawqi',
    'kharita',
    'jadwal',
    'wusul',
    'ishara',
    'himaya',
    'waraqa',
    'tarikh',
    'amalWork',
    'maraa',
    'khutta',
    'qati',
    'rukhsa',
    'khatm',
    'qarib',
  ],
};
