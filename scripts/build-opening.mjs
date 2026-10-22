import {COASTAL_ARRIVAL_ART} from '../src/data/oasis/coastalArrivalArt.js';
import {COASTAL_ARRIVAL_WORD_ART} from '../src/data/oasis/coastalArrivalTeaching.js';
import {MOUNTAIN_SCHOLAR_ART} from '../src/data/oasis/mountainScholarPlaces.js';
import {MOUNTAIN_PASS_ART} from '../src/data/oasis/mountainPassPlaces.js';
import {MOUNTAIN_PASS_WORD_ART} from '../src/data/oasis/mountainPassTeaching.js';
import {MOUNTAIN_SHELTER_ART} from '../src/data/oasis/mountainShelterPlaces.js';
import {mountainWeatherStillRecipes} from './mountain-weather-still-recipes.mjs';
import {MOUNTAIN_WEATHER_ART} from '../src/data/oasis/mountainWeatherPlaces.js';
import {mountainHearthStillRecipes} from './mountain-hearth-still-recipes.mjs';
import {MOUNTAIN_HEARTH_ART} from '../src/data/oasis/mountainHearthPlaces.js';
import {mountainHealerStillRecipes} from './mountain-healer-still-recipes.mjs';
import {MOUNTAIN_HEALER_ART} from '../src/data/oasis/mountainHealerPlaces.js';
import {mountainArrivalStillRecipes} from './mountain-arrival-still-recipes.mjs';
import {MOUNTAIN_ARRIVAL_ART} from '../src/data/oasis/mountainArrivalPlaces.js';
import {bedouinDepartureStillRecipes} from './bedouin-departure-still-recipes.mjs';
import {BEDOUIN_DEPARTURE_ART} from '../src/data/oasis/bedouinDeparturePlaces.js';
import {BEDOUIN_STARS_ART} from '../src/data/oasis/bedouinStarsPlaces.js';
import {BEDOUIN_STORIES_ART} from '../src/data/oasis/bedouinStoriesPlaces.js';
import {bedouinStarsStillRecipes} from './bedouin-stars-still-recipes.mjs';
import {bedouinStoriesStillRecipes} from './bedouin-stories-still-recipes.mjs';
import {bedouinWeaversStillRecipes} from './bedouin-weavers-still-recipes.mjs';
import {BEDOUIN_WEAVERS_ART} from '../src/data/oasis/bedouinWeaversPlaces.js';
import {BEDOUIN_HERDS_ART} from '../src/data/oasis/bedouinHerdsPlaces.js';
import {BEDOUIN_WELCOME_ART} from '../src/data/oasis/bedouinWelcomePlaces.js';
import {bedouinHerdsStillRecipes} from './bedouin-herds-still-recipes.mjs';
import {bedouinWelcomeStillRecipes} from './bedouin-welcome-still-recipes.mjs';
import {HARVEST_ART} from '../src/data/oasis/harvestPlaces.js';
import {freshHarvest,applyHarvestEvent,validateHarvest,FARM_HARVEST_CONVERSATIONS} from '../src/data/oasis/harvest.js';
import {FARM_WORKSHOPS_ART,FARM_WORKSHOPS_MAKER_STATIONS} from '../src/data/oasis/farmWorkshopsPlaces.js';
import {freshFarmWorkshops,applyFarmWorkshopsEvent,validateFarmWorkshops} from '../src/data/oasis/farmWorkshops.js';
import {ANIMAL_CARE_WORKER_STATIONS} from '../src/data/oasis/animalCarePlaces.js';
import {ANIMAL_CARE_ART} from '../src/data/oasis/animalCarePlaces.js';
import {freshAnimalCare,applyAnimalCareEvent,validateAnimalCare} from '../src/data/oasis/animalCare.js';
import {ORCHARD_ART} from '../src/data/oasis/orchardPlaces.js';
import {freshOrchard,applyOrchardEvent,validateOrchard} from '../src/data/oasis/orchard.js';
import {freshCanal,applyCanalEvent} from '../src/data/oasis/canalJunction.js';
import {CANAL_ART} from '../src/data/oasis/canalJunctionPlaces.js';
import {freshFarmVillage,applyFarmVillageEvent} from '../src/data/oasis/farmVillage.js';
import {FARM_VILLAGE_ART} from '../src/data/oasis/farmVillagePlaces.js';
import {MARKET_SCHOLAR_ART} from '../src/data/oasis/marketScholarPlaces.js';
import {COUNCIL_ART} from '../src/data/oasis/councilPlaces.js';
import {freshCouncil,applyCouncilEvent} from '../src/data/oasis/council.js';
import {writeOpeningAudioManifest} from './opening-audio-manifest.mjs';
import {EVENING_ART} from '../src/data/oasis/eveningPlaces.js';
import {freshEvening,applyEveningEvent} from '../src/data/oasis/evening.js';
import {EXCHANGE_ART} from '../src/data/oasis/exchangePlaces.js';
import {freshExchange} from '../src/data/oasis/exchange.js';
import {MAKERS_ART} from '../src/data/oasis/makersPlaces.js';
import {freshMakers} from '../src/data/oasis/makers.js';
import {freshProvisions} from '../src/data/oasis/provisions.js';
import {PROVISIONS_ART} from '../src/data/oasis/provisionsPlaces.js';
import {freshMarketArrival} from '../src/data/oasis/marketArrival.js';
import {MARKET_ARRIVAL_ART} from '../src/data/oasis/marketArrivalPlaces.js';
import {ARCHIVES_ART} from '../src/data/oasis/archivesPlaces.js';
import {freshArchives} from '../src/data/oasis/archives.js';
import {OBSERVATORY_ART} from '../src/data/oasis/observatoryPlaces.js';
import {freshObservatory} from '../src/data/oasis/observatory.js';
import {SCRIPT_ART} from '../src/data/oasis/scriptSchoolPlaces.js';
import {freshScriptSchool} from '../src/data/oasis/scriptSchool.js';
import {freshCatalogue} from '../src/data/oasis/catalogue.js';
import { CATALOGUE_ART } from '../src/data/oasis/cataloguePlaces.js';
import { freshBinders } from '../src/data/oasis/binders.js';
import { BINDERS_ART } from '../src/data/oasis/bindersPlaces.js';
import { LIBRARY_ART } from '../src/data/oasis/libraryArrivalPlaces.js';
import { freshCaravan } from '../src/data/oasis/caravan.js';
import { CARAVAN_ART } from '../src/data/oasis/caravanPlaces.js';
import caravanVoices from '../public/assets/opening/audio/caravan-manifest.json' with {type:'json'};
import { freshScholars } from '../src/data/oasis/scholars.js';
import scholarsVoices from '../public/assets/opening/audio/scholars-manifest.json' with {type:'json'};
import { SCHOLARS_ART } from '../src/data/oasis/scholarsPlaces.js';
import soukVoices from '../public/assets/opening/audio/souk-manifest.json' with { type:'json' };
import marketVoices from '../public/assets/opening/audio/souk-market-manifest.json' with {type:'json'};
import { freshSouk } from '../src/data/oasis/souk.js';
import { freshMarket } from '../src/data/oasis/soukMarket.js';
import { SOUK_ART } from '../src/data/oasis/soukPlaces.js';
import fs from 'node:fs/promises';
import { SPRING_ART } from '../src/data/oasis/springPlaces.js';
import { freshSpring } from '../src/data/oasis/spring.js';
import { OPENING_PLACEMENTS } from '../src/data/opening/placements.js';
import { NATIVE_WORDS as WORDS } from '../src/data/oasis/roadCurriculum.js';
import voices from '../experiments/five/shared/audio/manifest.json' with { type: 'json' };
import groveVoices from '../public/assets/opening/audio/grove-manifest.json' with { type: 'json' };
import roadVoices from '../public/assets/opening/audio/road-manifest.json' with { type: 'json' };
import groveReadingVoices from '../public/assets/opening/audio/grove-reading-manifest.json' with { type: 'json' };
import springRouteVoices from '../public/assets/opening/audio/spring-route-manifest.json' with { type: 'json' };
import springVoices from '../public/assets/opening/audio/spring-manifest.json' with { type: 'json' };
import { townAtMinute, performOasisWork } from '../src/data/oasis/life.js';
import { advanceTown } from '../src/game/living/simulation.js';
import { freshGroves } from '../src/data/oasis/journey.js';
import { freshVillageLife } from '../src/data/oasis/villageLife.js';
const root = new URL('../public/assets/opening/', import.meta.url);
const required = new Set([...Object.keys(COASTAL_ARRIVAL_ART),...Object.keys(COASTAL_ARRIVAL_WORD_ART),...Object.keys(MOUNTAIN_SCHOLAR_ART),...Object.keys(MOUNTAIN_PASS_ART),...Object.keys(MOUNTAIN_PASS_WORD_ART),...Object.keys(MOUNTAIN_SHELTER_ART),...Object.keys(MOUNTAIN_WEATHER_ART),...Object.keys(MOUNTAIN_HEARTH_ART),...Object.keys(MOUNTAIN_HEALER_ART),...Object.keys(MOUNTAIN_ARRIVAL_ART),...Object.keys(BEDOUIN_DEPARTURE_ART),...Object.keys(BEDOUIN_STARS_ART),...Object.keys(BEDOUIN_STORIES_ART),...Object.keys(BEDOUIN_WEAVERS_ART),...Object.keys(BEDOUIN_HERDS_ART),...Object.keys(BEDOUIN_WELCOME_ART),...Object.keys(HARVEST_ART),...Object.keys(FARM_WORKSHOPS_ART),...Object.keys(ANIMAL_CARE_ART),...Object.keys(ORCHARD_ART),...Object.keys(CANAL_ART),...Object.keys(FARM_VILLAGE_ART),...Object.keys(MARKET_SCHOLAR_ART),...Object.keys(COUNCIL_ART),...Object.keys(EVENING_ART),...Object.keys(EXCHANGE_ART),...Object.keys(MAKERS_ART),...Object.keys(PROVISIONS_ART),...Object.keys(MARKET_ARRIVAL_ART),...Object.keys(ARCHIVES_ART),...Object.keys(OBSERVATORY_ART),...Object.keys(SCRIPT_ART),...Object.keys(CATALOGUE_ART),'binder-rack-dry','binder-ordered-book','binder-bound-book','binder-reported-book','library-visitor-board-ready','library-visitor-board-done','scholars-folio-page','scholars-folio-empty','scholars-folio-registered','people', 'wall', 'wall-trim', 'floor-wood', 'floor-tile', 'pond9', 'tuft', 'tuft2', 'bread', 'bread-order', 'carried-water', 'dough', 'sluice-open', 'spring-outlet-blue-open', 'souk-honey-order', 'souk-price-4', 'souk-price-5', 'souk-price-8', 'scholars-label-book', 'scholars-label-pen', 'scholars-label-gold','scholars-record-well','scholars-record-market','scholars-record-school','caravan-marker-checked','caravan-route-ready','caravan-plan-water','caravan-plan-rope','caravan-plan-tent','caravan-plan-complete']);
const iconAssets = { acacia: 'acacia', bed: 'bed', bookshelf: 'bookshelf', window: 'window', lamp: 'lamp', wardrobe: 'wardrobe', plant: 'plant', table: 'table', dates: 'dates', waterjar: 'water-bowl', jars: 'jar', door: 'house-blue', house: 'house-blue', well: 'well', palm: 'palm', pond: 'pond9', flowers: 'flower', camel: 'camel-rest', rock: 'rock', oven: 'oven', sacks: 'sack', bread: 'bread', raisins: 'raisins', straw: 'straw', seedling: 'seedling', ring: 'ring', sand: 'sand' };
for (const id of Object.keys({...COASTAL_ARRIVAL_ART,...COASTAL_ARRIVAL_WORD_ART,...MOUNTAIN_SCHOLAR_ART,...MOUNTAIN_PASS_ART,...MOUNTAIN_PASS_WORD_ART,...MOUNTAIN_SHELTER_ART,...MOUNTAIN_WEATHER_ART,...MOUNTAIN_HEARTH_ART,...MOUNTAIN_HEALER_ART,...MOUNTAIN_ARRIVAL_ART,...BEDOUIN_DEPARTURE_ART,...BEDOUIN_STARS_ART,...BEDOUIN_STORIES_ART,...BEDOUIN_WEAVERS_ART,...BEDOUIN_HERDS_ART,...BEDOUIN_WELCOME_ART,...HARVEST_ART,...FARM_WORKSHOPS_ART,...ANIMAL_CARE_ART,...ORCHARD_ART,...CANAL_ART,...FARM_VILLAGE_ART,...SPRING_ART,...SOUK_ART,...SCHOLARS_ART,...CARAVAN_ART,...LIBRARY_ART,...BINDERS_ART,...CATALOGUE_ART,...SCRIPT_ART,...OBSERVATORY_ART,...ARCHIVES_ART,...MARKET_ARRIVAL_ART,...PROVISIONS_ART,...MAKERS_ART,...EXCHANGE_ART,...EVENING_ART,...COUNCIL_ART, ...MARKET_SCHOLAR_ART})) iconAssets[id] = id;
const wordIcons = Object.fromEntries(Object.entries(WORDS).map(([id, word]) => [id, { asset: word.quantity ? `quantity-${word.quantity}` : iconAssets[word.icon], crop: word.icon === 'door' ? [14, 50, 20, 28] : word.icon === 'oven' ? [0, 0, 32, 48] : word.icon === 'scholars-gazelle' ? [0,0,32,32] : null }]));
for (const [id,icon] of Object.entries(wordIcons)) {
  if (!icon.asset) {
    console.warn('Missing native word art for ' + id + ': ' + WORDS[id].icon);
    continue;
  }
  required.add(icon.asset);
}
for (const map of Object.values(OPENING_PLACEMENTS.maps)) for (const sprite of map.sprites) required.add(sprite.asset);
// Production builds use the checked-in media. Art generation is an explicit authoring step.
if (!process.argv.includes('--generate-assets')) {
  console.log('Opening assets: using existing media; no artwork or owner files regenerated.');
} else {
await fs.mkdir(root, { recursive: true });
const generated = new Set([...Object.keys(COASTAL_ARRIVAL_ART),...Object.keys(COASTAL_ARRIVAL_WORD_ART),...Object.keys(MOUNTAIN_SCHOLAR_ART),...Object.keys(MOUNTAIN_PASS_ART),...Object.keys(MOUNTAIN_PASS_WORD_ART),...Object.keys(MOUNTAIN_SHELTER_ART),...Object.keys(MOUNTAIN_WEATHER_ART),...Object.keys(MOUNTAIN_HEARTH_ART),...Object.keys(MOUNTAIN_HEALER_ART),...Object.keys(MOUNTAIN_ARRIVAL_ART),...Object.keys(BEDOUIN_DEPARTURE_ART),...Object.keys(BEDOUIN_STARS_ART),...Object.keys(BEDOUIN_STORIES_ART),...Object.keys(BEDOUIN_WEAVERS_ART),...Object.keys(BEDOUIN_HERDS_ART),...Object.keys(BEDOUIN_WELCOME_ART),...Object.keys(HARVEST_ART),...Object.keys(FARM_WORKSHOPS_ART),...Object.keys(ANIMAL_CARE_ART),...Object.keys(ORCHARD_ART),...Object.keys(CANAL_ART),...Object.keys(FARM_VILLAGE_ART),...Object.keys(MARKET_SCHOLAR_ART),...Object.keys(COUNCIL_ART),...Object.keys(EVENING_ART),...Object.keys(EXCHANGE_ART),...Object.keys(MAKERS_ART),...Object.keys(SPRING_ART),...Object.keys(SOUK_ART),...Object.keys(SCHOLARS_ART),...Object.keys(CARAVAN_ART),...Object.keys(LIBRARY_ART),...Object.keys(BINDERS_ART),...Object.keys(CATALOGUE_ART),...Object.keys(PROVISIONS_ART),...Object.keys(MARKET_ARRIVAL_ART),...Object.keys(ARCHIVES_ART),...Object.keys(OBSERVATORY_ART),...Object.keys(SCRIPT_ART),'counter', 'stairs-up', 'stairs-down', 'doormat', 'carried-water', 'bread-order', 'dough', 'sluice', 'sluice-open', 'oven-cold', 'straw', 'seedling', 'ring', 'journal', 'date-basket', 'sand', ...Array.from({ length: 10 }, (_, i) => `quantity-${i + 1}`)]);
for (const asset of [...required].sort()) {
  if (!generated.has(asset)) await fs.copyFile(new URL(`../experiments/five/v1-pixel/assets/${asset}.png`, import.meta.url), new URL(`${asset}.png`, root));
}
await fs.copyFile(new URL('../experiments/five/v1-pixel/assets/CREDITS.txt', import.meta.url), new URL('CREDITS.txt', root));
await fs.appendFile(new URL('CREDITS.txt',root),'Pass Departure: twenty original native world pieces and thirty-nine contextual word diagrams from scripts/build-mountain-pass-assets.py and scripts/build-mountain-pass-word-art.py; six appended faceless costumes use the existing native adult bodies. Thirty-nine exact-source noun drafts and 106 fully vowelled model drafts retain provenance and pending qualified/native review. 114 installed Majed development clips are new; 31 familiar Weather/Shelter clips retain their earlier bytes without duplicate recordings. No visitor journey, forecast guarantee, historical reconstruction, external reference pixels or human learning outcome is claimed. Native recordings, language review, owner scenes and learner assessment remain pending.\n');
await fs.appendFile(new URL('CREDITS.txt', root), '\nConnected workyard: existing Maryam and Yusuf cast from docs/stills/sprites.py; native Kenmi carried jug; original Go-Go channel, sluice and dough builders.\n');
await fs.appendFile(new URL('CREDITS.txt', root), 'Northern road: existing Kenmi hay-bales.png and fences.png at native size; original Go-Go low ledge derived from the approved first-road still. New straw/nun clips generated locally with macOS Majed, scripts/build-road-audio.mjs; native review and recordings pending.\n');
await fs.appendFile(new URL('CREDITS.txt', root), 'Palm Groves: native first cell of the existing Kenmi picnic-basket.png; small original Go-Go ring, seedling, journal, quantity art and carried-basket grips from scripts/build-opening-assets.py and shared placements. Sixteen new local Majed WAV development clips preserve original plant audio; native review and recordings pending.\n');
await fs.appendFile(new URL('CREDITS.txt', root), 'Groves reading: existing native signposts and painted wall board; eleven newly authored fusha model lines generated locally with Majed. Teacher review and native recordings pending. Grammar facts checked against MSU Elementary Arabic I 5.3; no textbook wording, exercises or media are shipped.\n');
await fs.appendFile(new URL('CREDITS.txt', root), 'Spring: existing Kenmi desert cliff/waterfall, cave tiles, reeds, lily, water stone, duck and frog at native scale; existing original Khadija cast. Shared source placements and generated derived cells retain provenance. Native review and commercial web-use confirmation remain pending.\n');
await fs.appendFile(new URL('CREDITS.txt', root), 'Spring study: native Kenmi fish silhouette with its uniform water background removed, original native cloth samples and position/moon teaching diagrams. Nineteen new local Majed word/letter clips from the approved path and existing vocabulary; qualified language and native recording review pending. No external textbook content is shipped.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Caravan Market: existing native Kenmi furniture and VectoRaith fronts/carts; six original faceless cast variants and 27 native sorting, balance, rack, order and word drawings from scripts/build-market-arrival-assets.py. Original fully vowelled teaching models generated with local Majed; qualified/native and owner review pending. No external lesson media shipped.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Archives: existing native Kenmi furniture and VectoRaith fronts; six original faceless cast rows; 35 original native source, date-edge, cabinet, timeline, seal, folio and word diagrams from scripts/build-archives-assets.py. Forty original teaching models generated locally with macOS Majed. Qualified/native and owner review pending. No historical document, real conservation advice or external lesson media shipped.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Souk: existing native VectoRaith fountain, shop, tavern and banner; Kenmi-derived cleared paving/stalls from docs/mockups; original faceless Zahra, Maryam, Bilal, Abbas, Ibrahim and Rashid cast; small original native loom/forge/working props from scripts/build-souk-assets.py. Original authored word/dialogue clips generated locally with Majed, pending qualified/native review. No external teaching prose, exercises or media bundled.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Souk price cards: four original native 12px cards with 5-by-7 numeral grids, supported honey/cloth/soap and three shared quote-set states. Fifteen original authored price/question/reply models generated locally with Majed, pending qualified/native review. No external lesson content or media bundled.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Scholars’ Quarter: existing native VectoRaith mosque, minaret, houses and bench; original faceless librarian, teacher and apprentice; small original native study props from scripts/build-scholars-assets.py. Original four-pose native gazelle grids use the retained Kenmi horse/camel scale as reference, not their pixels or the rejected animal batch. Owner review of the new animal remains pending. Twelve local Majed word/letter clips, pending qualified/native review.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Town-record room: native supported paper and three original record variants, existing school/library art and cast. Five further nouns and nine original fusha dialogue models, generated locally with Majed and pending qualified/native review. Raw writing is never saved or scored.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Binders’ Lane: original native press, rack, book states and tool diagrams; five faceless cast variants; existing VectoRaith fronts and supported furniture. Lexical facts checked with local Kaikki/Wiktionary entries and script facts with Open University; no external prose, dictionary records, recordings or diagrams bundled. Qualified/native and owner review pending.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Catalogue: original native cabinet, arches, book and index-card diagrams; six faceless cast variants and existing supported furniture. Lexical facts checked with local Kaikki/Wiktionary and grammar with UC Davis Arabic Without Walls. No external teaching prose or media bundled. Qualified/native and owner review pending.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Observatory: original native recorded views, comparison frame, stone parapets and circular display; five faceless cast variants and existing VectoRaith fronts. Local Kaikki lexical checks and Open University hamza facts, with no external prose or media bundled. Fictional observations, no astronomical or historical reconstruction claims. Qualified/native and owner review pending.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Script School: original native lesson boards, supported note/tool diagrams and five faceless cast variants; existing VectoRaith school fronts. Lexical facts checked in local Kaikki/Wiktionary and adjective facts against ASCCC OERI Introduction to Arabic. No external teaching prose or media bundled. Qualified/native and owner review pending.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Craft Streets: 31 original native tool, material and supported input/work/output drawings from scripts/build-makers-assets.py; six appended original faceless cast variants. Existing native furniture and VectoRaith fronts reused. Qualified/native and owner review pending. No external lesson media shipped.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Provision Lanes: existing native Kenmi furniture and VectoRaith fronts; six original faceless cast variants and 29 original native food/stock-plan drawings from scripts/build-provisions-assets.py. Qualified/native and owner review pending. No external lesson media shipped.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Canal Junction: 37 original native control, support, basin, conduit, contained-flow and instruction drawings from scripts/build-canal-junction-assets.py; six original faceless costume variants. Existing native furniture and VectoRaith fronts retain provenance. Two authored instruction routes, thirteen inspected word forms and twenty-three original models with 36 locally generated Majed development clips. Qualified/native language/voice and owner scene review pending. No external reference pixels bundled.\n');
const manifest = { ...OPENING_PLACEMENTS, wordIcons, assets: Object.fromEntries([...required].sort().map((id) => [id, { ...OPENING_PLACEMENTS.assets[id], path: `assets/opening/${id}.png` }])) };
await fs.appendFile(new URL('CREDITS.txt',root),'Caravan Road: existing native Kenmi tents, camels, horse, obelisks and fort cuts; VectoRaith covered cart; four original faceless cast variants and small original route/weather diagrams. Nineteen local Majed teaching models, pending qualified/native review. External reference media and textbook content are not bundled.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Caravan departure: five original native plan-board diagrams and nineteen additional original fusha models, generated locally with Majed. Qualified/native language and voice review pending. External reference pictures and textbook content are not bundled.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Oasis scholar and Library arrival: original Nabil/Huda native faceless cast variants, four small supported folio states and an eight-stop diagram. Existing native school desks, VectoRaith house and dry desert border. No sacred text, historical quotation or external media bundled. Scene review pending.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Library entrance: five additional native places, original small chairs/word diagrams/visitor-register states and six faceless cast variants. Existing desks, shelves and VectoRaith frontage retain native scale. Thirteen new word definitions and six original dialogue models use locally generated Majed development audio; qualified/native and owner review pending. No external reference media or textbook content bundled.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Marketplace scholar: two original native folio states from scripts/build-market-scholar-assets.py; existing supported native desk, bookshelf and window, plus one appended faceless Tahir costume variant. All existing 120 regional models reused. Qualified/native and owner review pending. No external reference pixels or media bundled.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Trade Council: original native agreement desks, warehouse platforms and finite two-bag cart from scripts/build-council-assets.py; six appended faceless cast variants. Existing furniture and VectoRaith fronts. Qualified/native and owner review pending. No external lesson media bundled.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Evening Market: original native supported meeting notices, seats, lantern posts and diagrams from scripts/build-evening-assets.py; ten appended faceless cast variants. Existing native furniture and VectoRaith fronts. Qualified/native and owner review pending. No external lesson media bundled.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Exchange: original native supported order, copied bill, receipt and finite coin tray drawings from scripts/build-exchange-assets.py; six appended faceless cast variants. Existing native furniture and VectoRaith fronts. Qualified/native and owner review pending. No external lesson media bundled.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Farm Village scene groundwork: original native supported routine desks, basket basin, tool rack, seed supply, separate prepared/mature crop beds and held produce grids from scripts/build-farm-village-assets.py; six appended faceless costume variants. Existing native furniture and VectoRaith fronts retain provenance. Story/audio and human review pending. External reference pixels are not bundled.\n');
await fs.writeFile(new URL('placements.json', root), JSON.stringify(manifest, null, 2) + '\n');
const stillStates = {
  'downstairs-delivered': { map: 'downstairs', facts: { delivered: true }, player: { x: 7, y: 5, dir: 'up' } },
  'village-road-open': { map: 'village', facts: { roadOpen: true }, player: { x: 11, y: 3, dir: 'up' } },
  'northroad-ledge': { map: 'northroad', player: { x: 12, y: 17, dir: 'down' } },
  'northroad-camel-gate': { map: 'northroad', player: { x: 19, y: 9, dir: 'up' } },
  ...Object.fromEntries(Object.keys(OPENING_PLACEMENTS.breadGrips).map((dir) => [`bakery-carry-${dir}`, { map: 'bakery', player: { x: 6, y: 6, dir }, carrying: true }])),
};
let town = townAtMinute(360);
town = performOasisWork(town, 'water', 'backlanes').state;
stillStates['workyard-carry-water'] = { map: 'backlanes', life: { town }, player: { x: 16, y: 11, dir: 'up' }, carryingWater: true };
town = performOasisWork(town, 'supply', 'backlanes').state;
for (const [state, minutes] of [['mixing', 1], ['baking', 3], ['ready', 8]]) {
  town = advanceTown(town, minutes);
  stillStates[`workyard-${state}`] = { map: 'backlanes', life: { town }, player: { x: 18, y: 14, dir: 'up' }, settledWorkers: true };
}
town = performOasisWork(town, 'collect', 'backlanes').state;
stillStates['workyard-carry-order'] = { map: 'backlanes', life: { town }, player: { x: 26, y: 14, dir: 'right' }, carryingOrder: true };
town = performOasisWork(town, 'deliver', 'backlanes').state;
stillStates['workyard-delivered-order'] = { map: 'backlanes', life: { town, deliveryMinute: town.minute }, player: { x: 26, y: 14, dir: 'right' } };
stillStates['grove-crossing'] = { map: 'groveentry', player: { x: 31, y: 20, dir: 'up' } };
stillStates['channel-blocked'] = { map: 'grovechannel', life: { town }, player: { x: 33, y: 18, dir: 'right' } };
town = performOasisWork(town, 'repair', 'grovechannel').state;
stillStates['channel-repaired'] = { map: 'grovechannel', life: { town }, player: { x: 33, y: 18, dir: 'right' } };
stillStates['workyard-repaired'] = { map: 'backlanes', life: { town }, player: { x: 26, y: 22, dir: 'right' }, settledWorkers: true };
stillStates['caravan-gateway']={map:'dunewest',player:{x:31,y:11,dir:'up'}};
stillStates['caravan-route-ready']={map:'dunewest',journey:{caravan:{...freshCaravan(),phase:'reported',seen:['camp','fort','return'],checked:['camp','fort','return']}},player:{x:33,y:22,dir:'up'}};
stillStates['caravan-cellar-checked']={map:'fortcellar',journey:{caravan:{...freshCaravan(),phase:'checking',seen:['return'],checked:['return']}},player:{x:5,y:8,dir:'up'}};
for(const [round,art] of ['water','rope','tent'].entries())stillStates[`departure-${art}`]={map:'dunewest',journey:{caravan:{...freshCaravan(),departure:{...freshCaravan().departure,phase:'visiting',turn:6,round,reports:Array.from({length:round},(_,i)=>i)}}},player:{x:41,y:25,dir:'up'}};
stillStates['departure-complete']={map:'dunewest',journey:{caravan:{...freshCaravan(),departure:{...freshCaravan().departure,phase:'reported',turn:6,round:2,reports:[0,1,2]}}},player:{x:41,y:25,dir:'up'}};
stillStates['caravan-pens']={map:'camelcamp',player:{x:20,y:20,dir:'up'}};
stillStates['caravan-fort']={map:'fortruins',player:{x:22,y:20,dir:'up'}};
stillStates['oasis-master-meeting']={map:'libraryborder',player:{x:20,y:19,dir:'left'}};
stillStates['oasis-master-passed']={map:'libraryborder',facts:{oasisMasterPassed:true},player:{x:18,y:18,dir:'up'}};
stillStates['oasis-page-collected']={map:'libraryborder',facts:{oasisMasterPassed:true},journey:{campaign:{met:['oasis_village'],pages:['oasis_village'],arrivals:[]}},player:{x:18,y:18,dir:'up'}};
stillStates['library-arrival-registered']={map:'librarycourt',journey:{campaign:{met:['oasis_village'],pages:['oasis_village'],arrivals:['ancient_library']}},player:{x:17,y:24,dir:'up'}};
for(const [map,person,x,y] of [['librarywelcome','leenreader',14,11],['librarycourier','mazinwriter',14,10],['librarytearoom','rubavisitor',14,8]])stillStates[`${map}-visitor`]={map,journey:{libraryEntrance:{phase:'helping',assigned:[person],visited:[],joins:[]}},player:{x,y,dir:'left'}};
stillStates['library-visitors-reported']={map:'librarycourt',journey:{campaign:{met:['oasis_village'],pages:['oasis_village'],arrivals:['ancient_library']},libraryEntrance:{phase:'reported',assigned:['leenreader','mazinwriter','rubavisitor'],visited:['leenreader','mazinwriter','rubavisitor'],joins:['kitab','qalam','risala']}},player:{x:27,y:22,dir:'up'}};
for(const [name,phase,map] of [['ordered','drying','paperstore'],['dry','binding','dryingroom'],['bound','ready','bindingworkshop'],['returned','reported','binderyard']])stillStates['binders-'+name]={map,player:OPENING_PLACEMENTS.maps[map].start,journey:{binders:{...freshBinders(),phase,leaves:['first','second','third'],turn:['ready','reported'].includes(phase)?6:0}}};
for(const bookmark of ['safha','ghilaf','hibr'])stillStates['binders-bookmark-'+bookmark]={map:'binderhome',player:OPENING_PLACEMENTS.maps.binderhome.start,journey:{binders:{...freshBinders(),bookmark}}};
for(const [name,phase,map,count] of [['story','searching','shelfcrossing',1],['magazine','searching','shelfcrossing',2],['set-aside','copying','shelfcrossing',3],['readers','reported','quietstudy',3],['returned','reported','cataloguehall',3]])stillStates['catalogue-'+name]={map,player:OPENING_PLACEMENTS.maps[map].start,journey:{catalogue:{...freshCatalogue(),phase,collected:['dictionary','story','magazine'].slice(0,count),copied:phase==='reported'?['dictionary','story','magazine']:[]}}};
for(const reading of ['mujam','qissa','majalla'])stillStates['catalogue-reading-'+reading]={map:'cataloguerhome',player:OPENING_PLACEMENTS.maps.cataloguerhome.start,journey:{catalogue:{...freshCatalogue(),reading}}};
for(const map of ['scriptclass','practicegarden','scriptcourt'])stillStates['script-notes-'+map]={map,player:OPENING_PLACEMENTS.maps[map].start,journey:{scriptSchool:{...freshScriptSchool(),phase:'reported',confirmed:['pen','notebook','card','board'],assembled:['pen','notebook','card','board'],installed:['class','garden']}}};
for(const practice of ['easy','clear','beautiful'])stillStates['script-practice-'+practice]={map:'scripthome',player:OPENING_PLACEMENTS.maps.scripthome.start,journey:{scriptSchool:{...freshScriptSchool(),practice}}};
for(const [name,phase,map] of [['bench','reading','archiveconservation'],['timeline','ready','archivegallery'],['filed','filed','archivegate']])stillStates['archives-'+name]={map,player:name==='filed'?{x:30,y:30,dir:'up'}:OPENING_PLACEMENTS.maps[map].start,journey:{archives:{...freshArchives(),phase,inspected:['house','library'],uncovered:true,restored:true,confirmed:phase==='reading'?[]:['house','library'],ordered:phase==='reading'?[]:['house','library']}}};
for(const stamp of ['red','blue'])stillStates['archives-stamp-'+stamp]={map:'archiveconservation',player:OPENING_PLACEMENTS.maps.archiveconservation.start,journey:{archives:{...freshArchives(),stamp}}};
for(const [name,phase,map] of [['frame','looking','instrumentworkshop'],['records','ready','observationrecords'],['published','reported','observatorycourt']])stillStates['observatory-'+name]={map,player:name==='published'?{x:30,y:30,dir:'right'}:OPENING_PLACEMENTS.maps[map].start,journey:{observatory:{...freshObservatory(),phase,uncovered:true,aligned:true,seen:['star','cloud','lamp'],confirmed:phase==='looking'?[]:['star','cloud','lamp'],checked:phase==='looking'?[]:['star','cloud','lamp']}}};
for(const personal of ['drawing','sky'])stillStates['observatory-personal-'+personal]={map:'readerlodging',player:OPENING_PLACEMENTS.maps.readerlodging.start,journey:{observatory:{...freshObservatory(),personal}}};
const stillRoot = new URL('../docs/stills-complete-opening/', import.meta.url);
const stillPath = new URL('states.json', stillRoot);
const earlierStillStates = await fs.readFile(stillPath, 'utf8').then(JSON.parse).catch(error => { if (error.code === 'ENOENT') return {}; throw error; });
const villageVisit = freshVillageLife();
villageVisit.pond = { ...villageVisit.pond, order: ['birka', 'nakhla', 'sakhra'], index: 3, complete: true };
villageVisit.stock = { ...villageVisit.stock, placed: ['jarra', 'zabib'], complete: true };
villageVisit.host = { ...villageVisit.host, stage: 4, waterServed: true, complete: true };
for (const [state, map, player] of [['pond-picnic', 'pondedge', { x: 9, y: 14, dir: 'left' }], ['salma-water-served', 'salmahome', { x: 6, y: 6, dir: 'up' }], ['noor-stock-ready', 'noorhome', { x: 6, y: 6, dir: 'up' }], ['hassan-bread-delivered', 'hassanhome', { x: 6, y: 6, dir: 'up' }]]) stillStates[state] = { map, villageLife: villageVisit, life: { town }, player };
await fs.mkdir(stillRoot, { recursive: true });
stillStates['farm-watered'] = { map: 'datefarm', journey: { groves: { ...freshGroves(), watered: true } }, life: { town }, player: { x: 28, y: 18, dir: 'right' } };
for (const dir of Object.keys(OPENING_PLACEMENTS.orderGrips)) stillStates[`farm-carry-${dir}`] = { map: 'datefarm', life: { town }, player: { x: 24, y: 16, dir }, carryingHarvest: true };
stillStates['shelter-ring'] = { map: 'groveshelter', player: { x: 13, y: 11, dir: 'up' } };
stillStates['store-delivered'] = { map: 'datestore', journey: { groves: { ...freshGroves(), harvest: { ...freshGroves().harvest, delivered: true } } }, player: { x: 8, y: 5, dir: 'up' } };
stillStates['spring-water-delivered'] = { map: 'springpool', journey: { spring: { ...freshSpring(), supply: 'delivered' } }, player: { x: 21, y: 24, dir: 'up' } };
stillStates['reed-jar-taken'] = { map: 'reedbanks', journey: { spring: { ...freshSpring(), supply: 'carrying' } }, player: { x: 15, y: 12, dir: 'up' }, carryingWater: true };
stillStates['ledge-route'] = { map: 'waterfallledge', player: { x: 25, y: 14, dir: 'left' } };
stillStates['reed-route-dry'] = { map: 'reedbanks', player: { x: 19, y: 21, dir: 'down' } };
stillStates['reed-route-wet'] = { map: 'reedbanks', journey: { spring: { ...freshSpring(), route: { ...freshSpring().route, phase: 'opened', openedAt: 1 } } }, player: { x: 19, y: 21, dir: 'down' } };
stillStates['cave-route-open'] = { map: 'cavepool', journey: { spring: { ...freshSpring(), route: { ...freshSpring().route, phase: 'opened', openedAt: 1 } } }, player: { x: 9, y: 7, dir: 'left' } };
stillStates['spring-stones'] = { map: 'springpool', player: { x: 38, y: 14, dir: 'up' } };
for(const dir of Object.keys(OPENING_PLACEMENTS.honeyGrips)) stillStates[`souk-carry-${dir}`]={map:'producelane',journey:{souk:{...freshSouk(),introduced:true,phase:'carrying',talkIndex:6,coins:2}},player:{x:17,y:16,dir},carryingHoney:true};
stillStates['souk-meal-ready'] = { map:'soukyard',journey:{souk:{...freshSouk(),introduced:true,phase:'placed',talkIndex:6,coins:2,key:true,weave:3,bake:'placed',bakeReadyAt:1,honeyPlaced:true,clothPlaced:true,breadPlaced:true,complete:true}},player:{x:17,y:16,dir:'up'} };
for(const round of [0,1,2])stillStates[`souk-prices-${round}`]={map:'spiceshop',journey:{souk:{...freshSouk(),market:{...freshMarket(),round,stage:'ready',heard:['asal','qumash','sabun'],confirmed:['asal','qumash','sabun']}}},player:{x:8,y:7,dir:'up'}};
stillStates['scholars-catalogue-repaired']={map:'ibrahimlibrary',journey:{scholars:{...freshScholars(),introduced:true,stage:'reported',labels:['book','pen','gold']}},player:{x:9,y:10,dir:'up'}};
stillStates['school-gazelle']={map:'schoolgarden',player:{x:24,y:24,dir:'up'}};
stillStates['town-record-well']={map:'village',facts:{soukPassed:true},player:{x:9,y:14,dir:'up'}};
stillStates['town-record-market']={map:'souksquare',player:{x:14,y:20,dir:'up'}};
stillStates['town-record-school']={map:'kuttab',player:{x:13,y:9,dir:'up'}};
for(const phase of ['searching','reported'])stillStates[`town-records-${phase}`]={map:'writingroom',journey:{scholars:{...freshScholars(),townRecords:{...freshScholars().townRecords,phase,turn:4,observed:phase==='reported'?['well','market','school']:[],confirmed:phase==='reported'?['well','market','school']:[]}}},player:{x:9,y:8,dir:'up'}};
for(const [name,map]of [['sorted','marketarrival'],['weighed','marketweighhouse'],['usama','marketcaravanserai'],['kamal','markettraderhome']])stillStates['market-'+name]={map,player:OPENING_PLACEMENTS.maps[map].start,journey:{marketArrival:{...freshMarketArrival(),phase:'dispatched',inspected:['usama','kamal'],loaded:true,balanced:true,confirmed:['usama','kamal'],sorted:['usama','kamal']}}};
for(const [name,map,phase,confirmed,reserved,personal]of [
 ['one-alternative','provisionsquare','talking',['lentils'],[],null],
 ['agreed-plan','provisionsquare','reserving',['lentils','potatoes'],[],null],
 ['stocked-plan','provisionsquare','stocked',['lentils','potatoes'],['lentils','potatoes'],null],
 ['grain-reserved','provisiongrain','reserving',['lentils','potatoes'],['lentils'],null],
 ['grocer-reserved','provisiongrocer','ready',['lentils','potatoes'],['lentils','potatoes'],null],
 ['kitchen-stocked','provisionkitchen','stocked',['lentils','potatoes'],['lentils','potatoes'],null],
 ['personal-potatoes','provisionhome','idle',[],[],'batatis'],
])stillStates['provision-'+name]={map,player:OPENING_PLACEMENTS.maps[map].start,journey:{provisions:{...freshProvisions(),phase,inspected:phase==='idle'?[]:['lentils','potatoes'],confirmed,reserved,personal}}};
for(const job of ['pottery','metal','textiles'])for(const phase of ['working','done']){
 const makers={...freshMakers(),phase:'working',inspected:['pottery','metal','textiles'],confirmed:['pottery','metal','textiles']};
 makers.jobs[job]={phase,startedMinute:360};
 const map={pottery:'makerspottery',metal:'makersmetal',textiles:'makerstextiles'}[job];
 stillStates['makers-'+job+'-'+phase]={map,player:OPENING_PLACEMENTS.maps[map].start,journey:{makers}};
}
stillStates['makers-queue-done']={map:'makerscourt',player:OPENING_PLACEMENTS.maps.makerscourt.start,journey:{makers:{...freshMakers(),phase:'reported',inspected:['pottery','metal','textiles'],confirmed:['pottery','metal','textiles'],jobs:Object.fromEntries(['pottery','metal','textiles'].map(id=>[id,{phase:'done',startedMinute:360}]))}}};
stillStates['makers-personal-cloth']={map:'makershome',player:OPENING_PLACEMENTS.maps.makershome.start,journey:{makers:{...freshMakers(),personal:'qumash'}}};
for(const [name,map,extra] of [['exchange-bill-correct','accountroom',{corrected:true}],['exchange-payment-paid','sharedcounter',{corrected:true,paid:true}],['exchange-ledger-filed','exchangeplaza',{phase:'reported',corrected:true,paid:true}],['exchange-marker-blue','accountanthome',{personal:'blue'}]])stillStates[name]={map,player:OPENING_PLACEMENTS.maps[map].start,journey:{exchange:{...freshExchange(),...extra}}};
await fs.appendFile(new URL('CREDITS.txt', root), '\nSpring route: original 16px painted outlet plates and gate variant, shared channel and planting-bed bounds; twelve authored fully vocalised dialogue models generated locally with installed macOS Majed, pending qualified/native review. No external textbook prose, exercises, images or audio bundled.\n');
const audioRoot = new URL('audio/', root);
await fs.appendFile(new URL('CREDITS.txt',root),'Healer’s Court: six original native places, six appended faceless cast variants and supported one-towel help art from scripts/build-mountain-healer-assets.py and docs/stills/sprites.py. Twenty-two dictionary noun forms retain Kaikki/Wiktionary attribution in docs/complete-game/mountain-healer-content-draft.json. Seventy-three original fictional fusha models and 95 macOS Majed development clips remain pending qualified/native and owner review. No treatment advice, external reference pixels, paid service or human recording claim.\n');
await fs.mkdir(audioRoot, { recursive: true });
for (const voice of Object.values(voices)) await fs.copyFile(new URL(`../experiments/five/shared/audio/${voice.file}`, import.meta.url), new URL(voice.file, audioRoot));
for (const voice of Object.values({ ...roadVoices, ...groveVoices, ...groveReadingVoices, ...springVoices, ...springRouteVoices, ...soukVoices, ...marketVoices, ...scholarsVoices, ...caravanVoices })) await fs.access(new URL(voice.file, audioRoot));
await fs.writeFile(new URL('manifest.json', audioRoot), JSON.stringify({ source: ['experiments/five/tools/make-audio.mjs', 'scripts/build-road-audio.mjs'], voice: 'macOS Majed, generated development audio', nativeReviewed: false, entries: { ...voices, ...roadVoices, ...groveVoices, ...groveReadingVoices, ...springVoices, ...springRouteVoices, ...soukVoices, ...marketVoices, ...scholarsVoices, ...caravanVoices } }, null, 2) + '\n');
console.log(`Built opening placement contracts: ${Object.keys(manifest.maps).length} maps, ${required.size} native art entries.`);

for(const [name,facts,campaign]of [['market-scholar-closed',{},{met:[],pages:[],arrivals:[]}],['market-scholar-passed',{marketMasterPassed:true},{met:[],pages:[],arrivals:[]}],['market-scholar-page',{marketMasterPassed:true},{met:['desert_marketplace'],pages:['desert_marketplace'],arrivals:[]}]])stillStates[name]={map:'contractroom',player:{x:14,y:7,dir:'up'},facts,journey:{campaign}};
const councilFirst=freshCouncil();applyCouncilEvent(councilFirst,{type:'skip',id:'first'},true);
const councilBoth=freshCouncil();applyCouncilEvent(councilBoth,{type:'skip',id:'second'},true);applyCouncilEvent(councilBoth,{type:'report'},true);
const councilLoaded=freshCouncil();applyCouncilEvent(councilLoaded,{type:'skip',id:'second'},true);councilLoaded.phase='sending';councilLoaded.agreements[1].sent=0;
const councilPersonal=freshCouncil();applyCouncilEvent(councilPersonal,{type:'personal',id:'blue'},true);
for(const [name,map,council]of [['council-first-sent','warehouse',councilFirst],['council-loaded-cart','traderoad',councilLoaded],['council-loaded-bay','warehouse',councilLoaded],['council-fulfilled','councilcourt',councilBoth],['council-record-filed','contractroom',councilBoth],['council-kitchen-delivered','provisionkitchen',councilBoth],['council-court-delivered','inncourt',councilBoth],['council-marker-blue','contractroom',councilPersonal]])stillStates[name]={map,player:OPENING_PLACEMENTS.maps[map].start,journey:{council}};
const eveningQuiet=freshEvening();applyEveningEvent(eveningQuiet,{type:'skip',id:'quiet'},true);
const eveningBoth=freshEvening();applyEveningEvent(eveningBoth,{type:'skip',id:'larger'},true);applyEveningEvent(eveningBoth,{type:'report'},true);
const eveningPersonal=freshEvening();applyEveningEvent(eveningPersonal,{type:'personal',id:'blue'},true);
for(const [name,map,evening]of [['evening-quiet-arrived','storyroom',eveningQuiet],['evening-larger-arrived','inncourt',eveningBoth],['evening-meetings-recorded','eveningsquare',eveningBoth],['evening-note-blue','guestroom',eveningPersonal]])stillStates[name]={map,player:OPENING_PLACEMENTS.maps[map].start,journey:{evening}};
const farmSown=freshFarmVillage();applyFarmVillageEvent(farmSown,{type:'skip',id:'sow'},true);
const farmHarvest=freshFarmVillage();applyFarmVillageEvent(farmHarvest,{type:'skip',id:'cook'},true);applyFarmVillageEvent(farmHarvest,{type:'harvest',id:'north',count:1},true);
const farmCarried=structuredClone(farmHarvest);applyFarmVillageEvent(farmCarried,{type:'harvest',id:'south',count:1},true);applyFarmVillageEvent(farmCarried,{type:'load',count:2},true);
const farmStocked=structuredClone(farmCarried);applyFarmVillageEvent(farmStocked,{type:'stock',count:2,destination:'kitchen'},true);
const farmDone=structuredClone(farmStocked);applyFarmVillageEvent(farmDone,{type:'prepare'},true);applyFarmVillageEvent(farmDone,{type:'report'},true);
const farmPersonal=freshFarmVillage();applyFarmVillageEvent(farmPersonal,{type:'personal',id:'evening'},true);
for(const [name,map,farmVillage]of [['farm-village-sown','fieldlane',farmSown],['farm-village-seeds-used','toolshed',farmSown],['farm-village-first-harvest','fieldlane',farmHarvest],['farm-village-one-empty-basket','toolshed',farmHarvest],['farm-village-stocked','farmkitchen',farmStocked],['farm-village-prepared','farmkitchen',farmDone],['farm-village-reported','farmsquare',farmDone],['farm-village-evening-card','farmhouse',farmPersonal]])stillStates[name]={map,player:OPENING_PLACEMENTS.maps[map].start,journey:{farmVillage}};
for(const dir of ['up','down','left','right'])stillStates['farm-village-carry-'+dir]={map:'fieldlane',player:{x:32,y:29,dir},journey:{farmVillage:farmCarried},carryingFarm:true};
const canalGarden=freshCanal();applyCanalEvent(canalGarden,{type:'skip',id:'garden'},true);
const canalClosed=structuredClone(canalGarden);applyCanalEvent(canalClosed,{type:'skip',id:'store-plan'},true);applyCanalEvent(canalClosed,{type:'operate',operation:'close:left'},true);
const canalRedirected=structuredClone(canalClosed);applyCanalEvent(canalRedirected,{type:'operate',operation:'redirect:right'},true);
const canalStore=structuredClone(canalRedirected);applyCanalEvent(canalStore,{type:'operate',operation:'open:right'},true);applyCanalEvent(canalStore,{type:'observe',id:'store'},true);
const canalReported=structuredClone(canalStore);applyCanalEvent(canalReported,{type:'report',id:'store'},true);
const canalPersonal=structuredClone(canalReported);applyCanalEvent(canalPersonal,{type:'personal',id:'right'},true);
for(const [name,map,water] of [['canal-garden-flow','canaljunction',canalGarden],['canal-garden-basin','watergarden',canalGarden],['canal-closed-before-redirect','canaljunction',canalClosed],['canal-redirected-right','canaljunction',canalRedirected],['canal-store-flow','canaljunction',canalStore],['canal-store-basin','pumpstore',canalStore],['canal-reported','canaljunction',canalReported],['canal-personal-right','caretakerhome',canalPersonal]])stillStates[name]={map,player:OPENING_PLACEMENTS.maps[map].start,journey:{water}};
Object.assign(stillStates,bedouinWelcomeStillRecipes());

if(process.env.GOGO_PRESERVE_AUDIO_MANIFEST!=='1')await writeOpeningAudioManifest();

const orchardPacked=freshOrchard();applyOrchardEvent(orchardPacked,{type:'skip',id:'store-plan'},true);applyOrchardEvent(orchardPacked,{type:'allocate',id:'store',lot:'firm-apples',quantity:2},true);
const orchardCarried=structuredClone(orchardPacked);applyOrchardEvent(orchardCarried,{type:'load',id:'store'},true);
const orchardDelivered=structuredClone(orchardCarried);applyOrchardEvent(orchardDelivered,{type:'deliver',id:'store',destination:'fruitstore'},true);
const orchardStore=structuredClone(orchardDelivered);applyOrchardEvent(orchardStore,{type:'report',id:'store'},true);applyOrchardEvent(orchardStore,{type:'skip',id:'kitchen-plan'},true);
const orchardGrapes=structuredClone(orchardStore);applyOrchardEvent(orchardGrapes,{type:'allocate',id:'kitchen',lot:'sweet-grapes',quantity:3},true);
const orchardGrapeCarried=structuredClone(orchardGrapes);applyOrchardEvent(orchardGrapeCarried,{type:'load',id:'kitchen'},true);
const orchardKitchen=structuredClone(orchardGrapeCarried);applyOrchardEvent(orchardKitchen,{type:'deliver',id:'kitchen',destination:'preservingkitchen'},true);
const orchardDone=structuredClone(orchardKitchen);applyOrchardEvent(orchardDone,{type:'report',id:'kitchen'},true);
const orchardPersonal=structuredClone(orchardDone);applyOrchardEvent(orchardPersonal,{type:'personal',id:'grapes'},true);
for(const [name,map,orchard]of [['orchard-packed','sortingyard',orchardPacked],['orchard-store-received','fruitstore',orchardDelivered],['orchard-first-stock-left','sortingyard',orchardStore],['orchard-grapes-packed','sortingyard',orchardGrapes],['orchard-kitchen-received','preservingkitchen',orchardKitchen],['orchard-reported','sortingyard',orchardDone],['orchard-personal-grapes','orchardhome',orchardPersonal]]){validateOrchard(orchard);stillStates[name]={map,player:map==='sortingyard'&&name.includes('packed')?{x:34,y:31,dir:'left'}:OPENING_PLACEMENTS.maps[map].start,journey:{orchard}};}
for(const dir of ['up','down','left','right'])for(const [fruit,orchard]of [['apples',orchardCarried],['grapes',orchardGrapeCarried]]){validateOrchard(orchard);stillStates['orchard-carry-'+fruit+'-'+dir]={map:'sortingyard',player:{x:34,y:29,dir},journey:{orchard},carryingOrchard:fruit};}
await fs.appendFile(new URL('CREDITS.txt',root),'Orchard: original native fruit trees, supported sorting and receiving benches, finite basket displays and distinct held grids from scripts/build-orchard-assets.py; six appended faceless costumes. Existing furniture and VectoRaith fronts retain provenance. Two authored conserved sorting requests, ten inspected word forms and twenty-five original models with 35 locally generated Majed development clips. External references inform work-row/path relationships without pixel copies or inferred owner approval. Qualified/native language/voice and owner review pending.\n');

const careWater=freshAnimalCare();applyAnimalCareEvent(careWater,{type:'skip',id:'water-plan'},true);careWater.keepers.water={...ANIMAL_CARE_WORKER_STATIONS.water.source};
const careCollected=structuredClone(careWater);applyAnimalCareEvent(careCollected,{type:'collect',id:'water',map:'animalfeedstore',supply:'water-jar'},true);
const careChanged=structuredClone(careCollected);careChanged.keepers.water={...ANIMAL_CARE_WORKER_STATIONS.water.site};applyAnimalCareEvent(careChanged,{type:'work',id:'water',map:'pastureroute',supply:'water-jar'},true);
const careChecked=structuredClone(careChanged);applyAnimalCareEvent(careChecked,{type:'verify',id:'water',map:'pastureroute',condition:'acWaterPresent'},true);
const careGate=structuredClone(careChecked);applyAnimalCareEvent(careGate,{type:'report',id:'water',map:'keepersyard'},true);applyAnimalCareEvent(careGate,{type:'skip',id:'gate-plan'},true);
const careKit=structuredClone(careGate);applyAnimalCareEvent(careKit,{type:'collect',id:'gate',map:'animalcareroom',supply:'repair-kit'},true);
const careRepaired=structuredClone(careKit);careRepaired.keepers.gate={...ANIMAL_CARE_WORKER_STATIONS.gate.site};applyAnimalCareEvent(careRepaired,{type:'work',id:'gate',map:'animalstable',supply:'repair-kit'},true);
const careDone=structuredClone(careRepaired);applyAnimalCareEvent(careDone,{type:'verify',id:'gate',map:'animalstable',condition:'acDoorRepaired'},true);applyAnimalCareEvent(careDone,{type:'report',id:'gate',map:'keepersyard'},true);
const carePersonal=structuredClone(careDone);applyAnimalCareEvent(carePersonal,{type:'personal',id:'repair'},true);
for(const [name,map,animalCare]of [['animal-care-water-assigned','animalfeedstore',careWater],['animal-care-water-stock-left','animalfeedstore',careCollected],['animal-care-keeper-water-at-site','pastureroute',careCollected],['animal-care-trough-filled','pastureroute',careChanged],['animal-care-trough-checked','pastureroute',careChecked],['animal-care-kit-assigned','animalcareroom',careGate],['animal-care-kit-stock-left','animalcareroom',careKit],['animal-care-keeper-kit-at-site','animalstable',careKit],['animal-care-gate-repaired','animalstable',careRepaired],['animal-care-reported','keepersyard',careDone],['animal-care-personal-repair','keeperhome',carePersonal]]){
 const snapshot=structuredClone(animalCare);if(name==='animal-care-keeper-water-at-site')snapshot.keepers.water={...ANIMAL_CARE_WORKER_STATIONS.water.site};if(name==='animal-care-keeper-kit-at-site')snapshot.keepers.gate={...ANIMAL_CARE_WORKER_STATIONS.gate.site};
 validateAnimalCare(snapshot);stillStates[name]={map,player:OPENING_PLACEMENTS.maps[map].start,journey:{animalCare:snapshot}};
}
await fs.appendFile(new URL('CREDITS.txt',root),'Animal care construction: original native keeper work stations, contained troughs, gates, complete-word diagrams and dedicated held supply grids from scripts/build-animal-care-assets.py; six appended faceless costumes. Sheep/cow idle cells and two word-card animals are unchanged native Kenmi frame cuts, retaining the existing web-use licence confirmation caveat. Existing native furniture, camel/horse cuts and VectoRaith fronts retain provenance. Ten inspected word forms and twenty-eight original fictional models have 38 locally generated Majed development clips; no veterinary or feeding advice. Qualified/native and owner review pending. No external reference pixels bundled.\n');

const workshopMill=freshFarmWorkshops();applyFarmWorkshopsEvent(workshopMill,{type:'skip',id:'mill-plan'},true);
const workshopStates=[];
const captureWorkshop=(name,map,work,player)=>{validateFarmWorkshops(work);workshopStates.push([name,{map,player:player||OPENING_PLACEMENTS.maps[map].start,journey:{farmWorkshops:structuredClone(work)}}]);};
// Explicit saved-position views, separately from historical untimed construction recipes.
const captureWorkshopMaker=(id,work)=>{
 const snapshot=structuredClone(work),station=FARM_WORKSHOPS_MAKER_STATIONS[id];
 applyFarmWorkshopsEvent(snapshot,{type:'maker-position',id,...station.home,x:13});captureWorkshop('farm-workshops-'+id+'-maker-walking',station.home.map,snapshot);
 applyFarmWorkshopsEvent(snapshot,{type:'maker-position',id,...station.site});captureWorkshop('farm-workshops-'+id+'-maker-at-bench',station.site.map,snapshot);
};
captureWorkshopMaker('mill',workshopMill);
applyFarmWorkshopsEvent(workshopMill,{type:'reserve',id:'mill',map:'workshopseedstore',input:'wheat-parcel',quantity:1},true);captureWorkshop('farm-workshops-wheat-reserved','workshopseedstore',workshopMill);
applyFarmWorkshopsEvent(workshopMill,{type:'collect-input',id:'mill',map:'workshopseedstore',input:'wheat-parcel',quantity:1},true);const workshopWheat=structuredClone(workshopMill);captureWorkshop('farm-workshops-wheat-stock-left','workshopseedstore',workshopMill);
applyFarmWorkshopsEvent(workshopMill,{type:'place-input',id:'mill',map:'farmmill',input:'wheat-parcel',quantity:1},true);captureWorkshop('farm-workshops-mill-input','farmmill',workshopMill);
for(let step=1;step<=3;step++){applyFarmWorkshopsEvent(workshopMill,{type:'produce',id:'mill',map:'farmmill',step},true);captureWorkshop('farm-workshops-mill-'+(step===3?'output':'working-'+step),'farmmill',workshopMill);}
applyFarmWorkshopsEvent(workshopMill,{type:'collect-output',id:'mill',map:'farmmill',output:'flour-parcel',quantity:1},true);const workshopFlour=structuredClone(workshopMill);
applyFarmWorkshopsEvent(workshopMill,{type:'deliver',id:'mill',map:'workshopcourt',output:'flour-parcel',quantity:1},true);captureWorkshop('farm-workshops-flour-delivered','workshopcourt',workshopMill,{x:40,y:25,dir:'up'});
applyFarmWorkshopsEvent(workshopMill,{type:'report',id:'mill',map:'workshopcourt'},true);applyFarmWorkshopsEvent(workshopMill,{type:'skip',id:'joinery-plan'},true);
captureWorkshopMaker('joinery',workshopMill);
applyFarmWorkshopsEvent(workshopMill,{type:'reserve',id:'joinery',map:'farmjoinery',input:'plank',quantity:2},true);captureWorkshop('farm-workshops-planks-reserved','farmjoinery',workshopMill,{x:12,y:7,dir:'left'});
applyFarmWorkshopsEvent(workshopMill,{type:'collect-input',id:'joinery',map:'farmjoinery',input:'plank',quantity:2},true);const workshopPlanks=structuredClone(workshopMill);captureWorkshop('farm-workshops-planks-stock-left','farmjoinery',workshopMill,{x:12,y:7,dir:'left'});
applyFarmWorkshopsEvent(workshopMill,{type:'place-input',id:'joinery',map:'farmjoinery',input:'plank',quantity:2},true);captureWorkshop('farm-workshops-joinery-input','farmjoinery',workshopMill);
for(let step=1;step<=3;step++){applyFarmWorkshopsEvent(workshopMill,{type:'produce',id:'joinery',map:'farmjoinery',step},true);captureWorkshop('farm-workshops-joinery-'+(step===3?'output':'working-'+step),'farmjoinery',workshopMill);}
applyFarmWorkshopsEvent(workshopMill,{type:'collect-output',id:'joinery',map:'farmjoinery',output:'empty-seed-tray',quantity:1},true);const workshopTray=structuredClone(workshopMill);
applyFarmWorkshopsEvent(workshopMill,{type:'deliver',id:'joinery',map:'workshopseedstore',output:'empty-seed-tray',quantity:1},true);captureWorkshop('farm-workshops-tray-delivered','workshopseedstore',workshopMill,{x:21,y:12,dir:'up'});
applyFarmWorkshopsEvent(workshopMill,{type:'report',id:'joinery',map:'workshopcourt'},true);captureWorkshop('farm-workshops-reported','workshopcourt',workshopMill);
applyFarmWorkshopsEvent(workshopMill,{type:'personal',id:'joinery'},true);captureWorkshop('farm-workshops-personal-joinery','apprenticehome',workshopMill);
for(const dir of ['up','down','left','right'])for(const [carryingWorkshops,farmWorkshops]of [['wheat',workshopWheat],['flour',workshopFlour],['planks',workshopPlanks],['tray',workshopTray]]){
 validateFarmWorkshops(farmWorkshops);workshopStates.push(['farm-workshops-carry-'+carryingWorkshops+'-'+dir,{map:'workshopcourt',player:{x:36,y:29,dir},journey:{farmWorkshops},carryingWorkshops}]);
}
Object.assign(stillStates,Object.fromEntries(workshopStates));
await fs.appendFile(new URL('CREDITS.txt',root),'Farm Workshops construction: original native mill shaft/sails, supported finite input stock, separate work/output surfaces, complete-word sequencing cards and dedicated four material grips from scripts/build-farm-workshops-assets.py; six appended faceless costumes. Existing native furniture and VectoRaith fronts keep provenance. Ten inspected word candidates and twenty-six original fictional models remain unregistered/unvoiced, with qualified/native and owner review pending. Pure production stages are not actual maker walking or player journey evidence. No real material-processing method or external reference pixels bundled.\n');

// Pure construction recipes: stock consequences, not actual worker routes or learning evidence.
const harvestStates=[],harvestScene=freshHarvest();
const harvestCapture=(name,map,player)=>{validateHarvest(harvestScene);harvestStates.push(['farm-harvest-'+name,{map,player:player||OPENING_PLACEMENTS.maps[map].start,journey:{harvest:structuredClone(harvestScene)}}]);};
const harvestEmit=e=>{applyHarvestEvent(harvestScene,e,true);validateHarvest(harvestScene);};
harvestEmit({type:'skip',id:'plan'});
for(const [id,task]of [['grower','gather'],['carrier','carry'],['cook','prepare']])harvestEmit({type:'assign',id,task,map:'harvestgreen'});
harvestCapture('assigned','harvestgreen');
harvestEmit({type:'gather',role:'grower',map:'harvestfieldroute',item:'harvest-produce',quantity:3});harvestCapture('gathered','harvestfieldroute');
harvestEmit({type:'skip',id:'gather'});harvestEmit({type:'skip',id:'barn'});
harvestCapture('received','harvestbarn');
harvestEmit({type:'allocate',map:'harvestbarn',meal:2,reserve:1});harvestCapture('allocated','harvestbarn');
harvestEmit({type:'skip',id:'kitchen-plan'});
harvestEmit({type:'collect-meal',role:'carrier',map:'harvestbarn',item:'harvest-produce',quantity:2});harvestCapture('meal-collected','harvestbarn');
const harvestTwo=structuredClone(harvestScene);
harvestEmit({type:'place-meal',role:'carrier',map:'harvestkitchen',item:'harvest-produce',quantity:2});harvestCapture('raw','harvestkitchen');
for(let step=1;step<=2;step++){harvestEmit({type:'prepare',role:'cook',map:'harvestkitchen',step});harvestCapture(step===1?'preparing':'prepared','harvestkitchen');}
harvestEmit({type:'serve',role:'cook',map:'harvestkitchen',item:'harvest-produce',quantity:2});harvestCapture('served','harvestkitchen');
harvestEmit({type:'check',map:'harvestkitchen',condition:'two-shared-one-reserved'});harvestEmit({type:'report',map:'harvestgreen'});harvestCapture('reported','harvestgreen');
for(const id of ['carry','prepare']){harvestEmit({type:'personal',id});harvestCapture('personal-'+id,'seedlibrary');}
// Construct the earlier canonical collected state independently; no saved walking is invented.
const harvestHeld=freshHarvest();applyHarvestEvent(harvestHeld,{type:'skip',id:'gather'},true);
// Skip only the carrier dialogue by reaching its next phase through exact source model events.
for(let turn=0;turn<5;turn++){
 const conversation=FARM_HARVEST_CONVERSATIONS[1],t=conversation.turns[turn];
 applyHarvestEvent(harvestHeld,{type:'hear',id:'carrier',turn},true);
 for(const id of t.choices)applyHarvestEvent(harvestHeld,{type:'model',id},true);
 if(t.repeat)applyHarvestEvent(harvestHeld,{type:'replay',id:'carrier',turn},true);
 applyHarvestEvent(harvestHeld,{type:'answer',id:'carrier',turn,selected:t.answer,mode:'selected',token:'construction-carrier-'+turn,at:turn+1},true);
}
applyHarvestEvent(harvestHeld,{type:'collect-barn',role:'carrier',map:'harvestfieldroute',item:'harvest-produce',quantity:3},true);validateHarvest(harvestHeld);
for(const [quantity,harvest]of [[3,harvestHeld],[2,harvestTwo]])for(const dir of ['up','down','left','right'])harvestStates.push(['farm-harvest-construction-grip-'+quantity+'-'+dir,{map:'harvestfieldroute',player:{x:25,y:25,dir:'down'},journey:{harvest},harvestWorkerPose:{person:'munawarcarrier',dir,quantity,constructionOnly:true}}]);
Object.assign(stillStates,Object.fromEntries(harvestStates));
await fs.appendFile(new URL('CREDITS.txt',root),'Harvest construction: original native ready/planted crop rows, broad timber barn, supported plan/receiving/reserve/preparation/serving surfaces, season and word-family cards, folio and dedicated worker-held produce grids from scripts/build-harvest-assets.py; seven appended faceless costumes. Existing native furniture and VectoRaith fronts retain provenance. Fourteen inspected word candidates and thirty-four fictional models remain unregistered/unvoiced. Pure states and static worker grip poses do not prove actual walking, clock work, player lessons or a scholar meeting. Qualified/native and owner review pending. Unreviewed Roots of Pacha, Necesse and Travellers Rest references informed separated crop/work paths without copying pixels. No real agricultural or food-processing instructions bundled.\n');

// Actual saved squares captured by exercise-harvest-work.mjs, stripped of learning attempts.
const harvestWorkerStills=JSON.parse(await fs.readFile(new URL('../docs/complete-game/harvest-worker-still-recipes.json',import.meta.url),'utf8'));
for(const state of Object.values(harvestWorkerStills))validateHarvest(state.journey.harvest);
Object.assign(stillStates,harvestWorkerStills);
// Regional folio views use the actual runtime projection. These are explicit
// source state recipes, not earned-page or command evidence.
for(const [name,extra] of [
 ['farm-scholar-closed',{}],
 ['farm-scholar-passed',{facts:{farmlandMasterPassed:true}}],
 ['farm-scholar-page-owned',{journey:{campaign:{pages:['oasis_village','ancient_library','desert_marketplace','farmland']}}}],
])stillStates[name]={map:'seedlibrary',player:{x:23,y:15,dir:'up'},...extra,evidence:'actual native runtime projection from explicit master/pass/page state; capture pose, not a command, lesson or earned-page browser claim'};
await fs.appendFile(new URL('CREDITS.txt',root),'Harvest worker connection: existing dedicated native produce grids/grips follow bounded saved carrier squares through the authored field/green/barn/kitchen doors. Separate grower collection, carrier placement/allocation and two new shared clock minutes at the cook service counter lead to a distinct serving arrival. Static construction poses remain historical grip studies. Controller and method exercises use explicit chapter, candidate taught-word, completed-model, player-square and minute fixtures; no actual lesson, voice end, Firefox journey, native language approval or fourth page is inferred. No new art, external pixels or media are added.\n');

await fs.appendFile(new URL('CREDITS.txt',root),'Harvest player connection: fourteen inspected development definitions and thirty-four original fictional model lines generated locally with macOS Majed; qualified/native language and recording review pending. Guided team handoffs, shared-clock preparation, supported comparisons and strict twenty-word trial use the existing native journey components. No external teaching media shipped.\n');

await fs.appendFile(new URL('CREDITS.txt',root),'Bedouin welcome: existing documented Kenmi canvas tent frames and native furniture; original native Camp shade stages, supported racks/bench/scarf frame/cards and cloth ground from scripts/build-bedouin-welcome-assets.py; seven appended faceless costumes. Six word definitions and forty-two fictional fusha models remain pending qualified/native review. Local Majed development audio is not a native human recording. No ethnographic reconstruction, practical shelter advice, external reference pixels or paid service.\n');

await fs.appendFile(new URL('CREDITS.txt',root),'Herds: six shared native places, six appended faceless costumes and unchanged existing Kenmi 48 by 32 camel cells. Original supported group marks, stock records, feed and contained troughs use scripts/build-bedouin-herds-assets.py. Twelve inspected lexical definitions and forty fictional fusha models remain pending qualified/native review. Local Majed development audio is not a native human recording. Existing documented Kenmi web-use confirmation remains pending. No new animal drawing, external reference pixels, real husbandry instruction or historical reconstruction.\n');

// Registered Herds views follow actual saved controller squares, with explicit source fixtures.
Object.assign(stillStates,bedouinHerdsStillRecipes());
Object.assign(stillStates,bedouinWeaversStillRecipes());
Object.assign(stillStates,bedouinStoriesStillRecipes());
Object.assign(stillStates,bedouinStarsStillRecipes());
Object.assign(stillStates,bedouinDepartureStillRecipes());
Object.assign(stillStates,mountainArrivalStillRecipes());
Object.assign(stillStates,mountainHealerStillRecipes());
Object.assign(stillStates,mountainHearthStillRecipes());
Object.assign(stillStates,mountainWeatherStillRecipes());
await fs.appendFile(new URL('CREDITS.txt',root),'Weavers: six shared native places and six appended faceless costumes. Original supported samples, finite thread/dye racks, loom stages, drying frames, working cord and cloth cargo from scripts/build-bedouin-weavers-assets.py. Twelve inspected local Kaikki forms and forty-seven fictional fusha models remain pending qualified/native review. Local Majed clips are development placeholders. No external reference pixels, historical reconstruction, practical textile instruction or paid service.\n');

await fs.appendFile(new URL('CREDITS.txt',root),'Camp Stories: original native account cards from scripts/build-bedouin-stories-assets.py and six faceless cast variants from docs/stills/sprites.py; existing supported camp fronts and furnishings. Original fictional accounts of the actual completed cloth work, without attributed quotations. Ten lexical forms/senses inspected in the local Kaikki/Wiktionary extract, CC BY-SA 4.0 and GFDL; selection and attribution in docs/complete-game/bedouin-stories-content-draft.json. Forty-seven Majed development clips, qualified/native and owner review pending.\n');

await fs.appendFile(new URL('CREDITS.txt',root),'Stars: original native ridge, hill, slope, supported fictional horizon frame, route/observation/personal cards and bounded valley ground from scripts/build-bedouin-stars-assets.py; six appended faceless costumes from docs/stills/sprites.py. Ten inspected Kaikki/Wiktionary forms/senses, CC BY-SA 4.0 and GFDL, retain attribution and the explicit masar vocalisation adaptation in docs/complete-game/bedouin-stars-content-draft.json. Forty-five original fictional route models and local Majed development clips remain pending qualified/native review. No copied reference pixels, astronomy/navigation instruction, historical reconstruction, paid service or human recording claim.\n');

await fs.appendFile(new URL('CREDITS.txt',root),'Departure: original native divided bundles, carried grips, supported fictional plans, council frame, destination picture, plan book and cliff from scripts/build-bedouin-departure-assets.py; six appended faceless costumes from docs/stills/sprites.py. Ten inspected Kaikki/Wiktionary forms/senses retain CC BY-SA 4.0 and GFDL attribution in docs/complete-game/bedouin-departure-content-draft.json. Sixty-seven original fictional models and local Majed development clips remain pending qualified/native review. No copied reference pixels, real navigation advice, paid service or human recording claim.\n');

await fs.appendFile(new URL('CREDITS.txt',root),'Mountain Arrival: 37 original native ridge, stair, lodge, supported rest, body and weather pieces from scripts/build-mountain-arrival-assets.py; six appended faceless cast variants and seated Kamal from docs/stills/sprites.py. Seventeen Kaikki/Wiktionary noun forms and senses retain CC BY-SA 4.0 and GFDL attribution, including the shoulder vocalisation adaptation, in docs/complete-game/mountain-arrival-content-draft.json. Sixty-three original fictional fusha model lines and 80 local Majed development clips remain pending qualified language/voice and owner review. No external reference pixels, clinical advice, paid service or human recording claim.\n');

await fs.appendFile(new URL('CREDITS.txt',root),'Hearth Lane: six original native places, six appended faceless cast variants, supported kitchen/bakery/pantry art and dedicated held props from scripts/build-mountain-hearth-assets.py and docs/stills/sprites.py. Twenty-four dictionary noun forms retain Kaikki/Wiktionary attribution in docs/complete-game/mountain-hearth-content-draft.json. Seventy-eight original fictional fusha models and 102 macOS Majed development clips remain pending qualified/native and owner review. No external reference pixels, paid service or human recording claim.\n');

await fs.appendFile(new URL('CREDITS.txt',root),'Weather Ridge: 38 original native mast/instrument/record/covered-route/relay pieces and six faceless costumes from scripts/build-mountain-weather-assets.py. Twelve sourced Kaikki/Wiktionary noun forms retain CC BY-SA 4.0 and GFDL attribution in docs/complete-game/mountain-weather-content-draft.json, including the explicit measuring-tool vowel adaptation. Seventy-five fictional fusha models and 87 local Majed development clips remain pending qualified/native and owner review. No external reference pixels, real forecasting/emergency advice, paid service or human recording claim.\n');

// Preserve all earlier review fixtures and owner additions while appending Weather chapters.
await fs.writeFile(stillPath,JSON.stringify({...earlierStillStates,...Object.fromEntries(Object.entries(stillStates).filter(([id])=>!Object.hasOwn(earlierStillStates,id))),...mountainWeatherStillRecipes()},null,2)+'\n');

}
