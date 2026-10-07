import {LIBRARY_ENTRANCE_DISTRICT} from './libraryEntranceCurriculum.js';
import {BINDERS_DISTRICT} from './bindersCurriculum.js';
import {CATALOGUE_DISTRICT} from './catalogueCurriculum.js';
import {SCRIPT_DISTRICT} from './scriptSchoolCurriculum.js';
import {OBSERVATORY_DISTRICT} from './observatoryCurriculum.js';
import {ARCHIVES_DISTRICT,ARCHIVES_REGIONAL_STUDY} from './archivesCurriculum.js';
export const LIBRARY_WORLD_WORDS=[...new Set([LIBRARY_ENTRANCE_DISTRICT,BINDERS_DISTRICT,CATALOGUE_DISTRICT,SCRIPT_DISTRICT,OBSERVATORY_DISTRICT,ARCHIVES_DISTRICT].flatMap(d=>d.words).concat(Object.values(ARCHIVES_REGIONAL_STUDY).flatMap(s=>s.words)))];
export const LIBRARY_WORLD_FACTS=['libraryEntrancePassed','bindersPassed','cataloguePassed','scriptPassed','observatoryPassed','archivesPassed'];
