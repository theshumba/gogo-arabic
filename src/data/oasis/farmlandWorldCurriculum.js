import {FARM_VILLAGE_DISTRICT} from './farmVillageCurriculum.js';
import {CANAL_DISTRICT} from './canalJunctionCurriculum.js';
import {ORCHARD_DISTRICT} from './orchardCurriculum.js';
import {ANIMAL_CARE_DISTRICT} from './animalCareCurriculum.js';
import {FARM_WORKSHOPS_DISTRICT} from './farmWorkshopsCurriculum.js';
import {FARM_HARVEST_DISTRICT,FARMLAND_REGIONAL_STUDY} from './harvestCurriculum.js';

// Six district banks plus the already registered words used at five regional study places.
export const FARMLAND_WORLD_DISTRICTS=[FARM_VILLAGE_DISTRICT,CANAL_DISTRICT,ORCHARD_DISTRICT,ANIMAL_CARE_DISTRICT,FARM_WORKSHOPS_DISTRICT,FARM_HARVEST_DISTRICT];
export const FARMLAND_WORLD_WORDS=[...new Set(FARMLAND_WORLD_DISTRICTS.flatMap(d=>d.words).concat(Object.values(FARMLAND_REGIONAL_STUDY).flat()))];
export const FARMLAND_WORLD_FACTS=['farmVillagePassed','canalPassed','orchardPassed','animalCarePassed','farmWorkshopsPassed','harvestPassed'];
