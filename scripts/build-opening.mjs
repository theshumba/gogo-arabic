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
await fs.mkdir(root, { recursive: true });
const required = new Set(['people', 'wall', 'wall-trim', 'floor-wood', 'floor-tile', 'pond9', 'tuft', 'tuft2', 'bread', 'bread-order', 'carried-water', 'dough', 'sluice-open', 'spring-outlet-blue-open', 'souk-honey-order', 'souk-price-4', 'souk-price-5', 'souk-price-8', 'scholars-label-book', 'scholars-label-pen', 'scholars-label-gold','scholars-record-well','scholars-record-market','scholars-record-school']);
const iconAssets = { bed: 'bed', bookshelf: 'bookshelf', window: 'window', lamp: 'lamp', wardrobe: 'wardrobe', plant: 'plant', table: 'table', dates: 'dates', waterjar: 'water-bowl', jars: 'jar', door: 'house-blue', house: 'house-blue', well: 'well', palm: 'palm', pond: 'pond9', flowers: 'flower', camel: 'camel-rest', rock: 'rock', oven: 'oven', sacks: 'sack', bread: 'bread', raisins: 'raisins', straw: 'straw', seedling: 'seedling', ring: 'ring', sand: 'sand' };
for (const id of Object.keys({...SPRING_ART,...SOUK_ART,...SCHOLARS_ART})) iconAssets[id] = id;
const wordIcons = Object.fromEntries(Object.entries(WORDS).map(([id, word]) => [id, { asset: word.quantity ? `quantity-${word.quantity}` : iconAssets[word.icon], crop: word.icon === 'door' ? [14, 50, 20, 28] : word.icon === 'oven' ? [0, 0, 32, 48] : word.icon === 'scholars-gazelle' ? [0,0,32,32] : null }]));
for (const icon of Object.values(wordIcons)) required.add(icon.asset);
for (const map of Object.values(OPENING_PLACEMENTS.maps)) for (const sprite of map.sprites) required.add(sprite.asset);
const generated = new Set([...Object.keys(SPRING_ART),...Object.keys(SOUK_ART),...Object.keys(SCHOLARS_ART),'counter', 'stairs-up', 'stairs-down', 'doormat', 'carried-water', 'bread-order', 'dough', 'sluice', 'sluice-open', 'oven-cold', 'straw', 'seedling', 'ring', 'journal', 'date-basket', 'sand', ...Array.from({ length: 10 }, (_, i) => `quantity-${i + 1}`)]);
for (const asset of [...required].sort()) {
  if (!generated.has(asset)) await fs.copyFile(new URL(`../experiments/five/v1-pixel/assets/${asset}.png`, import.meta.url), new URL(`${asset}.png`, root));
}
await fs.copyFile(new URL('../experiments/five/v1-pixel/assets/CREDITS.txt', import.meta.url), new URL('CREDITS.txt', root));
await fs.appendFile(new URL('CREDITS.txt', root), '\nConnected workyard: existing Maryam and Yusuf cast from docs/stills/sprites.py; native Kenmi carried jug; original Go-Go channel, sluice and dough builders.\n');
await fs.appendFile(new URL('CREDITS.txt', root), 'Northern road: existing Kenmi hay-bales.png and fences.png at native size; original Go-Go low ledge derived from the approved first-road still. New straw/nun clips generated locally with macOS Majed, scripts/build-road-audio.mjs; native review and recordings pending.\n');
await fs.appendFile(new URL('CREDITS.txt', root), 'Palm Groves: native first cell of the existing Kenmi picnic-basket.png; small original Go-Go ring, seedling, journal, quantity art and carried-basket grips from scripts/build-opening-assets.py and shared placements. Sixteen new local Majed WAV development clips preserve original plant audio; native review and recordings pending.\n');
await fs.appendFile(new URL('CREDITS.txt', root), 'Groves reading: existing native signposts and painted wall board; eleven newly authored fusha model lines generated locally with Majed. Teacher review and native recordings pending. Grammar facts checked against MSU Elementary Arabic I 5.3; no textbook wording, exercises or media are shipped.\n');
await fs.appendFile(new URL('CREDITS.txt', root), 'Spring: existing Kenmi desert cliff/waterfall, cave tiles, reeds, lily, water stone, duck and frog at native scale; existing original Khadija cast. Shared source placements and generated derived cells retain provenance. Native review and commercial web-use confirmation remain pending.\n');
await fs.appendFile(new URL('CREDITS.txt', root), 'Spring study: native Kenmi fish silhouette with its uniform water background removed, original native cloth samples and position/moon teaching diagrams. Nineteen new local Majed word/letter clips from the approved path and existing vocabulary; qualified language and native recording review pending. No external textbook content is shipped.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Souk: existing native VectoRaith fountain, shop, tavern and banner; Kenmi-derived cleared paving/stalls from docs/mockups; original faceless Zahra, Maryam, Bilal, Abbas, Ibrahim and Rashid cast; small original native loom/forge/working props from scripts/build-souk-assets.py. Original authored word/dialogue clips generated locally with Majed, pending qualified/native review. No external teaching prose, exercises or media bundled.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Souk price cards: four original native 12px cards with 5-by-7 numeral grids, supported honey/cloth/soap and three shared quote-set states. Fifteen original authored price/question/reply models generated locally with Majed, pending qualified/native review. No external lesson content or media bundled.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Scholars’ Quarter: existing native VectoRaith mosque, minaret, houses and bench; original faceless librarian, teacher and apprentice; small original native study props from scripts/build-scholars-assets.py. Original four-pose native gazelle grids use the retained Kenmi horse/camel scale as reference, not their pixels or the rejected animal batch. Owner review of the new animal remains pending. Twelve local Majed word/letter clips, pending qualified/native review.\n');
await fs.appendFile(new URL('CREDITS.txt',root),'Town-record room: native supported paper and three original record variants, existing school/library art and cast. Five further nouns and nine original fusha dialogue models, generated locally with Majed and pending qualified/native review. Raw writing is never saved or scored.\n');
const manifest = { ...OPENING_PLACEMENTS, wordIcons, assets: Object.fromEntries([...required].sort().map((id) => [id, { ...OPENING_PLACEMENTS.assets[id], path: `assets/opening/${id}.png` }])) };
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
const stillRoot = new URL('../docs/stills-complete-opening/', import.meta.url);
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
await fs.writeFile(new URL('states.json', stillRoot), JSON.stringify(stillStates, null, 2) + '\n');
await fs.appendFile(new URL('CREDITS.txt', root), '\nSpring route: original 16px painted outlet plates and gate variant, shared channel and planting-bed bounds; twelve authored fully vocalised dialogue models generated locally with installed macOS Majed, pending qualified/native review. No external textbook prose, exercises, images or audio bundled.\n');
const audioRoot = new URL('audio/', root);
await fs.mkdir(audioRoot, { recursive: true });
for (const voice of Object.values(voices)) await fs.copyFile(new URL(`../experiments/five/shared/audio/${voice.file}`, import.meta.url), new URL(voice.file, audioRoot));
for (const voice of Object.values({ ...roadVoices, ...groveVoices, ...groveReadingVoices, ...springVoices, ...springRouteVoices, ...soukVoices, ...marketVoices, ...scholarsVoices })) await fs.access(new URL(voice.file, audioRoot));
await fs.writeFile(new URL('manifest.json', audioRoot), JSON.stringify({ source: ['experiments/five/tools/make-audio.mjs', 'scripts/build-road-audio.mjs'], voice: 'macOS Majed, generated development audio', nativeReviewed: false, entries: { ...voices, ...roadVoices, ...groveVoices, ...groveReadingVoices, ...springVoices, ...springRouteVoices, ...soukVoices, ...marketVoices, ...scholarsVoices } }, null, 2) + '\n');
console.log(`Built opening placement contracts: ${Object.keys(manifest.maps).length} maps, ${required.size} native art entries.`);
