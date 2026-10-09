import {describe,it,expect} from 'vitest';
import {OPENING_PLACEMENTS,OPENING_PLACE_IDS,getOpeningMap,openingBlocked} from '../opening/placements.js';
import {BEDOUIN_DEPARTURE_IDS,BEDOUIN_DEPARTURE_CAST,BEDOUIN_DEPARTURE_ART,BEDOUIN_DEPARTURE_LOADS} from '../oasis/bedouinDeparturePlaces.js';
import {BEDOUIN_DEPARTURE_WORDS} from '../oasis/bedouinDepartureCurriculum.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {bedouinDepartureDemoMoment} from '../oasis/bedouinDepartureDemo.js';
import {bedouinDepartureStillRecipes} from '../../../scripts/bedouin-departure-still-recipes.mjs';
describe('Departure registered definitions and projected finite bundles',()=>{
 it('appends six cast rows and exposes all six stable places without changing the earlier row positions',()=>{
  expect(OPENING_PLACEMENTS.peopleRows.slice(168,174)).toEqual(BEDOUIN_DEPARTURE_CAST.map(([id])=>id));expect(OPENING_PLACEMENTS.peopleRows.slice(162,168)).toEqual(['nafisasurveyor','mahdiguide','sihamchartkeeper','nawfaltraveller','lamisobserver','khalidaresthost']);
  for(const [id,stable]of Object.entries(BEDOUIN_DEPARTURE_IDS)){expect(OPENING_PLACE_IDS).toContain(id);expect(getOpeningMap(id).mapId).toBe(stable);}
  for(const[id,w]of Object.entries(BEDOUIN_DEPARTURE_WORDS))expect(NATIVE_WORDS[id]).toEqual(w);for(const[id,art]of Object.entries(BEDOUIN_DEPARTURE_ART))expect(OPENING_PLACEMENTS.assets[id]).toEqual(art);
 });
 it('uses one supported receiving action for each actual finite bundle',()=>{
  const map=getOpeningMap('packingroute');
  for(const[key,b]of Object.entries(BEDOUIN_DEPARTURE_LOADS)){
   expect(map.interactions.find(o=>o.id===b.destination.on)).toMatchObject({activity:'camp-departure-receive',load:key});expect(openingBlocked(map,b.destination.x,b.destination.y+1)).toBe(false);
   const carrying=bedouinDepartureDemoMoment('carrying',key,'valley',400),projected=getOpeningMap('packingroute',{},null,undefined,{campDeparture:carrying});expect(projected.sprites.some(s=>s.objectId===b.id)).toBe(false);
   const loaded=bedouinDepartureDemoMoment('loaded',key,'valley',400),restored=getOpeningMap('packingroute',{},null,undefined,{campDeparture:loaded});expect(restored.sprites.find(s=>s.objectId===b.id).supportId).toBe(b.destination.on);
  }
 });
 it('renders 56 strict chapter fixtures through current registration with native player grips where needed',()=>{
  const recipes=bedouinDepartureStillRecipes();expect(Object.keys(recipes)).toHaveLength(56);
  for(const r of Object.values(recipes)){const map=getOpeningMap(r.map,{},null,undefined,r.journey);expect(openingBlocked(map,r.player.x,r.player.y)).toBe(false);expect(map.people.some(p=>p.x===r.player.x&&p.y===r.player.y)).toBe(false);if(r.playerCarry)expect(OPENING_PLACEMENTS.assets[r.playerCarry.carryAsset]).toMatchObject({w:14,h:10});}
 });
});
