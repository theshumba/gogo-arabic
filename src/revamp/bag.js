// What the player is carrying right now, worked out from story facts with a clear start and end:
// an item is in the bag from the moment the story hands it over (`from`) until it is handed on
// (`until`; a list means it is gone once every one is set, and the count is how many are left).
// Facts come from the story files (src/revamp/story/*) and the store (openingSlice setOpeningFact,
// district step facts 'step:<trial>:<n>'). `word` is a WORDS id, shown only because that word exists.
// Chests and shops are not part of the bag: chests are earned, never sold.
const prices = ['price_asal', 'price_qumash', 'price_sabun'];

export const ITEMS = [
  {id:'the-knot',icon:'wool-bag',en:'Mum’s basket',word:'salla',from:'basketKnot',until:'heardMumRoad',
    line:f=>f.boundManuscript?'Sakina’s knot. Leave it for Mum.':f.openedKnot?'Seven pages in the lining. You tied it back yourself.':'Leave this knot for Sakina. You can inspect the sewing in the kitchen.'},
  { id: 'bread', icon: 'bread', en: 'Warm bread', word: 'khubz', from: 'bread', until: 'delivered',
    line: f => f.loafShared?'Half a loaf for Mum. Hassan has the other half.':'For Mum. She is waiting for it at home.' },
  { id: 'hassans-bag', icon: 'wool-bag', en: "Hassan's bag", word: 'haqiba', from: 'foundBag', until: 'returnedBag',
    line: () => 'For Hassan, the traveller who dropped it on the road north.' },
  { id: 'jaddahs-ring', icon: 'ring', en: "Jaddah's ring", word: 'khatam', from: 'foundRing', until: 'returnedRing',
    line: () => 'For Jaddah in the palm groves. She lost it on the shaded path.' },
  { id: 'price-card', icon: 'price-card', en: "Hassan's price card", word: 'bitaqa', from: 'metHassanSouk', until: 'priceCard',
    line: (f) => `For Hassan in the Souk. ${prices.filter((p) => f[p]).length} of 3 prices written on it.` },
  { id: 'rafiqs-pages', icon: 'pages', en: "Rafiq's pages", word: 'safha', from: 'gotPages', until: 'boundBook',
    line: (f) => (f.driedPages ? 'For Rafiq. Dry now: Farid binds them in his workshop.' : 'For Rafiq. Still damp: Muna dries them in her drying room.') },
  { id: 'rafiqs-book', icon: 'bound-book', en: "Rafiq's bound book", word: 'kitab', from: 'boundBook', until: 'bindersReady',
    line: () => "For Rafiq at his table in the binders' yard." },
  { id:'coast-cup',icon:'portion',en:'Lubaba’s cup',from:'jarUnwrapped',until:'jarHome',
    line:()=> 'Wrapped in red checks. Put it on the table for Mum.' },
  { id:'borrowers-slip',icon:'note',en:'Torn lending slip',word:'kitab',from:'camelSlip',until:'camelFiled',
    line:f=>f.camelProved
      ? (f.camelWaiting && !f.camelShelf?'Inspect the pile of books beside your bed.':'Take the slip to Huda at the Library entrance.')
      : (f.camelBasil||f.camelRead?'Show Nadim the evidence in the Catalogue hall.':'Find Basil in the Catalogue hall or turn the slip over with Nadim.') },
  { id: 'dictionary', icon: 'dictionary', en: 'The dictionary', word: 'mujam', from: 'copy_a', until: 'given_a',
    line: () => 'For Nadim, reading in the Catalogue hall.' },
  { id: 'story-book', icon: 'story-book', en: 'The story book', word: 'qissa', from: 'copy_b', until: 'given_b',
    line: () => 'For Sahar, reading in the Catalogue hall.' },
  { id: 'magazine', icon: 'magazine', en: 'The magazine', word: 'majalla', from: 'copy_c', until: 'given_c',
    line: () => 'For Amir, reading in the Catalogue hall.' },
  { id: 'practice-notes', icon: 'notes', en: 'Practice notes', from: 'notesWritten', until: ['note_salim', 'note_wafa', 'note_hamid'],
    line: () => "For Tasnim's learners: Salim and Wafa in the gardens, Hamid in the class." },
  { id: 'weight-note', icon: 'note', en: "Iman's weight note", from: 'step:marketArrival:1', until: 'step:marketArrival:2',
    line: () => 'For Nawal at the order desk.' },
  { id: 'fava-beans', icon: 'beans', en: 'Two bags of fava beans', word: 'ful', from: 'step:provisions:2', until: 'step:provisions:3',
    line: () => 'For Sanaa in the shared kitchen, instead of lentils.' },
  { id: 'carrots', icon: 'carrots', en: 'A basket of carrots', word: 'jazar', from: 'step:farmVillage:2', until: 'step:farmVillage:3',
    line: () => 'For Samah in the farm kitchen.' },
  { id: 'flour', icon: 'flour', en: 'Flour from the mill', word: 'daqiq', from: 'step:farmWorkshops:1', until: 'step:farmWorkshops:3',
    line: () => 'For Sadiq in the workshop court, for the kitchen order.' },
  { id: 'bread-tray', icon: 'tray', en: 'A new bread tray', word: 'siniyya', from: 'step:farmWorkshops:2', until: 'step:farmWorkshops:3',
    line: () => 'For Sadiq in the workshop court.' },
  { id: 'harvest-portion', icon: 'portion', en: 'The last harvest portion', from: 'step:harvest:2', until: 'step:harvest:3',
    line: () => 'For Maimuna in the communal kitchen.' },
  { id: 'water-bag', icon: 'water-bag', en: "Anis's water bag", from: 'step:campHerds:2', until: 'step:campHerds:3',
    line: () => "For Rafi's triangle group, out past the line of stones." },
  { id: 'council-message', icon: 'message', en: "The council's message", word: 'risala', from: 'step:campDeparture:3', until: 'step:campDeparture:4',
    line: () => 'For Hafsa by the fire at the departure circle.' },
  { id: 'badrs-message', icon: 'message', en: "Badr's message", word: 'risala', from: 'step:mountainHealer:2', until: 'step:mountainHealer:3',
    line: () => 'For his sister Ruqayya, inside the clinic.' },
  { id: 'first-crate', icon: 'crate', en: 'The first crate', word: 'sunduq', from: 'step:coastalArrival:2', until: 'step:coastalArrival:3',
    line: () => "For Salwa in the travellers' court." },
  { id: 'second-crate', icon: 'crate', en: 'The second crate', word: 'sunduq', from: 'step:coastalArrival:4', until: 'step:coastalArrival:5',
    line: () => 'For Huda at the harbour gate, where Fadil sent it.' },
  { id: 'packet', icon: 'packet', en: 'The packet', word: 'rizma', from: 'step:coastalDeliveries:1', until: 'coastalDeliveriesReady',
    line: () => 'For Hani at the delivery quay. One document inside, kept dry.' },
  { id: 'book-petition', icon: 'petition', en: 'The book petition', word: 'palaceArrivalPetition', from: 'step:palace_arrival:3', until: 'step:palace_arrival:4',
    line: () => 'For Saleh in the library office.' },
  { id: 'door-petition', icon: 'petition', en: 'The door petition', word: 'palaceArrivalPetition', from: 'step:palace_arrival:3', until: 'step:palace_arrival:5',
    line: () => 'For Hiba in the garden office.' },
];

const left = (item, facts) => (Array.isArray(item.until) ? item.until.filter((f) => !facts[f]).length : facts[item.until] ? 0 : 1);

// Items in the bag now, in story order, each with how many are left and its line for these facts.
export function carried(facts = {}) {
  return ITEMS.filter((item) => facts[item.from] && left(item, facts) > 0)
    .map((item) => ({ ...item, count: left(item, facts), text: item.line(facts) }));
}

// The bag joins the menu the first time the story puts something in it, and stays.
export const bagUnlocked = (facts = {}) => ITEMS.some((item) => facts[item.from]);
