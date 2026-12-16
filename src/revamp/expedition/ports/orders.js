import { WORDS } from '../../../data/opening/learning.js';
import { worlds, mix } from '../routes.js';
import { conversations } from './requests.js';

// Every notebook entry uses complete, marked forms from the course. These
// singular masculine nouns and attributes stay in the nominative. A dot at
// the start is the nearby item. A plus is the item further away.
const pairs = [
  ['jadid', 'qadim'],
  ['saghir', 'kabir'],
  ['qasir', 'tawil'],
  ['jaaf', 'mubtall'],
  ['nazif', 'wasikh'],
  ['naqis', 'kamil'],
  ['wasi', 'dayyiq'],
  ['raqeeq', 'sameek'],
  ['naaim', 'khashin'],
  ['color_red', 'color_green'],
  ['color_blue', 'color_yellow'],
  ['color_white', 'color_black'],
  ['hulw', 'hamidTaste'],
  ['sahl', 'saab'],
  ['hadi', 'sakhib'],
];
const modifiers = Object.fromEntries(
  pairs.flatMap(([a, b]) => [
    [a, b],
    [b, a],
  ])
);
const tags = [
  '.sunduq saghir +tuffah color_red .qumash nazif +miftah qadim .daftar jadid +tard kabir .kis jaaf +bab dayyiq .qalam color_green +asal hulw',
  '+habl tawil .lawh mubtall +turab jaaf .qutn naaim +khayt raqeeq .masar dayyiq +zill tawil .fariq saghir +daftar kamil .jidar color_green',
  '.milh color_white +hawd saghir .tin khashin +maabar dayyiq .khatt qasir +jidar qadim .tard mubtall +kis kabir .sijill naqis +sunduq color_blue',
  '+thalj color_white .bayt hadi +bab wasi .firash naaim +hatab jaaf .wishah sameek +sath mubtall .malja kabir +maqad nazif .suf color_black',
  '.shiraa jadid +qarib saghir .khayt color_blue +lawh tawil .qumash raqeeq +habl mubtall .mismar tawil +watad qasir .shaqq kabir +mina sakhib',
  '+tin naaim .furn qadim +tabaq nazif .jidar color_red +khatt tawil .mawqid saghir +sunduq kabir .qalam qasir +fanus color_blue .sath khashin',
  '.qamh jaaf +daqiq color_white .kis saghir +khubz kabir .lawh naaim +habl qasir .haql wasi +tibn jaaf .daftar naqis +qalam color_yellow',
  '+dihliz dayyiq .fanus qadim +masar saab .maabar tawil +maqad khashin .bab color_blue +sijill jadid .sath jaaf +sunduq nazif .miftah saghir',
  '.khayt tawil +qumash color_red .shiraa saghir +jidar qasir .mamarr wasi +miqyas jadid .tariq sahl +qutn color_white .qalam tawil +sath wasi',
  '+kitab qadim .qalam color_black +sijill kamil .satr qasir +khatt raqeeq .tard color_red +suq sakhib .mawid jadid +daftar saghir .mujallad sameek',
  '.rasif tawil +makhzan kabir .tard saghir +sunduq qadim .miqbad naaim +habl sameek .dihan color_yellow +mina kabir .anjar kabir +maqad jadid',
  '+namudhaj jadid .sijill qadim +masar tawil .tariq dayyiq +misbah color_green .sunduq color_white +qalam jadid .qutn nazif +kitab kabir .dihliz wasi',
];
const sequences = [
  'ajma afriz aghsil|Wash the fruit after sorting|akhtar ahmil uballigh|Report the load after moving it|aftah uslih ughliq|Close the gate after the repair|ajma ahmil artah|Rest once you bring in the harvest|aghsil ujahhiz azra|Wash first, prepare the bed, then sow',
  'ulahiz akhtar azra|Observe the ground before choosing where to sow|ajma aghsil afriz|Clean the cuttings before sorting|usaaid ahmil artah|Help with the loads before resting|aftah ulahiz ughliq|Open the screen to look inside|azra araa ulahiz|Sow and tend the nursery before observing it',
  'afriz ahsub uballigh|Sort the packets before adding them up|akhtar ahsub adfa|Check the bill before paying|aftah afriz ughliq|Sort the salt in its box|ulahiz uraji usahhih|Observe and review before correcting the record|ajma afriz ahmil|Sort the sacks before carrying them',
  'ujahhiz ahmil artah|Pack the sled before moving it|uraji usahhih uballigh|Review the list before reporting a correction|aftah aghsil ughliq|Open the window to clean it|ulahiz usaaid artah|See who needs help before taking a break|akhtar ujahhiz ahmil|Choose the bedding before packing it',
  'aftah ulahiz uslih|Look for wear under the cover|ulahiz uslih uballigh|Report after checking and mending|akhtar ahmil usaaid|Choose the cloth and bring it to help|aghsil afriz ahmil|Wash and sort the sail scraps before moving them|ahsub uraji adfa|Work out the bill and check it before paying',
  'ujahhiz usaaid artah|Help prepare the supper before resting|aghsil ujahhiz ahmil|Wash before preparing the trays|ajma afriz uballigh|Report the count after sorting|aftah ahmil ughliq|Carry the dishes out and close up|akhtar aghsil ujahhiz|Choose and wash the cups before preparing them',
  'ajma afriz athhan|Clean out the grain before milling|athhan ujahhiz ahmil|Grind before preparing the sack|ajma ahmil athhan|Carry the grain to the mill before grinding|ujahhiz azra araa|Ready the plot before sowing and tending it|aftah ahsub ughliq|Count the sacks inside the store',
  'aftah ulahiz uballigh|Report what is beyond the door|uraji akhtar atbau|Review the routes before following one|abda usaaid antahi|Lend a hand during your shift|ujahhiz uslih uballigh|Prepare before making and reporting the repair|afriz uslih ahmil|Sort the lamps and take away the mended ones',
  'ujahhiz ulahiz uballigh|Get ready before recording the weather|ulahiz ahsub uraji|Check the result after observing and calculating|ajma uraji uballigh|Gather both readings before checking and reporting|abda ataawan antahi|Cooperate from the start of the shift|uslih ujahhiz ahmil|Mend the frame before packing it up',
  'aftah uraji usahhih|Open the account and check it for errors|afriz uraji ahmil|Sort letters and check before carrying|ahsub usahhih adfa|Correct the total before paying|ajma ahsub uballigh|Collect the letters and report the count|uraji usahhih ughliq|Check the draft and correct it before closing',
  'ajma ahmil uballigh|Gather the boxes and report after the move|ujahhiz ahmil uballigh|Prepare a load and report its arrival|aftah uraji ughliq|Open the shipment record to review it|afriz ahmil artah|Sort and carry cargo before a break|ulahiz uraji uballigh|Compare what you saw with the record before reporting',
  'abda ulahiz antahi|Observe through the whole cycle|ajma uraji usahhih|Collect the plans before making corrections|akhtar atbau uballigh|Tell us which route you followed|uraji ujahhiz ahmil|Check the route before packing up|ujahhiz azra ulahiz|Prepare and sow the trays for observation',
];
function label(ids) {
  const words = ids.map((id) => WORDS[id]);
  return {
    id: ids.join(' '),
    ar:
      words.map((w, i) => w.ar + (ids.length === 6 && (i === 1 || i === 3) ? '،' : '')).join(' ') +
      '.',
    tr: words.map((w) => w.tr).join(' '),
    ids,
  };
}
function description(c, j) {
  const [item, attribute] = tags[c].match(/[.+]\w+ \w+/g)[j].split(' ');
  const near = item[0] === '.',
    noun = item.slice(1);
  const describe = (close, adj) => {
    const head = close ? 'hadha' : 'dhalika';
    return {
      ...label([head, noun, adj]),
      en: [close ? 'Here' : 'Over there', WORDS[noun].en, WORDS[adj].en].join(' · '),
    };
  };
  const options = [
    describe(near, attribute),
    describe(!near, attribute),
    describe(near, modifiers[attribute]),
  ];
  return { prompt: 'Choose the description. ' + options[0].en + '.', options };
}
function sequence(c, j) {
  const rows = sequences[c].split('|');
  const [a, b, d] = rows[j * 2].split(' ');
  const describe = (a, b, d) => ({
    ...label(['awwalan', a, 'thumma', b, 'akhiran', d]),
    en: [a, b, d].map((id) => WORDS[id].en).join(' → '),
  });
  return {
    prompt: rows[j * 2 + 1] + '.',
    options: [describe(a, b, d), describe(b, a, d), describe(a, d, b)],
  };
}
export const destinations = [0, 1, 2, 3, 'inn', 'haven', 'source', 'record'];
export function orderFor(id) {
  const { c, name } = worlds[id],
    local = id % 25,
    leg = local % 5,
    run = Math.floor(local / 5);
  const request =
    leg === 2
      ? sequence(c, run)
      : leg === 1 || leg === 4
        ? conversations[c][run * 2 + Number(leg === 4)]
        : description(c, run * 2 + Number(leg === 3));
  const who = (local + c) % 3;
  return {
    ...request,
    id,
    name,
    who,
    leg,
    local,
    pin: destinations[(local + 3 * c) % destinations.length],
    seed: mix(id + 159),
  };
}
