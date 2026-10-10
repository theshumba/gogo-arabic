import {MOUNTAIN_SHELTER_WORDS} from './mountainShelterCurriculum.js';
import {MOUNTAIN_WEATHER_WORDS} from './mountainWeatherCurriculum.js';
import {MOUNTAIN_HEARTH_WORDS} from './mountainHearthCurriculum.js';
import {MOUNTAIN_HEALER_WORDS} from './mountainHealerCurriculum.js';
import {MOUNTAIN_ARRIVAL_WORDS} from './mountainArrivalCurriculum.js';
import {BEDOUIN_DEPARTURE_WORDS} from './bedouinDepartureCurriculum.js';
import {BEDOUIN_STARS_WORDS} from './bedouinStarsCurriculum.js';
import {BEDOUIN_STORIES_WORDS} from './bedouinStoriesCurriculum.js';
import {BEDOUIN_WEAVERS_WORDS} from './bedouinWeaversCurriculum.js';
import {BEDOUIN_HERDS_WORDS} from './bedouinHerdsCurriculum.js';
import {BEDOUIN_WELCOME_WORDS} from './bedouinWelcomeCurriculum.js';
import {FARM_HARVEST_WORDS} from './harvestCurriculum.js';
import {FARM_WORKSHOPS_WORDS} from './farmWorkshopsCurriculum.js';
import {ANIMAL_CARE_WORDS} from './animalCareCurriculum.js';
import {ORCHARD_WORDS} from './orchardCurriculum.js';
import {CANAL_WORDS} from './canalJunctionCurriculum.js';
import {FARM_VILLAGE_WORDS} from './farmVillageCurriculum.js';
import {COUNCIL_WORDS} from './councilCurriculum.js';
import {EVENING_WORDS} from './eveningCurriculum.js';
import {EXCHANGE_WORDS} from './exchangeCurriculum.js';
import {MAKERS_WORDS} from './makersCurriculum.js';
import {PROVISIONS_WORDS} from './provisionsCurriculum.js';
import {MARKET_ARRIVAL_WORDS} from './marketArrivalCurriculum.js';
import {ARCHIVES_WORDS} from './archivesCurriculum.js';
import {OBSERVATORY_WORDS} from './observatoryCurriculum.js';
import {SCRIPT_WORDS} from './scriptSchoolCurriculum.js';
import { CATALOGUE_WORDS } from './catalogueCurriculum.js';
import { BINDERS_WORDS } from './bindersCurriculum.js';
import { LIBRARY_WORDS } from './libraryEntranceCurriculum.js';
import { CARAVAN_WORDS } from './caravanCurriculum.js';
import { SCHOLARS_WORDS, SCHOLARS_LETTERS } from './scholarsCurriculum.js';
import { SOUK_WORDS, SOUK_LETTERS } from './soukCurriculum.js';
import { GROVE_WORDS, GROVE_LETTERS } from './groveCurriculum.js';
import { SPRING_WORDS, SPRING_LETTERS } from './springCurriculum.js';
import { WORDS as OPENING_WORDS, LETTERS as OPENING_LETTERS } from '../../../experiments/five/shared/data.js';
import { unknownIn } from '../../../experiments/five/shared/learning.js';

// Approved next step, copied from docs/learning-journey/letter-path.json. Native review is pending.
export const ROAD_WORDS = { tibn: { ar: 'تِبْنٌ', tr: 'tibn', en: 'straw', icon: 'straw', source: 'docs/learning-journey/letter-path.json:steps[6]', review: 'pending-native-review' } };
export const ROAD_LETTERS = [{ letter: 'ن', name: 'nūn', sound: 'l_nun', word: 'tibn', twin: 'ب', tip: 'One dot above. ب has its dot below.', source: 'docs/learning-journey/letter-path.json:steps[6]', review: 'pending-native-review' }];
export const OASIS_WORDS = { ...OPENING_WORDS, ...ROAD_WORDS, ...GROVE_WORDS, ...SPRING_WORDS, ...SOUK_WORDS, ...SCHOLARS_WORDS, ...CARAVAN_WORDS };
export const NATIVE_WORDS = { ...BEDOUIN_HERDS_WORDS, ...BEDOUIN_WELCOME_WORDS, ...OASIS_WORDS, ...LIBRARY_WORDS, ...BINDERS_WORDS, ...CATALOGUE_WORDS, ...SCRIPT_WORDS, ...OBSERVATORY_WORDS, ...ARCHIVES_WORDS, ...MARKET_ARRIVAL_WORDS, ...PROVISIONS_WORDS, ...MAKERS_WORDS, ...EXCHANGE_WORDS, ...EVENING_WORDS, ...COUNCIL_WORDS, ...FARM_VILLAGE_WORDS, ...CANAL_WORDS, ...ORCHARD_WORDS, ...ANIMAL_CARE_WORDS, ...FARM_WORKSHOPS_WORDS, ...FARM_HARVEST_WORDS, ...BEDOUIN_WEAVERS_WORDS, ...BEDOUIN_STORIES_WORDS, ...BEDOUIN_STARS_WORDS, ...BEDOUIN_DEPARTURE_WORDS, ...MOUNTAIN_ARRIVAL_WORDS, ...MOUNTAIN_HEALER_WORDS, ...MOUNTAIN_HEARTH_WORDS, ...MOUNTAIN_WEATHER_WORDS, ...MOUNTAIN_SHELTER_WORDS };
export const NATIVE_LETTERS = [...OPENING_LETTERS, ...ROAD_LETTERS, ...GROVE_LETTERS, ...SPRING_LETTERS, ...SOUK_LETTERS, ...SCHOLARS_LETTERS];
export function nativeLetterFor(id, known) {
  const step = NATIVE_LETTERS.find((item) => item.word === id && !known[item.letter]);
  if (!step || !NATIVE_WORDS[id]) return null;
  const unknown = unknownIn(NATIVE_WORDS[id].ar, known);
  return unknown.length === 1 && unknown[0] === step.letter ? step : null;
}
