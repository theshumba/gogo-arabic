import {POST_STORY_HOME} from './postStoryHomeCompletePreviewPlaces.js';
import * as baghdadPlaces from './baghdadPlaces.js';
import {baghdadPlacementInputs} from './baghdadIntegration.js';
import * as cordobaPlaces from './cordobaPlaces.js';
import {cordobaPlacementInputs} from './cordobaIntegration.js';
import * as timbuktuPlaces from './timbuktuPlaces.js';
import {timbuktuPlacementInputs} from './timbuktuIntegration.js';
import * as damascusPlaces from './damascusPlaces.js';
import {damascusPlacementInputs} from './damascusIntegration.js';
import {DAMASCUS_WORD_ART} from './damascusTeaching.js';
import * as cairoPlaces from './cairoPlaces.js';
import {cairoPlacementInputs} from './cairoIntegration.js';
import {CAIRO_WORD_ART} from './cairoTeaching.js';
import * as fezPlaces from './fezPlaces.js';
import {fezPlacementInputs} from './fezIntegration.js';
import {FEZ_WORD_ART} from './fezTeaching.js';
import * as samarkandPlaces from './samarkandPlaces.js';
import {samarkandPlacementInputs} from './samarkandIntegration.js';
import {SAMARKAND_WORD_ART} from './samarkandTeaching.js';
import * as granadaPlaces from './granadaPlaces.js';
import {granadaPlacementInputs} from './granadaIntegration.js';
import {GRANADA_WORD_ART} from './granadaTeaching.js';
import * as starOasisPlaces from './starOasisPlaces.js';
import {starOasisPlacementInputs} from './starOasisIntegration.js';
import {STAR_OASIS_WORD_ART} from './starOasisTeaching.js';
import * as mountainOfWordsPlaces from './mountainOfWordsPlaces.js';
import {mountainOfWordsPlacementInputs} from './mountainOfWordsIntegration.js';
import {MOUNTAIN_OF_WORDS_WORD_ART} from './mountainOfWordsTeaching.js';
import * as seaOfInkPlaces from './seaOfInkPlaces.js';
import {seaOfInkPlacementInputs} from './seaOfInkIntegration.js';
import {SEA_OF_INK_WORD_ART} from './seaOfInkCurriculum.js';
import * as forestOfTalesPlaces from './forestOfTalesPlaces.js';
import {forestOfTalesPlacementInputs} from './forestOfTalesIntegration.js';
import {FOREST_OF_TALES_WORD_ART} from './forestOfTalesTeaching.js';
import * as desertOfSilencePlaces from './desertOfSilencePlaces.js';
import {desertOfSilencePlacementInputs} from './desertOfSilenceIntegration.js';
import {DESERT_OF_SILENCE_WORD_ART} from './desertOfSilenceTeaching.js';
import * as merchantsIslandPlaces from './merchantsIslandPlaces.js';
import {merchantsIslandPlacementInputs} from './merchantsIslandIntegration.js';
import {MERCHANTS_ISLAND_HELD_ART} from './merchantsIslandCarry.js';
import * as fortressOfMemoryPlaces from './fortressOfMemoryPlaces.js';
import {fortressOfMemoryPlacementInputs} from './fortressOfMemoryIntegration.js';
import * as gardenOfHarmonyPlaces from './gardenOfHarmonyPlaces.js';
import {GARDEN_OF_HARMONY_ART} from './gardenOfHarmonyArt.js';
import {seaOfInkConnectedSpaces} from './seaOfInkIntegration.js';
export const POST_STORY_DESTINATIONS=[{key:'baghdad',id:'baghdad',label:"Baghdad",...baghdadPlacementInputs(),arrival:baghdadPlaces.BAGHDAD_ARRIVAL},
{key:'cordoba',id:'cordoba',label:"Córdoba",...cordobaPlacementInputs(),arrival:cordobaPlaces.CORDOBA_ARRIVAL},
{key:'timbuktu',id:'timbuktu',label:"Timbuktu",...timbuktuPlacementInputs(),arrival:timbuktuPlaces.TIMBUKTU_ARRIVAL},
{key:'damascus',id:'damascus',label:"Damascus",...damascusPlacementInputs(),assets:{...damascusPlacementInputs().assets,...DAMASCUS_WORD_ART},arrival:damascusPlaces.DAMASCUS_ARRIVAL},
{key:'cairo',id:'cairo',label:"Cairo",...cairoPlacementInputs(),assets:{...cairoPlacementInputs().assets,...CAIRO_WORD_ART},arrival:cairoPlaces.CAIRO_ARRIVAL},
{key:'fez',id:'fez',label:"Fez",...fezPlacementInputs(),assets:{...fezPlacementInputs().assets,...FEZ_WORD_ART},arrival:fezPlaces.FEZ_ARRIVAL},
{key:'samarkand',id:'samarkand',label:"Samarkand",...samarkandPlacementInputs(),assets:{...samarkandPlacementInputs().assets,...SAMARKAND_WORD_ART},arrival:samarkandPlaces.SAMARKAND_ARRIVAL},
{key:'granada',id:'granada',label:"Granada",...granadaPlacementInputs(),assets:{...granadaPlacementInputs().assets,...GRANADA_WORD_ART},arrival:granadaPlaces.GRANADA_ARRIVAL},
{key:'starOasis',id:'star_oasis',label:"Star Oasis",...starOasisPlacementInputs(),assets:{...starOasisPlacementInputs().assets,...STAR_OASIS_WORD_ART},arrival:starOasisPlaces.STAR_OASIS_ARRIVAL},
{key:'mountainOfWords',id:'mountain_of_words',label:"Mountain of Words",...mountainOfWordsPlacementInputs(),assets:{...mountainOfWordsPlacementInputs().assets,...MOUNTAIN_OF_WORDS_WORD_ART},arrival:mountainOfWordsPlaces.MOUNTAIN_OF_WORDS_ARRIVAL},
{key:'seaOfInk',id:'sea_of_ink',label:"Sea of Ink",...seaOfInkPlacementInputs(),assets:{...seaOfInkPlacementInputs().assets,...SEA_OF_INK_WORD_ART},arrival:seaOfInkPlaces.SEA_OF_INK_ARRIVAL},
{key:'forestOfTales',id:'forest_of_tales',label:"Forest of Tales",...forestOfTalesPlacementInputs(),assets:{...forestOfTalesPlacementInputs().assets,...FOREST_OF_TALES_WORD_ART},arrival:forestOfTalesPlaces.FOREST_OF_TALES_ARRIVAL},
{key:'desertOfSilence',id:'desert_of_silence',label:"Desert of Silence",...desertOfSilencePlacementInputs(),assets:{...desertOfSilencePlacementInputs().assets,...DESERT_OF_SILENCE_WORD_ART},arrival:desertOfSilencePlaces.DESERT_OF_SILENCE_ARRIVAL},
{key:'merchantsIsland',id:'merchants_island',label:"Merchants' Island",...merchantsIslandPlacementInputs(),assets:{...merchantsIslandPlacementInputs().assets,...MERCHANTS_ISLAND_HELD_ART},arrival:merchantsIslandPlaces.MERCHANTS_ISLAND_ARRIVAL},
{key:'fortressOfMemory',id:'fortress_of_secrets',label:"Fortress of Secrets",...fortressOfMemoryPlacementInputs(),arrival:fortressOfMemoryPlaces.FORTRESS_OF_MEMORY_ARRIVAL},
{key:'gardenOfHarmony',id:'garden_of_spirits',label:"Garden of Remembered Stories",ids:gardenOfHarmonyPlaces.GARDEN_OF_HARMONY_IDS,cast:gardenOfHarmonyPlaces.GARDEN_OF_HARMONY_CAST,spaces:gardenOfHarmonyPlaces.GARDEN_OF_HARMONY_SPACES,assets:GARDEN_OF_HARMONY_ART,arrival:gardenOfHarmonyPlaces.GARDEN_OF_HARMONY_ARRIVAL},POST_STORY_HOME];
export const postStoryDestination=map=>POST_STORY_DESTINATIONS.find(d=>Object.hasOwn(d.ids,map))||null;
export const POST_STORY_ASSETS=Object.assign({},...POST_STORY_DESTINATIONS.map(d=>d.assets));
export function postStoryPlacementInputs(actualEndingSpaces){
 if(!actualEndingSpaces?.palaceEndingRoom)throw Error('The ordinary registered ending space is required');
 const spaces=Object.assign({},...POST_STORY_DESTINATIONS.map(d=>d.spaces));
 const sea=seaOfInkConnectedSpaces(actualEndingSpaces);
 Object.assign(spaces,Object.fromEntries(Object.entries(sea).filter(([id])=>id==='palaceEndingRoom'||seaOfInkPlaces.SEA_OF_INK_IDS[id])));
 return {spaces,ids:Object.assign({},...POST_STORY_DESTINATIONS.map(d=>d.ids)),cast:POST_STORY_DESTINATIONS.flatMap(d=>d.cast),assets:POST_STORY_ASSETS};
}
