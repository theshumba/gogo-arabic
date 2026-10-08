import {MARKET_ARRIVAL_DISTRICT} from './marketArrivalCurriculum.js';
import {PROVISIONS_DISTRICT} from './provisionsCurriculum.js';
import {MAKERS_DISTRICT} from './makersCurriculum.js';
import {EXCHANGE_DISTRICT} from './exchangeCurriculum.js';
import {EVENING_DISTRICT} from './eveningCurriculum.js';
import {COUNCIL_DISTRICT,COUNCIL_REGIONAL_STUDY} from './councilCurriculum.js';
// Authored bank only. Register the scholar after the Council and its six contextual studies are playable.
export const MARKET_WORLD_DISTRICTS=[MARKET_ARRIVAL_DISTRICT,PROVISIONS_DISTRICT,MAKERS_DISTRICT,EXCHANGE_DISTRICT,EVENING_DISTRICT,COUNCIL_DISTRICT];
export const MARKET_WORLD_WORDS=[...new Set(MARKET_WORLD_DISTRICTS.flatMap(d=>d.words).concat(Object.values(COUNCIL_REGIONAL_STUDY).flatMap(s=>s.words)))];
export const MARKET_WORLD_FACTS=['marketArrivalPassed','provisionsPassed','makersPassed','exchangePassed','eveningPassed','councilPassed'];
