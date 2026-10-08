import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {FARM_HARVEST_WORDS,FARM_HARVEST_DISTRICT,FARM_HARVEST_STUDY,FARMLAND_REGIONAL_STUDY} from '../oasis/harvestCurriculum.js';
import {FARM_HARVEST_LINES} from '../oasis/harvest.js';
import {NATIVE_TRIALS,NATIVE_TRIAL_MOMENTS} from '../oasis/districtTrials.js';
import {OPENING_PLACEMENTS,getOpeningMap,openingBlocked} from '../opening/placements.js';
import {freshOpeningLearning} from '../opening/learning.js';
import openingReducer,{startOpeningTrial} from '../../store/slices/openingSlice.js';
import models from '../opening/audioModels.json';
describe('Harvest teaching and route connection',()=>{
 it('registers every district word with a native picture and keeps every new form pending review',()=>{
  for(const id of FARM_HARVEST_DISTRICT.words)expect(NATIVE_WORDS[id]).toBeTruthy();
  for(const [id,word]of Object.entries(FARM_HARVEST_WORDS)){expect(NATIVE_WORDS[id]).toEqual(word);expect(OPENING_PLACEMENTS.assets[word.icon]).toBeTruthy();expect(word.review).toBe('pending-native-review');}
  expect(new Set(Object.values(FARM_HARVEST_STUDY).flatMap(s=>s.words))).toEqual(new Set(FARM_HARVEST_DISTRICT.words));
  expect(Object.values(FARMLAND_REGIONAL_STUDY).flat().every(id=>NATIVE_WORDS[id])).toBe(true);
 });
 it('connects all forty-eight development voices to nonempty actual WAV files without claiming native recordings',()=>{
  const source={...FARM_HARVEST_WORDS,...FARM_HARVEST_LINES};expect(Object.keys(source)).toHaveLength(48);
  for(const[id,line]of Object.entries(source)){const m=models[id];expect(m.ar).toBe(line.ar);expect(m.nativeHumanRecording).toBe(false);expect(m.review).toBe('pending-native-review');const data=fs.readFileSync('public/assets/opening/audio/'+m.file);expect(data.toString('ascii',0,4)).toBe('RIFF');expect(data.length).toBeGreaterThan(1000);}
 });
 it('requires the actual earlier Workshop pass and third page on the reachable authored road',()=>{
  const from=getOpeningMap('workshopcourt'),road=from.interactions.find(i=>i.id==='harvest-arrival-path');expect(road.requires).toEqual(['farmWorkshopsPassed']);expect(road.requiresMasterPage).toBe('desert_marketplace');expect(road.warp).toEqual({to:'harvestgreen',x:7,y:31,dir:'right'});
  expect(openingBlocked(from,road.x,road.y)).toBe(false);expect(openingBlocked(getOpeningMap('harvestgreen'),road.warp.x,road.warp.y)).toBe(false);
  expect(getOpeningMap('harvestgreen').interactions.find(i=>i.warp?.to==='workshopcourt').warp).toEqual({to:'workshopcourt',x:39,y:41,dir:'left'});expect(openingBlocked(from,39,41)).toBe(false);
 });
 it('restores the Harvest trial at its own coordinator without opening a scholar or fourth page',()=>{
  expect(NATIVE_TRIAL_MOMENTS.harvest).toMatchObject({map:'harvestgreen',activity:'harvest-role',role:'coordinator',trial:true});expect(NATIVE_TRIALS.harvest).toMatchObject({strong:.97,requires:['farmWorkshopsPassed','harvestReady']});expect(NATIVE_TRIALS.harvest.words).toEqual(FARM_HARVEST_DISTRICT.words);
 });
 it('refuses a taught-only Harvest bank without delayed recall, preserving normal state and pass facts',()=>{
  const s=freshOpeningLearning();s.profile='reader';s.facts={delivered:true,farmWorkshopsPassed:true,harvestReady:true};s.words=Object.fromEntries(FARM_HARVEST_DISTRICT.words.map(id=>[id,{taughtAt:1,primary:'read',modalities:{read:{taughtAt:1,independent:0}}}]));
  const next=openingReducer(s,startOpeningTrial({district:'harvest',words:FARM_HARVEST_DISTRICT.words,at:100000,token:'harvest-taught-only',calm:true}));expect(next).toEqual(s);expect(next.facts.harvestPassed).toBeUndefined();
 });
});
