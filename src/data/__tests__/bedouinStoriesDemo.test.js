import {describe,it,expect} from 'vitest';
import {BEDOUIN_STORIES_DEMO_MOMENTS as moments,bedouinStoriesDemoMoment} from '../oasis/bedouinStoriesDemo.js';
import {freshBedouinStories,validateBedouinStories,applyBedouinStoriesEvent,bedouinStoriesConversation} from '../oasis/bedouinStories.js';
import {canonicalBedouinStoriesCommand} from '../oasis/bedouinStoriesCommands.js';
import {BEDOUIN_STORIES_SPACES as spaces,BEDOUIN_STORIES_IDS as ids,BEDOUIN_STORIES_ART as assets,BEDOUIN_STORIES_CAST as cast} from '../oasis/bedouinStoriesPlaces.js';
import {projectBedouinStoriesMap} from '../oasis/bedouinStoriesProjection.js';
import {buildOpeningPlacements,openingBlocked} from '../opening/placements.js';
import {BedouinStoriesWorkers} from '../../game/systems/BedouinStoriesWorkers.js';
const maps=buildOpeningPlacements({spaces,ids,assets,cast}).maps;
describe('Stories isolated demo source chapters',()=>{
 for(const variant of ['stripes','checks'])it(variant+' replaces every authored chapter with coherent people/record state and no learning attempts',()=>{
  for(const[id,p]of Object.entries(moments)){
   const s=bedouinStoriesDemoMoment(id,variant,400);expect(s,id).toBeTruthy();expect(validateBedouinStories(s,{demo:true})).toEqual(s);expect(s.practised).toEqual([]);expect(s.attempts).toEqual([]);
   const projected=projectBedouinStoriesMap(maps[p.map],s.work,maps,s.personal);expect(openingBlocked(projected,p.position.x,p.position.y),id+' arrival').toBe(false);
   for(const person of ['yusrastoryteller','arwawitness','burhanrecorder'])expect(Object.keys(ids).flatMap(map=>projectBedouinStoriesMap(maps[map],s.work,maps).people.filter(p=>p.id===person))).toHaveLength(1);
  }
 });
 it('rejects unrecognised chapter, design and clock inputs',()=>{
  expect(bedouinStoriesDemoMoment('missing','stripes',400)).toBe(null);expect(bedouinStoriesDemoMoment('plan','unknown',400)).toBe(null);expect(bedouinStoriesDemoMoment('plan','stripes',-1)).toBe(null);
 });
 it('applies each forward consequence once, keeps backward skips inert, and does not add a fifth page or taught words',()=>{
  const normal={words:{kept:{taughtAt:3}},facts:{campWeaversPassed:true}},state={opening:structuredClone(normal),demo:{opening:{map:'weaverscourt',position:{x:33,y:25,dir:'up'},words:{},facts:{}}},oasisJourney:{campaign:{pages:['farmland']},campStories:freshBedouinStories()},time:{totalGameMinutes:400,isPaused:false}};
  for(const id of ['plan','storyteller','witness','recorder','gather','comparison','work','report','reading']){
   const e=canonicalBedouinStoriesCommand(state,{type:'skip',id,variant:'checks'},true);expect(e).toBeTruthy();expect(applyBedouinStoriesEvent(state.oasisJourney.campStories,e,{demo:true})).toBe(true);expect(validateBedouinStories(state.oasisJourney.campStories,{demo:true})).toEqual(state.oasisJourney.campStories);
  }
  const before=structuredClone(state);for(const id of ['plan','gather','comparison','work','report','reading']){const e=canonicalBedouinStoriesCommand(state,{type:'skip',id},true);applyBedouinStoriesEvent(state.oasisJourney.campStories,e,{demo:true});expect(state).toEqual(before);}
  expect(state.opening).toEqual(normal);expect(state.demo.opening.words).toEqual({});expect(state.oasisJourney.campaign.pages).toEqual(['farmland']);expect(state.oasisJourney.campStories.readings).toHaveLength(4);
 });
 it('keeps every skip inert in normal play and does not let normal attempts become demo learning',()=>{
  const s=freshBedouinStories(),before=structuredClone(s);expect(applyBedouinStoriesEvent(s,{type:'skip',id:'report',variant:'checks',minute:400})).toBe(false);expect(s).toEqual(before);
  const state={opening:{map:'storycircle',position:{x:32,y:30,dir:'down'}},oasisJourney:{campStories:s},time:{totalGameMinutes:400}};expect(canonicalBedouinStoriesCommand(state,{type:'skip',id:'report'})).toBe(null);
  applyBedouinStoriesEvent(s,{type:'start',variant:'checks'});const c=bedouinStoriesConversation(s),t=c.turns[0],ctx={map:c.map,person:c.person,id:c.id,turn:0,revision:1};applyBedouinStoriesEvent(s,{type:'hear',...ctx});for(const line of t.choices)applyBedouinStoriesEvent(s,{type:'model',line,...ctx});applyBedouinStoriesEvent(s,{type:'answer',selected:t.answer,mode:'selected',token:'normal-attempt',at:1,...ctx});
  const learned=structuredClone(s);expect(applyBedouinStoriesEvent(s,{type:'skip',id:'report',minute:400},{demo:true})).toBe(false);expect(s).toEqual(learned);
 });
 it('enters actual active questions instead of fabricating answered normal turns',()=>{
  for(const[id,c]of [['plan','plan'],['storyteller','storyteller'],['witness','witness'],['recorder','recorder'],['comparison','comparison'],['report','report']]){
   const s=bedouinStoriesDemoMoment(id,'stripes',400);expect(bedouinStoriesConversation(s)?.id).toBe(c);expect(s.turn).toBe(0);expect(s.heard).toBe(false);expect(s.models).toEqual([]);
  }
 });
 it('resumes actual reserved walks from the gathering preset after a partial restore',()=>{
  let state={opening:{words:{retained:{taughtAt:1}},facts:{}},demo:{opening:{map:moments.gather.map,position:{...moments.gather.position},words:{},facts:{}}},oasisJourney:{campStories:bedouinStoriesDemoMoment('gather','checks',400)},time:{totalGameMinutes:400,isPaused:false}},controller;
  const normal=structuredClone(state.opening),command=(e,p={})=>{const c=canonicalBedouinStoriesCommand(state,e,true,p);return c&&applyBedouinStoriesEvent(state.oasisJourney.campStories,c,{demo:true});},reset=()=>controller=new BedouinStoriesWorkers(()=>state,()=>null,command,()=>false,true);reset();
  let ticks=0;while(state.oasisJourney.campStories.work.phase==='gathering'&&ticks<3000){controller.tick(50);ticks++;if(ticks===150){state=JSON.parse(JSON.stringify(state));state.oasisJourney.campStories=validateBedouinStories(state.oasisJourney.campStories,{demo:true});reset();}}
  expect(state.oasisJourney.campStories.work.phase).toBe('await-comparison');expect(state.oasisJourney.campStories.practised).toEqual([]);expect(state.oasisJourney.campStories.attempts).toEqual([]);expect(state.opening).toEqual(normal);
 });
});
