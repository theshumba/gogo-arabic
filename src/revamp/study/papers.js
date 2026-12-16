// Editorial shelf order. Reference the original language modules without copying their texts.
import { SPRING_ROUTE_LINES } from '../../data/oasis/springRoute.js';
import { SOUK_LINES } from '../../data/oasis/souk.js';
import { MARKET_LINES } from '../../data/oasis/soukMarket.js';
import { DEPARTURE_LINES } from '../../data/oasis/caravanDeparture.js';
import { LIBRARY_LINES } from '../../data/oasis/libraryEntrance.js';
import { BINDERS_LINES } from '../../data/oasis/binders.js';
import { CATALOGUE_LINES } from '../../data/oasis/catalogue.js';
import { SCRIPT_LINES } from '../../data/oasis/scriptSchool.js';
import { OBSERVATORY_LINES } from '../../data/oasis/observatory.js';
import { ARCHIVES_LINES } from '../../data/oasis/archives.js';
import { RECORD_LINES } from '../../data/oasis/townRecords.js';
import { MARKET_ARRIVAL_LINES } from '../../data/oasis/marketArrival.js';
import { PROVISIONS_LINES } from '../../data/oasis/provisions.js';
import { MAKERS_LINES } from '../../data/oasis/makers.js';
import { EXCHANGE_LINES } from '../../data/oasis/exchange.js';
import { EVENING_LINES } from '../../data/oasis/evening.js';
import { COUNCIL_LINES } from '../../data/oasis/council.js';
import { FARM_VILLAGE_LINES } from '../../data/oasis/farmVillage.js';
import { ANIMAL_CARE_LINES } from '../../data/oasis/animalCare.js';
import { ORCHARD_LINES } from '../../data/oasis/orchard.js';
import { CANAL_LINES } from '../../data/oasis/canalJunction.js';
import { FARM_WORKSHOPS_LINES } from '../../data/oasis/farmWorkshops.js';
import { FARM_HARVEST_LINES } from '../../data/oasis/harvest.js';
import { BEDOUIN_WELCOME_LINES } from '../../data/oasis/bedouinWelcome.js';
import { BEDOUIN_HERDS_LINES } from '../../data/oasis/bedouinHerds.js';
import { BEDOUIN_WEAVERS_LINES } from '../../data/oasis/bedouinWeavers.js';
import { BEDOUIN_STARS_LINES } from '../../data/oasis/bedouinStarsLines.js';
import { BEDOUIN_STORIES_LINES } from '../../data/oasis/bedouinStories.js';
import { BEDOUIN_DEPARTURE_LINES } from '../../data/oasis/bedouinDepartureLines.js';
import { MOUNTAIN_ARRIVAL_LINES } from '../../data/oasis/mountainArrivalLines.js';
import { MOUNTAIN_WEATHER_LINES } from '../../data/oasis/mountainWeatherLines.js';
import { MOUNTAIN_HEALER_LINES } from '../../data/oasis/mountainHealerLines.js';
import { MOUNTAIN_SHELTER_LINES } from '../../data/oasis/mountainShelterLines.js';
import { MOUNTAIN_HEARTH_LINES } from '../../data/oasis/mountainHearthLines.js';
import { MOUNTAIN_PASS_LINES } from '../../data/oasis/mountainPassLines.js';
import { COASTAL_ARRIVAL_LINES } from '../../data/oasis/coastalArrivalLines.js';
import { COASTAL_BOATYARD_LINES } from '../../data/oasis/coastalBoatyardLines.js';
import { COASTAL_DELIVERIES_LINES } from '../../data/oasis/coastalDeliveriesLines.js';
import { COASTAL_ISLETS_LINES } from '../../data/oasis/coastalIsletsLines.js';
import { COASTAL_TRAVEL_LINES } from '../../data/oasis/coastalTravelLines.js';
import { COASTAL_VOYAGE_LINES } from '../../data/oasis/coastalVoyageLines.js';
import { PALACE_ARRIVAL_LINES } from '../../data/oasis/palaceArrivalLines.js';
import { PALACE_CHANCERY_LINES } from '../../data/oasis/palaceChanceryLines.js';
import { PALACE_GARDENS_LINES } from '../../data/oasis/palaceGardensLines.js';
import { PALACE_COUNCIL_LINES } from '../../data/oasis/palaceCouncilLines.js';
import { PALACE_GALLERY_LINES } from '../../data/oasis/palaceGalleryLines.js';
import { PALACE_AUDIENCE_LINES } from '../../data/oasis/palaceAudienceLines.js';
import { PALACE_SCHOLAR_LINES } from '../../data/oasis/palaceScholarLines.js';
import { PALACE_ENDING_LINES } from '../../data/oasis/palaceEndingLines.js';
import { CONTINUING_LIFE_LINES } from '../../data/oasis/continuingLifeLines.js';
import { DESERT_OF_SILENCE_LINES } from '../../data/oasis/desertOfSilenceLines.js';
import { SEA_OF_INK_LINES } from '../../data/oasis/seaOfInkLines.js';
import { FOREST_OF_TALES_LINES } from '../../data/oasis/forestOfTalesLines.js';
import { MOUNTAIN_OF_WORDS_LINES } from '../../data/oasis/mountainOfWordsLines.js';
import { MERCHANTS_ISLAND_LINES } from '../../data/oasis/merchantsIslandLines.js';
import { FORTRESS_OF_MEMORY_LINES } from '../../data/oasis/fortressOfMemoryLines.js';
import { STAR_OASIS_LINES } from '../../data/oasis/starOasisLines.js';
import { BAGHDAD_LINES } from '../../data/oasis/baghdadLines.js';
import { CAIRO_LINES } from '../../data/oasis/cairoLines.js';
import { CORDOBA_LINES } from '../../data/oasis/cordobaLines.js';
import { DAMASCUS_LINES } from '../../data/oasis/damascusLines.js';
import { FEZ_LINES } from '../../data/oasis/fezLines.js';
import { GRANADA_LINES } from '../../data/oasis/granadaLines.js';
import { SAMARKAND_LINES } from '../../data/oasis/samarkandLines.js';
import { TIMBUKTU_LINES } from '../../data/oasis/timbuktuLines.js';

export const papers = [
  ['Oasis', 'Behind the falls', 'spring_route', SPRING_ROUTE_LINES],
  ['Oasis', 'A turn round the souk', 'souk', SOUK_LINES],
  ['Oasis', 'A basket of orders', 'market', MARKET_LINES],
  ['Oasis', 'At the caravan gate', 'departure', DEPARTURE_LINES],
  ['Library', 'Through the library door', 'library', LIBRARY_LINES],
  ['Library', 'The binding bench', 'binders', BINDERS_LINES],
  ['Library', 'A catalogue card', 'catalogue', CATALOGUE_LINES],
  ['Library', 'Ink on a reed', 'script', SCRIPT_LINES],
  ['Library', 'What the sky tells us', 'observatory', OBSERVATORY_LINES],
  ['Library', 'The missing seal', 'archives', ARCHIVES_LINES],
  ['Library', 'The clerk’s two copies', 'record', RECORD_LINES],
  ['Marketplace', 'Weighing the parcel', 'market_arrival', MARKET_ARRIVAL_LINES],
  ['Marketplace', 'Food for the road', 'provisions', PROVISIONS_LINES],
  ['Marketplace', 'The makers’ yard', 'makers', MAKERS_LINES],
  ['Marketplace', 'Accounts at the counter', 'exchange', EXCHANGE_LINES],
  ['Marketplace', 'When the shutters close', 'evening', EVENING_LINES],
  ['Marketplace', 'A seat at the council', 'council', COUNCIL_LINES],
  ['Farmland', 'Along the farm lane', 'farm_village', FARM_VILLAGE_LINES],
  ['Farmland', 'The keeper’s round', 'animal_care', ANIMAL_CARE_LINES],
  ['Farmland', 'Among the fruit trees', 'orchard', ORCHARD_LINES],
  ['Farmland', 'Whose turn for water?', 'canal', CANAL_LINES],
  ['Farmland', 'Repairs before sunset', 'farm_workshops', FARM_WORKSHOPS_LINES],
  ['Farmland', 'The last harvest', 'farm_harvest', FARM_HARVEST_LINES],
  ['Camp', 'Making a guest welcome', 'bedouin_welcome', BEDOUIN_WELCOME_LINES],
  ['Camp', 'Finding the herd', 'bedouin_herds', BEDOUIN_HERDS_LINES],
  ['Camp', 'Cloth on the loom', 'bedouin_weavers', BEDOUIN_WEAVERS_LINES],
  ['Camp', 'The night watch', 'bedouin_stars', BEDOUIN_STARS_LINES],
  ['Camp', 'Two accounts of an evening', 'bedouin_stories', BEDOUIN_STORIES_LINES],
  ['Camp', 'Packing up camp', 'bedouin_departure', BEDOUIN_DEPARTURE_LINES],
  ['Mountain', 'A tired traveller', 'mountain_arrival', MOUNTAIN_ARRIVAL_LINES],
  ['Mountain', 'A change in the weather', 'mountain_weather', MOUNTAIN_WEATHER_LINES],
  ['Mountain', 'Waiting at the clinic', 'mountain_healer', MOUNTAIN_HEALER_LINES],
  ['Mountain', 'A roof for the night', 'mountain_shelter', MOUNTAIN_SHELTER_LINES],
  ['Mountain', 'Around the hearth', 'mountain_hearth', MOUNTAIN_HEARTH_LINES],
  ['Mountain', 'Crossing the pass', 'mountain_pass', MOUNTAIN_PASS_LINES],
  ['Coast', 'Down at the quay', 'coastal_arrival', COASTAL_ARRIVAL_LINES],
  ['Coast', 'A visit to the boatyard', 'coastal_boatyard', COASTAL_BOATYARD_LINES],
  ['Coast', 'Signing for the cargo', 'coastal_deliveries', COASTAL_DELIVERIES_LINES],
  ['Coast', 'Islands in the channel', 'coastal_islets', COASTAL_ISLETS_LINES],
  ['Coast', 'Travellers’ papers', 'coastal_travel', COASTAL_TRAVEL_LINES],
  ['Coast', 'Leaving the harbour', 'coastal_voyage', COASTAL_VOYAGE_LINES],
  ['Palace', 'Two petitions', 'palace_arrival', PALACE_ARRIVAL_LINES],
  ['Palace', 'A letter goes astray', 'palace_chancery', PALACE_CHANCERY_LINES],
  ['Palace', 'The keeper’s channels', 'palace_gardens', PALACE_GARDENS_LINES],
  ['Palace', 'A fair hearing', 'palace_council', PALACE_COUNCIL_LINES],
  ['Palace', 'Similar passages', 'palace_gallery', PALACE_GALLERY_LINES],
  ['Palace', 'Speaking in the hall', 'palace_audience', PALACE_AUDIENCE_LINES],
  ['Palace', 'The scholar’s account', 'palace_scholar', PALACE_SCHOLAR_LINES],
  ['Palace', 'The last page', 'palace_ending', PALACE_ENDING_LINES],
  ['Roads beyond', 'After the manuscript', 'continuing_life', CONTINUING_LIFE_LINES],
  ['Roads beyond', 'The quiet desert', 'desert_of_silence', DESERT_OF_SILENCE_LINES],
  ['Roads beyond', 'An ocean of ink', 'sea_of_ink', SEA_OF_INK_LINES],
  ['Roads beyond', 'Stories in the forest', 'forest_of_tales', FOREST_OF_TALES_LINES],
  ['Roads beyond', 'The word on the summit', 'mountain_of_words', MOUNTAIN_OF_WORDS_LINES],
  ['Roads beyond', 'The island merchants', 'merchants_island', MERCHANTS_ISLAND_LINES],
  ['Roads beyond', 'Witnesses at the fort', 'fortress_of_memory', FORTRESS_OF_MEMORY_LINES],
  ['Roads beyond', 'The starlit oasis', 'star_oasis', STAR_OASIS_LINES],
  ['Letters from afar', 'A letter from Baghdad', 'baghdad', BAGHDAD_LINES],
  ['Letters from afar', 'A letter from Cairo', 'cairo', CAIRO_LINES],
  ['Letters from afar', 'A letter from Cordoba', 'cordoba', CORDOBA_LINES],
  ['Letters from afar', 'A letter from Damascus', 'damascus', DAMASCUS_LINES],
  ['Letters from afar', 'A letter from Fez', 'fez', FEZ_LINES],
  ['Letters from afar', 'A letter from Granada', 'granada', GRANADA_LINES],
  ['Letters from afar', 'A letter from Samarkand', 'samarkand', SAMARKAND_LINES],
  ['Letters from afar', 'A letter from Timbuktu', 'timbuktu', TIMBUKTU_LINES],
];
