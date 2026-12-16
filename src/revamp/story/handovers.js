// Replaceable prompts over the existing district vocabulary. First entry is the
// target. Moment shuffles the controls. Only the player's requested help translates.
import { WORDS } from '../../data/opening/learning.js';

export const handovers = {
  marketArrival: [
    'Address the parcel to the person receiving it.',
    'mustalim',
    'mustawda',
    'taslim',
  ],
  provisions: [
    'Hang up the empty basket. Which label belongs on its hook?',
    'salla',
    'kis',
    'matbakh',
  ],
  makers: ['Mark the item for repair.', 'islah', 'shaqq', 'thuqb'],
  exchange: ['Circle the total on the bill.', 'majmu', 'sir', 'fatura'],
  evening: ['Choose a quiet meeting place.', 'hadi', 'sakhib', 'dayyiq'],
  council: ['The terms are acceptable. Mark your acceptance.', 'qubul', 'rafd', 'shart'],
  farmVillage: ['Sign up to plant.', 'azra', 'aghsil', 'artah'],
  canal: [
    'The garden is full. Direct the water to the fields on the left.',
    'yasar',
    'yamin',
    'hadiqa',
  ],
  orchard: ['Label the tray of sour fruit.', 'hamidTaste', 'hulw', 'sulb'],
  animalCare: ['Tell the keeper you will report the problem.', 'uballigh', 'uslih', 'ulahiz'],
  farmWorkshops: ['Send the plank to the carpenter.', 'najjar', 'tahhan', 'mathana'],
  harvest: ['Mark the last task on the harvest plan.', 'akhiran', 'awwalan', 'thumma'],
  campWelcome: ['Choose the badge for the host.', 'mudif', 'dayf', 'zaair'],
  campHerds: [
    'The missing group has a triangle on its marker. Find that shape.',
    'muthallath',
    'murabba',
    'khatt',
  ],
  campWeavers: ['Ask for cotton for the next cloth.', 'qutn', 'suf', 'sibgh'],
  campStories: ['Attribute this account to the witness.', 'shahid', 'rawi', 'hadath'],
  campStars: ['Mark the horizon on the chart.', 'ufuq', 'wadi', 'qimma'],
  campDeparture: ['The caravan must leave later. Record the delay.', 'takhir', 'rahil', 'istidad'],
  mountainArrival: [
    'The traveller points to a knee. Mark it on the form.',
    'rukba',
    'katif',
    'qadam',
  ],
  mountainHealer: ['Find the appointment entry in the visitor book.', 'mawid', 'intizar', 'idhn'],
  mountainHearth: ['Set aside the morning meal.', 'fatur', 'ghadaa', 'ashaa'],
  mountainWeather: ['You heard thunder. Record the sound.', 'raad', 'barq', 'rutuba'],
  mountainShelter: ['The sleeper is cold. Pass over a blanket.', 'battaniya', 'wisada', 'sitar'],
  mountainPass: ['Send a summary of the crossing.', 'khulasa', 'tawdih', 'tansiq'],
  coastalArrival: ['Direct the porter to the warehouse.', 'makhzan', 'rasif', 'safina'],
  coastalBoatyard: ['The sail needs stitching. Ask for thread.', 'khayt', 'watad', 'sham'],
  coastalTravel: [
    'A departure has changed. Choose the heading for a change.',
    'taghyir',
    'iltiqa',
    'tasjil',
  ],
  coastalIslets: ['Mark the end of the route.', 'nihaya', 'bidaya', 'maslak'],
  coastalDeliveries: ['Check the contents of the parcel.', 'muhtawa', 'lifafa', 'mulsaq'],
  coastalVoyage: ['The ticket lasts a week. Choose its unit of time.', 'usbu', 'shahr', 'mada'],
  palace_arrival: [
    'Find the petition in the papers for the session.',
    'palaceArrivalPetition',
    'palaceArrivalSummary',
    'palaceArrivalAmendment',
  ],
  palace_chancery: [
    'Put the greeting at the start of the letter.',
    'palaceChanceryGreeting',
    'palaceChanceryBody',
    'tawqi',
  ],
  palace_gallery: [
    'Ask for the vowel mark called kasra.',
    'palaceGalleryKasra',
    'palaceGalleryFatha',
    'palaceGalleryDamma',
  ],
  palace_gardens: [
    'Send the gardener to the fountain.',
    'palaceGardensFountain',
    'palaceGardensSeedling',
    'palaceGardensWatering',
  ],
  palace_council: [
    'The speaker objects. Mark that part of the minutes.',
    'palaceCouncilObjection',
    'palaceCouncilClaim',
    'palaceCouncilRecommendation',
  ],
  palace_audience: [
    'Someone asks for clarification. Choose that tab in your file.',
    'palaceAudienceClarification',
    'palaceAudienceOrganization',
    'palaceAudienceCompleteness',
  ],
};

export function handover(trial, o, who) {
  const task = handovers[trial];
  if (!task) return [];
  const [prompt, ...ids] = task;
  // Never test a term absent from an older save. The ordinary lesson still follows.
  if (!ids.every((id) => o.words?.[id]?.taughtAt)) return [];
  const memory =
    trial === 'provisions' && o.facts.toldKhadija
      ? 'You saved Khadija a loaf. Now the kitchen has a basket for her. '
      : trial === 'canal' && o.facts.gaveWater
        ? 'You got the wheel turning at the Spring. '
        : trial === 'palace_gardens' && o.facts.gaveWater
          ? 'These herbs came from Khadija’s Spring. '
          : '';
  return [
    {
      kind: 'choice',
      step: {
        ...who,
        activity: 'handover.' + trial,
        en: memory + prompt,
        hint: ids
          .map((id) => WORDS[id].tr + ' · ' + WORDS[id].en)
          .sort()
          .join(' / '),
        options: ids.map((id, i) => ({
          key: id,
          voice: id,
          ar: WORDS[id].ar,
          tr: o.profile === 'reader' ? undefined : WORDS[id].tr,
          correct: i === 0,
          gentle: 'That means “' + WORDS[id].en + '”. Try another word.',
        })),
      },
    },
  ];
}
