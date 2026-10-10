import {describe,it,expect} from 'vitest';
import {BEDOUIN_WORLD_WORDS,BEDOUIN_WORLD_FACTS} from '../oasis/bedouinWorldCurriculum.js';
import {NATIVE_WORDS} from '../oasis/roadCurriculum.js';
import {canonicalBedouinScholarCommand} from '../oasis/bedouinScholar.js';
import {NATIVE_TRIALS,NATIVE_TRIAL_MOMENTS} from '../oasis/districtTrials.js';
import {applyCampaignEvent,validateCampaignJourney} from '../oasis/campaignJourney.js';
const earlier=['oasis_village','ancient_library','desert_marketplace','farmland'];
const state=()=>({opening:{map:'counciltent',position:{x:16,y:9,dir:'up'},facts:{...Object.fromEntries(BEDOUIN_WORLD_FACTS.map(f=>[f,true])),campMasterPassed:true}},oasisJourney:{campaign:{met:[...earlier],pages:[...earlier],arrivals:['ancient_library','desert_marketplace','farmland']}}});
describe('Camp regional scholar and fifth manuscript page',()=>{
 it('combines exactly 120 existing words and six district passes without changing the trial rule',()=>{
  expect(BEDOUIN_WORLD_WORDS).toHaveLength(120);expect(new Set(BEDOUIN_WORLD_WORDS).size).toBe(120);expect(BEDOUIN_WORLD_WORDS.every(id=>NATIVE_WORDS[id])).toBe(true);
  expect(NATIVE_TRIALS.campMaster.words).toEqual(BEDOUIN_WORLD_WORDS);expect(NATIVE_TRIALS.campMaster.strong).toBe(.97);expect(NATIVE_TRIALS.campMaster.requires).toEqual(BEDOUIN_WORLD_FACTS);expect(NATIVE_TRIAL_MOMENTS.campMaster.activity).toBe('camp-master');
 });
 for(const fact of [...BEDOUIN_WORLD_FACTS,'campMasterPassed'])it('refuses the fifth page without '+fact,()=>{const s=state();delete s.opening.facts[fact];expect(canonicalBedouinScholarCommand(s,{type:'page',world:'bedouin_camp'})).toBeNull();});
 it('requires the fourth page and a real nearby clear square',()=>{
  const s=state();s.oasisJourney.campaign.pages.pop();expect(canonicalBedouinScholarCommand(s,{type:'page',world:'bedouin_camp'})).toBeNull();
  for(const p of [{x:1,y:1},{x:20,y:18},{x:16,y:8}]){const s=state();s.opening.position={...p,dir:'up'};expect(canonicalBedouinScholarCommand(s,{type:'page',world:'bedouin_camp'})).toBeNull();}
 });
 it('appends the fifth page once and round-trips every earlier manuscript entry',()=>{
  const s=state(),c=s.oasisJourney.campaign,event=canonicalBedouinScholarCommand(s,{type:'page',world:'bedouin_camp'});expect(event).toEqual({type:'page',world:'bedouin_camp'});
  applyCampaignEvent(c,event);applyCampaignEvent(c,event);expect(c.pages).toEqual([...earlier,'bedouin_camp']);expect(validateCampaignJourney(JSON.parse(JSON.stringify(c)))).toEqual(c);expect(c.arrivals).toEqual(['ancient_library','desert_marketplace','farmland']);
 });
 it('allows an isolated demo page without inventing district passes or normal words',()=>{
  const s=state();s.opening.facts={};s.demo={opening:{map:'counciltent',position:{x:16,y:9,dir:'up'},facts:{}}};const before=structuredClone(s.opening);
  expect(canonicalBedouinScholarCommand(s,{type:'page',world:'bedouin_camp'},true)).toEqual({type:'page',world:'bedouin_camp'});expect(s.opening).toEqual(before);
 });
});
