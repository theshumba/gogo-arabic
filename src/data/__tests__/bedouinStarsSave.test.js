import {describe,it,expect} from 'vitest';
import {freshOasisJourney,validateOasisJourney} from '../oasis/journey.js';
import {freshOpeningLearning} from '../opening/learning.js';
import {freshBedouinStars,applyBedouinStarsEvent,bedouinStarsConversation} from '../oasis/bedouinStars.js';
import {buildBackup,readBackup} from '../../services/saveManager.js';
const old=()=>{const j=freshOasisJourney();delete j.campStars;j.campStories.rested=true;j.campWeavers.rested=true;return j;};
describe('Stars additive backup leaf',()=>{
 it('adds only a missing leaf without mutating or replacing earlier leaves',()=>{const j=old(),before=structuredClone(j),loaded=validateOasisJourney(j);expect(loaded.campStars).toEqual(freshBedouinStars());expect(j).toEqual(before);for(const[k,v]of Object.entries(j))expect(loaded[k]).toEqual(v);});
 it('round-trips public backups and preserves all existing opening word, letter, fact and trial records',()=>{const state={player:{name:'Source Stars backup'},stats:{totalPlayTime:0},opening:freshOpeningLearning(),oasisJourney:old()};const loaded=readBackup(buildBackup(state)).data;expect(loaded.opening).toEqual(state.opening);expect(loaded.oasisJourney.campStars).toEqual(freshBedouinStars());for(const[k,v]of Object.entries(state.oasisJourney))expect(loaded.oasisJourney[k]).toEqual(v);});
 it('retains heard models, a wrong route reply and exact turn/revision in a partial backup',()=>{
  const s=freshBedouinStars();applyBedouinStarsEvent(s,{type:'start',route:'return'});const c=bedouinStarsConversation(s),ctx={map:c.map,person:c.person,id:c.id,turn:0,revision:1};applyBedouinStarsEvent(s,{type:'hear',...ctx});for(const line of c.turns[0].choices)applyBedouinStarsEvent(s,{type:'model',line,...ctx});applyBedouinStarsEvent(s,{type:'answer',...ctx,selected:c.turns[0].choices[1],mode:'selected',token:'wrong-first-place',at:1});
  const state={player:{name:'Source Stars backup'},stats:{totalPlayTime:0},opening:freshOpeningLearning(),oasisJourney:{...old(),campStars:s}};expect(readBackup(buildBackup(state)).data).toEqual(state);
 });
 it('refuses malformed work before a public backup can replace earlier state',()=>{const state={opening:freshOpeningLearning(),oasisJourney:{...old(),campStars:freshBedouinStars()}};state.oasisJourney.campStars.work.guide={map:'ridgeroute',x:64,y:24,dir:'right'};expect(()=>readBackup(buildBackup(state))).toThrow(/invalid/);});
});
