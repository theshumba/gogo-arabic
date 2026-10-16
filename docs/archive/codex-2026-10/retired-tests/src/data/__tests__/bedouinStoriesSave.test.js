import {describe,it,expect} from 'vitest';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {freshOpeningLearning} from '../opening/learning.js';
import {freshBedouinStories,applyBedouinStoriesEvent,bedouinStoriesConversation,bedouinStoriesTurn} from '../oasis/bedouinStories.js';
import {buildBackup,readBackup} from '../../services/saveManager.js';
const old=()=>{const j=freshOasisJourney();delete j.campStories;j.harvest.personal='prepare';j.farmWorkshops.personal='joinery';return j;};
describe('Stories additive source save leaf',()=>{
 it('adds only the absent Stories leaf and preserves the caller and every older leaf',()=>{
  const j=old(),before=structuredClone(j),loaded=validateOasisJourney(j);expect(loaded.campStories).toEqual(freshBedouinStories());expect(j).toEqual(before);for(const[k,v]of Object.entries(j))expect(loaded[k]).toEqual(v);
 });
 it('migrates public backups without changing opening word, letter, fact or trial evidence',()=>{
  const state={player:{name:'Source save'},stats:{totalPlayTime:0},opening:freshOpeningLearning(),oasisJourney:old()};
  const loaded=readBackup(buildBackup(state)).data;expect(loaded.opening).toEqual(state.opening);expect(loaded.oasisJourney.campStories).toEqual(freshBedouinStories());for(const[k,v]of Object.entries(state.oasisJourney))expect(loaded.oasisJourney[k]).toEqual(v);
 });
 it('round-trips the actual heard question, wrong-description attempt and partial exchange without raw writing',()=>{
  const s=freshBedouinStories();applyBedouinStoriesEvent(s,{type:'start',variant:'checks'});const c=bedouinStoriesConversation(s),t=bedouinStoriesTurn(s),ctx={id:c.id,turn:s.turn,revision:s.revision,map:c.map,person:c.person};
  applyBedouinStoriesEvent(s,{type:'hear',...ctx});for(const line of t.choices)applyBedouinStoriesEvent(s,{type:'model',line,...ctx});applyBedouinStoriesEvent(s,{type:'answer',...ctx,selected:t.choices[1],mode:'selected',token:'source-wrong-description',at:1});
  const state={player:{name:'Source save'},stats:{totalPlayTime:0},opening:freshOpeningLearning(),oasisJourney:{...old(),campStories:s}};
  expect(readBackup(buildBackup(state)).data).toEqual(state);expect(state.oasisJourney.campStories.attempts[0].correct).toBe(false);expect(Object.hasOwn(s,'text')).toBe(false);
 });
 it('rejects malformed new work before a public backup can replace earlier state',()=>{
  const state={opening:freshOpeningLearning(),oasisJourney:{...old(),campStories:freshBedouinStories()}},before=structuredClone(state);state.oasisJourney.campStories.work.progress=2;
  expect(()=>readBackup(buildBackup(state))).toThrow(/invalid/);expect(before.oasisJourney.campStories.work.progress).toBe(0);
 });
});
