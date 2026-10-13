import {freshPostStoryJourney,validatePostStoryJourney} from './postStoryCompletePreviewState.js';
import{freshPalaceEnding,validatePalaceEnding,palaceEndingContract}from'./palaceEnding.js';
const COASTAL_PLAYER_INTEGRATION_DISTRICTS=COASTAL_PLAYER_INTEGRATION_DISTRICTS_ALL.filter(d=>["coastalTravel","coastalIslets","coastalDeliveries","coastalVoyage","coastalScholar","palaceArrival","palaceChancery","palaceGallery","palaceGardens","palaceCouncil","palaceAudience","palaceScholar"].includes(d.id));
import {COASTAL_PLAYER_INTEGRATION_DISTRICTS as COASTAL_PLAYER_INTEGRATION_DISTRICTS_ALL} from './coastalPlayerIntegrationRegistry.js';
import {COASTAL_SCHOLAR_STORY_CHECKS} from './coastalScholar.js';
import {COASTAL_SCHOLAR_DISTRICT_KEYS,COASTAL_SCHOLAR_PREVIOUS_PAGES} from './coastalScholarCurriculum.js';
import {freshCoastalBoatyard,validateCoastalBoatyard} from './coastalBoatyard.js';
import {freshCoastalArrival,validateCoastalArrival} from './coastalArrival.js';
import {freshMountainScholar,validateMountainScholar} from './mountainScholar.js';
import {freshMountainPass,validateMountainPass} from './mountainPass.js';
import {freshMountainShelter,validateMountainShelter} from './mountainShelter.js';
import {freshMountainWeather,validateMountainWeather} from './mountainWeather.js';
import {freshMountainHearth,validateMountainHearth} from './mountainHearth.js';
import {freshMountainHealer,validateMountainHealer} from './mountainHealer.js';
import {freshMountainArrival,validateMountainArrival} from './mountainArrival.js';
import {freshBedouinDeparture,validateBedouinDeparture} from './bedouinDeparture.js';
import {freshBedouinStars,validateBedouinStars} from './bedouinStars.js';
import {freshBedouinStories,validateBedouinStories} from './bedouinStories.js';
import {freshBedouinWeavers,validateBedouinWeavers} from './bedouinWeavers.js';
import {freshBedouinHerds,validateBedouinHerds} from './bedouinHerds.js';
import {freshBedouinWelcome,validateBedouinWelcome} from './bedouinWelcome.js';
import {freshHarvest,validateHarvest} from './harvest.js';
import {freshFarmWorkshops,validateFarmWorkshops} from './farmWorkshops.js';
import {freshAnimalCare,validateAnimalCare} from './animalCare.js';
import {freshOrchard,validateOrchard} from './orchard.js';
import {freshCanal,validateCanal} from './canalJunction.js';
import {freshFarmVillage,validateFarmVillage} from './farmVillage.js';
import {freshCouncil,validateCouncil} from './council.js';
import {freshEvening,validateEvening} from './evening.js';
import {freshExchange,validateExchange} from './exchange.js';
import {freshMakers,validateMakers} from './makers.js';
import {freshProvisions,validateProvisions} from './provisions.js';
import {freshMarketArrival,validateMarketArrival} from './marketArrival.js';
import {freshArchives,validateArchives} from './archives.js';
import {freshObservatory,validateObservatory} from './observatory.js';
import {freshScriptSchool,validateScriptSchool} from './scriptSchool.js';
import {freshCatalogue,validateCatalogue} from './catalogue.js';
import { freshBinders,validateBinders } from './binders.js';
import { freshLibraryEntrance,validateLibraryEntrance } from './libraryEntrance.js';
import { freshCampaignJourney,validateCampaignJourney } from './campaignJourney.js';
import { freshCaravan,validateCaravan } from './caravan.js';
import { freshScholars, validateScholars } from './scholars.js';
import { freshSouk, validateSouk } from './souk.js';
import { freshSpring, validateSpring } from './spring.js';
import { freshGroveReading, validateGroveReading } from './groveReading.js';
export const freshGroves = () => ({ request: false, ring: 'missing', seedlingSeen: false, watered: false, harvest: { order: [], index: 0, heard: false, supported: false, filled: 0, carried: false, delivered: false }, attempts: [], reading: freshGroveReading() });
// Story and control practice only. Word recall stays in opening's existing learning record.
export const freshOasisJourney = () => ({ version: 1, ...freshPostStoryJourney(), ...Object.fromEntries(COASTAL_PLAYER_INTEGRATION_DISTRICTS.map(d=>[d.id,d.fresh()])), palaceEnding:freshPalaceEnding(),coastalBoatyard:freshCoastalBoatyard(), mountainScholar:freshMountainScholar(), coastalArrival:freshCoastalArrival(), mountainPass:freshMountainPass(), mountainShelter:freshMountainShelter(), mountainWeather:freshMountainWeather(), mountainHearth:freshMountainHearth(), mountainHealer:freshMountainHealer(), mountainArrival:freshMountainArrival(), campDeparture:freshBedouinDeparture(), campStars:freshBedouinStars(), campStories:freshBedouinStories(), campWeavers:freshBedouinWeavers(), campHerds:freshBedouinHerds(), campWelcome:freshBedouinWelcome(), harvest:freshHarvest(), farmWorkshops:freshFarmWorkshops(), animalCare:freshAnimalCare(), orchard:freshOrchard(), water:freshCanal(), farmVillage:freshFarmVillage(), council:freshCouncil(), evening:freshEvening(), exchange:freshExchange(), makers:freshMakers(), provisions:freshProvisions(), marketArrival:freshMarketArrival(), archives:freshArchives(), observatory:freshObservatory(), scriptSchool:freshScriptSchool(), catalogue:freshCatalogue(), binders:freshBinders(), libraryEntrance:freshLibraryEntrance(), campaign:freshCampaignJourney(), caravan: freshCaravan(), scholars: freshScholars(), souk: freshSouk(), spring: freshSpring(), groves: freshGroves(), road: { introduced: false, runSteps: 0, ledgeCrossed: false, strawFound: false } });
export function validateOasisJourney(value,{demo=false}={}) {
  const road = value?.road;const ending=validatePalaceEnding(value?.palaceEnding,{demo});if(Boolean(palaceEndingContract(ending,{demo}))!==Boolean(value?.campaign?.ending))throw Error("The final manuscript record must retain its exact actual acknowledgement projection.");
  if (value?.version !== 1 || !road || ['introduced', 'ledgeCrossed', 'strawFound'].some((key) => typeof road[key] !== 'boolean') || !Number.isInteger(road.runSteps) || road.runSteps < 0 || road.runSteps > 6 || road.runSteps && !road.introduced) throw new Error('This Oasis journey record is invalid. Your current game has not changed.');
  const coastalLeaf=COASTAL_PLAYER_INTEGRATION_DISTRICTS.find(d=>d.id==='coastalScholar').validate(value.coastalScholar,{demo});
  if(!demo&&(coastalLeaf.pageVisited!==Boolean(value.campaign?.pages?.includes('coastal_port'))||coastalLeaf.met&&!value.campaign?.met?.includes('coastal_port')||coastalLeaf.pageVisited&&(COASTAL_SCHOLAR_DISTRICT_KEYS.some((id,i)=>!COASTAL_SCHOLAR_STORY_CHECKS[i](value[id]))||!COASTAL_SCHOLAR_PREVIOUS_PAGES.every(id=>value.campaign?.pages?.includes(id)))))throw Error('The Coastal page must retain its actual account and six district stories.');
  return { version: 1, ...validatePostStoryJourney(value,{demo}), ...Object.fromEntries(COASTAL_PLAYER_INTEGRATION_DISTRICTS.map(d=>[d.id,d.validate(value[d.id],{demo})])), palaceEnding:validatePalaceEnding(value.palaceEnding,{demo}),coastalBoatyard:validateCoastalBoatyard(value.coastalBoatyard,{demo}), mountainScholar:validateMountainScholar(value.mountainScholar), coastalArrival:validateCoastalArrival(value.coastalArrival,{demo}), mountainPass:validateMountainPass(value.mountainPass,{demo}), mountainShelter:validateMountainShelter(value.mountainShelter,{demo}), mountainWeather:validateMountainWeather(value.mountainWeather,{demo}), mountainHearth:validateMountainHearth(value.mountainHearth,{demo}), mountainHealer:validateMountainHealer(value.mountainHealer,{demo}), mountainArrival:validateMountainArrival(value.mountainArrival,{demo}), campDeparture:validateBedouinDeparture(value.campDeparture,{demo}), campStars:validateBedouinStars(value.campStars,{demo}), campStories:validateBedouinStories(value.campStories,{demo}), campWeavers:validateBedouinWeavers(value.campWeavers,{demo}), campHerds:validateBedouinHerds(value.campHerds), campWelcome:validateBedouinWelcome(value.campWelcome), harvest:validateHarvest(value.harvest), farmWorkshops:validateFarmWorkshops(value.farmWorkshops), animalCare:validateAnimalCare(value.animalCare), orchard:validateOrchard(value.orchard), water:validateCanal(value.water), farmVillage:validateFarmVillage(value.farmVillage), council:validateCouncil(value.council), evening:validateEvening(value.evening), exchange:validateExchange(value.exchange), makers:validateMakers(value.makers), provisions:validateProvisions(value.provisions), marketArrival:validateMarketArrival(value.marketArrival), archives:validateArchives(value.archives), observatory:validateObservatory(value.observatory), scriptSchool:validateScriptSchool(value.scriptSchool), catalogue:validateCatalogue(value.catalogue), binders:validateBinders(value.binders), libraryEntrance:validateLibraryEntrance(value.libraryEntrance), campaign:validateCampaignJourney(value.campaign,{demo,scholar:value.palaceScholar,ending:value.palaceEnding}), caravan: validateCaravan(value.caravan), scholars: validateScholars(value.scholars), souk: validateSouk(value.souk), spring: validateSpring(value.spring), road: { introduced: road.introduced, runSteps: road.runSteps, ledgeCrossed: road.ledgeCrossed, strawFound: road.strawFound }, groves: value.groves === undefined ? freshGroves() : validateGroves(value.groves) };
}
export function validateGroves(value) {
  const fail = () => { throw new Error('This Palm Groves record is invalid. Your current game has not changed.'); };
  if (!value || ['request', 'seedlingSeen', 'watered'].some((key) => typeof value[key] !== 'boolean') || !['missing', 'carried', 'returned'].includes(value.ring)) fail();
  const h = value.harvest;
  if (!h || !Array.isArray(h.order) || ![0, 10].includes(h.order.length) || new Set(h.order).size !== h.order.length || h.order.some((n) => !Number.isInteger(n) || n < 1 || n > 10) || !Number.isInteger(h.index) || h.index < 0 || h.index > h.order.length || !Number.isInteger(h.filled) || h.filled < 0 || h.filled > 10 || ['heard', 'supported', 'carried', 'delivered'].some((key) => typeof h[key] !== 'boolean') || h.delivered && h.carried || (h.carried || h.delivered) && h.index !== 10 || h.index === 10 && (h.heard || h.filled)) fail();
  if (!Array.isArray(value.attempts) || value.attempts.length > 40) fail();
  const tokens = new Set(), attempts = value.attempts.map((a) => {
    if (!a || typeof a.token !== 'string' || tokens.has(a.token) || !Number.isFinite(a.at) || !Number.isInteger(a.target) || a.target < 1 || a.target > 10 || !Number.isInteger(a.selected) || a.selected < 0 || a.selected > 10 || typeof a.supported !== 'boolean' || a.correct !== (a.target === a.selected)) fail();
    tokens.add(a.token); return { token: a.token, at: a.at, target: a.target, selected: a.selected, supported: a.supported, correct: a.correct, task: 'heard-quantity-with-world-cues' };
  });
  return { request: value.request, ring: value.ring, seedlingSeen: value.seedlingSeen, watered: value.watered, harvest: { order: [...h.order], index: h.index, heard: h.heard, supported: h.supported, filled: h.filled, carried: h.carried, delivered: h.delivered }, attempts, reading: validateGroveReading(value.reading) };
}
export function groveObjective(map, journey, town) {
  const g = journey.groves || freshGroves();
  if (['groveentry', 'datefarm', 'groveshelter', 'farmerhut', 'datestore'].includes(map)) {
    if (map === 'groveshelter') return g.ring === 'missing' ? 'Look at the resting table for Jaddah’s ring.' : 'Carry the ring back to Jaddah’s home, or return east to the farm.';
    if (map === 'farmerhut') return 'Omar’s counting notes are on the table. His wall board shows familiar words with “the”.';
    if (map === 'datestore') return g.harvest.carried ? 'Place the counted basket on the middle shelf.' : g.harvest.delivered ? 'The harvest is stored. Meet Omar on the farm for the Groves trial.' : 'Count an order at the farm before using the middle shelf.';
    if (map === 'groveentry') return g.harvest.carried ? 'Enter the harvest store beside the crossing.' : 'Follow the middle path north to the date farm. Omar’s counting notes are in the western hut.';
    return !g.seedlingSeen ? 'Look at the small plant on the planting table.' : !town?.channelRepaired ? 'The farm needs water. Help Omar at the blocked channel after delivering the neighbours’ bread.' : !g.watered ? 'Open the small watering gate beside the seedling rows.' : !g.harvest.carried && !g.harvest.delivered ? 'Learn Omar’s counting words in his hut, then talk about the order at the farm bench.' : g.harvest.carried ? 'Take the basket south to the storehouse beside the crossing.' : (g.reading?.labels.length || 0) < 3 ? 'Read the three small labels beside the palm row, counting bench and dry sand.' : (g.reading?.articleIndex || 0) < 3 ? 'Omar’s wall board in the hut shows “the” with familiar words.' : 'Omar remembers the harvest and label visits. Practise your Groves words and meet him for the trial.';
  }
  if (map === 'salmahome' && g.ring === 'carried') return 'Return the ring to Jaddah.';
  return null;
}
export function roadObjective(map, journey) {
  if (map !== 'northroad') return null;
  const road = journey.road;
  return !road.introduced ? 'Look at the sign beside the long path to try running.' : road.runSteps < 6 ? 'Choose Run or hold Shift, then follow the path towards the camel pen.' : !road.strawFound ? 'Look for straw on the feed stand inside the camel pen.' : !road.ledgeCrossed ? 'The grove gate is north. On the way home, hop down the low ledge.' : 'Follow the northern gate into the groves, or return south to Palm Village.';
}
