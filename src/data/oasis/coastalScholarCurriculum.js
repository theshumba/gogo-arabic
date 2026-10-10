import {COASTAL_ARRIVAL_DISTRICT,COASTAL_ARRIVAL_STUDIES,COASTAL_ARRIVAL_WORDS} from './coastalArrivalCurriculum.js';
import {COASTAL_BOATYARD_DISTRICT,COASTAL_BOATYARD_STUDIES,COASTAL_BOATYARD_WORDS} from './coastalBoatyardCurriculum.js';
import {COASTAL_TRAVEL_DISTRICT,COASTAL_TRAVEL_STUDIES,COASTAL_TRAVEL_WORDS} from './coastalTravelCurriculum.js';
import {COASTAL_ISLETS_DISTRICT,COASTAL_ISLETS_STUDIES,COASTAL_ISLETS_WORDS} from './coastalIsletsCurriculum.js';
import {COASTAL_DELIVERIES_DISTRICT,COASTAL_DELIVERIES_STUDIES,COASTAL_DELIVERIES_WORDS} from './coastalDeliveriesCurriculum.js';
import {COASTAL_VOYAGE_DISTRICT,COASTAL_VOYAGE_STUDIES,COASTAL_VOYAGE_WORDS} from './coastalVoyageCurriculum.js';
export const COASTAL_SCHOLAR_WORLD='coastal_port';
export const COASTAL_SCHOLAR_PREVIOUS_PAGES=['oasis_village','ancient_library','desert_marketplace','farmland','bedouin_camp','mountain_village'];
export const COASTAL_SCHOLAR_DISTRICT_KEYS=['coastalArrival','coastalBoatyard','coastalTravel','coastalIslets','coastalDeliveries','coastalVoyage'];
export const COASTAL_SCHOLAR_FACTS=COASTAL_SCHOLAR_DISTRICT_KEYS.map(id=>id+'Passed');
export const COASTAL_SCHOLAR_DISTRICTS=[COASTAL_ARRIVAL_DISTRICT,COASTAL_BOATYARD_DISTRICT,COASTAL_TRAVEL_DISTRICT,COASTAL_ISLETS_DISTRICT,COASTAL_DELIVERIES_DISTRICT,COASTAL_VOYAGE_DISTRICT];
export const COASTAL_SCHOLAR_STUDIES=[COASTAL_ARRIVAL_STUDIES,COASTAL_BOATYARD_STUDIES,COASTAL_TRAVEL_STUDIES,COASTAL_ISLETS_STUDIES,COASTAL_DELIVERIES_STUDIES,COASTAL_VOYAGE_STUDIES];
export const COASTAL_SCHOLAR_INTRODUCED_WORDS=[...new Set([COASTAL_ARRIVAL_WORDS,COASTAL_BOATYARD_WORDS,COASTAL_TRAVEL_WORDS,COASTAL_ISLETS_WORDS,COASTAL_DELIVERIES_WORDS,COASTAL_VOYAGE_WORDS].flatMap(w=>Object.keys(w)))];
export const COASTAL_SCHOLAR_CORE_WORDS=[...new Set(COASTAL_SCHOLAR_DISTRICTS.flatMap(d=>d.words))];
// Exact regional introductions plus the six districts' canonical familiar study words. No new or recap-only definitions.
export const COASTAL_SCHOLAR_WORDS=[...new Set(COASTAL_SCHOLAR_INTRODUCED_WORDS.concat(COASTAL_SCHOLAR_CORE_WORDS,COASTAL_SCHOLAR_STUDIES.flatMap(s=>Object.values(s).flatMap(v=>v.words))))];
export const COASTAL_SCHOLAR_WORD_ALLOCATION=Object.fromEntries(COASTAL_SCHOLAR_WORDS.map(id=>[id,{introducedInCoastal:COASTAL_SCHOLAR_INTRODUCED_WORDS.includes(id),coreDistricts:COASTAL_SCHOLAR_DISTRICT_KEYS.filter((_,i)=>COASTAL_SCHOLAR_DISTRICTS[i].words.includes(id)),studyPlaces:COASTAL_SCHOLAR_STUDIES.flatMap(s=>Object.entries(s).filter(([,v])=>v.words.includes(id)).map(([map,v])=>({map,purpose:v.purpose})))}]));
export const COASTAL_SCHOLAR_TRIAL={words:COASTAL_SCHOLAR_WORDS,strong:.97,fact:'coastalMasterPassed',requires:COASTAL_SCHOLAR_FACTS,gate:'coastalVoyagePassed',title:'Maryam’s Coastal scholar challenge',label:'Coastal scholar',storyMessage:'Complete all six genuine Coastal stories and perfect district trials, retain the six earlier pages and independently recall the exact regional bank in its taught modalities.',after:'The Coastal scholar challenge is passed. Visit the separate supported folio for the seventh manuscript page.'};
