// Each workbench draws from the authored vocabulary learned in the opening.
const roster = [
  [
    'Food hall',
    [
      [
        'Baker',
        'Pack the morning bread',
        'Flatbreads|Fruit loaves|Oven tending',
        'khubz daqiq furn tamr zabib asal',
      ],
      [
        'Miller',
        'Sort the grain delivery',
        'Grain grading|Stone milling|Flour storage',
        'qamh daqiq mathana tahhan kis hasad',
      ],
      [
        'Cook',
        'Set out the midday meal',
        'Breakfast|Hot lunches|Evening meals',
        'matbakh wajba ghadaa siniyya qidr milaqa fatur ashaa',
      ],
      [
        'Tea host',
        'Prepare a welcome tray',
        'Tea service|Date tasting|Guest care',
        'shay tamr dayf siniyya asal maa',
      ],
      [
        'Grocer',
        'Label the pantry shelves',
        'Dry stores|Fresh produce|Shelf rotation',
        'samaka khubz daqiq tamr zabib asal kis',
      ],
      [
        'Caterer',
        'Read the courtyard order',
        'Portions|Tray packing|Feast planning',
        'talab siniyya shay dayf wajba fariq',
      ],
      [
        'Beekeeper',
        'Check the orchard ledger',
        'Hive checks|Flower beds|Wax work',
        'asal sham zahra badhra hadiqa mawsim',
      ],
    ],
  ],
  [
    'Garden court',
    [
      [
        'Farmer',
        'Prepare the planting rows',
        'Sowing|Harvesting|Crop rotation',
        'badhra turab qamh hasad mawsim matar',
      ],
      [
        'Gardener',
        'Mark out a new bed',
        'Planting|Borders|Shade gardens',
        'nabta zahra hadiqa turab zill birka',
      ],
      [
        'Orchard keeper',
        'Check the date harvest',
        'Palm care|Fruit sorting|Basket work',
        'tamr nakhla zill salla hasad huzma',
      ],
      [
        'Irrigator',
        'Trace the water course',
        'Wells|Channels|Pond care',
        'maa bir birka turab wadi matar',
      ],
      [
        'Herd keeper',
        'Read the pasture notes',
        'Grazing|Water stops|Herd records',
        'qati jamal hisan maa tibn alama',
      ],
      ['Stable hand', 'Restock the stalls', 'Feed|Tack|Bedding', 'hisan tibn maa habl jild kis'],
      [
        'Weather scout',
        'Update the weather board',
        'Clouds|Rain gauges|Wind charts',
        'sahab matar rih asifa barq raad rutuba',
      ],
    ],
  ],
  [
    'Workshop',
    [
      [
        'Carpenter',
        'Match the timber tags',
        'Shelves|Doors|Tables',
        'khashab najjar lawh bab miqbad tawila',
      ],
      [
        'Potter',
        'Fill a kiln shelf',
        'Water jars|Clay handles|Mending',
        'tin jarra miqbad shaqq maa islah',
      ],
      ['Weaver', 'Thread the loom', 'Wool|Cotton|Patterns', 'nawl khayt suf qutn sibgh qumash'],
      [
        'Tailor',
        'Read a fitting slip',
        'Scarves|Alterations|Patches',
        'wishah khayt ibra maqass ruqaa qiyas',
      ],
      [
        'Builder',
        'Review the house plan',
        'Roofing|Frames|Finishing',
        'bayt saqf bab lawh shaqq khutta',
      ],
      [
        'Upholsterer',
        'Dress the sitting room',
        'Cushions|Curtains|Blankets',
        'wisada sitar battaniya qumash qutn ibra',
      ],
      [
        'Repairer',
        'Sort the repair slips',
        'Handles|Fixtures|Seams',
        'islah shaqq thuqb miqbad ruqaa samgh',
      ],
    ],
  ],
  [
    'Book quarter',
    [
      [
        'Bookbinder',
        'Put a volume together',
        'Sewing|Covers|Press work',
        'tajlid ibra ghilaf safha mikbas samgh',
      ],
      [
        'Librarian',
        'Return a borrowed book',
        'Shelving|Indexing|Loans',
        'maktaba kitab muallif unwan mawdu nuskha',
      ],
      [
        'Scribe',
        'Copy a formal letter',
        'Ink|Lettering|Signatures',
        'risala waraqa qalam hibr kitaba tawqi',
      ],
      [
        'Teacher',
        'Arrange the school desk',
        'Reading|Writing|Geometry',
        'madrasa qiraa kitaba tabashir daftar muthallath murabba',
      ],
      [
        'Translator',
        'Prepare a glossary',
        'Dictionaries|Story notes|Proofreading',
        'mujam kitab qissa muallif safha nuskha',
      ],
      [
        'Archivist',
        'File the old records',
        'Evidence|Documents|Dates',
        'dalil wathiqa sijill tarikh tawqi ism',
      ],
      [
        'Illustrator',
        'Lay out the next page',
        'Line work|Colour work|Page design',
        'khatt fursha hibr waraqa mistara safha',
      ],
    ],
  ],
  [
    'Harbour',
    [
      [
        'Pilot',
        'Plot a course',
        'Compass|Horizon|Night routes',
        'shamal janub sharq gharb ufuq najm',
      ],
      [
        'Sail maker',
        'Check the rigging list',
        'Canvas|Sail repair|Ropes',
        'shiraa qumash habl ibra khayt thuqb',
      ],
      [
        'Shipwright',
        'Inspect the hull',
        'Planking|Joining|Maintenance',
        'safina lawh khashab islah shaqq rasif',
      ],
      [
        'Porter',
        'Route incoming goods',
        'Receiving|Weighing|Dispatch',
        'shihna sunduq tard wazn rasif makhzan',
      ],
      [
        'Guide',
        'Mark the trail',
        'Valleys|Summits|Caravans',
        'wadi qimma wijha tariq rafiq khayma',
      ],
      [
        'Courier',
        'Plan the next drop',
        'Letters|Parcels|Addresses',
        'tard risala ism bitaqa mahatta wijha',
      ],
      [
        'Surveyor',
        'Set the boundary markers',
        'Lengths|Angles|Boundaries',
        'qiyas tul watad habl khatt alama',
      ],
    ],
  ],
  [
    'Town hall',
    [
      [
        'Market clerk',
        'Check a receipt',
        'Prices|Invoices|Totals',
        'suq thaman sir fatura majmu dirham',
      ],
      ['Trader', 'Record a sale', 'Orders|Exchanges|Terms', 'talab badil naqd ittifaq shart mizan'],
      [
        'Medic',
        'Prepare the clinic register',
        'Appointments|Reception|Recovery',
        'tabib iyada mawid intizar siha raha',
      ],
      [
        'Steward',
        'Allocate a guest room',
        'Arrivals|Room service|Departures',
        'mudif dayf zaair wisada battaniya misbah',
      ],
      [
        'Planner',
        'Brief the council',
        'Roads|Public halls|Stations',
        'majlis khutta mamarr tariq mahatta bayt',
      ],
      [
        'Coordinator',
        'Confirm a team meeting',
        'Teams|Timetables|Agreements',
        'fariq khutta mawid ittifaq majlis ism',
      ],
      [
        'Storekeeper',
        'Check the stockroom',
        'Inventory|Packing|Deliveries',
        'makhzan sunduq shihna kis salla sijill',
      ],
    ],
  ],
];
export const careers = roster.flatMap(([guild, rows], district) =>
  rows.map(([title, task, specs, words]) => ({
    guild,
    district,
    title,
    task,
    specs: specs.split('|'),
    words: words.split(' '),
  }))
);
export const guilds = roster.map(([guild]) => guild);
