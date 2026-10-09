import {OASIS_WORDS} from '../src/data/oasis/roadCurriculum.js';
import {LIBRARY_WORDS} from '../src/data/oasis/libraryEntranceCurriculum.js';
import {BINDERS_WORDS} from '../src/data/oasis/bindersCurriculum.js';
import {CATALOGUE_WORDS} from '../src/data/oasis/catalogueCurriculum.js';
import {SCRIPT_WORDS} from '../src/data/oasis/scriptSchoolCurriculum.js';
import {OBSERVATORY_WORDS} from '../src/data/oasis/observatoryCurriculum.js';
import {ARCHIVES_WORDS} from '../src/data/oasis/archivesCurriculum.js';
import {MARKET_ARRIVAL_WORDS} from '../src/data/oasis/marketArrivalCurriculum.js';
import {PROVISIONS_WORDS} from '../src/data/oasis/provisionsCurriculum.js';
import {MAKERS_WORDS} from '../src/data/oasis/makersCurriculum.js';
import {EXCHANGE_WORDS} from '../src/data/oasis/exchangeCurriculum.js';
import {EVENING_WORDS} from '../src/data/oasis/eveningCurriculum.js';
import {COUNCIL_WORDS} from '../src/data/oasis/councilCurriculum.js';

// These remain explicit starting fixtures, not played earlier-world or language evidence.
// A growing registered bank must never silently teach later Farmland or Camp definitions.
export const preFarmlandFixtureWordIds=Object.keys({...OASIS_WORDS,...LIBRARY_WORDS,...BINDERS_WORDS,...CATALOGUE_WORDS,...SCRIPT_WORDS,...OBSERVATORY_WORDS,...ARCHIVES_WORDS,...MARKET_ARRIVAL_WORDS,...PROVISIONS_WORDS,...MAKERS_WORDS,...EXCHANGE_WORDS,...EVENING_WORDS,...COUNCIL_WORDS});
