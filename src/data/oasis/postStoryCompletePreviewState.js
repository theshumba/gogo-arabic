import {continuingLifeAvailable} from './continuingLife.js';
import * as baghdadState from './baghdad.js';
import * as baghdadDemo from './baghdadDemo.js';
import {baghdadPlacementInputs} from './baghdadIntegration.js';
import {projectBaghdadMap} from './baghdadProjection.js';
import {baghdadAvailable} from './baghdad.js';
import {canonicalBaghdadCommand} from './baghdadCommands.js';
import * as cordobaState from './cordoba.js';
import * as cordobaDemo from './cordobaDemo.js';
import {cordobaPlacementInputs} from './cordobaIntegration.js';
import {projectCordobaMap} from './cordobaProjection.js';
import {cordobaAvailable} from './cordoba.js';
import {canonicalCordobaPlayerCommand} from './cordobaPlayerCommands.js';
import * as timbuktuState from './timbuktu.js';
import * as timbuktuDemo from './timbuktuDemo.js';
import {timbuktuPlacementInputs} from './timbuktuIntegration.js';
import {projectTimbuktuMap} from './timbuktuProjection.js';
import {timbuktuAvailable} from './timbuktu.js';
import {canonicalTimbuktuPlayerCommand} from './timbuktuPlayerCommands.js';
import * as damascusState from './damascus.js';
import * as damascusDemo from './damascusDemo.js';
import {damascusPlacementInputs} from './damascusIntegration.js';
import {projectDamascusMap} from './damascusProjection.js';
import {damascusAvailable} from './damascus.js';
import {canonicalDamascusPlayerCommand} from './damascusPlayerCommands.js';
import * as cairoState from './cairo.js';
import * as cairoDemo from './cairoDemo.js';
import {cairoPlacementInputs} from './cairoIntegration.js';
import {projectCairoMap} from './cairoProjection.js';
import {cairoAvailable} from './cairo.js';
import {canonicalCairoPlayerCommand} from './cairoPlayerCommands.js';
import * as fezState from './fez.js';
import * as fezDemo from './fezDemo.js';
import {fezPlacementInputs} from './fezIntegration.js';
import {projectFezMap} from './fezProjection.js';
import {fezAvailable} from './fez.js';
import {canonicalFezPlayerCommand} from './fezPlayerCommands.js';
import * as samarkandState from './samarkand.js';
import * as samarkandDemo from './samarkandDemo.js';
import {samarkandPlacementInputs} from './samarkandIntegration.js';
import {projectSamarkandMap} from './samarkandProjection.js';
import {samarkandAvailable} from './samarkand.js';
import {canonicalSamarkandPlayerCommand} from './samarkandPlayerCommands.js';
import * as granadaState from './granada.js';
import * as granadaDemo from './granadaDemo.js';
import {granadaPlacementInputs} from './granadaIntegration.js';
import {projectGranadaMap} from './granadaProjection.js';
import {granadaAvailable} from './granada.js';
import {canonicalGranadaPlayerCommand} from './granadaPlayerCommands.js';
import * as starOasisState from './starOasis.js';
import * as starOasisDemo from './starOasisDemo.js';
import {starOasisPlacementInputs} from './starOasisIntegration.js';
import {projectStarOasisMap} from './starOasisProjection.js';
import {starOasisAvailable} from './starOasis.js';
import {canonicalStarOasisPlayerCommand} from './starOasisPlayerCommands.js';
import * as mountainOfWordsState from './mountainOfWords.js';
import * as mountainOfWordsDemo from './mountainOfWordsDemo.js';
import {mountainOfWordsPlacementInputs} from './mountainOfWordsIntegration.js';
import {projectMountainOfWordsMap} from './mountainOfWordsProjection.js';
import {mountainOfWordsAvailable} from './mountainOfWords.js';
import {canonicalMountainOfWordsPlayerCommand} from './mountainOfWordsPlayerCommands.js';
import * as forestOfTalesState from './forestOfTales.js';
import * as forestOfTalesDemo from './forestOfTalesDemo.js';
import {forestOfTalesPlacementInputs} from './forestOfTalesIntegration.js';
import {projectForestOfTalesMap} from './forestOfTalesProjection.js';
import {forestOfTalesAvailable} from './forestOfTales.js';
import {canonicalForestOfTalesPlayerCommand} from './forestOfTalesPlayerCommands.js';
import * as desertOfSilenceState from './desertOfSilence.js';
import * as desertOfSilenceDemo from './desertOfSilenceDemo.js';
import {desertOfSilencePlacementInputs} from './desertOfSilenceIntegration.js';
import {projectDesertOfSilenceMap} from './desertOfSilenceProjection.js';
import {desertOfSilenceAvailable} from './desertOfSilence.js';
import {canonicalDesertOfSilencePlayerCommand} from './desertOfSilencePlayerCommands.js';
import * as merchantsIslandState from './merchantsIsland.js';
import * as merchantsIslandDemo from './merchantsIslandDemo.js';
import {merchantsIslandPlacementInputs} from './merchantsIslandIntegration.js';
import {projectMerchantsIslandMap} from './merchantsIslandProjection.js';
import {merchantsIslandAvailable} from './merchantsIsland.js';
import {canonicalMerchantsIslandPlayerCommand} from './merchantsIslandPlayerCommands.js';
import * as fortressOfMemoryState from './fortressOfMemory.js';
import * as fortressOfMemoryDemo from './fortressOfMemoryDemo.js';
import {fortressOfMemoryPlacementInputs} from './fortressOfMemoryIntegration.js';
import {projectFortressOfMemoryMap} from './fortressOfMemoryProjection.js';
import {fortressOfMemoryAvailable} from './fortressOfMemory.js';
import {canonicalFortressOfMemoryPlayerCommand} from './fortressOfMemoryPlayerCommands.js';
import {freshSeaOfInk,validateSeaOfInk,seaOfInkAvailable} from './seaOfInk.js';
import {projectSeaOfInkMap} from './seaOfInkProjection.js';
import {freshGardenOfHarmony,validateGardenOfHarmony} from './gardenOfHarmonyState.js';
import {gardenOfHarmonyAvailable} from './gardenOfHarmonyPreflight.js';
export const POST_STORY_LEAVES=[{key:'baghdad',fresh:baghdadState.freshBaghdad,validate:baghdadState.validateBaghdad,apply:baghdadState.applyBaghdadEvent,available:baghdadAvailable,canonical:(root,e,demo,p)=>e.type==='skip'?baghdadDemo.canonicalBaghdadDemoSkip(root,e,demo):canonicalBaghdadCommand(root,e,demo),skip:baghdadDemo.skipBaghdadStep,preset:baghdadDemo.baghdadDemoMoment,pose:baghdadDemo.baghdadDemoPose,phases:baghdadState.BAGHDAD_PHASES,variants:baghdadState.BAGHDAD_VARIANTS,project:projectBaghdadMap},
{key:'cordoba',fresh:cordobaState.freshCordoba,validate:cordobaState.validateCordoba,apply:cordobaState.applyCordobaEvent,available:cordobaAvailable,canonical:canonicalCordobaPlayerCommand,skip:cordobaDemo.skipCordobaStep,preset:cordobaDemo.cordobaDemoMoment,pose:cordobaDemo.cordobaDemoPose,phases:cordobaState.CORDOBA_PHASES,variants:cordobaState.CORDOBA_VARIANTS,project:projectCordobaMap},
{key:'timbuktu',fresh:timbuktuState.freshTimbuktu,validate:timbuktuState.validateTimbuktu,apply:timbuktuState.applyTimbuktuEvent,available:timbuktuAvailable,canonical:canonicalTimbuktuPlayerCommand,skip:timbuktuDemo.skipTimbuktuStep,preset:timbuktuDemo.timbuktuDemoMoment,pose:timbuktuDemo.timbuktuDemoPose,phases:timbuktuState.TIMBUKTU_PHASES,variants:timbuktuState.TIMBUKTU_VARIANTS,project:projectTimbuktuMap},
{key:'damascus',fresh:damascusState.freshDamascus,validate:damascusState.validateDamascus,apply:damascusState.applyDamascusEvent,available:damascusAvailable,canonical:canonicalDamascusPlayerCommand,skip:damascusDemo.skipDamascusStep,preset:damascusDemo.damascusDemoMoment,pose:damascusDemo.damascusDemoPose,phases:damascusState.DAMASCUS_PHASES,variants:damascusState.DAMASCUS_VARIANTS,project:projectDamascusMap},
{key:'cairo',fresh:cairoState.freshCairo,validate:cairoState.validateCairo,apply:cairoState.applyCairoEvent,available:cairoAvailable,canonical:canonicalCairoPlayerCommand,skip:cairoDemo.skipCairoStep,preset:cairoDemo.cairoDemoMoment,pose:cairoDemo.cairoDemoPose,phases:cairoState.CAIRO_PHASES,variants:cairoState.CAIRO_VARIANTS,project:projectCairoMap},
{key:'fez',fresh:fezState.freshFez,validate:fezState.validateFez,apply:fezState.applyFezEvent,available:fezAvailable,canonical:canonicalFezPlayerCommand,skip:fezDemo.skipFezStep,preset:fezDemo.fezDemoMoment,pose:fezDemo.fezDemoPose,phases:fezState.FEZ_PHASES,variants:fezState.FEZ_VARIANTS,project:projectFezMap},
{key:'samarkand',fresh:samarkandState.freshSamarkand,validate:samarkandState.validateSamarkand,apply:samarkandState.applySamarkandEvent,available:samarkandAvailable,canonical:canonicalSamarkandPlayerCommand,skip:samarkandDemo.skipSamarkandStep,preset:samarkandDemo.samarkandDemoMoment,pose:samarkandDemo.samarkandDemoPose,phases:samarkandState.SAMARKAND_PHASES,variants:samarkandState.SAMARKAND_VARIANTS,project:projectSamarkandMap},
{key:'granada',fresh:granadaState.freshGranada,validate:granadaState.validateGranada,apply:granadaState.applyGranadaEvent,available:granadaAvailable,canonical:canonicalGranadaPlayerCommand,skip:granadaDemo.skipGranadaStep,preset:granadaDemo.granadaDemoMoment,pose:granadaDemo.granadaDemoPose,phases:granadaState.GRANADA_PHASES,variants:granadaState.GRANADA_VARIANTS,project:projectGranadaMap},
{key:'starOasis',fresh:starOasisState.freshStarOasis,validate:starOasisState.validateStarOasis,apply:starOasisState.applyStarOasisEvent,available:starOasisAvailable,canonical:canonicalStarOasisPlayerCommand,skip:starOasisDemo.skipStarOasisStep,preset:starOasisDemo.starOasisDemoMoment,pose:starOasisDemo.starOasisDemoPose,phases:starOasisState.STAR_OASIS_PHASES,variants:starOasisState.STAR_OASIS_VARIANTS,project:projectStarOasisMap},
{key:'mountainOfWords',fresh:mountainOfWordsState.freshMountainOfWords,validate:mountainOfWordsState.validateMountainOfWords,apply:mountainOfWordsState.applyMountainOfWordsEvent,available:mountainOfWordsAvailable,canonical:canonicalMountainOfWordsPlayerCommand,skip:mountainOfWordsDemo.skipMountainOfWordsStep,preset:mountainOfWordsDemo.mountainOfWordsDemoMoment,pose:mountainOfWordsDemo.mountainOfWordsDemoPose,phases:mountainOfWordsState.MOUNTAIN_OF_WORDS_PHASES,variants:mountainOfWordsState.MOUNTAIN_OF_WORDS_VARIANTS,project:projectMountainOfWordsMap},
{key:'forestOfTales',fresh:forestOfTalesState.freshForestOfTales,validate:forestOfTalesState.validateForestOfTales,apply:forestOfTalesState.applyForestOfTalesEvent,available:forestOfTalesAvailable,canonical:canonicalForestOfTalesPlayerCommand,skip:forestOfTalesDemo.skipForestOfTalesStep,preset:forestOfTalesDemo.forestOfTalesDemoMoment,pose:forestOfTalesDemo.forestOfTalesDemoPose,phases:forestOfTalesState.FOREST_OF_TALES_PHASES,variants:forestOfTalesState.FOREST_OF_TALES_VARIANTS,project:projectForestOfTalesMap},
{key:'desertOfSilence',fresh:desertOfSilenceState.freshDesertOfSilence,validate:desertOfSilenceState.validateDesertOfSilence,apply:desertOfSilenceState.applyDesertOfSilenceEvent,available:desertOfSilenceAvailable,canonical:canonicalDesertOfSilencePlayerCommand,skip:desertOfSilenceDemo.skipDesertOfSilenceStep,preset:desertOfSilenceDemo.desertOfSilenceDemoMoment,pose:desertOfSilenceDemo.desertOfSilenceDemoPose,phases:desertOfSilenceState.DESERT_OF_SILENCE_PHASES,variants:desertOfSilenceState.DESERT_OF_SILENCE_VARIANTS,project:projectDesertOfSilenceMap},
{key:'merchantsIsland',fresh:merchantsIslandState.freshMerchantsIsland,validate:merchantsIslandState.validateMerchantsIsland,apply:merchantsIslandState.applyMerchantsIslandEvent,available:merchantsIslandAvailable,canonical:canonicalMerchantsIslandPlayerCommand,skip:merchantsIslandDemo.skipMerchantsIslandStep,preset:merchantsIslandDemo.merchantsIslandDemoMoment,pose:merchantsIslandDemo.merchantsIslandDemoPose,phases:merchantsIslandState.MERCHANTS_ISLAND_PHASES,variants:merchantsIslandState.MERCHANTS_ISLAND_VARIANTS,project:projectMerchantsIslandMap},
{key:'fortressOfMemory',fresh:fortressOfMemoryState.freshFortressOfMemory,validate:fortressOfMemoryState.validateFortressOfMemory,apply:fortressOfMemoryState.applyFortressOfMemoryEvent,available:fortressOfMemoryAvailable,canonical:canonicalFortressOfMemoryPlayerCommand,skip:fortressOfMemoryDemo.skipFortressOfMemoryStep,preset:fortressOfMemoryDemo.fortressOfMemoryDemoMoment,pose:fortressOfMemoryDemo.fortressOfMemoryDemoPose,phases:fortressOfMemoryState.FORTRESS_OF_MEMORY_PHASES,variants:fortressOfMemoryState.FORTRESS_OF_MEMORY_VARIANTS,project:projectFortressOfMemoryMap}];
export const postStoryLeaf=key=>POST_STORY_LEAVES.find(d=>d.key===key)||null;
export const freshPostStoryJourney=()=>({...Object.fromEntries(POST_STORY_LEAVES.map(d=>[d.key,d.fresh()])),seaOfInk:freshSeaOfInk()});
export const validatePostStoryJourney=(journey,{demo=false}={})=>({...Object.fromEntries(POST_STORY_LEAVES.map(d=>[d.key,d.validate(journey[d.key],{demo})])),seaOfInk:validateSeaOfInk(journey.seaOfInk,{demo})});
export function postStoryAllowed(root,key,demo=false){if(key==='continuingLife')return continuingLifeAvailable(root,demo);if(key==='seaOfInk')return seaOfInkAvailable(root,demo);if(key==='gardenOfHarmony')return gardenOfHarmonyAvailable(root,{demo});return postStoryLeaf(key)?.available(root,demo)===true;}
export function postStoryProjectMap(map,journey){const inputs={baghdad:baghdadPlacementInputs,cordoba:cordobaPlacementInputs,timbuktu:timbuktuPlacementInputs,damascus:damascusPlacementInputs,cairo:cairoPlacementInputs,fez:fezPlacementInputs,samarkand:samarkandPlacementInputs,granada:granadaPlacementInputs,starOasis:starOasisPlacementInputs,mountainOfWords:mountainOfWordsPlacementInputs,forestOfTales:forestOfTalesPlacementInputs,desertOfSilence:desertOfSilencePlacementInputs,merchantsIsland:merchantsIslandPlacementInputs,fortressOfMemory:fortressOfMemoryPlacementInputs};const d=POST_STORY_LEAVES.find(d=>Object.hasOwn(inputs[d.key]().ids,map?.id));return d?d.project(map,journey[d.key]):map;}
export {freshGardenOfHarmony,validateGardenOfHarmony,projectSeaOfInkMap};
