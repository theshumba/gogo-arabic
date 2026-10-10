import {MOUNTAIN_ARRIVAL_DISTRICT,MOUNTAIN_ARRIVAL_STUDIES,MOUNTAIN_ARRIVAL_WORDS} from './mountainArrivalCurriculum.js';
import {MOUNTAIN_HEALER_DISTRICT,MOUNTAIN_HEALER_STUDIES,MOUNTAIN_HEALER_WORDS} from './mountainHealerCurriculum.js';
import {MOUNTAIN_HEARTH_DISTRICT,MOUNTAIN_HEARTH_STUDIES,MOUNTAIN_HEARTH_WORDS} from './mountainHearthCurriculum.js';
import {MOUNTAIN_WEATHER_DISTRICT,MOUNTAIN_WEATHER_STUDIES,MOUNTAIN_WEATHER_WORDS} from './mountainWeatherCurriculum.js';
import {MOUNTAIN_SHELTER_DISTRICT,MOUNTAIN_SHELTER_STUDIES,MOUNTAIN_SHELTER_WORDS} from './mountainShelterCurriculum.js';
import {MOUNTAIN_PASS_DISTRICT,MOUNTAIN_PASS_STUDIES,MOUNTAIN_PASS_WORDS} from './mountainPassCurriculum.js';

// Reuse every existing district/study word once. No new Arabic definition or model.
export const MOUNTAIN_SCHOLAR_DISTRICTS=[MOUNTAIN_ARRIVAL_DISTRICT,MOUNTAIN_HEALER_DISTRICT,MOUNTAIN_HEARTH_DISTRICT,MOUNTAIN_WEATHER_DISTRICT,MOUNTAIN_SHELTER_DISTRICT,MOUNTAIN_PASS_DISTRICT];
export const MOUNTAIN_SCHOLAR_STUDIES=[MOUNTAIN_ARRIVAL_STUDIES,MOUNTAIN_HEALER_STUDIES,MOUNTAIN_HEARTH_STUDIES,MOUNTAIN_WEATHER_STUDIES,MOUNTAIN_SHELTER_STUDIES,MOUNTAIN_PASS_STUDIES];
export const MOUNTAIN_SCHOLAR_CORE_WORDS=[...new Set(MOUNTAIN_SCHOLAR_DISTRICTS.flatMap(d=>d.words))];
export const MOUNTAIN_SCHOLAR_INTRODUCED_WORDS=[...new Set([MOUNTAIN_ARRIVAL_WORDS,MOUNTAIN_HEALER_WORDS,MOUNTAIN_HEARTH_WORDS,MOUNTAIN_WEATHER_WORDS,MOUNTAIN_SHELTER_WORDS,MOUNTAIN_PASS_WORDS].flatMap(w=>Object.keys(w)))];
export const MOUNTAIN_SCHOLAR_WORDS=[...new Set(MOUNTAIN_SCHOLAR_DISTRICTS.flatMap(d=>d.words).concat(MOUNTAIN_SCHOLAR_STUDIES.flatMap(s=>Object.values(s).flatMap(v=>v.words))))];
const districtKeys=['arrival','healer','hearth','weather','shelter','departure'];
// Every mandatory master word has a current core or contextual study home, not an optional recap gate.
export const MOUNTAIN_SCHOLAR_WORD_ALLOCATION=Object.fromEntries(MOUNTAIN_SCHOLAR_WORDS.map(id=>[id,{introducedInMountain:MOUNTAIN_SCHOLAR_INTRODUCED_WORDS.includes(id),coreDistricts:districtKeys.filter((_,i)=>MOUNTAIN_SCHOLAR_DISTRICTS[i].words.includes(id)),studyPlaces:MOUNTAIN_SCHOLAR_STUDIES.flatMap(s=>Object.entries(s).filter(([,v])=>v.words.includes(id)).map(([map,v])=>({map,purpose:v.purpose})))}]));
export const MOUNTAIN_SCHOLAR_FACTS=['mountainArrivalPassed','mountainHealerPassed','mountainHearthPassed','mountainWeatherPassed','mountainShelterPassed','mountainPassPassed'];
export const MOUNTAIN_SCHOLAR_PREVIOUS_PAGES=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp'];
export const MOUNTAIN_SCHOLAR_WORLD='mountain_village';
export const MOUNTAIN_SCHOLAR_TRIAL={words:MOUNTAIN_SCHOLAR_WORDS,strong:.97,fact:'mountainMasterPassed',requires:MOUNTAIN_SCHOLAR_FACTS,gate:'mountainPassPassed',title:'Adila’s Mountain scholar challenge',label:'Mountain scholar',storyMessage:'Pass all six Mountain district trials and keep all five earlier manuscript pages before this world challenge.',after:'The Mountain scholar challenge is passed. Collect the sixth manuscript page from Adila’s supported folio. Return to the Mountain people and their work whenever you like.'};
