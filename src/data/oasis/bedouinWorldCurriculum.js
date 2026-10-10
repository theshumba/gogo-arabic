import {BEDOUIN_WELCOME_DISTRICT,BEDOUIN_WELCOME_STUDY} from './bedouinWelcomeCurriculum.js';
import {BEDOUIN_HERDS_DISTRICT,BEDOUIN_HERDS_STUDY} from './bedouinHerdsCurriculum.js';
import {BEDOUIN_WEAVERS_DISTRICT,BEDOUIN_WEAVERS_STUDY} from './bedouinWeaversCurriculum.js';
import {BEDOUIN_STORIES_DISTRICT,BEDOUIN_STORIES_STUDY} from './bedouinStoriesCurriculum.js';
import {BEDOUIN_STARS_DISTRICT,BEDOUIN_STARS_STUDY} from './bedouinStarsCurriculum.js';
import {BEDOUIN_DEPARTURE_DISTRICT,BEDOUIN_DEPARTURE_STUDIES} from './bedouinDepartureCurriculum.js';

// Existing Camp words, taught at six districts and their regional study places.
export const BEDOUIN_WORLD_DISTRICTS=[BEDOUIN_WELCOME_DISTRICT,BEDOUIN_HERDS_DISTRICT,BEDOUIN_WEAVERS_DISTRICT,BEDOUIN_STORIES_DISTRICT,BEDOUIN_STARS_DISTRICT,BEDOUIN_DEPARTURE_DISTRICT];
const studies=[BEDOUIN_WELCOME_STUDY,BEDOUIN_HERDS_STUDY,BEDOUIN_WEAVERS_STUDY,BEDOUIN_STORIES_STUDY,BEDOUIN_STARS_STUDY,BEDOUIN_DEPARTURE_STUDIES].flatMap(s=>Object.values(s).flatMap(v=>Array.isArray(v)?v:v.words));
export const BEDOUIN_WORLD_WORDS=[...new Set(BEDOUIN_WORLD_DISTRICTS.flatMap(d=>d.words).concat(studies))];
export const BEDOUIN_WORLD_FACTS=['campWelcomePassed','campHerdsPassed','campWeaversPassed','campStoriesPassed','campStarsPassed','campDeparturePassed'];
