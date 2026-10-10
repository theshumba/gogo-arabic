import {MOUNTAIN_ARRIVAL_WORDS} from '../src/data/oasis/mountainArrivalCurriculum.js';
import {MOUNTAIN_ARRIVAL_LINES} from '../src/data/oasis/mountainArrivalLines.js';
import {BEDOUIN_DEPARTURE_WORDS} from '../src/data/oasis/bedouinDepartureCurriculum.js';
import {BEDOUIN_DEPARTURE_LINES} from '../src/data/oasis/bedouinDepartureLines.js';
import {BEDOUIN_STARS_WORDS} from '../src/data/oasis/bedouinStarsCurriculum.js';
import {BEDOUIN_STARS_LINES} from '../src/data/oasis/bedouinStarsLines.js';
import {BEDOUIN_STORIES_WORDS} from '../src/data/oasis/bedouinStoriesCurriculum.js';
import {BEDOUIN_STORIES_LINES} from '../src/data/oasis/bedouinStories.js';
import {BEDOUIN_WEAVERS_WORDS} from '../src/data/oasis/bedouinWeaversCurriculum.js';
import {BEDOUIN_WEAVERS_LINES} from '../src/data/oasis/bedouinWeavers.js';
import {BEDOUIN_HERDS_WORDS} from '../src/data/oasis/bedouinHerdsCurriculum.js';
import {BEDOUIN_HERDS_LINES} from '../src/data/oasis/bedouinHerds.js';
import {BEDOUIN_WELCOME_WORDS} from '../src/data/oasis/bedouinWelcomeCurriculum.js';
import {BEDOUIN_WELCOME_LINES} from '../src/data/oasis/bedouinWelcome.js';
import {FARM_HARVEST_WORDS} from '../src/data/oasis/harvestCurriculum.js';
import {FARM_HARVEST_LINES} from '../src/data/oasis/harvest.js';
import {FARM_WORKSHOPS_WORDS} from '../src/data/oasis/farmWorkshopsCurriculum.js';
import {FARM_WORKSHOPS_LINES} from '../src/data/oasis/farmWorkshops.js';
import {ANIMAL_CARE_WORDS} from '../src/data/oasis/animalCareCurriculum.js';
import {ANIMAL_CARE_LINES} from '../src/data/oasis/animalCare.js';
import {ORCHARD_WORDS} from '../src/data/oasis/orchardCurriculum.js';
import {ORCHARD_LINES} from '../src/data/oasis/orchard.js';
import {CANAL_WORDS} from '../src/data/oasis/canalJunctionCurriculum.js';
import {CANAL_LINES} from '../src/data/oasis/canalJunction.js';
import {FARM_VILLAGE_WORDS} from '../src/data/oasis/farmVillageCurriculum.js';
import {FARM_VILLAGE_LINES} from '../src/data/oasis/farmVillage.js';
import {COUNCIL_WORDS} from '../src/data/oasis/councilCurriculum.js';
import {COUNCIL_LINES} from '../src/data/oasis/council.js';
import {writeOpeningAudioManifest} from './opening-audio-manifest.mjs';
import {EVENING_WORDS} from '../src/data/oasis/eveningCurriculum.js';
import {EVENING_LINES} from '../src/data/oasis/evening.js';
import {EXCHANGE_WORDS} from '../src/data/oasis/exchangeCurriculum.js';
import {EXCHANGE_LINES} from '../src/data/oasis/exchange.js';
import {MAKERS_WORDS} from '../src/data/oasis/makersCurriculum.js';
import {MAKERS_LINES} from '../src/data/oasis/makers.js';
import {PROVISIONS_WORDS} from '../src/data/oasis/provisionsCurriculum.js';
import {PROVISIONS_LINES} from '../src/data/oasis/provisions.js';
import {MARKET_ARRIVAL_WORDS} from '../src/data/oasis/marketArrivalCurriculum.js';
import {MARKET_ARRIVAL_LINES} from '../src/data/oasis/marketArrival.js';
import {ARCHIVES_WORDS} from '../src/data/oasis/archivesCurriculum.js';
import {ARCHIVES_LINES} from '../src/data/oasis/archives.js';
import {OBSERVATORY_WORDS} from '../src/data/oasis/observatoryCurriculum.js';
import {OBSERVATORY_LINES} from '../src/data/oasis/observatory.js';
import {SCRIPT_WORDS} from '../src/data/oasis/scriptSchoolCurriculum.js';
import {SCRIPT_LINES} from '../src/data/oasis/scriptSchool.js';
import {CATALOGUE_WORDS} from '../src/data/oasis/catalogueCurriculum.js';
import {CATALOGUE_LINES} from '../src/data/oasis/catalogue.js';
import { BINDERS_WORDS } from '../src/data/oasis/bindersCurriculum.js';
import { BINDERS_LINES } from '../src/data/oasis/binders.js';
import { LIBRARY_WORDS } from '../src/data/oasis/libraryEntranceCurriculum.js';
import { LIBRARY_LINES } from '../src/data/oasis/libraryEntrance.js';
import { CARAVAN_AUDIO } from '../src/data/oasis/caravanCurriculum.js';
import { SCHOLARS_AUDIO } from '../src/data/oasis/scholarsCurriculum.js';
import { SOUK_AUDIO } from '../src/data/oasis/soukCurriculum.js';
import { SOUK_AUDIO as SOUK_STORY_AUDIO } from '../src/data/oasis/souk.js';
import { MARKET_LINES } from '../src/data/oasis/soukMarket.js';
import { execFileSync } from 'node:child_process';
import { writeFileSync, existsSync, readFileSync, renameSync, mkdtempSync } from 'node:fs';
import { GROVE_WORDS } from '../src/data/oasis/groveCurriculum.js';
import { ROAD_WORDS } from '../src/data/oasis/roadCurriculum.js';
import { GROVE_READING_AUDIO } from '../src/data/oasis/groveReading.js';
import { SPRING_ROUTE_AUDIO } from '../src/data/oasis/springRoute.js';
import { SPRING_AUDIO } from '../src/data/oasis/springCurriculum.js';

// Deliberate offline development command, never a runtime voice dependency or native recording.
const root = new URL('../public/assets/opening/audio/', import.meta.url);
const roadLines = { tibn: ROAD_WORDS.tibn, l_nun: { ar: 'نُون', source: 'authored Arabic letter name, pending native review; letter identity src/data/alphabet.json#nun', review: 'pending-native-review' } };
const groveLines = { ...Object.fromEntries(Object.entries(GROVE_WORDS).filter(([id]) => id !== 'nabta')), ...Object.fromEntries([['l_ta_marbuta', 'تَاء مَرْبُوطَة'], ['l_lam', 'لَام'], ['l_mim', 'مِيم'], ['l_ra', 'رَاء']].map(([id, ar]) => [id, { ar, source: 'authored Arabic letter name from the approved letter path; native review pending' }])) };
const scriptLines={...SCRIPT_WORDS,...SCRIPT_LINES};
const catalogueLines={...CATALOGUE_WORDS,...CATALOGUE_LINES};
const binderLines={...BINDERS_WORDS,...BINDERS_LINES};
const libraryLines={...LIBRARY_WORDS,...LIBRARY_LINES};
const observatoryLines={...OBSERVATORY_WORDS,...OBSERVATORY_LINES};
const archiveLines={...ARCHIVES_WORDS,...ARCHIVES_LINES};
const weaversLines={...BEDOUIN_WEAVERS_WORDS,...BEDOUIN_WEAVERS_LINES};
const herdsLines={...BEDOUIN_HERDS_WORDS,...BEDOUIN_HERDS_LINES};
const campLines={...BEDOUIN_WELCOME_WORDS,...BEDOUIN_WELCOME_LINES};
const harvestLines={...FARM_HARVEST_WORDS,...FARM_HARVEST_LINES};
const farmWorkshopsLines={...FARM_WORKSHOPS_WORDS,...FARM_WORKSHOPS_LINES};
const animalCareLines={...ANIMAL_CARE_WORDS,...ANIMAL_CARE_LINES};
const orchardLines={...ORCHARD_WORDS,...ORCHARD_LINES};
const canalLines={...CANAL_WORDS,...CANAL_LINES};
const farmVillageLines={...FARM_VILLAGE_WORDS,...FARM_VILLAGE_LINES};
const councilLines={...COUNCIL_WORDS,...COUNCIL_LINES};
const eveningLines={...EVENING_WORDS,...EVENING_LINES};
const exchangeLines={...EXCHANGE_WORDS,...EXCHANGE_LINES};
const makerLines={...MAKERS_WORDS,...MAKERS_LINES};
const provisionLines={...PROVISIONS_WORDS,...PROVISIONS_LINES};
const marketArrivalLines={...MARKET_ARRIVAL_WORDS,...MARKET_ARRIVAL_LINES};
const earlierLines = { ...herdsLines, ...campLines, ...harvestLines, ...farmWorkshopsLines, ...animalCareLines, ...orchardLines, ...canalLines, ...farmVillageLines, ...councilLines, ...eveningLines, ...exchangeLines, ...makerLines, ...provisionLines, ...marketArrivalLines, ...archiveLines, ...observatoryLines, ...scriptLines, ...catalogueLines, ...binderLines, ...libraryLines, ...roadLines, ...groveLines, ...GROVE_READING_AUDIO, ...SPRING_AUDIO, ...SPRING_ROUTE_AUDIO, ...SOUK_AUDIO, ...SOUK_STORY_AUDIO, ...MARKET_LINES, ...SCHOLARS_AUDIO, ...CARAVAN_AUDIO };
for(const id of Object.keys(weaversLines))if(earlierLines[id])throw new Error('Weavers clip ID overlaps earlier media: '+id);
const storiesLines={...BEDOUIN_STORIES_WORDS,...BEDOUIN_STORIES_LINES};
for(const id of Object.keys(storiesLines))if(earlierLines[id]||weaversLines[id])throw new Error('Stories clip ID overlaps earlier media: '+id);
const starsLines=Object.fromEntries(Object.entries({...BEDOUIN_STARS_WORDS,...BEDOUIN_STARS_LINES}).map(([id,line])=>[id,{...line,source:line.source||'Original fictional Stars ridge-route models; qualified/native review pending.'}]));
for(const id of Object.keys(starsLines))if(earlierLines[id]||weaversLines[id]||storiesLines[id])throw new Error('Stars clip ID overlaps earlier media: '+id);
const departureLines=Object.fromEntries(Object.entries({...BEDOUIN_DEPARTURE_WORDS,...BEDOUIN_DEPARTURE_LINES}).map(([id,line])=>[id,{...line,source:line.source||'Original fictional shared-loading and changed-plan model; qualified/native review pending.'}]));
for(const id of Object.keys(departureLines))if(earlierLines[id]||weaversLines[id]||storiesLines[id]||starsLines[id])throw new Error('Departure clip ID overlaps earlier media: '+id);
const previousLines={...earlierLines,...weaversLines,...storiesLines,...starsLines,...departureLines};
const arrivalLines=Object.fromEntries(Object.entries({...MOUNTAIN_ARRIVAL_WORDS,...MOUNTAIN_ARRIVAL_LINES}).map(([id,line])=>[id,{...line,source:line.source||'Original fictional Mountain Arrival model; qualified/native review pending.'}]));
for(const id of Object.keys(arrivalLines))if(previousLines[id])throw new Error('Mountain Arrival clip ID overlaps earlier media: '+id);
const lines={...previousLines,...arrivalLines};
function hasSamples(path) {
  if (!existsSync(path)) return false;
  const data = readFileSync(path);
  if (data.toString('ascii', 0, 4) !== 'RIFF') return false;
  for (let at = 12; at + 8 <= data.length;) {
    const size = data.readUInt32LE(at + 4);
    if (data.toString('ascii', at, at + 4) === 'data') return size > 0 && at + 8 + size <= data.length;
    at += 8 + size + (size % 2);
  }
  return false;
}
const manifest = {};
for (const [id, line] of Object.entries(lines)) {
  const file = `${id}.wav`, path = new URL(file, root);
  if (!hasSamples(path) || (process.env.GOGO_REBUILD_AUDIO || '').split(',').includes(id)) {
    const scratch = mkdtempSync('/private/tmp/gogo-road-voice-');
    const spoken = `${scratch}/${id}.aiff`, converted = `${scratch}/${id}.wav`;
    execFileSync('/usr/bin/say', ['-v', 'Majed', '-r', '150', '-o', spoken, line.ar]);
    execFileSync('/usr/bin/afconvert', ['-f', 'WAVE', '-d', 'LEI16', spoken, converted]);
    if (!hasSamples(converted)) throw new Error(`${id}: generated voice contains zero audio samples; existing file preserved`);
    renameSync(converted, path);
  }
  manifest[id] = { file, ar: line.ar, source: line.source, voice: 'macOS Majed, generated development placeholder', nativeHumanRecording: false, review: 'pending-native-review' };
}
writeFileSync(new URL('road-manifest.json', root), JSON.stringify(Object.fromEntries(Object.keys(roadLines).map((id) => [id, manifest[id]])), null, 2) + '\n');
writeFileSync(new URL('grove-manifest.json', root), JSON.stringify(Object.fromEntries(Object.keys(groveLines).map((id) => [id, manifest[id]])), null, 2) + '\n');
writeFileSync(new URL('grove-reading-manifest.json', root), JSON.stringify(Object.fromEntries(Object.keys(GROVE_READING_AUDIO).map((id) => [id, manifest[id]])), null, 2) + '\n');
writeFileSync(new URL('spring-manifest.json', root), JSON.stringify(Object.fromEntries(Object.keys(SPRING_AUDIO).map((id) => [id, manifest[id]])), null, 2) + '\n');
writeFileSync(new URL('spring-route-manifest.json', root), JSON.stringify(Object.fromEntries(Object.keys(SPRING_ROUTE_AUDIO).map((id) => [id, manifest[id]])), null, 2) + '\n');
writeFileSync(new URL('souk-manifest.json',root), JSON.stringify(Object.fromEntries(Object.keys({...SOUK_AUDIO,...SOUK_STORY_AUDIO}).map((id) => [id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('souk-market-manifest.json',root), JSON.stringify(Object.fromEntries(Object.keys(MARKET_LINES).map((id) => [id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('scholars-manifest.json',root), JSON.stringify(Object.fromEntries(Object.keys(SCHOLARS_AUDIO).map((id) => [id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('caravan-manifest.json',root), JSON.stringify(Object.fromEntries(Object.keys(CARAVAN_AUDIO).map(id=>[id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('library-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(libraryLines).map(id=>[id,manifest[id]])),null,2)+'\n');
console.log(`${Object.keys(manifest).length} local development clips; native review pending.`);

writeFileSync(new URL('binders-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(binderLines).map(id=>[id,manifest[id]])),null,2)+'\n');

writeFileSync(new URL('catalogue-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(catalogueLines).map(id=>[id,manifest[id]])),null,2)+'\n');

writeFileSync(new URL('script-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(scriptLines).map(id=>[id,manifest[id]])),null,2)+'\n');

writeFileSync(new URL('observatory-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(observatoryLines).map(id=>[id,manifest[id]])),null,2)+'\n');

writeFileSync(new URL('archives-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(archiveLines).map(id=>[id,manifest[id]])),null,2)+'\n');

writeFileSync(new URL('market-arrival-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(marketArrivalLines).map(id=>[id,manifest[id]])),null,2)+'\n');

writeFileSync(new URL('provisions-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(provisionLines).map(id=>[id,manifest[id]])),null,2)+'\n');

writeFileSync(new URL('makers-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(makerLines).map(id=>[id,manifest[id]])),null,2)+'\n');

writeFileSync(new URL('exchange-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(exchangeLines).map(id=>[id,manifest[id]])),null,2)+'\n');

writeFileSync(new URL('evening-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(eveningLines).map(id=>[id,manifest[id]])),null,2)+'\n');

writeFileSync(new URL('council-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(councilLines).map(id=>[id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('farm-village-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(farmVillageLines).map(id=>[id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('canal-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(canalLines).map(id=>[id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('orchard-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(orchardLines).map(id=>[id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('animal-care-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(animalCareLines).map(id=>[id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('farm-workshops-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(farmWorkshopsLines).map(id=>[id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('harvest-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(harvestLines).map(id=>[id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('bedouin-herds-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(herdsLines).map(id=>[id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('bedouin-welcome-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(campLines).map(id=>[id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('bedouin-weavers-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(weaversLines).map(id=>[id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('bedouin-stories-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(storiesLines).map(id=>[id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('bedouin-stars-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(starsLines).map(id=>[id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('bedouin-departure-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(departureLines).map(id=>[id,manifest[id]])),null,2)+'\n');
writeFileSync(new URL('mountain-arrival-manifest.json',root),JSON.stringify(Object.fromEntries(Object.keys(arrivalLines).map(id=>[id,manifest[id]])),null,2)+'\n');

await writeOpeningAudioManifest();
